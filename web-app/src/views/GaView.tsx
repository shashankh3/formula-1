import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Flag,
  Flame,
  Landmark,
  Layers,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  ALL_GA_CAPSULES,
  ALL_GA_QUESTIONS,
  GA_ACRONYM_FACTS,
  GA_ELITE_CHEAT_SHEET,
  GA_NUMBER_FACTS,
  GA_ONELINER_FACTS,
  GA_PIB_BY_ID,
  GA_PIB_CATEGORIES,
  GA_PIB_DEFAULT_MONTH_ID,
  GA_PIB_MONTHS,
  GA_PIB_TOTAL_ENTRIES,
  GA_PIB_TOTAL_VERIFIED_ITEMS,
  GA_PIB_TOTAL_WATCH_ITEMS,
  GA_PIB_VERIFIED_ASOF,
  GA_REPORT_MATRIX,
} from '../../../shared/gaData';
import { expandGaAbbreviations } from '../../../shared/gaAbbreviations';
import { GA_CAPSULE_OVERVIEWS } from '../../../shared/gaCapsuleOverviews';
import { GaDiagramWeb } from '../components/GaDiagramWeb';
import { normalizeGaSync } from '../../../shared/syncMerge';
import {
  addDaysToIsoDate,
  buildGaQuizSession,
  computeGaReadiness,
  computeNextSrsEntry,
  GA_PILLARS,
  GA_PILLAR_MAP,
  GA_WINDOW_LABEL,
  GaSessionConfig,
  getDaysToExam,
  getLocalIsoDate,
  LIVE_MPC_SNAPSHOT,
  recencyWindowLabel,
  resolveRecencyWindow,
  scoreGaSession,
} from '../../../shared/gaEngine';
import type {
  GaCapsule,
  GaMockRecord,
  GaMonthBucket,
  GaPibCategory,
  GaPibItem,
  GaPibMonth,
  GaPibWatchItem,
  GaPillarId,
  GaQuestion,
  GaRecencyWindow,
  GaStudyState,
} from '../../../shared/gaTypes';
import {
  FontScaleControl,
  READER_SCALE_META,
  useReaderScale,
} from '../components/FontScaleControl';
import type { AiQuestionContext, GaSyncDTO, SyncOp } from '../../../shared/types';

const LS_KEY = 'quantflow_web_rbi_ga_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

type GaMode = 'command' | 'capsules' | 'sheets' | 'pib' | 'revision';
type SheetTab = 'master' | 'numbers' | 'acronyms' | 'reports' | 'oneliners';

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

const DEFAULT_STUDY: GaStudyState = {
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

function loadWebGaStudy(): GaStudyState {
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return DEFAULT_STUDY;
  return normalizeGaSync(JSON.parse(raw));
  } catch {
    return DEFAULT_STUDY;
  }
}

function saveWebGaStudy(next: GaStudyState) {
  try {
    window.localStorage.setItem(LS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

function touchStreak(prev: GaStudyState, today = getLocalIsoDate()) {
  if (prev.lastStudiedDate === today) {
    return { lastStudiedDate: today, gaStreak: Math.max(1, prev.gaStreak) };
  }
  if (prev.lastStudiedDate === addDaysToIsoDate(today, -1)) {
    return { lastStudiedDate: today, gaStreak: prev.gaStreak + 1 };
  }
  return { lastStudiedDate: today, gaStreak: 1 };
}

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function formatLabel(format: GaQuestion['format']): string {
  switch (format) {
    case 'statement':
      return 'Multi-Statement';
    case 'caselet':
      return 'Caselet';
    case 'match':
      return 'Match Pairs';
    case 'odd-one-out':
      return 'NOT / Except';
    case 'number-limit':
      return 'Number / Limit';
    case 'acronym':
      return 'Acronym';
    case 'publisher-rank':
      return 'Report / Rank';
    case 'policy-impact':
      return 'Policy Logic';
    default:
      return 'Quick Recall';
  }
}

export interface GaLaunchRequestWeb {
  id: number;
  mode: GaMockRecord['mode'];
  pillarId?: GaPillarId;
}

interface Props {
  syncedStudy: GaSyncDTO | null;
  onEmitSyncOps: (ops: SyncOp[]) => void;
  launchRequest?: GaLaunchRequestWeb | null;
  onClearLaunchRequest?: () => void;
  onAskTutor: (ctx: AiQuestionContext | null) => void;
}

export function GaView({
  syncedStudy,
  onEmitSyncOps,
  launchRequest,
  onClearLaunchRequest,
  onAskTutor,
}: Props) {
  const [study, setStudy] = useState<GaStudyState>(() => loadWebGaStudy());
  const studyRef = useRef<GaStudyState>(study);
  studyRef.current = study;
  const noteTimersRef = useRef<Record<string, number>>({});
  const [mode, setMode] = useState<GaMode>('command');

  // Keep UI instantly updated whenever cloud sync pulls fresh GA state from phone,
  // preserving any in-progress local note whose debounced sync timer has not flushed yet.
  useEffect(() => {
    if (!syncedStudy) return;
    const pendingIds = Object.keys(noteTimersRef.current);
    const mergedNotes = { ...syncedStudy.notesByCapsule };
    for (const id of pendingIds) {
      if (id in studyRef.current.notesByCapsule) {
        mergedNotes[id] = studyRef.current.notesByCapsule[id];
      }
    }
    const next: GaStudyState = {
      readCapsuleIds: syncedStudy.readCapsuleIds,
      bookmarkedCapsuleIds: syncedStudy.bookmarkedCapsuleIds,
      bookmarkedQuestionIds: syncedStudy.bookmarkedQuestionIds,
      notesByCapsule: mergedNotes,
      attemptsByQuestion: syncedStudy.attemptsByQuestion,
      mockHistory: syncedStudy.mockHistory,
      lastStudiedDate: syncedStudy.lastStudiedDate,
      gaStreak: syncedStudy.gaStreak,
      lastPlayedMockSeed: syncedStudy.lastPlayedMockSeed,
    };
    studyRef.current = next;
    setStudy(next);
    saveWebGaStudy(next);
  }, [syncedStudy]);

  const onEmitSyncOpsRef = useRef(onEmitSyncOps);
  onEmitSyncOpsRef.current = onEmitSyncOps;
  useEffect(() => {
    return () => {
      const pendingOps: SyncOp[] = [];
      for (const [id, t] of Object.entries(noteTimersRef.current)) {
        window.clearTimeout(t);
        delete noteTimersRef.current[id];
        pendingOps.push({
          scope: 'ga_note',
          id,
          text: studyRef.current.notesByCapsule[id] ?? '',
        });
      }
      if (pendingOps.length > 0) onEmitSyncOpsRef.current(pendingOps);
    };
  }, []);
  const [mpcOpen, setMpcOpen] = useState(false);
  const [scale, setScale] = useReaderScale();

  // Capsules (null = browse grid, string = dedicated full-width reader, matching mobile)
  const [pillarFilter, setPillarFilter] = useState<GaPillarId | 'all'>('all');
  const [windowFilter, setWindowFilter] = useState<GaRecencyWindow | 'all'>('all');
  const [capStatusFilter, setCapStatusFilter] = useState<'all' | 'unread' | 'saved'>('all');
  const [capSearch, setCapSearch] = useState('');
  const [activeCapsuleId, setActiveCapsuleId] = useState<string | null>(null);
  const [capsuleReturnMode, setCapsuleReturnMode] = useState<'capsules' | 'revision'>('capsules');
  const [recallMode, setRecallMode] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const topRef = useRef<HTMLDivElement>(null);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    let el: HTMLElement | null = topRef.current?.parentElement ?? null;
    while (el) {
      if (el.scrollTop > 0) el.scrollTop = 0;
      el = el.parentElement;
    }
  }, []);

  // Sheets
  const [sheet, setSheet] = useState<SheetTab>('numbers');
  const [sheetQuery, setSheetQuery] = useState('');
  const [sheetCat, setSheetCat] = useState('All');
  const [sheetMask, setSheetMask] = useState(false);
  const [sheetRevealed, setSheetRevealed] = useState<Set<string>>(() => new Set());

  // Monthly PIB desk
  const [pibMonthId, setPibMonthId] = useState<string>(GA_PIB_DEFAULT_MONTH_ID);
  const [pibQuery, setPibQuery] = useState('');
  const [pibCategory, setPibCategory] = useState<GaPibCategory | 'All'>('All');
  const [pibMask, setPibMask] = useState(false);
  const [pibRevealed, setPibRevealed] = useState<Set<string>>(() => new Set());
  const [pibOpen, setPibOpen] = useState<Set<string>>(() => new Set());

  // Revision
  const [revMonth, setRevMonth] = useState<GaMonthBucket | 'All'>('All');

  // Quiz runner
  const [session, setSession] = useState<GaSessionConfig | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [marked, setMarked] = useState<Set<string>>(() => new Set());
  const [submitted, setSubmitted] = useState(false);
  const [remainingSec, setRemainingSec] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const qStartRef = useRef<number>(Date.now());
  const elapsedByIdRef = useRef<Record<string, number>>({});
  const completedRef = useRef(false);

  const commitStudy = useCallback((next: GaStudyState) => {
    studyRef.current = next;
    saveWebGaStudy(next);
    setStudy(next);
  }, []);

  const updateStudy = useCallback((updater: (prev: GaStudyState) => GaStudyState) => {
    const next = updater(studyRef.current);
    commitStudy(next);
  }, [commitStudy]);

  const readSet = useMemo(() => new Set(study.readCapsuleIds), [study.readCapsuleIds]);
  const bmCapSet = useMemo(() => new Set(study.bookmarkedCapsuleIds), [study.bookmarkedCapsuleIds]);
  const bmQSet = useMemo(() => new Set(study.bookmarkedQuestionIds), [study.bookmarkedQuestionIds]);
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
    const q = capSearch.trim().toLowerCase();
    return ALL_GA_CAPSULES.filter((c) => {
      if (pillarFilter !== 'all' && c.pillar !== pillarFilter) return false;
      if (windowFilter !== 'all' && resolveRecencyWindow(c) !== windowFilter) return false;
      if (capStatusFilter === 'unread' && readSet.has(c.id)) return false;
      if (capStatusFilter === 'saved' && !bmCapSet.has(c.id)) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.memoryHook.toLowerCase().includes(q) ||
        c.keyFacts.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [pillarFilter, windowFilter, capStatusFilter, capSearch, readSet, bmCapSet]);

  const activeCapsule: GaCapsule | null = activeCapsuleId
    ? ALL_GA_CAPSULES.find((c) => c.id === activeCapsuleId) ?? null
    : null;

  const timelineCapsules = useMemo(() => {
    const items =
      revMonth === 'All'
        ? ALL_GA_CAPSULES
        : ALL_GA_CAPSULES.filter((c) => c.monthBucket === revMonth);
    return [...items].sort(
      (a, b) => MONTH_ORDER.indexOf(a.monthBucket) - MONTH_ORDER.indexOf(b.monthBucket)
    );
  }, [revMonth]);

  const navList = useMemo(() => {
    if (!activeCapsule) return filteredCapsules;
    if (capsuleReturnMode === 'revision') {
      return timelineCapsules.some((c) => c.id === activeCapsule.id)
        ? timelineCapsules
        : ALL_GA_CAPSULES;
    }
    return filteredCapsules.some((c) => c.id === activeCapsule.id)
      ? filteredCapsules
      : ALL_GA_CAPSULES;
  }, [activeCapsule, capsuleReturnMode, filteredCapsules, timelineCapsules]);

  const activeCapIdx = activeCapsule ? navList.findIndex((c) => c.id === activeCapsule.id) : -1;
  const prevCapsule = activeCapIdx > 0 ? navList[activeCapIdx - 1] : null;
  const nextCapsule =
    activeCapIdx >= 0 && activeCapIdx < navList.length - 1 ? navList[activeCapIdx + 1] : null;

  const openCapsule = useCallback(
    (id: string, returnTo: 'capsules' | 'revision' = 'capsules') => {
      setCapsuleReturnMode(returnTo);
      setActiveCapsuleId(id);
      setMode('capsules');
      scrollToTop();
    },
    [scrollToTop]
  );

  const closeCapsule = useCallback(() => {
    setActiveCapsuleId(null);
    setMode(capsuleReturnMode);
    scrollToTop();
  }, [capsuleReturnMode, scrollToTop]);

  const savedQuestionsCount = useMemo(
    () => ALL_GA_QUESTIONS.filter((q) => bmQSet.has(q.id)).length,
    [bmQSet]
  );

  useEffect(() => {
    setRevealed(new Set());
  }, [activeCapsule?.id, recallMode]);

  const toggleReveal = (key: string) => {
    setRevealed((prev) => {
      const n = new Set(prev);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });
  };

  const toggleSheetReveal = (id: string) => {
    setSheetRevealed((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const togglePibReveal = (id: string) => {
    setPibRevealed((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const togglePibOpen = (id: string) => {
    setPibOpen((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const launchQuiz = useCallback(
    (
      quizMode: GaMockRecord['mode'],
      pillarId?: GaPillarId,
      opts?: { monthBuckets?: string[]; count?: number }
    ) => {
      const seed = Date.now() + study.lastPlayedMockSeed * 19;
      const cfg = buildGaQuizSession({
        allQuestions: ALL_GA_QUESTIONS,
        mode: quizMode,
        study,
        pillarId,
        monthBuckets: opts?.monthBuckets,
        count: opts?.count,
        seed,
      });
      const nextSeed = study.lastPlayedMockSeed + 1;
      updateStudy((p) => ({ ...p, lastPlayedMockSeed: nextSeed }));
      onEmitSyncOps([{ scope: 'ga_seed', seed: nextSeed }]);
      setSession(cfg);
      setQIdx(0);
      setAnswers({});
      setMarked(new Set());
      setSubmitted(false);
      setRemainingSec(cfg.timeLimitSec);
      setElapsedSec(0);
      qStartRef.current = Date.now();
      elapsedByIdRef.current = {};
      completedRef.current = false;
      setActiveCapsuleId(null);
    },
    [study, updateStudy, onEmitSyncOps]
  );

  // Trigger quiz launched from Analytics -> GA tab
  useEffect(() => {
    if (!launchRequest) return;
    launchQuiz(launchRequest.mode, launchRequest.pillarId);
    onClearLaunchRequest?.();
  }, [launchRequest, launchQuiz, onClearLaunchRequest]);

  const finalizeQuiz = useCallback(() => {
    if (!session || completedRef.current) return;
    completedRef.current = true;
    const currQ = session.questions[qIdx];
    if (currQ) {
      elapsedByIdRef.current[currQ.id] =
        (elapsedByIdRef.current[currQ.id] ?? 0) + Math.max(0, Date.now() - qStartRef.current);
    }
    setSubmitted(true);
    const summary = scoreGaSession(session.questions, answers);
    const today = getLocalIsoDate();
    const prev = studyRef.current;
    const nextAttempts = { ...prev.attemptsByQuestion };
    const attemptOps: SyncOp[] = [];
    for (const q of session.questions) {
      const picked = answers[q.id];
      if (picked === undefined || picked === null) continue;
      const entry = computeNextSrsEntry({
        prev: nextAttempts[q.id],
        questionId: q.id,
        chosenIndex: picked,
        isCorrect: picked === q.correctIndex,
        responseTimeMs: elapsedByIdRef.current[q.id] ?? 0,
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
      timeTakenSec: elapsedSec,
    };
    const streakUpd = touchStreak(prev, today);
    const ops: SyncOp[] = [
      ...attemptOps,
      { scope: 'ga_mock', record: newRecord },
      {
        scope: 'ga_streak',
        lastStudiedDate: streakUpd.lastStudiedDate,
        gaStreak: streakUpd.gaStreak,
      },
    ];
    commitStudy({
      ...prev,
      ...streakUpd,
      attemptsByQuestion: nextAttempts,
      mockHistory: [newRecord, ...prev.mockHistory].slice(0, 40),
    });
    if (ops.length > 0) onEmitSyncOps(ops);
  }, [session, qIdx, answers, elapsedSec, commitStudy, onEmitSyncOps]);

  useEffect(() => {
    if (!session || submitted) return;
    const id = window.setInterval(() => {
      setElapsedSec((t) => t + 1);
      setRemainingSec((r) => (r === null ? null : Math.max(0, r - 1)));
    }, 1000);
    return () => window.clearInterval(id);
  }, [session, submitted]);

  useEffect(() => {
    if (session && !submitted && remainingSec === 0) {
      finalizeQuiz();
    }
  }, [remainingSec, session, submitted, finalizeQuiz]);

  const quizSummary = useMemo(
    () => (session && submitted ? scoreGaSession(session.questions, answers) : null),
    [session, submitted, answers]
  );

  const numberCats = useMemo(
    () => ['All', ...Array.from(new Set(GA_NUMBER_FACTS.map((x) => x.category)))],
    []
  );

  const filteredNumbers = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    return GA_NUMBER_FACTS.filter((row) => {
      if (sheetCat !== 'All' && row.category !== sheetCat) return false;
      return (
        !q ||
        row.item.toLowerCase().includes(q) ||
        row.value.toLowerCase().includes(q) ||
        row.note.toLowerCase().includes(q)
      );
    });
  }, [sheetQuery, sheetCat]);

  const filteredAcronyms = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    return GA_ACRONYM_FACTS.filter(
      (r) =>
        !q ||
        r.acronym.toLowerCase().includes(q) ||
        r.fullForm.toLowerCase().includes(q) ||
        r.oneLineContext.toLowerCase().includes(q)
    );
  }, [sheetQuery]);

  const filteredReports = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    return GA_REPORT_MATRIX.filter(
      (r) =>
        !q ||
        r.report.toLowerCase().includes(q) ||
        r.publisher.toLowerCase().includes(q) ||
        r.indiaStat.toLowerCase().includes(q)
    );
  }, [sheetQuery]);

  const oneLinerCats = useMemo(
    () => ['All', ...Array.from(new Set(GA_ONELINER_FACTS.map((x) => x.category)))],
    []
  );

  const filteredOneLiners = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    return GA_ONELINER_FACTS.filter((row) => {
      if (sheetCat !== 'All' && row.category !== sheetCat) return false;
      return (
        !q ||
        row.prompt.toLowerCase().includes(q) ||
        row.answer.toLowerCase().includes(q) ||
        row.monthTag.toLowerCase().includes(q)
      );
    });
  }, [sheetQuery, sheetCat]);

  const pibSelectedMonth = GA_PIB_BY_ID[pibMonthId] ?? GA_PIB_MONTHS[0];
  const pibQueryActive = pibQuery.trim().length > 0;

  const pibAvailableCats = useMemo(() => {
    if (pibQueryActive) return GA_PIB_CATEGORIES;
    return Array.from(new Set((pibSelectedMonth.items ?? []).map((item) => item.category)));
  }, [pibQueryActive, pibSelectedMonth]);

  const effectivePibCategory: GaPibCategory | 'All' =
    pibCategory === 'All' || pibAvailableCats.includes(pibCategory) ? pibCategory : 'All';

  useEffect(() => {
    if (!pibQueryActive && pibCategory !== 'All' && !pibAvailableCats.includes(pibCategory)) {
      setPibCategory('All');
    }
  }, [pibQueryActive, pibCategory, pibAvailableCats]);

  const pibFilteredItems = useMemo(() => {
    const q = pibQuery.trim().toLowerCase();
    if (q) {
      const out: { month: GaPibMonth; item: GaPibItem }[] = [];
      for (const m of GA_PIB_MONTHS) {
        for (const item of m.items) {
          if (effectivePibCategory !== 'All' && item.category !== effectivePibCategory) continue;
          const hay = [
            item.title,
            item.headline,
            item.ministry,
            item.category,
            item.examAngle,
            item.trap ?? '',
            ...item.keyPoints,
          ]
            .join(' ')
            .toLowerCase();
          if (hay.includes(q)) out.push({ month: m, item });
        }
      }
      return out;
    }
    return (pibSelectedMonth.items ?? [])
      .filter((item) => effectivePibCategory === 'All' || item.category === effectivePibCategory)
      .map((item) => ({ month: pibSelectedMonth, item }));
  }, [pibQuery, effectivePibCategory, pibSelectedMonth]);

  const pibFilteredWatch = useMemo(() => {
    const q = pibQuery.trim().toLowerCase();
    const out: { month: GaPibMonth; watch: GaPibWatchItem }[] = [];
    for (const m of GA_PIB_MONTHS) {
      if (!q && m.id !== pibSelectedMonth.id) continue;
      for (const w of m.watchlist ?? []) {
        if (q) {
          const hay = [w.title, w.stream, w.whyItMatters, w.watchFor, w.examNote ?? '', w.expectedWindow]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) continue;
        }
        out.push({ month: m, watch: w });
      }
    }
    return out;
  }, [pibQuery, effectivePibCategory, pibSelectedMonth]);

  const pibResultCount = pibFilteredItems.length + pibFilteredWatch.length;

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

  // Active CBT Quiz view
  if (session) {
    const q = session.questions[qIdx];
    if (!q) return null;
    const meta = GA_PILLAR_MAP[q.pillar];
    const chosen = answers[q.id];
    const hasChosen = chosen !== undefined && chosen !== null;
    const isStrict = session.mode === 'full-mock';
    const reveal = submitted || (!isStrict && hasChosen);
    const answeredCount = session.questions.filter(
      (it) => answers[it.id] !== undefined && answers[it.id] !== null
    ).length;

    const goTo = (next: number) => {
      if (next < 0 || next >= session.questions.length) return;
      elapsedByIdRef.current[q.id] =
        (elapsedByIdRef.current[q.id] ?? 0) + Math.max(0, Date.now() - qStartRef.current);
      qStartRef.current = Date.now();
      setQIdx(next);
    };

    const pick = (oIdx: number) => {
      if (submitted || (!isStrict && hasChosen)) return;
      elapsedByIdRef.current[q.id] =
        (elapsedByIdRef.current[q.id] ?? 0) + Math.max(0, Date.now() - qStartRef.current);
      qStartRef.current = Date.now();
      setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
    };

    const openTutor = () => {
      const passage = q.caseletPassage
        ? `${q.caseletTitle ? `[${q.caseletTitle}] ` : ''}${q.caseletPassage}\n\n`
        : '';
      const stmt = q.statements ? '\n' + q.statements.join('\n') : '';
      const mt = q.matchPairs
        ? '\n' + q.matchPairs.map((p) => `${p.left} — ${p.right}`).join('\n')
        : '';
      onAskTutor({
        questionKey: `ga:${q.id}`,
        topicId: `ga-${q.pillar}`,
        subtopic: `RBI Grade A GA · ${meta.shortLabel}`,
        prompt: `${passage}${q.prompt}${stmt}${mt}`,
        options: q.options,
        correctOption: q.options[q.correctIndex],
        chosenOption: hasChosen ? q.options[chosen] : undefined,
        isSkipped: !hasChosen,
        baseExplanation: `${q.explanation}${q.trapNote ? ` Trap: ${q.trapNote}` : ''} [${q.sourceLabel}, ${q.verifiedAsOf}]`,
      });
    };

    const qSeen = new Set<string>();
    const exQ = (t: string) => expandGaAbbreviations(t, { seen: qSeen });

    const gaScaleStyle = {
      '--ga-zoom': READER_SCALE_META[scale].zoom,
    } as React.CSSProperties;

    return (
      <div className="ga-quiz-shell" style={gaScaleStyle}>
        <div className="ga-quiz-topbar">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSession(null)}>
            <ArrowLeft size={15} /> Back to GA Desk
          </button>
          <div className="ga-quiz-headmeta">
            <strong>{session.title}</strong>
            <span className="tabular">
              Q{qIdx + 1}/{session.questions.length} · {answeredCount} answered · −⅓ negative
            </span>
          </div>
          <div className="ga-quiz-right">
            <FontScaleControl scale={scale} onChange={setScale} />
            {!submitted && remainingSec !== null ? (
              <span className={`ga-timer tabular ${remainingSec <= 120 ? 'urgent' : ''}`}>
                <Clock size={13} /> {fmtClock(remainingSec)}
              </span>
            ) : null}
            {!submitted ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={finalizeQuiz}>
                Submit Test
              </button>
            ) : null}
          </div>
        </div>

        {submitted && quizSummary ? (
          <div className="ga-scorecard">
            <div className="ga-scorecard-main">
              <div className="ga-trophy-box"><Trophy size={22} /></div>
              <div>
                <div className="ga-score-big tabular">
                  {quizSummary.netMarks} / {quizSummary.total} Net Marks
                </div>
                <div className="ga-score-sub">
                  Accuracy {quizSummary.accuracyPct}% · Time {fmtClock(elapsedSec)} · Penalty −⅓ per wrong
                </div>
              </div>
              <div className="ga-score-chips">
                <span className="ga-chip ok">+{quizSummary.correct} Right</span>
                <span className="ga-chip bad">−{quizSummary.negativeMarks.toFixed(2)} ({quizSummary.wrong} Wrong)</span>
                <span className="ga-chip neutral">{quizSummary.skipped} Skipped</span>
              </div>
            </div>
            <div className="ga-pb-grid">
              {quizSummary.pillarBreakdown.map((pb) => (
                <div key={pb.pillarId} className="ga-pb-item">
                  <span>{pb.label}</span>
                  <span className="tabular">{pb.correct}✓ {pb.wrong}✗ {pb.skipped}—</span>
                  <strong className={pb.netMarks < 0 ? 'neg tabular' : 'tabular'}>{pb.netMarks}</strong>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="ga-quiz-grid">
          <div className="ga-quiz-main">
            <div className="ga-q-card">
              <div className="ga-q-meta">
                <span className="ga-badge" style={{ background: meta.softBg, color: meta.color, borderColor: meta.border }}>
                  {meta.shortLabel}
                </span>
                <span className="ga-badge">{formatLabel(q.format)}</span>
                {q.negativeStem ? (
                  <span className="ga-badge neg">
                    <AlertTriangle size={12} /> Negative Stem
                  </span>
                ) : null}
                <div className="ga-q-actions">
                  <button
                    type="button"
                    className={`ga-icon-toggle ${marked.has(q.id) ? 'gold' : ''}`}
                    title="Mark for review"
                    onClick={() =>
                      setMarked((prev) => {
                        const n = new Set(prev);
                        if (n.has(q.id)) n.delete(q.id);
                        else n.add(q.id);
                        return n;
                      })
                    }
                  >
                    <Flag size={14} /> {marked.has(q.id) ? 'Marked' : 'Mark'}
                  </button>
                  <button
                    type="button"
                    className={`ga-icon-toggle ${bmQSet.has(q.id) ? 'active' : ''}`}
                    title="Bookmark question"
                    onClick={() => {
                      const prev = studyRef.current;
                      const nextVal = !prev.bookmarkedQuestionIds.includes(q.id);
                      commitStudy({
                        ...prev,
                        bookmarkedQuestionIds: nextVal
                          ? [...prev.bookmarkedQuestionIds, q.id]
                          : prev.bookmarkedQuestionIds.filter((id) => id !== q.id),
                      });
                      onEmitSyncOps([{ scope: 'ga_bookmark_question', id: q.id, value: nextVal }]);
                    }}
                  >
                    <Bookmark size={14} /> {bmQSet.has(q.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>

              {q.caseletPassage ? (
                <div className="ga-caselet">
                  <div className="ga-caselet-title">
                    {q.caseletTitle ?? 'Caselet Passage'}
                  </div>
                  <p>{exQ(q.caseletPassage)}</p>
                </div>
              ) : null}

              <h3 className="ga-q-prompt">
                {q.format === 'acronym' ? q.prompt : exQ(q.prompt)}
              </h3>

              {q.statements?.length ? (
                <div className="ga-statements">
                  {q.statements.map((st, idx) => (
                    <div key={idx}>
                      {q.format === 'acronym' ? st : exQ(st)}
                    </div>
                  ))}
                </div>
              ) : null}

              {q.matchPairs?.length ? (
                <table className="ga-match-table">
                  <thead>
                    <tr>
                      <th>{q.matchListTitle?.[0] ?? 'List I'}</th>
                      <th>{q.matchListTitle?.[1] ?? 'List II'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {q.matchPairs.map((p, idx) => (
                      <tr key={idx}>
                        <td>{p.left}</td>
                        <td>{p.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}

              <div className="ga-opts">
                {q.options.map((opt, oIdx) => {
                  const sel = chosen === oIdx;
                  const right = oIdx === q.correctIndex;
                  let cls = 'ga-opt';
                  if (reveal) {
                    if (right) cls += ' is-correct';
                    else if (sel) cls += ' is-wrong';
                  } else if (sel) {
                    cls += ' is-selected';
                  }
                  return (
                    <button key={oIdx} type="button" className={cls} onClick={() => pick(oIdx)}>
                      <span className="ga-opt-letter">{OPTION_LETTERS[oIdx] ?? oIdx + 1}</span>
                      <span className="ga-opt-text">{opt}</span>
                      {reveal && right ? <CheckCircle2 size={17} /> : null}
                      {reveal && sel && !right ? <XCircle size={17} /> : null}
                    </button>
                  );
                })}
              </div>

              {reveal ? (
                <div className="ga-rationale">
                  <div className="ga-rat-head">
                    <strong>
                      {hasChosen
                        ? chosen === q.correctIndex
                          ? 'Correct (+1.00)'
                          : 'Incorrect (−0.33)'
                        : 'Skipped (0.00)'}
                    </strong>
                    <span>{q.sourceLabel} · Verified {q.verifiedAsOf}</span>
                  </div>
                  <p>{exQ(q.explanation)}</p>
                  {q.trapNote ? (
                    <div className="ga-trap">
                      <AlertTriangle size={14} /> <span>{exQ(q.trapNote)}</span>
                    </div>
                  ) : null}
                  <button type="button" className="btn btn-dark btn-sm" onClick={openTutor}>
                    <Sparkles size={14} /> Ask AI Tutor for deeper note / mnemonic
                  </button>
                </div>
              ) : null}

              <div className="ga-q-nav">
                <button type="button" className="btn btn-ghost btn-sm" disabled={qIdx === 0} onClick={() => goTo(qIdx - 1)}>
                  <ArrowLeft size={14} /> Previous
                </button>
                {!submitted && hasChosen && isStrict ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: null }))}
                  >
                    Clear Response
                  </button>
                ) : null}
                {qIdx < session.questions.length - 1 ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => goTo(qIdx + 1)}>
                    {hasChosen || submitted ? 'Next Question' : 'Skip (0.00)'} <ArrowRight size={14} />
                  </button>
                ) : !submitted ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={finalizeQuiz}>
                    Finish & Score
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSession(null)}>
                    Exit Review
                  </button>
                )}
              </div>
            </div>
          </div>

          <aside className="ga-palette-card">
            <div className="ga-palette-title">Question Palette</div>
            <div className="ga-palette-legend">
              <span><i className="dot ok" /> Answered</span>
              <span><i className="dot gold" /> Marked</span>
              <span><i className="dot bad" /> Wrong</span>
            </div>
            <div className="ga-palette-grid">
              {session.questions.map((item, idx) => {
                const a = answers[item.id];
                const isAns = a !== undefined && a !== null;
                const isM = marked.has(item.id);
                const cls = [
                  'ga-pcell tabular',
                  idx === qIdx ? 'curr' : '',
                  submitted && isAns && a === item.correctIndex ? 'ok' : '',
                  submitted && isAns && a !== item.correctIndex ? 'bad' : '',
                  !submitted && isM ? 'gold' : '',
                  !submitted && !isM && isAns ? 'ok' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <button key={item.id} type="button" className={cls} onClick={() => goTo(idx)}>
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  const readingCapsule = mode === 'capsules' && activeCapsule !== null;
  const gaScaleStyle = {
    '--ga-zoom': READER_SCALE_META[scale].zoom,
  } as React.CSSProperties;

  return (
    <div className="ga-wrap" ref={topRef} style={gaScaleStyle}>
      {/* Hero Banner (compact, hidden inside focused Capsule Reader to avoid scrolling) */}
      {!readingCapsule ? (
        <>
          <section className="ga-hero">
            <div className="ga-hero-left">
              <div className="ga-eyebrow">
                <Landmark size={13} /> RBI GRADE A · PAPER I GA
              </div>
              <h2>General Awareness Desk</h2>
              <p>
                50 Qs · 30m · −⅓ neg · {GA_WINDOW_LABEL} (verified through {GA_PIB_VERIFIED_ASOF})
              </p>
            </div>
            <div className="ga-hero-right">
              <div className="ga-hero-kpis">
                <div><strong className="tabular">{readiness.readinessPct}%</strong><span>Readiness</span></div>
                <div><strong className="tabular">{readiness.capsulesRead}/{readiness.capsulesTotal}</strong><span>Capsules</span></div>
                <div><strong className="tabular">{readiness.accuracyPct}%</strong><span>Accuracy</span></div>
                <div><strong className="tabular"><Flame size={13} /> {study.gaStreak}d</strong><span>Streak</span></div>
              </div>
              <div className="ga-countdown">
                <strong className="tabular">{daysToExam}d</strong>
                <span>to 18 Jan</span>
              </div>
            </div>
          </section>

          {/* 5-Mode Segmented Nav + Font Size Control */}
          <div className="ga-tabs-row">
            <div className="ga-tabs">
              {(
                [
                  { id: 'command', label: 'Command' },
                  { id: 'capsules', label: `Capsules (${ALL_GA_CAPSULES.length})` },
                  { id: 'sheets', label: `Sheets (1P+${GA_NUMBER_FACTS.length + GA_ACRONYM_FACTS.length + GA_REPORT_MATRIX.length + GA_ONELINER_FACTS.length})` },
                  { id: 'pib', label: `PIB (${GA_PIB_TOTAL_VERIFIED_ITEMS}+${GA_PIB_TOTAL_WATCH_ITEMS})` },
                  { id: 'revision', label: `Revise (${readiness.dueSrsCount})` },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`ga-tab ${mode === t.id ? 'active' : ''}`}
                  onClick={() => {
                    setMode(t.id);
                    setActiveCapsuleId(null);
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <FontScaleControl scale={scale} onChange={setScale} />
          </div>
        </>
      ) : null}

      {mode === 'command' ? (
        <div className="ga-stack">
          {/* Live MPC Ticker — compact 3-metric strip collapsed by default, expand for all 6 */}
          <div className="ga-mpc-card">
            <button type="button" className="ga-mpc-head" onClick={() => setMpcOpen((v) => !v)}>
              <span className="ga-live-dot" />
              <strong>LIVE {LIVE_MPC_SNAPSHOT.meeting} · {LIVE_MPC_SNAPSHOT.date}</strong>
              <span className="ga-mpc-src">
                {mpcOpen ? LIVE_MPC_SNAPSHOT.sourceUrl : 'Click for all 6 rates & stance'}
              </span>
              {mpcOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            <div className="ga-mpc-grid">
              {LIVE_MPC_SNAPSHOT.metrics.slice(0, mpcOpen ? 6 : 3).map((m) => (
                <div key={m.label} className="ga-mpc-cell">
                  <span className="lbl">{expandGaAbbreviations(m.label)}</span>
                  <strong className="tabular">{m.value}</strong>
                  <span className="delta">{m.delta}</span>
                </div>
              ))}
            </div>
            {mpcOpen ? (
              <div className="ga-mpc-foot">
                Stance: <strong>{LIVE_MPC_SNAPSHOT.stance}</strong> · Governor: {LIVE_MPC_SNAPSHOT.governor} · Next MPC: {LIVE_MPC_SNAPSHOT.nextMeeting}
              </div>
            ) : null}
          </div>

          {/* Primary Action Grid */}
          <div className="ga-launch-grid">
            <button type="button" className="ga-mock-banner" onClick={() => launchQuiz('full-mock')}>
              <div>
                <span className="ga-mock-tag">AUTHENTIC PAPER I CBT</span>
                <h3>Full 50Q GA Mock Test</h3>
                <p>30:00 timer · 5 options (A–E) · Strict −⅓ negative · Balanced RBI/Banking, Schemes, Reports &amp; Static</p>
              </div>
              <span className="ga-play-circle"><Play size={20} fill="currentColor" /></span>
            </button>

            <button type="button" className="ga-action-tile" onClick={() => launchQuiz('sprint')}>
              <span className="ga-tile-icon ok"><Zap size={18} /></span>
              <strong>Daily 15Q Sprint</strong>
              <span>9 min adaptive mix</span>
            </button>

            <button type="button" className="ga-action-tile" onClick={() => launchQuiz('statements')}>
              <span className="ga-tile-icon navy"><Layers size={18} /></span>
              <strong>Stmt &amp; Caselet</strong>
              <span>Analytical &amp; match Qs</span>
            </button>

            <button type="button" className="ga-action-tile" onClick={() => launchQuiz('rescue')}>
              <span className="ga-tile-icon bad"><RotateCcw size={18} /></span>
              <strong>Mistake Rescue</strong>
              <span>{readiness.wrongCount > 0 ? `${readiness.wrongCount} weak Qs` : 'Warm-up mix'}</span>
            </button>
          </div>

          {/* Targeted Tight Sprint & RBI Circulars Row */}
          <div className="ga-sprint-row">
            <button
              type="button"
              className="ga-sprint-tile"
              onClick={() => launchQuiz('oct-dec-sprint', undefined, { count: 25 })}
            >
              <span className="ga-tile-icon gold"><CalendarClock size={18} /></span>
              <div className="info">
                <strong>Oct–Dec 2026 Tight Sprint (25Q)</strong>
                <span>15 min recency-first drill · Oct, Nov &amp; Dec 2026</span>
              </div>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="ga-sprint-tile"
              onClick={() => launchQuiz('rbi-circulars', undefined, { count: 20 })}
            >
              <span className="ga-tile-icon navy"><Landmark size={18} /></span>
              <div className="info">
                <strong>RBI Circulars &amp; Reports Quiz (20Q)</strong>
                <span>Master Directions, MPC splits, penalties, DPI &amp; FI-Index</span>
              </div>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Monthly PIB Desk Promo */}
          <button type="button" className="ga-pib-promo" onClick={() => setMode('pib')}>
            <span className="ga-pib-promo-icon"><FileText size={18} /></span>
            <div className="info">
              <span className="ga-mock-tag">MONTHLY PIB DESK · JUL 2026 → JAN 2027</span>
              <strong>
                {GA_PIB_TOTAL_VERIFIED_ITEMS} verified PIB releases + {GA_PIB_TOTAL_WATCH_ITEMS}-stream Jan 2027 watchlist
              </strong>
              <span>Month-by-month releases with exam angles, traps and self-test mask.</span>
            </div>
            <ArrowRight size={18} />
          </button>

          {/* 8-Pillar ROI Grid */}
          <div>
            <div className="ga-sec-head">
              <h3>Syllabus Priority Grid (8 Pillars)</h3>
              <span>Click any pillar to launch a targeted drill</span>
            </div>
            <div className="ga-pillar-grid">
              {GA_PILLARS.map((p) => {
                const caps = ALL_GA_CAPSULES.filter((c) => c.pillar === p.id);
                const qs = ALL_GA_QUESTIONS.filter((q) => q.pillar === p.id);
                const readC = caps.filter((c) => readSet.has(c.id)).length;
                const attQ = qs.filter((q) => study.attemptsByQuestion[q.id]).length;
                const pct = caps.length + qs.length > 0 ? Math.round(((readC + attQ) / (caps.length + qs.length)) * 100) : 0;
                return (
                  <button key={p.id} type="button" className="ga-pillar-card" onClick={() => launchQuiz('pillar', p.id)}>
                    <div className="ga-pillar-top">
                      <span className="ga-pillar-dot" style={{ background: p.color }} />
                      <span className="ga-pillar-weight">{p.weightPctLabel}</span>
                    </div>
                    <strong>{p.shortLabel}</strong>
                    <span className="sub">{caps.length} notes · {qs.length} Qs · {pct}%</span>
                    <div className="ga-bar"><div style={{ width: `${pct}%`, background: p.color }} /></div>
                  </button>
                );
              })}
            </div>
          </div>

          {study.mockHistory.length > 0 ? (
            <div>
              <div className="ga-sec-head">
                <h3>Recent GA Runs</h3>
                <span>Net marks after −⅓ negative</span>
              </div>
              <div className="ga-history-grid">
                {study.mockHistory.slice(0, 4).map((m) => (
                  <div key={m.id} className="ga-history-row">
                    <Trophy size={16} />
                    <div className="info">
                      <strong>{m.title}</strong>
                      <span>{m.date} · {m.correct}✓ {m.wrong}✗ {m.skipped}— · {m.accuracyPct}% acc</span>
                    </div>
                    <strong className="score tabular">{m.netMarks}/{m.total}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* AI Tutor GA Prompt Strip (matches mobile) */}
          <button type="button" className="ga-tutor-strip" onClick={() => onAskTutor(null)}>
            <span className="ga-tutor-ico"><Sparkles size={16} /></span>
            <div className="info">
              <strong>Need a quick GA mnemonic or explanation?</strong>
              <span>Open Ask AI Tutor for any circular, scheme or concept</span>
            </div>
            <ArrowRight size={16} />
          </button>
        </div>
      ) : null}

      {mode === 'capsules' && !activeCapsule ? (
        <div className="ga-stack">
          {/* Mobile-style compact browse toolbar: search + filters in 2 crisp rows, NO sidebar scroll! */}
          <div className="ga-cap-toolbar">
            <div className="ga-search">
              <Search size={15} />
              <input
                type="text"
                value={capSearch}
                onChange={(e) => setCapSearch(e.target.value)}
                placeholder="Search MPC, PMAY, Basel III, GII 38, Ramsar…"
              />
              {capSearch ? (
                <button type="button" onClick={() => setCapSearch('')}><X size={14} /></button>
              ) : null}
            </div>

            <select
              className="ga-select"
              value={windowFilter}
              onChange={(e) => setWindowFilter(e.target.value as GaRecencyWindow | 'all')}
              aria-label="Filter by recency window"
            >
              <option value="all">All Windows</option>
              <option value="rolling_6_months">6-Mo CA</option>
              <option value="rolling_4_months">4-Mo CA</option>
              <option value="evergreen_policy">Evergreen</option>
            </select>

            <div className="ga-status-switch" role="group" aria-label="Filter by read status">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'unread', label: 'Unread' },
                  { id: 'saved', label: `Saved (${bmCapSet.size})` },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={capStatusFilter === st.id ? 'active' : ''}
                  onClick={() => setCapStatusFilter(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ga-chip-strip">
            <button
              type="button"
              className={`ga-filter-chip ${pillarFilter === 'all' ? 'active' : ''}`}
              onClick={() => setPillarFilter('all')}
            >
              All ({ALL_GA_CAPSULES.length})
            </button>
            {GA_PILLARS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`ga-filter-chip ${pillarFilter === p.id ? 'active' : ''}`}
                onClick={() => setPillarFilter(p.id)}
              >
                {p.shortLabel}
              </button>
            ))}
            <span className="ga-count-hint tabular">
              {filteredCapsules.length} shown
            </span>
          </div>

          {/* 3-Column Desktop Card Grid (matches mobile capsule cards — zero cramped scrolling list) */}
          {filteredCapsules.length > 0 ? (
            <div className="ga-cap-grid">
              {filteredCapsules.map((c) => {
                const meta = GA_PILLAR_MAP[c.pillar];
                const isRead = readSet.has(c.id);
                const isSaved = bmCapSet.has(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`ga-cap-card ${isRead ? 'is-read' : ''}`}
                    onClick={() => openCapsule(c.id, 'capsules')}
                  >
                    <span className="ga-cap-stripe" style={{ background: meta.color }} />
                    <div className="ga-cap-card-body">
                      <div className="ga-cap-card-top">
                        <span className="ga-cap-pillar" style={{ color: meta.color }}>
                          {meta.shortLabel} · {c.monthBucket}
                        </span>
                        <span className="ga-cap-icons">
                          {isSaved ? <Bookmark size={13} className="saved-ico" /> : null}
                          {isRead ? <CheckCircle2 size={14} className="read-ok" /> : null}
                        </span>
                      </div>
                      <strong>{c.title}</strong>
                      <p>{c.tagline}</p>
                      <span className="ga-cap-hook">Hook: {c.memoryHook}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="ga-box">
              <p style={{ margin: 0 }}>No GA capsules match that filter.</p>
            </div>
          )}
        </div>
      ) : null}

      {mode === 'capsules' && activeCapsule ? (() => {
        const meta = GA_PILLAR_MAP[activeCapsule.pillar];
        const isRead = readSet.has(activeCapsule.id);
        const isSaved = bmCapSet.has(activeCapsule.id);
        const capSeen = new Set<string>();
        const ex = (t: string) => expandGaAbbreviations(t, { seen: capSeen });
        return (
          <div className="ga-reader-full">
            <div className="ga-reader-dock">
              <button type="button" className="btn btn-ghost btn-sm" onClick={closeCapsule}>
                <ArrowLeft size={15} /> Back to {capsuleReturnMode === 'revision' ? 'Revise' : 'Capsules'}
              </button>
              <span className="ga-reader-dock-meta tabular">
                {meta.shortLabel} · {activeCapsule.monthBucket}
                {activeCapIdx >= 0 ? ` · ${activeCapIdx + 1}/${navList.length}` : ''}
              </span>
              <div className="ga-reader-btns">
                <FontScaleControl scale={scale} onChange={setScale} />
                <button
                  type="button"
                  className={`btn btn-sm ${recallMode ? 'btn-dark' : 'btn-ghost'}`}
                  onClick={() => setRecallMode((v) => !v)}
                >
                  {recallMode ? <EyeOff size={14} /> : <Eye size={14} />}
                  {recallMode ? 'Recall ON' : 'Mask Facts'}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${isSaved ? 'btn-dark' : 'btn-ghost'}`}
                  onClick={() => {
                    const prev = studyRef.current;
                    const nextVal = !prev.bookmarkedCapsuleIds.includes(activeCapsule.id);
                    commitStudy({
                      ...prev,
                      bookmarkedCapsuleIds: nextVal
                        ? [...prev.bookmarkedCapsuleIds, activeCapsule.id]
                        : prev.bookmarkedCapsuleIds.filter((x) => x !== activeCapsule.id),
                    });
                    onEmitSyncOps([{ scope: 'ga_bookmark_capsule', id: activeCapsule.id, value: nextVal }]);
                  }}
                >
                  <Bookmark size={14} /> {isSaved ? 'Saved' : 'Save'}
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${isRead ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => {
                    const prev = studyRef.current;
                    const has = prev.readCapsuleIds.includes(activeCapsule.id);
                    const nextVal = !has;
                    const stUpd = has ? null : touchStreak(prev);
                    const ops: SyncOp[] = [{ scope: 'ga_read', id: activeCapsule.id, value: nextVal }];
                    if (stUpd) {
                      ops.push({
                        scope: 'ga_streak',
                        lastStudiedDate: stUpd.lastStudiedDate,
                        gaStreak: stUpd.gaStreak,
                      });
                    }
                    commitStudy({
                      ...prev,
                      ...(stUpd ?? {}),
                      readCapsuleIds: has
                        ? prev.readCapsuleIds.filter((x) => x !== activeCapsule.id)
                        : [...prev.readCapsuleIds, activeCapsule.id],
                    });
                    onEmitSyncOps(ops);
                  }}
                >
                  <CheckCircle2 size={14} /> {isRead ? 'Completed' : 'Mark Read'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => launchQuiz('pillar', activeCapsule.pillar)}
                >
                  <Play size={13} fill="currentColor" /> Test {meta.shortLabel}
                </button>
              </div>
            </div>

            <article className="ga-reader-pane">
              <div className="ga-reader-head">
                <div>
                  <span className="ga-badge" style={{ background: meta.softBg, color: meta.color, borderColor: meta.border }}>
                    {meta.shortLabel} · {activeCapsule.monthBucket}
                  </span>{' '}
                  <span className="ga-badge gold">
                    {recencyWindowLabel(resolveRecencyWindow(activeCapsule))}
                  </span>
                  {activeCapsule.unitId ? (
                    <>
                      {' '}
                      <span className="ga-badge">Unit {activeCapsule.unitId}</span>
                    </>
                  ) : null}
                  <span className="ga-reader-src">Verified {activeCapsule.verifiedAsOf} · {activeCapsule.sourceLabel}</span>
                  <h3>{ex(activeCapsule.title)}</h3>
                  <p>{ex(activeCapsule.tagline)}</p>
                </div>
              </div>

                {(activeCapsule.overview ?? GA_CAPSULE_OVERVIEWS[activeCapsule.id]) ? (
                  <div className="ga-overview-box">
                    <h4><BookOpen size={15} /> About This Topic</h4>
                    <p>{ex(activeCapsule.overview ?? GA_CAPSULE_OVERVIEWS[activeCapsule.id] ?? '')}</p>
                  </div>
                ) : null}

                <GaDiagramWeb capsuleId={activeCapsule.id} />

                {activeCapsule.rbiLens ? (
                  <div className="ga-box">
                    <h4><Landmark size={15} /> RBI Circular 3-Lens Breakdown</h4>
                    <div className="ga-kv"><span>What Changed</span><p>{ex(activeCapsule.rbiLens.whatChanged)}</p></div>
                    <div className="ga-kv"><span>Why It Matters</span><p>{ex(activeCapsule.rbiLens.whyItMatters)}</p></div>
                    <div className="ga-kv"><span>Who Is Affected</span><p>{ex(activeCapsule.rbiLens.whoIsAffected)}</p></div>
                  </div>
                ) : null}

                {activeCapsule.schemeCard ? (
                  <div className="ga-box amber">
                    <h4><FileText size={15} /> Scheme Profile Card</h4>
                    <div className="ga-kv"><span>Launch / Period</span><p>{recallMode && !revealed.has('sc-l') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-l')}>Click to reveal</button> : ex(activeCapsule.schemeCard.launchYear)}</p></div>
                    <div className="ga-kv"><span>Ministry</span><p>{recallMode && !revealed.has('sc-m') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-m')}>Click to reveal</button> : ex(activeCapsule.schemeCard.ministry)}</p></div>
                    <div className="ga-kv"><span>Objective</span><p>{ex(activeCapsule.schemeCard.objective)}</p></div>
                    <div className="ga-kv"><span>Limit / Target</span><p>{recallMode && !revealed.has('sc-t') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-t')}>Click to reveal</button> : ex(activeCapsule.schemeCard.limitOrTarget)}</p></div>
                    {activeCapsule.schemeCard.outlay ? <div className="ga-kv"><span>Total Outlay / Corpus</span><p>{recallMode && !revealed.has('sc-o') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-o')}>Click to reveal</button> : ex(activeCapsule.schemeCard.outlay)}</p></div> : null}
                    {activeCapsule.schemeCard.tenure ? <div className="ga-kv"><span>Tenure</span><p>{ex(activeCapsule.schemeCard.tenure)}</p></div> : null}
                    {activeCapsule.schemeCard.eligibility ? <div className="ga-kv"><span>Eligibility</span><p>{ex(activeCapsule.schemeCard.eligibility)}</p></div> : null}
                    {activeCapsule.schemeCard.subsidyOrRatio ? <div className="ga-kv"><span>Subsidy / Ratio</span><p>{ex(activeCapsule.schemeCard.subsidyOrRatio)}</p></div> : null}
                    {activeCapsule.schemeCard.implementingAgency ? <div className="ga-kv"><span>Implementing Agency</span><p>{ex(activeCapsule.schemeCard.implementingAgency)}</p></div> : null}
                    {activeCapsule.schemeCard.recentUpdate ? <div className="ga-kv"><span>Recent Update</span><p>{ex(activeCapsule.schemeCard.recentUpdate)}</p></div> : null}
                  </div>
                ) : null}

                {activeCapsule.reportCard ? (
                  <div className="ga-box blue">
                    <h4><ShieldCheck size={15} /> Report / Index Profile</h4>
                    <div className="ga-kv"><span>Publisher</span><p>{recallMode && !revealed.has('rp-p') ? <button className="ga-mask-pill" onClick={() => toggleReveal('rp-p')}>Click to reveal</button> : ex(activeCapsule.reportCard.publisher)}</p></div>
                    <div className="ga-kv"><span>Frequency</span><p>{ex(activeCapsule.reportCard.frequency)}</p></div>
                    <div className="ga-kv"><span>Theme / Scope</span><p>{ex(activeCapsule.reportCard.themeOrScope)}</p></div>
                    <div className="ga-kv"><span>India / Headline</span><p>{recallMode && !revealed.has('rp-s') ? <button className="ga-mask-pill" onClick={() => toggleReveal('rp-s')}>Click to reveal</button> : ex(activeCapsule.reportCard.indiaRankOrKeyStat)}</p></div>
                    {activeCapsule.reportCard.topCountryOrBenchmark ? <div className="ga-kv"><span>Benchmark</span><p>{ex(activeCapsule.reportCard.topCountryOrBenchmark)}</p></div> : null}
                  </div>
                ) : null}

                {activeCapsule.recallPairs?.length ? (
                  <div className="ga-box">
                    <h4><Sparkles size={15} /> Must-Recall Numbers</h4>
                    <div className="ga-recall-grid">
                      {activeCapsule.recallPairs.map((pair, idx) => {
                        const key = `p-${idx}`;
                        const hidden = recallMode && !revealed.has(key);
                        return (
                          <button
                            key={idx}
                            type="button"
                            className={`ga-recall-cell ${hidden ? 'hidden' : ''}`}
                            onClick={() => recallMode && toggleReveal(key)}
                          >
                            <span>{ex(pair.label)}</span>
                            <strong className="tabular">{hidden ? 'Click to reveal' : ex(pair.value)}</strong>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="ga-box">
                  <h4><CheckCircle2 size={15} /> High-Yield Exam Facts</h4>
                  <ul className="ga-facts">
                    {activeCapsule.keyFacts.map((f, idx) => (
                      <li key={idx}>{ex(f)}</li>
                    ))}
                  </ul>
                </div>

                {activeCapsule.examTraps?.length ? (
                  <div className="ga-box crimson">
                    <h4><AlertTriangle size={15} /> RBI Examiner Traps</h4>
                    <ul className="ga-facts">
                      {activeCapsule.examTraps.map((t, idx) => (
                        <li key={idx}>{ex(t)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {activeCapsule.paper2Utility ? (
                  <div className="ga-paper2-box">
                    <h4><FileText size={15} /> Paper II Descriptive English Utility</h4>
                    <p>{ex(activeCapsule.paper2Utility.essayAngle)}</p>
                    <div className="ga-kw-row">
                      {activeCapsule.paper2Utility.keywords.map((kw) => (
                        <span key={kw} className="ga-kw-chip">{kw}</span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="ga-hook">
                  <Lightbulb size={18} />
                  <div>
                    <span>MEMORY HOOK</span>
                    <strong>{ex(activeCapsule.memoryHook)}</strong>
                  </div>
                </div>

                <div className="ga-box">
                  <h4>Personal Study Note</h4>
                  <textarea
                    className="ga-note-area"
                    value={study.notesByCapsule[activeCapsule.id] ?? ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      const capId = activeCapsule.id;
                      updateStudy((p) => ({
                        ...p,
                        notesByCapsule: { ...p.notesByCapsule, [capId]: val },
                      }));
                      if (noteTimersRef.current[capId]) window.clearTimeout(noteTimersRef.current[capId]);
                      noteTimersRef.current[capId] = window.setTimeout(() => {
                        delete noteTimersRef.current[capId];
                        onEmitSyncOps([{ scope: 'ga_note', id: capId, text: val }]);
                      }, 650);
                    }}
                    placeholder="Write your mnemonic, update, or doubt here (synced across devices)…"
                  />
                </div>

                {/* Prev / Next Capsule Pager (matches mobile capsule reader) */}
                <div className="ga-reader-pager">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={!prevCapsule}
                    onClick={() => prevCapsule && openCapsule(prevCapsule.id, capsuleReturnMode)}
                  >
                    <ArrowLeft size={14} /> {prevCapsule ? prevCapsule.title : 'Start'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={!nextCapsule}
                    onClick={() => nextCapsule && openCapsule(nextCapsule.id, capsuleReturnMode)}
                  >
                    {nextCapsule ? nextCapsule.title : 'End'} <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            </div>
          );
        })() : null}

      {mode === 'sheets' ? (
        <div className="ga-stack">
          <div className="ga-sheet-toolbar">
            <div className="ga-sheet-switch">
              <button type="button" className={sheet === 'master' ? 'active' : ''} onClick={() => { setSheet('master'); setSheetQuery(''); setSheetRevealed(new Set()); }}>
                1-Page Sheet
              </button>
              <button type="button" className={sheet === 'numbers' ? 'active' : ''} onClick={() => { setSheet('numbers'); setSheetQuery(''); setSheetCat('All'); setSheetRevealed(new Set()); }}>
                Numbers ({GA_NUMBER_FACTS.length})
              </button>
              <button type="button" className={sheet === 'acronyms' ? 'active' : ''} onClick={() => { setSheet('acronyms'); setSheetQuery(''); setSheetRevealed(new Set()); }}>
                Acronyms ({GA_ACRONYM_FACTS.length})
              </button>
              <button type="button" className={sheet === 'reports' ? 'active' : ''} onClick={() => { setSheet('reports'); setSheetQuery(''); setSheetRevealed(new Set()); }}>
                Reports ({GA_REPORT_MATRIX.length})
              </button>
              <button type="button" className={sheet === 'oneliners' ? 'active' : ''} onClick={() => { setSheet('oneliners'); setSheetQuery(''); setSheetCat('All'); setSheetRevealed(new Set()); }}>
                One-Liners ({GA_ONELINER_FACTS.length})
              </button>
            </div>
            <div className="ga-search">
              <Search size={15} />
              <input
                type="text"
                value={sheetQuery}
                onChange={(e) => setSheetQuery(e.target.value)}
                placeholder={
                  sheet === 'numbers'
                    ? 'Search Repo, CKYC, PMAY, 103…'
                    : sheet === 'acronyms'
                    ? 'Search PRAVAAH, RTGS, ULPIN…'
                    : sheet === 'oneliners'
                    ? 'Search MPC, Defence, Ramsar, Soil Day…'
                    : 'Search WIPO, GII, FSR, RSF…'
                }
              />
              {sheetQuery ? (
                <button type="button" onClick={() => setSheetQuery('')} aria-label="Clear search"><X size={14} /></button>
              ) : null}
            </div>
            <button
              type="button"
              className={`btn btn-sm ${sheetMask ? 'btn-dark' : 'btn-ghost'}`}
              onClick={() => { setSheetMask((v) => !v); setSheetRevealed(new Set()); }}
            >
              {sheetMask ? <EyeOff size={14} /> : <Eye size={14} />}
              {sheetMask ? 'Masked' : 'Self-Test Mode'}
            </button>
          </div>

          {sheet === 'master' ? (
            <div className="ga-stack">
              <div className="ga-cheatsheet-hero">
                <div>
                  <span className="ga-mock-tag">
                    VERIFIED {GA_ELITE_CHEAT_SHEET.verifiedAsOf.toUpperCase()} · TARGET {GA_ELITE_CHEAT_SHEET.examTarget.toUpperCase()}
                  </span>
                  <h3>{GA_ELITE_CHEAT_SHEET.title}</h3>
                  <p>Last-mile rapid revision sheet covering MPC, core statutes, RBI 2026 numbers, Budget FY27, FTAs &amp; global indices.</p>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
                  Print / Save PDF
                </button>
              </div>
              <div className="ga-cheatsheet-grid">
                {GA_ELITE_CHEAT_SHEET.sections.filter((sec) => {
                  const q = sheetQuery.trim().toLowerCase();
                  if (!q) return true;
                  return sec.title.toLowerCase().includes(q) || sec.bullets.some((b) => b.toLowerCase().includes(q));
                }).map((sec) => (
                  <article key={sec.id} className="ga-cheatsheet-card">
                    <div className="ga-cheatsheet-head">
                      <span className="ga-badge gold">{sec.tag}</span>
                      <h4>{sec.title}</h4>
                    </div>
                    <ul>
                      {sec.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {sheet === 'numbers' ? (
            <>
              <div className="ga-chip-strip">
                {numberCats.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`ga-filter-chip ${sheetCat === cat ? 'active' : ''}`}
                    onClick={() => setSheetCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="ga-table-wrap">
                <table className="ga-data-table">
                  <thead>
                    <tr><th>Category</th><th>Metric / Identifier</th><th>Exact Value</th><th>Exam Note</th><th>Verified</th></tr>
                  </thead>
                  <tbody>
                    {filteredNumbers.map((row) => {
                      const hidden = sheetMask && !sheetRevealed.has(row.id);
                      return (
                        <tr key={row.id} onClick={() => sheetMask && toggleSheetReveal(row.id)} className={sheetMask ? 'clickable' : ''}>
                          <td><span className="ga-badge">{row.category}</span></td>
                          <td><strong>{expandGaAbbreviations(row.item)}</strong></td>
                          <td>
                            <span className={`ga-val-pill tabular ${hidden ? 'masked' : ''}`}>
                              {hidden ? 'Reveal?' : row.value}
                            </span>
                          </td>
                          <td>{hidden ? <span className="dim">Click to reveal note</span> : expandGaAbbreviations(row.note)}</td>
                          <td className="dim">{row.verifiedAsOf}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}

          {sheet === 'acronyms' ? (
            <div className="ga-acr-grid">
              {filteredAcronyms.map((row) => {
                const hidden = sheetMask && !sheetRevealed.has(row.id);
                return (
                  <button
                    key={row.id}
                    type="button"
                    className="ga-acr-card"
                    onClick={() => sheetMask && toggleSheetReveal(row.id)}
                  >
                    <div className="top">
                      <strong>{row.acronym}</strong>
                      {row.focusLetter ? <span className="ga-badge gold">“{row.focusLetter}” = {hidden ? '???' : row.focusMeaning}</span> : null}
                    </div>
                    <p className={hidden ? 'masked-txt' : ''}>{hidden ? 'Click to reveal full form' : row.fullForm}</p>
                    <span className="ctx">{hidden ? 'Context hidden during self-test' : expandGaAbbreviations(row.oneLineContext)}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {sheet === 'reports' ? (
            <div className="ga-table-wrap">
              <table className="ga-data-table">
                <thead>
                  <tr><th>Report / Index</th><th>Publisher</th><th>Frequency</th><th>India Rank / Headline</th><th>Year</th></tr>
                </thead>
                <tbody>
                  {filteredReports.map((row) => {
                    const hidden = sheetMask && !sheetRevealed.has(row.id);
                    return (
                      <tr key={row.id} onClick={() => sheetMask && toggleSheetReveal(row.id)} className={sheetMask ? 'clickable' : ''}>
                        <td><strong>{expandGaAbbreviations(row.report)}</strong></td>
                        <td>{hidden ? <span className="ga-val-pill masked">Reveal?</span> : expandGaAbbreviations(row.publisher)}</td>
                        <td>{row.frequency}</td>
                        <td>{hidden ? <span className="ga-val-pill masked">Reveal?</span> : <strong className="ok-txt">{expandGaAbbreviations(row.indiaStat)}</strong>}</td>
                        <td className="dim">{row.year}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : null}

          {sheet === 'oneliners' ? (
            <>
              <div className="ga-chip-strip">
                {oneLinerCats.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`ga-filter-chip ${sheetCat === cat ? 'active' : ''}`}
                    onClick={() => setSheetCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="ga-table-wrap">
                <table className="ga-data-table">
                  <thead>
                    <tr><th>Category</th><th>Rapid Prompt</th><th>Answer</th><th>Tag</th></tr>
                  </thead>
                  <tbody>
                    {filteredOneLiners.map((row) => {
                      const hidden = sheetMask && !sheetRevealed.has(row.id);
                      return (
                        <tr key={row.id} onClick={() => sheetMask && toggleSheetReveal(row.id)} className={sheetMask ? 'clickable' : ''}>
                          <td><span className="ga-badge">{row.category}</span></td>
                          <td><strong>{expandGaAbbreviations(row.prompt)}</strong></td>
                          <td>
                            <span className={`ga-val-pill wrap ${hidden ? 'masked' : ''}`}>
                              {hidden ? 'Reveal?' : expandGaAbbreviations(row.answer)}
                            </span>
                          </td>
                          <td className="dim">{row.monthTag}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {mode === 'pib' ? (
        <div className="ga-stack">
          <section className="ga-pib-banner">
            <div>
              <span className="tag">MONTHLY PIB DESK · 1 JUL 2026 – 18 JAN 2027</span>
              <h3>PIB Monthly Capsules</h3>
              <p>
                Six verified monthly PIB desks (Jul–Dec 2026) plus a clearly flagged January 2027
                watchlist. Every release carries the ministry, exact numbers, exam angle and the trap
                examiners set — verified through {GA_PIB_VERIFIED_ASOF}.
              </p>
            </div>
            <div className="ga-pib-stats">
              <div><strong>{GA_PIB_TOTAL_VERIFIED_ITEMS}</strong><span>Verified releases</span></div>
              <div><strong>{GA_PIB_TOTAL_WATCH_ITEMS}</strong><span>Jan watch streams</span></div>
              <div><strong>{GA_PIB_MONTHS.length}</strong><span>Monthly sections</span></div>
            </div>
          </section>

          <div className="ga-pib-month-grid">
            {GA_PIB_MONTHS.map((m) => {
              const active = !pibQueryActive && pibMonthId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`ga-pib-month ${active ? 'active' : ''}`}
                  onClick={() => {
                    setPibMonthId(m.id);
                    setPibQuery('');
                    setPibCategory('All');
                    setPibRevealed(new Set());
                  }}
                >
                  <span className="ga-pib-month-top">{m.shortLabel}</span>
                  <span className="ga-pib-month-count">
                    {m.status === 'verified'
                      ? `${m.items.length} releases`
                      : `${m.watchlist?.length ?? 0} watch streams`}
                  </span>
                  <span className={`ga-pib-status ${m.status}`}>
                    {m.status === 'verified' ? 'Verified' : 'Pending'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ga-sheet-toolbar">
            <div className="ga-search">
              <Search size={15} />
              <input
                type="text"
                value={pibQuery}
                onChange={(e) => setPibQuery(e.target.value)}
                placeholder="Search all PIB months: schemes, ministries, outlays, reports…"
              />
              {pibQuery ? (
                <button type="button" onClick={() => setPibQuery('')}><X size={14} /></button>
              ) : null}
            </div>
            <button
              type="button"
              className={`btn btn-sm ${pibMask ? 'btn-dark' : 'btn-ghost'}`}
              onClick={() => {
                setPibMask((v) => !v);
                setPibRevealed(new Set());
              }}
            >
              {pibMask ? <EyeOff size={14} /> : <Eye size={14} />}
              {pibMask ? 'Masked' : 'Self-Test Mode'}
            </button>
          </div>

          {pibAvailableCats.length > 0 ? (
            <div className="ga-chip-strip">
              <button
                type="button"
                className={`ga-filter-chip ${effectivePibCategory === 'All' ? 'active' : ''}`}
                onClick={() => setPibCategory('All')}
              >
                All categories
              </button>
              {pibAvailableCats.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`ga-filter-chip ${effectivePibCategory === cat ? 'active' : ''}`}
                  onClick={() => setPibCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          ) : null}

          {pibQueryActive ? (
            <div className="ga-pib-result-count">
              <span>
                <strong>{pibResultCount}</strong> match{pibResultCount === 1 ? '' : 'es'} across all PIB months for “{pibQuery.trim()}”
              </span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPibQuery('')}>
                Back to monthly view
              </button>
            </div>
          ) : (
            <div className="ga-pib-monthhead">
              <div>
                <div className="ga-pib-monthhead-top">
                  <h3>{pibSelectedMonth.label}</h3>
                  <span className={`ga-pib-status ${pibSelectedMonth.status}`}>
                    {pibSelectedMonth.status === 'verified' ? 'Verified releases' : 'Watchlist — not yet published'}
                  </span>
                </div>
                <p>{expandGaAbbreviations(pibSelectedMonth.summary)}</p>
                <span className="ga-pib-window">
                  {pibSelectedMonth.windowLabel} · {expandGaAbbreviations(pibSelectedMonth.sourceLabel)} ·{' '}
                  {pibSelectedMonth.status === 'verified'
                    ? `Verified ${pibSelectedMonth.verifiedAsOf}`
                    : pibSelectedMonth.verifiedAsOf}
                </span>
              </div>
              {pibSelectedMonth.items.length > 0 ? (
                <div className="ga-pib-month-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPibOpen(new Set(pibSelectedMonth.items.map((it) => it.id)))}
                  >
                    Expand all
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPibOpen(new Set())}
                  >
                    Collapse all
                  </button>
                </div>
              ) : null}
            </div>
          )}

          {!pibQueryActive && pibSelectedMonth.status === 'watchlist' ? (
            <div className="ga-pib-watch-grid">
              {(pibSelectedMonth.watchlist ?? []).map((w) => {
                const hidden = pibMask && !pibRevealed.has(w.id);
                const seen = new Set<string>();
                const ex = (t: string) => expandGaAbbreviations(t, { seen });
                return (
                  <article key={w.id} className="ga-pib-watch-card">
                    <div className="ga-pib-meta">
                      <span className="ga-badge gold">Watchlist · No facts asserted</span>
                      <span className="ga-pib-ministry">{ex(w.expectedWindow)}</span>
                    </div>
                    <strong>{ex(w.title)}</strong>
                    <span className="ga-pib-stream">{ex(w.stream)}</span>
                    {hidden ? (
                      <button type="button" className="ga-pib-mask-box" onClick={() => togglePibReveal(w.id)}>
                        <EyeOff size={14} /> Self-test active — click to reveal why it matters &amp; what to watch
                      </button>
                    ) : (
                      <>
                        <p><strong>Why it matters:</strong> {ex(w.whyItMatters)}</p>
                        <p><strong>Watch for:</strong> {ex(w.watchFor)}</p>
                        {w.examNote ? (
                          <div className="ga-pib-note"><Lightbulb size={13} /> <span>{ex(w.examNote)}</span></div>
                        ) : null}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          ) : null}

          {pibFilteredItems.length > 0 ? (
            <div className="ga-pib-list">
              {pibFilteredItems.map(({ month, item }) => {
                const open = pibOpen.has(item.id);
                const hidden = pibMask && !pibRevealed.has(item.id);
                const seen = new Set<string>();
                const ex = (t: string) => expandGaAbbreviations(t, { seen });
                return (
                  <article key={item.id} className={`ga-pib-card ${open ? 'open' : ''}`}>
                    <button type="button" className="ga-pib-card-head" onClick={() => togglePibOpen(item.id)}>
                      <div className="ga-pib-meta">
                        <span className="ga-pib-date">{item.dateLabel}</span>
                        <span className="ga-badge">{item.category}</span>
                        {pibQueryActive ? <span className="ga-badge gold">{month.shortLabel}</span> : null}
                        <span className="ga-pib-ministry">{ex(item.ministry)}</span>
                      </div>
                      <div className="ga-pib-title-row">
                        <strong>{ex(item.title)}</strong>
                        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </button>
                    {open ? (
                      <div className="ga-pib-body">
                        {hidden ? (
                          <button type="button" className="ga-pib-mask-box" onClick={() => togglePibReveal(item.id)}>
                            <EyeOff size={14} /> Self-test active — click to reveal headline, key points, exam angle &amp; trap
                          </button>
                        ) : (
                          <>
                            <p className="ga-pib-headline">{ex(item.headline)}</p>
                            <ul className="ga-pib-points">
                              {item.keyPoints.map((pt, i) => (
                                <li key={i}>{ex(pt)}</li>
                              ))}
                            </ul>
                            <div className="ga-pib-angle">
                              <strong>Exam angle</strong>
                              <p>{ex(item.examAngle)}</p>
                            </div>
                            {item.trap ? (
                              <div className="ga-pib-trap">
                                <AlertTriangle size={14} />
                                <span><strong>Exam trap:</strong> {ex(item.trap)}</span>
                              </div>
                            ) : null}
                            <div className="ga-pib-source">
                              {item.sourceLabel ?? month.sourceLabel} · {month.verifiedAsOf}
                            </div>
                          </>
                        )}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          ) : null}

          {pibQueryActive && pibFilteredWatch.length > 0 ? (
            <div className="ga-pib-watch-grid">
              {effectivePibCategory !== 'All' ? (
                <p className="ga-pib-window" style={{ gridColumn: '1 / -1', margin: 0 }}>
                  Matching watchlist streams (uncategorised — shown alongside “{effectivePibCategory}” search results):
                </p>
              ) : null}
              {pibFilteredWatch.map(({ month, watch }) => {
                const hidden = pibMask && !pibRevealed.has(watch.id);
                const seen = new Set<string>();
                const ex = (t: string) => expandGaAbbreviations(t, { seen });
                return (
                  <article key={watch.id} className="ga-pib-watch-card">
                    <div className="ga-pib-meta">
                      <span className="ga-badge gold">Watchlist · {month.shortLabel}</span>
                      <span className="ga-pib-ministry">{ex(watch.expectedWindow)}</span>
                    </div>
                    <strong>{ex(watch.title)}</strong>
                    <span className="ga-pib-stream">{ex(watch.stream)}</span>
                    {hidden ? (
                      <button type="button" className="ga-pib-mask-box" onClick={() => togglePibReveal(watch.id)}>
                        <EyeOff size={14} /> Self-test active — click to reveal why it matters &amp; what to watch
                      </button>
                    ) : (
                      <>
                        <p><strong>Why it matters:</strong> {ex(watch.whyItMatters)}</p>
                        <p><strong>Watch for:</strong> {ex(watch.watchFor)}</p>
                        {watch.examNote ? (
                          <div className="ga-pib-note"><Lightbulb size={13} /> <span>{ex(watch.examNote)}</span></div>
                        ) : null}
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          ) : null}

          {pibResultCount === 0 ? (
            <div className="ga-box">
              <p style={{ margin: 0 }}>No PIB releases or watchlist streams match that search/filter.</p>
            </div>
          ) : null}
        </div>
      ) : null}

      {mode === 'revision' ? (
        <div className="ga-stack">
          <div className="ga-rev-grid">
            <button type="button" className="ga-mock-banner" onClick={() => launchQuiz('srs')}>
              <div>
                <span className="ga-mock-tag">LEITNER SPACED REPETITION</span>
                <h3>Due Queue ({readiness.dueSrsCount} Qs)</h3>
                <p>1d → 3d → 7d intervals. Clear due recalls before adding new items.</p>
              </div>
              <span className="ga-play-circle"><CalendarClock size={20} /></span>
            </button>
            <div className="ga-action-tile static">
              <span className="ga-tile-icon bad"><AlertTriangle size={18} /></span>
              <strong>{wrongQuestions.length} Mistakes</strong>
              <span>Mistake Log</span>
            </div>
            <div className="ga-action-tile static">
              <span className="ga-tile-icon gold"><Bookmark size={18} /></span>
              <strong>{savedQuestionsCount + bmCapSet.size} Saved</strong>
              <span>Qs + Capsules</span>
            </div>
            <div className="ga-action-tile static">
              <span className="ga-tile-icon ok"><BookOpen size={18} /></span>
              <strong>{readiness.capsulesRead} Read</strong>
              <span>of {readiness.capsulesTotal} notes</span>
            </div>
          </div>

          {wrongQuestions.length > 0 ? (
            <div>
              <div className="ga-sec-head">
                <h3>Recent Mistake Log</h3>
                <button type="button" className="ga-text-link" onClick={() => launchQuiz('rescue')}>
                  Rescue All →
                </button>
              </div>
              <div className="ga-mistake-grid">
                {wrongQuestions.slice(0, 6).map((q) => (
                  <div key={q.id} className="ga-mistake-card">
                    <p>{q.prompt}</p>
                    <strong>✓ {q.options[q.correctIndex]}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <div className="ga-sec-head">
              <h3>Exam Window ({GA_WINDOW_LABEL})</h3>
              <span>Verified through {GA_PIB_VERIFIED_ASOF} · Click card to read</span>
            </div>
            <div className="ga-chip-strip" style={{ marginBottom: 10 }}>
              {(['All', ...MONTH_ORDER] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`ga-filter-chip ${revMonth === m ? 'active' : ''}`}
                  onClick={() => setRevMonth(m)}
                >
                  {m}
                </button>
              ))}
              {revMonth !== 'All' && revMonth !== 'Jan 2027 (Pending)' ? (
                <button
                  type="button"
                  className="btn btn-sm btn-dark"
                  onClick={() =>
                    launchQuiz('oct-dec-sprint', undefined, {
                      monthBuckets: [revMonth],
                      count: 25,
                    })
                  }
                >
                  Quiz {revMonth} →
                </button>
              ) : null}
            </div>
            <div className="ga-timeline-grid">
              {timelineCapsules.map((cap) => {
                const isRead = readSet.has(cap.id);
                return (
                  <button
                    key={cap.id}
                    type="button"
                    className={`ga-timeline-row ${isRead ? 'is-read' : ''}`}
                    onClick={() => openCapsule(cap.id, 'revision')}
                  >
                    <div className="ga-timeline-meta">
                      <span className="ga-badge gold">{cap.monthBucket}</span>
                      {isRead ? <CheckCircle2 size={14} className="read-ok" /> : null}
                    </div>
                    <strong>{cap.title}</strong>
                    <span className="sub">{cap.tagline}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
