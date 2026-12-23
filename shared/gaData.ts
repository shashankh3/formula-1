import { GA_BANKING_CAPSULES, GA_BANKING_QUESTIONS } from './gaDataBanking';
import { GA_ECONOMY_CAPSULES, GA_ECONOMY_QUESTIONS } from './gaDataEconomySchemes';
import {
  GA_M1M2_EXPANSION_CAPSULES,
  GA_M1M2_EXPANSION_QUESTIONS,
} from './gaDataExpansionM1M2';
import {
  GA_EXTRA_ACRONYM_FACTS,
  GA_EXTRA_NUMBER_FACTS,
  GA_EXTRA_REPORT_MATRIX,
  GA_M3M4_EXPANSION_CAPSULES,
  GA_M3M4_EXPANSION_QUESTIONS,
} from './gaDataExpansionM3M4';
import { GA_REPORTS_CA_CAPSULES, GA_REPORTS_CA_QUESTIONS } from './gaDataReportsCA';
import {
  GA_ACRONYM_FACTS as BASE_GA_ACRONYM_FACTS,
  GA_NUMBER_FACTS as BASE_GA_NUMBER_FACTS,
  GA_REPORT_MATRIX as BASE_GA_REPORT_MATRIX,
  GA_STATIC_CAPSULES,
  GA_STATIC_QUESTIONS,
} from './gaDataStaticAndSheets';
import { GaCapsule, GaQuestion } from './gaTypes';

export const ALL_GA_CAPSULES: GaCapsule[] = [
  ...GA_BANKING_CAPSULES,
  ...GA_ECONOMY_CAPSULES,
  ...GA_REPORTS_CA_CAPSULES,
  ...GA_STATIC_CAPSULES,
  ...GA_M1M2_EXPANSION_CAPSULES,
  ...GA_M3M4_EXPANSION_CAPSULES,
];

export const ALL_GA_QUESTIONS: GaQuestion[] = [
  ...GA_BANKING_QUESTIONS,
  ...GA_ECONOMY_QUESTIONS,
  ...GA_REPORTS_CA_QUESTIONS,
  ...GA_STATIC_QUESTIONS,
  ...GA_M1M2_EXPANSION_QUESTIONS,
  ...GA_M3M4_EXPANSION_QUESTIONS,
];

export const GA_NUMBER_FACTS = [...BASE_GA_NUMBER_FACTS, ...GA_EXTRA_NUMBER_FACTS];
export const GA_ACRONYM_FACTS = [...BASE_GA_ACRONYM_FACTS, ...GA_EXTRA_ACRONYM_FACTS];
export const GA_REPORT_MATRIX = [...BASE_GA_REPORT_MATRIX, ...GA_EXTRA_REPORT_MATRIX];

export const GA_CAPSULE_BY_ID: Record<string, GaCapsule> = ALL_GA_CAPSULES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, GaCapsule>
);

export const GA_QUESTION_BY_ID: Record<string, GaQuestion> = ALL_GA_QUESTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, GaQuestion>
);
