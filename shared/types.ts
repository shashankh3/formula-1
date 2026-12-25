export type SkillType = 'recall' | 'reverse' | 'calculation' | 'formula' | 'trap';

export type MasteryBand = 'critical' | 'needs_drill' | 'solid' | 'mastered' | 'untested';

export type QuestMode = 'daily' | 'weakness_drill' | 'topic_drill';

export type ExamFocus = 'rbi-grade-a' | 'sbi-po-pre' | 'sbi-po-mains';

export type SkillPillarId =
  | 'speed_math'
  | 'series_quad'
  | 'di_ratios'
  | 'mains_logic'
  | 'arithmetic'
  | 'reasoning';

export interface ExamTrackMeta {
  id: ExamFocus;
  label: string;
  shortLabel: string;
  subtitle: string;
  cutoffPct: number;
  dailyDefault: 5 | 10 | 15;
  accentHex: string;
  penaltyLabel: string;
  gamePlanNote: string;
  priorityTopicIds: string[];
}

export interface PillarScoreDTO {
  id: SkillPillarId;
  label: string;
  shortLabel: string;
  score: number;
  targetScore: number;
  attempts: number;
  accuracyPct: number;
}

export interface HeatmapDayDTO {
  date: string;
  attempts: number;
  completedDaily: boolean;
  accuracyPct: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface RichExplanation {
  simpleIdea: string;
  steps: string[];
  shortcut?: string;
  commonMistake?: string;
  quickCheck?: string;
  memoryLine: string;
  sourceLabel?: string;
}

export interface QuestionSpec {
  questionKey: string;
  topicId: string;
  topicLabel: string;
  subtopic: string;
  cardId: string | null;
  cardLabel: string;
  skillType: SkillType;
  trapTag: string | null;
  difficulty: 1 | 2 | 3;
  targetMs: number;
  prompt: string;
  hint?: string;
  options: string[];
  correctOption: string;
  explanation: string;
  richExplanation?: RichExplanation;
  sourceLabel?: string;
  selectionReason?: 'weak_point' | 'due_review' | 'starred' | 'fresh_mix' | 'topic_focus';
}

export interface SessionAttemptRecord {
  questionKey: string;
  chosenOption: string;
  correctOption: string;
  isCorrect: boolean;
  responseTimeMs: number;
  xpAwarded: number;
  attemptedAt: string;
}

export interface DailyWeaknessSnapshot {
  weakestTopicId: string | null;
  weakestTopicLabel: string | null;
  trapsMissed: string[];
  slowQuestionsCount: number;
  recommendation: string;
}

export interface QuestSessionDTO {
  id: string;
  questDate: string;
  mode: QuestMode;
  targetTopicId: string | null;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  bestCombo: number;
  totalXpEarned: number;
  avgResponseMs: number | null;
  status: 'in_progress' | 'completed';
  questions: QuestionSpec[];
  attempts: Record<string, SessionAttemptRecord>;
  weaknessSummary: DailyWeaknessSnapshot | null;
}

export interface PlayerProfileDTO {
  playerId: string;
  syncCode: string;
  displayName: string;
  dailyGoal: number;
  examFocus: ExamFocus;
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate: string | null;
  totalXp: number;
  gems: number;
  eloRating?: number;
  npaRecovered?: number;
}

export interface AttemptSubmitResponse {
  accepted: boolean;
  duplicate: boolean;
  isCorrect: boolean;
  correctOption: string;
  explanation: string;
  xpAwarded: number;
  gemsAwarded: number;
  eloDelta?: number;
  npaRecoveredNow?: boolean;
  session: QuestSessionDTO;
  player: PlayerProfileDTO;
}

export interface SubtopicMasteryDTO {
  subtopic: string;
  attempts: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
  avgResponseMs: number;
  masteryScore: number;
  band: MasteryBand;
}

export interface TopicMasteryDTO {
  topicId: string;
  title: string;
  shortLabel: string;
  icon: string;
  attempts: number;
  correct: number;
  wrong: number;
  trapErrors: number;
  slowCorrect: number;
  accuracyPct: number;
  recentAccuracyPct: number;
  avgResponseMs: number;
  targetMs: number;
  speedScore: number;
  masteryScore: number;
  band: MasteryBand;
  pinnedCount: number;
  subtopics: SubtopicMasteryDTO[];
}

export interface WeakItemDTO {
  cardKey: string;
  topicId: string;
  topicLabel: string;
  subtopic: string;
  label: string;
  attempts: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
  avgResponseMs: number;
  isPinned: boolean;
  lastTrapTag: string | null;
  weaknessScore: number;
  reasonText: string;
}

export interface TrapPatternDTO {
  trapTag: string;
  title: string;
  description: string;
  errorCount: number;
  lastSeenAt: string;
}

export interface DailyHistoryPointDTO {
  questDate: string;
  mode: QuestMode;
  correctCount: number;
  totalQuestions: number;
  accuracyPct: number;
  avgResponseMs: number;
  xpEarned: number;
  status: 'in_progress' | 'completed';
}

export interface ImprovementActionDTO {
  id: string;
  priority: 'high' | 'medium' | 'low';
  title: string;
  detail: string;
  actionLabel: string;
  topicId: string;
}

export interface PacingPointDTO {
  idx: number;
  topicLabel: string;
  responseTimeMs: number;
  targetMs: number;
  outcome: 'fast_right' | 'slow_right' | 'wrong' | 'skipped';
}

export interface BlackLedgerItemDTO {
  cardKey: string;
  topicId: string;
  topicLabel: string;
  subtopic: string;
  label: string;
  category: 'trap' | 'slow' | 'skipped' | 'missed';
  attempts: number;
  wrong: number;
  avgResponseMs: number;
  targetMs: number;
  lastTrapTag: string | null;
  reasonText: string;
  prompt?: string;
}

export interface CadreRankDTO {
  title: string;
  tier: number;
  nextTitle: string | null;
  xpToNext: number;
  eloRating: number;
}

export interface TopperMetricDeltaDTO {
  id: string;
  label: string;
  youDisplay: string;
  topperDisplay: string;
  deltaDisplay: string;
  status: 'ahead' | 'close' | 'behind';
  note?: string;
}

export interface TopperPillarDeltaDTO {
  pillarId: SkillPillarId;
  label: string;
  shortLabel: string;
  yourScore: number;
  topperScore: number;
  gap: number;
  yourAccuracyPct: number;
  topperAccuracyPct: number;
  attempts: number;
  examWeightLabel: string;
  estMarksRecoverable: number;
  primaryTopicId: string;
}

export interface TopperBenchmarkDTO {
  trackLabel: string;
  referenceNote: string;
  percentileLabel: string;
  isCalibrating: boolean;
  approxPercentile: number | null;
  executiveVerdict: string;
  metrics: TopperMetricDeltaDTO[];
  pillarDeltas: TopperPillarDeltaDTO[];
  biggestGapPillar: {
    pillarId: SkillPillarId;
    label: string;
    gap: number;
    estMarksRecoverable: number;
    topicId: string;
  } | null;
}

import type { GaAttemptEntry, GaMockRecord, GaPillarId, GaQuestionFormat } from './gaTypes';

export type SectionId = 'quant' | 'reasoning' | 'ga';

export interface SectionAnalyticsDTO {
  id: 'quant' | 'reasoning';
  label: string;
  shortLabel: string;
  readinessScore: number;
  nesrScore: number;
  netMarks: number;
  marksLostToNegatives: number;
  netEvPerAttempt: number;
  negativePenalty: number;
  throughputPct: number;
  totalAttempts: number;
  attemptedCount: number;
  skippedCount: number;
  totalCorrect: number;
  totalWrong: number;
  overallAccuracyPct: number;
  avgResponseMs: number;
  testedTopicsCount: number;
  totalTopicsCount: number;
  chaptersReadCount: number;
  chaptersTotalCount: number;
  topics: TopicMasteryDTO[];
  subtopics: (SubtopicMasteryDTO & { topicId: string; topicLabel: string })[];
  weakestItems: WeakItemDTO[];
  trapPatterns: TrapPatternDTO[];
  blackLedger: BlackLedgerItemDTO[];
  dailyHistory: DailyHistoryPointDTO[];
  actionPlan: ImprovementActionDTO[];
}

export interface GaPillarAnalyticsDTO {
  pillarId: GaPillarId;
  label: string;
  shortLabel: string;
  color: string;
  weightPctLabel: string;
  capsulesRead: number;
  capsulesTotal: number;
  questionsAttempted: number;
  questionsTotal: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
  netMarks: number;
  readinessPct: number;
}

export interface GaFormatAnalyticsDTO {
  format: GaQuestionFormat;
  label: string;
  attempted: number;
  correct: number;
  wrong: number;
  accuracyPct: number;
}

export interface GaSectionAnalyticsDTO {
  id: 'ga';
  label: string;
  shortLabel: string;
  readinessPct: number;
  capsulesRead: number;
  capsulesTotal: number;
  questionsAttempted: number;
  questionsTotal: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  netMarks: number;
  marksLostToNegatives: number;
  accuracyPct: number;
  dueSrsCount: number;
  bookmarkedCapsulesCount: number;
  bookmarkedQuestionsCount: number;
  notesCount: number;
  gaStreak: number;
  lastStudiedDate: string | null;
  avgMockNetPct: number | null;
  mocksCompleted: number;
  pillars: GaPillarAnalyticsDTO[];
  formats: GaFormatAnalyticsDTO[];
  recentMocks: GaMockRecord[];
  weakestPillars: GaPillarAnalyticsDTO[];
  actionPlan: ImprovementActionDTO[];
}

export interface ConceptSyncDTO {
  readIds: string[];
  bookmarkedIds: string[];
  starredRuleKeys: string[];
  notes: Record<string, string>;
  scrollPctByLesson: Record<string, number>;
  masteredQuizIds: string[];
  lastLessonId: string | null;
  updatedAt: string;
}

export interface GaSyncDTO {
  readCapsuleIds: string[];
  bookmarkedCapsuleIds: string[];
  bookmarkedQuestionIds: string[];
  notesByCapsule: Record<string, string>;
  attemptsByQuestion: Record<string, GaAttemptEntry>;
  mockHistory: GaMockRecord[];
  lastStudiedDate: string | null;
  gaStreak: number;
  lastPlayedMockSeed: number;
  updatedAt: string;
}

export interface SyncStateDTO {
  concept: ConceptSyncDTO;
  ga: GaSyncDTO;
  pinnedCardIds: string[];
  levelBests: Record<string, number>;
  updatedAt: string;
}

export type SyncOp =
  | {
      scope:
        | 'concept_read'
        | 'concept_bookmark'
        | 'concept_star_rule'
        | 'concept_quiz_mastered'
        | 'ga_read'
        | 'ga_bookmark_capsule'
        | 'ga_bookmark_question'
        | 'pinned_card';
      id: string;
      value: boolean;
    }
  | { scope: 'concept_note' | 'ga_note'; id: string; text: string }
  | { scope: 'concept_scroll'; id: string; pct: number }
  | { scope: 'concept_last_lesson'; id: string | null }
  | { scope: 'ga_attempt'; attempt: GaAttemptEntry }
  | { scope: 'ga_mock'; record: GaMockRecord }
  | { scope: 'ga_streak'; lastStudiedDate: string; gaStreak: number }
  | { scope: 'ga_seed'; seed: number }
  | { scope: 'match_best'; topicId: string; best: number };

export interface AnalyticsResponseDTO {
  player: PlayerProfileDTO;
  cadre: CadreRankDTO;
  todayStatus: {
    questDate: string;
    hasSession: boolean;
    status: 'not_started' | 'in_progress' | 'completed';
    answeredCount: number;
    totalQuestions: number;
    correctCount: number;
  };
  overview: {
    readinessScore: number;
    nesrScore: number;
    netMarks: number;
    marksLostToNegatives: number;
    netEvPerAttempt: number;
    negativePenalty: number;
    throughputPct: number;
    sectionalRisk: boolean;
    eloRating: number;
    npaRatioPct: number;
    npaCount: number;
    npaRecovered: number;
    totalAttempts: number;
    attemptedCount: number;
    skippedCount: number;
    totalCorrect: number;
    totalWrong: number;
    overallAccuracyPct: number;
    avgResponseMs: number;
    daysPracticed: number;
    testedTopicsCount: number;
    totalTopicsCount: number;
  };
  sections: {
    quant: SectionAnalyticsDTO;
    reasoning: SectionAnalyticsDTO;
    ga: GaSectionAnalyticsDTO;
  };
  topperBenchmark: TopperBenchmarkDTO;
  topics: TopicMasteryDTO[];
  pillars: PillarScoreDTO[];
  heatmap: HeatmapDayDTO[];
  lastSessionPacing: PacingPointDTO[];
  blackLedger: BlackLedgerItemDTO[];
  weakestItems: WeakItemDTO[];
  trapPatterns: TrapPatternDTO[];
  dailyHistory: DailyHistoryPointDTO[];
  actionPlan: ImprovementActionDTO[];
}

export interface AiStatusDTO {
  configured: boolean;
  provider: 'fireworks';
  model: string;
}

export interface AiQuestionContext {
  questionKey: string;
  topicId: string;
  subtopic?: string;
  trapTag?: string | null;
  prompt: string;
  options: string[];
  correctOption: string;
  chosenOption?: string;
  baseExplanation?: string;
  isSkipped?: boolean;
  responseTimeMs?: number;
  targetMs?: number;
}

export interface AiTutorExplanationDTO {
  cached: boolean;
  model: string;
  headline: string;
  coreConcept: string;
  intuition: string;
  examShortcutSteps: string[];
  traditionalTrapCheck: string;
  alternativeMethod?: string;
  answerVerification: string;
  memoryHook: string;
  timeBudgetTip: string;
  drillSuggestion: string;
}

export interface AiDailyCoachDTO {
  generatedAt: string;
  model: string;
  readinessVerdict: string;
  biggestLeak: string;
  todayMission: string[];
  skipStrategyTip: string;
  recommendedTopicId: string | null;
  recommendedActionLabel: string;
  encouragement: string;
}

export interface AiChatMessageDTO {
  id: string;
  threadId: string;
  role: 'user' | 'assistant';
  content: string;
  questionKey?: string | null;
  model?: string | null;
  createdAt: string;
}
