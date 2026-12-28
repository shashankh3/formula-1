import type {
  GaAcronymFact,
  GaCapsule,
  GaModuleId,
  GaNumberFact,
  GaOneLinerFact,
  GaPaper2Utility,
  GaPibItem,
  GaPibMonth,
  GaPibWatchItem,
  GaPillarId,
  GaQuestion,
  GaRbiLens,
  GaReportCard,
  GaReportMatrixRow,
  GaSchemeCard,
  GaUnitId,
} from './gaTypes';

export type GaLang = 'en' | 'hi';

export interface GaCapsuleHiOverlay {
  title: string;
  tagline: string;
  overview?: string;
  sourceLabel?: string;
  keyFacts: string[];
  memoryHook: string;
  examTraps?: string[];
  recallPairs?: { label: string; value: string }[];
  schemeCard?: Partial<GaSchemeCard>;
  reportCard?: Partial<GaReportCard>;
  rbiLens?: Partial<GaRbiLens>;
  paper2Utility?: Partial<GaPaper2Utility>;
}

export interface GaQuestionHiOverlay {
  prompt: string;
  options: string[];
  explanation: string;
  sourceLabel?: string;
  statements?: string[];
  caseletTitle?: string;
  caseletPassage?: string;
  matchListTitle?: [string, string];
  matchPairs?: { left: string; right: string }[];
  trapNote?: string;
  paper2Utility?: Partial<GaPaper2Utility>;
}

export interface GaNumberFactHiOverlay {
  item: string;
  value: string;
  note: string;
}

export interface GaAcronymFactHiOverlay {
  acronym?: string;
  focusMeaning?: string;
  fullForm: string;
  oneLineContext: string;
}

export interface GaReportMatrixHiOverlay {
  report: string;
  publisher: string;
  frequency: string;
  indiaStat: string;
  benchmark: string;
  year?: string;
}

export interface GaOneLinerHiOverlay {
  prompt: string;
  answer: string;
  monthTag?: string;
}

export interface GaEliteCheatSectionHi {
  id: string;
  tag: string;
  title: string;
  bullets: string[];
}

export interface GaEliteCheatSheetHi {
  title: string;
  verifiedAsOf: string;
  examTarget: string;
  sections: GaEliteCheatSectionHi[];
}

export interface GaPibItemHiOverlay {
  dateLabel?: string;
  title: string;
  ministry: string;
  headline: string;
  keyPoints: string[];
  examAngle: string;
  trap?: string;
  sourceLabel?: string;
}

export interface GaPibWatchHiOverlay {
  title: string;
  expectedWindow: string;
  stream: string;
  whyItMatters: string;
  watchFor: string;
  examNote?: string;
}

export interface GaPibMonthHiOverlay {
  label: string;
  shortLabel: string;
  windowLabel: string;
  summary: string;
  sourceLabel?: string;
  items: Record<string, GaPibItemHiOverlay>;
  watchlist?: Record<string, GaPibWatchHiOverlay>;
}

export type LocalizedGaCapsule = GaCapsule;
export type LocalizedGaQuestion = GaQuestion;
export type LocalizedGaNumberFact = GaNumberFact;
export type LocalizedGaAcronymFact = GaAcronymFact;
export type LocalizedGaReportMatrixRow = GaReportMatrixRow;
export type LocalizedGaOneLinerFact = GaOneLinerFact;
export type LocalizedGaPibItem = GaPibItem;
export type LocalizedGaPibWatchItem = GaPibWatchItem;
export type LocalizedGaPibMonth = GaPibMonth;

export interface GaPillarHiMeta {
  label: string;
  shortLabel: string;
  weightPctLabel: string;
  tagline: string;
}

export interface GaModuleHiMeta {
  label: string;
  weightLabel: string;
  targetQs: string;
}

export type GaUnitHiMap = Record<GaUnitId, string>;
export type GaModuleHiMap = Record<GaModuleId, GaModuleHiMeta>;
export type GaPillarHiMap = Record<GaPillarId, GaPillarHiMeta>;
