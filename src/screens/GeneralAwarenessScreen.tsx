import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flame,
  Landmark,
  Layers,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
} from 'lucide-react-native';
import {
  ALL_GA_CAPSULES,
  ALL_GA_QUESTIONS,
  GA_PIB_TOTAL_VERIFIED_ITEMS,
  GA_PIB_TOTAL_WATCH_ITEMS,
} from '../../shared/gaData';
import { expandGaAbbreviations } from '../../shared/gaAbbreviations';
import {
  buildGaQuizSession,
  computeGaReadiness,
  computeNextSrsEntry,
  GA_PILLARS,
  GA_PILLAR_MAP,
  GaSessionConfig,
  getDaysToExam,
  getLocalIsoDate,
  LIVE_MPC_SNAPSHOT,
  scoreGaSession,
} from '../../shared/gaEngine';
import {
  GaCapsule,
  GaMockRecord,
  GaMonthBucket,
  GaPillarId,
  GaStudyState,
} from '../../shared/gaTypes';
import GaCapsuleReaderModal from '../components/ga/GaCapsuleReaderModal';
import GaPibView from '../components/ga/GaPibView';
import GaQuizModal from '../components/ga/GaQuizModal';
import GaRapidSheetsView from '../components/ga/GaRapidSheetsView';
import { useDailyCoach } from '../context/DailyCoachContext';
import type { SyncOp } from '../../shared/types';
import { Colors, Radii } from '../theme/colors';
import {
  DEFAULT_GA_STUDY_STATE,
  loadGaStudyState,
  saveGaStudyState,
  touchGaStreak,
} from '../utils/gaStorage';

type GaMode = 'command' | 'capsules' | 'sheets' | 'pib' | 'revision';

const MONTH_ORDER: GaMonthBucket[] = [
  'Jan 2027 (Pending)',
  'Dec 2026',
  'Nov 2026',
  'Oct 2026',
  'Sep 2026',
  'Aug 2026',
  'Jul 2026',
  'Budget & Survey',
  'Static Core',
];

export default function GeneralAwarenessScreen() {
  const insets = useSafeAreaInsets();
  const { openSensei, gaSync, emitSyncOps, gaLaunchRequest, clearGaLaunchRequest } = useDailyCoach();

  const [mode, setMode] = useState<GaMode>('command');
  const [study, setStudy] = useState<GaStudyState>(DEFAULT_GA_STUDY_STATE);
  const studyRef = React.useRef<GaStudyState>(DEFAULT_GA_STUDY_STATE);
  studyRef.current = study;
  const gaSyncRef = React.useRef(gaSync);
  gaSyncRef.current = gaSync;
  const [mpcExpanded, setMpcExpanded] = useState(false);
  const noteTimersRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Capsule filters
  const [pillarFilter, setPillarFilter] = useState<GaPillarId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [activeCapsule, setActiveCapsule] = useState<GaCapsule | null>(null);
  const [capsuleReturnMode, setCapsuleReturnMode] = useState<'capsules' | 'revision'>('capsules');

  // Revision filters
  const [revMonth, setRevMonth] = useState<GaMonthBucket | 'All'>('All');

  // Quiz runner
  const [activeQuiz, setActiveQuiz] = useState<GaSessionConfig | null>(null);

  useEffect(() => {
    let alive = true;
    loadGaStudyState().then((loaded) => {
      if (alive && !gaSyncRef.current) {
        studyRef.current = loaded;
        setStudy(loaded);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  // Keep UI instantly updated whenever cloud sync pulls fresh GA state from another device,
  // preserving any in-progress local note whose debounced sync timer has not flushed yet.
  useEffect(() => {
    if (!gaSync) return;
    const pendingIds = Object.keys(noteTimersRef.current);
    const mergedNotes = { ...gaSync.notesByCapsule };
    for (const id of pendingIds) {
      if (id in studyRef.current.notesByCapsule) {
        mergedNotes[id] = studyRef.current.notesByCapsule[id];
      }
    }
    const next: GaStudyState = {
      readCapsuleIds: gaSync.readCapsuleIds,
      bookmarkedCapsuleIds: gaSync.bookmarkedCapsuleIds,
      bookmarkedQuestionIds: gaSync.bookmarkedQuestionIds,
      notesByCapsule: mergedNotes,
      attemptsByQuestion: gaSync.attemptsByQuestion,
      mockHistory: gaSync.mockHistory,
      lastStudiedDate: gaSync.lastStudiedDate,
      gaStreak: gaSync.gaStreak,
      lastPlayedMockSeed: gaSync.lastPlayedMockSeed,
    };
    studyRef.current = next;
    setStudy(next);
  }, [gaSync]);

  const emitSyncOpsRef = React.useRef(emitSyncOps);
  emitSyncOpsRef.current = emitSyncOps;
  useEffect(() => {
    return () => {
      const pendingOps: SyncOp[] = [];
      for (const [id, t] of Object.entries(noteTimersRef.current)) {
        clearTimeout(t);
        delete noteTimersRef.current[id];
        pendingOps.push({
          scope: 'ga_note',
          id,
          text: studyRef.current.notesByCapsule[id] ?? '',
        });
      }
      if (pendingOps.length > 0) emitSyncOpsRef.current(pendingOps);
    };
  }, []);

  const commitStudy = useCallback((next: GaStudyState, immediate = false) => {
    studyRef.current = next;
    saveGaStudyState(next, immediate);
    setStudy(next);
  }, []);

  const updateStudy = useCallback(
    (updater: (prev: GaStudyState) => GaStudyState, immediate = false) => {
      const next = updater(studyRef.current);
      commitStudy(next, immediate);
    },
    [commitStudy]
  );

  const readSet = useMemo(() => new Set(study.readCapsuleIds), [study.readCapsuleIds]);
  const bookmarkCapsuleSet = useMemo(
    () => new Set(study.bookmarkedCapsuleIds),
    [study.bookmarkedCapsuleIds]
  );
  const bookmarkQuestionSet = useMemo(
    () => new Set(study.bookmarkedQuestionIds),
    [study.bookmarkedQuestionIds]
  );

  const daysToExam = getDaysToExam();

  const readiness = useMemo(
    () =>
      computeGaReadiness({
        allCapsuleIds: ALL_GA_CAPSULES.map((c) => c.id),
        allQuestions: ALL_GA_QUESTIONS,
        study,
      }),
    [study]
  );

  const filteredCapsules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_GA_CAPSULES.filter((c) => {
      if (pillarFilter !== 'all' && c.pillar !== pillarFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.keyFacts.some((f) => f.toLowerCase().includes(q)) ||
        c.memoryHook.toLowerCase().includes(q)
      );
    });
  }, [pillarFilter, search]);

  const launchQuiz = useCallback(
    (
      quizMode: GaMockRecord['mode'],
      pillarId?: GaPillarId,
      untimed?: boolean,
      opts?: { monthBuckets?: string[]; count?: number }
    ) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      const seed = Date.now() + study.lastPlayedMockSeed * 13;
      const cfg = buildGaQuizSession({
        allQuestions: ALL_GA_QUESTIONS,
        mode: quizMode,
        study,
        pillarId,
        monthBuckets: opts?.monthBuckets,
        count: opts?.count,
        seed,
        untimed,
      });
      const nextSeed = study.lastPlayedMockSeed + 1;
      updateStudy((prev) => ({
        ...prev,
        lastPlayedMockSeed: nextSeed,
      }));
      emitSyncOps([{ scope: 'ga_seed', seed: nextSeed }]);
      setActiveQuiz(cfg);
    },
    [study, updateStudy, emitSyncOps]
  );

  // Launch drill requested from Progress -> GA Analytics tab
  useEffect(() => {
    if (!gaLaunchRequest) return;
    launchQuiz(gaLaunchRequest.mode, gaLaunchRequest.pillarId);
    clearGaLaunchRequest();
  }, [gaLaunchRequest, launchQuiz, clearGaLaunchRequest]);

  const handleToggleRead = useCallback(
    (id: string) => {
      const prev = studyRef.current;
      const exists = prev.readCapsuleIds.includes(id);
      const nextVal = !exists;
      const nextRead = exists
        ? prev.readCapsuleIds.filter((x) => x !== id)
        : [...prev.readCapsuleIds, id];
      const streakUpdate = exists ? null : touchGaStreak(prev);
      const ops: SyncOp[] = [{ scope: 'ga_read', id, value: nextVal }];
      if (streakUpdate && streakUpdate.lastStudiedDate && streakUpdate.gaStreak) {
        ops.push({
          scope: 'ga_streak',
          lastStudiedDate: streakUpdate.lastStudiedDate,
          gaStreak: streakUpdate.gaStreak,
        });
      }
      commitStudy({ ...prev, ...(streakUpdate ?? {}), readCapsuleIds: nextRead }, true);
      emitSyncOps(ops);
    },
    [commitStudy, emitSyncOps]
  );

  const handleToggleBookmarkCapsule = useCallback(
    (id: string) => {
      const prev = studyRef.current;
      const exists = prev.bookmarkedCapsuleIds.includes(id);
      const nextVal = !exists;
      commitStudy(
        {
          ...prev,
          bookmarkedCapsuleIds: exists
            ? prev.bookmarkedCapsuleIds.filter((x) => x !== id)
            : [...prev.bookmarkedCapsuleIds, id],
        },
        true
      );
      emitSyncOps([{ scope: 'ga_bookmark_capsule', id, value: nextVal }]);
    },
    [commitStudy, emitSyncOps]
  );

  const handleToggleBookmarkQuestion = useCallback(
    (id: string) => {
      const prev = studyRef.current;
      const exists = prev.bookmarkedQuestionIds.includes(id);
      const nextVal = !exists;
      commitStudy(
        {
          ...prev,
          bookmarkedQuestionIds: exists
            ? prev.bookmarkedQuestionIds.filter((x) => x !== id)
            : [...prev.bookmarkedQuestionIds, id],
        },
        true
      );
      emitSyncOps([{ scope: 'ga_bookmark_question', id, value: nextVal }]);
    },
    [commitStudy, emitSyncOps]
  );

  const handleChangeNote = useCallback(
    (id: string, text: string) => {
      updateStudy((prev) => ({
        ...prev,
        notesByCapsule: { ...prev.notesByCapsule, [id]: text },
      }));
      if (noteTimersRef.current[id]) clearTimeout(noteTimersRef.current[id]);
      noteTimersRef.current[id] = setTimeout(() => {
        delete noteTimersRef.current[id];
        emitSyncOps([{ scope: 'ga_note', id, text }]);
      }, 650);
    },
    [updateStudy, emitSyncOps]
  );

  const handleCompleteQuiz = useCallback(
    (params: {
      session: GaSessionConfig;
      answersById: Record<string, number | null>;
      elapsedById: Record<string, number>;
      totalTimeSec: number;
    }) => {
      const { session, answersById, elapsedById, totalTimeSec } = params;
      const summary = scoreGaSession(session.questions, answersById);
      const today = getLocalIsoDate();
      const prev = studyRef.current;
      const nextAttempts = { ...prev.attemptsByQuestion };
      const attemptOps: SyncOp[] = [];
      for (const q of session.questions) {
        const chosen = answersById[q.id];
        if (chosen === undefined || chosen === null) continue;
        const isCorrect = chosen === q.correctIndex;
        const entry = computeNextSrsEntry({
          prev: nextAttempts[q.id],
          questionId: q.id,
          chosenIndex: chosen,
          isCorrect,
          responseTimeMs: elapsedById[q.id] ?? 0,
          todayIso: today,
        });
        nextAttempts[q.id] = entry;
        attemptOps.push({ scope: 'ga_attempt', attempt: entry });
      }

      const newRecord = {
        id: session.id,
        title: session.title,
        mode: session.mode,
        pillarId: session.pillarId,
        date: today,
        total: summary.total,
        correct: summary.correct,
        wrong: summary.wrong,
        skipped: summary.skipped,
        netMarks: summary.netMarks,
        accuracyPct: summary.accuracyPct,
        timeTakenSec: totalTimeSec,
      };

      const streakUpdate = touchGaStreak(prev, today);
      const ops: SyncOp[] = [
        ...attemptOps,
        { scope: 'ga_mock', record: newRecord },
        {
          scope: 'ga_streak',
          lastStudiedDate: streakUpdate.lastStudiedDate ?? today,
          gaStreak: streakUpdate.gaStreak,
        },
      ];

      commitStudy(
        {
          ...prev,
          ...streakUpdate,
          attemptsByQuestion: nextAttempts,
          mockHistory: [newRecord, ...prev.mockHistory].slice(0, 40),
        },
        true
      );
      if (ops.length > 0) emitSyncOps(ops);
    },
    [commitStudy, emitSyncOps]
  );

  const wrongQuestions = useMemo(
    () =>
      ALL_GA_QUESTIONS.filter((q) => {
        const a = study.attemptsByQuestion[q.id];
        return a && a.chosenIndex !== null && !a.isCorrect;
      }).sort((a, b) =>
        (study.attemptsByQuestion[b.id]?.answeredAt ?? '').localeCompare(
          study.attemptsByQuestion[a.id]?.answeredAt ?? ''
        )
      ),
    [study.attemptsByQuestion]
  );

  const savedQuestions = useMemo(
    () => ALL_GA_QUESTIONS.filter((q) => bookmarkQuestionSet.has(q.id)),
    [bookmarkQuestionSet]
  );

  const timelineCapsules = useMemo(() => {
    const items =
      revMonth === 'All'
        ? ALL_GA_CAPSULES
        : ALL_GA_CAPSULES.filter((c) => c.monthBucket === revMonth);
    return [...items].sort(
      (a, b) => MONTH_ORDER.indexOf(a.monthBucket) - MONTH_ORDER.indexOf(b.monthBucket)
    );
  }, [revMonth]);

  const activeNavList = capsuleReturnMode === 'revision' ? timelineCapsules : filteredCapsules;
  const effectiveCapIdx = activeCapsule
    ? activeNavList.findIndex((c) => c.id === activeCapsule.id)
    : -1;
  const effPrevCapsule = effectiveCapIdx > 0 ? activeNavList[effectiveCapIdx - 1] : null;
  const effNextCapsule =
    effectiveCapIdx >= 0 && effectiveCapIdx < activeNavList.length - 1
      ? activeNavList[effectiveCapIdx + 1]
      : null;

  return (
    <View style={styles.root}>
      {/* Sovereign Reserve Header */}
      <View style={[styles.hero, { paddingTop: Math.max(insets.top + 12, 20) }]}>
        <View style={styles.heroTopRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.examTagRow}>
              <Landmark size={13} color={Colors.reserveGoldBright} strokeWidth={2.5} />
              <Text style={styles.examTag}>RBI GRADE A · PAPER I GA</Text>
            </View>
            <Text style={styles.heroTitle}>General Awareness Desk</Text>
            <Text style={styles.heroSub}>
              50 Qs · 30m · −⅓ neg · 1 Jul 2026 – 18 Jan 2027
            </Text>
          </View>

          <View style={styles.countdownBox}>
            <Text style={styles.countdownNum}>{daysToExam}d</Text>
            <Text style={styles.countdownLbl}>to 18 Jan</Text>
          </View>
        </View>

        <View style={styles.kpiStrip}>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>{readiness.readinessPct}%</Text>
            <Text style={styles.kpiLbl}>Readiness</Text>
          </View>
          <View style={styles.kpiDiv} />
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>
              {readiness.capsulesRead}/{readiness.capsulesTotal}
            </Text>
            <Text style={styles.kpiLbl}>Capsules</Text>
          </View>
          <View style={styles.kpiDiv} />
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>{readiness.accuracyPct}%</Text>
            <Text style={styles.kpiLbl}>Accuracy</Text>
          </View>
          <View style={styles.kpiDiv} />
          <View style={styles.kpiCell}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
              <Flame size={13} color={Colors.reserveGoldBright} fill={Colors.reserveGoldBright} />
              <Text style={styles.kpiVal}>{study.gaStreak}d</Text>
            </View>
            <Text style={styles.kpiLbl}>GA Streak</Text>
          </View>
        </View>
      </View>

      {/* 5-Mode Segmented Nav */}
      <View style={styles.segWrap}>
        <View style={styles.segBar}>
          {(
            [
              { id: 'command', label: 'Command' },
              { id: 'capsules', label: 'Capsules' },
              { id: 'sheets', label: 'Sheets' },
              { id: 'pib', label: 'PIB' },
              { id: 'revision', label: 'Revise' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => {
                  Haptics.selectionAsync().catch(() => {});
                  setMode(tab.id);
                }}
                style={[styles.segBtn, active && styles.segBtnActive]}
              >
                <Text style={[styles.segTxt, active && styles.segTxtActive]}>{tab.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ padding: 15, paddingBottom: 92 + insets.bottom, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {mode === 'command' ? (
          <>
            {/* Live Dec 4, 2026 RBI MPC Policy Ticker */}
            <Pressable
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setMpcExpanded((v) => !v);
              }}
              style={styles.mpcCard}
            >
              <View style={styles.mpcHead}>
                <View style={styles.liveDot} />
                <Text style={styles.mpcTitle}>
                  LIVE {LIVE_MPC_SNAPSHOT.meeting} · {LIVE_MPC_SNAPSHOT.date}
                </Text>
                {mpcExpanded ? (
                  <ChevronUp size={16} color={Colors.navyDeep} />
                ) : (
                  <ChevronDown size={16} color={Colors.navyDeep} />
                )}
              </View>

              <View style={styles.mpcTickerRow}>
                {LIVE_MPC_SNAPSHOT.metrics.slice(0, mpcExpanded ? 6 : 3).map((m) => (
                  <View key={m.label} style={styles.mpcChip}>
                    <Text style={styles.mpcChipLbl}>{expandGaAbbreviations(m.label)}</Text>
                    <Text style={styles.mpcChipVal}>{m.value}</Text>
                    <Text style={styles.mpcChipDelta}>{m.delta}</Text>
                  </View>
                ))}
              </View>

              {mpcExpanded ? (
                <View style={styles.mpcFoot}>
                  <Text style={styles.mpcFootTxt}>
                    Stance: {LIVE_MPC_SNAPSHOT.stance} · Gov: {LIVE_MPC_SNAPSHOT.governor}
                  </Text>
                  <Text style={styles.mpcFootSrc}>
                    Source: {LIVE_MPC_SNAPSHOT.sourceUrl} · Next MPC: {LIVE_MPC_SNAPSHOT.nextMeeting}
                  </Text>
                </View>
              ) : null}
            </Pressable>

            {/* Primary Mock CTA */}
            <Pressable
              onPress={() => launchQuiz('full-mock')}
              style={({ pressed }) => [styles.mockHero, pressed && { opacity: 0.94 }]}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.mockTag}>AUTHENTIC PAPER I CBT</Text>
                <Text style={styles.mockTitle}>Full 50Q GA Mock Test</Text>
                <Text style={styles.mockSub}>
                  30:00 timer · 5 options (A–E) · Strict −⅓ negative · Balanced RBI/Banking, Schemes, Reports & Static
                </Text>
              </View>
              <View style={styles.mockPlay}>
                <Play size={18} color={Colors.navyDeep} fill={Colors.navyDeep} />
              </View>
            </Pressable>

            {/* 3 Smart Drill Launchers */}
            <View style={styles.drillGrid}>
              <Pressable
                onPress={() => launchQuiz('sprint')}
                style={styles.drillCard}
              >
                <View style={[styles.drillIcon, { backgroundColor: Colors.emeraldLight }]}>
                  <Zap size={16} color={Colors.emerald} strokeWidth={2.5} />
                </View>
                <Text style={styles.drillTitle}>Daily 15Q Sprint</Text>
                <Text style={styles.drillSub}>9 min adaptive mix</Text>
              </Pressable>

              <Pressable
                onPress={() => launchQuiz('statements')}
                style={styles.drillCard}
              >
                <View style={[styles.drillIcon, { backgroundColor: Colors.navyTint }]}>
                  <Layers size={16} color={Colors.navyDeep} strokeWidth={2.4} />
                </View>
                <Text style={styles.drillTitle}>Stmt & Caselet</Text>
                <Text style={styles.drillSub}>Analytical & match Qs</Text>
              </Pressable>

              <Pressable
                onPress={() => launchQuiz('rescue')}
                style={styles.drillCard}
              >
                <View style={[styles.drillIcon, { backgroundColor: Colors.crimsonLight }]}>
                  <RotateCcw size={16} color={Colors.crimson} strokeWidth={2.4} />
                </View>
                <Text style={styles.drillTitle}>Mistake Rescue</Text>
                <Text style={styles.drillSub}>
                  {readiness.wrongCount > 0 ? `${readiness.wrongCount} weak Qs` : 'Warm-up mix'}
                </Text>
              </Pressable>
            </View>

            {/* Tight Sprint & RBI Circulars Row */}
            <View style={styles.drillGrid}>
              <Pressable
                onPress={() => launchQuiz('oct-dec-sprint', undefined, false, { count: 25 })}
                style={styles.sprintCard}
              >
                <View style={[styles.drillIcon, { backgroundColor: Colors.reserveGoldLight }]}>
                  <CalendarClock size={16} color="#B45309" strokeWidth={2.4} />
                </View>
                <View style={{ flex: 1, gap: 1 }}>
                  <Text style={styles.drillTitle}>Oct–Dec Sprint (25Q)</Text>
                  <Text style={styles.drillSub}>Recency-first drill</Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => launchQuiz('rbi-circulars', undefined, false, { count: 20 })}
                style={styles.sprintCard}
              >
                <View style={[styles.drillIcon, { backgroundColor: Colors.navyTint }]}>
                  <Landmark size={16} color={Colors.navyDeep} strokeWidth={2.4} />
                </View>
                <View style={{ flex: 1, gap: 1 }}>
                  <Text style={styles.drillTitle}>RBI Circulars (20Q)</Text>
                  <Text style={styles.drillSub}>Directions, MPC &amp; DPI</Text>
                </View>
              </Pressable>
            </View>

            {/* Monthly PIB Desk Promo */}
            <Pressable
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setMode('pib');
              }}
              style={styles.pibPromo}
            >
              <View style={styles.pibPromoIcon}>
                <BookOpen size={17} color={Colors.navyDeep} strokeWidth={2.3} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.pibPromoTag}>MONTHLY PIB DESK · JUL 2026 → JAN 2027</Text>
                <Text style={styles.pibPromoTitle}>
                  {GA_PIB_TOTAL_VERIFIED_ITEMS} verified PIB releases + {GA_PIB_TOTAL_WATCH_ITEMS}-stream Jan watchlist
                </Text>
                <Text style={styles.pibPromoSub}>
                  Month-by-month releases with exam angles, traps & self-test mask
                </Text>
              </View>
              <ArrowRight size={16} color={Colors.navyDeep} />
            </Pressable>

            {/* Pillar ROI Heat Grid */}
            <View style={styles.sectionBlock}>
              <View style={styles.secHeadRow}>
                <Text style={styles.secHeading}>Syllabus Priority Grid (8 Pillars)</Text>
                <Text style={styles.secHint}>Tap pillar → Drill</Text>
              </View>

              <View style={styles.pillarGrid}>
                {GA_PILLARS.map((p) => {
                  const caps = ALL_GA_CAPSULES.filter((c) => c.pillar === p.id);
                  const readCount = caps.filter((c) => readSet.has(c.id)).length;
                  const qs = ALL_GA_QUESTIONS.filter((q) => q.pillar === p.id);
                  const attCount = qs.filter((q) => study.attemptsByQuestion[q.id]).length;
                  const pct =
                    caps.length + qs.length > 0
                      ? Math.round(((readCount + attCount) / (caps.length + qs.length)) * 100)
                      : 0;

                  return (
                    <Pressable
                      key={p.id}
                      onPress={() => launchQuiz('pillar', p.id)}
                      style={styles.pillarCard}
                    >
                      <View style={styles.pillarTop}>
                        <View
                          style={[
                            styles.pillarDot,
                            { backgroundColor: p.color },
                          ]}
                        />
                        <Text style={styles.pillarWeight}>{p.weightPctLabel}</Text>
                      </View>
                      <Text style={styles.pillarTitle} numberOfLines={1}>
                        {p.shortLabel}
                      </Text>
                      <Text style={styles.pillarMeta}>
                        {caps.length} notes · {qs.length} Qs
                      </Text>
                      <View style={styles.miniBar}>
                        <View
                          style={[
                            styles.miniBarFill,
                            { width: `${pct}%`, backgroundColor: p.color },
                          ]}
                        />
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Recent Mocks / Scores */}
            {study.mockHistory.length > 0 ? (
              <View style={styles.sectionBlock}>
                <View style={styles.secHeadRow}>
                  <Text style={styles.secHeading}>Recent GA Runs</Text>
                  <Text style={styles.secHint}>Net after −⅓</Text>
                </View>
                <View style={{ gap: 8 }}>
                  {study.mockHistory.slice(0, 4).map((m) => (
                    <View key={m.id} style={styles.historyRow}>
                      <View style={styles.historyIcon}>
                        <Trophy size={14} color={Colors.reserveGold} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.historyTitle}>{m.title}</Text>
                        <Text style={styles.historySub}>
                          {m.date} · {m.correct}✓ {m.wrong}✗ {m.skipped}— · {m.accuracyPct}% acc
                        </Text>
                      </View>
                      <Text style={styles.historyScore}>
                        {m.netMarks}/{m.total}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            ) : null}

            {/* AI Tutor GA Prompt Strip */}
            <Pressable
              onPress={() => openSensei(null)}
              style={styles.tutorStrip}
            >
              <Sparkles size={16} color={Colors.reserveGoldBright} />
              <View style={{ flex: 1 }}>
                <Text style={styles.tutorTitle}>Need a quick GA mnemonic or explanation?</Text>
                <Text style={styles.tutorSub}>Open Ask AI Tutor for any circular, scheme or concept</Text>
              </View>
              <ArrowRight size={15} color="#FFFFFF" />
            </Pressable>
          </>
        ) : null}

        {mode === 'capsules' ? (
          <>
            <View style={styles.searchBox}>
              <Search size={15} color={Colors.slateDim} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search MPC, PMAY, Basel III, GII 38, Ramsar..."
                placeholderTextColor={Colors.slateDim}
                style={styles.searchInput}
              />
              {search ? (
                <Pressable onPress={() => setSearch('')}>
                  <X size={15} color={Colors.slateDim} />
                </Pressable>
              ) : null}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              <Pressable
                onPress={() => setPillarFilter('all')}
                style={[styles.filterChip, pillarFilter === 'all' && styles.filterChipActive]}
              >
                <Text
                  style={[
                    styles.filterChipTxt,
                    pillarFilter === 'all' && styles.filterChipTxtActive,
                  ]}
                >
                  All ({ALL_GA_CAPSULES.length})
                </Text>
              </Pressable>
              {GA_PILLARS.map((p) => {
                const active = pillarFilter === p.id;
                return (
                  <Pressable
                    key={p.id}
                    onPress={() => setPillarFilter(p.id)}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                  >
                    <Text style={[styles.filterChipTxt, active && styles.filterChipTxtActive]}>
                      {p.shortLabel}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={{ gap: 9 }}>
              {filteredCapsules.map((cap) => {
                const meta = GA_PILLAR_MAP[cap.pillar];
                const isRead = readSet.has(cap.id);
                const isSaved = bookmarkCapsuleSet.has(cap.id);
                return (
                  <Pressable
                    key={cap.id}
                    onPress={() => {
                      Haptics.selectionAsync().catch(() => {});
                      setCapsuleReturnMode('capsules');
                      setActiveCapsule(cap);
                    }}
                    style={styles.capCard}
                  >
                    <View style={[styles.capStripe, { backgroundColor: meta.color }]} />
                    <View style={{ flex: 1, gap: 4 }}>
                      <View style={styles.capTopRow}>
                        <Text style={[styles.capPillar, { color: meta.color }]}>
                          {meta.shortLabel.toUpperCase()} · {cap.monthBucket.toUpperCase()}
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                          {isSaved ? (
                            <Bookmark size={13} color={Colors.reserveGold} fill={Colors.reserveGold} />
                          ) : null}
                          {isRead ? (
                            <CheckCircle2 size={14} color={Colors.emerald} strokeWidth={2.5} />
                          ) : null}
                        </View>
                      </View>
                      <Text style={styles.capTitle}>{cap.title}</Text>
                      <Text style={styles.capTagline} numberOfLines={2}>
                        {cap.tagline}
                      </Text>
                      <Text style={styles.capHook} numberOfLines={1}>
                        Hook: {cap.memoryHook}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
              {filteredCapsules.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyTxt}>No GA capsules match that filter.</Text>
                </View>
              ) : null}
            </View>
          </>
        ) : null}

        {mode === 'sheets' ? <GaRapidSheetsView /> : null}

        {mode === 'pib' ? <GaPibView /> : null}

        {mode === 'revision' ? (
          <>
            {/* SRS Queue Launch Card */}
            <Pressable
              onPress={() => launchQuiz('srs')}
              style={styles.srsCard}
            >
              <View style={styles.srsIcon}>
                <CalendarClock size={20} color="#FFFFFF" strokeWidth={2.3} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.srsTitle}>
                  Due Spaced-Repetition Queue ({readiness.dueSrsCount})
                </Text>
                <Text style={styles.srsSub}>
                  Leitner schedule (1d → 3d → 7d). Drill items due today before adding new ones.
                </Text>
              </View>
              <ArrowRight size={17} color={Colors.navyDeep} />
            </Pressable>

            {/* Wrong & Saved Counters */}
            <View style={styles.revStatRow}>
              <View style={styles.revStatCard}>
                <AlertCircle size={17} color={Colors.crimson} />
                <Text style={styles.revStatVal}>{wrongQuestions.length}</Text>
                <Text style={styles.revStatLbl}>Mistake Log</Text>
              </View>
              <View style={styles.revStatCard}>
                <Bookmark size={17} color={Colors.reserveGold} />
                <Text style={styles.revStatVal}>
                  {savedQuestions.length + bookmarkCapsuleSet.size}
                </Text>
                <Text style={styles.revStatLbl}>Saved Items</Text>
              </View>
              <View style={styles.revStatCard}>
                <BookOpen size={17} color={Colors.emerald} />
                <Text style={styles.revStatVal}>{readiness.capsulesRead}</Text>
                <Text style={styles.revStatLbl}>Read Notes</Text>
              </View>
            </View>

            {/* Mistake Notebook preview */}
            {wrongQuestions.length > 0 ? (
              <View style={styles.sectionBlock}>
                <View style={styles.secHeadRow}>
                  <Text style={styles.secHeading}>Recent Mistake Log</Text>
                  <Pressable onPress={() => launchQuiz('rescue')}>
                    <Text style={styles.secLink}>Rescue All →</Text>
                  </Pressable>
                </View>
                <View style={{ gap: 8 }}>
                  {wrongQuestions.slice(0, 5).map((q) => (
                    <View key={q.id} style={styles.mistakeRow}>
                      <Text style={styles.mistakeQ} numberOfLines={2}>
                        {q.prompt}
                      </Text>
                      <Text style={styles.mistakeAns}>
                        ✓ {q.options[q.correctIndex]}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            ) : null}

            {/* Current Affairs Timeline */}
            <View style={styles.sectionBlock}>
              <Text style={styles.secHeading}>Exam Window (1 Jul 2026 – 18 Jan 2027)</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipRow}
              >
                {(['All', ...MONTH_ORDER] as const).map((m) => {
                  const active = revMonth === m;
                  return (
                    <Pressable
                      key={m}
                      onPress={() => setRevMonth(m)}
                      style={[styles.filterChip, active && styles.filterChipActive]}
                    >
                      <Text style={[styles.filterChipTxt, active && styles.filterChipTxtActive]}>
                        {m}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {revMonth !== 'All' && revMonth !== 'Jan 2027 (Pending)' ? (
                <Pressable
                  onPress={() =>
                    launchQuiz('oct-dec-sprint', undefined, false, {
                      monthBuckets: [revMonth],
                      count: 25,
                    })
                  }
                  style={styles.monthQuizBtn}
                >
                  <Play size={13} color="#FFFFFF" fill="#FFFFFF" />
                  <Text style={styles.monthQuizBtnTxt}>Quiz {revMonth} →</Text>
                </Pressable>
              ) : null}

              <View style={{ gap: 8 }}>
                {timelineCapsules.map((cap) => (
                  <Pressable
                    key={cap.id}
                    onPress={() => {
                      setCapsuleReturnMode('revision');
                      setActiveCapsule(cap);
                    }}
                    style={styles.timelineRow}
                  >
                    <View style={styles.timelineDate}>
                      <Text style={styles.timelineDateTxt}>{cap.monthBucket}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.timelineTitle}>{cap.title}</Text>
                      <Text style={styles.timelineSub} numberOfLines={1}>
                        {cap.tagline}
                      </Text>
                    </View>
                    <Target size={15} color={readSet.has(cap.id) ? Colors.emerald : Colors.slateDim} />
                  </Pressable>
                ))}
              </View>
            </View>
          </>
        ) : null}
      </ScrollView>

      {/* Modals */}
      <GaCapsuleReaderModal
        capsule={activeCapsule}
        prevCapsule={effPrevCapsule}
        nextCapsule={effNextCapsule}
        isRead={activeCapsule ? readSet.has(activeCapsule.id) : false}
        isBookmarked={activeCapsule ? bookmarkCapsuleSet.has(activeCapsule.id) : false}
        noteText={activeCapsule ? study.notesByCapsule[activeCapsule.id] ?? '' : ''}
        onClose={() => setActiveCapsule(null)}
        onOpenCapsule={(c) => setActiveCapsule(c)}
        onToggleRead={handleToggleRead}
        onToggleBookmark={handleToggleBookmarkCapsule}
        onChangeNote={handleChangeNote}
        onPracticePillar={(pid) => launchQuiz('pillar', pid)}
      />

      <GaQuizModal
        session={activeQuiz}
        bookmarkedIds={bookmarkQuestionSet}
        onToggleBookmarkQuestion={handleToggleBookmarkQuestion}
        onComplete={handleCompleteQuiz}
        onAskTutor={(ctx) => openSensei(ctx)}
        onClose={() => setActiveQuiz(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  hero: {
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 13,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  examTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  examTag: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.reserveGoldBright,
    letterSpacing: 0.7,
  },
  heroTitle: {
    fontSize: 21,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  heroSub: {
    fontSize: 11.5,
    color: '#CBD5E1',
    marginTop: 1,
  },
  countdownBox: {
    backgroundColor: 'rgba(245, 183, 0, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(245, 183, 0, 0.45)',
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  countdownNum: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.reserveGoldBright,
    fontVariant: ['tabular-nums'],
  },
  countdownLbl: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FDE68A',
  },
  kpiStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    paddingVertical: 9,
  },
  kpiCell: {
    flex: 1,
    alignItems: 'center',
  },
  kpiDiv: {
    width: 1,
    height: 22,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  kpiVal: {
    fontSize: 14,
    fontWeight: '900',
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  kpiLbl: {
    fontSize: 10,
    color: '#CBD5E1',
    marginTop: 1,
  },
  segWrap: {
    backgroundColor: Colors.slateSurface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slateBorder,
  },
  segBar: {
    flexDirection: 'row',
    backgroundColor: Colors.slateCanvas,
    borderRadius: 11,
    padding: 3,
    gap: 3,
  },
  segBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    alignItems: 'center',
  },
  segBtnActive: {
    backgroundColor: Colors.navyDeep,
  },
  segTxt: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  segTxtActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
  },
  mpcCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    padding: 12,
    gap: 10,
  },
  mpcHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.emerald,
  },
  mpcTitle: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '900',
    color: Colors.navyDeep,
    letterSpacing: 0.3,
  },
  mpcTickerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  mpcChip: {
    width: '31.5%',
    backgroundColor: Colors.navyTint,
    borderRadius: 10,
    padding: 8,
    gap: 1,
  },
  mpcChipLbl: {
    fontSize: 9.5,
    fontWeight: '700',
    color: Colors.slateDim,
  },
  mpcChipVal: {
    fontSize: 13.5,
    fontWeight: '900',
    color: Colors.navyDeep,
    fontVariant: ['tabular-nums'],
  },
  mpcChipDelta: {
    fontSize: 9.5,
    fontWeight: '700',
    color: Colors.emerald,
  },
  mpcFoot: {
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
    paddingTop: 8,
    gap: 2,
  },
  mpcFootTxt: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.slateText,
  },
  mpcFootSrc: {
    fontSize: 10.5,
    color: Colors.slateDim,
  },
  mockHero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.navyDeep,
    borderRadius: Radii.md,
    padding: 15,
  },
  mockTag: {
    fontSize: 10,
    fontWeight: '900',
    color: Colors.reserveGoldBright,
    letterSpacing: 0.6,
  },
  mockTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  mockSub: {
    fontSize: 11.5,
    color: '#CBD5E1',
    lineHeight: 16.5,
  },
  mockPlay: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.reserveGoldBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drillGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  drillCard: {
    flex: 1,
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 11,
    gap: 5,
  },
  sprintCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 10,
    gap: 8,
  },
  monthQuizBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
  },
  monthQuizBtnTxt: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  drillIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drillTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  drillSub: {
    fontSize: 10.5,
    color: Colors.slateDim,
    fontWeight: '600',
  },
  sectionBlock: {
    gap: 9,
  },
  secHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  secHeading: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  secHint: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.slateDim,
  },
  secLink: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.navyMid,
  },
  pillarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pillarCard: {
    width: '48.7%',
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 11,
    gap: 4,
  },
  pillarTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillarDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pillarWeight: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.slateDim,
  },
  pillarTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.slateText,
  },
  pillarMeta: {
    fontSize: 11,
    color: Colors.slateMuted,
  },
  miniBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
    marginTop: 4,
    overflow: 'hidden',
  },
  miniBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.slateSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 11,
  },
  historyIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: Colors.reserveGoldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.slateText,
  },
  historySub: {
    fontSize: 11,
    color: Colors.slateDim,
  },
  historyScore: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.navyDeep,
    fontVariant: ['tabular-nums'],
  },
  tutorStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.navyMid,
    borderRadius: Radii.sm,
    padding: 13,
  },
  tutorTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tutorSub: {
    fontSize: 11,
    color: '#DBEAFE',
  },
  pibPromo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.navyTint,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    padding: 12,
  },
  pibPromoIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pibPromoTag: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
    color: Colors.navyMid,
  },
  pibPromoTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: Colors.navyDeep,
    lineHeight: 17,
  },
  pibPromoSub: {
    fontSize: 10.5,
    color: Colors.slateMuted,
    lineHeight: 14.5,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.slateSurface,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 11,
    height: 42,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: Colors.slateText,
  },
  chipRow: {
    gap: 6,
    paddingVertical: 2,
  },
  filterChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  filterChipTxt: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  filterChipTxtActive: {
    color: '#FFFFFF',
  },
  capCard: {
    flexDirection: 'row',
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    overflow: 'hidden',
    paddingRight: 12,
    paddingVertical: 11,
    gap: 11,
  },
  capStripe: {
    width: 4,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  capTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  capPillar: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  capTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: Colors.slateText,
  },
  capTagline: {
    fontSize: 12,
    color: Colors.slateMuted,
    lineHeight: 17,
  },
  capHook: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.navyMid,
    marginTop: 2,
  },
  emptyCard: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  emptyTxt: {
    fontSize: 13,
    color: Colors.slateDim,
    fontWeight: '600',
  },
  srsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    padding: 13,
  },
  srsIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  srsTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  srsSub: {
    fontSize: 11.5,
    color: Colors.slateMuted,
    marginTop: 2,
  },
  revStatRow: {
    flexDirection: 'row',
    gap: 8,
  },
  revStatCard: {
    flex: 1,
    backgroundColor: Colors.slateSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingVertical: 11,
    alignItems: 'center',
    gap: 3,
  },
  revStatVal: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.navyDeep,
    fontVariant: ['tabular-nums'],
  },
  revStatLbl: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.slateDim,
  },
  mistakeRow: {
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    borderRadius: 11,
    padding: 11,
    gap: 4,
  },
  mistakeQ: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.slateText,
    lineHeight: 17,
  },
  mistakeAns: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#065F46',
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.slateSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 11,
  },
  timelineDate: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    minWidth: 74,
    alignItems: 'center',
  },
  timelineDateTxt: {
    fontSize: 10,
    fontWeight: '800',
    color: '#92400E',
  },
  timelineTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.slateText,
  },
  timelineSub: {
    fontSize: 11.5,
    color: Colors.slateMuted,
  },
});
