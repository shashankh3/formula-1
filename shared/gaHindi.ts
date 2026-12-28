import { GA_CAPSULE_OVERVIEWS } from './gaCapsuleOverviews';
import {
  ALL_GA_CAPSULES,
  ALL_GA_QUESTIONS,
  GA_ACRONYM_FACTS,
  GA_ELITE_CHEAT_SHEET,
  GA_NUMBER_FACTS,
  GA_ONELINER_FACTS,
  GA_PIB_BY_ID,
  GA_PIB_MONTHS,
  GA_PIB_VERIFIED_ASOF,
  GA_REPORT_MATRIX,
} from './gaData';
import {
  GA_MODULES,
  GA_PILLAR_MAP,
  GA_PILLARS,
  GA_UNITS,
  GA_WINDOW_LABEL,
  LIVE_MPC_SNAPSHOT,
} from './gaEngine';
import { GA_CAPSULES_HI_1 } from './gaHindiCapsulesPart1';
import { GA_CAPSULES_HI_2 } from './gaHindiCapsulesPart2';
import { GA_CAPSULES_HI_3 } from './gaHindiCapsulesPart3';
import { GA_PIB_HI } from './gaHindiPib';
import { GA_QUESTIONS_HI_1 } from './gaHindiQuestionsPart1';
import { GA_QUESTIONS_HI_2 } from './gaHindiQuestionsPart2';
import { GA_QUESTIONS_HI_3 } from './gaHindiQuestionsPart3';
import { GA_QUESTIONS_HI_4 } from './gaHindiQuestionsPart4';
import { GA_QUESTIONS_HI_5 } from './gaHindiQuestionsPart5';
import {
  GA_ACRONYM_FACTS_HI,
  GA_ELITE_CHEAT_SHEET_HI,
  GA_NUMBER_FACTS_HI,
  GA_ONELINER_FACTS_HI,
  GA_REPORT_MATRIX_HI,
} from './gaHindiSheets';
import type {
  GaCapsuleHiOverlay,
  GaLang,
  GaQuestionHiOverlay,
} from './gaHindiTypes';
import {
  GA_MODULES_HI,
  GA_PILLARS_HI,
  GA_UNITS_HI,
  GA_WINDOW_LABEL_HI,
  LIVE_MPC_SNAPSHOT_HI,
} from './gaHindiUi';
import type {
  GaAcronymFact,
  GaCapsule,
  GaNumberFact,
  GaOneLinerFact,
  GaPibMonth,
  GaPillarId,
  GaPillarMeta,
  GaQuestion,
  GaReportMatrixRow,
} from './gaTypes';

export type { GaLang };
export {
  getGaUi,
  getMonthLabel,
  getPibCategoryLabel,
  getPriorityLabel,
  getQuestionFormatLabel,
  getSheetCatLabel,
  getSourceKindLabel,
} from './gaHindiUi';

export const GA_LANG_STORAGE_KEY = 'quantflow_ga_lang_v1';

const ALL_CAPSULES_HI_MAP: Record<string, GaCapsuleHiOverlay> = {
  ...GA_CAPSULES_HI_1,
  ...GA_CAPSULES_HI_2,
  ...GA_CAPSULES_HI_3,
};

const ALL_QUESTIONS_HI_MAP: Record<string, GaQuestionHiOverlay> = {
  ...GA_QUESTIONS_HI_1,
  ...GA_QUESTIONS_HI_2,
  ...GA_QUESTIONS_HI_3,
  ...GA_QUESTIONS_HI_4,
  ...GA_QUESTIONS_HI_5,
};

const CAPSULES_HI_LIST: GaCapsule[] = ALL_GA_CAPSULES.map((c) => {
  const hi = ALL_CAPSULES_HI_MAP[c.id];
  if (!hi) return c;
  return {
    ...c,
    title: hi.title,
    tagline: hi.tagline,
    overview: hi.overview ?? c.overview ?? GA_CAPSULE_OVERVIEWS[c.id],
    sourceLabel: hi.sourceLabel ?? c.sourceLabel,
    keyFacts: hi.keyFacts,
    memoryHook: hi.memoryHook,
    examTraps: hi.examTraps ?? c.examTraps,
    recallPairs: hi.recallPairs ?? c.recallPairs,
    schemeCard: c.schemeCard && hi.schemeCard ? { ...c.schemeCard, ...hi.schemeCard } : c.schemeCard,
    reportCard: c.reportCard && hi.reportCard ? { ...c.reportCard, ...hi.reportCard } : c.reportCard,
    rbiLens: c.rbiLens && hi.rbiLens ? { ...c.rbiLens, ...hi.rbiLens } : c.rbiLens,
    paper2Utility:
      c.paper2Utility && hi.paper2Utility
        ? {
            essayAngle: hi.paper2Utility.essayAngle ?? c.paper2Utility.essayAngle,
            keywords: hi.paper2Utility.keywords ?? c.paper2Utility.keywords,
          }
        : c.paper2Utility,
  };
});

const QUESTIONS_HI_LIST: GaQuestion[] = ALL_GA_QUESTIONS.map((q) => {
  const hi = ALL_QUESTIONS_HI_MAP[q.id];
  if (!hi) return q;
  return {
    ...q,
    prompt: hi.prompt,
    options: hi.options,
    explanation: hi.explanation,
    sourceLabel: hi.sourceLabel ?? q.sourceLabel,
    statements: hi.statements ?? q.statements,
    caseletTitle: hi.caseletTitle ?? q.caseletTitle,
    caseletPassage: hi.caseletPassage ?? q.caseletPassage,
    matchListTitle: hi.matchListTitle ?? q.matchListTitle,
    matchPairs: hi.matchPairs ?? q.matchPairs,
    trapNote: hi.trapNote ?? q.trapNote,
    paper2Utility:
      q.paper2Utility && hi.paper2Utility
        ? {
            essayAngle: hi.paper2Utility.essayAngle ?? q.paper2Utility.essayAngle,
            keywords: hi.paper2Utility.keywords ?? q.paper2Utility.keywords,
          }
        : q.paper2Utility,
  };
});

const NUMBER_FACTS_HI_LIST: GaNumberFact[] = GA_NUMBER_FACTS.map((row) => {
  const hi = GA_NUMBER_FACTS_HI[row.id];
  return hi ? { ...row, item: hi.item, value: hi.value, note: hi.note } : row;
});

const ACRONYM_FACTS_HI_LIST: GaAcronymFact[] = GA_ACRONYM_FACTS.map((row) => {
  const hi = GA_ACRONYM_FACTS_HI[row.id];
  return hi
    ? {
        ...row,
        acronym: hi.acronym ?? row.acronym,
        focusMeaning: hi.focusMeaning ?? row.focusMeaning,
        fullForm: hi.fullForm,
        oneLineContext: hi.oneLineContext,
      }
    : row;
});

const REPORT_MATRIX_HI_LIST: GaReportMatrixRow[] = GA_REPORT_MATRIX.map((row) => {
  const hi = GA_REPORT_MATRIX_HI[row.id];
  return hi
    ? {
        ...row,
        report: hi.report,
        publisher: hi.publisher,
        frequency: hi.frequency,
        indiaStat: hi.indiaStat,
        benchmark: hi.benchmark,
        year: hi.year ?? row.year,
      }
    : row;
});

const ONELINER_FACTS_HI_LIST: GaOneLinerFact[] = GA_ONELINER_FACTS.map((row) => {
  const hi = GA_ONELINER_FACTS_HI[row.id];
  return hi
    ? { ...row, prompt: hi.prompt, answer: hi.answer, monthTag: hi.monthTag ?? row.monthTag }
    : row;
});

const PIB_MONTHS_HI_LIST: GaPibMonth[] = GA_PIB_MONTHS.map((m) => {
  const hiM = GA_PIB_HI[m.id];
  if (!hiM) return m;
  return {
    ...m,
    label: hiM.label,
    shortLabel: hiM.shortLabel,
    windowLabel: hiM.windowLabel,
    summary: hiM.summary,
    sourceLabel: hiM.sourceLabel ?? m.sourceLabel,
    items: m.items.map((it) => {
      const hiIt = hiM.items[it.id];
      if (!hiIt) return it;
      return {
        ...it,
        dateLabel: hiIt.dateLabel ?? it.dateLabel,
        title: hiIt.title,
        ministry: hiIt.ministry,
        headline: hiIt.headline,
        keyPoints: hiIt.keyPoints,
        examAngle: hiIt.examAngle,
        trap: hiIt.trap ?? it.trap,
        sourceLabel: hiIt.sourceLabel ?? it.sourceLabel,
      };
    }),
    watchlist: m.watchlist?.map((w) => {
      const hiW = hiM.watchlist?.[w.id];
      if (!hiW) return w;
      return {
        ...w,
        title: hiW.title,
        expectedWindow: hiW.expectedWindow,
        stream: hiW.stream,
        whyItMatters: hiW.whyItMatters,
        watchFor: hiW.watchFor,
        examNote: hiW.examNote ?? w.examNote,
      };
    }),
  };
});

const PIB_BY_ID_HI: Record<string, GaPibMonth> = PIB_MONTHS_HI_LIST.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<string, GaPibMonth>
);

const PILLARS_HI_LIST: GaPillarMeta[] = GA_PILLARS.map((p) => {
  const hi = GA_PILLARS_HI[p.id];
  return hi
    ? {
        ...p,
        label: hi.label,
        shortLabel: hi.shortLabel,
        weightPctLabel: hi.weightPctLabel,
        tagline: hi.tagline,
      }
    : p;
});

const PILLAR_MAP_HI: Record<GaPillarId, GaPillarMeta> = PILLARS_HI_LIST.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<GaPillarId, GaPillarMeta>
);

export function getGaCapsules(lang: GaLang): GaCapsule[] {
  return lang === 'hi' ? CAPSULES_HI_LIST : ALL_GA_CAPSULES;
}

export function getGaCapsuleOverview(id: string, lang: GaLang, fallback?: string): string {
  if (lang === 'hi') {
    return ALL_CAPSULES_HI_MAP[id]?.overview ?? fallback ?? GA_CAPSULE_OVERVIEWS[id] ?? '';
  }
  return fallback ?? GA_CAPSULE_OVERVIEWS[id] ?? '';
}

export function getGaQuestions(lang: GaLang): GaQuestion[] {
  return lang === 'hi' ? QUESTIONS_HI_LIST : ALL_GA_QUESTIONS;
}

export function getGaNumberFacts(lang: GaLang): GaNumberFact[] {
  return lang === 'hi' ? NUMBER_FACTS_HI_LIST : GA_NUMBER_FACTS;
}

export function getGaAcronymFacts(lang: GaLang): GaAcronymFact[] {
  return lang === 'hi' ? ACRONYM_FACTS_HI_LIST : GA_ACRONYM_FACTS;
}

export function getGaReportMatrix(lang: GaLang): GaReportMatrixRow[] {
  return lang === 'hi' ? REPORT_MATRIX_HI_LIST : GA_REPORT_MATRIX;
}

export function getGaOneLinerFacts(lang: GaLang): GaOneLinerFact[] {
  return lang === 'hi' ? ONELINER_FACTS_HI_LIST : GA_ONELINER_FACTS;
}

export function getGaEliteCheatSheet(lang: GaLang) {
  return lang === 'hi' ? GA_ELITE_CHEAT_SHEET_HI : GA_ELITE_CHEAT_SHEET;
}

export function getGaPibMonths(lang: GaLang): GaPibMonth[] {
  return lang === 'hi' ? PIB_MONTHS_HI_LIST : GA_PIB_MONTHS;
}

export function getGaPibById(lang: GaLang): Record<string, GaPibMonth> {
  return lang === 'hi' ? PIB_BY_ID_HI : GA_PIB_BY_ID;
}

export function getGaPillars(lang: GaLang): GaPillarMeta[] {
  return lang === 'hi' ? PILLARS_HI_LIST : GA_PILLARS;
}

export function getGaPillarMap(lang: GaLang): Record<GaPillarId, GaPillarMeta> {
  return lang === 'hi' ? PILLAR_MAP_HI : GA_PILLAR_MAP;
}

export function getGaLiveMpc(lang: GaLang) {
  return lang === 'hi' ? LIVE_MPC_SNAPSHOT_HI : LIVE_MPC_SNAPSHOT;
}

export function getGaWindowLabel(lang: GaLang): string {
  return lang === 'hi' ? GA_WINDOW_LABEL_HI : GA_WINDOW_LABEL;
}

export function getGaVerifiedAsOfLabel(lang: GaLang): string {
  return lang === 'hi'
    ? GA_PIB_VERIFIED_ASOF.replace('Dec', 'दिसम्बर').replace('Jan', 'जनवरी')
    : GA_PIB_VERIFIED_ASOF;
}

export function getGaModules(lang: GaLang) {
  if (lang === 'en') return GA_MODULES;
  return GA_MODULES.map((m) => ({ ...m, ...GA_MODULES_HI[m.id] }));
}

export function getGaUnits(lang: GaLang) {
  if (lang === 'en') return GA_UNITS;
  return GA_UNITS.map((u) => ({ ...u, title: GA_UNITS_HI[u.id] ?? u.title }));
}
