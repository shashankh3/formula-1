import AsyncStorage from '@react-native-async-storage/async-storage';
import { addDaysToIsoDate, getLocalIsoDate } from '../../shared/gaEngine';
import { GaAttemptEntry, GaMockRecord, GaStudyState } from '../../shared/gaTypes';
import type { GaSyncDTO } from '../../shared/types';

const KEY_GA_STUDY = 'quantflow_rbi_ga_study_v1';

export const DEFAULT_GA_STUDY_STATE: GaStudyState = {
  readCapsuleIds: [],
  bookmarkedCapsuleIds: [],
  bookmarkedQuestionIds: [],
  notesByCapsule: {},
  attemptsByQuestion: {},
  mockHistory: [],
  lastStudiedDate: null,
  gaStreak: 0,
  lastPlayedMockSeed: 1,
};

let memoryGaState: GaStudyState | null = null;
let persistTimer: ReturnType<typeof setTimeout> | null = null;

function sanitizeStringArray(val: unknown): string[] {
  return Array.isArray(val)
    ? Array.from(new Set(val.filter((x): x is string => typeof x === 'string')))
    : [];
}

function sanitizeStringRecord(val: unknown): Record<string, string> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(val)) {
    if (typeof v === 'string' && v.trim().length > 0) out[k] = v;
  }
  return out;
}

function sanitizeAttempts(val: unknown): Record<string, GaAttemptEntry> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, GaAttemptEntry> = {};
  for (const [k, v] of Object.entries(val)) {
    if (!v || typeof v !== 'object') continue;
    const item = v as Partial<GaAttemptEntry>;
    if (typeof item.questionId !== 'string' || typeof item.isCorrect !== 'boolean') continue;
    const box: 1 | 2 | 3 = item.box === 2 || item.box === 3 ? item.box : 1;
    out[k] = {
      questionId: item.questionId,
      chosenIndex: typeof item.chosenIndex === 'number' ? item.chosenIndex : null,
      isCorrect: item.isCorrect,
      answeredAt: typeof item.answeredAt === 'string' ? item.answeredAt : new Date().toISOString(),
      responseTimeMs: typeof item.responseTimeMs === 'number' ? item.responseTimeMs : 0,
      box,
      nextDueDate: typeof item.nextDueDate === 'string' ? item.nextDueDate : getLocalIsoDate(),
      wrongCount: typeof item.wrongCount === 'number' ? item.wrongCount : item.isCorrect ? 0 : 1,
      correctStreak: typeof item.correctStreak === 'number' ? item.correctStreak : item.isCorrect ? 1 : 0,
    };
  }
  return out;
}

function sanitizeMockHistory(val: unknown): GaMockRecord[] {
  if (!Array.isArray(val)) return [];
  return val
    .filter((x): x is GaMockRecord => Boolean(x && typeof x === 'object' && typeof x.id === 'string'))
    .slice(0, 40);
}

export async function loadGaStudyState(): Promise<GaStudyState> {
  if (memoryGaState) return memoryGaState;
  try {
    const raw = await AsyncStorage.getItem(KEY_GA_STUDY);
    if (!raw) {
      memoryGaState = { ...DEFAULT_GA_STUDY_STATE };
      return memoryGaState;
    }
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    memoryGaState = {
      readCapsuleIds: sanitizeStringArray(parsed.readCapsuleIds),
      bookmarkedCapsuleIds: sanitizeStringArray(parsed.bookmarkedCapsuleIds),
      bookmarkedQuestionIds: sanitizeStringArray(parsed.bookmarkedQuestionIds),
      notesByCapsule: sanitizeStringRecord(parsed.notesByCapsule),
      attemptsByQuestion: sanitizeAttempts(parsed.attemptsByQuestion),
      mockHistory: sanitizeMockHistory(parsed.mockHistory),
      lastStudiedDate: typeof parsed.lastStudiedDate === 'string' ? parsed.lastStudiedDate : null,
      gaStreak: typeof parsed.gaStreak === 'number' && Number.isFinite(parsed.gaStreak) ? parsed.gaStreak : 0,
      lastPlayedMockSeed:
        typeof parsed.lastPlayedMockSeed === 'number' && Number.isFinite(parsed.lastPlayedMockSeed)
          ? parsed.lastPlayedMockSeed
          : 1,
    };
    return memoryGaState;
  } catch {
    memoryGaState = { ...DEFAULT_GA_STUDY_STATE };
    return memoryGaState;
  }
}

export function saveGaStudyState(next: GaStudyState, immediate = false): void {
  memoryGaState = next;
  const write = () => {
    persistTimer = null;
    AsyncStorage.setItem(KEY_GA_STUDY, JSON.stringify(next)).catch(() => {});
  };
  if (persistTimer) clearTimeout(persistTimer);
  if (immediate) write();
  else persistTimer = setTimeout(write, 220);
}

export function applyServerGaState(dto: GaSyncDTO): GaStudyState {
  const next: GaStudyState = {
    readCapsuleIds: sanitizeStringArray(dto.readCapsuleIds),
    bookmarkedCapsuleIds: sanitizeStringArray(dto.bookmarkedCapsuleIds),
    bookmarkedQuestionIds: sanitizeStringArray(dto.bookmarkedQuestionIds),
    notesByCapsule: sanitizeStringRecord(dto.notesByCapsule),
    attemptsByQuestion: sanitizeAttempts(dto.attemptsByQuestion),
    mockHistory: sanitizeMockHistory(dto.mockHistory),
    lastStudiedDate: dto.lastStudiedDate ?? null,
    gaStreak: typeof dto.gaStreak === 'number' ? dto.gaStreak : 0,
    lastPlayedMockSeed: typeof dto.lastPlayedMockSeed === 'number' ? Math.max(1, dto.lastPlayedMockSeed) : 1,
  };
  saveGaStudyState(next, true);
  return next;
}

/** Updates GA-specific study streak safely for today's ISO date */
export function touchGaStreak(prev: GaStudyState, todayIso = getLocalIsoDate()): Pick<GaStudyState, 'lastStudiedDate' | 'gaStreak'> {
  if (prev.lastStudiedDate === todayIso) {
    return { lastStudiedDate: todayIso, gaStreak: Math.max(1, prev.gaStreak) };
  }
  const yesterday = addDaysToIsoDate(todayIso, -1);
  if (prev.lastStudiedDate === yesterday) {
    return { lastStudiedDate: todayIso, gaStreak: prev.gaStreak + 1 };
  }
  return { lastStudiedDate: todayIso, gaStreak: 1 };
}
