import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Flame,
  Home,
  Layers,
  Menu,
  Newspaper,
  PenLine,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { EXAM_TRACKS } from '../../shared/examCatalog';
import type { MultiQuestionDISet } from '../../shared/diSetsData';
import type { GaMockRecord, GaPillarId } from '../../shared/gaTypes';
import type {
  AiQuestionContext,
  AnalyticsResponseDTO,
  ConceptSyncDTO,
  ExamFocus,
  GaSyncDTO,
  PlayerProfileDTO,
  QuestSessionDTO,
  SyncOp,
  SyncStateDTO,
} from '../../shared/types';
import {
  createDrillSession,
  enqueueOfflineAttempt,
  enqueueOfflineSyncOps,
  ensureSession,
  fetchAnalytics,
  fetchDailyQuest,
  fetchSyncState,
  flushOfflineAttempts,
  flushOfflineSyncOps,
  hasMergedPlayer,
  linkSyncCode,
  loadConceptSyncLocal,
  loadGaSyncLocal,
  loadMatchBests,
  loadPinnedCards,
  loadReadChapters,
  markMergedPlayer,
  pushSyncState,
  saveConceptSyncLocal,
  saveGaSyncLocal,
  saveMatchBests,
  savePinnedCards,
  saveReadChapters,
  submitAttempt,
  syncDojo,
  updateProfile,
} from './api';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { CommandPalette, WebRoute } from './components/CommandPalette';
import { DISetModal } from './components/DISetModal';
import { AnalyticsView } from './views/AnalyticsView';
import { DecksView } from './views/DecksView';
import { EnglishView } from './views/EnglishView';
import { GaLaunchRequestWeb, GaView } from './views/GaView';
import { LibraryView } from './views/LibraryView';
import { OverviewView } from './views/OverviewView';
import { TestView } from './views/TestView';

const NAV_ITEMS: { id: WebRoute; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'ga', label: 'General Awareness', icon: Newspaper },
  { id: 'english', label: 'English & Paper II', icon: PenLine },
  { id: 'test', label: 'Daily Test', icon: Target },
  { id: 'decks', label: 'Decks & Match', icon: Layers },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

const ROUTE_TITLES: Record<WebRoute, string> = {
  overview: 'Overview',
  ga: 'RBI Grade A General Awareness',
  english: 'English & Paper II (Descriptive)',
  test: 'Daily Test & Drills',
  decks: 'Decks & Match Madness',
  library: 'Concepts Library',
  analytics: 'Analytics & Error Vault',
};

function makeAttemptId(): string {
  return `web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function readInitialRoute(): WebRoute {
  const h = window.location.hash.replace(/^#/, '').toLowerCase();
  if (h === 'ga' || h === 'english' || h === 'test' || h === 'decks' || h === 'library' || h === 'analytics') {
    return h;
  }
  return 'overview';
}

export function App() {
  const [route, setRoute] = useState<WebRoute>(readInitialRoute);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarHovered, setSidebarHovered] = useState(false);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openSidebarHover = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    setSidebarHovered(true);
  }, []);

  const scheduleSidebarHide = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
    }
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setSidebarHovered(false);
      hoverCloseTimerRef.current = null;
    }, 220);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current !== null) {
        window.clearTimeout(hoverCloseTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSidebarHovered(false);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorCtx, setTutorCtx] = useState<AiQuestionContext | null>(null);
  const [activeDISet, setActiveDISet] = useState<MultiQuestionDISet | null>(null);

  const [player, setPlayer] = useState<PlayerProfileDTO | null>(null);
  const [examFocus, setExamFocus] = useState<ExamFocus>('rbi-grade-a');
  const [dailySession, setDailySession] = useState<QuestSessionDTO | null>(null);
  const [activeSession, setActiveSession] = useState<QuestSessionDTO | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsResponseDTO | null>(null);

  const [loadingSession, setLoadingSession] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const [pinnedIds, setPinnedIds] = useState<string[]>(() => loadPinnedCards());
  const [readIds, setReadIds] = useState<string[]>(() => loadReadChapters());
  const [conceptSync, setConceptSync] = useState<ConceptSyncDTO>(() => loadConceptSyncLocal());
  const [matchBests, setMatchBests] = useState<Record<string, number>>(() => loadMatchBests());
  const [gaSync, setGaSync] = useState<GaSyncDTO | null>(() => loadGaSyncLocal());
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [gaLaunchReq, setGaLaunchReq] = useState<GaLaunchRequestWeb | null>(null);
  const gaLaunchSeqRef = useRef(1);
  const lastFocusPullRef = useRef(0);
  const readIdsRef = useRef<string[]>(readIds);
  const conceptSyncRef = useRef<ConceptSyncDTO>(conceptSync);
  const pinnedIdsRef = useRef<string[]>(pinnedIds);
  const matchBestsRef = useRef<Record<string, number>>(matchBests);
  readIdsRef.current = readIds;
  conceptSyncRef.current = conceptSync;
  pinnedIdsRef.current = pinnedIds;
  matchBestsRef.current = matchBests;
  const noteSyncTimersRef = useRef<Record<string, number>>({});
  const scrollSyncTimersRef = useRef<Record<string, number>>({});
  const pendingSyncOpsRef = useRef<SyncOp[]>([]);
  const isFlushingSyncRef = useRef(false);

  const [targetDeckId, setTargetDeckId] = useState<string | null>(null);
  const [targetChapterId, setTargetChapterId] = useState<string | null>(null);

  const applyServerSync = useCallback((state: SyncStateDTO) => {
    saveConceptSyncLocal(state.concept);
    saveGaSyncLocal(state.ga);
    savePinnedCards(state.pinnedCardIds);
    saveMatchBests(state.levelBests);
    readIdsRef.current = state.concept.readIds;
    conceptSyncRef.current = state.concept;
    pinnedIdsRef.current = state.pinnedCardIds;
    matchBestsRef.current = state.levelBests;
    setReadIds(state.concept.readIds);
    setConceptSync(state.concept);
    setGaSync(state.ga);
    setPinnedIds(state.pinnedCardIds);
    setMatchBests(state.levelBests);
    setLastSyncedAt(state.updatedAt || new Date().toISOString());
  }, []);

  const hydrate = useCallback(async () => {
    setLoadingSession(true);
    setSessionError(null);
    try {
      await ensureSession();
      await flushOfflineAttempts().catch(() => {});
      await flushOfflineSyncOps().catch(() => null);
      const dailyRes = await fetchDailyQuest();
      setPlayer(dailyRes.player);
      setExamFocus(dailyRes.player.examFocus);
      setDailySession(dailyRes.session);
      setActiveSession(dailyRes.session);

      let syncState: SyncStateDTO;
      if (!hasMergedPlayer(dailyRes.player.playerId)) {
        const localConcept = loadConceptSyncLocal();
        const localGa = loadGaSyncLocal();
        syncState = await pushSyncState({
          merge: {
            concept: localConcept,
            ga: localGa,
            pinnedCardIds: loadPinnedCards(),
            levelBests: loadMatchBests(),
          },
        });
        markMergedPlayer(dailyRes.player.playerId);
      } else {
        syncState = await fetchSyncState();
      }
      applyServerSync(syncState);

      const analyticsRes = await fetchAnalytics().catch(() => null);
      if (analyticsRes) setAnalytics(analyticsRes);
      lastFocusPullRef.current = Date.now();
    } catch (e: unknown) {
      setSessionError(e instanceof Error ? e.message : 'Unable to connect to QuantFlow backend.');
    } finally {
      setLoadingSession(false);
    }
  }, [applyServerSync]);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const flushSyncQueue = useCallback(async () => {
    if (isFlushingSyncRef.current) return;
    isFlushingSyncRef.current = true;
    try {
      while (pendingSyncOpsRef.current.length > 0) {
        const batch = pendingSyncOpsRef.current.splice(0, pendingSyncOpsRef.current.length);
        try {
          const nextState = await pushSyncState({ ops: batch });
          if (pendingSyncOpsRef.current.length === 0) {
            applyServerSync(nextState);
          }
          fetchAnalytics()
            .then((analyticsRes) => {
              if (analyticsRes) setAnalytics(analyticsRes);
            })
            .catch(() => {});
        } catch {
          enqueueOfflineSyncOps(batch);
          break;
        }
      }
    } finally {
      isFlushingSyncRef.current = false;
    }
  }, [applyServerSync]);

  const pullLatestSync = useCallback(async () => {
    if (isFlushingSyncRef.current || pendingSyncOpsRef.current.length > 0) {
      await flushSyncQueue();
      return;
    }
    try {
      await flushOfflineAttempts().catch(() => {});
      await flushOfflineSyncOps().catch(() => null);
      const [syncState, analyticsRes] = await Promise.all([
        fetchSyncState(),
        fetchAnalytics().catch(() => null),
      ]);
      if (pendingSyncOpsRef.current.length === 0 && !isFlushingSyncRef.current) {
        applyServerSync(syncState);
      }
      if (analyticsRes) {
        setAnalytics(analyticsRes);
        setPlayer(analyticsRes.player);
      }
      lastFocusPullRef.current = Date.now();
    } catch {
      // keep existing state when offline
    }
  }, [applyServerSync, flushSyncQueue]);

  // Automatically pull updates from phone when user switches back to this tab
  useEffect(() => {
    const onFocusOrVis = () => {
      if (document.visibilityState === 'hidden') return;
      if (Date.now() - lastFocusPullRef.current < 8000) return;
      pullLatestSync();
    };
    window.addEventListener('focus', onFocusOrVis);
    document.addEventListener('visibilitychange', onFocusOrVis);
    return () => {
      window.removeEventListener('focus', onFocusOrVis);
      document.removeEventListener('visibilitychange', onFocusOrVis);
    };
  }, [pullLatestSync]);

  const emitSyncOps = useCallback(
    (ops: SyncOp[]) => {
      if (ops.length === 0) return;
      pendingSyncOpsRef.current.push(...ops);
      flushSyncQueue();
    },
    [flushSyncQueue]
  );

  // Global Cmd/Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const refreshAnalytics = useCallback(async () => {
    await pullLatestSync();
  }, [pullLatestSync]);

  const handleOpenDaily = useCallback(async () => {
    setRoute('test');
    setMobileNavOpen(false);
    if (dailySession) {
      setActiveSession(dailySession);
      return;
    }
    setLoadingSession(true);
    try {
      const res = await fetchDailyQuest();
      setDailySession(res.session);
      setActiveSession(res.session);
      setPlayer(res.player);
    } catch (e: unknown) {
      setSessionError(e instanceof Error ? e.message : 'Could not load Daily Test.');
    } finally {
      setLoadingSession(false);
    }
  }, [dailySession]);

  const handleStartDrill = useCallback(
    async (
      mode: 'weakness_drill' | 'topic_drill',
      topicId: string | null,
      count: number,
      excludeSubtopics?: string[]
    ) => {
      setRoute('test');
      setMobileNavOpen(false);
      setLoadingSession(true);
      setSessionError(null);
      try {
        const res = await createDrillSession({ mode, targetTopicId: topicId, excludeSubtopics, count });
        setActiveSession(res.session);
      } catch (e: unknown) {
        setSessionError(e instanceof Error ? e.message : 'Could not create drill.');
      } finally {
        setLoadingSession(false);
      }
    },
    []
  );

  const handleSubmitAnswer = useCallback(
    (
      session: QuestSessionDTO,
      questionKey: string,
      chosenOption: string,
      responseTimeMs: number,
      comboBefore: number
    ) => {
      const q = session.questions.find((item) => item.questionKey === questionKey);
      if (!q || session.attempts[questionKey]) return;
      const isCorrect = chosenOption !== '__SKIP__' && chosenOption === q.correctOption;
      const optimisticRecord = {
        questionKey,
        chosenOption,
        correctOption: q.correctOption,
        isCorrect,
        responseTimeMs,
        xpAwarded: isCorrect ? 10 : 0,
        attemptedAt: new Date().toISOString(),
      };
      const applyUpdate = (s: QuestSessionDTO): QuestSessionDTO => {
        if (s.id !== session.id) return s;
        const attempts = { ...s.attempts, [questionKey]: optimisticRecord };
        const answeredCount = Object.keys(attempts).length;
        return {
          ...s,
          attempts,
          answeredCount,
          correctCount: Object.values(attempts).filter((a) => a.isCorrect).length,
          status: answeredCount >= s.totalQuestions ? 'completed' : 'in_progress',
        };
      };

      setActiveSession((prev) => (prev ? applyUpdate(prev) : prev));
      setDailySession((prev) => (prev ? applyUpdate(prev) : prev));

      const payload = {
        sessionId: session.id,
        questionKey,
        chosenOption,
        responseTimeMs,
        comboBefore,
        clientAttemptId: makeAttemptId(),
      };

      submitAttempt(payload)
        .then((res) => {
          setPlayer(res.player);
          setActiveSession((prev) => (prev && prev.id === res.session.id ? res.session : prev));
          setDailySession((prev) => (prev && prev.id === res.session.id ? res.session : prev));
          refreshAnalytics();
        })
        .catch(() => {
          enqueueOfflineAttempt(payload);
        });
    },
    [refreshAnalytics]
  );

  const handleUpdateProfile = useCallback(
    async (patch: { displayName?: string; dailyGoal?: 5 | 10 | 15; examFocus?: ExamFocus }) => {
      if (patch.examFocus) setExamFocus(patch.examFocus);
      const res = await updateProfile(patch);
      setPlayer(res.player);
      setExamFocus(res.player.examFocus);
      refreshAnalytics();
    },
    [refreshAnalytics]
  );

  const handleLinkSyncCode = useCallback(async (code: string) => {
    const linked = await linkSyncCode(code);
    setPlayer(linked.player);
    setExamFocus(linked.player.examFocus);
    await hydrate();
  }, [hydrate]);

  const handleTogglePin = useCallback(
    (cardId: string) => {
      const prev = pinnedIdsRef.current;
      const exists = prev.includes(cardId);
      const nextVal = !exists;
      const next = exists ? prev.filter((id) => id !== cardId) : [...prev, cardId];
      pinnedIdsRef.current = next;
      savePinnedCards(next);
      setPinnedIds(next);
      emitSyncOps([{ scope: 'pinned_card', id: cardId, value: nextVal }]);
    },
    [emitSyncOps]
  );

  const updateConceptLocal = useCallback(
    (updater: (prev: ConceptSyncDTO) => ConceptSyncDTO): ConceptSyncDTO => {
      const next = updater(conceptSyncRef.current);
      conceptSyncRef.current = next;
      readIdsRef.current = next.readIds;
      saveConceptSyncLocal(next);
      setConceptSync(next);
      setReadIds(next.readIds);
      return next;
    },
    []
  );

  const handleToggleRead = useCallback(
    (chapterId: string) => {
      const exists = conceptSyncRef.current.readIds.includes(chapterId);
      const nextVal = !exists;
      updateConceptLocal((prev) => ({
        ...prev,
        readIds: exists
          ? prev.readIds.filter((id) => id !== chapterId)
          : [...prev.readIds, chapterId],
        updatedAt: new Date().toISOString(),
      }));
      emitSyncOps([{ scope: 'concept_read', id: chapterId, value: nextVal }]);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleToggleBookmarkChapter = useCallback(
    (chapterId: string) => {
      const exists = conceptSyncRef.current.bookmarkedIds.includes(chapterId);
      const nextVal = !exists;
      updateConceptLocal((prev) => ({
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== chapterId)
          : [...prev.bookmarkedIds, chapterId],
        updatedAt: new Date().toISOString(),
      }));
      emitSyncOps([{ scope: 'concept_bookmark', id: chapterId, value: nextVal }]);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleToggleStarRule = useCallback(
    (ruleKey: string) => {
      const exists = conceptSyncRef.current.starredRuleKeys.includes(ruleKey);
      const nextVal = !exists;
      updateConceptLocal((prev) => ({
        ...prev,
        starredRuleKeys: exists
          ? prev.starredRuleKeys.filter((k) => k !== ruleKey)
          : [...prev.starredRuleKeys, ruleKey],
        updatedAt: new Date().toISOString(),
      }));
      emitSyncOps([{ scope: 'concept_star_rule', id: ruleKey, value: nextVal }]);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleChangeConceptNote = useCallback(
    (chapterId: string, text: string) => {
      updateConceptLocal((prev) => {
        const notes = { ...prev.notes };
        if (text.trim()) notes[chapterId] = text;
        else delete notes[chapterId];
        return { ...prev, notes, updatedAt: new Date().toISOString() };
      });
      if (noteSyncTimersRef.current[chapterId]) {
        window.clearTimeout(noteSyncTimersRef.current[chapterId]);
      }
      noteSyncTimersRef.current[chapterId] = window.setTimeout(() => {
        delete noteSyncTimersRef.current[chapterId];
        emitSyncOps([{ scope: 'concept_note', id: chapterId, text }]);
      }, 650);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleConceptScroll = useCallback(
    (chapterId: string, pct: number) => {
      const cur = conceptSyncRef.current.scrollPctByLesson[chapterId] ?? 0;
      if (pct <= cur) return;
      updateConceptLocal((prev) => ({
        ...prev,
        scrollPctByLesson: {
          ...prev.scrollPctByLesson,
          [chapterId]: Math.max(prev.scrollPctByLesson[chapterId] ?? 0, pct),
        },
      }));
      if (scrollSyncTimersRef.current[chapterId]) {
        window.clearTimeout(scrollSyncTimersRef.current[chapterId]);
      }
      scrollSyncTimersRef.current[chapterId] = window.setTimeout(() => {
        delete scrollSyncTimersRef.current[chapterId];
        emitSyncOps([{ scope: 'concept_scroll', id: chapterId, pct }]);
      }, 1500);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleConceptQuizMastered = useCallback(
    (chapterId: string) => {
      const prev = conceptSyncRef.current;
      if (prev.masteredQuizIds.includes(chapterId)) return;
      updateConceptLocal((cur) => ({
        ...cur,
        masteredQuizIds: cur.masteredQuizIds.includes(chapterId)
          ? cur.masteredQuizIds
          : [...cur.masteredQuizIds, chapterId],
        readIds: cur.readIds.includes(chapterId) ? cur.readIds : [...cur.readIds, chapterId],
        updatedAt: new Date().toISOString(),
      }));
      emitSyncOps([
        { scope: 'concept_quiz_mastered', id: chapterId, value: true },
        { scope: 'concept_read', id: chapterId, value: true },
      ]);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleConceptLastLesson = useCallback(
    (chapterId: string) => {
      updateConceptLocal((prev) => ({
        ...prev,
        lastLessonId: chapterId,
        updatedAt: new Date().toISOString(),
      }));
      emitSyncOps([{ scope: 'concept_last_lesson', id: chapterId }]);
    },
    [emitSyncOps, updateConceptLocal]
  );

  const handleRecordMatchBest = useCallback(
    (deckId: string, pairs: number) => {
      const prev = matchBestsRef.current;
      const current = prev[deckId] ?? 0;
      const best = Math.max(current, pairs);
      const next = { ...prev, [deckId]: best };
      matchBestsRef.current = next;
      saveMatchBests(next);
      setMatchBests(next);
      syncDojo({ levelBests: next, matchRun: { topicId: deckId, pairsMatched: pairs } }).catch(
        () => {}
      );
      emitSyncOps([{ scope: 'match_best', topicId: deckId, best: pairs }]);
    },
    [emitSyncOps]
  );

  const handleStartGaDrill = useCallback(
    (mode: GaMockRecord['mode'], pillarId?: GaPillarId) => {
      setGaLaunchReq({ id: gaLaunchSeqRef.current++, mode, pillarId });
      setRoute('ga');
      setMobileNavOpen(false);
    },
    []
  );

  const dailyRemaining = dailySession
    ? Math.max(0, dailySession.totalQuestions - dailySession.answeredCount)
    : 0;
  const dailyDone = dailySession?.status === 'completed';

  const navigate = (next: WebRoute) => {
    setRoute(next);
    setMobileNavOpen(false);
    setSidebarHovered(false);
    if (window.location.hash !== `#${next}`) {
      window.history.replaceState(null, '', next === 'overview' ? window.location.pathname : `#${next}`);
    }
    if (next === 'test' && !activeSession && dailySession) {
      setActiveSession(dailySession);
    }
  };

  return (
    <div className="app-shell">
      {/* Desktop left-edge hover trigger strip (reveals auto-hidden sidebar) */}
      <div
        className="sidebar-hover-zone"
        onMouseEnter={openSidebarHover}
        onMouseLeave={scheduleSidebarHide}
        aria-hidden="true"
      >
        <span className="sidebar-edge-pill" />
      </div>

      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen ? (
        <div className="sidebar-backdrop" onClick={() => setMobileNavOpen(false)} />
      ) : null}

      {/* Auto-Hiding Left Sidebar Overlay (hover left edge or click menu button) */}
      <aside
        className={`sidebar ${mobileNavOpen ? 'is-open' : ''} ${sidebarHovered ? 'is-peek' : ''}`}
        onMouseEnter={openSidebarHover}
        onMouseLeave={scheduleSidebarHide}
      >
        <div className="sidebar-top">
          <a href="/" className="sb-brand" title="Back to QuantFlow website">
            <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="16" fill="#2547FF" />
              <path d="M18 46L32 16L46 46H36L32 36L28 46H18Z" fill="#FFFFFF" />
              <circle cx="44" cy="20" r="7" fill="#C8F135" />
            </svg>
            <div>
              <strong>QuantFlow</strong>
              <span>Studio</span>
            </div>
          </a>
          <button
            type="button"
            className="sb-close-mobile"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sb-exam-switch">
          {EXAM_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={examFocus === t.id ? 'is-active' : ''}
              onClick={() => handleUpdateProfile({ examFocus: t.id }).catch(() => {})}
            >
              {t.shortLabel.replace('Gr-A', 'A').replace('Pre', 'P').replace('Mains', 'M')}
            </button>
          ))}
        </div>

        <nav className="sb-nav" aria-label="Workspace navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sb-link ${active ? 'is-active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.id === 'test' && dailyDone ? (
                  <span className="sb-badge is-done">✓</span>
                ) : item.id === 'test' && dailyRemaining > 0 ? (
                  <span className="sb-badge tabular">{dailyRemaining}</span>
                ) : null}
                {item.id === 'library' ? (
                  <span className="sb-meta tabular">{readIds.length}/36</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="sb-footer">
          <button
            type="button"
            className="sb-ai-btn"
            onClick={() => {
              setTutorCtx(null);
              setTutorOpen(true);
              setMobileNavOpen(false);
            }}
          >
            <Sparkles size={16} />
            <span>Ask AI Tutor</span>
          </button>

          <a href="/" className="sb-home-link">
            <ArrowLeft size={14} /> Back to Website
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-toggle-web"
              onClick={() => {
                if (window.innerWidth > 860) setSidebarHovered((v) => !v);
                else setMobileNavOpen(true);
              }}
              aria-label="Toggle navigation"
              title="Menu (or hover left edge)"
            >
              <Menu size={20} />
            </button>
            <span className="topbar-title">{ROUTE_TITLES[route]}</span>
          </div>

          <button
            type="button"
            className="topbar-search"
            onClick={() => setPaletteOpen(true)}
          >
            <Search size={15} />
            <span>Jump to chapter or deck…</span>
            <kbd>⌘K</kbd>
          </button>

          <div className="topbar-right">
            <span className="tb-chip tb-streak tabular">
              <Flame size={14} fill="currentColor" /> {player?.currentStreak ?? 0}d
            </span>
            <span className="tb-chip tb-xp tabular">{player?.totalXp ?? 0} XP</span>
          </div>
        </header>

        <main className="workspace-scroll">
          {route === 'overview' ? (
            <OverviewView
              examFocus={examFocus}
              player={player}
              dailySession={dailySession}
              analytics={analytics}
              readChaptersCount={readIds.length}
              pinnedCount={pinnedIds.length}
              onSelectExam={(focus) => handleUpdateProfile({ examFocus: focus }).catch(() => {})}
              onOpenDaily={handleOpenDaily}
              onOpenGa={() => navigate('ga')}
              onOpenEnglish={() => navigate('english')}
              onStartDrill={handleStartDrill}
              onOpenDeck={(deckId) => {
                setTargetDeckId(deckId);
                setRoute('decks');
              }}
              onOpenLibrary={() => setRoute('library')}
              onOpenAnalytics={() => setRoute('analytics')}
              onOpenDISet={(set) => setActiveDISet(set)}
              onOpenTutor={() => {
                setTutorCtx(null);
                setTutorOpen(true);
              }}
            />
          ) : null}

          {route === 'ga' ? (
            <GaView
              syncedStudy={gaSync}
              onEmitSyncOps={emitSyncOps}
              launchRequest={gaLaunchReq}
              onClearLaunchRequest={() => setGaLaunchReq(null)}
              onAskTutor={(ctx) => {
                setTutorCtx(ctx);
                setTutorOpen(true);
              }}
            />
          ) : null}

          {route === 'english' ? <EnglishView /> : null}

          {route === 'test' ? (
            <TestView
              examFocus={examFocus}
              session={activeSession}
              loading={loadingSession}
              error={sessionError}
              onRefreshDaily={handleOpenDaily}
              onStartDrill={handleStartDrill}
              onSubmitAnswer={handleSubmitAnswer}
              onAskTutor={(ctx) => {
                setTutorCtx(ctx);
                setTutorOpen(true);
              }}
            />
          ) : null}

          {route === 'decks' ? (
            <DecksView
              initialDeckId={targetDeckId}
              pinnedCardIds={pinnedIds}
              matchBests={matchBests}
              onTogglePin={handleTogglePin}
              onRecordMatchBest={handleRecordMatchBest}
            />
          ) : null}

          {route === 'library' ? (
            <LibraryView
              initialChapterId={targetChapterId}
              readChapterIds={readIds}
              conceptSync={conceptSync}
              analytics={analytics}
              onToggleRead={handleToggleRead}
              onToggleBookmark={handleToggleBookmarkChapter}
              onToggleStarRule={handleToggleStarRule}
              onChangeNote={handleChangeConceptNote}
              onScrollProgress={handleConceptScroll}
              onQuizMastered={handleConceptQuizMastered}
              onOpenChapterTrack={handleConceptLastLesson}
              onPracticeTopic={(topicId) => handleStartDrill('topic_drill', topicId, 5)}
              onAskTutor={(ctx) => {
                setTutorCtx(ctx);
                setTutorOpen(true);
              }}
            />
          ) : null}

          {route === 'analytics' ? (
            <AnalyticsView
              analytics={analytics}
              player={player}
              examFocus={examFocus}
              lastSyncedAt={lastSyncedAt}
              onRefresh={refreshAnalytics}
              onPracticeTopic={(topicId) => handleStartDrill('topic_drill', topicId, 5)}
              onStartWeaknessDrill={() => handleStartDrill('weakness_drill', null, 5)}
              onStartGaDrill={handleStartGaDrill}
              onUpdateProfile={handleUpdateProfile}
              onLinkSyncCode={handleLinkSyncCode}
            />
          ) : null}
        </main>
      </div>

      {activeDISet ? (
        <DISetModal diSet={activeDISet} onClose={() => setActiveDISet(null)} />
      ) : null}

      <AiTutorDrawer
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        questionContext={tutorCtx}
        onClearContext={() => setTutorCtx(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
        onOpenChapter={(id) => {
          setTargetChapterId(id);
          setRoute('library');
        }}
        onOpenDeck={(id) => {
          setTargetDeckId(id);
          setRoute('decks');
        }}
      />
    </div>
  );
}
