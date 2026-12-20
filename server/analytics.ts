import { PoolClient } from 'pg';
import { getTopicPillar, SKILL_PILLARS } from '../shared/examCatalog';
import { ALL_EXAM_LEVELS, getTopicTargetMs, TRAP_METADATA } from '../shared/questionEngine';
import { estimatePercentileBand, TOPPER_BENCHMARKS } from '../shared/topperBenchmarks';
import {
  AnalyticsResponseDTO,
  BlackLedgerItemDTO,
  DailyHistoryPointDTO,
  ExamFocus,
  HeatmapDayDTO,
  ImprovementActionDTO,
  PacingPointDTO,
  PillarScoreDTO,
  PlayerProfileDTO,
  QuestMode,
  SkillPillarId,
  SubtopicMasteryDTO,
  TopperBenchmarkDTO,
  TopperMetricDeltaDTO,
  TopperPillarDeltaDTO,
  TopicMasteryDTO,
  TrapPatternDTO,
  WeakItemDTO,
} from '../shared/types';
import {
  applyEbbinghausDecay,
  clamp,
  computeCadreRank,
  computeMasteryBand,
  computeMasteryScore,
  computeRecentAccuracy,
  computeSpeedScore,
  getNegativePenalty,
  RecentResultEntry,
} from './scoring';

export function formatPlayerRow(row: {
  id: string;
  sync_code: string;
  display_name: string;
  daily_goal: number;
  exam_focus?: string | null;
  elo_rating?: number | null;
  npa_recovered?: number | null;
  current_streak: number;
  best_streak: number;
  last_completed_date: string | Date | null;
  total_xp: number;
  gems: number;
}): PlayerProfileDTO {
  let lastCompletedDate: string | null = null;
  if (row.last_completed_date instanceof Date) {
    lastCompletedDate = row.last_completed_date.toISOString().slice(0, 10);
  } else if (typeof row.last_completed_date === 'string') {
    lastCompletedDate = row.last_completed_date.slice(0, 10);
  }
  const examFocus: ExamFocus =
    row.exam_focus === 'sbi-po-mains'
      ? 'sbi-po-mains'
      : row.exam_focus === 'sbi-po-pre' || row.exam_focus === 'sbi-po'
      ? 'sbi-po-pre'
      : 'rbi-grade-a';
  return {
    playerId: row.id,
    syncCode: row.sync_code,
    displayName: row.display_name,
    dailyGoal: Number(row.daily_goal) || 10,
    examFocus,
    currentStreak: Number(row.current_streak) || 0,
    bestStreak: Number(row.best_streak) || 0,
    lastCompletedDate,
    totalXp: Number(row.total_xp) || 0,
    gems: Number(row.gems) || 0,
    eloRating: Number(row.elo_rating ?? 1200),
    npaRecovered: Number(row.npa_recovered ?? 0),
  };
}

export async function buildAnalyticsResponse(
  client: PoolClient,
  playerId: string,
  todayDate: string
): Promise<AnalyticsResponseDTO> {
  const playerRes = await client.query<{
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
    pinned_card_ids: string[];
  }>(
    `SELECT id, sync_code, display_name, daily_goal, exam_focus, elo_rating, npa_recovered,
            current_streak, best_streak, last_completed_date, total_xp, gems, pinned_card_ids
     FROM players
     WHERE id = $1`,
    [playerId]
  );

  if (playerRes.rows.length === 0) {
    throw new Error('Player not found');
  }
  const pRow = playerRes.rows[0];
  const player = formatPlayerRow(pRow);
  const pinnedSet = new Set<string>(Array.isArray(pRow.pinned_card_ids) ? pRow.pinned_card_ids : []);

  const todaySessionRes = await client.query<{
    status: 'in_progress' | 'completed';
    answered_count: number;
    total_questions: number;
    correct_count: number;
  }>(
    `SELECT status, answered_count, total_questions, correct_count
     FROM daily_sessions
     WHERE player_id = $1 AND quest_date = $2::date AND mode = 'daily'
     LIMIT 1`,
    [playerId, todayDate]
  );

  const todayRow = todaySessionRes.rows[0];
  const todayStatus: AnalyticsResponseDTO['todayStatus'] = todayRow
    ? {
        questDate: todayDate,
        hasSession: true,
        status: todayRow.status,
        answeredCount: Number(todayRow.answered_count),
        totalQuestions: Number(todayRow.total_questions),
        correctCount: Number(todayRow.correct_count),
      }
    : {
        questDate: todayDate,
        hasSession: false,
        status: 'not_started',
        answeredCount: 0,
        totalQuestions: player.dailyGoal,
        correctCount: 0,
      };

  const tmRes = await client.query<{
    topic_id: string;
    subtopic: string;
    attempts: number;
    correct: number;
    wrong: number;
    trap_errors: number;
    slow_correct: number;
    total_response_ms: string;
    recent_results: RecentResultEntry[];
    mastery_score: string;
    last_practiced_at: Date | string | null;
  }>(
    `SELECT topic_id, subtopic, attempts, correct, wrong, trap_errors, slow_correct,
            total_response_ms, recent_results, mastery_score, last_practiced_at
     FROM topic_mastery
     WHERE player_id = $1`,
    [playerId]
  );

  const subtopicsByTopic: Record<string, SubtopicMasteryDTO[]> = {};
  const topicAgg: Record<
    string,
    {
      attempts: number;
      correct: number;
      wrong: number;
      trapErrors: number;
      slowCorrect: number;
      totalMs: number;
      recent: RecentResultEntry[];
      lastPracticedMs: number;
    }
  > = {};

  for (const r of tmRes.rows) {
    const attempts = Number(r.attempts);
    const correct = Number(r.correct);
    const wrong = Number(r.wrong);
    const totalMs = Number(r.total_response_ms);
    const avgMs = attempts > 0 ? Math.round(totalMs / attempts) : 0;
    const rawMastery = Number(r.mastery_score);
    const decayedMastery = applyEbbinghausDecay(rawMastery, attempts, r.last_practiced_at);
    const practicedMs = r.last_practiced_at ? new Date(r.last_practiced_at).getTime() : 0;

    if (!subtopicsByTopic[r.topic_id]) subtopicsByTopic[r.topic_id] = [];
    subtopicsByTopic[r.topic_id].push({
      subtopic: r.subtopic,
      attempts,
      correct,
      wrong,
      accuracyPct: attempts > 0 ? Math.round((correct / attempts) * 100) : 0,
      avgResponseMs: avgMs,
      masteryScore: Math.round(decayedMastery),
      band: computeMasteryBand(decayedMastery, attempts),
    });

    if (!topicAgg[r.topic_id]) {
      topicAgg[r.topic_id] = {
        attempts: 0,
        correct: 0,
        wrong: 0,
        trapErrors: 0,
        slowCorrect: 0,
        totalMs: 0,
        recent: [],
        lastPracticedMs: 0,
      };
    }
    const agg = topicAgg[r.topic_id];
    agg.attempts += attempts;
    agg.correct += correct;
    agg.wrong += wrong;
    agg.trapErrors += Number(r.trap_errors);
    agg.slowCorrect += Number(r.slow_correct);
    agg.totalMs += totalMs;
    agg.lastPracticedMs = Math.max(agg.lastPracticedMs, practicedMs);
    if (Array.isArray(r.recent_results)) {
      agg.recent.push(...r.recent_results);
    }
  }

  let totalAttempts = 0;
  let totalCorrect = 0;
  let totalWeightedMs = 0;
  let masterySum = 0;
  let testedTopicsCount = 0;

  const topics: TopicMasteryDTO[] = ALL_EXAM_LEVELS.map((lvl) => {
    const agg = topicAgg[lvl.id];
    const targetMs = getTopicTargetMs(lvl.id);
    let pinnedCount = 0;
    for (const c of lvl.cards) {
      if (pinnedSet.has(c.id)) pinnedCount++;
    }

    if (!agg || agg.attempts === 0) {
      return {
        topicId: lvl.id,
        title: lvl.title,
        shortLabel: lvl.shortLabel,
        icon: lvl.icon,
        attempts: 0,
        correct: 0,
        wrong: 0,
        trapErrors: 0,
        slowCorrect: 0,
        accuracyPct: 0,
        recentAccuracyPct: 0,
        avgResponseMs: 0,
        targetMs,
        speedScore: 0,
        masteryScore: 0,
        band: 'untested',
        pinnedCount,
        subtopics: [],
      };
    }

    const avgMs = Math.round(agg.totalMs / agg.attempts);
    const recentSlice = agg.recent.slice(-20);
    const recentAcc = Math.round(computeRecentAccuracy(recentSlice, agg.attempts, agg.correct));
    const speedScore = computeSpeedScore(avgMs, targetMs);
    const rawTopicMastery = computeMasteryScore({
      recentResults: recentSlice,
      attempts: agg.attempts,
      correct: agg.correct,
      avgResponseMs: avgMs,
      targetMs,
      trapErrors: agg.trapErrors,
    });
    const masteryScore = Math.round(
      applyEbbinghausDecay(
        rawTopicMastery,
        agg.attempts,
        agg.lastPracticedMs > 0 ? new Date(agg.lastPracticedMs) : null
      )
    );

    totalAttempts += agg.attempts;
    totalCorrect += agg.correct;
    totalWeightedMs += agg.totalMs;
    masterySum += masteryScore;
    testedTopicsCount += 1;

    const subtopics = (subtopicsByTopic[lvl.id] ?? []).sort((a, b) => a.masteryScore - b.masteryScore);

    return {
      topicId: lvl.id,
      title: lvl.title,
      shortLabel: lvl.shortLabel,
      icon: lvl.icon,
      attempts: agg.attempts,
      correct: agg.correct,
      wrong: agg.wrong,
      trapErrors: agg.trapErrors,
      slowCorrect: agg.slowCorrect,
      accuracyPct: Math.round((agg.correct / agg.attempts) * 100),
      recentAccuracyPct: recentAcc,
      avgResponseMs: avgMs,
      targetMs,
      speedScore,
      masteryScore,
      band: computeMasteryBand(masteryScore, agg.attempts),
      pinnedCount,
      subtopics,
    };
  });

  // Sort tested weak topics first, then untested, then mastered
  const bandRank: Record<string, number> = {
    critical: 0,
    needs_drill: 1,
    solid: 2,
    untested: 3,
    mastered: 4,
  };
  topics.sort((a, b) => {
    const rDiff = bandRank[a.band] - bandRank[b.band];
    if (rDiff !== 0) return rDiff;
    if (a.attempts > 0 && b.attempts > 0) return a.masteryScore - b.masteryScore;
    return b.pinnedCount - a.pinnedCount;
  });

  // Weakest individual cards / concepts
  const cmRes = await client.query<{
    card_key: string;
    topic_id: string;
    subtopic: string;
    label: string;
    attempts: number;
    correct: number;
    wrong: number;
    avg_response_ms: number;
    is_pinned: boolean;
    last_trap_tag: string | null;
    weakness_score: string;
  }>(
    `SELECT card_key, topic_id, subtopic, label, attempts, correct, wrong,
            avg_response_ms, is_pinned, last_trap_tag, weakness_score
     FROM card_mastery
     WHERE player_id = $1 AND (wrong > 0 OR is_pinned = TRUE OR weakness_score >= 18)
     ORDER BY weakness_score DESC, wrong DESC
     LIMIT 12`,
    [playerId]
  );

  const levelMap = new Map(ALL_EXAM_LEVELS.map((l) => [l.id, l]));
  const weakestItems: WeakItemDTO[] = cmRes.rows.map((r) => {
    const attempts = Number(r.attempts);
    const correct = Number(r.correct);
    const wrong = Number(r.wrong);
    const avgMs = Number(r.avg_response_ms);
    const targetMs = getTopicTargetMs(r.topic_id);
    const reasons: string[] = [];
    if (wrong > 0) {
      reasons.push(`Missed ${wrong} of ${attempts}`);
    }
    if (avgMs > targetMs * 1.25 && attempts > 0) {
      reasons.push(`Slow recall (${(avgMs / 1000).toFixed(1)}s avg)`);
    }
    if (r.is_pinned) {
      reasons.push('Starred in Dojo ☆');
    }
    if (r.last_trap_tag && TRAP_METADATA[r.last_trap_tag]) {
      reasons.push(TRAP_METADATA[r.last_trap_tag].title);
    }

    return {
      cardKey: r.card_key,
      topicId: r.topic_id,
      topicLabel: levelMap.get(r.topic_id)?.shortLabel ?? r.topic_id,
      subtopic: r.subtopic,
      label: r.label,
      attempts,
      correct,
      wrong,
      accuracyPct: attempts > 0 ? Math.round((correct / attempts) * 100) : 0,
      avgResponseMs: avgMs,
      isPinned: r.is_pinned,
      lastTrapTag: r.last_trap_tag,
      weaknessScore: Number(r.weakness_score),
      reasonText: reasons.join(' • ') || 'Needs reinforcement',
    };
  });

  // Recurring trap patterns
  const trapRes = await client.query<{
    trap_tag: string;
    err_count: string;
    last_seen: Date;
  }>(
    `SELECT trap_tag, COUNT(*)::text AS err_count, MAX(attempted_at) AS last_seen
     FROM question_attempts
     WHERE player_id = $1 AND is_correct = FALSE AND trap_tag IS NOT NULL AND chosen_option <> '__SKIPPED__'
     GROUP BY trap_tag
     ORDER BY COUNT(*) DESC, MAX(attempted_at) DESC
     LIMIT 6`,
    [playerId]
  );

  const trapPatterns: TrapPatternDTO[] = trapRes.rows.map((r) => {
    const meta = TRAP_METADATA[r.trap_tag] ?? {
      title: r.trap_tag,
      description: 'Recurring error pattern detected in recent attempts.',
    };
    return {
      trapTag: r.trap_tag,
      title: meta.title,
      description: meta.description,
      errorCount: Number(r.err_count),
      lastSeenAt: r.last_seen instanceof Date ? r.last_seen.toISOString() : String(r.last_seen),
    };
  });

  // Daily history (last 14 sessions, excluding question_payload!)
  const histRes = await client.query<{
    quest_date: string | Date;
    mode: QuestMode;
    correct_count: number;
    total_questions: number;
    answered_count: number;
    avg_response_ms: number | null;
    total_xp_earned: number;
    status: 'in_progress' | 'completed';
  }>(
    `SELECT quest_date, mode, correct_count, total_questions, answered_count,
            avg_response_ms, total_xp_earned, status
     FROM daily_sessions
     WHERE player_id = $1 AND answered_count > 0
     ORDER BY quest_date DESC, started_at DESC
     LIMIT 14`,
    [playerId]
  );

  const dailyHistory: DailyHistoryPointDTO[] = histRes.rows.map((r) => {
    const denom = Math.max(1, r.status === 'completed' ? Number(r.total_questions) : Number(r.answered_count));
    const qDate =
      r.quest_date instanceof Date ? r.quest_date.toISOString().slice(0, 10) : String(r.quest_date).slice(0, 10);
    return {
      questDate: qDate,
      mode: r.mode,
      correctCount: Number(r.correct_count),
      totalQuestions: Number(r.total_questions),
      accuracyPct: Math.round((Number(r.correct_count) / denom) * 100),
      avgResponseMs: Number(r.avg_response_ms ?? 0),
      xpEarned: Number(r.total_xp_earned),
      status: r.status,
    };
  });

  const daysRes = await client.query<{ cnt: string }>(
    `SELECT COUNT(DISTINCT quest_date)::text AS cnt
     FROM daily_sessions
     WHERE player_id = $1 AND answered_count > 0`,
    [playerId]
  );
  const daysPracticed = Number(daysRes.rows[0]?.cnt ?? 0);

  // Build actionable improvement plan (top 3 concrete steps)
  const actionPlan: ImprovementActionDTO[] = [];
  const testedTopics = topics.filter((t) => t.attempts > 0);
  const weakestTopic = testedTopics[0];
  if (weakestTopic && weakestTopic.masteryScore < 80) {
    const worstSub = weakestTopic.subtopics[0];
    actionPlan.push({
      id: `act-weak-${weakestTopic.topicId}`,
      priority: weakestTopic.masteryScore < 50 ? 'high' : 'medium',
      title: `Fix ${weakestTopic.shortLabel} (${weakestTopic.masteryScore}/100 mastery)`,
      detail: worstSub
        ? `Lowest subtopic is "${worstSub.subtopic}" at ${worstSub.accuracyPct}% accuracy (${(worstSub.avgResponseMs / 1000).toFixed(1)}s avg). Run a 5-question focused drill.`
        : `${weakestTopic.accuracyPct}% accuracy across ${weakestTopic.attempts} attempts. Target this in a quick drill.`,
      actionLabel: `DRILL ${weakestTopic.shortLabel.toUpperCase()}`,
      topicId: weakestTopic.topicId,
    });
  }

  const slowAccurateTopic = testedTopics.find(
    (t) => t.accuracyPct >= 75 && t.avgResponseMs > t.targetMs * 1.25 && t.topicId !== weakestTopic?.topicId
  );
  if (slowAccurateTopic) {
    actionPlan.push({
      id: `act-speed-${slowAccurateTopic.topicId}`,
      priority: 'medium',
      title: `Speed up ${slowAccurateTopic.shortLabel} (${(slowAccurateTopic.avgResponseMs / 1000).toFixed(1)}s avg)`,
      detail: `You get ${slowAccurateTopic.accuracyPct}% right, but reflex target is ${(slowAccurateTopic.targetMs / 1000).toFixed(1)}s. Drill for instant recall.`,
      actionLabel: `SPEED DRILL`,
      topicId: slowAccurateTopic.topicId,
    });
  }

  const untestedTopic = topics.find((t) => t.attempts === 0 && t.topicId !== 'formula-mix');
  if (untestedTopic && actionPlan.length < 3) {
    actionPlan.push({
      id: `act-untested-${untestedTopic.topicId}`,
      priority: 'low',
      title: `Benchmark ${untestedTopic.shortLabel} (Untested)`,
      detail: `No attempts recorded yet in Neon Postgres. Take 5 quick questions so your weak-point map covers this topic.`,
      actionLabel: `TEST NOW`,
      topicId: untestedTopic.topicId,
    });
  }

  if (actionPlan.length === 0) {
    actionPlan.push({
      id: 'act-daily-default',
      priority: 'medium',
      title: 'Start Today’s Adaptive Daily Quest',
      detail: 'Complete today’s mixed challenge to generate live accuracy, speed, and trap-pattern analytics.',
      actionLabel: 'MIXED DRILL',
      topicId: 'formula-mix',
    });
  }

  // 6-Axis Exam Skill Pillars for Radar Chart
  const pillarAgg: Record<SkillPillarId, { masterySum: number; count: number; attempts: number; correct: number }> = {
    speed_math: { masterySum: 0, count: 0, attempts: 0, correct: 0 },
    series_quad: { masterySum: 0, count: 0, attempts: 0, correct: 0 },
    di_ratios: { masterySum: 0, count: 0, attempts: 0, correct: 0 },
    mains_logic: { masterySum: 0, count: 0, attempts: 0, correct: 0 },
    arithmetic: { masterySum: 0, count: 0, attempts: 0, correct: 0 },
    reasoning: { masterySum: 0, count: 0, attempts: 0, correct: 0 },
  };
  for (const t of topics) {
    const pid = getTopicPillar(t.topicId);
    pillarAgg[pid].attempts += t.attempts;
    pillarAgg[pid].correct += t.correct;
    if (t.attempts > 0) {
      pillarAgg[pid].masterySum += t.masteryScore;
      pillarAgg[pid].count += 1;
    }
  }
  const pillars: PillarScoreDTO[] = SKILL_PILLARS.map((sp) => {
    const agg = pillarAgg[sp.id];
    return {
      id: sp.id,
      label: sp.label,
      shortLabel: sp.shortLabel,
      score: agg.count > 0 ? Math.round(agg.masterySum / agg.count) : 0,
      targetScore: sp.targetScore,
      attempts: agg.attempts,
      accuracyPct: agg.attempts > 0 ? Math.round((agg.correct / agg.attempts) * 100) : 0,
    };
  });

  // 35-Day Activity Heatmap (5 weeks ending on todayDate)
  const heatRes = await client.query<{
    quest_date: string | Date;
    attempts: string;
    correct: string;
    completed_daily: boolean;
  }>(
    `SELECT quest_date,
            SUM(answered_count)::text AS attempts,
            SUM(correct_count)::text AS correct,
            BOOL_OR(mode = 'daily' AND status = 'completed') AS completed_daily
     FROM daily_sessions
     WHERE player_id = $1
       AND quest_date >= ($2::date - INTERVAL '34 days')
       AND answered_count > 0
     GROUP BY quest_date`,
    [playerId, todayDate]
  );
  const heatMapByDate = new Map<string, { attempts: number; correct: number; completedDaily: boolean }>();
  for (const r of heatRes.rows) {
    const dKey =
      r.quest_date instanceof Date ? r.quest_date.toISOString().slice(0, 10) : String(r.quest_date).slice(0, 10);
    heatMapByDate.set(dKey, {
      attempts: Number(r.attempts),
      correct: Number(r.correct),
      completedDaily: Boolean(r.completed_daily),
    });
  }
  const [ty, tm, td] = todayDate.split('-').map(Number);
  const heatmap: HeatmapDayDTO[] = [];
  for (let offset = 34; offset >= 0; offset--) {
    const dt = new Date(Date.UTC(ty, tm - 1, td));
    dt.setUTCDate(dt.getUTCDate() - offset);
    const iso = dt.toISOString().slice(0, 10);
    const entry = heatMapByDate.get(iso);
    const att = entry?.attempts ?? 0;
    const completedDaily = entry?.completedDaily ?? false;
    const level: 0 | 1 | 2 | 3 | 4 =
      att === 0 ? 0 : att < 5 ? 1 : att < 10 ? 2 : completedDaily && att >= 10 ? 4 : 3;
    heatmap.push({
      date: iso,
      attempts: att,
      completedDaily,
      accuracyPct: att > 0 ? Math.round(((entry?.correct ?? 0) / att) * 100) : 0,
      level,
    });
  }

  // Last session Pacing Heartbeat timeline
  const lastSessRes = await client.query<{ id: string }>(
    `SELECT id FROM daily_sessions
     WHERE player_id = $1 AND answered_count > 0
     ORDER BY started_at DESC
     LIMIT 1`,
    [playerId]
  );
  const lastSessionPacing: PacingPointDTO[] = [];
  if (lastSessRes.rows.length > 0) {
    const pAttRes = await client.query<{
      topic_id: string;
      chosen_option: string;
      is_correct: boolean;
      response_time_ms: number;
    }>(
      `SELECT topic_id, chosen_option, is_correct, response_time_ms
       FROM question_attempts
       WHERE session_id = $1
       ORDER BY attempted_at ASC
       LIMIT 20`,
      [lastSessRes.rows[0].id]
    );
    pAttRes.rows.forEach((row, i) => {
      const targetMs = getTopicTargetMs(row.topic_id);
      const ms = Number(row.response_time_ms);
      const outcome: PacingPointDTO['outcome'] =
        row.chosen_option === '__SKIPPED__'
          ? 'skipped'
          : !row.is_correct
          ? 'wrong'
          : ms > targetMs * 1.25
          ? 'slow_right'
          : 'fast_right';
      lastSessionPacing.push({
        idx: i + 1,
        topicLabel: (levelMap.get(row.topic_id)?.shortLabel ?? row.topic_id).replace(/^Lvl \d+:\s*/, ''),
        responseTimeMs: ms,
        targetMs,
        outcome,
      });
    });
  }

  // Zero-NPA Black Ledger (Trap errors, Slow right, Skipped, Missed)
  const totalTrackedRes = await client.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt FROM card_mastery WHERE player_id = $1`,
    [playerId]
  );
  const totalTrackedCards = Math.max(1, Number(totalTrackedRes.rows[0]?.cnt ?? 0));

  const ledgerRes = await client.query<{
    card_key: string;
    topic_id: string;
    subtopic: string;
    label: string;
    attempts: number;
    wrong: number;
    consecutive_correct: number;
    avg_response_ms: number;
    last_trap_tag: string | null;
    last_chosen: string | null;
  }>(
    `SELECT cm.card_key, cm.topic_id, cm.subtopic, cm.label, cm.attempts, cm.wrong, cm.consecutive_correct,
            cm.avg_response_ms, cm.last_trap_tag,
            (
              SELECT qa.chosen_option
              FROM question_attempts qa
              WHERE qa.player_id = cm.player_id
                AND COALESCE(qa.card_id, qa.question_key) = cm.card_key
              ORDER BY qa.attempted_at DESC
              LIMIT 1
            ) AS last_chosen
     FROM card_mastery cm
     WHERE cm.player_id = $1
       AND (
         (cm.wrong > 0 AND cm.consecutive_correct < 2)
         OR (cm.attempts > 0 AND cm.avg_response_ms > 10000)
       )
     ORDER BY cm.weakness_score DESC, cm.wrong DESC
     LIMIT 20`,
    [playerId]
  );

  const blackLedger: BlackLedgerItemDTO[] = ledgerRes.rows.map((r) => {
    const targetMs = getTopicTargetMs(r.topic_id);
    const avgMs = Number(r.avg_response_ms);
    const wrong = Number(r.wrong);
    const attempts = Number(r.attempts);
    const isLastSkipped = r.last_chosen === '__SKIPPED__';
    const category: BlackLedgerItemDTO['category'] =
      isLastSkipped
        ? 'skipped'
        : wrong > 0 && r.last_trap_tag
        ? 'trap'
        : wrong > 0
        ? 'missed'
        : avgMs > targetMs * 1.35
        ? 'slow'
        : 'skipped';
    const meta = !isLastSkipped && r.last_trap_tag ? TRAP_METADATA[r.last_trap_tag] : undefined;
    return {
      cardKey: r.card_key,
      topicId: r.topic_id,
      topicLabel: (levelMap.get(r.topic_id)?.shortLabel ?? r.topic_id).replace(/^Lvl \d+:\s*/, ''),
      subtopic: r.subtopic,
      label: r.label,
      category,
      attempts,
      wrong,
      avgResponseMs: avgMs,
      targetMs,
      lastTrapTag: isLastSkipped ? null : r.last_trap_tag,
      reasonText:
        isLastSkipped
          ? 'Skipped to protect clock — clear with 2 fast hits'
          : meta?.title ??
            (category === 'slow'
              ? `Overtime (${(avgMs / 1000).toFixed(1)}s vs ${(targetMs / 1000).toFixed(0)}s target)`
              : `Missed ${wrong}/${attempts} — clear with 2 fast hits`),
    };
  });

  // Accurate skip-aware totals & Negative-marking NESR (skips carry 0 penalty and do NOT dilute accuracy or solve speed!)
  const exactTotalsRes = await client.query<{
    total_rows: string;
    correct_cnt: string;
    wrong_cnt: string;
    skipped_cnt: string;
    attempted_ms_sum: string;
  }>(
    `SELECT
       COUNT(*)::text AS total_rows,
       COUNT(*) FILTER (WHERE is_correct = TRUE)::text AS correct_cnt,
       COUNT(*) FILTER (WHERE is_correct = FALSE AND chosen_option <> '__SKIPPED__')::text AS wrong_cnt,
       COUNT(*) FILTER (WHERE chosen_option = '__SKIPPED__')::text AS skipped_cnt,
       COALESCE(SUM(response_time_ms) FILTER (WHERE chosen_option <> '__SKIPPED__'), 0)::text AS attempted_ms_sum
     FROM question_attempts
     WHERE player_id = $1`,
    [playerId]
  );
  const exactRow = exactTotalsRes.rows[0];
  const exactTotalRows = Number(exactRow?.total_rows ?? totalAttempts);
  const exactCorrect = Number(exactRow?.correct_cnt ?? totalCorrect);
  const totalWrong = Number(exactRow?.wrong_cnt ?? 0);
  const skippedCount = Number(exactRow?.skipped_cnt ?? 0);
  const attemptedCount = exactCorrect + totalWrong;
  const exactAttemptedMsSum = Number(exactRow?.attempted_ms_sum ?? totalWeightedMs);

  const negativePenalty = getNegativePenalty(player.examFocus);
  const marksLostToNegatives = Number((negativePenalty * totalWrong).toFixed(2));
  const netMarks = Number((exactCorrect - marksLostToNegatives).toFixed(2));
  const netEvPerAttempt =
    attemptedCount > 0 ? Number((netMarks / attemptedCount).toFixed(2)) : 0;
  const exactAccuracyPct =
    attemptedCount > 0 ? Math.round((exactCorrect / attemptedCount) * 100) : 0;
  const exactAvgAttemptedMs =
    attemptedCount > 0 ? Math.round(exactAttemptedMsSum / attemptedCount) : 0;
  const skipRatePct =
    exactTotalRows > 0 ? Math.round((skippedCount / exactTotalRows) * 100) : 0;

  let totalTargetMs = 0;
  for (const t of topics) {
    if (t.attempts > 0) totalTargetMs += t.attempts * t.targetMs;
  }
  const throughput =
    exactAttemptedMsSum > 0
      ? Math.min(1.0, (totalTargetMs * (attemptedCount / Math.max(1, exactTotalRows))) / exactAttemptedMsSum)
      : 1.0;
  const nesrScore =
    exactTotalRows > 0
      ? Math.round(clamp((netMarks / exactTotalRows) * throughput * 100, 0, 100))
      : 0;
  const sectionalRisk = pillars.some((pl) => pl.attempts >= 3 && pl.accuracyPct < 35);
  const npaCount = blackLedger.filter((x) => x.category === 'trap' || x.category === 'missed').length;
  const npaRatioPct =
    exactTotalRows > 0 ? Number(((npaCount / totalTrackedCards) * 100).toFixed(1)) : 0;
  const eloRating = player.eloRating ?? 1200;
  const cadre = computeCadreRank(player.totalXp, eloRating);

  // Topper Benchmark Comparison (transparent reference targets calibrated to RBI Gr-A / SBI PO Pre & Mains)
  const bench = TOPPER_BENCHMARKS[player.examFocus] ?? TOPPER_BENCHMARKS['rbi-grade-a'];
  const pctBand = estimatePercentileBand(nesrScore, attemptedCount, bench.overall.nesrScore);

  const primaryTopicByPillar: Record<SkillPillarId, string> = {
    speed_math: 'rbi-approx',
    series_quad: 'number-series',
    di_ratios: 'data-interpretation',
    mains_logic: 'mains-ds-qty',
    arithmetic: 'bank-arithmetic',
    reasoning: 'bank-reasoning',
  };
  for (const t of topics) {
    if (t.topicId === 'formula-mix') continue;
    const pid = getTopicPillar(t.topicId);
    if (t.attempts > 0) {
      const current = topics.find((x) => x.topicId === primaryTopicByPillar[pid]);
      if (!current || current.attempts === 0 || t.masteryScore < current.masteryScore) {
        primaryTopicByPillar[pid] = t.topicId;
      }
    }
  }

  const pillarDeltas: TopperPillarDeltaDTO[] = pillars
    .map((pl) => {
      const tgt = bench.pillars[pl.id];
      const gap = pl.attempts > 0 ? pl.score - tgt.targetScore : -tgt.targetScore;
      const deficitRatio = pl.attempts > 0 ? Math.max(0, (tgt.targetScore - pl.score) / 100) : 0.65;
      const estMarksRecoverable = Number((deficitRatio * tgt.marksPerSection).toFixed(1));
      return {
        pillarId: pl.id,
        label: pl.label,
        shortLabel: pl.shortLabel,
        yourScore: pl.score,
        topperScore: tgt.targetScore,
        gap,
        yourAccuracyPct: pl.accuracyPct,
        topperAccuracyPct: tgt.accuracyPct,
        attempts: pl.attempts,
        examWeightLabel: tgt.examWeightLabel,
        estMarksRecoverable,
        primaryTopicId: primaryTopicByPillar[pl.id],
      };
    })
    .sort((a, b) => b.estMarksRecoverable - a.estMarksRecoverable);

  const worstTestedOrHeavy =
    pillarDeltas.find((p) => p.attempts > 0 && p.gap < 0) ?? pillarDeltas[0] ?? null;

  const avgSecYou = exactAvgAttemptedMs / 1000;
  const avgSecTop = bench.overall.avgResponseMs / 1000;

  const metrics: TopperMetricDeltaDTO[] = [
    {
      id: 'accuracy',
      label: 'Attempted Accuracy',
      youDisplay: attemptedCount > 0 ? `${exactAccuracyPct}%` : '—',
      topperDisplay: `${bench.overall.accuracyPct}%`,
      deltaDisplay:
        attemptedCount > 0
          ? `${exactAccuracyPct - bench.overall.accuracyPct >= 0 ? '+' : ''}${exactAccuracyPct - bench.overall.accuracyPct}%`
          : '—',
      status:
        attemptedCount === 0
          ? 'close'
          : exactAccuracyPct >= bench.overall.accuracyPct - 3
          ? 'ahead'
          : exactAccuracyPct >= bench.overall.accuracyPct - 12
          ? 'close'
          : 'behind',
      note: 'Excludes smart skips',
    },
    {
      id: 'ev',
      label: 'Net Marks / Q (EV)',
      youDisplay: attemptedCount > 0 ? `${netEvPerAttempt >= 0 ? '+' : ''}${netEvPerAttempt.toFixed(2)}` : '—',
      topperDisplay: `+${bench.overall.netEvPerAttempt.toFixed(2)}`,
      deltaDisplay:
        attemptedCount > 0
          ? `${netEvPerAttempt - bench.overall.netEvPerAttempt >= 0 ? '+' : ''}${(netEvPerAttempt - bench.overall.netEvPerAttempt).toFixed(2)}`
          : '—',
      status:
        attemptedCount === 0
          ? 'close'
          : netEvPerAttempt >= bench.overall.netEvPerAttempt - 0.05
          ? 'ahead'
          : netEvPerAttempt >= bench.overall.netEvPerAttempt - 0.2
          ? 'close'
          : 'behind',
      note: `After −${negativePenalty <= 0.26 ? '¼' : '⅓'} penalty`,
    },
    {
      id: 'nesr',
      label: 'NESR Readiness',
      youDisplay: exactTotalRows > 0 ? `${nesrScore}` : '—',
      topperDisplay: `${bench.overall.nesrScore}`,
      deltaDisplay:
        exactTotalRows > 0
          ? `${nesrScore - bench.overall.nesrScore >= 0 ? '+' : ''}${nesrScore - bench.overall.nesrScore}`
          : '—',
      status:
        exactTotalRows === 0
          ? 'close'
          : nesrScore >= bench.overall.nesrScore - 5
          ? 'ahead'
          : nesrScore >= bench.overall.nesrScore - 18
          ? 'close'
          : 'behind',
    },
    {
      id: 'speed',
      label: 'Avg Solve Speed',
      youDisplay: attemptedCount > 0 ? `${avgSecYou.toFixed(1)}s` : '—',
      topperDisplay: `${avgSecTop.toFixed(1)}s`,
      deltaDisplay:
        attemptedCount > 0
          ? `${avgSecYou - avgSecTop > 0 ? '+' : ''}${(avgSecYou - avgSecTop).toFixed(1)}s`
          : '—',
      status:
        attemptedCount === 0
          ? 'close'
          : avgSecYou <= avgSecTop + 0.8
          ? 'ahead'
          : avgSecYou <= avgSecTop + 2.8
          ? 'close'
          : 'behind',
      note: 'Excludes skip time',
    },
    {
      id: 'skip',
      label: 'Smart Skip Rate',
      youDisplay: exactTotalRows > 0 ? `${skipRatePct}%` : '—',
      topperDisplay: `~${bench.overall.smartSkipRatePct}%`,
      deltaDisplay: `${skippedCount} skipped`,
      status:
        exactTotalRows === 0
          ? 'close'
          : Math.abs(skipRatePct - bench.overall.smartSkipRatePct) <= 8
          ? 'ahead'
          : skipRatePct > bench.overall.smartSkipRatePct + 18
          ? 'behind'
          : 'close',
      note: '0 negative penalty',
    },
    {
      id: 'npa',
      label: 'Net NPA Ratio',
      youDisplay: exactTotalRows > 0 ? `${npaRatioPct}%` : '—',
      topperDisplay: `≤${bench.overall.npaRatioPct}%`,
      deltaDisplay:
        exactTotalRows > 0
          ? `${npaRatioPct - bench.overall.npaRatioPct > 0 ? '+' : ''}${(npaRatioPct - bench.overall.npaRatioPct).toFixed(1)}%`
          : '—',
      status:
        exactTotalRows === 0
          ? 'close'
          : npaRatioPct <= bench.overall.npaRatioPct + 3
          ? 'ahead'
          : npaRatioPct <= bench.overall.npaRatioPct + 12
          ? 'close'
          : 'behind',
    },
    {
      id: 'elo',
      label: 'Elo Rating',
      youDisplay: `${eloRating}`,
      topperDisplay: `${bench.overall.eloRating}`,
      deltaDisplay: `${eloRating - bench.overall.eloRating >= 0 ? '+' : ''}${eloRating - bench.overall.eloRating}`,
      status:
        eloRating >= bench.overall.eloRating - 40
          ? 'ahead'
          : eloRating >= bench.overall.eloRating - 180
          ? 'close'
          : 'behind',
    },
  ];

  const executiveVerdict =
    attemptedCount < 10
      ? `Baseline calibrating (${attemptedCount}/10 attempted Qs). Finish ${10 - attemptedCount} more questions for accurate topper gap & percentile diagnostics.`
      : worstTestedOrHeavy
      ? `Accuracy is ${exactAccuracyPct}% vs ${bench.overall.accuracyPct}% topper target (${marksLostToNegatives} marks lost to −${negativePenalty <= 0.26 ? '¼' : '⅓'} penalties). Closing your ${worstTestedOrHeavy.label} gap (${worstTestedOrHeavy.gap} pts) can recover ~${worstTestedOrHeavy.estMarksRecoverable} marks per section.`
      : `Solid parity with ${bench.label} across tested pillars. Maintain reflex speed and zero-NPA discipline.`;

  const topperBenchmark: TopperBenchmarkDTO = {
    trackLabel: bench.label,
    referenceNote: bench.referenceNote,
    percentileLabel: pctBand.label,
    isCalibrating: pctBand.isCalibrating,
    approxPercentile: pctBand.approxPct,
    executiveVerdict,
    metrics,
    pillarDeltas,
    biggestGapPillar: worstTestedOrHeavy
      ? {
          pillarId: worstTestedOrHeavy.pillarId,
          label: worstTestedOrHeavy.label,
          gap: worstTestedOrHeavy.gap,
          estMarksRecoverable: worstTestedOrHeavy.estMarksRecoverable,
          topicId: worstTestedOrHeavy.primaryTopicId,
        }
      : null,
  };

  return {
    player,
    cadre,
    todayStatus,
    overview: {
      readinessScore: testedTopicsCount > 0 ? Math.round(masterySum / testedTopicsCount) : 0,
      nesrScore,
      netMarks,
      marksLostToNegatives,
      netEvPerAttempt,
      negativePenalty: Number(negativePenalty.toFixed(2)),
      throughputPct: Math.round(throughput * 100),
      sectionalRisk,
      eloRating,
      npaRatioPct,
      npaCount,
      npaRecovered: player.npaRecovered ?? 0,
      totalAttempts: exactTotalRows,
      attemptedCount,
      skippedCount,
      totalCorrect: exactCorrect,
      totalWrong,
      overallAccuracyPct: exactAccuracyPct,
      avgResponseMs: exactAvgAttemptedMs,
      daysPracticed,
      testedTopicsCount,
      totalTopicsCount: ALL_EXAM_LEVELS.filter((l) => l.id !== 'formula-mix').length,
    },
    topperBenchmark,
    topics,
    pillars,
    heatmap,
    lastSessionPacing,
    blackLedger,
    weakestItems,
    trapPatterns,
    dailyHistory,
    actionPlan: actionPlan.slice(0, 3),
  };
}
