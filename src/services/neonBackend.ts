import AsyncStorage from '@react-native-async-storage/async-storage';
import {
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

const DEFAULT_PROD_API_URL =
  'https://br-ancient-breeze-biqu3gw9-quantapi.compute.c-5.ap-southeast-1.aws.neon.tech';

export const NEON_API_BASE_URL = (
  process.env.EXPO_PUBLIC_NEON_API_URL || DEFAULT_PROD_API_URL
).replace(/\/+$/, '');

const KEY_DEVICE_SECRET = 'quantflow_neon_device_secret_v1';
const KEY_ACCESS_TOKEN = 'quantflow_neon_token_v1';
const KEY_OFFLINE_QUEUE = 'quantflow_offline_attempts_v1';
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

function generateDeviceSecret(): string {
  const parts: string[] = [];
  for (let i = 0; i < 4; i++) {
    parts.push(Math.random().toString(36).slice(2, 10));
  }
  return `qf-${Date.now().toString(36)}-${parts.join('')}`;
}

let cachedDeviceSecret: string | null = null;
let cachedAccessToken: string | null = null;
let tokenHydrated = false;
let cachedOfflineQueue: QueuedAttemptPayload[] | null = null;

const REQUEST_TIMEOUT_MS = 12000;

export async function getOrCreateDeviceSecret(): Promise<string> {
  if (cachedDeviceSecret && cachedDeviceSecret.length >= 16) return cachedDeviceSecret;
  const existing = await AsyncStorage.getItem(KEY_DEVICE_SECRET);
  if (existing && existing.length >= 16) {
    cachedDeviceSecret = existing;
    return existing;
  }
  const fresh = generateDeviceSecret();
  cachedDeviceSecret = fresh;
  await AsyncStorage.setItem(KEY_DEVICE_SECRET, fresh);
  return fresh;
}

async function getStoredToken(): Promise<string | null> {
  if (tokenHydrated) return cachedAccessToken;
  const stored = await AsyncStorage.getItem(KEY_ACCESS_TOKEN);
  cachedAccessToken = stored;
  tokenHydrated = true;
  return stored;
}

async function setStoredToken(token: string): Promise<void> {
  cachedAccessToken = token;
  tokenHydrated = true;
  await AsyncStorage.setItem(KEY_ACCESS_TOKEN, token);
}

async function fetchJson<T>(
  path: string,
  options: RequestInit & { token?: string | null; timeoutMs?: number } = {}
): Promise<{ status: number; data: T }> {
  const { timeoutMs = REQUEST_TIMEOUT_MS, token, ...fetchOpts } = options;
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...((fetchOpts.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.authorization = `Bearer ${token}`;
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(`${NEON_API_BASE_URL}${path}`, {
      ...fetchOpts,
      headers,
      signal: controller?.signal ?? fetchOpts.signal,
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
    if (timer) clearTimeout(timer);
  }
}

export async function ensureNeonSession(seed?: {
  pinnedCardIds?: string[];
  levelBests?: Record<string, number>;
  xp?: number;
  gems?: number;
}): Promise<{ token: string; player: PlayerProfileDTO }> {
  const deviceSecret = await getOrCreateDeviceSecret();
  const res = await fetchJson<{ token: string; player: PlayerProfileDTO; error?: string }>(
    '/api/session',
    {
      method: 'POST',
      body: JSON.stringify({
        deviceSecret,
        pinnedCardIds: seed?.pinnedCardIds ?? [],
        levelBests: seed?.levelBests ?? {},
        xp: seed?.xp ?? 0,
        gems: seed?.gems ?? 0,
      }),
    }
  );
  if (res.status < 200 || res.status >= 300 || !res.data.token) {
    throw new Error(res.data?.error || `Session init failed (${res.status})`);
  }
  await setStoredToken(res.data.token);
  return { token: res.data.token, player: res.data.player };
}

async function authorizedRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  let token = await getStoredToken();
  if (!token) {
    const sess = await ensureNeonSession();
    token = sess.token;
  }

  let res = await fetchJson<T & { error?: string }>(path, { ...options, token });
  if (res.status === 401) {
    const sess = await ensureNeonSession();
    res = await fetchJson<T & { error?: string }>(path, {
      ...options,
      token: sess.token,
    });
  }

  if (res.status < 200 || res.status >= 300) {
    throw new Error(res.data?.error || `Request failed (${res.status})`);
  }
  return res.data;
}

export async function fetchDailyQuest(
  date = getLocalCalendarDate()
): Promise<{ session: QuestSessionDTO; player: PlayerProfileDTO }> {
  return authorizedRequest(`/api/daily?date=${encodeURIComponent(date)}`, {
    method: 'GET',
  });
}

export async function createDrillSession(params: {
  date?: string;
  mode: Extract<QuestMode, 'weakness_drill' | 'topic_drill'>;
  targetTopicId?: string | null;
  excludeSubtopics?: string[];
  count?: number;
}): Promise<{ session: QuestSessionDTO }> {
  return authorizedRequest('/api/drills', {
    method: 'POST',
    body: JSON.stringify({
      date: params.date ?? getLocalCalendarDate(),
      mode: params.mode,
      targetTopicId: params.targetTopicId ?? null,
      excludeSubtopics: params.excludeSubtopics,
      count: params.count ?? 5,
    }),
  });
}

export async function submitQuestAttempt(
  payload: QueuedAttemptPayload
): Promise<AttemptSubmitResponse> {
  return authorizedRequest('/api/attempt', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchNeonAnalytics(
  date = getLocalCalendarDate()
): Promise<AnalyticsResponseDTO> {
  return authorizedRequest(`/api/analytics?date=${encodeURIComponent(date)}`, {
    method: 'GET',
  });
}

export async function fetchSyncState(): Promise<SyncStateDTO> {
  return authorizedRequest('/api/sync/state', { method: 'GET' });
}

export async function pushSyncState(payload: {
  merge?: {
    concept?: Partial<ConceptSyncDTO>;
    ga?: Partial<GaSyncDTO>;
    pinnedCardIds?: string[];
    levelBests?: Record<string, number>;
  };
  ops?: SyncOp[];
}): Promise<SyncStateDTO> {
  return authorizedRequest('/api/sync/state', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function hasMergedPlayer(playerId: string): Promise<boolean> {
  try {
    const raw = await AsyncStorage.getItem(KEY_MERGED_PLAYERS);
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(list) && list.includes(playerId);
  } catch {
    return false;
  }
}

export async function markMergedPlayer(playerId: string): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(KEY_MERGED_PLAYERS);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    const list = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
    if (!list.includes(playerId)) {
      await AsyncStorage.setItem(KEY_MERGED_PLAYERS, JSON.stringify([...list, playerId]));
    }
  } catch {
    // ignore storage errors
  }
}

export async function getOfflineSyncOps(): Promise<SyncOp[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY_OFFLINE_SYNC_OPS);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? (parsed as SyncOp[]) : [];
  } catch {
    return [];
  }
}

export async function enqueueOfflineSyncOps(ops: SyncOp[]): Promise<number> {
  if (ops.length === 0) return 0;
  const current = await getOfflineSyncOps();
  const next = [...current, ...ops].slice(-400);
  await AsyncStorage.setItem(KEY_OFFLINE_SYNC_OPS, JSON.stringify(next));
  return next.length;
}

export async function flushOfflineSyncOps(): Promise<SyncStateDTO | null> {
  const ops = await getOfflineSyncOps();
  if (ops.length === 0) return null;
  const state = await pushSyncState({ ops });
  await AsyncStorage.setItem(KEY_OFFLINE_SYNC_OPS, JSON.stringify([]));
  return state;
}

export async function syncDojoToNeon(payload: {
  pinnedCardIds?: string[];
  levelBests?: Record<string, number>;
  matchRun?: { topicId: string; pairsMatched: number };
}): Promise<void> {
  await authorizedRequest('/api/sync-dojo', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateNeonProfile(payload: {
  displayName?: string;
  dailyGoal?: 5 | 10 | 15;
  examFocus?: ExamFocus;
}): Promise<{ player: PlayerProfileDTO }> {
  return authorizedRequest('/api/profile', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function linkWithSyncCode(
  syncCode: string
): Promise<{ token: string; player: PlayerProfileDTO }> {
  const deviceSecret = await getOrCreateDeviceSecret();
  const data = await authorizedRequest<{
    token: string;
    player: PlayerProfileDTO;
  }>('/api/session/link', {
    method: 'POST',
    body: JSON.stringify({ deviceSecret, syncCode }),
  });
  await setStoredToken(data.token);
  return data;
}

export async function getOfflineQueue(): Promise<QueuedAttemptPayload[]> {
  if (cachedOfflineQueue) return cachedOfflineQueue;
  try {
    const raw = await AsyncStorage.getItem(KEY_OFFLINE_QUEUE);
    if (!raw) {
      cachedOfflineQueue = [];
      return cachedOfflineQueue;
    }
    const parsed = JSON.parse(raw);
    cachedOfflineQueue = Array.isArray(parsed) ? parsed : [];
    return cachedOfflineQueue;
  } catch {
    cachedOfflineQueue = [];
    return cachedOfflineQueue;
  }
}

export async function enqueueOfflineAttempt(item: QueuedAttemptPayload): Promise<number> {
  const current = await getOfflineQueue();
  if (!current.some((q) => q.clientAttemptId === item.clientAttemptId)) {
    const next = [...current, item];
    cachedOfflineQueue = next;
    await AsyncStorage.setItem(KEY_OFFLINE_QUEUE, JSON.stringify(next));
    return next.length;
  }
  return current.length;
}

export async function flushOfflineAttempts(): Promise<number> {
  const queue = await getOfflineQueue();
  if (queue.length === 0) return 0;

  const remaining: QueuedAttemptPayload[] = [];
  for (let i = 0; i < queue.length; i++) {
    try {
      await submitQuestAttempt(queue[i]);
    } catch {
      remaining.push(...queue.slice(i));
      break;
    }
  }
  cachedOfflineQueue = remaining;
  await AsyncStorage.setItem(KEY_OFFLINE_QUEUE, JSON.stringify(remaining));
  return remaining.length;
}

export async function fetchAiStatus(): Promise<AiStatusDTO> {
  return authorizedRequest('/api/ai/status', { method: 'GET' });
}

export async function requestAiExplanation(
  question: AiQuestionContext
): Promise<{ explanation: AiTutorExplanationDTO }> {
  return authorizedRequest('/api/ai/explain', {
    method: 'POST',
    body: JSON.stringify({ question }),
  });
}

export async function requestAiDailyCoach(
  date = getLocalCalendarDate()
): Promise<{ coach: AiDailyCoachDTO }> {
  return authorizedRequest('/api/ai/coach', {
    method: 'POST',
    body: JSON.stringify({ date }),
  });
}

export async function fetchAiChatHistory(
  threadId = 'general'
): Promise<{ threadId: string; messages: AiChatMessageDTO[] }> {
  return authorizedRequest(`/api/ai/chat?threadId=${encodeURIComponent(threadId)}`, {
    method: 'GET',
  });
}

export async function sendAiChatMessage(params: {
  message: string;
  threadId?: string;
  date?: string;
  questionContext?: AiQuestionContext | null;
}): Promise<{ userMessage: AiChatMessageDTO; reply: AiChatMessageDTO }> {
  return authorizedRequest('/api/ai/chat', {
    method: 'POST',
    body: JSON.stringify({
      message: params.message,
      threadId: params.threadId ?? 'general',
      date: params.date ?? getLocalCalendarDate(),
      questionContext: params.questionContext ?? null,
    }),
  });
}

export async function clearAiChatThread(threadId = 'general'): Promise<{ ok: boolean }> {
  return authorizedRequest(`/api/ai/chat?threadId=${encodeURIComponent(threadId)}`, {
    method: 'DELETE',
  });
}
