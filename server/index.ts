import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { PoolClient } from 'pg';
import {
  ALL_EXAM_LEVELS,
  getCatalogQuestionByKey,
  getTopicTargetMs,
  selectAdaptiveQuestions,
  TRAP_METADATA,
} from '../shared/questionEngine';
import {
  AiChatMessageDTO,
  AiDailyCoachDTO,
  AiQuestionContext,
  AiTutorExplanationDTO,
  AttemptSubmitResponse,
  DailyWeaknessSnapshot,
  ExamFocus,
  PlayerProfileDTO,
  QuestMode,
  QuestSessionDTO,
  QuestionSpec,
  SessionAttemptRecord,
  SyncOp,
  SyncStateDTO,
} from '../shared/types';
import {
  applySyncOps,
  mergeConceptStates,
  mergeGaStates,
  normalizeConceptSync,
  normalizeGaSync,
} from '../shared/syncMerge';
import {
  AiNotConfiguredError,
  callFireworksChat,
  extractJsonObject,
  getFireworksModel,
  isFireworksConfigured,
} from './ai/fireworks';
import { retrieveKnowledgeContext } from './ai/knowledge';
import {
  AI_PROMPT_VERSION,
  buildCoachChatSystemPrompt,
  buildDailyCoachPrompts,
  buildDeepExplainPrompts,
} from './ai/prompts';
import { buildAnalyticsResponse, formatPlayerRow } from './analytics';
import { generateSyncCode, normalizeSyncCode, sha256Hex, signPlayerToken, verifyPlayerToken } from './auth';
import { pool } from './db/pool';
import { buildPillarMediaResponse } from './media';
import {
  clamp,
  computeCardUpdate,
  computeEloUpdate,
  computeMasteryScore,
  previousCalendarDate,
  RecentResultEntry,
} from './scoring';

type Variables = {
  playerId: string;
};

const app = new Hono<{ Variables: Variables }>();

app.use(
  '*',
  cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Authorization', 'Content-Type'],
    maxAge: 86400,
  })
);

function isValidDateStr(v: unknown): v is string {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
}

function getTodayUtcDate(): string {
  return new Date().toISOString().slice(0, 10);
}

const VALID_EXAM_FOCUS: ExamFocus[] = ['rbi-grade-a', 'sbi-po-pre', 'sbi-po-mains'];

function normalizeExamFocus(raw?: string | null): ExamFocus {
  if (raw === 'sbi-po-mains') return 'sbi-po-mains';
  if (raw === 'sbi-po-pre' || raw === 'sbi-po') return 'sbi-po-pre';
  return 'rbi-grade-a';
}

function getCardMetadataMap() {
  const map = new Map<
    string,
    { topicId: string; subtopic: string; label: string }
  >();
  for (const lvl of ALL_EXAM_LEVELS) {
    if (lvl.id === 'formula-mix') continue;
    for (const c of lvl.cards) {
      map.set(c.id, {
        topicId: lvl.id,
        subtopic: c.category ?? (c.primeBase ? `${c.primeBase} Table` : 'Core'),
        label: `${c.front} → ${c.primary}`,
      });
    }
  }
  return map;
}

const CARD_META = getCardMetadataMap();

async function withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

async function syncPinnedCardsInTx(
  client: PoolClient,
  playerId: string,
  pinnedCardIds: string[]
): Promise<void> {
  const cleanIds = Array.from(
    new Set(pinnedCardIds.filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 64))
  ).slice(0, 300);

  await client.query(
    `UPDATE players SET pinned_card_ids = $2::jsonb, updated_at = NOW() WHERE id = $1`,
    [playerId, JSON.stringify(cleanIds)]
  );

  // Unpin cards no longer starred
  await client.query(
    `UPDATE card_mastery
     SET is_pinned = FALSE,
         weakness_score = GREATEST(0, weakness_score - 18)
     WHERE player_id = $1 AND is_pinned = TRUE AND NOT (card_key = ANY($2::text[]))`,
    [playerId, cleanIds]
  );

  // Upsert newly starred cards so they surface immediately in Daily Quest & Weakness Lab
  for (const cardId of cleanIds) {
    const meta = CARD_META.get(cardId);
    if (!meta) continue;
    await client.query(
      `INSERT INTO card_mastery (
         player_id, card_key, topic_id, subtopic, label, is_pinned, weakness_score, next_review_at
       )
       VALUES ($1, $2, $3, $4, $5, TRUE, 22.00, NOW())
       ON CONFLICT (player_id, card_key)
       DO UPDATE SET
         is_pinned = TRUE,
         weakness_score = CASE
           WHEN card_mastery.is_pinned THEN card_mastery.weakness_score
           ELSE LEAST(100, card_mastery.weakness_score + 18)
         END`,
      [playerId, cardId, meta.topicId, meta.subtopic, meta.label]
    );
  }
}

async function loadSessionAttempts(
  client: PoolClient,
  sessionId: string
): Promise<Record<string, SessionAttemptRecord>> {
  const res = await client.query<{
    question_key: string;
    chosen_option: string;
    correct_option: string;
    is_correct: boolean;
    response_time_ms: number;
    xp_awarded: number;
    attempted_at: Date;
  }>(
    `SELECT question_key, chosen_option, correct_option, is_correct,
            response_time_ms, xp_awarded, attempted_at
     FROM question_attempts
     WHERE session_id = $1
     ORDER BY attempted_at ASC`,
    [sessionId]
  );

  const map: Record<string, SessionAttemptRecord> = {};
  for (const row of res.rows) {
    map[row.question_key] = {
      questionKey: row.question_key,
      chosenOption: row.chosen_option,
      correctOption: row.correct_option,
      isCorrect: row.is_correct,
      responseTimeMs: Number(row.response_time_ms),
      xpAwarded: Number(row.xp_awarded),
      attemptedAt:
        row.attempted_at instanceof Date ? row.attempted_at.toISOString() : String(row.attempted_at),
    };
  }
  return map;
}

function resolveCatalogExplanation(qSpec: QuestionSpec): {
  explanation: string;
  trapTag: string | null;
  richExplanation?: QuestionSpec['richExplanation'];
  sourceLabel?: string;
} {
  const cat = getCatalogQuestionByKey(qSpec.questionKey);
  if (cat && cat.correctOption.trim() === qSpec.correctOption.trim()) {
    return {
      explanation: cat.explanation,
      trapTag: cat.trapTag,
      richExplanation: cat.richExplanation,
      sourceLabel: cat.sourceLabel,
    };
  }
  return {
    explanation: qSpec.explanation,
    trapTag: qSpec.trapTag,
    richExplanation: qSpec.richExplanation,
    sourceLabel: qSpec.sourceLabel,
  };
}

function formatSessionRow(
  row: {
    id: string;
    quest_date: string | Date;
    mode: QuestMode;
    target_topic_id: string | null;
    total_questions: number;
    answered_count: number;
    correct_count: number;
    best_combo: number;
    total_xp_earned: number;
    avg_response_ms: number | null;
    status: 'in_progress' | 'completed';
    question_payload: QuestionSpec[];
    weakness_summary: DailyWeaknessSnapshot | null;
  },
  attempts: Record<string, SessionAttemptRecord>
): QuestSessionDTO {
  const questDate =
    row.quest_date instanceof Date ? row.quest_date.toISOString().slice(0, 10) : String(row.quest_date).slice(0, 10);
  const questions = Array.isArray(row.question_payload)
    ? row.question_payload.map((q) => {
        const latest = resolveCatalogExplanation(q);
        return {
          ...q,
          explanation: latest.explanation,
          trapTag: latest.trapTag,
          richExplanation: latest.richExplanation,
          sourceLabel: latest.sourceLabel,
        };
      })
    : [];
  return {
    id: row.id,
    questDate,
    mode: row.mode,
    targetTopicId: row.target_topic_id,
    totalQuestions: Number(row.total_questions),
    answeredCount: Number(row.answered_count),
    correctCount: Number(row.correct_count),
    bestCombo: Number(row.best_combo),
    totalXpEarned: Number(row.total_xp_earned),
    avgResponseMs: row.avg_response_ms != null ? Number(row.avg_response_ms) : null,
    status: row.status,
    questions,
    attempts,
    weaknessSummary: row.weakness_summary ?? null,
  };
}

async function generateAdaptiveQuestionsForPlayer(
  client: PoolClient,
  playerId: string,
  opts: {
    count: number;
    seed: string;
    examFocus?: ExamFocus;
    targetTopicId?: string | null;
    excludeSubtopics?: string[];
  }
): Promise<QuestionSpec[]> {
  const pRes = await client.query<{ pinned_card_ids: string[]; exam_focus: string }>(
    `SELECT pinned_card_ids, exam_focus FROM players WHERE id = $1`,
    [playerId]
  );
  const pinnedCardIds = Array.isArray(pRes.rows[0]?.pinned_card_ids) ? pRes.rows[0].pinned_card_ids : [];
  const rawFocus = pRes.rows[0]?.exam_focus;
  const examFocus: ExamFocus = opts.examFocus ?? normalizeExamFocus(rawFocus);

  const tmRes = await client.query<{
    topic_id: string;
    attempts: string;
    total_ms: string;
    avg_mastery: string;
  }>(
    `SELECT topic_id,
            SUM(attempts)::text AS attempts,
            SUM(total_response_ms)::text AS total_ms,
            AVG(mastery_score)::text AS avg_mastery
     FROM topic_mastery
     WHERE player_id = $1
     GROUP BY topic_id`,
    [playerId]
  );
  const topicMastery: Record<string, { masteryScore: number; attempts: number; avgResponseMs: number }> = {};
  for (const r of tmRes.rows) {
    const att = Number(r.attempts);
    topicMastery[r.topic_id] = {
      masteryScore: Number(r.avg_mastery),
      attempts: att,
      avgResponseMs: att > 0 ? Math.round(Number(r.total_ms) / att) : 0,
    };
  }

  const cmRes = await client.query<{
    card_key: string;
    weakness_score: string;
    is_pinned: boolean;
    next_review_at: Date | null;
    attempts: number;
  }>(
    `SELECT card_key, weakness_score, is_pinned, next_review_at, attempts
     FROM card_mastery
     WHERE player_id = $1`,
    [playerId]
  );
  const cardMastery: Record<
    string,
    { weaknessScore: number; isPinned: boolean; nextReviewAt: string | null; attempts: number }
  > = {};
  for (const r of cmRes.rows) {
    cardMastery[r.card_key] = {
      weaknessScore: Number(r.weakness_score),
      isPinned: r.is_pinned,
      nextReviewAt: r.next_review_at instanceof Date ? r.next_review_at.toISOString() : null,
      attempts: Number(r.attempts),
    };
  }

  const recentRes = await client.query<{ question_key: string }>(
    `SELECT question_key
     FROM question_attempts
     WHERE player_id = $1
     ORDER BY attempted_at DESC
     LIMIT 150`,
    [playerId]
  );
  const recentQuestionKeys = recentRes.rows.map((r) => r.question_key);

  return selectAdaptiveQuestions({
    count: opts.count,
    seed: opts.seed,
    examFocus,
    targetTopicId: opts.targetTopicId,
    excludeSubtopics: opts.excludeSubtopics,
    topicMastery,
    cardMastery,
    pinnedCardIds,
    recentQuestionKeys,
  });
}

// Public health check
app.get('/', (c) =>
  c.json({
    ok: true,
    service: 'quantflow-neon-api',
    branch: process.env.NEON_BRANCH ?? 'local',
  })
);

app.get('/health', (c) =>
  c.json({
    ok: true,
    service: 'quantflow-neon-api',
    branch: process.env.NEON_BRANCH ?? 'local',
  })
);

// Public presigned URLs for topic concept illustrations stored in Neon Object Storage
app.get('/api/media/pillars', (c) => {
  return c.json(buildPillarMediaResponse());
});

// Public session registration / device auth
app.post('/api/session', async (c) => {
  const body = await c.req.json<{
    deviceSecret?: unknown;
    displayName?: unknown;
    pinnedCardIds?: unknown;
    levelBests?: unknown;
    xp?: unknown;
    gems?: unknown;
  }>().catch(() => null);

  if (!body || typeof body.deviceSecret !== 'string' || body.deviceSecret.trim().length < 16) {
    return c.json({ error: 'deviceSecret (min 16 characters) is required' }, 400);
  }

  const secretHash = sha256Hex(body.deviceSecret.trim());
  const displayName =
    typeof body.displayName === 'string' && body.displayName.trim().length > 0
      ? body.displayName.trim().slice(0, 32)
      : 'Aspirant';

  const result = await withTransaction(async (client) => {
    const devRes = await client.query<{ player_id: string }>(
      `SELECT player_id FROM player_devices WHERE secret_hash = $1 LIMIT 1`,
      [secretHash]
    );

    let playerId: string;
    let isNew = false;

    if (devRes.rows.length > 0) {
      playerId = devRes.rows[0].player_id;
    } else {
      // Fallback check against players.secret_hash in case device table row wasn't created
      const legacyRes = await client.query<{ id: string }>(
        `SELECT id FROM players WHERE secret_hash = $1 LIMIT 1`,
        [secretHash]
      );
      if (legacyRes.rows.length > 0) {
        playerId = legacyRes.rows[0].id;
      } else {
        isNew = true;
        const syncCode = generateSyncCode();
        const initialXp = typeof body.xp === 'number' && Number.isFinite(body.xp) ? Math.max(0, Math.round(body.xp)) : 0;
        const initialGems = typeof body.gems === 'number' && Number.isFinite(body.gems) ? Math.max(0, Math.round(body.gems)) : 0;
        const initialBests =
          body.levelBests && typeof body.levelBests === 'object' && !Array.isArray(body.levelBests)
            ? body.levelBests
            : {};

        const ins = await client.query<{ id: string }>(
          `INSERT INTO players (sync_code, secret_hash, display_name, total_xp, gems, level_bests)
           VALUES ($1, $2, $3, $4, $5, $6::jsonb)
           RETURNING id`,
          [syncCode, secretHash, displayName, initialXp, initialGems, JSON.stringify(initialBests)]
        );
        playerId = ins.rows[0].id;
      }

      await client.query(
        `INSERT INTO player_devices (secret_hash, player_id)
         VALUES ($1, $2)
         ON CONFLICT (secret_hash) DO NOTHING`,
        [secretHash, playerId]
      );
    }

    if (isNew && Array.isArray(body.pinnedCardIds) && body.pinnedCardIds.length > 0) {
      await syncPinnedCardsInTx(client, playerId, body.pinnedCardIds as string[]);
    }

    const pRes = await client.query<{
      id: string;
      sync_code: string;
      display_name: string;
      daily_goal: number;
      exam_focus: string;
      elo_rating: number;
      npa_recovered: number;
      current_streak: number;
      best_streak: number;
      last_completed_date: string | Date | null;
      total_xp: number;
      gems: number;
    }>(
      `SELECT id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
              current_streak, best_streak, last_completed_date, total_xp, gems
       FROM players WHERE id = $1`,
      [playerId]
    );

    const player: PlayerProfileDTO = formatPlayerRow(pRes.rows[0]);
    const token = signPlayerToken(playerId);
    return { token, player };
  });

  return c.json(result);
});

// Auth middleware for all /api/* routes below
app.use('/api/*', async (c, next) => {
  if (c.req.path === '/api/session' || c.req.path === '/api/media/pillars') return next();
  const authHeader = c.req.header('authorization');
  if (!authHeader?.toLowerCase().startsWith('bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  const token = authHeader.slice(7).trim();
  const playerId = verifyPlayerToken(token);
  if (!playerId) {
    return c.json({ error: 'Invalid or expired token' }, 401);
  }
  const existsRes = await pool.query(`SELECT 1 FROM players WHERE id = $1 LIMIT 1`, [playerId]);
  if (existsRes.rows.length === 0) {
    return c.json({ error: 'Session account no longer exists' }, 401);
  }
  c.set('playerId', playerId);
  await next();
});

// Link current device to another device's Sync Code
app.post('/api/session/link', async (c) => {
  const body = await c.req.json<{
    deviceSecret?: unknown;
    syncCode?: unknown;
  }>().catch(() => null);

  if (
    !body ||
    typeof body.deviceSecret !== 'string' ||
    body.deviceSecret.trim().length < 16 ||
    typeof body.syncCode !== 'string' ||
    body.syncCode.trim().length < 8
  ) {
    return c.json({ error: 'deviceSecret and syncCode are required' }, 400);
  }

  const secretHash = sha256Hex(body.deviceSecret.trim());
  const normalizedCode = normalizeSyncCode(body.syncCode);

  const result = await withTransaction(async (client) => {
    const targetRes = await client.query<{
      id: string;
      sync_code: string;
      display_name: string;
      daily_goal: number;
      exam_focus: string;
      elo_rating: number;
      npa_recovered: number;
      current_streak: number;
      best_streak: number;
      last_completed_date: string | Date | null;
      total_xp: number;
      gems: number;
    }>(
      `SELECT id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
              current_streak, best_streak, last_completed_date, total_xp, gems
       FROM players
       WHERE sync_code = $1
       LIMIT 1`,
      [normalizedCode]
    );

    if (targetRes.rows.length === 0) {
      return null;
    }

    const targetPlayer = formatPlayerRow(targetRes.rows[0]);
    await client.query(
      `INSERT INTO player_devices (secret_hash, player_id)
       VALUES ($1, $2)
       ON CONFLICT (secret_hash) DO UPDATE SET player_id = EXCLUDED.player_id`,
      [secretHash, targetPlayer.playerId]
    );

    const token = signPlayerToken(targetPlayer.playerId);
    return { token, player: targetPlayer };
  });

  if (!result) {
    return c.json({ error: 'Sync Code not found' }, 404);
  }
  return c.json(result);
});

// Get or create today's adaptive Daily Quest
app.get('/api/daily', async (c) => {
  const playerId = c.get('playerId');
  const rawDate = c.req.query('date');
  const questDate = rawDate && isValidDateStr(rawDate) ? rawDate : getTodayUtcDate();

  const data = await withTransaction(async (client) => {
    const pRes = await client.query<{
      id: string;
      sync_code: string;
      display_name: string;
      daily_goal: number;
      exam_focus: string;
      elo_rating: number;
      npa_recovered: number;
      current_streak: number;
      best_streak: number;
      last_completed_date: string | Date | null;
      total_xp: number;
      gems: number;
    }>(
      `SELECT id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
              current_streak, best_streak, last_completed_date, total_xp, gems
       FROM players WHERE id = $1`,
      [playerId]
    );

    if (pRes.rows.length === 0) {
      throw new Error('Player not found');
    }
    const player = formatPlayerRow(pRes.rows[0]);

    const existing = await client.query<{
      id: string;
      quest_date: string | Date;
      mode: QuestMode;
      target_topic_id: string | null;
      total_questions: number;
      answered_count: number;
      correct_count: number;
      best_combo: number;
      total_xp_earned: number;
      avg_response_ms: number | null;
      status: 'in_progress' | 'completed';
      question_payload: QuestionSpec[];
      weakness_summary: DailyWeaknessSnapshot | null;
    }>(
      `SELECT id, quest_date, mode, target_topic_id, total_questions, answered_count,
              correct_count, best_combo, total_xp_earned, avg_response_ms, status,
              question_payload, weakness_summary
       FROM daily_sessions
       WHERE player_id = $1 AND quest_date = $2::date AND mode = 'daily'
       LIMIT 1`,
      [playerId, questDate]
    );

    if (existing.rows.length > 0) {
      const row = existing.rows[0];
      const attempts = await loadSessionAttempts(client, row.id);
      return { session: formatSessionRow(row, attempts), player };
    }

    const questions = await generateAdaptiveQuestionsForPlayer(client, playerId, {
      count: clamp(player.dailyGoal, 5, 15),
      seed: `${playerId}:${questDate}:daily`,
    });

    const ins = await client.query<{
      id: string;
      quest_date: string | Date;
      mode: QuestMode;
      target_topic_id: string | null;
      total_questions: number;
      answered_count: number;
      correct_count: number;
      best_combo: number;
      total_xp_earned: number;
      avg_response_ms: number | null;
      status: 'in_progress' | 'completed';
      question_payload: QuestionSpec[];
      weakness_summary: DailyWeaknessSnapshot | null;
    }>(
      `INSERT INTO daily_sessions (
         player_id, quest_date, mode, total_questions, question_payload
       )
       VALUES ($1, $2::date, 'daily', $3, $4::jsonb)
       ON CONFLICT (player_id, quest_date) WHERE mode = 'daily'
       DO UPDATE SET player_id = EXCLUDED.player_id
       RETURNING id, quest_date, mode, target_topic_id, total_questions, answered_count,
                 correct_count, best_combo, total_xp_earned, avg_response_ms, status,
                 question_payload, weakness_summary`,
      [playerId, questDate, questions.length, JSON.stringify(questions)]
    );

    const row = ins.rows[0];
    const attempts = await loadSessionAttempts(client, row.id);
    return { session: formatSessionRow(row, attempts), player };
  });

  return c.json(data);
});

// Create an extra Weakness Rescue Drill or Topic Drill
app.post('/api/drills', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{
    date?: unknown;
    mode?: unknown;
    targetTopicId?: unknown;
    excludeSubtopics?: unknown;
    count?: unknown;
  }>().catch(() => null);

  const questDate = body && isValidDateStr(body.date) ? body.date : getTodayUtcDate();
  const mode: QuestMode =
    body?.mode === 'topic_drill' ? 'topic_drill' : 'weakness_drill';
  const targetTopicId =
    typeof body?.targetTopicId === 'string' && body.targetTopicId.length > 0
      ? body.targetTopicId
      : null;
  const excludeSubtopics = Array.isArray(body?.excludeSubtopics)
    ? body.excludeSubtopics.filter((x): x is string => typeof x === 'string' && x.length > 0)
    : undefined;
  const count =
    typeof body?.count === 'number' && Number.isFinite(body.count)
      ? clamp(Math.round(body.count), 5, 15)
      : 10;

  const session = await withTransaction(async (client) => {
    const questions = await generateAdaptiveQuestionsForPlayer(client, playerId, {
      count,
      seed: `${playerId}:${questDate}:${mode}:${targetTopicId ?? 'weak'}:${Date.now()}`,
      targetTopicId,
      excludeSubtopics,
    });

    const ins = await client.query<{
      id: string;
      quest_date: string | Date;
      mode: QuestMode;
      target_topic_id: string | null;
      total_questions: number;
      answered_count: number;
      correct_count: number;
      best_combo: number;
      total_xp_earned: number;
      avg_response_ms: number | null;
      status: 'in_progress' | 'completed';
      question_payload: QuestionSpec[];
      weakness_summary: DailyWeaknessSnapshot | null;
    }>(
      `INSERT INTO daily_sessions (
         player_id, quest_date, mode, target_topic_id, total_questions, question_payload
       )
       VALUES ($1, $2::date, $3, $4, $5, $6::jsonb)
       RETURNING id, quest_date, mode, target_topic_id, total_questions, answered_count,
                 correct_count, best_combo, total_xp_earned, avg_response_ms, status,
                 question_payload, weakness_summary`,
      [playerId, questDate, mode, targetTopicId, questions.length, JSON.stringify(questions)]
    );

    return formatSessionRow(ins.rows[0], {});
  });

  return c.json({ session }, 201);
});

// Submit a single question attempt atomically and update weak-point analytics
app.post('/api/attempt', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{
    sessionId?: unknown;
    questionKey?: unknown;
    chosenOption?: unknown;
    responseTimeMs?: unknown;
    comboBefore?: unknown;
    clientAttemptId?: unknown;
  }>().catch(() => null);

  if (
    !body ||
    typeof body.sessionId !== 'string' ||
    typeof body.questionKey !== 'string' ||
    typeof body.chosenOption !== 'string'
  ) {
    return c.json({ error: 'sessionId, questionKey, and chosenOption are required' }, 400);
  }

  const sessionId = body.sessionId;
  const questionKey = body.questionKey;
  const chosenOption = body.chosenOption;

  const responseTimeMs = clamp(
    typeof body.responseTimeMs === 'number' && Number.isFinite(body.responseTimeMs)
      ? Math.round(body.responseTimeMs)
      : 5000,
    250,
    120000
  );
  const comboBefore = clamp(
    typeof body.comboBefore === 'number' && Number.isFinite(body.comboBefore)
      ? Math.round(body.comboBefore)
      : 0,
    0,
    30
  );
  const clientAttemptId =
    typeof body.clientAttemptId === 'string' && body.clientAttemptId.length > 0
      ? body.clientAttemptId.slice(0, 120)
      : null;

  const outcome = await withTransaction(async (client): Promise<AttemptSubmitResponse | { error: string; status: number }> => {
    const sRes = await client.query<{
      id: string;
      quest_date: string | Date;
      mode: QuestMode;
      target_topic_id: string | null;
      total_questions: number;
      answered_count: number;
      correct_count: number;
      best_combo: number;
      total_xp_earned: number;
      avg_response_ms: number | null;
      status: 'in_progress' | 'completed';
      question_payload: QuestionSpec[];
      weakness_summary: DailyWeaknessSnapshot | null;
    }>(
      `SELECT id, quest_date, mode, target_topic_id, total_questions, answered_count,
              correct_count, best_combo, total_xp_earned, avg_response_ms, status,
              question_payload, weakness_summary
       FROM daily_sessions
       WHERE id = $1 AND player_id = $2
       FOR UPDATE`,
      [sessionId, playerId]
    );

    if (sRes.rows.length === 0) {
      return { error: 'Session not found', status: 404 };
    }
    const sess = sRes.rows[0];
    const questions = Array.isArray(sess.question_payload) ? sess.question_payload : [];
    const qSpec = questions.find((q) => q.questionKey === questionKey);
    if (!qSpec) {
      return { error: 'Question not found in session', status: 400 };
    }

    // Load session attempts once (serves both idempotency check and post-insert metrics)
    const existingRes = await client.query<{
      session_id: string;
      question_key: string;
      chosen_option: string;
      correct_option: string;
      is_correct: boolean;
      response_time_ms: number;
      xp_awarded: number;
      attempted_at: Date;
      client_attempt_id: string | null;
    }>(
      `SELECT session_id, question_key, chosen_option, correct_option, is_correct,
              response_time_ms, xp_awarded, attempted_at, client_attempt_id
       FROM question_attempts
       WHERE player_id = $1 AND (
         session_id = $2
         OR ($3::text IS NOT NULL AND client_attempt_id = $3::text)
       )
       ORDER BY attempted_at ASC`,
      [playerId, sess.id, clientAttemptId]
    );

    const attemptsMap: Record<string, SessionAttemptRecord> = {};
    let dupRow: (typeof existingRes.rows)[number] | undefined;
    for (const row of existingRes.rows) {
      if (row.session_id === sess.id) {
        attemptsMap[row.question_key] = {
          questionKey: row.question_key,
          chosenOption: row.chosen_option,
          correctOption: row.correct_option,
          isCorrect: row.is_correct,
          responseTimeMs: Number(row.response_time_ms),
          xpAwarded: Number(row.xp_awarded),
          attemptedAt:
            row.attempted_at instanceof Date ? row.attempted_at.toISOString() : String(row.attempted_at),
        };
      }
      if (
        !dupRow &&
        ((clientAttemptId !== null && row.client_attempt_id === clientAttemptId) ||
          (row.session_id === sess.id && row.question_key === qSpec.questionKey))
      ) {
        dupRow = row;
      }
    }

    if (dupRow) {
      const pRes = await client.query<{
        id: string;
        sync_code: string;
        display_name: string;
        daily_goal: number;
        exam_focus: string;
        elo_rating: number;
        npa_recovered: number;
        current_streak: number;
        best_streak: number;
        last_completed_date: string | Date | null;
        total_xp: number;
        gems: number;
      }>(
        `SELECT id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
                current_streak, best_streak, last_completed_date, total_xp, gems
         FROM players WHERE id = $1`,
        [playerId]
      );
      const latestExp = resolveCatalogExplanation(qSpec);
      return {
        accepted: true,
        duplicate: true,
        isCorrect: dupRow.is_correct,
        correctOption: qSpec.correctOption,
        explanation: latestExp.explanation,
        xpAwarded: Number(dupRow.xp_awarded),
        gemsAwarded: 0,
        session: formatSessionRow(sess, attemptsMap),
        player: formatPlayerRow(pRes.rows[0]),
      };
    }

    const isSkipped = chosenOption.trim() === '__SKIPPED__';
    const isCorrect = !isSkipped && chosenOption.trim() === qSpec.correctOption.trim();
    const speedBonus = isCorrect && responseTimeMs <= qSpec.targetMs ? 5 : 0;
    const comboBonus = isCorrect ? Math.min(20, comboBefore * 3) : 0;
    const xpAwarded = isSkipped ? 0 : isCorrect ? 15 + speedBonus + comboBonus : 3; // +3 effort XP keeps game encouraging
    const nextCombo = isCorrect ? comboBefore + 1 : 0;

    const insAttemptRes = await client.query<{ attempted_at: Date }>(
      `INSERT INTO question_attempts (
         player_id, session_id, question_key, topic_id, subtopic, card_id,
         skill_type, trap_tag, prompt, chosen_option, correct_option,
         is_correct, response_time_ms, xp_awarded, client_attempt_id
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
       RETURNING attempted_at`,
      [
        playerId,
        sess.id,
        qSpec.questionKey,
        qSpec.topicId,
        qSpec.subtopic,
        qSpec.cardId,
        qSpec.skillType,
        qSpec.trapTag,
        qSpec.prompt,
        chosenOption,
        qSpec.correctOption,
        isCorrect,
        responseTimeMs,
        xpAwarded,
        clientAttemptId,
      ]
    );

    const insertedAt = insAttemptRes.rows[0]?.attempted_at;
    attemptsMap[qSpec.questionKey] = {
      questionKey: qSpec.questionKey,
      chosenOption,
      correctOption: qSpec.correctOption,
      isCorrect,
      responseTimeMs,
      xpAwarded,
      attemptedAt: insertedAt instanceof Date ? insertedAt.toISOString() : new Date().toISOString(),
    };

    // Update topic_mastery (topic + subtopic)
    const tmPrevRes = await client.query<{
      attempts: number;
      correct: number;
      wrong: number;
      trap_errors: number;
      slow_correct: number;
      total_response_ms: string;
      recent_results: RecentResultEntry[];
      current_streak: number;
    }>(
      `SELECT attempts, correct, wrong, trap_errors, slow_correct, total_response_ms,
              recent_results, current_streak
       FROM topic_mastery
       WHERE player_id = $1 AND topic_id = $2 AND subtopic = $3
       FOR UPDATE`,
      [playerId, qSpec.topicId, qSpec.subtopic]
    );

    const prevTm = tmPrevRes.rows[0];
    const tmAttempts = (prevTm ? Number(prevTm.attempts) : 0) + 1;
    const tmCorrect = (prevTm ? Number(prevTm.correct) : 0) + (isCorrect ? 1 : 0);
    const tmWrong = (prevTm ? Number(prevTm.wrong) : 0) + (isCorrect ? 0 : 1);
    const isTrapError = !isSkipped && !isCorrect && qSpec.trapTag !== null;
    const isSlowCorrect = isCorrect && responseTimeMs > qSpec.targetMs * 1.25;
    const tmTrapErrors = (prevTm ? Number(prevTm.trap_errors) : 0) + (isTrapError ? 1 : 0);
    const tmSlowCorrect = (prevTm ? Number(prevTm.slow_correct) : 0) + (isSlowCorrect ? 1 : 0);
    const tmTotalMs = (prevTm ? Number(prevTm.total_response_ms) : 0) + responseTimeMs;
    const tmStreak = isCorrect ? (prevTm ? Number(prevTm.current_streak) : 0) + 1 : 0;
    const prevRecent = prevTm && Array.isArray(prevTm.recent_results) ? prevTm.recent_results : [];
    const nextRecent = [...prevRecent, { ok: isCorrect, ms: responseTimeMs }].slice(-20);
    const tmMastery = computeMasteryScore({
      recentResults: nextRecent,
      attempts: tmAttempts,
      correct: tmCorrect,
      avgResponseMs: Math.round(tmTotalMs / tmAttempts),
      targetMs: qSpec.targetMs,
      trapErrors: tmTrapErrors,
    });

    await client.query(
      `INSERT INTO topic_mastery (
         player_id, topic_id, subtopic, attempts, correct, wrong, trap_errors,
         slow_correct, total_response_ms, recent_results, mastery_score, current_streak,
         last_practiced_at
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, NOW())
       ON CONFLICT (player_id, topic_id, subtopic)
       DO UPDATE SET
         attempts = EXCLUDED.attempts,
         correct = EXCLUDED.correct,
         wrong = EXCLUDED.wrong,
         trap_errors = EXCLUDED.trap_errors,
         slow_correct = EXCLUDED.slow_correct,
         total_response_ms = EXCLUDED.total_response_ms,
         recent_results = EXCLUDED.recent_results,
         mastery_score = EXCLUDED.mastery_score,
         current_streak = EXCLUDED.current_streak,
         last_practiced_at = NOW()`,
      [
        playerId,
        qSpec.topicId,
        qSpec.subtopic,
        tmAttempts,
        tmCorrect,
        tmWrong,
        tmTrapErrors,
        tmSlowCorrect,
        tmTotalMs,
        JSON.stringify(nextRecent),
        tmMastery,
        tmStreak,
      ]
    );

    // Update card_mastery (per card / concept)
    const cardKey = qSpec.cardId ?? qSpec.questionKey;
    const cmPrevRes = await client.query<{
      attempts: number;
      correct: number;
      wrong: number;
      avg_response_ms: number;
      ease_factor: string;
      interval_days: number;
      consecutive_correct: number;
      is_pinned: boolean;
    }>(
      `SELECT attempts, correct, wrong, avg_response_ms, ease_factor, interval_days,
              consecutive_correct, is_pinned
       FROM card_mastery
       WHERE player_id = $1 AND card_key = $2
       FOR UPDATE`,
      [playerId, cardKey]
    );
    const prevCm = cmPrevRes.rows[0];
    const cmUpdate = computeCardUpdate({
      prevAttempts: prevCm ? Number(prevCm.attempts) : 0,
      prevCorrect: prevCm ? Number(prevCm.correct) : 0,
      prevWrong: prevCm ? Number(prevCm.wrong) : 0,
      prevAvgMs: prevCm ? Number(prevCm.avg_response_ms) : 0,
      prevEase: prevCm ? Number(prevCm.ease_factor) : 2.5,
      prevIntervalDays: prevCm ? Number(prevCm.interval_days) : 0,
      prevConsecutive: prevCm ? Number(prevCm.consecutive_correct) : 0,
      isPinned: prevCm ? prevCm.is_pinned : false,
      isCorrect,
      isSkipped,
      isTrapError,
      responseTimeMs,
      targetMs: qSpec.targetMs,
    });

    await client.query(
      `INSERT INTO card_mastery (
         player_id, card_key, topic_id, subtopic, label, attempts, correct, wrong,
         avg_response_ms, ease_factor, interval_days, consecutive_correct, is_pinned,
         weakness_score, last_trap_tag, next_review_at, last_attempted_at
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, FALSE, $13, $14, $15, NOW())
       ON CONFLICT (player_id, card_key)
       DO UPDATE SET
         topic_id = EXCLUDED.topic_id,
         subtopic = EXCLUDED.subtopic,
         label = EXCLUDED.label,
         attempts = EXCLUDED.attempts,
         correct = EXCLUDED.correct,
         wrong = EXCLUDED.wrong,
         avg_response_ms = EXCLUDED.avg_response_ms,
         ease_factor = EXCLUDED.ease_factor,
         interval_days = EXCLUDED.interval_days,
         consecutive_correct = EXCLUDED.consecutive_correct,
         weakness_score = EXCLUDED.weakness_score,
         last_trap_tag = COALESCE(EXCLUDED.last_trap_tag, card_mastery.last_trap_tag),
         next_review_at = EXCLUDED.next_review_at,
         last_attempted_at = NOW()`,
      [
        playerId,
        cardKey,
        qSpec.topicId,
        qSpec.subtopic,
        qSpec.cardLabel,
        cmUpdate.attempts,
        cmUpdate.correct,
        cmUpdate.wrong,
        cmUpdate.avgResponseMs,
        cmUpdate.easeFactor,
        cmUpdate.intervalDays,
        cmUpdate.consecutiveCorrect,
        cmUpdate.weaknessScore,
        isTrapError ? qSpec.trapTag : null,
        cmUpdate.nextReviewAt,
      ]
    );

    // Update session metrics & completion summary (attemptsMap already includes the new attempt)
    const attemptList = Object.values(attemptsMap);
    const answeredCount = attemptList.length;
    const correctCount = attemptList.filter((a) => a.isCorrect).length;
    const avgResponseMs =
      answeredCount > 0
        ? Math.round(attemptList.reduce((acc, a) => acc + a.responseTimeMs, 0) / answeredCount)
        : responseTimeMs;
    const bestCombo = Math.max(Number(sess.best_combo), nextCombo);
    const completedNow = answeredCount >= Number(sess.total_questions);

    let completionBonusXp = 0;
    let weaknessSummary: DailyWeaknessSnapshot | null = sess.weakness_summary;

    if (completedNow && sess.status !== 'completed') {
      completionBonusXp = sess.mode === 'daily' ? 35 : 20;

      // Summarize today's weak points from session attempts
      const topicErrors: Record<string, { label: string; wrong: number; slow: number }> = {};
      const trapsMissedSet = new Set<string>();
      let slowQuestionsCount = 0;

      for (const q of questions) {
        const att = attemptsMap[q.questionKey];
        if (!att) continue;
        if (!topicErrors[q.topicId]) {
          topicErrors[q.topicId] = { label: q.topicLabel, wrong: 0, slow: 0 };
        }
        if (!att.isCorrect) {
          topicErrors[q.topicId].wrong += 1;
          if (q.trapTag && TRAP_METADATA[q.trapTag]) {
            trapsMissedSet.add(TRAP_METADATA[q.trapTag].title);
          }
        }
        if (att.responseTimeMs > q.targetMs * 1.25) {
          slowQuestionsCount += 1;
          topicErrors[q.topicId].slow += 1;
        }
      }

      const rankedTopics = Object.entries(topicErrors)
        .filter(([, v]) => v.wrong > 0 || v.slow > 0)
        .sort((a, b) => b[1].wrong * 3 + b[1].slow - (a[1].wrong * 3 + a[1].slow));

      const weakestEntry = rankedTopics[0];
      weaknessSummary = {
        weakestTopicId: weakestEntry ? weakestEntry[0] : null,
        weakestTopicLabel: weakestEntry ? weakestEntry[1].label : null,
        trapsMissed: Array.from(trapsMissedSet),
        slowQuestionsCount,
        recommendation: weakestEntry
          ? `Drill ${weakestEntry[1].label} next (${weakestEntry[1].wrong} wrong, ${weakestEntry[1].slow} slow).`
          : slowQuestionsCount > 0
          ? `100% accurate! Push ${slowQuestionsCount} slower answers under RBI/SBI reflex speed.`
          : 'Clean sweep! All concepts answered accurately and at exam speed.',
      };
    }

    const totalXpAwarded = xpAwarded + completionBonusXp;
    const totalSessionXp = Number(sess.total_xp_earned) + totalXpAwarded;

    const updatedSessRes = await client.query<{
      id: string;
      quest_date: string | Date;
      mode: QuestMode;
      target_topic_id: string | null;
      total_questions: number;
      answered_count: number;
      correct_count: number;
      best_combo: number;
      total_xp_earned: number;
      avg_response_ms: number | null;
      status: 'in_progress' | 'completed';
      question_payload: QuestionSpec[];
      weakness_summary: DailyWeaknessSnapshot | null;
    }>(
      `UPDATE daily_sessions
       SET answered_count = $2,
           correct_count = $3,
           best_combo = $4,
           total_xp_earned = $5,
           avg_response_ms = $6,
           status = $7,
           weakness_summary = $8::jsonb,
           completed_at = CASE WHEN $7 = 'completed' AND completed_at IS NULL THEN NOW() ELSE completed_at END
       WHERE id = $1
       RETURNING id, quest_date, mode, target_topic_id, total_questions, answered_count,
                 correct_count, best_combo, total_xp_earned, avg_response_ms, status,
                 question_payload, weakness_summary`,
      [
        sess.id,
        answeredCount,
        correctCount,
        bestCombo,
        totalSessionXp,
        avgResponseMs,
        completedNow ? 'completed' : 'in_progress',
        weaknessSummary ? JSON.stringify(weaknessSummary) : null,
      ]
    );

    // Update player XP, gems, and daily streak
    const pPrevRes = await client.query<{
      id: string;
      sync_code: string;
      display_name: string;
      daily_goal: number;
      exam_focus: string;
      elo_rating: number;
      npa_recovered: number;
      current_streak: number;
      best_streak: number;
      last_completed_date: string | Date | null;
      total_xp: number;
      gems: number;
    }>(
      `SELECT id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
              current_streak, best_streak, last_completed_date, total_xp, gems
       FROM players WHERE id = $1 FOR UPDATE`,
      [playerId]
    );
    const pPrev = formatPlayerRow(pPrevRes.rows[0]);
    const eloUpdate = computeEloUpdate({
      playerElo: pPrev.eloRating ?? 1200,
      difficulty: qSpec.difficulty,
      isCorrect,
      responseTimeMs,
      targetMs: qSpec.targetMs,
    });
    const npaInc = cmUpdate.npaRecoveredNow ? 1 : 0;
    const questDateStr =
      sess.quest_date instanceof Date
        ? sess.quest_date.toISOString().slice(0, 10)
        : String(sess.quest_date).slice(0, 10);

    let nextStreak = pPrev.currentStreak;
    let nextBestStreak = pPrev.bestStreak;
    let nextLastDate = pPrev.lastCompletedDate;
    let streakGems = 0;

    if (completedNow && sess.mode === 'daily' && pPrev.lastCompletedDate !== questDateStr) {
      const yesterday = previousCalendarDate(questDateStr);
      nextStreak = pPrev.lastCompletedDate === yesterday ? pPrev.currentStreak + 1 : 1;
      nextBestStreak = Math.max(pPrev.bestStreak, nextStreak);
      nextLastDate = questDateStr;
      streakGems = 5;
    }

    const gemsAwarded = Math.max(0, Math.floor(totalXpAwarded / 10)) + streakGems;
    const pUpdRes = await client.query<{
      id: string;
      sync_code: string;
      display_name: string;
      daily_goal: number;
      exam_focus: string;
      elo_rating: number;
      npa_recovered: number;
      current_streak: number;
      best_streak: number;
      last_completed_date: string | Date | null;
      total_xp: number;
      gems: number;
    }>(
      `UPDATE players
       SET total_xp = total_xp + $2,
           gems = gems + $3,
           current_streak = $4,
           best_streak = $5,
           last_completed_date = $6::date,
           elo_rating = $7,
           npa_recovered = npa_recovered + $8,
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
                 current_streak, best_streak, last_completed_date, total_xp, gems`,
      [playerId, totalXpAwarded, gemsAwarded, nextStreak, nextBestStreak, nextLastDate, eloUpdate.nextElo, npaInc]
    );

    const latestExp = resolveCatalogExplanation(qSpec);
    return {
      accepted: true,
      duplicate: false,
      isCorrect,
      correctOption: qSpec.correctOption,
      explanation: latestExp.explanation,
      xpAwarded: totalXpAwarded,
      gemsAwarded,
      eloDelta: eloUpdate.delta,
      npaRecoveredNow: cmUpdate.npaRecoveredNow,
      session: formatSessionRow(updatedSessRes.rows[0], attemptsMap),
      player: formatPlayerRow(pUpdRes.rows[0]),
    };
  });

  if ('error' in outcome) {
    return c.json({ error: outcome.error }, outcome.status as 400 | 404);
  }
  return c.json(outcome);
});

// Full Weak-Point & Improvement Analytics
app.get('/api/analytics', async (c) => {
  const playerId = c.get('playerId');
  const rawDate = c.req.query('date');
  const todayDate = rawDate && isValidDateStr(rawDate) ? rawDate : getTodayUtcDate();

  const client = await pool.connect();
  try {
    const analytics = await buildAnalyticsResponse(client, playerId, todayDate);
    return c.json(analytics);
  } finally {
    client.release();
  }
});

async function loadSyncStateTx(client: PoolClient, playerId: string): Promise<SyncStateDTO> {
  const [pRes, sRes] = await Promise.all([
    client.query<{ pinned_card_ids: unknown; level_bests: unknown; updated_at: Date | string }>(
      `SELECT pinned_card_ids, level_bests, updated_at FROM players WHERE id = $1`,
      [playerId]
    ),
    client.query<{ concept_state: unknown; ga_state: unknown; updated_at: Date | string }>(
      `SELECT concept_state, ga_state, updated_at FROM player_study_state WHERE player_id = $1`,
      [playerId]
    ),
  ]);

  const rawPins = pRes.rows[0]?.pinned_card_ids;
  const pinnedCardIds = Array.isArray(rawPins)
    ? Array.from(new Set(rawPins.filter((x): x is string => typeof x === 'string')))
    : [];
  const rawBests = pRes.rows[0]?.level_bests;
  const levelBests: Record<string, number> = {};
  if (rawBests && typeof rawBests === 'object' && !Array.isArray(rawBests)) {
    for (const [k, v] of Object.entries(rawBests as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isFinite(v)) levelBests[k] = Math.max(0, Math.round(v));
    }
  }

  const nowIso = new Date().toISOString();
  const sRow = sRes.rows[0];
  const updatedAt = sRow?.updated_at
    ? sRow.updated_at instanceof Date
      ? sRow.updated_at.toISOString()
      : String(sRow.updated_at)
    : nowIso;

  return {
    concept: normalizeConceptSync(sRow?.concept_state, updatedAt),
    ga: normalizeGaSync(sRow?.ga_state, updatedAt),
    pinnedCardIds,
    levelBests,
    updatedAt,
  };
}

// Unified 2-way read/study sync state (Concept Library + GA Desk + Dojo pins + Match bests)
app.get('/api/sync/state', async (c) => {
  const playerId = c.get('playerId');
  const client = await pool.connect();
  try {
    const state = await loadSyncStateTx(client, playerId);
    return c.json(state);
  } finally {
    client.release();
  }
});

// Merge initial local progress OR apply explicit add/remove ops so unmarking read never resurrects
app.post('/api/sync/state', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{
    merge?: {
      concept?: unknown;
      ga?: unknown;
      pinnedCardIds?: unknown;
      levelBests?: unknown;
    };
    ops?: unknown;
  }>().catch(() => null);

  if (!body) {
    return c.json({ error: 'Invalid sync payload' }, 400);
  }

  const nextState = await withTransaction(async (client) => {
    const nowIso = new Date().toISOString();
    let current = await loadSyncStateTx(client, playerId);
    let pinsDirty = false;
    let bestsDirty = false;

    if (body.merge && typeof body.merge === 'object') {
      if (body.merge.concept) {
        current = {
          ...current,
          concept: mergeConceptStates(current.concept, body.merge.concept as Partial<SyncStateDTO['concept']>, nowIso),
        };
      }
      if (body.merge.ga) {
        current = {
          ...current,
          ga: mergeGaStates(current.ga, body.merge.ga as Partial<SyncStateDTO['ga']>, nowIso),
        };
      }
      if (Array.isArray(body.merge.pinnedCardIds)) {
        const mergedPins = Array.from(
          new Set([
            ...current.pinnedCardIds,
            ...body.merge.pinnedCardIds.filter((x): x is string => typeof x === 'string' && x.length > 0 && x.length <= 64),
          ])
        ).slice(0, 300);
        if (mergedPins.length !== current.pinnedCardIds.length) {
          current = { ...current, pinnedCardIds: mergedPins };
          pinsDirty = true;
        }
      }
      if (body.merge.levelBests && typeof body.merge.levelBests === 'object' && !Array.isArray(body.merge.levelBests)) {
        const nextBests = { ...current.levelBests };
        for (const [k, v] of Object.entries(body.merge.levelBests as Record<string, unknown>)) {
          if (typeof v === 'number' && Number.isFinite(v)) {
            const rounded = Math.max(0, Math.round(v));
            if (rounded > (nextBests[k] ?? 0)) {
              nextBests[k] = rounded;
              bestsDirty = true;
            }
          }
        }
        if (bestsDirty) {
          current = { ...current, levelBests: nextBests };
        }
      }
    }

    if (Array.isArray(body.ops) && body.ops.length > 0) {
      const validOps = body.ops.slice(0, 300) as SyncOp[];
      const prevPins = JSON.stringify(current.pinnedCardIds);
      const prevBests = JSON.stringify(current.levelBests);
      current = applySyncOps(current, validOps, nowIso);
      if (JSON.stringify(current.pinnedCardIds) !== prevPins) pinsDirty = true;
      if (JSON.stringify(current.levelBests) !== prevBests) bestsDirty = true;
    }

    await client.query(
      `INSERT INTO player_study_state (player_id, concept_state, ga_state, updated_at)
       VALUES ($1, $2::jsonb, $3::jsonb, NOW())
       ON CONFLICT (player_id)
       DO UPDATE SET
         concept_state = EXCLUDED.concept_state,
         ga_state = EXCLUDED.ga_state,
         updated_at = NOW()`,
      [playerId, JSON.stringify(current.concept), JSON.stringify(current.ga)]
    );

    if (pinsDirty) {
      await syncPinnedCardsInTx(client, playerId, current.pinnedCardIds);
    }
    if (bestsDirty) {
      await client.query(
        `UPDATE players SET level_bests = $2::jsonb, updated_at = NOW() WHERE id = $1`,
        [playerId, JSON.stringify(current.levelBests)]
      );
    }

    return { ...current, updatedAt: nowIso };
  });

  return c.json(nextState);
});

// Sync pinned cards and Match Madness personal bests from existing Dojo screen
app.post('/api/sync-dojo', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{
    pinnedCardIds?: unknown;
    levelBests?: unknown;
    matchRun?: { topicId?: unknown; pairsMatched?: unknown };
  }>().catch(() => null);

  if (!body) {
    return c.json({ error: 'Invalid payload' }, 400);
  }

  await withTransaction(async (client) => {
    if (Array.isArray(body.pinnedCardIds)) {
      await syncPinnedCardsInTx(client, playerId, body.pinnedCardIds as string[]);
    }
    if (body.levelBests && typeof body.levelBests === 'object' && !Array.isArray(body.levelBests)) {
      await client.query(
        `UPDATE players SET level_bests = $2::jsonb, updated_at = NOW() WHERE id = $1`,
        [playerId, JSON.stringify(body.levelBests)]
      );
    }
    if (
      body.matchRun &&
      typeof body.matchRun.topicId === 'string' &&
      typeof body.matchRun.pairsMatched === 'number' &&
      Number.isFinite(body.matchRun.pairsMatched)
    ) {
      await client.query(
        `INSERT INTO match_madness_runs (player_id, topic_id, pairs_matched)
         VALUES ($1, $2, $3)`,
        [playerId, body.matchRun.topicId.slice(0, 64), Math.max(0, Math.round(body.matchRun.pairsMatched))]
      );
    }
  });

  return c.json({ ok: true });
});

// Update player display name, daily question goal (5, 10, 15), or exam focus
app.patch('/api/profile', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{
    displayName?: unknown;
    dailyGoal?: unknown;
    examFocus?: unknown;
  }>().catch(() => null);

  if (!body) {
    return c.json({ error: 'Invalid JSON body' }, 400);
  }

  const displayName =
    typeof body.displayName === 'string' && body.displayName.trim().length > 0
      ? body.displayName.trim().slice(0, 32)
      : null;
  const dailyGoal =
    typeof body.dailyGoal === 'number' && [5, 10, 15].includes(body.dailyGoal)
      ? body.dailyGoal
      : null;
  const examFocus =
    typeof body.examFocus === 'string' && VALID_EXAM_FOCUS.includes(body.examFocus as ExamFocus)
      ? body.examFocus
      : null;

  const client = await pool.connect();
  try {
    const res = await client.query<{
      id: string;
      sync_code: string;
      display_name: string;
      daily_goal: number;
      exam_focus: string;
      elo_rating: number;
      npa_recovered: number;
      current_streak: number;
      best_streak: number;
      last_completed_date: string | Date | null;
      total_xp: number;
      gems: number;
    }>(
      `UPDATE players
       SET display_name = COALESCE($2, display_name),
           daily_goal = COALESCE($3, daily_goal),
           exam_focus = COALESCE($4, exam_focus),
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
                 current_streak, best_streak, last_completed_date, total_xp, gems`,
      [playerId, displayName, dailyGoal, examFocus]
    );
    return c.json({ player: formatPlayerRow(res.rows[0]) });
  } finally {
    client.release();
  }
});

// ============================================================
// DeepSeek V4.1 Flash (Fireworks AI) Brain Routes
// Strictly read-only coaching & explanations — NEVER mutates XP, Elo, scores, or streaks!
// ============================================================

function sanitizeQuestionContext(raw: unknown): AiQuestionContext | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const questionKey =
    typeof obj.questionKey === 'string' && obj.questionKey.trim().length > 0
      ? obj.questionKey.trim().slice(0, 120)
      : '';
  const prompt =
    typeof obj.prompt === 'string' && obj.prompt.trim().length > 0
      ? obj.prompt.trim().slice(0, 1600)
      : '';
  const correctOption =
    typeof obj.correctOption === 'string' && obj.correctOption.trim().length > 0
      ? obj.correctOption.trim().slice(0, 200)
      : '';
  const topicId =
    typeof obj.topicId === 'string' && obj.topicId.trim().length > 0
      ? obj.topicId.trim().slice(0, 64)
      : 'general';
  if (!questionKey || !prompt || !correctOption) return null;

  const rawOptions = Array.isArray(obj.options)
    ? obj.options.filter((x): x is string => typeof x === 'string').slice(0, 6).map((s) => s.slice(0, 200))
    : [];

  // Prefer canonical catalog metadata when questionKey matches & answer matches
  const cat = getCatalogQuestionByKey(questionKey);
  const useCat = cat && cat.correctOption.trim() === correctOption;

  return {
    questionKey,
    topicId: useCat ? cat.topicId : topicId,
    subtopic:
      useCat
        ? cat.subtopic
        : typeof obj.subtopic === 'string'
        ? obj.subtopic.slice(0, 64)
        : undefined,
    trapTag:
      useCat
        ? cat.trapTag
        : typeof obj.trapTag === 'string'
        ? obj.trapTag.slice(0, 64)
        : null,
    prompt: useCat ? cat.prompt : prompt,
    options: useCat ? cat.options : rawOptions,
    correctOption,
    chosenOption:
      typeof obj.chosenOption === 'string' ? obj.chosenOption.trim().slice(0, 200) : undefined,
    baseExplanation:
      useCat
        ? cat.explanation
        : typeof obj.baseExplanation === 'string'
        ? obj.baseExplanation.trim().slice(0, 1200)
        : undefined,
    isSkipped: Boolean(obj.isSkipped),
    responseTimeMs:
      typeof obj.responseTimeMs === 'number' && Number.isFinite(obj.responseTimeMs)
        ? Math.max(0, Math.round(obj.responseTimeMs))
        : undefined,
    targetMs:
      typeof obj.targetMs === 'number' && Number.isFinite(obj.targetMs)
        ? Math.max(0, Math.round(obj.targetMs))
        : undefined,
  };
}

function sanitizeThreadId(raw: unknown): string {
  if (typeof raw !== 'string') return 'general';
  const clean = raw.trim().replace(/[^a-zA-Z0-9:_-]/g, '_').slice(0, 120);
  return clean.length > 0 ? clean : 'general';
}

app.get('/api/ai/status', (c) => {
  return c.json({
    configured: isFireworksConfigured(),
    provider: 'fireworks',
    model: getFireworksModel(),
  });
});

app.post('/api/ai/explain', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{ question?: unknown }>().catch(() => null);
  const question = sanitizeQuestionContext(body?.question ?? body);
  if (!question) {
    return c.json({ error: 'Valid question payload (questionKey, prompt, correctOption) is required' }, 400);
  }

  const client = await pool.connect();
  try {
    const pRes = await client.query<{ exam_focus: string }>(
      `SELECT exam_focus FROM players WHERE id = $1`,
      [playerId]
    );
    const examFocus = normalizeExamFocus(pRes.rows[0]?.exam_focus);

    const isWrong =
      !question.isSkipped &&
      Boolean(question.chosenOption) &&
      question.chosenOption!.trim() !== question.correctOption.trim();
    const outcomeKey = question.isSkipped
      ? 'skipped'
      : isWrong
      ? `wrong:${question.chosenOption!.trim().toLowerCase().slice(0, 48)}`
      : question.chosenOption
      ? 'solved'
      : 'review';
    const cacheKey = sha256Hex(
      `${AI_PROMPT_VERSION}|${examFocus}|${question.questionKey}|${question.correctOption}|${outcomeKey}`
    );

    const cacheRes = await client.query<{
      model: string;
      response_json: AiTutorExplanationDTO;
    }>(
      `SELECT model, response_json
       FROM ai_explanation_cache
       WHERE cache_key = $1
       LIMIT 1`,
      [cacheKey]
    );

    if (cacheRes.rows.length > 0 && cacheRes.rows[0].response_json) {
      const cachedExp = cacheRes.rows[0].response_json;
      return c.json({
        explanation: {
          ...cachedExp,
          cached: true,
          model: cacheRes.rows[0].model,
          answerVerification: `Correct Answer: ${question.correctOption}`,
        } satisfies AiTutorExplanationDTO,
      });
    }

    const knowledgeSnippets = retrieveKnowledgeContext(
      `${question.topicId} ${question.subtopic ?? ''} ${question.prompt} ${question.correctOption}`,
      5
    );
    const { system, user } = buildDeepExplainPrompts({ question, examFocus, knowledgeSnippets });
    const aiRes = await callFireworksChat({
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      temperature: 0.2,
      maxTokens: 3200,
      reasoningEffort: 'low',
      jsonMode: true,
      timeoutMs: 45000,
    });

    const parsed = extractJsonObject<Partial<AiTutorExplanationDTO>>(aiRes.content);
    const steps = Array.isArray(parsed.examShortcutSteps)
      ? parsed.examShortcutSteps
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .slice(0, 6)
      : [];

    const explanation: AiTutorExplanationDTO = {
      cached: false,
      model: aiRes.model,
      headline:
        typeof parsed.headline === 'string' && parsed.headline.trim()
          ? parsed.headline.trim().slice(0, 90)
          : 'Step-by-Step Shortcut Breakdown',
      coreConcept:
        typeof parsed.coreConcept === 'string' && parsed.coreConcept.trim()
          ? parsed.coreConcept.trim()
          : question.baseExplanation || 'Apply the core exam ratio/shortcut directly.',
      intuition:
        typeof parsed.intuition === 'string' && parsed.intuition.trim()
          ? parsed.intuition.trim()
          : 'Break the problem down into the cleanest base unit before computing.',
      examShortcutSteps:
        steps.length > 0
          ? steps
          : [question.baseExplanation || `Evaluate carefully to reach ${question.correctOption}.`],
      traditionalTrapCheck:
        typeof parsed.traditionalTrapCheck === 'string' && parsed.traditionalTrapCheck.trim()
          ? parsed.traditionalTrapCheck.trim()
          : 'Double-check the dividing base, signs, and units before locking your option.',
      alternativeMethod:
        typeof parsed.alternativeMethod === 'string' && parsed.alternativeMethod.trim()
          ? parsed.alternativeMethod.trim()
          : undefined,
      // Always lock answerVerification to the deterministic official correctOption
      answerVerification: `Correct Answer: ${question.correctOption}`,
      memoryHook:
        typeof parsed.memoryHook === 'string' && parsed.memoryHook.trim()
          ? parsed.memoryHook.trim()
          : `Always verify base, sign, and unit before picking.`,
      timeBudgetTip:
        typeof parsed.timeBudgetTip === 'string' && parsed.timeBudgetTip.trim()
          ? parsed.timeBudgetTip.trim()
          : `Aim under ${Math.round((question.targetMs ?? 8000) / 1000)}s; skip rather than guess.`,
      drillSuggestion:
        typeof parsed.drillSuggestion === 'string' && parsed.drillSuggestion.trim()
          ? parsed.drillSuggestion.trim()
          : 'Review this card in your next 5-question focused drill.',
    };

    await client
      .query(
        `INSERT INTO ai_explanation_cache (
           cache_key, question_key, exam_focus, prompt_version, model, response_json,
           prompt_tokens, completion_tokens
         )
         VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8)
         ON CONFLICT (cache_key) DO NOTHING`,
        [
          cacheKey,
          question.questionKey,
          examFocus,
          AI_PROMPT_VERSION,
          aiRes.model,
          JSON.stringify(explanation),
          aiRes.promptTokens,
          aiRes.completionTokens,
        ]
      )
      .catch(() => {});

    return c.json({ explanation });
  } catch (err) {
    if (err instanceof AiNotConfiguredError) {
      return c.json({ error: err.message, code: 'AI_NOT_CONFIGURED' }, 503);
    }
    return c.json(
      { error: err instanceof Error ? err.message : 'AI explanation failed' },
      502
    );
  } finally {
    client.release();
  }
});

app.post('/api/ai/coach', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{ date?: unknown }>().catch(() => null);
  const todayDate = body && isValidDateStr(body.date) ? body.date : getTodayUtcDate();

  const client = await pool.connect();
  try {
    const analytics = await buildAnalyticsResponse(client, playerId, todayDate);
    const examFocus = analytics.player.examFocus;
    const { system, user } = buildDailyCoachPrompts({ analytics, examFocus });

    const aiRes = await callFireworksChat({
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      temperature: 0.25,
      maxTokens: 2200,
      reasoningEffort: 'low',
      jsonMode: true,
      timeoutMs: 45000,
    });

    const parsed = extractJsonObject<Partial<AiDailyCoachDTO>>(aiRes.content);
    const validIds = new Set(
      analytics.topics.filter((t) => t.topicId !== 'formula-mix').map((t) => t.topicId)
    );
    const recTopic =
      typeof parsed.recommendedTopicId === 'string' && validIds.has(parsed.recommendedTopicId)
        ? parsed.recommendedTopicId
        : analytics.actionPlan[0]?.topicId ?? null;

    const mission = Array.isArray(parsed.todayMission)
      ? parsed.todayMission
          .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
          .slice(0, 4)
      : [];

    const coach: AiDailyCoachDTO = {
      generatedAt: new Date().toISOString(),
      model: aiRes.model,
      readinessVerdict:
        typeof parsed.readinessVerdict === 'string' && parsed.readinessVerdict.trim()
          ? parsed.readinessVerdict.trim()
          : analytics.topperBenchmark.executiveVerdict,
      biggestLeak:
        typeof parsed.biggestLeak === 'string' && parsed.biggestLeak.trim()
          ? parsed.biggestLeak.trim()
          : 'Complete more timed drills to pinpoint your highest-cost error pattern.',
      todayMission:
        mission.length > 0
          ? mission
          : [
              'Complete today’s Daily Quest under target pace.',
              'Review every wrong and skipped question inside Black Ledger.',
              'Run one 5-question drill on your lowest-mastery topic.',
            ],
      skipStrategyTip:
        typeof parsed.skipStrategyTip === 'string' && parsed.skipStrategyTip.trim()
          ? parsed.skipStrategyTip.trim()
          : 'Skip any stuck question at 30–40s instead of risking negative marks.',
      recommendedTopicId: recTopic,
      recommendedActionLabel:
        typeof parsed.recommendedActionLabel === 'string' && parsed.recommendedActionLabel.trim()
          ? parsed.recommendedActionLabel.trim().slice(0, 28)
          : 'START 5-Q DRILL',
      encouragement:
        typeof parsed.encouragement === 'string' && parsed.encouragement.trim()
          ? parsed.encouragement.trim()
          : 'Steady accuracy beats rushed guessing every single exam day.',
    };

    return c.json({ coach });
  } catch (err) {
    if (err instanceof AiNotConfiguredError) {
      return c.json({ error: err.message, code: 'AI_NOT_CONFIGURED' }, 503);
    }
    return c.json(
      { error: err instanceof Error ? err.message : 'AI daily coach failed' },
      502
    );
  } finally {
    client.release();
  }
});

app.get('/api/ai/chat', async (c) => {
  const playerId = c.get('playerId');
  const threadId = sanitizeThreadId(c.req.query('threadId'));

  const client = await pool.connect();
  try {
    const res = await client.query<{
      id: string;
      thread_id: string;
      role: 'user' | 'assistant';
      content: string;
      question_key: string | null;
      model: string | null;
      created_at: Date;
    }>(
      `SELECT id, thread_id, role, content, question_key, model, created_at
       FROM ai_chat_messages
       WHERE player_id = $1 AND thread_id = $2
       ORDER BY created_at DESC
       LIMIT 40`,
      [playerId, threadId]
    );
    const messages: AiChatMessageDTO[] = res.rows.reverse().map((r) => ({
      id: r.id,
      threadId: r.thread_id,
      role: r.role,
      content: r.content,
      questionKey: r.question_key,
      model: r.model,
      createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    }));
    return c.json({ threadId, messages });
  } finally {
    client.release();
  }
});

app.post('/api/ai/chat', async (c) => {
  const playerId = c.get('playerId');
  const body = await c.req.json<{
    message?: unknown;
    threadId?: unknown;
    date?: unknown;
    questionContext?: unknown;
  }>().catch(() => null);

  const userMessage =
    typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';
  if (!userMessage) {
    return c.json({ error: 'message is required' }, 400);
  }

  const threadId = sanitizeThreadId(body?.threadId);
  const todayDate = body && isValidDateStr(body.date) ? body.date : getTodayUtcDate();
  const questionContext = sanitizeQuestionContext(body?.questionContext);

  const client = await pool.connect();
  try {
    if (!isFireworksConfigured()) {
      return c.json(
        { error: 'Fireworks API key is not configured on the server yet.', code: 'AI_NOT_CONFIGURED' },
        503
      );
    }

    const analytics = await buildAnalyticsResponse(client, playerId, todayDate);
    const weakestTopics = analytics.topics
      .filter((t) => t.attempts > 0 && (t.band === 'critical' || t.band === 'needs_drill'))
      .slice(0, 3)
      .map((t) => `${t.shortLabel} (${t.accuracyPct}%)`);
    const topTraps = analytics.trapPatterns.slice(0, 3).map((t) => `${t.title} (${t.errorCount}x)`);
    const qSec = analytics.sections.quant;
    const rSec = analytics.sections.reasoning;
    const gSec = analytics.sections.ga;
    const sectionSummary = `Quant ${qSec.readinessScore}% (${qSec.overallAccuracyPct}% acc, ${qSec.chaptersReadCount}/${qSec.chaptersTotalCount} ch read) | Reasoning ${rSec.readinessScore}% (${rSec.overallAccuracyPct}% acc, ${rSec.chaptersReadCount}/${rSec.chaptersTotalCount} ch read) | GA ${gSec.readinessPct}% (${gSec.capsulesRead}/${gSec.capsulesTotal} capsules read, ${gSec.accuracyPct}% acc, ${gSec.dueSrsCount} SRS due, ${gSec.gaStreak}d streak)`;

    const knowledgeSnippets = retrieveKnowledgeContext(
      `${userMessage} ${questionContext?.prompt ?? ''} ${questionContext?.topicId ?? ''} ${questionContext?.subtopic ?? ''}`,
      8
    );

    const systemPrompt = buildCoachChatSystemPrompt({
      examFocus: analytics.player.examFocus,
      playerSnapshot: {
        displayName: analytics.player.displayName,
        readinessScore: analytics.overview.readinessScore,
        accuracyPct: analytics.overview.overallAccuracyPct,
        eloRating: analytics.overview.eloRating,
        streak: analytics.player.currentStreak,
        weakestTopics,
        topTraps,
        sectionSummary,
      },
      questionContext,
      knowledgeSnippets,
    });

    const histRes = await client.query<{ role: 'user' | 'assistant'; content: string }>(
      `SELECT role, content
       FROM ai_chat_messages
       WHERE player_id = $1 AND thread_id = $2
       ORDER BY created_at DESC
       LIMIT 10`,
      [playerId, threadId]
    );
    const history = histRes.rows.reverse().map((r) => ({
      role: r.role,
      content: r.content,
    }));

    const aiRes = await callFireworksChat({
      messages: [
        { role: 'system', content: systemPrompt },
        ...history,
        { role: 'user', content: userMessage },
      ],
      temperature: 0.4,
      maxTokens: 2400,
      reasoningEffort: 'low',
      timeoutMs: 45000,
    });

    const savedUser = await client.query<{ id: string; created_at: Date }>(
      `INSERT INTO ai_chat_messages (player_id, thread_id, question_key, role, content)
       VALUES ($1, $2, $3, 'user', $4)
       RETURNING id, created_at`,
      [playerId, threadId, questionContext?.questionKey ?? null, userMessage]
    );
    const savedReply = await client.query<{ id: string; created_at: Date }>(
      `INSERT INTO ai_chat_messages (player_id, thread_id, question_key, role, content, model)
       VALUES ($1, $2, $3, 'assistant', $4, $5)
       RETURNING id, created_at`,
      [playerId, threadId, questionContext?.questionKey ?? null, aiRes.content, aiRes.model]
    );

    const userMsgDto: AiChatMessageDTO = {
      id: savedUser.rows[0].id,
      threadId,
      role: 'user',
      content: userMessage,
      questionKey: questionContext?.questionKey ?? null,
      createdAt: savedUser.rows[0].created_at.toISOString(),
    };
    const replyDto: AiChatMessageDTO = {
      id: savedReply.rows[0].id,
      threadId,
      role: 'assistant',
      content: aiRes.content,
      questionKey: questionContext?.questionKey ?? null,
      model: aiRes.model,
      createdAt: savedReply.rows[0].created_at.toISOString(),
    };

    return c.json({ userMessage: userMsgDto, reply: replyDto });
  } catch (err) {
    if (err instanceof AiNotConfiguredError) {
      return c.json({ error: err.message, code: 'AI_NOT_CONFIGURED' }, 503);
    }
    return c.json(
      { error: err instanceof Error ? err.message : 'AI chat failed' },
      502
    );
  } finally {
    client.release();
  }
});

app.delete('/api/ai/chat', async (c) => {
  const playerId = c.get('playerId');
  const threadId = sanitizeThreadId(c.req.query('threadId'));

  const client = await pool.connect();
  try {
    await client.query(
      `DELETE FROM ai_chat_messages WHERE player_id = $1 AND thread_id = $2`,
      [playerId, threadId]
    );
    return c.json({ ok: true, threadId });
  } finally {
    client.release();
  }
});

export default app;
