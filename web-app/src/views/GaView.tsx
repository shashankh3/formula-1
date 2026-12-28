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
  GA_PIB_CATEGORIES,
  GA_PIB_DEFAULT_MONTH_ID,
  GA_PIB_TOTAL_VERIFIED_ITEMS,
  GA_PIB_TOTAL_WATCH_ITEMS,
} from '../../../shared/gaData';
import { expandGaAbbreviations } from '../../../shared/gaAbbreviations';
import {
  GA_LANG_STORAGE_KEY,
  GaLang,
  getGaAcronymFacts,
  getGaCapsuleOverview,
  getGaCapsules,
  getGaEliteCheatSheet,
  getGaLiveMpc,
  getGaNumberFacts,
  getGaOneLinerFacts,
  getGaPibById,
  getGaPibMonths,
  getGaPillarMap,
  getGaPillars,
  getGaQuestions,
  getGaReportMatrix,
  getGaUi,
  getGaVerifiedAsOfLabel,
  getGaWindowLabel,
  getMonthLabel,
  getPibCategoryLabel,
  getQuestionFormatLabel,
  getSheetCatLabel,
  getSourceKindLabel,
} from '../../../shared/gaHindi';
import { GaDiagramWeb } from '../components/GaDiagramWeb';
import { normalizeGaSync } from '../../../shared/syncMerge';
import {
  addDaysToIsoDate,
  buildGaQuizSession,
  computeGaReadiness,
  computeNextSrsEntry,
  GaSessionConfig,
  getDaysToExam,
  getLocalIsoDate,
  recencyWindowLabel,
  relocalizeGaSession,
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

function loadWebGaLang(): GaLang {
  try {
    return window.localStorage.getItem(GA_LANG_STORAGE_KEY) === 'hi' ? 'hi' : 'en';
  } catch {
    return 'en';
  }
}

function saveWebGaLang(lang: GaLang) {
  try {
    window.localStorage.setItem(GA_LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage quota errors
  }
}

function formatLabel(format: GaQuestion['format'], lang: GaLang): string {
  return getQuestionFormatLabel(format, lang);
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
  const [lang, setLang] = useState<GaLang>(() => loadWebGaLang());
  const isHi = lang === 'hi';
  const ui = getGaUi(lang);
  const capsules = useMemo(() => getGaCapsules(lang), [lang]);
  const questions = useMemo(() => getGaQuestions(lang), [lang]);
  const numberFacts = useMemo(() => getGaNumberFacts(lang), [lang]);
  const acronymFacts = useMemo(() => getGaAcronymFacts(lang), [lang]);
  const reportMatrix = useMemo(() => getGaReportMatrix(lang), [lang]);
  const oneLinerFacts = useMemo(() => getGaOneLinerFacts(lang), [lang]);
  const eliteCheatSheet = useMemo(() => getGaEliteCheatSheet(lang), [lang]);
  const pibMonths = useMemo(() => getGaPibMonths(lang), [lang]);
  const pibById = useMemo(() => getGaPibById(lang), [lang]);
  const pillars = useMemo(() => getGaPillars(lang), [lang]);
  const pillarMap = useMemo(() => getGaPillarMap(lang), [lang]);
  const liveMpc = useMemo(() => getGaLiveMpc(lang), [lang]);
  const windowLabel = getGaWindowLabel(lang);
  const verifiedAsOfLabel = getGaVerifiedAsOfLabel(lang);
  const maybeEx = useCallback(
    (t: string, opts?: { seen?: Set<string> }) => (isHi ? t : expandGaAbbreviations(t, opts)),
    [isHi]
  );

  const changeLang = useCallback((next: GaLang) => {
    setLang(next);
    saveWebGaLang(next);
    setSession((prev) => (prev ? relocalizeGaSession(prev, getGaQuestions(next), next) : prev));
  }, []);

  const renderLangToggle = () => (
    <div className="ga-lang-toggle" role="group" aria-label={ui.langLabel}>
      <button
        type="button"
        className={lang === 'en' ? 'active' : ''}
        aria-pressed={lang === 'en'}
        onClick={() => changeLang('en')}
      >
        {ui.langToggleEn}
      </button>
      <button
        type="button"
        className={lang === 'hi' ? 'active' : ''}
        aria-pressed={lang === 'hi'}
        onClick={() => changeLang('hi')}
      >
        {ui.langToggleHi}
      </button>
    </div>
  );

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
    return capsules.filter((c, i) => {
      const enC = ALL_GA_CAPSULES[i];
      if (pillarFilter !== 'all' && c.pillar !== pillarFilter) return false;
      if (windowFilter !== 'all' && resolveRecencyWindow(c) !== windowFilter) return false;
      if (capStatusFilter === 'unread' && readSet.has(c.id)) return false;
      if (capStatusFilter === 'saved' && !bmCapSet.has(c.id)) return false;
      if (!q) return true;
      const matches = (item: GaCapsule) =>
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.memoryHook.toLowerCase().includes(q) ||
        item.keyFacts.some((f) => f.toLowerCase().includes(q));
      return matches(c) || (enC ? matches(enC) : false);
    });
  }, [capsules, pillarFilter, windowFilter, capStatusFilter, capSearch, readSet, bmCapSet]);

  const activeCapsule: GaCapsule | null = activeCapsuleId
    ? capsules.find((c) => c.id === activeCapsuleId) ?? null
    : null;

  const timelineCapsules = useMemo(() => {
    const items =
      revMonth === 'All'
        ? capsules
        : capsules.filter((c) => c.monthBucket === revMonth);
    return [...items].sort(
      (a, b) => MONTH_ORDER.indexOf(a.monthBucket) - MONTH_ORDER.indexOf(b.monthBucket)
    );
  }, [capsules, revMonth]);

  const navList = useMemo(() => {
    if (!activeCapsule) return filteredCapsules;
    if (capsuleReturnMode === 'revision') {
      return timelineCapsules.some((c) => c.id === activeCapsule.id)
        ? timelineCapsules
        : capsules;
    }
    return filteredCapsules.some((c) => c.id === activeCapsule.id)
      ? filteredCapsules
      : capsules;
  }, [activeCapsule, capsuleReturnMode, filteredCapsules, timelineCapsules, capsules]);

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
        allQuestions: questions,
        mode: quizMode,
        study,
        pillarId,
        monthBuckets: opts?.monthBuckets,
        count: opts?.count,
        seed,
        lang,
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
    [questions, lang, study, updateStudy, onEmitSyncOps]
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
    const summary = scoreGaSession(session.questions, answers, lang);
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
  }, [session, qIdx, answers, elapsedSec, lang, commitStudy, onEmitSyncOps]);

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
    () => (session && submitted ? scoreGaSession(session.questions, answers, lang) : null),
    [session, submitted, answers, lang]
  );

  const numberCats = useMemo(
    () => ['All', ...Array.from(new Set(numberFacts.map((x) => x.category)))],
    [numberFacts]
  );

  const filteredNumbers = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    const enList = getGaNumberFacts('en');
    return numberFacts.filter((row, idx) => {
      if (sheetCat !== 'All' && row.category !== sheetCat) return false;
      if (!q) return true;
      const enRow = enList[idx];
      return (
        row.item.toLowerCase().includes(q) ||
        row.value.toLowerCase().includes(q) ||
        row.note.toLowerCase().includes(q) ||
        (enRow
          ? enRow.item.toLowerCase().includes(q) ||
            enRow.value.toLowerCase().includes(q) ||
            enRow.note.toLowerCase().includes(q)
          : false)
      );
    });
  }, [numberFacts, sheetQuery, sheetCat]);

  const filteredAcronyms = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    const enList = getGaAcronymFacts('en');
    return acronymFacts.filter((r, idx) => {
      if (!q) return true;
      const enR = enList[idx];
      return (
        r.acronym.toLowerCase().includes(q) ||
        r.fullForm.toLowerCase().includes(q) ||
        r.oneLineContext.toLowerCase().includes(q) ||
        (enR
          ? enR.acronym.toLowerCase().includes(q) ||
            enR.fullForm.toLowerCase().includes(q) ||
            enR.oneLineContext.toLowerCase().includes(q)
          : false)
      );
    });
  }, [acronymFacts, sheetQuery]);

  const filteredReports = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    const enList = getGaReportMatrix('en');
    return reportMatrix.filter((r, idx) => {
      if (!q) return true;
      const enR = enList[idx];
      return (
        r.report.toLowerCase().includes(q) ||
        r.publisher.toLowerCase().includes(q) ||
        r.indiaStat.toLowerCase().includes(q) ||
        (enR
          ? enR.report.toLowerCase().includes(q) ||
            enR.publisher.toLowerCase().includes(q) ||
            enR.indiaStat.toLowerCase().includes(q)
          : false)
      );
    });
  }, [reportMatrix, sheetQuery]);

  const oneLinerCats = useMemo(
    () => ['All', ...Array.from(new Set(oneLinerFacts.map((x) => x.category)))],
    [oneLinerFacts]
  );

  const filteredOneLiners = useMemo(() => {
    const q = sheetQuery.trim().toLowerCase();
    const enList = getGaOneLinerFacts('en');
    return oneLinerFacts.filter((row, idx) => {
      if (sheetCat !== 'All' && row.category !== sheetCat) return false;
      if (!q) return true;
      const enR = enList[idx];
      return (
        row.prompt.toLowerCase().includes(q) ||
        row.answer.toLowerCase().includes(q) ||
        row.monthTag.toLowerCase().includes(q) ||
        (enR
          ? enR.prompt.toLowerCase().includes(q) ||
            enR.answer.toLowerCase().includes(q) ||
            enR.monthTag.toLowerCase().includes(q)
          : false)
      );
    });
  }, [oneLinerFacts, sheetQuery, sheetCat]);

  const pibSelectedMonth = pibById[pibMonthId] ?? pibMonths[0];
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
    const enMonths = getGaPibMonths('en');
    if (q) {
      const out: { month: GaPibMonth; item: GaPibItem }[] = [];
      for (let mi = 0; mi < pibMonths.length; mi++) {
        const m = pibMonths[mi];
        const enM = enMonths[mi];
        for (let ii = 0; ii < m.items.length; ii++) {
          const item = m.items[ii];
          const enItem = enM?.items[ii];
          if (effectivePibCategory !== 'All' && item.category !== effectivePibCategory) continue;
          const hay = [
            item.title,
            item.headline,
            item.ministry,
            item.category,
            item.examAngle,
            item.trap ?? '',
            ...item.keyPoints,
            ...(enItem
              ? [
                  enItem.title,
                  enItem.headline,
                  enItem.ministry,
                  enItem.examAngle,
                  enItem.trap ?? '',
                  ...enItem.keyPoints,
                ]
              : []),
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
  }, [pibMonths, pibQuery, effectivePibCategory, pibSelectedMonth]);

  const pibFilteredWatch = useMemo(() => {
    const q = pibQuery.trim().toLowerCase();
    const enMonths = getGaPibMonths('en');
    const out: { month: GaPibMonth; watch: GaPibWatchItem }[] = [];
    for (let mi = 0; mi < pibMonths.length; mi++) {
      const m = pibMonths[mi];
      const enM = enMonths[mi];
      if (!q && m.id !== pibSelectedMonth.id) continue;
      const wList = m.watchlist ?? [];
      for (let wi = 0; wi < wList.length; wi++) {
        const w = wList[wi];
        const enW = enM?.watchlist?.[wi];
        if (q) {
          const hay = [
            w.title,
            w.stream,
            w.whyItMatters,
            w.watchFor,
            w.examNote ?? '',
            w.expectedWindow,
            ...(enW
              ? [enW.title, enW.stream, enW.whyItMatters, enW.watchFor, enW.examNote ?? '']
              : []),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) continue;
        }
        out.push({ month: m, watch: w });
      }
    }
    return out;
  }, [pibMonths, pibQuery, effectivePibCategory, pibSelectedMonth]);

  const pibResultCount = pibFilteredItems.length + pibFilteredWatch.length;

  const wrongQuestions = useMemo(
    () =>
      questions.filter((q) => {
        const a = study.attemptsByQuestion[q.id];
        return a && a.chosenIndex !== null && !a.isCorrect;
      }).sort((a, b) =>
        (study.attemptsByQuestion[b.id]?.answeredAt ?? '').localeCompare(
          study.attemptsByQuestion[a.id]?.answeredAt ?? ''
        )
      ),
    [questions, study.attemptsByQuestion]
  );

  // Active CBT Quiz view
  if (session) {
    const q = session.questions[qIdx];
    if (!q) return null;
    const meta = pillarMap[q.pillar];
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
    const exQ = (t: string) => maybeEx(t, { seen: qSeen });

    const gaScaleStyle = {
      '--ga-zoom': READER_SCALE_META[scale].zoom,
    } as React.CSSProperties;

    return (
      <div className={`ga-quiz-shell ${isHi ? 'ga-lang-hi' : ''}`} style={gaScaleStyle}>
        <div className="ga-quiz-topbar">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSession(null)}>
            <ArrowLeft size={15} /> {isHi ? 'GA डेस्क पर वापस' : 'Back to GA Desk'}
          </button>
          <div className="ga-quiz-headmeta">
            <strong>{session.title}</strong>
            <span className="tabular">
              {isHi
                ? `प्रश्न ${qIdx + 1}/${session.questions.length} · ${answeredCount} उत्तरित · −⅓ ऋणात्मक`
                : `Q${qIdx + 1}/${session.questions.length} · ${answeredCount} answered · −⅓ negative`}
            </span>
          </div>
          <div className="ga-quiz-right">
            {renderLangToggle()}
            <FontScaleControl scale={scale} onChange={setScale} />
            {!submitted && remainingSec !== null ? (
              <span className={`ga-timer tabular ${remainingSec <= 120 ? 'urgent' : ''}`}>
                <Clock size={13} /> {fmtClock(remainingSec)}
              </span>
            ) : null}
            {!submitted ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={finalizeQuiz}>
                {ui.actions.submitTest}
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
                  {quizSummary.netMarks} / {quizSummary.total} {ui.labels.netScore}
                </div>
                <div className="ga-score-sub">
                  {isHi
                    ? `सटीकता ${quizSummary.accuracyPct}% · समय ${fmtClock(elapsedSec)} · प्रति गलत उत्तर −⅓ कटौती`
                    : `Accuracy ${quizSummary.accuracyPct}% · Time ${fmtClock(elapsedSec)} · Penalty −⅓ per wrong`}
                </div>
              </div>
              <div className="ga-score-chips">
                <span className="ga-chip ok">+{quizSummary.correct} {ui.labels.right}</span>
                <span className="ga-chip bad">−{quizSummary.negativeMarks.toFixed(2)} ({quizSummary.wrong} {ui.labels.wrong})</span>
                <span className="ga-chip neutral">{quizSummary.skipped} {ui.labels.skipped}</span>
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
                <span className="ga-badge">{formatLabel(q.format, lang)}</span>
                {q.negativeStem ? (
                  <span className="ga-badge neg">
                    <AlertTriangle size={12} /> {ui.labels.negativeStem}
                  </span>
                ) : null}
                <div className="ga-q-actions">
                  <button
                    type="button"
                    className={`ga-icon-toggle ${marked.has(q.id) ? 'gold' : ''}`}
                    title={isHi ? 'समीक्षा के लिए चिह्नित करें' : 'Mark for review'}
                    onClick={() =>
                      setMarked((prev) => {
                        const n = new Set(prev);
                        if (n.has(q.id)) n.delete(q.id);
                        else n.add(q.id);
                        return n;
                      })
                    }
                  >
                    <Flag size={14} /> {marked.has(q.id) ? (isHi ? 'चिह्नित' : 'Marked') : (isHi ? 'चिह्नित करें' : 'Mark')}
                  </button>
                  <button
                    type="button"
                    className={`ga-icon-toggle ${bmQSet.has(q.id) ? 'active' : ''}`}
                    title={isHi ? 'प्रश्न बुकमार्क करें' : 'Bookmark question'}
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
                    <Bookmark size={14} /> {bmQSet.has(q.id) ? (isHi ? 'सहेजा गया' : 'Saved') : (isHi ? 'सहेजें' : 'Save')}
                  </button>
                </div>
              </div>

              {q.caseletPassage ? (
                <div className="ga-caselet">
                  <div className="ga-caselet-title">
                    {q.caseletTitle ?? ui.labels.caseletPassage}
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
                      <th>{q.matchListTitle?.[0] ?? ui.labels.list1}</th>
                      <th>{q.matchListTitle?.[1] ?? ui.labels.list2}</th>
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
                          ? ui.labels.correctBadge
                          : ui.labels.incorrectBadge
                        : ui.labels.skippedBadge}
                    </strong>
                    <span>{q.sourceLabel} · {ui.labels.verifiedLabel} {q.verifiedAsOf}</span>
                  </div>
                  <p>{exQ(q.explanation)}</p>
                  {q.trapNote ? (
                    <div className="ga-trap">
                      <AlertTriangle size={14} /> <span>{exQ(q.trapNote)}</span>
                    </div>
                  ) : null}
                  <button type="button" className="btn btn-dark btn-sm" onClick={openTutor}>
                    <Sparkles size={14} /> {ui.labels.askTutorDeep}
                  </button>
                </div>
              ) : null}

              <div className="ga-q-nav">
                <button type="button" className="btn btn-ghost btn-sm" disabled={qIdx === 0} onClick={() => goTo(qIdx - 1)}>
                  <ArrowLeft size={14} /> {isHi ? 'पिछला' : 'Previous'}
                </button>
                {!submitted && hasChosen && isStrict ? (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: null }))}
                  >
                    {isHi ? 'उत्तर हटाएँ' : 'Clear Response'}
                  </button>
                ) : null}
                {qIdx < session.questions.length - 1 ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => goTo(qIdx + 1)}>
                    {hasChosen || submitted ? ui.actions.nextQuestion : ui.actions.skipZero} <ArrowRight size={14} />
                  </button>
                ) : !submitted ? (
                  <button type="button" className="btn btn-primary btn-sm" onClick={finalizeQuiz}>
                    {isHi ? 'समाप्त कर स्कोर देखें' : 'Finish & Score'}
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSession(null)}>
                    {isHi ? 'समीक्षा बंद करें' : 'Exit Review'}
                  </button>
                )}
              </div>
            </div>
          </div>

          <aside className="ga-palette-card">
            <div className="ga-palette-title">{ui.labels.questionPalette}</div>
            <div className="ga-palette-legend">
              <span><i className="dot ok" /> {isHi ? 'उत्तरित' : 'Answered'}</span>
              <span><i className="dot gold" /> {isHi ? 'चिह्नित' : 'Marked'}</span>
              <span><i className="dot bad" /> {isHi ? 'गलत' : 'Wrong'}</span>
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
    <div className={`ga-wrap ${isHi ? 'ga-lang-hi' : ''}`} ref={topRef} style={gaScaleStyle}>
      {/* Hero Banner (compact, hidden inside focused Capsule Reader to avoid scrolling) */}
      {!readingCapsule ? (
        <>
          <section className="ga-hero">
            <div className="ga-hero-left">
              <div className="ga-eyebrow">
                <Landmark size={13} /> {ui.eyebrow}
              </div>
              <h2>{ui.heroTitle}</h2>
              <p>
                {isHi
                  ? `50 प्रश्न · 30 मिनट · −⅓ ऋणात्मक · ${windowLabel} (सत्यापित: ${verifiedAsOfLabel})`
                  : `50 Qs · 30m · −⅓ neg · ${windowLabel} (verified through ${verifiedAsOfLabel})`}
              </p>
            </div>
            <div className="ga-hero-right">
              {renderLangToggle()}
              <div className="ga-hero-kpis">
                <div><strong className="tabular">{readiness.readinessPct}%</strong><span>{ui.stats.readiness}</span></div>
                <div><strong className="tabular">{readiness.capsulesRead}/{readiness.capsulesTotal}</strong><span>{ui.stats.capsulesRead}</span></div>
                <div><strong className="tabular">{readiness.accuracyPct}%</strong><span>{ui.stats.accuracy}</span></div>
                <div><strong className="tabular"><Flame size={13} /> {study.gaStreak}d</strong><span>{ui.stats.streak}</span></div>
              </div>
              <div className="ga-countdown">
                <strong className="tabular">{daysToExam}d</strong>
                <span>{isHi ? '18 जन तक' : 'to 18 Jan'}</span>
              </div>
            </div>
          </section>

          {/* 5-Mode Segmented Nav + Font Size Control */}
          <div className="ga-tabs-row">
            <div className="ga-tabs">
              {(
                [
                  { id: 'command', label: ui.tabs.command },
                  { id: 'capsules', label: `${ui.tabs.capsules} (${capsules.length})` },
                  { id: 'sheets', label: `${ui.tabs.sheets} (1P+${numberFacts.length + acronymFacts.length + reportMatrix.length + oneLinerFacts.length})` },
                  { id: 'pib', label: `${ui.tabs.pib} (${GA_PIB_TOTAL_VERIFIED_ITEMS}+${GA_PIB_TOTAL_WATCH_ITEMS})` },
                  { id: 'revision', label: `${ui.tabs.revision} (${readiness.dueSrsCount})` },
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
            <div className="ga-tabs-controls">
              <FontScaleControl scale={scale} onChange={setScale} />
            </div>
          </div>
        </>
      ) : null}

      {mode === 'command' ? (
        <div className="ga-stack">
          {/* Live MPC Ticker — compact 3-metric strip collapsed by default, expand for all 6 */}
          <div className="ga-mpc-card">
            <button type="button" className="ga-mpc-head" onClick={() => setMpcOpen((v) => !v)}>
              <span className="ga-live-dot" />
              <strong>{ui.labels.liveLabel} {liveMpc.meeting} · {liveMpc.date}</strong>
              <span className="ga-mpc-src">
                {mpcOpen
                  ? liveMpc.sourceUrl
                  : isHi
                  ? 'सभी 6 दरें एवं रुख देखने के लिए क्लिक करें'
                  : 'Click for all 6 rates & stance'}
              </span>
              {mpcOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            <div className="ga-mpc-grid">
              {liveMpc.metrics.slice(0, mpcOpen ? 6 : 3).map((m) => (
                <div key={m.label} className="ga-mpc-cell">
                  <span className="lbl">{maybeEx(m.label)}</span>
                  <strong className="tabular">{m.value}</strong>
                  <span className="delta">{m.delta}</span>
                </div>
              ))}
            </div>
            {mpcOpen ? (
              <div className="ga-mpc-foot">
                {ui.labels.stanceLabel}: <strong>{liveMpc.stance}</strong> · {isHi ? 'गवर्नर' : 'Governor'}: {liveMpc.governor} · {ui.labels.nextMeeting}: {liveMpc.nextMeeting}
              </div>
            ) : null}
          </div>

          {/* Primary Action Grid */}
          <div className="ga-launch-grid">
            <button type="button" className="ga-mock-banner" onClick={() => launchQuiz('full-mock')}>
              <div>
                <span className="ga-mock-tag">{isHi ? 'प्रामाणिक पेपर I CBT' : 'AUTHENTIC PAPER I CBT'}</span>
                <h3>{isHi ? 'पूर्ण 50-प्रश्न GA मॉक टेस्ट' : 'Full 50Q GA Mock Test'}</h3>
                <p>
                  {isHi
                    ? '30:00 टाइमर · 5 विकल्प (A–E) · सख्त −⅓ ऋणात्मक · संतुलित RBI/बैंकिंग, योजनाएँ, रिपोर्ट एवं स्टैटिक'
                    : '30:00 timer · 5 options (A–E) · Strict −⅓ negative · Balanced RBI/Banking, Schemes, Reports & Static'}
                </p>
              </div>
              <span className="ga-play-circle"><Play size={20} fill="currentColor" /></span>
            </button>

            <button type="button" className="ga-action-tile" onClick={() => launchQuiz('sprint')}>
              <span className="ga-tile-icon ok"><Zap size={18} /></span>
              <strong>{ui.actions.dailySprint}</strong>
              <span>{isHi ? '9 मिनट अनुकूलित मिश्रण' : '9 min adaptive mix'}</span>
            </button>

            <button type="button" className="ga-action-tile" onClick={() => launchQuiz('statements')}>
              <span className="ga-tile-icon navy"><Layers size={18} /></span>
              <strong>{ui.actions.statementDrill}</strong>
              <span>{isHi ? 'विश्लेषणात्मक व मिलान प्रश्न' : 'Analytical & match Qs'}</span>
            </button>

            <button type="button" className="ga-action-tile" onClick={() => launchQuiz('rescue')}>
              <span className="ga-tile-icon bad"><RotateCcw size={18} /></span>
              <strong>{ui.actions.mistakeRescue}</strong>
              <span>
                {readiness.wrongCount > 0
                  ? isHi
                    ? `${readiness.wrongCount} कमज़ोर प्रश्न`
                    : `${readiness.wrongCount} weak Qs`
                  : isHi
                  ? 'वॉर्म-अप मिश्रण'
                  : 'Warm-up mix'}
              </span>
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
                <strong>{isHi ? 'अक्टू–दिस 2026 तीव्र स्प्रिंट (25 प्रश्न)' : 'Oct–Dec 2026 Tight Sprint (25Q)'}</strong>
                <span>{isHi ? '15 मिनट नवीनतम-प्रथम अभ्यास · अक्टू, नव व दिस 2026' : '15 min recency-first drill · Oct, Nov & Dec 2026'}</span>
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
                <strong>{isHi ? 'RBI परिपत्र एवं रिपोर्ट क्विज़ (20 प्रश्न)' : 'RBI Circulars & Reports Quiz (20Q)'}</strong>
                <span>{isHi ? 'मास्टर निदेश, MPC विभाजन, जुर्माना, DPI एवं FI-Index' : 'Master Directions, MPC splits, penalties, DPI & FI-Index'}</span>
              </div>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Monthly PIB Desk Promo */}
          <button type="button" className="ga-pib-promo" onClick={() => setMode('pib')}>
            <span className="ga-pib-promo-icon"><FileText size={18} /></span>
            <div className="info">
              <span className="ga-mock-tag">{ui.labels.pibBannerTag}</span>
              <strong>
                {isHi
                  ? `${GA_PIB_TOTAL_VERIFIED_ITEMS} सत्यापित PIB विज्ञप्तियाँ + ${GA_PIB_TOTAL_WATCH_ITEMS}-श्रेणी जनवरी 2027 वॉचलिस्ट`
                  : `${GA_PIB_TOTAL_VERIFIED_ITEMS} verified PIB releases + ${GA_PIB_TOTAL_WATCH_ITEMS}-stream Jan 2027 watchlist`}
              </strong>
              <span>
                {isHi
                  ? 'परीक्षा दृष्टिकोण, ट्रैप एवं स्व-परीक्षण मास्क सहित माह-वार विज्ञप्तियाँ।'
                  : 'Month-by-month releases with exam angles, traps and self-test mask.'}
              </span>
            </div>
            <ArrowRight size={18} />
          </button>

          {/* 8-Pillar ROI Grid */}
          <div>
            <div className="ga-sec-head">
              <h3>{ui.labels.pillarsTitle}</h3>
              <span>{isHi ? 'लक्षित अभ्यास शुरू करने के लिए किसी स्तंभ पर क्लिक करें' : 'Click any pillar to launch a targeted drill'}</span>
            </div>
            <div className="ga-pillar-grid">
              {pillars.map((p) => {
                const caps = capsules.filter((c) => c.pillar === p.id);
                const qs = questions.filter((q) => q.pillar === p.id);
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
                    <span className="sub">
                      {isHi
                        ? `${caps.length} नोट्स · ${qs.length} प्रश्न · ${pct}%`
                        : `${caps.length} notes · ${qs.length} Qs · ${pct}%`}
                    </span>
                    <div className="ga-bar"><div style={{ width: `${pct}%`, background: p.color }} /></div>
                  </button>
                );
              })}
            </div>
          </div>

          {study.mockHistory.length > 0 ? (
            <div>
              <div className="ga-sec-head">
                <h3>{ui.labels.recentMocks}</h3>
                <span>{isHi ? '−⅓ ऋणात्मक के बाद शुद्ध अंक' : 'Net marks after −⅓ negative'}</span>
              </div>
              <div className="ga-history-grid">
                {study.mockHistory.slice(0, 4).map((m) => (
                  <div key={m.id} className="ga-history-row">
                    <Trophy size={16} />
                    <div className="info">
                      <strong>{m.title}</strong>
                      <span>
                        {m.date} · {m.correct}✓ {m.wrong}✗ {m.skipped}— · {m.accuracyPct}% {isHi ? 'सटीकता' : 'acc'}
                      </span>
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
              <strong>{isHi ? 'त्वरित GA मेमोरी ट्रिक या व्याख्या चाहिए?' : 'Need a quick GA mnemonic or explanation?'}</strong>
              <span>{isHi ? 'किसी भी परिपत्र, योजना या अवधारणा के लिए AI ट्यूटर खोलें' : 'Open Ask AI Tutor for any circular, scheme or concept'}</span>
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
                placeholder={ui.labels.searchCapsules}
              />
              {capSearch ? (
                <button type="button" onClick={() => setCapSearch('')}><X size={14} /></button>
              ) : null}
            </div>

            <select
              className="ga-select"
              value={windowFilter}
              onChange={(e) => setWindowFilter(e.target.value as GaRecencyWindow | 'all')}
              aria-label={isHi ? 'समय-सीमा फ़िल्टर' : 'Filter by recency window'}
            >
              <option value="all">{isHi ? 'सभी दायरे' : 'All Windows'}</option>
              <option value="rolling_6_months">{isHi ? '6-माह दायरा' : '6-Mo CA'}</option>
              <option value="rolling_4_months">{isHi ? '4-माह समसामयिकी' : '4-Mo CA'}</option>
              <option value="evergreen_policy">{isHi ? 'सदाबहार नीति' : 'Evergreen'}</option>
            </select>

            <div className="ga-status-switch" role="group" aria-label={isHi ? 'पठन स्थिति फ़िल्टर' : 'Filter by read status'}>
              {(
                [
                  { id: 'all', label: ui.actions.allPillars },
                  { id: 'unread', label: isHi ? 'अपठित' : 'Unread' },
                  { id: 'saved', label: `${isHi ? 'सहेजे' : 'Saved'} (${bmCapSet.size})` },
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
              {ui.actions.allPillars} ({capsules.length})
            </button>
            {pillars.map((p) => (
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
              {filteredCapsules.length} {isHi ? 'परिणाम' : 'shown'}
            </span>
          </div>

          {/* 3-Column Desktop Card Grid (matches mobile capsule cards — zero cramped scrolling list) */}
          {filteredCapsules.length > 0 ? (
            <div className="ga-cap-grid">
              {filteredCapsules.map((c) => {
                const meta = pillarMap[c.pillar];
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
                          {meta.shortLabel} · {getMonthLabel(c.monthBucket, lang)}
                        </span>
                        <span className="ga-cap-icons">
                          {isSaved ? <Bookmark size={13} className="saved-ico" /> : null}
                          {isRead ? <CheckCircle2 size={14} className="read-ok" /> : null}
                        </span>
                      </div>
                      <strong>{c.title}</strong>
                      <p>{c.tagline}</p>
                      <span className="ga-cap-hook">{isHi ? 'हुक:' : 'Hook:'} {c.memoryHook}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="ga-box">
              <p style={{ margin: 0 }}>{ui.labels.noMatchCapsules}</p>
            </div>
          )}
        </div>
      ) : null}

      {mode === 'capsules' && activeCapsule ? (() => {
        const meta = pillarMap[activeCapsule.pillar];
        const isRead = readSet.has(activeCapsule.id);
        const isSaved = bmCapSet.has(activeCapsule.id);
        const capSeen = new Set<string>();
        const ex = (t: string) => maybeEx(t, { seen: capSeen });
        const overviewText = getGaCapsuleOverview(activeCapsule.id, lang, activeCapsule.overview);
        return (
          <div className="ga-reader-full">
            <div className="ga-reader-dock">
              <button type="button" className="btn btn-ghost btn-sm" onClick={closeCapsule}>
                <ArrowLeft size={15} /> {isHi ? (capsuleReturnMode === 'revision' ? 'रिवीज़न पर वापस' : 'कैप्सूल पर वापस') : `Back to ${capsuleReturnMode === 'revision' ? 'Revise' : 'Capsules'}`}
              </button>
              <span className="ga-reader-dock-meta tabular">
                {meta.shortLabel} · {getMonthLabel(activeCapsule.monthBucket, lang)}
                {activeCapIdx >= 0 ? ` · ${activeCapIdx + 1}/${navList.length}` : ''}
              </span>
              <div className="ga-reader-btns">
                {renderLangToggle()}
                <FontScaleControl scale={scale} onChange={setScale} />
                <button
                  type="button"
                  className={`btn btn-sm ${recallMode ? 'btn-dark' : 'btn-ghost'}`}
                  onClick={() => setRecallMode((v) => !v)}
                >
                  {recallMode ? <EyeOff size={14} /> : <Eye size={14} />}
                  {recallMode ? (isHi ? 'स्मरण मोड चालू' : 'Recall ON') : (isHi ? 'तथ्य छिपाएँ' : 'Mask Facts')}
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
                  <Bookmark size={14} /> {isSaved ? (isHi ? 'सहेजा गया' : 'Saved') : (isHi ? 'सहेजें' : 'Save')}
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
                  <CheckCircle2 size={14} /> {isRead ? ui.actions.completed : ui.actions.markRead}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => launchQuiz('pillar', activeCapsule.pillar)}
                >
                  <Play size={13} fill="currentColor" /> {ui.actions.testPillar} {meta.shortLabel}
                </button>
              </div>
            </div>

            <article className="ga-reader-pane">
              <div className="ga-reader-head">
                <div>
                  <span className="ga-badge" style={{ background: meta.softBg, color: meta.color, borderColor: meta.border }}>
                    {meta.shortLabel} · {getMonthLabel(activeCapsule.monthBucket, lang)}
                  </span>{' '}
                  <span className="ga-badge gold">
                    {recencyWindowLabel(resolveRecencyWindow(activeCapsule), lang)}
                  </span>
                  {activeCapsule.unitId ? (
                    <>
                      {' '}
                      <span className="ga-badge">{ui.labels.unitPrefix} {activeCapsule.unitId}</span>
                    </>
                  ) : null}
                  <span className="ga-reader-src">
                    {ui.labels.verifiedLabel} {activeCapsule.verifiedAsOf} · {activeCapsule.sourceLabel}
                  </span>
                  <h3>{ex(activeCapsule.title)}</h3>
                  <p>{ex(activeCapsule.tagline)}</p>
                </div>
              </div>

                {overviewText ? (
                  <div className="ga-overview-box">
                    <h4><BookOpen size={15} /> {ui.labels.aboutTopic}</h4>
                    <p>{ex(overviewText)}</p>
                  </div>
                ) : null}

                <GaDiagramWeb capsuleId={activeCapsule.id} lang={lang} />

                {activeCapsule.rbiLens ? (
                  <div className="ga-box">
                    <h4><Landmark size={15} /> {ui.labels.rbi3Lens}</h4>
                    <div className="ga-kv"><span>{ui.labels.whatChanged}</span><p>{ex(activeCapsule.rbiLens.whatChanged)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.whyItMatters}</span><p>{ex(activeCapsule.rbiLens.whyItMatters)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.whoIsAffected}</span><p>{ex(activeCapsule.rbiLens.whoIsAffected)}</p></div>
                  </div>
                ) : null}

                {activeCapsule.schemeCard ? (
                  <div className="ga-box amber">
                    <h4><FileText size={15} /> {ui.labels.schemeCard}</h4>
                    <div className="ga-kv"><span>{ui.labels.launchPeriod}</span><p>{recallMode && !revealed.has('sc-l') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-l')}>{ui.actions.tapToReveal}</button> : ex(activeCapsule.schemeCard.launchYear)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.ministry}</span><p>{recallMode && !revealed.has('sc-m') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-m')}>{ui.actions.tapToReveal}</button> : ex(activeCapsule.schemeCard.ministry)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.objective}</span><p>{ex(activeCapsule.schemeCard.objective)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.limitTarget}</span><p>{recallMode && !revealed.has('sc-t') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-t')}>{ui.actions.tapToReveal}</button> : ex(activeCapsule.schemeCard.limitOrTarget)}</p></div>
                    {activeCapsule.schemeCard.outlay ? <div className="ga-kv"><span>{ui.labels.outlay}</span><p>{recallMode && !revealed.has('sc-o') ? <button className="ga-mask-pill" onClick={() => toggleReveal('sc-o')}>{ui.actions.tapToReveal}</button> : ex(activeCapsule.schemeCard.outlay)}</p></div> : null}
                    {activeCapsule.schemeCard.tenure ? <div className="ga-kv"><span>{ui.labels.tenure}</span><p>{ex(activeCapsule.schemeCard.tenure)}</p></div> : null}
                    {activeCapsule.schemeCard.eligibility ? <div className="ga-kv"><span>{ui.labels.eligibility}</span><p>{ex(activeCapsule.schemeCard.eligibility)}</p></div> : null}
                    {activeCapsule.schemeCard.subsidyOrRatio ? <div className="ga-kv"><span>{ui.labels.subsidyRatio}</span><p>{ex(activeCapsule.schemeCard.subsidyOrRatio)}</p></div> : null}
                    {activeCapsule.schemeCard.implementingAgency ? <div className="ga-kv"><span>{ui.labels.implementingAgency}</span><p>{ex(activeCapsule.schemeCard.implementingAgency)}</p></div> : null}
                    {activeCapsule.schemeCard.recentUpdate ? <div className="ga-kv"><span>{ui.labels.recentUpdate}</span><p>{ex(activeCapsule.schemeCard.recentUpdate)}</p></div> : null}
                  </div>
                ) : null}

                {activeCapsule.reportCard ? (
                  <div className="ga-box blue">
                    <h4><ShieldCheck size={15} /> {ui.labels.reportProfile}</h4>
                    <div className="ga-kv"><span>{ui.labels.publisher}</span><p>{recallMode && !revealed.has('rp-p') ? <button className="ga-mask-pill" onClick={() => toggleReveal('rp-p')}>{ui.actions.tapToReveal}</button> : ex(activeCapsule.reportCard.publisher)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.frequency}</span><p>{ex(activeCapsule.reportCard.frequency)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.themeScope}</span><p>{ex(activeCapsule.reportCard.themeOrScope)}</p></div>
                    <div className="ga-kv"><span>{ui.labels.indiaHeadline}</span><p>{recallMode && !revealed.has('rp-s') ? <button className="ga-mask-pill" onClick={() => toggleReveal('rp-s')}>{ui.actions.tapToReveal}</button> : ex(activeCapsule.reportCard.indiaRankOrKeyStat)}</p></div>
                    {activeCapsule.reportCard.topCountryOrBenchmark ? <div className="ga-kv"><span>{ui.labels.benchmark}</span><p>{ex(activeCapsule.reportCard.topCountryOrBenchmark)}</p></div> : null}
                  </div>
                ) : null}

                {activeCapsule.recallPairs?.length ? (
                  <div className="ga-box">
                    <h4><Sparkles size={15} /> {ui.labels.mustRecallNumbers}</h4>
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
                            <strong className="tabular">{hidden ? ui.actions.tapToReveal : ex(pair.value)}</strong>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="ga-box">
                  <h4><CheckCircle2 size={15} /> {ui.labels.highYieldFacts}</h4>
                  <ul className="ga-facts">
                    {activeCapsule.keyFacts.map((f, idx) => (
                      <li key={idx}>{ex(f)}</li>
                    ))}
                  </ul>
                </div>

                {activeCapsule.examTraps?.length ? (
                  <div className="ga-box crimson">
                    <h4><AlertTriangle size={15} /> {ui.labels.examinerTraps}</h4>
                    <ul className="ga-facts">
                      {activeCapsule.examTraps.map((t, idx) => (
                        <li key={idx}>{ex(t)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {activeCapsule.paper2Utility ? (
                  <div className="ga-paper2-box">
                    <h4><FileText size={15} /> {ui.labels.paper2Utility}</h4>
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
                    <span>{ui.labels.memoryHook}</span>
                    <strong>{ex(activeCapsule.memoryHook)}</strong>
                  </div>
                </div>

                <div className="ga-box">
                  <h4>{ui.labels.quickNote}</h4>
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
                    placeholder={ui.labels.notePlaceholder}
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
                    <ArrowLeft size={14} /> {prevCapsule ? prevCapsule.title : ui.actions.startLabel}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={!nextCapsule}
                    onClick={() => nextCapsule && openCapsule(nextCapsule.id, capsuleReturnMode)}
                  >
                    {nextCapsule ? nextCapsule.title : ui.actions.endLabel} <ArrowRight size={14} />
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
                {isHi ? '1-पृष्ठ शीट' : '1-Page Sheet'}
              </button>
              <button type="button" className={sheet === 'numbers' ? 'active' : ''} onClick={() => { setSheet('numbers'); setSheetQuery(''); setSheetCat('All'); setSheetRevealed(new Set()); }}>
                {ui.labels.numbersSheetTab} ({numberFacts.length})
              </button>
              <button type="button" className={sheet === 'acronyms' ? 'active' : ''} onClick={() => { setSheet('acronyms'); setSheetQuery(''); setSheetRevealed(new Set()); }}>
                {ui.labels.acronymsSheetTab} ({acronymFacts.length})
              </button>
              <button type="button" className={sheet === 'reports' ? 'active' : ''} onClick={() => { setSheet('reports'); setSheetQuery(''); setSheetRevealed(new Set()); }}>
                {ui.labels.reportsSheetTab} ({reportMatrix.length})
              </button>
              <button type="button" className={sheet === 'oneliners' ? 'active' : ''} onClick={() => { setSheet('oneliners'); setSheetQuery(''); setSheetCat('All'); setSheetRevealed(new Set()); }}>
                {ui.labels.oneLinersSheetTab} ({oneLinerFacts.length})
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
                    ? ui.labels.searchNumbers
                    : sheet === 'acronyms'
                    ? ui.labels.searchAcronyms
                    : sheet === 'oneliners'
                    ? ui.labels.searchOneLiners
                    : sheet === 'master'
                    ? ui.labels.searchCheat
                    : ui.labels.searchReports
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
              {sheetMask ? ui.actions.masked : (isHi ? 'स्व-परीक्षण मोड' : 'Self-Test Mode')}
            </button>
          </div>

          {sheet === 'master' ? (
            <div className="ga-stack">
              <div className="ga-cheatsheet-hero">
                <div>
                  <span className="ga-mock-tag">
                    {isHi
                      ? `सत्यापित ${eliteCheatSheet.verifiedAsOf} · लक्ष्य ${eliteCheatSheet.examTarget}`
                      : `VERIFIED ${eliteCheatSheet.verifiedAsOf.toUpperCase()} · TARGET ${eliteCheatSheet.examTarget.toUpperCase()}`}
                  </span>
                  <h3>{eliteCheatSheet.title}</h3>
                  <p>
                    {isHi
                      ? 'अंतिम-चरण त्वरित रिवीज़न शीट: MPC, प्रमुख अधिनियम, RBI 2026 आँकड़े, बजट FY27, FTA एवं वैश्विक सूचकांक।'
                      : 'Last-mile rapid revision sheet covering MPC, core statutes, RBI 2026 numbers, Budget FY27, FTAs & global indices.'}
                  </p>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
                  {isHi ? 'प्रिंट / PDF सहेजें' : 'Print / Save PDF'}
                </button>
              </div>
              <div className="ga-cheatsheet-grid">
                {eliteCheatSheet.sections.filter((sec) => {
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
                    {getSheetCatLabel(cat, lang)}
                  </button>
                ))}
              </div>
              <div className="ga-table-wrap">
                <table className="ga-data-table">
                  <thead>
                    <tr>
                      <th>{isHi ? 'श्रेणी' : 'Category'}</th>
                      <th>{isHi ? 'संकेतक / पहचान पत्र' : 'Metric / Identifier'}</th>
                      <th>{isHi ? 'सटीक मान' : 'Exact Value'}</th>
                      <th>{isHi ? 'परीक्षा नोट' : 'Exam Note'}</th>
                      <th>{ui.labels.verifiedLabel}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredNumbers.map((row) => {
                      const hidden = sheetMask && !sheetRevealed.has(row.id);
                      return (
                        <tr key={row.id} onClick={() => sheetMask && toggleSheetReveal(row.id)} className={sheetMask ? 'clickable' : ''}>
                          <td><span className="ga-badge">{getSheetCatLabel(row.category, lang)}</span></td>
                          <td><strong>{maybeEx(row.item)}</strong></td>
                          <td>
                            <span className={`ga-val-pill tabular ${hidden ? 'masked' : ''}`}>
                              {hidden ? (isHi ? 'देखें?' : 'Reveal?') : row.value}
                            </span>
                          </td>
                          <td>{hidden ? <span className="dim">{ui.labels.tapNoteValue}</span> : maybeEx(row.note)}</td>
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
                    <p className={hidden ? 'masked-txt' : ''}>{hidden ? ui.labels.tapFullForm : row.fullForm}</p>
                    <span className="ctx">{hidden ? ui.labels.contextHidden : maybeEx(row.oneLineContext)}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {sheet === 'reports' ? (
            <div className="ga-table-wrap">
              <table className="ga-data-table">
                <thead>
                  <tr>
                    <th>{isHi ? 'रिपोर्ट / सूचकांक' : 'Report / Index'}</th>
                    <th>{ui.labels.publisher}</th>
                    <th>{ui.labels.frequency}</th>
                    <th>{ui.labels.indiaHeadline}</th>
                    <th>{isHi ? 'वर्ष' : 'Year'}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((row) => {
                    const hidden = sheetMask && !sheetRevealed.has(row.id);
                    return (
                      <tr key={row.id} onClick={() => sheetMask && toggleSheetReveal(row.id)} className={sheetMask ? 'clickable' : ''}>
                        <td><strong>{maybeEx(row.report)}</strong></td>
                        <td>{hidden ? <span className="ga-val-pill masked">{isHi ? 'देखें?' : 'Reveal?'}</span> : maybeEx(row.publisher)}</td>
                        <td>{row.frequency}</td>
                        <td>{hidden ? <span className="ga-val-pill masked">{isHi ? 'देखें?' : 'Reveal?'}</span> : <strong className="ok-txt">{maybeEx(row.indiaStat)}</strong>}</td>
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
                    {getSheetCatLabel(cat, lang)}
                  </button>
                ))}
              </div>
              <div className="ga-table-wrap">
                <table className="ga-data-table">
                  <thead>
                    <tr>
                      <th>{isHi ? 'श्रेणी' : 'Category'}</th>
                      <th>{isHi ? 'त्वरित प्रश्न' : 'Rapid Prompt'}</th>
                      <th>{isHi ? 'उत्तर' : 'Answer'}</th>
                      <th>{isHi ? 'टैग' : 'Tag'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOneLiners.map((row) => {
                      const hidden = sheetMask && !sheetRevealed.has(row.id);
                      return (
                        <tr key={row.id} onClick={() => sheetMask && toggleSheetReveal(row.id)} className={sheetMask ? 'clickable' : ''}>
                          <td><span className="ga-badge">{getSheetCatLabel(row.category, lang)}</span></td>
                          <td><strong>{maybeEx(row.prompt)}</strong></td>
                          <td>
                            <span className={`ga-val-pill wrap ${hidden ? 'masked' : ''}`}>
                              {hidden ? (isHi ? 'देखें?' : 'Reveal?') : maybeEx(row.answer)}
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
              <span className="tag">{ui.labels.pibBannerTag}</span>
              <h3>{ui.labels.pibBannerTitle}</h3>
              <p>
                {isHi
                  ? `जुलाई–दिसम्बर 2026 के लिए छह सत्यापित मासिक PIB डेस्क एवं स्पष्ट रूप से चिह्नित जनवरी 2027 वॉचलिस्ट। प्रत्येक विज्ञप्ति में मंत्रालय, सटीक आँकड़े, परीक्षा दृष्टिकोण और परीक्षक ट्रैप शामिल हैं — सत्यापित: ${verifiedAsOfLabel}।`
                  : `Six verified monthly PIB desks (Jul–Dec 2026) plus a clearly flagged January 2027 watchlist. Every release carries the ministry, exact numbers, exam angle and the trap examiners set — verified through ${verifiedAsOfLabel}.`}
              </p>
            </div>
            <div className="ga-pib-stats">
              <div><strong>{GA_PIB_TOTAL_VERIFIED_ITEMS}</strong><span>{ui.stats.verified}</span></div>
              <div><strong>{GA_PIB_TOTAL_WATCH_ITEMS}</strong><span>{ui.stats.janWatch}</span></div>
              <div><strong>{pibMonths.length}</strong><span>{ui.stats.months}</span></div>
            </div>
          </section>

          <div className="ga-pib-month-grid">
            {pibMonths.map((m) => {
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
                      ? `${m.items.length} ${ui.labels.releasesWord}`
                      : `${m.watchlist?.length ?? 0} ${ui.labels.watchWord}`}
                  </span>
                  <span className={`ga-pib-status ${m.status}`}>
                    {m.status === 'verified' ? ui.labels.verifiedLabel : ui.labels.pendingLabel}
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
                placeholder={ui.labels.searchPib}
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
              {pibMask ? ui.actions.masked : (isHi ? 'स्व-परीक्षण मोड' : 'Self-Test Mode')}
            </button>
          </div>

          {pibAvailableCats.length > 0 ? (
            <div className="ga-chip-strip">
              <button
                type="button"
                className={`ga-filter-chip ${effectivePibCategory === 'All' ? 'active' : ''}`}
                onClick={() => setPibCategory('All')}
              >
                {getPibCategoryLabel('All', lang)}
              </button>
              {pibAvailableCats.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`ga-filter-chip ${effectivePibCategory === cat ? 'active' : ''}`}
                  onClick={() => setPibCategory(cat)}
                >
                  {getPibCategoryLabel(cat, lang)}
                </button>
              ))}
            </div>
          ) : null}

          {pibQueryActive ? (
            <div className="ga-pib-result-count">
              <span>
                <strong>{pibResultCount}</strong>{' '}
                {isHi
                  ? `${ui.labels.matchWord} ${ui.labels.acrossAllPib} “${pibQuery.trim()}”`
                  : `match${pibResultCount === 1 ? '' : 'es'} across all PIB months for “${pibQuery.trim()}”`}
              </span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPibQuery('')}>
                {ui.actions.monthlyView}
              </button>
            </div>
          ) : (
            <div className="ga-pib-monthhead">
              <div>
                <div className="ga-pib-monthhead-top">
                  <h3>{pibSelectedMonth.label}</h3>
                  <span className={`ga-pib-status ${pibSelectedMonth.status}`}>
                    {pibSelectedMonth.status === 'verified' ? ui.labels.verifiedReleases : ui.labels.watchlistPending}
                  </span>
                </div>
                <p>{maybeEx(pibSelectedMonth.summary)}</p>
                <span className="ga-pib-window">
                  {pibSelectedMonth.windowLabel} · {maybeEx(pibSelectedMonth.sourceLabel)} ·{' '}
                  {pibSelectedMonth.status === 'verified'
                    ? `${ui.labels.verifiedLabel} ${isHi ? verifiedAsOfLabel : pibSelectedMonth.verifiedAsOf}`
                    : isHi ? verifiedAsOfLabel : pibSelectedMonth.verifiedAsOf}
                </span>
              </div>
              {pibSelectedMonth.items.length > 0 ? (
                <div className="ga-pib-month-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPibOpen(new Set(pibSelectedMonth.items.map((it) => it.id)))}
                  >
                    {ui.actions.expandAll}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPibOpen(new Set())}
                  >
                    {ui.actions.collapseAll}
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
                const ex = (t: string) => maybeEx(t, { seen });
                return (
                  <article key={w.id} className="ga-pib-watch-card">
                    <div className="ga-pib-meta">
                      <span className="ga-badge gold">{ui.labels.watchlistNoFacts}</span>
                      <span className="ga-pib-ministry">{ex(w.expectedWindow)}</span>
                    </div>
                    <strong>{ex(w.title)}</strong>
                    <span className="ga-pib-stream">{ex(w.stream)}</span>
                    {hidden ? (
                      <button type="button" className="ga-pib-mask-box" onClick={() => togglePibReveal(w.id)}>
                        <EyeOff size={14} /> {ui.actions.tapToRevealWatch}
                      </button>
                    ) : (
                      <>
                        <p><strong>{ui.labels.whyMattersInline}</strong> {ex(w.whyItMatters)}</p>
                        <p><strong>{ui.labels.watchFor}</strong> {ex(w.watchFor)}</p>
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
                const ex = (t: string) => maybeEx(t, { seen });
                return (
                  <article key={item.id} className={`ga-pib-card ${open ? 'open' : ''}`}>
                    <button type="button" className="ga-pib-card-head" onClick={() => togglePibOpen(item.id)}>
                      <div className="ga-pib-meta">
                        <span className="ga-pib-date">{item.dateLabel}</span>
                        <span className="ga-badge">{getPibCategoryLabel(item.category, lang)}</span>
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
                            <EyeOff size={14} /> {ui.actions.tapToRevealAll}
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
                              <strong>{ui.labels.examAngle}</strong>
                              <p>{ex(item.examAngle)}</p>
                            </div>
                            {item.trap ? (
                              <div className="ga-pib-trap">
                                <AlertTriangle size={14} />
                                <span><strong>{ui.labels.examTrap}</strong> {ex(item.trap)}</span>
                              </div>
                            ) : null}
                            <div className="ga-pib-source">
                              {item.sourceLabel ?? month.sourceLabel} · {isHi ? verifiedAsOfLabel : month.verifiedAsOf}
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
                  {ui.labels.uncatWatchNote} “{getPibCategoryLabel(effectivePibCategory, lang)}”
                </p>
              ) : null}
              {pibFilteredWatch.map(({ month, watch }) => {
                const hidden = pibMask && !pibRevealed.has(watch.id);
                const seen = new Set<string>();
                const ex = (t: string) => maybeEx(t, { seen });
                return (
                  <article key={watch.id} className="ga-pib-watch-card">
                    <div className="ga-pib-meta">
                      <span className="ga-badge gold">{isHi ? `वॉचलिस्ट · ${month.shortLabel}` : `Watchlist · ${month.shortLabel}`}</span>
                      <span className="ga-pib-ministry">{ex(watch.expectedWindow)}</span>
                    </div>
                    <strong>{ex(watch.title)}</strong>
                    <span className="ga-pib-stream">{ex(watch.stream)}</span>
                    {hidden ? (
                      <button type="button" className="ga-pib-mask-box" onClick={() => togglePibReveal(watch.id)}>
                        <EyeOff size={14} /> {ui.actions.tapToRevealWatch}
                      </button>
                    ) : (
                      <>
                        <p><strong>{ui.labels.whyMattersInline}</strong> {ex(watch.whyItMatters)}</p>
                        <p><strong>{ui.labels.watchFor}</strong> {ex(watch.watchFor)}</p>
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
              <p style={{ margin: 0 }}>{ui.labels.emptyPib}</p>
            </div>
          ) : null}
        </div>
      ) : null}

      {mode === 'revision' ? (
        <div className="ga-stack">
          <div className="ga-rev-grid">
            <button type="button" className="ga-mock-banner" onClick={() => launchQuiz('srs')}>
              <div>
                <span className="ga-mock-tag">{isHi ? 'लीटनर स्पेस्ड रिपिटीशन' : 'LEITNER SPACED REPETITION'}</span>
                <h3>{ui.actions.srsDue} ({readiness.dueSrsCount} {ui.labels.questionsWord})</h3>
                <p>{isHi ? '1 दिन → 3 दिन → 7 दिन अंतराल। नए प्रश्न जोड़ने से पहले देय प्रश्नों को पूरा करें।' : '1d → 3d → 7d intervals. Clear due recalls before adding new items.'}</p>
              </div>
              <span className="ga-play-circle"><CalendarClock size={20} /></span>
            </button>
            <div className="ga-action-tile static">
              <span className="ga-tile-icon bad"><AlertTriangle size={18} /></span>
              <strong>{wrongQuestions.length} {ui.stats.mistakes}</strong>
              <span>{isHi ? 'गलती लॉग' : 'Mistake Log'}</span>
            </div>
            <div className="ga-action-tile static">
              <span className="ga-tile-icon gold"><Bookmark size={18} /></span>
              <strong>{savedQuestionsCount + bmCapSet.size} {isHi ? 'सहेजे' : 'Saved'}</strong>
              <span>{isHi ? 'प्रश्न + कैप्सूल' : 'Qs + Capsules'}</span>
            </div>
            <div className="ga-action-tile static">
              <span className="ga-tile-icon ok"><BookOpen size={18} /></span>
              <strong>{readiness.capsulesRead} {ui.labels.readStatusRead}</strong>
              <span>{isHi ? `कुल ${readiness.capsulesTotal} नोट्स में से` : `of ${readiness.capsulesTotal} notes`}</span>
            </div>
          </div>

          {wrongQuestions.length > 0 ? (
            <div>
              <div className="ga-sec-head">
                <h3>{isHi ? 'हालिया गलती लॉग' : 'Recent Mistake Log'}</h3>
                <button type="button" className="ga-text-link" onClick={() => launchQuiz('rescue')}>
                  {isHi ? 'सभी सुधारें →' : 'Rescue All →'}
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
              <h3>{isHi ? `परीक्षा अवधि (${windowLabel})` : `Exam Window (${windowLabel})`}</h3>
              <span>{isHi ? `सत्यापित: ${verifiedAsOfLabel} · पढ़ने के लिए कार्ड पर क्लिक करें` : `Verified through ${verifiedAsOfLabel} · Click card to read`}</span>
            </div>
            <div className="ga-chip-strip" style={{ marginBottom: 10 }}>
              {(['All', ...MONTH_ORDER] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`ga-filter-chip ${revMonth === m ? 'active' : ''}`}
                  onClick={() => setRevMonth(m)}
                >
                  {getMonthLabel(m, lang)}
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
                  {isHi ? `क्विज़: ${getMonthLabel(revMonth, lang)} →` : `Quiz ${revMonth} →`}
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
                      <span className="ga-badge gold">{getMonthLabel(cap.monthBucket, lang)}</span>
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
