import {
  GaAttemptEntry,
  GaMockRecord,
  GaPillarId,
  GaPillarMeta,
  GaQuestion,
  GaScoreSummary,
  GaStudyState,
} from './gaTypes';

export const RBI_GRADE_A_EXAM_DATE = '2027-01-18';
export const RBI_GA_NEGATIVE_PENALTY = 1 / 3; // Official Paper I −⅓ negative marking
export const RBI_GA_MOCK_COUNT = 50;
export const RBI_GA_MOCK_SECONDS = 30 * 60; // 30 minutes sectional time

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
  sourceUrl: 'rbi.org.in (PRID 64116)',
  governor: 'Shri Sanjay Malhotra',
  stance: 'Calibrated Tightening (5–1)',
  nextMeeting: '3–5 Feb 2027 (after exam)',
  metrics: [
    { label: 'Repo Rate', value: '6.00%', delta: '+50 bps' },
    { label: 'SDF (Floor)', value: '5.75%', delta: 'Repo − 25 bps' },
    { label: 'MSF / Bank Rate', value: '6.25%', delta: 'Repo + 25 bps' },
    { label: 'CRR', value: '3.00%', delta: '99% daily min' },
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
}

export function buildGaQuizSession(params: {
  allQuestions: GaQuestion[];
  mode: GaMockRecord['mode'];
  study: GaStudyState;
  pillarId?: GaPillarId;
  count?: number;
  seed?: number;
  untimed?: boolean;
}): GaSessionConfig {
  const { allQuestions, mode, study, pillarId } = params;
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
      title: 'RBI Grade A Paper I GA Mock',
      subtitle: `${chosen.length} Qs · ${params.untimed ? 'Untimed' : '30:00'} · −⅓ Negative`,
      mode,
      timeLimitSec: params.untimed ? null : RBI_GA_MOCK_SECONDS,
      questions: seededShuffle(chosen.slice(0, target), seed + 31),
    };
  }

  if (mode === 'pillar' && pillarId) {
    const meta = GA_PILLAR_MAP[pillarId];
    const pool = seededShuffle(
      allQuestions.filter((q) => q.pillar === pillarId),
      seed
    );
    const picked = pool.slice(0, params.count ?? 12);
    return {
      id: `ga-pillar-${pillarId}-${seed}`,
      title: `${meta.shortLabel} Drill`,
      subtitle: `${picked.length} Qs · RBI-grade mix · −⅓ Negative`,
      mode,
      pillarId,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      questions: picked,
    };
  }

  if (mode === 'statements') {
    const hardFormats = new Set(['statement', 'match', 'odd-one-out', 'policy-impact']);
    const pool = seededShuffle(
      allQuestions.filter((q) => hardFormats.has(q.format)),
      seed
    );
    const picked = pool.slice(0, params.count ?? 12);
    return {
      id: `ga-stmt-${seed}`,
      title: 'Statement & Match Mastery',
      subtitle: `${picked.length} hard multi-statement / match / NOT Qs`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 45,
      questions: picked,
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
      title: wrongOrSkipped.length > 0 ? 'Mistake Rescue Drill' : 'Warm-Up Rescue Mix',
      subtitle: `${picked.length} Qs · Turn weak recalls into +1 marks`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      questions: picked,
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
      title: due.length > 0 ? 'Due Revision Queue' : 'Daily Active Recall',
      subtitle: `${picked.length} Qs · Spaced repetition check`,
      mode,
      timeLimitSec: params.untimed ? null : picked.length * 36,
      questions: picked,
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
    title: 'Daily 15Q RBI Sprint',
    subtitle: `${picked.length} Qs · 9:00 clock · −⅓ Negative`,
    mode: 'sprint',
    timeLimitSec: params.untimed ? null : picked.length * 36,
    questions: picked,
  };
}

export function scoreGaSession(
  questions: GaQuestion[],
  answersById: Record<string, number | null>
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
        label: GA_PILLAR_MAP[q.pillar].shortLabel,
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
    attempted += 1;
    if (a.isCorrect) correct += 1;
    else wrongCount += 1;
    if (a.nextDueDate <= today) dueSrsCount += 1;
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
