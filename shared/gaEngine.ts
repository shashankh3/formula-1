import {
  GA_PILLARS_HI,
  GA_QUIZ_TITLES_HI,
  GA_RECENCY_LABELS_HI,
} from './gaHindiUi';
import type { GaLang } from './gaHindiTypes';
import {
  GaAttemptEntry,
  GaMockRecord,
  GaModuleId,
  GaPillarId,
  GaPillarMeta,
  GaQuestion,
  GaRecencyWindow,
  GaScoreSummary,
  GaStudyState,
  GaUnitId,
} from './gaTypes';

export const RBI_GRADE_A_EXAM_DATE = '2027-01-18';
export const GA_WINDOW_START = '2026-07-01';
export const GA_WINDOW_VERIFIED_THROUGH = '2026-12-27';
export const GA_WINDOW_LABEL = '1 Jul 2026 – 18 Jan 2027';
export const RBI_GA_NEGATIVE_PENALTY = 1 / 3; // Official Paper I −⅓ negative marking
export const RBI_GA_MOCK_COUNT = 50;
export const RBI_GA_MOCK_SECONDS = 30 * 60; // 30 minutes sectional time

export const GA_MODULES: { id: GaModuleId; label: string; weightLabel: string; targetQs: string }[] = [
  { id: 'module-1', label: 'RBI, Banking & Financial Awareness', weightLabel: '35%–40%', targetQs: '~18–20 Qs' },
  { id: 'module-2', label: 'Indian Economy, Fiscal Policy & Schemes', weightLabel: '25%–30%', targetQs: '~12–15 Qs' },
  { id: 'module-3', label: 'National & International Current Affairs', weightLabel: '20%–25%', targetQs: '~10–12 Qs' },
  { id: 'module-4', label: 'Current-Linked Static GK', weightLabel: '10%–15%', targetQs: '~5–7 Qs' },
];

export const GA_UNITS: { id: GaUnitId; moduleId: GaModuleId; pillar: GaPillarId; title: string; defaultWindow: GaRecencyWindow }[] = [
  { id: 1, moduleId: 'module-1', pillar: 'rbi-mpc', title: 'RBI Core Mandate, Structure & Acts', defaultWindow: 'evergreen_policy' },
  { id: 2, moduleId: 'module-1', pillar: 'rbi-mpc', title: 'Monetary Policy & Liquidity Framework', defaultWindow: 'rolling_6_months' },
  { id: 3, moduleId: 'module-1', pillar: 'rbi-mpc', title: 'RBI Circulars, Master Directions & Updates', defaultWindow: 'rolling_6_months' },
  { id: 4, moduleId: 'module-1', pillar: 'banking-markets', title: 'Banking Structure, Operations & Prudential Norms', defaultWindow: 'evergreen_policy' },
  { id: 5, moduleId: 'module-1', pillar: 'payments-cbdc', title: 'Payment Systems & Digital Public Infrastructure', defaultWindow: 'rolling_6_months' },
  { id: 6, moduleId: 'module-1', pillar: 'banking-markets', title: 'Financial Markets & Regulatory Bodies', defaultWindow: 'evergreen_policy' },
  { id: 7, moduleId: 'module-2', pillar: 'budget-survey', title: 'Macroeconomic Indicators & National Income', defaultWindow: 'rolling_6_months' },
  { id: 8, moduleId: 'module-2', pillar: 'budget-survey', title: 'Union Budget, Economic Survey & Fiscal Architecture', defaultWindow: 'evergreen_policy' },
  { id: 9, moduleId: 'module-2', pillar: 'esi-intl', title: 'External Sector & International Finance', defaultWindow: 'rolling_6_months' },
  { id: 10, moduleId: 'module-2', pillar: 'govt-schemes', title: 'Central Government Schemes', defaultWindow: 'evergreen_policy' },
  { id: 11, moduleId: 'module-3', pillar: 'reports-indices', title: 'Flagship Reports, Rankings & Indices', defaultWindow: 'rolling_6_months' },
  { id: 12, moduleId: 'module-3', pillar: 'banking-markets', title: 'Banking, Corporate & Multilateral Deals', defaultWindow: 'rolling_6_months' },
  { id: 13, moduleId: 'module-3', pillar: 'esi-intl', title: 'National, State & Cabinet Affairs', defaultWindow: 'rolling_6_months' },
  { id: 14, moduleId: 'module-3', pillar: 'esi-intl', title: 'International Summits, Defence & Sci-Tech', defaultWindow: 'rolling_4_months' },
  { id: 15, moduleId: 'module-3', pillar: 'esi-intl', title: 'Appointments, Awards, Sports & Misc. News', defaultWindow: 'rolling_4_months' },
  { id: 16, moduleId: 'module-4', pillar: 'esi-intl', title: 'International Orgs & Financial Groupings', defaultWindow: 'evergreen_policy' },
  { id: 17, moduleId: 'module-4', pillar: 'banking-markets', title: 'Banking & Economic Static Anchors', defaultWindow: 'evergreen_policy' },
  { id: 18, moduleId: 'module-4', pillar: 'static-gk', title: 'Geography & Cultural Anchors (News-Linked)', defaultWindow: 'evergreen_policy' },
];

export function resolveRecencyWindow(item: {
  recencyWindow?: GaRecencyWindow;
  sourceKind: 'static' | 'current';
  pillar: GaPillarId;
}): GaRecencyWindow {
  if (item.recencyWindow) return item.recencyWindow;
  if (item.sourceKind === 'static') return 'evergreen_policy';
  if (item.pillar === 'esi-intl') return 'rolling_4_months';
  return 'rolling_6_months';
}

export function recencyWindowLabel(w: GaRecencyWindow, lang: GaLang = 'en'): string {
  if (lang === 'hi') return GA_RECENCY_LABELS_HI[w];
  switch (w) {
    case 'rolling_6_months':
      return '6-Mo Window';
    case 'rolling_4_months':
      return '4-Mo CA';
    default:
      return 'Evergreen Policy';
  }
}

export const GA_PILLARS: GaPillarMeta[] = [
  {
    id: 'rbi-mpc',
    label: 'RBI & Monetary Policy',
    shortLabel: 'RBI & MPC',
    weightPctLabel: '~18% ROI',
    priority: 'very-high',
    color: '#0B2545',
    softBg: '#EBF2FA',
    border: '#C7D8EE',
    tagline: '64th MPC Dec 2026, LAF corridor, portals, Utkarsh 2029 & circulars',
  },
  {
    id: 'banking-markets',
    label: 'Banking & Financial Markets',
    shortLabel: 'Banking',
    weightPctLabel: '~12% ROI',
    priority: 'very-high',
    color: '#133E73',
    softBg: '#EEF4FC',
    border: '#C7D8EE',
    tagline: 'Basel III, NPA/PCA, RRBs, NBFC SBR, Ombudsman & regulators',
  },
  {
    id: 'payments-cbdc',
    label: 'Payments, UPI & CBDC',
    shortLabel: 'Payments',
    weightPctLabel: '~10% ROI',
    priority: 'very-high',
    color: '#0E9F6E',
    softBg: '#E6F8F1',
    border: '#9AE6C9',
    tagline: 'UPI Lite/123Pay, Digital Rupee e₹, ULI, CKYC, RTGS & NPCI',
  },
  {
    id: 'govt-schemes',
    label: 'Government Schemes',
    shortLabel: 'Schemes',
    weightPctLabel: '~14% ROI',
    priority: 'very-high',
    color: '#B45309',
    softBg: '#FEF6DF',
    border: '#F2D070',
    tagline: '5-point cards: launch year, ministry, objective, limits & tweaks',
  },
  {
    id: 'budget-survey',
    label: 'Budget 26–27 & Survey',
    shortLabel: 'Budget',
    weightPctLabel: '~10% ROI',
    priority: 'high',
    color: '#7C3AED',
    softBg: '#F3EEFF',
    border: '#DDD0FB',
    tagline: 'Fiscal deficit 4.3%, capex ₹12.2L Cr, 16th FC & Survey FY26',
  },
  {
    id: 'reports-indices',
    label: 'Reports & Global Indices',
    shortLabel: 'Reports',
    weightPctLabel: '~12% ROI',
    priority: 'very-high',
    color: '#0369A1',
    softBg: '#E0F2FE',
    border: '#BAE6FD',
    tagline: 'RBI FSR/AR/RCF, GII, CCPI, Press Freedom, HDI & publishers',
  },
  {
    id: 'esi-intl',
    label: 'ESI, Trade & International',
    shortLabel: 'ESI & Intl',
    weightPctLabel: '~12% ROI',
    priority: 'high',
    color: '#0F766E',
    softBg: '#E6FFFA',
    border: '#99F6E4',
    tagline: 'Census 2027, FTAs, BRICS/OPEC, IMF/World Bank & current affairs',
  },
  {
    id: 'static-gk',
    label: 'Static GK (News-Linked)',
    shortLabel: 'Static GK',
    weightPctLabel: '~12% ROI',
    priority: 'medium',
    color: '#475569',
    softBg: '#F1F5F9',
    border: '#CBD5E1',
    tagline: 'Ramsar 103, UNESCO, straits, dams, GI tags, Constitution & HQs',
  },
];

export const GA_PILLAR_MAP: Record<GaPillarId, GaPillarMeta> = GA_PILLARS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<GaPillarId, GaPillarMeta>
);

export const LIVE_MPC_SNAPSHOT = {
  meeting: '64th MPC Resolution',
  date: '4 Dec 2026',
  sourceUrl: 'rbi.org.in (Press Release: 2026-2027/1638)',
  governor: 'Shri Sanjay Malhotra',
  stance: 'Calibrated Tightening (5–1)',
  nextMeeting: '3–5 Feb 2027 (after exam)',
  metrics: [
    { label: 'Repo Rate', value: '6.00%', delta: '+50 bps' },
    { label: 'SDF (Floor)', value: '5.75%', delta: 'Repo − 25 bps' },
    { label: 'MSF / Bank Rate', value: '6.25%', delta: 'Repo + 25 bps' },
    { label: 'CRR', value: '3.00%', delta: '90% daily min (1 Dec)' },
    { label: 'SLR', value: '18.00%', delta: 'Unchanged' },
    { label: 'FY27 GDP / CPI', value: '7.5% / 5.3%', delta: 'Oct CPI 6.1%' },
  ],
} as const;

export function getLocalIsoDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return getLocalIsoDate(dt);
}

export function getDaysToExam(now = new Date()): number {
  const todayStr = getLocalIsoDate(now);
  const [ty, tm, td] = todayStr.split('-').map(Number);
  const [ey, em, ed] = RBI_GRADE_A_EXAM_DATE.split('-').map(Number);
  const todayMs = new Date(ty, tm - 1, td).getTime();
  const examMs = new Date(ey, em - 1, ed).getTime();
  return Math.max(0, Math.ceil((examMs - todayMs) / (1000 * 60 * 60 * 24)));
}

/** Deterministic seeded PRNG (Mulberry32) */
function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: T[], seed: number): T[] {
  const rng = createRng(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const UNSHUFFLABLE_OPTION_RE =
  /\b(?:above|below|both|neither|either|none|all\b|only\s+(?:i|ii|iii|iv|1|2|3|4)\b|\([a-e]\))|उपरोक्त|दोनों|कोई नहीं|न तो|या तो|केवल\s*(?:\(?(?:i|ii|iii|iv|1|2|3|4)\)?)|सभी/i;

/**
 * Deterministically shuffles answer options on a session copy when all options
 * are independent (never touching "All of the above", "None", statement combos,
 * or letter-referenced options) to eliminate A/B/C/E answer-position bias.
 */
function shuffleQuestionOptions(
  q: GaQuestion,
  seed: number
): { question: GaQuestion; perm: number[] } {
  const identity = q.options.map((_, i) => i);
  if (q.options.length < 2) return { question: q, perm: identity };
  if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
    return { question: q, perm: identity };
  }
  if (q.options.some((opt) => UNSHUFFLABLE_OPTION_RE.test(opt))) {
    return { question: q, perm: identity };
  }
  const indices = seededShuffle(identity, seed);
  return {
    question: {
      ...q,
      options: indices.map((i) => q.options[i]),
      correctIndex: indices.indexOf(q.correctIndex),
    },
    perm: indices,
  };
}

function finalizeSessionQuestions(
  questions: GaQuestion[],
  seed: number
): { questions: GaQuestion[]; optionPermsById: Record<string, number[]> } {
  const optionPermsById: Record<string, number[]> = {};
  const out = questions.map((q, i) => {
    const res = shuffleQuestionOptions(q, seed + (i + 1) * 7919);
    optionPermsById[q.id] = res.perm;
    return res.question;
  });
  return { questions: out, optionPermsById };
}

export function relocalizeGaSession(
  session: GaSessionConfig,
  allQuestionsInLang: GaQuestion[],
  lang: GaLang
): GaSessionConfig {
  const byId = new Map(allQuestionsInLang.map((q) => [q.id, q]));
  const isHi = lang === 'hi';
  const questions = session.questions.map((orig) => {
    const loc = byId.get(orig.id);
    if (!loc) return orig;
    const perm = session.optionPermsById?.[orig.id];
    if (!perm || perm.length !== loc.options.length) {
      return { ...loc, correctIndex: orig.correctIndex };
    }
    return {
      ...loc,
      options: perm.map((i) => loc.options[i]),
      correctIndex: perm.indexOf(loc.correctIndex),
    };
  });

  const n = questions.length;
  let title = session.title;
  let subtitle = session.subtitle;
  if (session.mode === 'full-mock') {
    title = isHi ? GA_QUIZ_TITLES_HI['full-mock'].title : 'RBI Grade A Paper I GA Mock';
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI['full-mock'].subtitle(n, session.timeLimitSec === null)
      : `${n} Qs · ${session.timeLimitSec === null ? 'Untimed' : '30:00'} · −⅓ Negative`;
  } else if (session.mode === 'pillar' && session.pillarId) {
    const shortLbl = isHi
      ? GA_PILLARS_HI[session.pillarId].shortLabel
      : GA_PILLAR_MAP[session.pillarId].shortLabel;
    title = isHi ? GA_QUIZ_TITLES_HI.pillar.title(shortLbl) : `${shortLbl} Drill`;
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI.pillar.subtitle(n)
      : `${n} Qs · RBI-grade mix · −⅓ Negative`;
  } else if (session.mode === 'statements') {
    title = isHi ? GA_QUIZ_TITLES_HI.statements.title : 'Statement, Match & Caselet';
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI.statements.subtitle(n)
      : `${n} analytical statement / caselet / match / NOT Qs`;
  } else if (session.mode === 'rescue') {
    const isWarm = /Warm-Up|वॉर्म-अप/i.test(session.title);
    title = isHi
      ? GA_QUIZ_TITLES_HI.rescue.title(!isWarm)
      : isWarm
      ? 'Warm-Up Rescue Mix'
      : 'Mistake Rescue Drill';
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI.rescue.subtitle(n)
      : `${n} Qs · Turn weak recalls into +1 marks`;
  } else if (session.mode === 'srs') {
    const isDaily = /Daily Active|दैनिक सक्रिय/i.test(session.title);
    title = isHi
      ? GA_QUIZ_TITLES_HI.srs.title(!isDaily)
      : isDaily
      ? 'Daily Active Recall'
      : 'Due Revision Queue';
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI.srs.subtitle(n)
      : `${n} Qs · Spaced repetition check`;
  } else if (session.mode === 'rbi-circulars') {
    title = isHi ? GA_QUIZ_TITLES_HI['rbi-circulars'].title : 'RBI Circulars & Reports Quiz';
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI['rbi-circulars'].subtitle(n)
      : `${n} Qs · Master Directions, MPC, Penalties & Indices`;
  } else if (session.mode === 'oct-dec-sprint') {
    const label = isHi ? 'अक्टू–दिस 2026' : 'Oct–Dec 2026';
    title = isHi ? GA_QUIZ_TITLES_HI['oct-dec-sprint'].title(label) : `${label} Tight Sprint`;
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI['oct-dec-sprint'].subtitle(n)
      : `${n} Qs · Recency-first CBT drill · −⅓ Negative`;
  } else if (session.mode === 'sprint') {
    title = isHi ? GA_QUIZ_TITLES_HI.sprint.title : 'Daily 15Q RBI Sprint';
    subtitle = isHi
      ? GA_QUIZ_TITLES_HI.sprint.subtitle(n)
      : `${n} Qs · 9:00 clock · −⅓ Negative`;
  }

  return { ...session, title, subtitle, questions };
}

/**
 * Target pillar allocation for a 50-question RBI Grade A Paper I GA mock,
 * mirroring MockMentor's 2026 audit + EduTap/PracticeMock priorities.
 */
const FULL_MOCK_QUOTA: Record<GaPillarId, number> = {
  'rbi-mpc': 9,
  'banking-markets': 6,
  'payments-cbdc': 5,
  'govt-schemes': 7,
  'budget-survey': 5,
  'reports-indices': 6,
  'esi-intl': 6,
  'static-gk': 6,
};

export interface GaSessionConfig {
  id: string;
  title: string;
  subtitle: string;
  mode: GaMockRecord['mode'];
  pillarId?: GaPillarId;
  timeLimitSec: number | null; // null = untimed study mode
  questions: GaQuestion[];
  optionPermsById?: Record<string, number[]>;
}

export function buildGaQuizSession(params: {
  allQuestions: GaQuestion[];
  mode: GaMockRecord['mode'];
  study: GaStudyState;
  pillarId?: GaPillarId;
  monthBuckets?: string[];
  count?: number;
  seed?: number;
  untimed?: boolean;
  lang?: GaLang;
}): GaSessionConfig {
  const { allQuestions, mode, study, pillarId } = params;
  const lang: GaLang = params.lang ?? 'en';
  const isHi = lang === 'hi';
  const seed = params.seed ?? Date.now();
  const today = getLocalIsoDate();

  if (mode === 'full-mock') {
    const target = Math.min(params.count ?? RBI_GA_MOCK_COUNT, allQuestions.length);
    const chosen: GaQuestion[] = [];
    const chosenIds = new Set<string>();

    // Prefer unseen or wrong/due items within each pillar bucket
    const rankWeight = (q: GaQuestion): number => {
      const att = study.attemptsByQuestion[q.id];
      if (!att) return 3;
      if (!att.isCorrect) return 2.5;
      if (att.nextDueDate <= today) return 2;
      return 1;
    };

    for (const pillar of GA_PILLARS) {
      const quota = FULL_MOCK_QUOTA[pillar.id];
      const pool = seededShuffle(
        allQuestions.filter((q) => q.pillar === pillar.id),
        seed + pillar.id.length * 97
      ).sort((a, b) => rankWeight(b) - rankWeight(a));

      for (const q of pool.slice(0, quota)) {
        if (!chosenIds.has(q.id)) {
          chosenIds.add(q.id);
          chosen.push(q);
        }
      }
    }

    if (chosen.length < target) {
      const remaining = seededShuffle(
        allQuestions.filter((q) => !chosenIds.has(q.id)),
        seed + 999
      );
      for (const q of remaining) {
        if (chosen.length >= target) break;
        chosenIds.add(q.id);
        chosen.push(q);
      }
    }

    return {
      id: `ga-mock-${seed}`,
      title: isHi ? GA_QUIZ_TITLES_HI['full-mock'].title : 'RBI Grade A Paper I GA Mock',
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI['full-mock'].subtitle(chosen.length, Boolean(params.untimed))
        : `${chosen.length} Qs · ${params.untimed ? 'Untimed' : '30:00'} · −⅓ Negative`,
      mode,
      timeLimitSec: params.untimed ? null : RBI_GA_MOCK_SECONDS,
      ...finalizeSessionQuestions(seededShuffle(chosen.slice(0, target), seed + 31), seed + 101),
    };
  }

  if (mode === 'pillar' && pillarId) {
    const meta = GA_PILLAR_MAP[pillarId];
    const shortLbl = isHi ? GA_PILLARS_HI[pillarId].shortLabel : meta.shortLabel;
    const pool = seededShuffle(
      allQuestions.filter((q) => q.pillar === pillarId),
      seed
    );
    const picked = pool.slice(0, params.count ?? 12);
    return {
      id: `ga-pillar-${pillarId}-${seed}`,
      title: isHi ? GA_QUIZ_TITLES_HI.pillar.title(shortLbl) : `${meta.shortLabel} Drill`,
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI.pillar.subtitle(picked.length)
        : `${picked.length} Qs · RBI-grade mix · −⅓ Negative`,
      mode,
      pillarId,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      ...finalizeSessionQuestions(picked, seed + 211),
    };
  }

  if (mode === 'statements') {
    const hardFormats = new Set(['statement', 'caselet', 'match', 'odd-one-out', 'policy-impact']);
    const pool = seededShuffle(
      allQuestions.filter((q) => hardFormats.has(q.format)),
      seed
    );
    const picked = pool.slice(0, params.count ?? 12);
    return {
      id: `ga-stmt-${seed}`,
      title: isHi ? GA_QUIZ_TITLES_HI.statements.title : 'Statement, Match & Caselet',
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI.statements.subtitle(picked.length)
        : `${picked.length} analytical statement / caselet / match / NOT Qs`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 45,
      ...finalizeSessionQuestions(picked, seed + 307),
    };
  }

  if (mode === 'rescue') {
    const wrongOrSkipped = allQuestions.filter((q) => {
      const a = study.attemptsByQuestion[q.id];
      return a && !a.isCorrect;
    });
    const source = wrongOrSkipped.length > 0 ? wrongOrSkipped : allQuestions;
    const picked = seededShuffle(source, seed).slice(0, params.count ?? 15);
    return {
      id: `ga-rescue-${seed}`,
      title: isHi
        ? GA_QUIZ_TITLES_HI.rescue.title(wrongOrSkipped.length > 0)
        : wrongOrSkipped.length > 0
        ? 'Mistake Rescue Drill'
        : 'Warm-Up Rescue Mix',
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI.rescue.subtitle(picked.length)
        : `${picked.length} Qs · Turn weak recalls into +1 marks`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      ...finalizeSessionQuestions(picked, seed + 401),
    };
  }

  if (mode === 'srs') {
    const due = allQuestions.filter((q) => {
      const a = study.attemptsByQuestion[q.id];
      return a && a.nextDueDate <= today;
    });
    const source = due.length > 0 ? due : allQuestions.filter((q) => !study.attemptsByQuestion[q.id]);
    const fallback = source.length > 0 ? source : allQuestions;
    const picked = seededShuffle(fallback, seed).slice(0, params.count ?? 15);
    return {
      id: `ga-srs-${seed}`,
      title: isHi
        ? GA_QUIZ_TITLES_HI.srs.title(due.length > 0)
        : due.length > 0
        ? 'Due Revision Queue'
        : 'Daily Active Recall',
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI.srs.subtitle(picked.length)
        : `${picked.length} Qs · Spaced repetition check`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      ...finalizeSessionQuestions(picked, seed + 503),
    };
  }

  if (mode === 'oct-dec-sprint') {
    const sprintMonths = new Set<string>(
      params.monthBuckets?.length
        ? params.monthBuckets
        : ['Oct 2026', 'Nov 2026', 'Dec 2026']
    );
    const pool = seededShuffle(
      allQuestions.filter((q) => sprintMonths.has(q.monthBucket)),
      seed
    ).sort((a, b) => {
      const aa = study.attemptsByQuestion[a.id];
      const bb = study.attemptsByQuestion[b.id];
      const rank = (att?: GaAttemptEntry) => (!att ? 3 : !att.isCorrect ? 4 : att.nextDueDate <= today ? 2 : 1);
      return rank(bb) - rank(aa);
    });
    const picked = seededShuffle(pool.slice(0, params.count ?? 25), seed + 13);
    const label = params.monthBuckets?.length === 1 ? params.monthBuckets[0] : (isHi ? 'अक्टू–दिस 2026' : 'Oct–Dec 2026');
    return {
      id: `ga-sprint-month-${seed}`,
      title: isHi ? GA_QUIZ_TITLES_HI['oct-dec-sprint'].title(label) : `${label} Tight Sprint`,
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI['oct-dec-sprint'].subtitle(picked.length)
        : `${picked.length} Qs · Recency-first CBT drill · −⅓ Negative`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      ...finalizeSessionQuestions(picked, seed + 601),
    };
  }

  if (mode === 'rbi-circulars') {
    const rbiUnits = new Set([2, 3, 5, 6]);
    const pool = seededShuffle(
      allQuestions.filter(
        (q) =>
          (q.unitId !== undefined && rbiUnits.has(q.unitId)) ||
          /circular|direction|rbi-dpi|fi-index|ombudsman|penalt|mou|mpc|oprisk|novation|dmt|money mule|idpic|kfs|dlg/i.test(
            `${q.capsuleId ?? ''} ${q.sourceLabel} ${q.prompt}`
          )
      ),
      seed
    );
    const picked = pool.slice(0, params.count ?? 20);
    return {
      id: `ga-rbi-circ-${seed}`,
      title: isHi ? GA_QUIZ_TITLES_HI['rbi-circulars'].title : 'RBI Circulars & Reports Quiz',
      subtitle: isHi
        ? GA_QUIZ_TITLES_HI['rbi-circulars'].subtitle(picked.length)
        : `${picked.length} Qs · Master Directions, MPC, Penalties & Indices`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      ...finalizeSessionQuestions(picked, seed + 701),
    };
  }

  // Default: Daily 15Q RBI Sprint
  const count = Math.min(params.count ?? 15, allQuestions.length);
  const prioritized = seededShuffle(allQuestions, seed).sort((a, b) => {
    const aa = study.attemptsByQuestion[a.id];
    const bb = study.attemptsByQuestion[b.id];
    const score = (q: GaQuestion, att?: GaAttemptEntry) => {
      let s = 0;
      if (!att) s += 3;
      else if (!att.isCorrect) s += 4;
      else if (att.nextDueDate <= today) s += 2;
      if (q.pillar === 'rbi-mpc' || q.pillar === 'govt-schemes' || q.pillar === 'reports-indices') {
        s += 0.6;
      }
      return s;
    };
    return score(b, bb) - score(a, aa);
  });
  const picked = seededShuffle(prioritized.slice(0, count), seed + 17);
  return {
    id: `ga-sprint-${seed}`,
    title: isHi ? GA_QUIZ_TITLES_HI.sprint.title : 'Daily 15Q RBI Sprint',
    subtitle: isHi
      ? GA_QUIZ_TITLES_HI.sprint.subtitle(picked.length)
      : `${picked.length} Qs · 9:00 clock · −⅓ Negative`,
    mode: 'sprint',
    timeLimitSec: params.untimed ? null : picked.length * 36,
    ...finalizeSessionQuestions(picked, seed + 809),
  };
}

export function scoreGaSession(
  questions: GaQuestion[],
  answersById: Record<string, number | null>,
  lang: GaLang = 'en'
): GaScoreSummary {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  const byPillar: Record<
    string,
    { pillarId: GaPillarId; label: string; total: number; correct: number; wrong: number; skipped: number }
  > = {};

  for (const q of questions) {
    if (!byPillar[q.pillar]) {
      byPillar[q.pillar] = {
        pillarId: q.pillar,
        label: lang === 'hi' ? GA_PILLARS_HI[q.pillar].shortLabel : GA_PILLAR_MAP[q.pillar].shortLabel,
        total: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
      };
    }
    byPillar[q.pillar].total += 1;

    const picked = answersById[q.id];
    if (picked === undefined || picked === null) {
      skipped += 1;
      byPillar[q.pillar].skipped += 1;
    } else if (picked === q.correctIndex) {
      correct += 1;
      byPillar[q.pillar].correct += 1;
    } else {
      wrong += 1;
      byPillar[q.pillar].wrong += 1;
    }
  }

  const positiveMarks = correct;
  const negativeMarks = Number((wrong * RBI_GA_NEGATIVE_PENALTY).toFixed(2));
  const netMarks = Number((positiveMarks - wrong * RBI_GA_NEGATIVE_PENALTY).toFixed(2));
  const attempted = correct + wrong;
  const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  const pillarBreakdown = Object.values(byPillar)
    .map((p) => ({
      ...p,
      netMarks: Number((p.correct - p.wrong * RBI_GA_NEGATIVE_PENALTY).toFixed(2)),
    }))
    .sort((a, b) => a.netMarks / Math.max(1, a.total) - b.netMarks / Math.max(1, b.total));

  return {
    total: questions.length,
    attempted,
    correct,
    wrong,
    skipped,
    positiveMarks,
    negativeMarks,
    netMarks,
    accuracyPct,
    pillarBreakdown,
  };
}

/** Simple Leitner box update: 1d -> 3d -> 7d */
export function computeNextSrsEntry(params: {
  prev?: GaAttemptEntry;
  questionId: string;
  chosenIndex: number | null;
  isCorrect: boolean;
  responseTimeMs: number;
  todayIso?: string;
}): GaAttemptEntry {
  const today = params.todayIso ?? getLocalIsoDate();
  const prevBox = params.prev?.box ?? 1;
  const nextBox: 1 | 2 | 3 = params.isCorrect
    ? prevBox === 1
      ? 2
      : 3
    : 1;
  const intervalDays = nextBox === 1 ? 1 : nextBox === 2 ? 3 : 7;

  return {
    questionId: params.questionId,
    chosenIndex: params.chosenIndex,
    isCorrect: params.isCorrect,
    answeredAt: new Date().toISOString(),
    responseTimeMs: params.responseTimeMs,
    box: nextBox,
    nextDueDate: addDaysToIsoDate(today, intervalDays),
    wrongCount: (params.prev?.wrongCount ?? 0) + (params.isCorrect ? 0 : 1),
    correctStreak: params.isCorrect ? (params.prev?.correctStreak ?? 0) + 1 : 0,
  };
}

export function computeGaReadiness(params: {
  allCapsuleIds: string[];
  allQuestions: GaQuestion[];
  study: GaStudyState;
}): {
  readinessPct: number;
  capsulesRead: number;
  capsulesTotal: number;
  questionsAttempted: number;
  questionsTotal: number;
  accuracyPct: number;
  dueSrsCount: number;
  wrongCount: number;
  avgMockNetPct: number | null;
} {
  const { allCapsuleIds, allQuestions, study } = params;
  const readSet = new Set(study.readCapsuleIds);
  const capsulesRead = allCapsuleIds.filter((id) => readSet.has(id)).length;
  const today = getLocalIsoDate();

  let attempted = 0;
  let correct = 0;
  let dueSrsCount = 0;
  let wrongCount = 0;

  for (const q of allQuestions) {
    const a = study.attemptsByQuestion[q.id];
    if (!a) continue;
    if (a.nextDueDate <= today) dueSrsCount += 1;
    if (a.chosenIndex === null) continue;
    attempted += 1;
    if (a.isCorrect) correct += 1;
    else wrongCount += 1;
  }

  const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
  const readRatio = allCapsuleIds.length > 0 ? capsulesRead / allCapsuleIds.length : 0;
  const coverageRatio = allQuestions.length > 0 ? attempted / allQuestions.length : 0;
  const netRatio =
    attempted > 0 ? Math.max(0, (correct - wrongCount * RBI_GA_NEGATIVE_PENALTY) / attempted) : 0;

  const readinessPct = Math.min(
    100,
    Math.round((readRatio * 0.3 + coverageRatio * 0.25 + netRatio * 0.45) * 100)
  );

  const fullMocks = study.mockHistory.filter((m) => m.mode === 'full-mock');
  const avgMockNetPct =
    fullMocks.length > 0
      ? Math.round(
          (fullMocks.slice(0, 5).reduce((s, m) => s + Math.max(0, m.netMarks) / Math.max(1, m.total), 0) /
            Math.min(5, fullMocks.length)) *
            100
        )
      : null;

  return {
    readinessPct,
    capsulesRead,
    capsulesTotal: allCapsuleIds.length,
    questionsAttempted: attempted,
    questionsTotal: allQuestions.length,
    accuracyPct,
    dueSrsCount,
    wrongCount,
    avgMockNetPct,
  };
}
