import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCatalogQuestionByKey, getFullQuestionCatalog, selectAdaptiveQuestions, TRAP_METADATA } from '../../shared/questionEngine';
import {
  AiQuestionContext,
  AnalyticsResponseDTO,
  AttemptSubmitResponse,
  ConceptSyncDTO,
  DailyWeaknessSnapshot,
  ExamFocus,
  GaSyncDTO,
  PlayerProfileDTO,
  QuestMode,
  QuestSessionDTO,
  SessionAttemptRecord,
  SyncOp,
  SyncStateDTO,
} from '../../shared/types';
import type { GaMockRecord, GaPillarId } from '../../shared/gaTypes';
import { applyServerConceptState, loadConceptStudyState } from '../utils/conceptStorage';
import { applyServerGaState, loadGaStudyState } from '../utils/gaStorage';
import { useGameActions, useGameMeta } from './GameContext';
import {
  createDrillSession,
  enqueueOfflineAttempt,
  enqueueOfflineSyncOps,
  ensureNeonSession,
  fetchDailyQuest,
  fetchNeonAnalytics,
  fetchSyncState,
  flushOfflineAttempts,
  flushOfflineSyncOps,
  getLocalCalendarDate,
  getOfflineQueue,
  getOfflineSyncOps,
  hasMergedPlayer,
  linkWithSyncCode,
  markMergedPlayer,
  pushSyncState,
  submitQuestAttempt,
  syncDojoToNeon,
  updateNeonProfile,
} from '../services/neonBackend';

export type SyncState = 'connecting' | 'synced' | 'offline' | 'error';
export type AppTab = 'hq' | 'ga' | 'dojo' | 'concepts' | 'daily' | 'weakness';

export interface GaLaunchRequest {
  id: number;
  mode: GaMockRecord['mode'];
  pillarId?: GaPillarId;
}

interface DailyCoachContextValue {
  syncState: SyncState;
  syncError: string | null;
  lastSyncedAt: string | null;
  pendingQueueCount: number;
  loading: boolean;
  player: PlayerProfileDTO | null;
  examFocus: ExamFocus;
  dailySession: QuestSessionDTO | null;
  activeSession: QuestSessionDTO | null;
  analytics: AnalyticsResponseDTO | null;
  conceptSync: ConceptSyncDTO | null;
  gaSync: GaSyncDTO | null;
  gaLaunchRequest: GaLaunchRequest | null;
  clearGaLaunchRequest: () => void;
  openGaDrill: (mode: GaMockRecord['mode'], pillarId?: GaPillarId) => void;
  emitSyncOps: (ops: SyncOp[]) => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  refreshAll: () => Promise<void>;
  openDailyQuest: () => Promise<void>;
  startDrill: (
    mode: Extract<QuestMode, 'weakness_drill' | 'topic_drill'>,
    targetTopicId?: string | null,
    count?: number,
    excludeSubtopics?: string[]
  ) => Promise<void>;
  submitAnswer: (params: {
    questionKey: string;
    chosenOption: string;
    responseTimeMs: number;
    comboBefore: number;
  }) => AttemptSubmitResponse;
  updateProfile: (params: {
    displayName?: string;
    dailyGoal?: 5 | 10 | 15;
    examFocus?: ExamFocus;
  }) => Promise<void>;
  linkDeviceCode: (syncCode: string) => Promise<void>;
  senseiOpen: boolean;
  senseiQuestion: AiQuestionContext | null;
  openSensei: (question?: AiQuestionContext | null) => void;
  closeSensei: () => void;
}

const DailyCoachContext = createContext<DailyCoachContextValue | null>(null);

const KEY_RECENT_OFFLINE_QKEYS = 'quantflow_recent_offline_qkeys_v1';

async function loadRecentOfflineKeys(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY_RECENT_OFFLINE_QKEYS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

async function saveRecentOfflineKeys(newKeys: string[]): Promise<void> {
  try {
    const existing = await loadRecentOfflineKeys();
    const merged = Array.from(new Set([...newKeys, ...existing])).slice(0, 150);
    await AsyncStorage.setItem(KEY_RECENT_OFFLINE_QKEYS, JSON.stringify(merged));
  } catch {
    // ignore storage errors
  }
}

function buildOfflineFallbackSession(
  pinnedCardIds: string[],
  mode: QuestMode = 'daily',
  targetTopicId: string | null = null,
  count = 10,
  examFocus: ExamFocus = 'rbi-grade-a',
  recentQuestionKeys: string[] = [],
  excludeSubtopics?: string[]
): QuestSessionDTO {
  const date = getLocalCalendarDate();
  const nonce = mode === 'daily' ? '' : `:${Date.now()}:${Math.floor(Math.random() * 10000)}`;
  const questions = selectAdaptiveQuestions({
    count,
    seed: `offline:${date}:${mode}:${targetTopicId ?? 'mix'}:${examFocus}${nonce}`,
    examFocus,
    targetTopicId,
    excludeSubtopics,
    topicMastery: {},
    cardMastery: {},
    pinnedCardIds,
    recentQuestionKeys,
  });

  return {
    id: `offline-${date}-${mode}-${Date.now()}`,
    questDate: date,
    mode,
    targetTopicId,
    totalQuestions: questions.length,
    answeredCount: 0,
    correctCount: 0,
    bestCombo: 0,
    totalXpEarned: 0,
    avgResponseMs: null,
    status: 'in_progress',
    questions,
    attempts: {},
    weaknessSummary: null,
  };
}

interface PendingAttemptEntry {
  attempt: SessionAttemptRecord;
  xpAwarded: number;
  gemsAwarded: number;
  queuedOffline: boolean;
}

function buildOptimisticWeaknessSummary(
  session: QuestSessionDTO,
  attemptsMap: Record<string, SessionAttemptRecord>
): DailyWeaknessSnapshot {
  const topicErrors: Record<string, { label: string; wrong: number; slow: number }> = {};
  const trapsMissedSet = new Set<string>();
  let slowQuestionsCount = 0;

  for (const q of session.questions) {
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
  return {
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

function mergeSessionWithPending(
  baseSession: QuestSessionDTO,
  pendingMap?: Map<string, PendingAttemptEntry>
): QuestSessionDTO {
  if (!pendingMap || pendingMap.size === 0) return baseSession;

  let addedXp = 0;
  let addedAny = false;
  const nextAttempts: Record<string, SessionAttemptRecord> = { ...baseSession.attempts };
  for (const [qKey, entry] of pendingMap.entries()) {
    if (!nextAttempts[qKey]) {
      nextAttempts[qKey] = entry.attempt;
      addedXp += entry.xpAwarded;
      addedAny = true;
    }
  }
  if (!addedAny) return baseSession;

  const list = Object.values(nextAttempts);
  const answeredCount = list.length;
  const correctCount = list.reduce((sum, a) => sum + (a.isCorrect ? 1 : 0), 0);
  const avgResponseMs =
    answeredCount > 0
      ? Math.round(list.reduce((sum, a) => sum + a.responseTimeMs, 0) / answeredCount)
      : baseSession.avgResponseMs;

  let runCombo = 0;
  let maxCombo = baseSession.bestCombo;
  for (const q of baseSession.questions) {
    const a = nextAttempts[q.questionKey];
    if (a && a.isCorrect) {
      runCombo += 1;
      if (runCombo > maxCombo) maxCombo = runCombo;
    } else {
      runCombo = 0;
    }
  }

  const completed = answeredCount >= baseSession.totalQuestions;
  const weaknessSummary =
    completed && !baseSession.weaknessSummary
      ? buildOptimisticWeaknessSummary(baseSession, nextAttempts)
      : baseSession.weaknessSummary;

  return {
    ...baseSession,
    attempts: nextAttempts,
    answeredCount,
    correctCount,
    bestCombo: maxCombo,
    totalXpEarned: baseSession.totalXpEarned + addedXp,
    avgResponseMs,
    status: completed ? 'completed' : 'in_progress',
    weaknessSummary,
  };
}

export function DailyCoachProvider({ children }: { children: React.ReactNode }) {
  const { pinnedCardIds, levelBests } = useGameMeta();
  const { addXP, getSnapshot, hydrateSyncedMeta } = useGameActions();

  const [activeTab, setActiveTab] = useState<AppTab>('hq');
  const [syncState, setSyncState] = useState<SyncState>('connecting');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [pendingQueueCount, setPendingQueueCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [player, setPlayer] = useState<PlayerProfileDTO | null>(null);
  const [localExamFocus, setLocalExamFocus] = useState<ExamFocus>('rbi-grade-a');
  const [dailySession, setDailySession] = useState<QuestSessionDTO | null>(null);
  const [activeSession, setActiveSession] = useState<QuestSessionDTO | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsResponseDTO | null>(null);
  const [conceptSync, setConceptSync] = useState<ConceptSyncDTO | null>(null);
  const [gaSync, setGaSync] = useState<GaSyncDTO | null>(null);
  const [gaLaunchRequest, setGaLaunchRequest] = useState<GaLaunchRequest | null>(null);
  const [senseiOpen, setSenseiOpen] = useState(false);
  const [senseiQuestion, setSenseiQuestion] = useState<AiQuestionContext | null>(null);

  const gaLaunchSeqRef = useRef(1);
  const lastForegroundSyncRef = useRef(0);
  const applyingServerMetaRef = useRef(false);
  const pendingSyncOpsRef = useRef<SyncOp[]>([]);
  const isFlushingSyncOpsRef = useRef(false);

  const openGaDrill = useCallback((mode: GaMockRecord['mode'], pillarId?: GaPillarId) => {
    setGaLaunchRequest({ id: gaLaunchSeqRef.current++, mode, pillarId });
    setActiveTab('ga');
  }, []);

  const clearGaLaunchRequest = useCallback(() => {
    setGaLaunchRequest(null);
  }, []);

  const applyServerSyncSnapshot = useCallback(
    async (dto: SyncStateDTO) => {
      await applyServerConceptState(dto.concept);
      applyServerGaState(dto.ga);
      setConceptSync(dto.concept);
      setGaSync(dto.ga);
      applyingServerMetaRef.current = true;
      hydrateSyncedMeta({
        pinnedCardIds: dto.pinnedCardIds,
        levelBests: dto.levelBests,
      });
      prevPinsRef.current = JSON.stringify(dto.pinnedCardIds);
      prevBestsRef.current = dto.levelBests;
      applyingServerMetaRef.current = false;
      setLastSyncedAt(dto.updatedAt || new Date().toISOString());
    },
    [hydrateSyncedMeta]
  );

  const flushSyncQueue = useCallback(async () => {
    if (isFlushingSyncOpsRef.current) return;
    isFlushingSyncOpsRef.current = true;
    try {
      while (pendingSyncOpsRef.current.length > 0) {
        const batch = pendingSyncOpsRef.current.splice(0, pendingSyncOpsRef.current.length);
        try {
          const nextState = await pushSyncState({ ops: batch });
          if (pendingSyncOpsRef.current.length === 0) {
            await applyServerConceptState(nextState.concept);
            applyServerGaState(nextState.ga);
            setConceptSync(nextState.concept);
            setGaSync(nextState.ga);
            setLastSyncedAt(nextState.updatedAt || new Date().toISOString());
          }
          setSyncState('synced');
          fetchNeonAnalytics(getLocalCalendarDate())
            .then((nextA) => setAnalytics(nextA))
            .catch(() => {});
        } catch {
          await enqueueOfflineSyncOps(batch);
          const q = await getOfflineQueue();
          const s = await getOfflineSyncOps();
          setPendingQueueCount(q.length + s.length);
          setSyncState('offline');
          break;
        }
      }
    } finally {
      isFlushingSyncOpsRef.current = false;
    }
  }, []);

  const emitSyncOps = useCallback(
    (ops: SyncOp[]) => {
      if (ops.length === 0) return;
      pendingSyncOpsRef.current.push(...ops);
      flushSyncQueue();
    },
    [flushSyncQueue]
  );

  const openSensei = useCallback((question?: AiQuestionContext | null) => {
    setSenseiQuestion(question ?? null);
    setSenseiOpen(true);
  }, []);

  const closeSensei = useCallback(() => {
    setSenseiOpen(false);
  }, []);

  const examFocus: ExamFocus = player?.examFocus ?? localExamFocus;

  const initializedRef = useRef(false);
  const prevPinsRef = useRef<string>(JSON.stringify(pinnedCardIds));
  const prevBestsRef = useRef<Record<string, number>>(levelBests);
  const lastDateRef = useRef<string>(getLocalCalendarDate());
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeSessionRef = useRef<QuestSessionDTO | null>(null);
  const dailySessionRef = useRef<QuestSessionDTO | null>(null);
  const playerRef = useRef<PlayerProfileDTO | null>(null);
  const examFocusRef = useRef<ExamFocus>(examFocus);
  const pinnedCardIdsRef = useRef<string[]>(pinnedCardIds);
  const levelBestsRef = useRef<Record<string, number>>(levelBests);
  const pendingAttemptsRef = useRef<Map<string, Map<string, PendingAttemptEntry>>>(new Map());
  const syncChainsRef = useRef<Map<string, Promise<void>>>(new Map());

  activeSessionRef.current = activeSession;
  dailySessionRef.current = dailySession;
  playerRef.current = player;
  examFocusRef.current = examFocus;
  pinnedCardIdsRef.current = pinnedCardIds;
  levelBestsRef.current = levelBests;

  const sumPendingTotals = useCallback(() => {
    let pendingXp = 0;
    let pendingGems = 0;
    for (const map of pendingAttemptsRef.current.values()) {
      for (const entry of map.values()) {
        pendingXp += entry.xpAwarded;
        pendingGems += entry.gemsAwarded;
      }
    }
    return { pendingXp, pendingGems };
  }, []);

  // Pre-warm the question catalog map shortly after startup so the first answer/skip never stalls
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        getFullQuestionCatalog();
      } catch {
        // non-fatal
      }
    }, 150);
    return () => clearTimeout(id);
  }, []);

  const refreshAll = useCallback(async () => {
    const today = getLocalCalendarDate();
    lastDateRef.current = today;
    setLoading(true);
    const snap = getSnapshot();
    try {
      await ensureNeonSession({
        xp: snap.xp,
        gems: snap.gems,
        pinnedCardIds: pinnedCardIdsRef.current,
        levelBests: levelBestsRef.current,
      });

      // Wait briefly for any active per-session optimistic POST chain before flushing
      const activeChains = Array.from(syncChainsRef.current.values());
      if (activeChains.length > 0) {
        await Promise.allSettled(activeChains);
      }

      const remainingAttempts = await flushOfflineAttempts();
      await flushSyncQueue();
      await flushOfflineSyncOps().catch(() => null);
      const remainingOps = await getOfflineSyncOps();
      setPendingQueueCount(remainingAttempts + remainingOps.length);
      if (remainingAttempts === 0) {
        for (const [sId, map] of pendingAttemptsRef.current.entries()) {
          for (const [qKey, entry] of map.entries()) {
            if (entry.queuedOffline) map.delete(qKey);
          }
          if (map.size === 0) pendingAttemptsRef.current.delete(sId);
        }
      }

      const dailyRes = await fetchDailyQuest(today);

      // One-time non-destructive merge of pre-existing local reads/notes/attempts per playerId
      let syncedState: SyncStateDTO;
      const alreadyMerged = await hasMergedPlayer(dailyRes.player.playerId);
      if (!alreadyMerged) {
        const [localConcept, localGa] = await Promise.all([
          loadConceptStudyState(),
          loadGaStudyState(),
        ]);
        syncedState = await pushSyncState({
          merge: {
            concept: {
              readIds: localConcept.readIds,
              bookmarkedIds: localConcept.bookmarkedIds,
              starredRuleKeys: localConcept.starredRuleKeys,
              notes: localConcept.notes,
              scrollPctByLesson: localConcept.scrollPctByLesson,
              masteredQuizIds: localConcept.masteredQuizIds,
              lastLessonId: localConcept.lastLessonId,
            },
            ga: {
              readCapsuleIds: localGa.readCapsuleIds,
              bookmarkedCapsuleIds: localGa.bookmarkedCapsuleIds,
              bookmarkedQuestionIds: localGa.bookmarkedQuestionIds,
              notesByCapsule: localGa.notesByCapsule,
              attemptsByQuestion: localGa.attemptsByQuestion,
              mockHistory: localGa.mockHistory,
              lastStudiedDate: localGa.lastStudiedDate,
              gaStreak: localGa.gaStreak,
              lastPlayedMockSeed: localGa.lastPlayedMockSeed,
            },
            pinnedCardIds: pinnedCardIdsRef.current,
            levelBests: levelBestsRef.current,
          },
        });
        await markMergedPlayer(dailyRes.player.playerId);
      } else {
        syncedState = await fetchSyncState();
      }

      await applyServerSyncSnapshot(syncedState);
      const analyticsRes = await fetchNeonAnalytics(today);

      const { pendingXp, pendingGems } = sumPendingTotals();
      const mergedDaily = mergeSessionWithPending(
        dailyRes.session,
        pendingAttemptsRef.current.get(dailyRes.session.id)
      );
      const nextPlayer: PlayerProfileDTO =
        pendingXp > 0 || pendingGems > 0
          ? {
              ...dailyRes.player,
              totalXp: dailyRes.player.totalXp + pendingXp,
              gems: dailyRes.player.gems + pendingGems,
            }
          : dailyRes.player;

      playerRef.current = nextPlayer;
      setPlayer(nextPlayer);
      setLocalExamFocus(dailyRes.player.examFocus);
      dailySessionRef.current = mergedDaily;
      setDailySession(mergedDaily);
      setActiveSession((prev) => {
        // Keep active rescue/topic drill open if user is mid-drill; otherwise show today's daily quest
        if (prev && prev.mode !== 'daily' && prev.status === 'in_progress') {
          return prev;
        }
        activeSessionRef.current = mergedDaily;
        return mergedDaily;
      });
      setAnalytics(analyticsRes);
      setSyncState('synced');
      setSyncError(null);
      lastForegroundSyncRef.current = Date.now();
    } catch (err: any) {
      const msg = err?.message || 'Unable to connect right now';
      setSyncState('offline');
      setSyncError(msg);
      const q = await getOfflineQueue();
      setPendingQueueCount(q.length);
      const recentOffline = await loadRecentOfflineKeys();
      const offlineSession = buildOfflineFallbackSession(
        pinnedCardIdsRef.current,
        'daily',
        null,
        playerRef.current?.dailyGoal ?? 10,
        examFocusRef.current,
        recentOffline
      );
      setDailySession((prev) => {
        if (!prev) {
          saveRecentOfflineKeys(offlineSession.questions.map((x) => x.questionKey)).catch(() => {});
          dailySessionRef.current = offlineSession;
          return offlineSession;
        }
        return prev;
      });
      setActiveSession((prev) => {
        if (prev) return prev;
        activeSessionRef.current = offlineSession;
        return offlineSession;
      });
    } finally {
      setLoading(false);
    }
  }, [applyServerSyncSnapshot, flushSyncQueue, getSnapshot, sumPendingTotals]);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    refreshAll();
  }, [refreshAll]);

  // Refresh automatically whenever app returns to foreground (throttled to 10s) or day rolls over
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState === 'active') {
        const currentDate = getLocalCalendarDate();
        const stale = Date.now() - lastForegroundSyncRef.current > 10000;
        if (currentDate !== lastDateRef.current || stale) {
          refreshAll();
        }
      }
    });
    return () => sub.remove();
  }, [refreshAll]);

  // Sync Reference Deck card pins & Match Madness personal bests into Neon Postgres
  useEffect(() => {
    if (syncState !== 'synced' || applyingServerMetaRef.current) {
      prevPinsRef.current = JSON.stringify(pinnedCardIds);
      prevBestsRef.current = levelBests;
      return;
    }

    const pinsJson = JSON.stringify(pinnedCardIds);
    const pinsChanged = pinsJson !== prevPinsRef.current;

    let improvedRun: { topicId: string; pairsMatched: number } | undefined;
    for (const [lvlId, score] of Object.entries(levelBests)) {
      const prevScore = prevBestsRef.current[lvlId] ?? 0;
      if (score > prevScore) {
        improvedRun = { topicId: lvlId, pairsMatched: score };
        break;
      }
    }

    if (!pinsChanged && !improvedRun) return;

    prevPinsRef.current = pinsJson;
    prevBestsRef.current = levelBests;

    if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    syncTimerRef.current = setTimeout(() => {
      syncDojoToNeon({
        pinnedCardIds: pinsChanged ? pinnedCardIds : undefined,
        levelBests: improvedRun ? levelBests : undefined,
        matchRun: improvedRun,
      })
        .then(() => fetchNeonAnalytics(getLocalCalendarDate()))
        .then((nextAnalytics) => setAnalytics(nextAnalytics))
        .catch(() => {});
    }, 600);

    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, [levelBests, pinnedCardIds, syncState]);

  const openDailyQuest = useCallback(async () => {
    setActiveTab('daily');
    if (dailySessionRef.current) {
      activeSessionRef.current = dailySessionRef.current;
      setActiveSession(dailySessionRef.current);
    }
    try {
      const res = await fetchDailyQuest(getLocalCalendarDate());
      const merged = mergeSessionWithPending(
        res.session,
        pendingAttemptsRef.current.get(res.session.id)
      );
      const { pendingXp, pendingGems } = sumPendingTotals();
      const nextPlayer: PlayerProfileDTO =
        pendingXp > 0 || pendingGems > 0
          ? {
              ...res.player,
              totalXp: res.player.totalXp + pendingXp,
              gems: res.player.gems + pendingGems,
            }
          : res.player;
      playerRef.current = nextPlayer;
      setPlayer(nextPlayer);
      dailySessionRef.current = merged;
      setDailySession(merged);
      setActiveSession((prev) => {
        // Don't hijack if user switched into a fresh drill while fetch was in flight
        if (prev && prev.mode !== 'daily' && prev.id !== merged.id) return prev;
        activeSessionRef.current = merged;
        return merged;
      });
      setSyncState('synced');
      setSyncError(null);
    } catch {
      // keep currently mounted session
    }
  }, [sumPendingTotals]);

  const startDrill = useCallback(
    async (
      mode: Extract<QuestMode, 'weakness_drill' | 'topic_drill'>,
      targetTopicId: string | null = null,
      count = 5,
      excludeSubtopics?: string[]
    ) => {
      setActiveTab('daily');
      setLoading(true);
      try {
        const res = await createDrillSession({
          date: getLocalCalendarDate(),
          mode,
          targetTopicId,
          excludeSubtopics,
          count,
        });
        activeSessionRef.current = res.session;
        setActiveSession(res.session);
        setSyncState('synced');
        setSyncError(null);
      } catch (err: any) {
        setSyncState('offline');
        setSyncError(err?.message || 'Created offline drill');
        const recentOffline = await loadRecentOfflineKeys();
        const fallback = buildOfflineFallbackSession(
          pinnedCardIdsRef.current,
          mode,
          targetTopicId,
          count,
          examFocusRef.current,
          recentOffline,
          excludeSubtopics
        );
        saveRecentOfflineKeys(fallback.questions.map((x) => x.questionKey)).catch(() => {});
        activeSessionRef.current = fallback;
        setActiveSession(fallback);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const submitAnswer = useCallback(
    (params: {
      questionKey: string;
      chosenOption: string;
      responseTimeMs: number;
      comboBefore: number;
    }): AttemptSubmitResponse => {
      const session = activeSessionRef.current;
      if (!session) throw new Error('No active session');

      const qSpec = session.questions.find((q) => q.questionKey === params.questionKey);
      if (!qSpec) throw new Error('Question missing from session');

      const catalogQ = getCatalogQuestionByKey(qSpec.questionKey);
      const matchedCat =
        catalogQ && catalogQ.correctOption.trim() === qSpec.correctOption.trim()
          ? catalogQ
          : undefined;
      const resolvedExplanation = matchedCat?.explanation ?? qSpec.explanation;

      const existingAttempt = session.attempts[params.questionKey];
      const snap = getSnapshot();
      const basePlayer: PlayerProfileDTO = playerRef.current ?? {
        playerId: 'local',
        syncCode: 'OFFLINE',
        displayName: 'Aspirant',
        dailyGoal: 10,
        examFocus: examFocusRef.current,
        currentStreak: 1,
        bestStreak: 1,
        lastCompletedDate: null,
        totalXp: snap.xp,
        gems: snap.gems,
      };

      if (existingAttempt) {
        return {
          accepted: true,
          duplicate: true,
          isCorrect: existingAttempt.isCorrect,
          correctOption: qSpec.correctOption,
          explanation: resolvedExplanation,
          xpAwarded: existingAttempt.xpAwarded,
          gemsAwarded: 0,
          session,
          player: basePlayer,
        };
      }

      const clientAttemptId = `${session.id}:${params.questionKey}`;
      const isSkipped = params.chosenOption.trim() === '__SKIPPED__';
      const isCorrect = !isSkipped && params.chosenOption.trim() === qSpec.correctOption.trim();
      const speedBonus = isCorrect && params.responseTimeMs <= qSpec.targetMs ? 5 : 0;
      const comboBonus = isCorrect ? Math.min(20, params.comboBefore * 3) : 0;
      const baseXp = isSkipped ? 0 : isCorrect ? 15 + speedBonus + comboBonus : 3;
      const alreadyAnswered = Object.keys(session.attempts).length;
      const completedNow = alreadyAnswered + 1 >= session.totalQuestions;
      const completionBonusXp =
        completedNow && session.status !== 'completed'
          ? session.mode === 'daily'
            ? 35
            : 20
          : 0;
      const optimisticXp = baseXp + completionBonusXp;
      const optimisticGems = Math.max(0, Math.floor(optimisticXp / 10));

      const nextAttempt: SessionAttemptRecord = {
        questionKey: params.questionKey,
        chosenOption: params.chosenOption,
        correctOption: qSpec.correctOption,
        isCorrect,
        responseTimeMs: params.responseTimeMs,
        xpAwarded: baseXp,
        attemptedAt: new Date().toISOString(),
      };

      const nextAttempts: Record<string, SessionAttemptRecord> = {
        ...session.attempts,
        [params.questionKey]: nextAttempt,
      };
      const attemptList = Object.values(nextAttempts);
      const answeredCount = attemptList.length;
      const correctCount = attemptList.reduce((sum, a) => sum + (a.isCorrect ? 1 : 0), 0);
      const avgResponseMs = Math.round(
        attemptList.reduce((sum, a) => sum + a.responseTimeMs, 0) / Math.max(1, answeredCount)
      );
      const bestCombo = Math.max(session.bestCombo, isCorrect ? params.comboBefore + 1 : 0);
      const weaknessSummary =
        completedNow && !session.weaknessSummary
          ? buildOptimisticWeaknessSummary(session, nextAttempts)
          : session.weaknessSummary;

      const updatedSession: QuestSessionDTO = {
        ...session,
        attempts: nextAttempts,
        answeredCount,
        correctCount,
        bestCombo,
        totalXpEarned: session.totalXpEarned + optimisticXp,
        avgResponseMs,
        status: completedNow ? 'completed' : 'in_progress',
        weaknessSummary,
      };

      const optimisticPlayer: PlayerProfileDTO = {
        ...basePlayer,
        totalXp: basePlayer.totalXp + optimisticXp,
        gems: basePlayer.gems + optimisticGems,
      };

      const isOfflineSession = session.id.startsWith('offline-');

      // Apply local state synchronously so Option pick & Skip feel instant (0ms)
      if (!isOfflineSession) {
        let sMap = pendingAttemptsRef.current.get(session.id);
        if (!sMap) {
          sMap = new Map();
          pendingAttemptsRef.current.set(session.id, sMap);
        }
        sMap.set(params.questionKey, {
          attempt: nextAttempt,
          xpAwarded: optimisticXp,
          gemsAwarded: optimisticGems,
          queuedOffline: false,
        });
      }

      activeSessionRef.current = updatedSession;
      setActiveSession(updatedSession);
      if (updatedSession.mode === 'daily') {
        dailySessionRef.current = updatedSession;
        setDailySession(updatedSession);
      }
      playerRef.current = optimisticPlayer;
      setPlayer(optimisticPlayer);
      if (optimisticXp > 0) {
        addXP(optimisticXp);
      }

      if (!isOfflineSession) {
        const sessionId = session.id;
        const questionKey = params.questionKey;
        const prevChain = syncChainsRef.current.get(sessionId) ?? Promise.resolve();

        const nextChain = prevChain
          .then(async () => {
            try {
              const res = await submitQuestAttempt({
                sessionId,
                questionKey,
                chosenOption: params.chosenOption,
                responseTimeMs: params.responseTimeMs,
                comboBefore: params.comboBefore,
                clientAttemptId,
              });

              const sMap = pendingAttemptsRef.current.get(sessionId);
              if (sMap) {
                sMap.delete(questionKey);
                if (sMap.size === 0) pendingAttemptsRef.current.delete(sessionId);
              }

              // Reconcile GameContext XP by exact delta to prevent double-counting
              const xpDelta = res.duplicate
                ? -optimisticXp
                : res.xpAwarded - optimisticXp;
              if (xpDelta !== 0) {
                addXP(xpDelta);
              }

              const mergedSession = mergeSessionWithPending(
                res.session,
                pendingAttemptsRef.current.get(sessionId)
              );

              if (activeSessionRef.current?.id === sessionId) {
                activeSessionRef.current = mergedSession;
                setActiveSession(mergedSession);
              }
              if (mergedSession.mode === 'daily') {
                dailySessionRef.current = mergedSession;
                setDailySession(mergedSession);
              }

              const { pendingXp, pendingGems } = sumPendingTotals();
              const reconciledPlayer: PlayerProfileDTO =
                pendingXp > 0 || pendingGems > 0
                  ? {
                      ...res.player,
                      totalXp: res.player.totalXp + pendingXp,
                      gems: res.player.gems + pendingGems,
                    }
                  : res.player;
              playerRef.current = reconciledPlayer;
              setPlayer(reconciledPlayer);

              setSyncState('synced');
              setSyncError(null);

              const hasMorePending =
                (pendingAttemptsRef.current.get(sessionId)?.size ?? 0) > 0;
              if (
                !hasMorePending &&
                (res.session.status === 'completed' ||
                  res.session.answeredCount % 3 === 0)
              ) {
                fetchNeonAnalytics(getLocalCalendarDate())
                  .then((nextA) => setAnalytics(nextA))
                  .catch(() => {});
              }
            } catch (err: any) {
              const sMap = pendingAttemptsRef.current.get(sessionId);
              const existingPending = sMap?.get(questionKey);
              if (existingPending) {
                existingPending.queuedOffline = true;
              }
              const qCount = await enqueueOfflineAttempt({
                sessionId,
                questionKey,
                chosenOption: params.chosenOption,
                responseTimeMs: params.responseTimeMs,
                comboBefore: params.comboBefore,
                clientAttemptId,
              });
              setPendingQueueCount(qCount);
              setSyncState('offline');
              setSyncError(err?.message || 'Saved offline — will update automatically');
            }
          })
          .finally(() => {
            if (syncChainsRef.current.get(sessionId) === nextChain) {
              syncChainsRef.current.delete(sessionId);
            }
          });

        syncChainsRef.current.set(sessionId, nextChain);
      }

      return {
        accepted: true,
        duplicate: false,
        isCorrect,
        correctOption: qSpec.correctOption,
        explanation: resolvedExplanation,
        xpAwarded: optimisticXp,
        gemsAwarded: optimisticGems,
        session: updatedSession,
        player: optimisticPlayer,
      };
    },
    [addXP, getSnapshot, sumPendingTotals]
  );

  const updateProfile = useCallback(
    async (params: { displayName?: string; dailyGoal?: 5 | 10 | 15; examFocus?: ExamFocus }) => {
      const prevPlayer = playerRef.current;
      const prevFocus = examFocusRef.current;
      if (params.examFocus) setLocalExamFocus(params.examFocus);
      if (prevPlayer) {
        const optimistic: PlayerProfileDTO = {
          ...prevPlayer,
          ...(params.displayName !== undefined ? { displayName: params.displayName } : {}),
          ...(params.dailyGoal !== undefined ? { dailyGoal: params.dailyGoal } : {}),
          ...(params.examFocus !== undefined ? { examFocus: params.examFocus } : {}),
        };
        playerRef.current = optimistic;
        setPlayer(optimistic);
      }
      try {
        const res = await updateNeonProfile(params);
        const { pendingXp, pendingGems } = sumPendingTotals();
        const nextPlayer: PlayerProfileDTO =
          pendingXp > 0 || pendingGems > 0
            ? {
                ...res.player,
                totalXp: res.player.totalXp + pendingXp,
                gems: res.player.gems + pendingGems,
              }
            : res.player;
        playerRef.current = nextPlayer;
        setPlayer(nextPlayer);
        setLocalExamFocus(res.player.examFocus);
        fetchNeonAnalytics(getLocalCalendarDate())
          .then((nextAnalytics) => setAnalytics(nextAnalytics))
          .catch(() => {});
      } catch (err) {
        setLocalExamFocus(prevFocus);
        if (prevPlayer) {
          playerRef.current = prevPlayer;
          setPlayer(prevPlayer);
        }
        throw err;
      }
    },
    [sumPendingTotals]
  );

  const linkDeviceCode = useCallback(
    async (syncCode: string) => {
      await linkWithSyncCode(syncCode);
      await refreshAll();
    },
    [refreshAll]
  );

  const value = useMemo<DailyCoachContextValue>(
    () => ({
      syncState,
      syncError,
      lastSyncedAt,
      pendingQueueCount,
      loading,
      player,
      examFocus,
      dailySession,
      activeSession,
      analytics,
      conceptSync,
      gaSync,
      gaLaunchRequest,
      clearGaLaunchRequest,
      openGaDrill,
      emitSyncOps,
      activeTab,
      setActiveTab,
      refreshAll,
      openDailyQuest,
      startDrill,
      submitAnswer,
      updateProfile,
      linkDeviceCode,
      senseiOpen,
      senseiQuestion,
      openSensei,
      closeSensei,
    }),
    [
      syncState,
      syncError,
      lastSyncedAt,
      pendingQueueCount,
      loading,
      player,
      examFocus,
      dailySession,
      activeSession,
      analytics,
      conceptSync,
      gaSync,
      gaLaunchRequest,
      clearGaLaunchRequest,
      openGaDrill,
      emitSyncOps,
      activeTab,
      refreshAll,
      openDailyQuest,
      startDrill,
      submitAnswer,
      updateProfile,
      linkDeviceCode,
      senseiOpen,
      senseiQuestion,
      openSensei,
      closeSensei,
    ]
  );

  return <DailyCoachContext.Provider value={value}>{children}</DailyCoachContext.Provider>;
}

export function useDailyCoach(): DailyCoachContextValue {
  const ctx = useContext(DailyCoachContext);
  if (!ctx) throw new Error('useDailyCoach must be used inside DailyCoachProvider');
  return ctx;
}
