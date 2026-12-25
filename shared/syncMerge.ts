import type { GaAttemptEntry, GaMockRecord } from './gaTypes';
import type { ConceptSyncDTO, GaSyncDTO, SyncOp, SyncStateDTO } from './types';

export function emptyConceptSync(nowIso = new Date(0).toISOString()): ConceptSyncDTO {
  return {
    readIds: [],
    bookmarkedIds: [],
    starredRuleKeys: [],
    notes: {},
    scrollPctByLesson: {},
    masteredQuizIds: [],
    lastLessonId: null,
    updatedAt: nowIso,
  };
}

export function emptyGaSync(nowIso = new Date(0).toISOString()): GaSyncDTO {
  return {
    readCapsuleIds: [],
    bookmarkedCapsuleIds: [],
    bookmarkedQuestionIds: [],
    notesByCapsule: {},
    attemptsByQuestion: {},
    mockHistory: [],
    lastStudiedDate: null,
    gaStreak: 0,
    lastPlayedMockSeed: 1,
    updatedAt: nowIso,
  };
}

function cleanStrList(val: unknown, limit = 1000): string[] {
  if (!Array.isArray(val)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of val) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > 128 || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
    if (out.length >= limit) break;
  }
  return out;
}

function cleanNotes(val: unknown): Record<string, string> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    if (k.length > 128 || typeof v !== 'string') continue;
    const trimmed = v.trim();
    if (trimmed.length > 0) out[k] = trimmed.slice(0, 4000);
  }
  return out;
}

function cleanScroll(val: unknown): Record<string, number> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    if (k.length > 128 || typeof v !== 'number' || !Number.isFinite(v)) continue;
    out[k] = Math.max(0, Math.min(100, Math.round(v)));
  }
  return out;
}

function cleanAttempts(val: unknown): Record<string, GaAttemptEntry> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, GaAttemptEntry> = {};
  for (const [k, raw] of Object.entries(val as Record<string, unknown>)) {
    if (!raw || typeof raw !== 'object') continue;
    const a = raw as Partial<GaAttemptEntry>;
    if (typeof a.questionId !== 'string' || typeof a.isCorrect !== 'boolean') continue;
    const box: 1 | 2 | 3 = a.box === 2 || a.box === 3 ? a.box : 1;
    out[k] = {
      questionId: a.questionId.slice(0, 96),
      chosenIndex: typeof a.chosenIndex === 'number' && Number.isFinite(a.chosenIndex) ? a.chosenIndex : null,
      isCorrect: a.isCorrect,
      answeredAt: typeof a.answeredAt === 'string' ? a.answeredAt : new Date().toISOString(),
      responseTimeMs: typeof a.responseTimeMs === 'number' && Number.isFinite(a.responseTimeMs) ? Math.max(0, Math.round(a.responseTimeMs)) : 0,
      box,
      nextDueDate: typeof a.nextDueDate === 'string' ? a.nextDueDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
      wrongCount: typeof a.wrongCount === 'number' && Number.isFinite(a.wrongCount) ? Math.max(0, Math.round(a.wrongCount)) : a.isCorrect ? 0 : 1,
      correctStreak: typeof a.correctStreak === 'number' && Number.isFinite(a.correctStreak) ? Math.max(0, Math.round(a.correctStreak)) : a.isCorrect ? 1 : 0,
    };
  }
  return out;
}

function cleanMockHistory(val: unknown): GaMockRecord[] {
  if (!Array.isArray(val)) return [];
  const seen = new Set<string>();
  const out: GaMockRecord[] = [];
  for (const raw of val) {
    if (!raw || typeof raw !== 'object') continue;
    const m = raw as Partial<GaMockRecord>;
    if (typeof m.id !== 'string' || seen.has(m.id)) continue;
    seen.add(m.id);
    out.push({
      id: m.id.slice(0, 120),
      title: typeof m.title === 'string' ? m.title.slice(0, 120) : 'GA Run',
      mode:
        m.mode === 'full-mock' ||
        m.mode === 'sprint' ||
        m.mode === 'oct-dec-sprint' ||
        m.mode === 'rbi-circulars' ||
        m.mode === 'statements' ||
        m.mode === 'pillar' ||
        m.mode === 'rescue' ||
        m.mode === 'srs'
          ? m.mode
          : 'sprint',
      pillarId: m.pillarId,
      date: typeof m.date === 'string' ? m.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
      total: typeof m.total === 'number' ? m.total : 0,
      correct: typeof m.correct === 'number' ? m.correct : 0,
      wrong: typeof m.wrong === 'number' ? m.wrong : 0,
      skipped: typeof m.skipped === 'number' ? m.skipped : 0,
      netMarks: typeof m.netMarks === 'number' ? Number(m.netMarks.toFixed(2)) : 0,
      accuracyPct: typeof m.accuracyPct === 'number' ? m.accuracyPct : 0,
      timeTakenSec: typeof m.timeTakenSec === 'number' ? m.timeTakenSec : 0,
    });
  }
  return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id.localeCompare(a.id))).slice(0, 40);
}

export function normalizeConceptSync(raw: unknown, fallbackIso = new Date(0).toISOString()): ConceptSyncDTO {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return emptyConceptSync(fallbackIso);
  const o = raw as Record<string, unknown>;
  return {
    readIds: cleanStrList(o.readIds),
    bookmarkedIds: cleanStrList(o.bookmarkedIds),
    starredRuleKeys: cleanStrList(o.starredRuleKeys),
    notes: cleanNotes(o.notes),
    scrollPctByLesson: cleanScroll(o.scrollPctByLesson),
    masteredQuizIds: cleanStrList(o.masteredQuizIds),
    lastLessonId: typeof o.lastLessonId === 'string' && o.lastLessonId.trim() ? o.lastLessonId.trim().slice(0, 128) : null,
    updatedAt: typeof o.updatedAt === 'string' ? o.updatedAt : fallbackIso,
  };
}

export function normalizeGaSync(raw: unknown, fallbackIso = new Date(0).toISOString()): GaSyncDTO {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return emptyGaSync(fallbackIso);
  const o = raw as Record<string, unknown>;
  return {
    readCapsuleIds: cleanStrList(o.readCapsuleIds),
    bookmarkedCapsuleIds: cleanStrList(o.bookmarkedCapsuleIds),
    bookmarkedQuestionIds: cleanStrList(o.bookmarkedQuestionIds),
    notesByCapsule: cleanNotes(o.notesByCapsule),
    attemptsByQuestion: cleanAttempts(o.attemptsByQuestion),
    mockHistory: cleanMockHistory(o.mockHistory),
    lastStudiedDate: typeof o.lastStudiedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.lastStudiedDate) ? o.lastStudiedDate : null,
    gaStreak: typeof o.gaStreak === 'number' && Number.isFinite(o.gaStreak) ? Math.max(0, Math.round(o.gaStreak)) : 0,
    lastPlayedMockSeed: typeof o.lastPlayedMockSeed === 'number' && Number.isFinite(o.lastPlayedMockSeed) ? Math.max(1, Math.round(o.lastPlayedMockSeed)) : 1,
    updatedAt: typeof o.updatedAt === 'string' ? o.updatedAt : fallbackIso,
  };
}

export function mergeConceptStates(base: ConceptSyncDTO, incoming: Partial<ConceptSyncDTO>, nowIso = new Date().toISOString()): ConceptSyncDTO {
  const inc = normalizeConceptSync(incoming, nowIso);
  const notes: Record<string, string> = { ...base.notes };
  for (const [k, v] of Object.entries(inc.notes)) {
    if (!notes[k] || inc.updatedAt >= base.updatedAt) {
      notes[k] = v;
    }
  }
  const scrollPctByLesson: Record<string, number> = { ...base.scrollPctByLesson };
  for (const [k, v] of Object.entries(inc.scrollPctByLesson)) {
    scrollPctByLesson[k] = Math.max(scrollPctByLesson[k] ?? 0, v);
  }
  const lastLessonId =
    inc.lastLessonId && (!base.lastLessonId || inc.updatedAt >= base.updatedAt)
      ? inc.lastLessonId
      : base.lastLessonId ?? inc.lastLessonId;

  return {
    readIds: Array.from(new Set([...base.readIds, ...inc.readIds])),
    bookmarkedIds: Array.from(new Set([...base.bookmarkedIds, ...inc.bookmarkedIds])),
    starredRuleKeys: Array.from(new Set([...base.starredRuleKeys, ...inc.starredRuleKeys])),
    masteredQuizIds: Array.from(new Set([...base.masteredQuizIds, ...inc.masteredQuizIds])),
    notes,
    scrollPctByLesson,
    lastLessonId,
    updatedAt: nowIso,
  };
}

export function mergeGaStates(base: GaSyncDTO, incoming: Partial<GaSyncDTO>, nowIso = new Date().toISOString()): GaSyncDTO {
  const inc = normalizeGaSync(incoming, nowIso);
  const notesByCapsule: Record<string, string> = { ...base.notesByCapsule };
  for (const [k, v] of Object.entries(inc.notesByCapsule)) {
    if (!notesByCapsule[k] || inc.updatedAt >= base.updatedAt) {
      notesByCapsule[k] = v;
    }
  }

  const attemptsByQuestion: Record<string, GaAttemptEntry> = { ...base.attemptsByQuestion };
  for (const [qId, att] of Object.entries(inc.attemptsByQuestion)) {
    const prev = attemptsByQuestion[qId];
    if (!prev || att.answeredAt >= prev.answeredAt) {
      attemptsByQuestion[qId] = att;
    }
  }

  const mockHistory = cleanMockHistory([...inc.mockHistory, ...base.mockHistory]);

  let lastStudiedDate = base.lastStudiedDate;
  let gaStreak = base.gaStreak;
  if (inc.lastStudiedDate && (!lastStudiedDate || inc.lastStudiedDate > lastStudiedDate)) {
    lastStudiedDate = inc.lastStudiedDate;
    gaStreak = inc.gaStreak;
  } else if (inc.lastStudiedDate && inc.lastStudiedDate === lastStudiedDate) {
    gaStreak = Math.max(gaStreak, inc.gaStreak);
  } else if (!lastStudiedDate) {
    gaStreak = Math.max(gaStreak, inc.gaStreak);
  }

  return {
    readCapsuleIds: Array.from(new Set([...base.readCapsuleIds, ...inc.readCapsuleIds])),
    bookmarkedCapsuleIds: Array.from(new Set([...base.bookmarkedCapsuleIds, ...inc.bookmarkedCapsuleIds])),
    bookmarkedQuestionIds: Array.from(new Set([...base.bookmarkedQuestionIds, ...inc.bookmarkedQuestionIds])),
    notesByCapsule,
    attemptsByQuestion,
    mockHistory,
    lastStudiedDate,
    gaStreak,
    lastPlayedMockSeed: Math.max(base.lastPlayedMockSeed, inc.lastPlayedMockSeed),
    updatedAt: nowIso,
  };
}

function setToggle(list: string[], id: string, value: boolean): string[] {
  const cleanId = id.trim().slice(0, 128);
  if (!cleanId) return list;
  const exists = list.includes(cleanId);
  if (value && !exists) return [...list, cleanId];
  if (!value && exists) return list.filter((x) => x !== cleanId);
  return list;
}

export function applySyncOps(state: SyncStateDTO, ops: SyncOp[], nowIso = new Date().toISOString()): SyncStateDTO {
  let concept = {
    ...state.concept,
    notes: { ...state.concept.notes },
    scrollPctByLesson: { ...state.concept.scrollPctByLesson },
  };
  let ga = {
    ...state.ga,
    notesByCapsule: { ...state.ga.notesByCapsule },
    attemptsByQuestion: { ...state.ga.attemptsByQuestion },
    mockHistory: [...state.ga.mockHistory],
  };
  let pinnedCardIds = [...state.pinnedCardIds];
  const levelBests = { ...state.levelBests };

  for (const op of ops) {
    switch (op.scope) {
      case 'concept_read':
        concept.readIds = setToggle(concept.readIds, op.id, op.value);
        break;
      case 'concept_bookmark':
        concept.bookmarkedIds = setToggle(concept.bookmarkedIds, op.id, op.value);
        break;
      case 'concept_star_rule':
        concept.starredRuleKeys = setToggle(concept.starredRuleKeys, op.id, op.value);
        break;
      case 'concept_quiz_mastered':
        concept.masteredQuizIds = setToggle(concept.masteredQuizIds, op.id, op.value);
        break;
      case 'concept_note': {
        const key = op.id.trim().slice(0, 128);
        const text = op.text.trim().slice(0, 4000);
        if (key) {
          if (text) concept.notes[key] = text;
          else delete concept.notes[key];
        }
        break;
      }
      case 'concept_scroll': {
        const key = op.id.trim().slice(0, 128);
        if (key && Number.isFinite(op.pct)) {
          concept.scrollPctByLesson[key] = Math.max(concept.scrollPctByLesson[key] ?? 0, Math.min(100, Math.round(op.pct)));
        }
        break;
      }
      case 'concept_last_lesson':
        concept.lastLessonId = op.id ? op.id.trim().slice(0, 128) : null;
        break;
      case 'ga_read':
        ga.readCapsuleIds = setToggle(ga.readCapsuleIds, op.id, op.value);
        break;
      case 'ga_bookmark_capsule':
        ga.bookmarkedCapsuleIds = setToggle(ga.bookmarkedCapsuleIds, op.id, op.value);
        break;
      case 'ga_bookmark_question':
        ga.bookmarkedQuestionIds = setToggle(ga.bookmarkedQuestionIds, op.id, op.value);
        break;
      case 'ga_note': {
        const key = op.id.trim().slice(0, 128);
        const text = op.text.trim().slice(0, 4000);
        if (key) {
          if (text) ga.notesByCapsule[key] = text;
          else delete ga.notesByCapsule[key];
        }
        break;
      }
      case 'ga_attempt': {
        const cleaned = cleanAttempts({ [op.attempt.questionId]: op.attempt })[op.attempt.questionId];
        if (cleaned) {
          const prev = ga.attemptsByQuestion[cleaned.questionId];
          if (!prev || cleaned.answeredAt >= prev.answeredAt) {
            ga.attemptsByQuestion[cleaned.questionId] = cleaned;
          }
        }
        break;
      }
      case 'ga_mock': {
        ga.mockHistory = cleanMockHistory([op.record, ...ga.mockHistory]);
        break;
      }
      case 'ga_streak': {
        if (/^\d{4}-\d{2}-\d{2}$/.test(op.lastStudiedDate)) {
          if (!ga.lastStudiedDate || op.lastStudiedDate > ga.lastStudiedDate) {
            ga.lastStudiedDate = op.lastStudiedDate;
            ga.gaStreak = Math.max(0, Math.round(op.gaStreak));
          } else if (op.lastStudiedDate === ga.lastStudiedDate) {
            ga.gaStreak = Math.max(ga.gaStreak, Math.round(op.gaStreak));
          }
        }
        break;
      }
      case 'ga_seed':
        if (Number.isFinite(op.seed)) {
          ga.lastPlayedMockSeed = Math.max(ga.lastPlayedMockSeed, Math.round(op.seed));
        }
        break;
      case 'pinned_card':
        pinnedCardIds = setToggle(pinnedCardIds, op.id, op.value);
        break;
      case 'match_best': {
        const key = op.topicId.trim().slice(0, 64);
        if (key && Number.isFinite(op.best)) {
          levelBests[key] = Math.max(levelBests[key] ?? 0, Math.max(0, Math.round(op.best)));
        }
        break;
      }
    }
  }

  concept.updatedAt = nowIso;
  ga.updatedAt = nowIso;
  return {
    concept,
    ga,
    pinnedCardIds,
    levelBests,
    updatedAt: nowIso,
  };
}
