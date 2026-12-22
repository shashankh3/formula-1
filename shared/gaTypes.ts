export type GaPillarId =
  | 'rbi-mpc'
  | 'banking-markets'
  | 'payments-cbdc'
  | 'govt-schemes'
  | 'budget-survey'
  | 'reports-indices'
  | 'esi-intl'
  | 'static-gk';

export type GaPriority = 'very-high' | 'high' | 'medium';

export type GaQuestionFormat =
  | 'statement'
  | 'match'
  | 'odd-one-out'
  | 'number-limit'
  | 'acronym'
  | 'publisher-rank'
  | 'policy-impact'
  | 'one-liner';

export type GaSourceKind = 'static' | 'current';

export type GaMonthBucket =
  | 'Dec 2026'
  | 'Nov 2026'
  | 'Oct 2026'
  | 'Aug–Sep 2026'
  | 'Jul 2026'
  | 'Budget & Survey'
  | 'Static Core';

export interface GaPillarMeta {
  id: GaPillarId;
  label: string;
  shortLabel: string;
  weightPctLabel: string;
  priority: GaPriority;
  color: string;
  softBg: string;
  border: string;
  tagline: string;
}

export interface GaSchemeCard {
  name: string;
  launchYear: string;
  ministry: string;
  objective: string;
  limitOrTarget: string;
  recentUpdate?: string;
}

export interface GaReportCard {
  name: string;
  publisher: string;
  frequency: string;
  themeOrScope: string;
  indiaRankOrKeyStat: string;
  topCountryOrBenchmark?: string;
}

export interface GaRbiLens {
  whatChanged: string;
  whyItMatters: string;
  whoIsAffected: string;
}

export interface GaCapsule {
  id: string;
  pillar: GaPillarId;
  title: string;
  tagline: string;
  priority: GaPriority;
  sourceKind: GaSourceKind;
  monthBucket: GaMonthBucket;
  verifiedAsOf: string;
  sourceLabel: string;
  keyFacts: string[];
  examTraps?: string[];
  recallPairs?: { label: string; value: string }[];
  schemeCard?: GaSchemeCard;
  reportCard?: GaReportCard;
  rbiLens?: GaRbiLens;
  memoryHook: string;
  relatedTopicTag?: string;
}

export interface GaMatchPair {
  left: string;
  right: string;
}

export interface GaQuestion {
  id: string;
  pillar: GaPillarId;
  format: GaQuestionFormat;
  sourceKind: GaSourceKind;
  monthBucket: GaMonthBucket;
  difficulty: 1 | 2 | 3;
  negativeStem?: boolean;
  prompt: string;
  statements?: string[];
  matchListTitle?: [string, string];
  matchPairs?: GaMatchPair[];
  options: string[];
  correctIndex: number;
  explanation: string;
  trapNote?: string;
  sourceLabel: string;
  verifiedAsOf: string;
  capsuleId?: string;
}

export interface GaNumberFact {
  id: string;
  category: 'Policy Rate' | 'Banking Ratio' | 'Payment Limit' | 'Digits & IDs' | 'Schemes & Savings' | 'Budget & Fiscal' | 'Counts';
  item: string;
  value: string;
  note: string;
  verifiedAsOf: string;
  priority: GaPriority;
}

export interface GaAcronymFact {
  id: string;
  acronym: string;
  focusLetter?: string;
  focusMeaning?: string;
  fullForm: string;
  category: 'RBI & Banking' | 'Payments & Tech' | 'Schemes' | 'Reports & Global';
  oneLineContext: string;
}

export interface GaReportMatrixRow {
  id: string;
  report: string;
  publisher: string;
  frequency: string;
  indiaStat: string;
  benchmark: string;
  year: string;
}

export interface GaAttemptEntry {
  questionId: string;
  chosenIndex: number | null; // null = skipped
  isCorrect: boolean;
  answeredAt: string;
  responseTimeMs: number;
  // Leitner SRS
  box: 1 | 2 | 3;
  nextDueDate: string; // YYYY-MM-DD
  wrongCount: number;
  correctStreak: number;
}

export interface GaMockRecord {
  id: string;
  title: string;
  mode: 'full-mock' | 'sprint' | 'statements' | 'pillar' | 'rescue' | 'srs';
  pillarId?: GaPillarId;
  date: string;
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  netMarks: number;
  accuracyPct: number;
  timeTakenSec: number;
}

export interface GaStudyState {
  readCapsuleIds: string[];
  bookmarkedCapsuleIds: string[];
  bookmarkedQuestionIds: string[];
  notesByCapsule: Record<string, string>;
  attemptsByQuestion: Record<string, GaAttemptEntry>;
  mockHistory: GaMockRecord[];
  lastStudiedDate: string | null;
  gaStreak: number;
  lastPlayedMockSeed: number;
}

export interface GaScoreSummary {
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  skipped: number;
  positiveMarks: number;
  negativeMarks: number;
  netMarks: number;
  accuracyPct: number;
  pillarBreakdown: {
    pillarId: GaPillarId;
    label: string;
    total: number;
    correct: number;
    wrong: number;
    skipped: number;
    netMarks: number;
  }[];
}
