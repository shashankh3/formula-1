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
  | 'caselet'
  | 'match'
  | 'odd-one-out'
  | 'number-limit'
  | 'acronym'
  | 'publisher-rank'
  | 'policy-impact'
  | 'one-liner';

export type GaSourceKind = 'static' | 'current';

export type GaRecencyWindow =
  | 'rolling_6_months'
  | 'rolling_4_months'
  | 'evergreen_policy';

export type GaModuleId = 'module-1' | 'module-2' | 'module-3' | 'module-4';

export type GaUnitId =
  | 1 | 2 | 3 | 4 | 5 | 6
  | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15
  | 16 | 17 | 18;

export type GaMonthBucket =
  | 'Jan 2027 (Pending)'
  | 'Dec 2026'
  | 'Nov 2026'
  | 'Oct 2026'
  | 'Sep 2026'
  | 'Aug 2026'
  | 'Jul 2026'
  | 'Budget & Survey'
  | 'Static Core';

export type GaPibStatus = 'verified' | 'watchlist';

export type GaPibCategory =
  | 'Schemes & Welfare'
  | 'Economy & Finance'
  | 'Banking & Markets'
  | 'Industry & Trade'
  | 'Science & Tech'
  | 'Environment & Ecology'
  | 'Governance & Polity'
  | 'International'
  | 'Defence & Security'
  | 'Reports & Data'
  | 'Sports & Awards'
  | 'Culture & Heritage';

export interface GaPibItem {
  id: string;
  date: string; // YYYY-MM-DD
  dateLabel: string;
  title: string;
  ministry: string;
  category: GaPibCategory;
  headline: string;
  keyPoints: string[];
  examAngle: string;
  trap?: string;
  sourceLabel?: string;
}

export interface GaPibWatchItem {
  id: string;
  title: string;
  expectedWindow: string;
  stream: string;
  whyItMatters: string;
  watchFor: string;
  examNote?: string;
}

export interface GaPibMonth {
  id: string;
  month: string; // e.g. 'Jul 2026'
  label: string; // e.g. 'July 2026'
  shortLabel: string; // e.g. 'Jul'
  windowLabel: string;
  status: GaPibStatus;
  verifiedAsOf: string;
  summary: string;
  sourceLabel: string;
  items: GaPibItem[];
  watchlist?: GaPibWatchItem[];
}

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
  outlay?: string;
  tenure?: string;
  eligibility?: string;
  subsidyOrRatio?: string;
  implementingAgency?: string;
  recentUpdate?: string;
}

export interface GaPaper2Utility {
  essayAngle: string;
  keywords: string[];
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
  moduleId?: GaModuleId;
  unitId?: GaUnitId;
  recencyWindow?: GaRecencyWindow;
  title: string;
  tagline: string;
  overview?: string;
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
  paper2Utility?: GaPaper2Utility;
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
  moduleId?: GaModuleId;
  unitId?: GaUnitId;
  recencyWindow?: GaRecencyWindow;
  format: GaQuestionFormat;
  sourceKind: GaSourceKind;
  monthBucket: GaMonthBucket;
  difficulty: 1 | 2 | 3;
  negativeStem?: boolean;
  caseletTitle?: string;
  caseletPassage?: string;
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
  paper2Utility?: GaPaper2Utility;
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

export interface GaOneLinerFact {
  id: string;
  category:
    | 'RBI & MPC'
    | 'Banking & Markets'
    | 'Schemes & PIB'
    | 'Budget & Survey'
    | 'Reports & Indices'
    | 'CA & Intl'
    | 'Static GK';
  prompt: string;
  answer: string;
  monthTag: string;
  priority: GaPriority;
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
  mode:
    | 'full-mock'
    | 'sprint'
    | 'oct-dec-sprint'
    | 'rbi-circulars'
    | 'statements'
    | 'pillar'
    | 'rescue'
    | 'srs';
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
