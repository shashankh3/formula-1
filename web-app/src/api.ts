import type {
  AiChatMessageDTO,
  AiDailyCoachDTO,
  AiQuestionContext,
  AiStatusDTO,
  AiTutorExplanationDTO,
  AnalyticsResponseDTO,
  AttemptSubmitResponse,
  ConceptSyncDTO,
  ExamFocus,
  GaSyncDTO,
  PlayerProfileDTO,
  QuestMode,
  QuestSessionDTO,
  SyncOp,
  SyncStateDTO,
} from '../../shared/types';
import { emptyConceptSync, emptyGaSync, normalizeConceptSync, normalizeGaSync } from '../../shared/syncMerge';

declare global {
  interface Window {
    __QUANTFLOW_API_URL__?: string;
  }
}

const DEFAULT_PROD_API_URL =
  'https://br-ancient-breeze-biqu3gw9-quantapi.compute.c-5.ap-southeast-1.aws.neon.tech';

export const API_BASE_URL = (
  (typeof window !== 'undefined' && window.__QUANTFLOW_API_URL__) ||
  DEFAULT_PROD_API_URL
).replace(/\/+$/, '');

// Keep the exact same localStorage keys as Expo AsyncStorage on web so existing
// browser sessions, Sync Codes, XP, and streaks carry straight over.
const KEY_DEVICE_SECRET = 'quantflow_neon_device_secret_v1';
const KEY_ACCESS_TOKEN = 'quantflow_neon_token_v1';
const KEY_OFFLINE_QUEUE = 'quantflow_offline_attempts_v1';
const KEY_PINNED_CARDS = 'quantflow_web_pinned_cards_v1';
const KEY_READ_CHAPTERS = 'quantflow_web_read_chapters_v1';
const KEY_MATCH_BESTS = 'quantflow_web_match_bests_v1';
const KEY_READER_THEME = 'quantflow_web_reader_theme_v1';
const KEY_LARGE_TEXT = 'quantflow_web_large_text_v1';
const KEY_CONCEPT_STATE = 'quantflow_web_concept_state_v1';
const KEY_GA_STUDY = 'quantflow_web_rbi_ga_v1';
const KEY_OFFLINE_SYNC_OPS = 'quantflow_offline_sync_ops_v1';
const KEY_MERGED_PLAYERS = 'quantflow_sync_merged_players_v1';

export interface QueuedAttemptPayload {
  sessionId: string;
  questionKey: string;
  chosenOption: string;
  responseTimeMs: number;
  comboBefore: number;
  clientAttemptId: string;
}

export function getLocalCalendarDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function readLS(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLS(key: string, val: string): void {
  try {
    window.localStorage.setItem(key, val);
  } catch {
    // ignore quota/private mode errors
  }
}

export function loadStringArray(key: string): string[] {
  const raw = readLS(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveStringArray(key: string, arr: string[]): void {
  writeLS(key, JSON.stringify(Array.from(new Set(arr))));
}

export function loadPinnedCards(): string[] {
  return loadStringArray(KEY_PINNED_CARDS);
}

export function savePinnedCards(ids: string[]): void {
  saveStringArray(KEY_PINNED_CARDS, ids);
}

export function loadReadChapters(): string[] {
  return loadStringArray(KEY_READ_CHAPTERS);
}

export function saveReadChapters(ids: string[]): void {
  saveStringArray(KEY_READ_CHAPTERS, ids);
}

export function loadConceptSyncLocal(): ConceptSyncDTO {
  const legacyRead = loadReadChapters();
  const raw = readLS(KEY_CONCEPT_STATE);
  if (!raw) {
    return { ...emptyConceptSync(), readIds: legacyRead };
  }
  try {
    const parsed = normalizeConceptSync(JSON.parse(raw));
    if (legacyRead.length > 0 && parsed.readIds.length === 0) {
      return { ...parsed, readIds: legacyRead };
    }
    return parsed;
  } catch {
    return { ...emptyConceptSync(), readIds: legacyRead };
  }
}

export function saveConceptSyncLocal(state: ConceptSyncDTO): void {
  writeLS(KEY_CONCEPT_STATE, JSON.stringify(state));
  saveReadChapters(state.readIds);
}

export function loadGaSyncLocal(): GaSyncDTO {
  const raw = readLS(KEY_GA_STUDY);
  if (!raw) return emptyGaSync();
  try {
    return normalizeGaSync(JSON.parse(raw));
  } catch {
    return emptyGaSync();
  }
}

export function saveGaSyncLocal(state: GaSyncDTO): void {
  writeLS(KEY_GA_STUDY, JSON.stringify(state));
}

export function hasMergedPlayer(playerId: string): boolean {
  return loadStringArray(KEY_MERGED_PLAYERS).includes(playerId);
}

export function markMergedPlayer(playerId: string): void {
  const cur = loadStringArray(KEY_MERGED_PLAYERS);
  if (!cur.includes(playerId)) saveStringArray(KEY_MERGED_PLAYERS, [...cur, playerId]);
}

export function loadOfflineSyncOps(): SyncOp[] {
  const raw = readLS(KEY_OFFLINE_SYNC_OPS);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SyncOp[]) : [];
  } catch {
    return [];
  }
}

export function saveOfflineSyncOps(ops: SyncOp[]): void {
  writeLS(KEY_OFFLINE_SYNC_OPS, JSON.stringify(ops.slice(-400)));
}

export function enqueueOfflineSyncOps(ops: SyncOp[]): void {
  if (ops.length === 0) return;
  saveOfflineSyncOps([...loadOfflineSyncOps(), ...ops]);
}

export function loadMatchBests(): Record<string, number> {
  const raw = readLS(KEY_MATCH_BESTS);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function saveMatchBests(bests: Record<string, number>): void {
  writeLS(KEY_MATCH_BESTS, JSON.stringify(bests));
}

export type ReaderTheme = 'chalk' | 'white' | 'obsidian';

export function loadReaderTheme(): ReaderTheme {
  const v = readLS(KEY_READER_THEME);
  if (v === 'chalk' || v === 'white' || v === 'obsidian') return v;
  return 'white';
}

export function saveReaderTheme(theme: ReaderTheme): void {
  writeLS(KEY_READER_THEME, theme);
}

export function loadLargeText(): boolean {
  return readLS(KEY_LARGE_TEXT) === '1';
}

export function saveLargeText(on: boolean): void {
  writeLS(KEY_LARGE_TEXT, on ? '1' : '0');
}

function getOrCreateDeviceSecret(): string {
  const existing = readLS(KEY_DEVICE_SECRET);
  if (existing && existing.length >= 16) return existing;
  const parts: string[] = [];
  for (let i = 0; i < 4; i++) {
    parts.push(Math.random().toString(36).slice(2, 10));
  }
  const fresh = `qf-${Date.now().toString(36)}-${parts.join('')}`;
  writeLS(KEY_DEVICE_SECRET, fresh);
  return fresh;
}

async function fetchJson<T>(
  path: string,
  options: RequestInit & { token?: string | null; timeoutMs?: number } = {}
): Promise<{ status: number; data: T }> {
  const { timeoutMs = 15000, token, ...rest } = options;
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...((rest.headers as Record<string, string>) || {}),
  };
  if (token) headers.authorization = `Bearer ${token}`;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers,
      signal: controller?.signal ?? rest.signal,
    });
    const text = await res.text();
    let data: unknown = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { error: text || `HTTP ${res.status}` };
    }
    return { status: res.status, data: data as T };
  } finally {
    if (timer) window.clearTimeout(timer);
  }
}

export async function ensureSession(): Promise<{ token: string; player: PlayerProfileDTO }> {
  const deviceSecret = getOrCreateDeviceSecret();
  const res = await fetchJson<{ token: string; player: PlayerProfileDTO; error?: string }>(
    '/api/session',
    {
      method: 'POST',
      body: JSON.stringify({
        deviceSecret,
        pinnedCardIds: loadPinnedCards(),
        levelBests: loadMatchBests(),
      }),
    }
  );
  if (res.status < 200 || res.status >= 300 || !res.data.token) {
    throw new Error(res.data?.error || `Session init failed (${res.status})`);
  }
  writeLS(KEY_ACCESS_TOKEN, res.data.token);
  return { token: res.data.token, player: res.data.player };
}

async function authorized<T>(path: string, options: RequestInit = {}): Promise<T> {
  let token = readLS(KEY_ACCESS_TOKEN);
  if (!token) {
    token = (await ensureSession()).token;
  }
  let res = await fetchJson<T & { error?: string }>(path, { ...options, token });
  if (res.status === 401) {
    token = (await ensureSession()).token;
    res = await fetchJson<T & { error?: string }>(path, { ...options, token });
  }
  if (res.status < 200 || res.status >= 300) {
    throw new Error(res.data?.error || `Request failed (${res.status})`);
  }
  return res.data;
}

export function fetchDailyQuest(
  date = getLocalCalendarDate()
): Promise<{ session: QuestSessionDTO; player: PlayerProfileDTO }> {
  return authorized(`/api/daily?date=${encodeURIComponent(date)}`, { method: 'GET' });
}

export function createDrillSession(params: {
  mode: Extract<QuestMode, 'weakness_drill' | 'topic_drill'>;
  targetTopicId?: string | null;
  excludeSubtopics?: string[];
  count?: number;
}): Promise<{ session: QuestSessionDTO }> {
  return authorized('/api/drills', {
    method: 'POST',
    body: JSON.stringify({
      date: getLocalCalendarDate(),
      mode: params.mode,
      targetTopicId: params.targetTopicId ?? null,
      excludeSubtopics: params.excludeSubtopics,
      count: params.count ?? 5,
    }),
  });
}

export function submitAttempt(payload: QueuedAttemptPayload): Promise<AttemptSubmitResponse> {
  return authorized('/api/attempt', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function enqueueOfflineAttempt(payload: QueuedAttemptPayload): void {
  const raw = readLS(KEY_OFFLINE_QUEUE);
  let list: QueuedAttemptPayload[] = [];
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) list = parsed;
  } catch {
    list = [];
  }
  if (!list.some((x) => x.clientAttemptId === payload.clientAttemptId)) {
    list.push(payload);
    writeLS(KEY_OFFLINE_QUEUE, JSON.stringify(list));
  }
}

export async function flushOfflineAttempts(): Promise<number> {
  const raw = readLS(KEY_OFFLINE_QUEUE);
  if (!raw) return 0;
  let queue: QueuedAttemptPayload[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) queue = parsed;
  } catch {
    return 0;
  }
  if (queue.length === 0) return 0;

  const remaining: QueuedAttemptPayload[] = [];
  for (let i = 0; i < queue.length; i++) {
    try {
      await submitAttempt(queue[i]);
    } catch {
      remaining.push(...queue.slice(i));
      break;
    }
  }
  writeLS(KEY_OFFLINE_QUEUE, JSON.stringify(remaining));
  return remaining.length;
}

export function fetchAnalytics(date = getLocalCalendarDate()): Promise<AnalyticsResponseDTO> {
  return authorized(`/api/analytics?date=${encodeURIComponent(date)}`, { method: 'GET' });
}

export function fetchSyncState(): Promise<SyncStateDTO> {
  return authorized('/api/sync/state', { method: 'GET' });
}

export function pushSyncState(payload: {
  merge?: {
    concept?: Partial<ConceptSyncDTO>;
    ga?: Partial<GaSyncDTO>;
    pinnedCardIds?: string[];
    levelBests?: Record<string, number>;
  };
  ops?: SyncOp[];
}): Promise<SyncStateDTO> {
  return authorized('/api/sync/state', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function flushOfflineSyncOps(): Promise<SyncStateDTO | null> {
  const ops = loadOfflineSyncOps();
  if (ops.length === 0) return null;
  const state = await pushSyncState({ ops });
  saveOfflineSyncOps([]);
  return state;
}

export async function syncDojo(payload: {
  pinnedCardIds?: string[];
  levelBests?: Record<string, number>;
  matchRun?: { topicId: string; pairsMatched: number };
}): Promise<void> {
  await authorized('/api/sync-dojo', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateProfile(payload: {
  displayName?: string;
  dailyGoal?: 5 | 10 | 15;
  examFocus?: ExamFocus;
}): Promise<{ player: PlayerProfileDTO }> {
  return authorized('/api/profile', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function linkSyncCode(
  syncCode: string
): Promise<{ token: string; player: PlayerProfileDTO }> {
  const deviceSecret = getOrCreateDeviceSecret();
  const data = await authorized<{ token: string; player: PlayerProfileDTO }>('/api/session/link', {
    method: 'POST',
    body: JSON.stringify({ deviceSecret, syncCode }),
  });
  writeLS(KEY_ACCESS_TOKEN, data.token);
  return data;
}

export function fetchAiStatus(): Promise<AiStatusDTO> {
  return authorized('/api/ai/status', { method: 'GET' });
}

export function requestAiExplanation(
  question: AiQuestionContext
): Promise<{ explanation: AiTutorExplanationDTO }> {
  return authorized('/api/ai/explain', {
    method: 'POST',
    body: JSON.stringify({ question }),
  });
}

export function requestAiDailyCoach(
  date = getLocalCalendarDate()
): Promise<{ coach: AiDailyCoachDTO }> {
  return authorized('/api/ai/coach', {
    method: 'POST',
    body: JSON.stringify({ date }),
  });
}

export function fetchAiChatHistory(
  threadId = 'general'
): Promise<{ threadId: string; messages: AiChatMessageDTO[] }> {
  return authorized(`/api/ai/chat?threadId=${encodeURIComponent(threadId)}`, { method: 'GET' });
}

export function sendAiChatMessage(params: {
  message: string;
  threadId?: string;
  questionContext?: AiQuestionContext | null;
}): Promise<{ userMessage: AiChatMessageDTO; reply: AiChatMessageDTO }> {
  return authorized('/api/ai/chat', {
    method: 'POST',
    body: JSON.stringify({
      message: params.message,
      threadId: params.threadId ?? 'general',
      date: getLocalCalendarDate(),
      questionContext: params.questionContext ?? null,
    }),
  });
}

export function clearAiChatThread(threadId = 'general'): Promise<{ ok: boolean }> {
  return authorized(`/api/ai/chat?threadId=${encodeURIComponent(threadId)}`, {
    method: 'DELETE',
  });
}
