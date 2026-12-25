import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ConceptSyncDTO } from '../../shared/types';

export type ReaderThemeId = 'paper' | 'light' | 'night';

export interface ConceptStudyState {
  readIds: string[];
  bookmarkedIds: string[];
  starredRuleKeys: string[];
  notes: Record<string, string>;
  scrollPctByLesson: Record<string, number>;
  masteredQuizIds: string[];
  lastLessonId: string | null;
  readerTheme: ReaderThemeId;
  fontIdx: number;
  recallMode: boolean;
}

const KEY_READ = 'quantflow_read_concepts_v1';
const KEY_STUDY = 'quantflow_concept_study_v2';

export const DEFAULT_STUDY_STATE: ConceptStudyState = {
  readIds: [],
  bookmarkedIds: [],
  starredRuleKeys: [],
  notes: {},
  scrollPctByLesson: {},
  masteredQuizIds: [],
  lastLessonId: null,
  readerTheme: 'paper',
  fontIdx: 1,
  recallMode: false,
};

let memoryState: ConceptStudyState | null = null;

function sanitizeStringArray(val: unknown): string[] {
  return Array.isArray(val) ? Array.from(new Set(val.filter((x): x is string => typeof x === 'string'))) : [];
}

function sanitizeStringRecord(val: unknown): Record<string, string> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(val)) {
    if (typeof v === 'string' && v.trim().length > 0) out[k] = v;
  }
  return out;
}

function sanitizeNumRecord(val: unknown): Record<string, number> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(val)) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      out[k] = Math.max(0, Math.min(100, Math.round(v)));
    }
  }
  return out;
}

export async function loadConceptStudyState(): Promise<ConceptStudyState> {
  if (memoryState) return memoryState;
  try {
    const [rawRead, rawStudy] = await AsyncStorage.multiGet([KEY_READ, KEY_STUDY]);
    let legacyRead: string[] = [];
    if (rawRead[1]) {
      try {
        legacyRead = sanitizeStringArray(JSON.parse(rawRead[1]));
      } catch {
        legacyRead = [];
      }
    }

    let parsed: Record<string, unknown> = {};
    if (rawStudy[1]) {
      try {
        parsed = JSON.parse(rawStudy[1]) as Record<string, unknown>;
      } catch {
        parsed = {};
      }
    }

    const theme: ReaderThemeId =
      parsed.readerTheme === 'light' || parsed.readerTheme === 'night' ? parsed.readerTheme : 'paper';
    const fontIdx =
      typeof parsed.fontIdx === 'number' && parsed.fontIdx >= 0 && parsed.fontIdx <= 2
        ? Math.round(parsed.fontIdx)
        : 1;

    const mergedRead = Array.from(new Set([...legacyRead, ...sanitizeStringArray(parsed.readIds)]));

    memoryState = {
      readIds: mergedRead,
      bookmarkedIds: sanitizeStringArray(parsed.bookmarkedIds),
      starredRuleKeys: sanitizeStringArray(parsed.starredRuleKeys),
      notes: sanitizeStringRecord(parsed.notes),
      scrollPctByLesson: sanitizeNumRecord(parsed.scrollPctByLesson),
      masteredQuizIds: sanitizeStringArray(parsed.masteredQuizIds),
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
      readerTheme: theme,
      fontIdx,
      recallMode: Boolean(parsed.recallMode),
    };
    return memoryState;
  } catch {
    memoryState = { ...DEFAULT_STUDY_STATE };
    return memoryState;
  }
}

let persistTimer: ReturnType<typeof setTimeout> | null = null;

export function saveConceptStudyState(next: ConceptStudyState, immediate = false): void {
  memoryState = next;
  const write = () => {
    persistTimer = null;
    AsyncStorage.multiSet([
      [KEY_READ, JSON.stringify(next.readIds)],
      [KEY_STUDY, JSON.stringify(next)],
    ]).catch(() => {});
  };
  if (persistTimer) clearTimeout(persistTimer);
  if (immediate) {
    write();
  } else {
    persistTimer = setTimeout(write, 260);
  }
}

export async function applyServerConceptState(dto: ConceptSyncDTO): Promise<ConceptStudyState> {
  const base = await loadConceptStudyState();
  const next: ConceptStudyState = {
    ...base,
    readIds: sanitizeStringArray(dto.readIds),
    bookmarkedIds: sanitizeStringArray(dto.bookmarkedIds),
    starredRuleKeys: sanitizeStringArray(dto.starredRuleKeys),
    notes: sanitizeStringRecord(dto.notes),
    scrollPctByLesson: sanitizeNumRecord(dto.scrollPctByLesson),
    masteredQuizIds: sanitizeStringArray(dto.masteredQuizIds),
    lastLessonId: dto.lastLessonId ?? base.lastLessonId,
  };
  saveConceptStudyState(next, true);
  return next;
}

export function makeRuleKey(lessonId: string, ruleIndex: number): string {
  return `${lessonId}::${ruleIndex}`;
}
