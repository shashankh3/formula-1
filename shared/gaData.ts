import { GA_BANKING_CAPSULES, GA_BANKING_QUESTIONS } from './gaDataBanking';
import { GA_ECONOMY_CAPSULES, GA_ECONOMY_QUESTIONS } from './gaDataEconomySchemes';
import { GA_ELITE_CHEAT_SHEET, GA_ELITE_QUESTIONS } from './gaDataEliteRbi';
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
import { GA_GAPFILL_CAPSULES, GA_GAPFILL_QUESTIONS } from './gaDataGapFill';
import {
  GA_MISSING_MATRIX_ACRONYM_FACTS,
  GA_MISSING_MATRIX_CAPSULES,
  GA_MISSING_MATRIX_NUMBER_FACTS,
  GA_MISSING_MATRIX_REPORT_MATRIX,
  GA_ONELINER_FACTS as BASE_GA_ONELINER_FACTS,
} from './gaDataMissingMatrix';
import { GA_MISSING_MATRIX_QUESTIONS } from './gaDataMissingMatrixQuestions';
import {
  GA_RBI_OFFICIAL_H2_ACRONYM_FACTS,
  GA_RBI_OFFICIAL_H2_CAPSULES,
  GA_RBI_OFFICIAL_H2_NUMBER_FACTS,
  GA_RBI_OFFICIAL_H2_QUESTIONS,
  GA_RBI_OFFICIAL_H2_REPORT_MATRIX,
} from './gaDataRbiOfficialH2';
import { GA_REPORTS_CA_CAPSULES, GA_REPORTS_CA_QUESTIONS } from './gaDataReportsCA';
import {
  GA_ACRONYM_FACTS as BASE_GA_ACRONYM_FACTS,
  GA_NUMBER_FACTS as BASE_GA_NUMBER_FACTS,
  GA_REPORT_MATRIX as BASE_GA_REPORT_MATRIX,
  GA_STATIC_CAPSULES,
  GA_STATIC_QUESTIONS,
} from './gaDataStaticAndSheets';
import {
  GaCapsule,
  GaModuleId,
  GaPillarId,
  GaQuestion,
  GaUnitId,
} from './gaTypes';

/**
 * Central unit/module tagging.
 *
 * Every capsule/question in the RBI Grade A bank must carry a `unitId` (1–18)
 * and matching `moduleId` (module-1…module-4) so unit-wise drills, readiness
 * breakdowns and coverage audits never drop an item.
 *
 * Resolution order:
 *   Capsules: explicit override map → existing capsule.unitId → prefix rule → pillar default
 *   Questions: existing question.unitId → capsule's normalized unit → orphan fallback → pillar default
 * Module is always derived from the final unit (U1–6 → m1, U7–10 → m2,
 * U11–15 → m3, U16–18 → m4).
 */
const MODULE_BY_UNIT: Record<GaUnitId, GaModuleId> = {
  1: 'module-1',
  2: 'module-1',
  3: 'module-1',
  4: 'module-1',
  5: 'module-1',
  6: 'module-1',
  7: 'module-2',
  8: 'module-2',
  9: 'module-2',
  10: 'module-2',
  11: 'module-3',
  12: 'module-3',
  13: 'module-3',
  14: 'module-3',
  15: 'module-3',
  16: 'module-4',
  17: 'module-4',
  18: 'module-4',
};

const PILLAR_DEFAULT_UNIT: Record<GaPillarId, GaUnitId> = {
  'rbi-mpc': 1,
  'banking-markets': 4,
  'payments-cbdc': 5,
  'govt-schemes': 10,
  'budget-survey': 8,
  'reports-indices': 11,
  'esi-intl': 13,
  'static-gk': 18,
};

const CAPSULE_UNIT_OVERRIDE: Record<string, GaUnitId> = {
  // RBI & monetary policy
  'rbi-crr-slr-daily-rule': 2,
  'rbi-mpc-h2-2026-liquidity': 2,
  'rbi-july-1-18-2026': 3,
  'rbi-circulars-h2-2026': 3,
  'rbi-sebi-year-end-2026': 3,
  // Banking, markets & deals
  'nbfc-sbr-regulators': 6,
  'regulators-aifis-markets-2026': 6,
  'ca-multilateral-loans-h2-2026': 12,
  'static-banks-committees-2026': 17,
  'static-finance-instruments-anchors': 17,
  // Macro, fiscal & external sector
  'macro-gdp-forecasts-fy27': 7,
  'external-bop-fdi-ftas-2026': 9,
  'esi-forex-reserves': 9,
  // Summits, awards & international orgs
  'ca-summits-isro-defence-h2-2026': 14,
  'ca-awards-nobel-booker-2026': 15,
  'ca-sports-appts-obits-days-h2-2026': 15,
  'esi-intl-orgs-2026': 16,
  'static-intl-orgs-heads-2026': 16,
  'tracker-dec24-jan18-pending': 13,
  // Current-linked static anchors
  'static-constitution-acts': 17,
  'static-markets-nse-bse': 17,
};

/** Five orphan questions have no capsuleId — pin them explicitly. */
const ORPHAN_QUESTION_UNIT: Record<string, GaUnitId> = {
  'ga-bk-34': 4,
  'ga-bk-37': 4,
  'ga-bk-38': 5,
  'ga-st-14': 17,
  'ga-st-15': 5,
};

function resolveCapsuleUnit(capsule: GaCapsule): GaUnitId {
  if (CAPSULE_UNIT_OVERRIDE[capsule.id] !== undefined) return CAPSULE_UNIT_OVERRIDE[capsule.id];
  if (capsule.unitId !== undefined) return capsule.unitId;
  if (capsule.pillar === 'esi-intl') {
    if (capsule.id.startsWith('ca-summits-')) return 14;
    if (capsule.id.startsWith('ca-awards-') || capsule.id.startsWith('ca-sports-')) return 15;
  }
  return PILLAR_DEFAULT_UNIT[capsule.pillar];
}

const RAW_GA_CAPSULES: GaCapsule[] = [
  ...GA_BANKING_CAPSULES,
  ...GA_ECONOMY_CAPSULES,
  ...GA_REPORTS_CA_CAPSULES,
  ...GA_STATIC_CAPSULES,
  ...GA_M1M2_EXPANSION_CAPSULES,
  ...GA_M3M4_EXPANSION_CAPSULES,
  ...GA_GAPFILL_CAPSULES,
  ...GA_RBI_OFFICIAL_H2_CAPSULES,
  ...GA_MISSING_MATRIX_CAPSULES,
];

const RAW_GA_QUESTIONS: GaQuestion[] = [
  ...GA_BANKING_QUESTIONS,
  ...GA_ECONOMY_QUESTIONS,
  ...GA_REPORTS_CA_QUESTIONS,
  ...GA_STATIC_QUESTIONS,
  ...GA_M1M2_EXPANSION_QUESTIONS,
  ...GA_M3M4_EXPANSION_QUESTIONS,
  ...GA_GAPFILL_QUESTIONS,
  ...GA_RBI_OFFICIAL_H2_QUESTIONS,
  ...GA_MISSING_MATRIX_QUESTIONS,
  ...GA_ELITE_QUESTIONS,
];

const CAPSULE_UNIT_BY_ID: Record<string, GaUnitId> = {};

export const ALL_GA_CAPSULES: GaCapsule[] = RAW_GA_CAPSULES.map((capsule) => {
  const unitId = resolveCapsuleUnit(capsule);
  CAPSULE_UNIT_BY_ID[capsule.id] = unitId;
  return {
    ...capsule,
    unitId,
    moduleId: MODULE_BY_UNIT[unitId],
  };
});

export const ALL_GA_QUESTIONS: GaQuestion[] = RAW_GA_QUESTIONS.map((question) => {
  const capsuleUnit = question.capsuleId ? CAPSULE_UNIT_BY_ID[question.capsuleId] : undefined;
  const unitId =
    question.unitId ??
    capsuleUnit ??
    ORPHAN_QUESTION_UNIT[question.id] ??
    PILLAR_DEFAULT_UNIT[question.pillar];
  return {
    ...question,
    unitId,
    moduleId: MODULE_BY_UNIT[unitId],
  };
});

export const GA_NUMBER_FACTS = [
  ...BASE_GA_NUMBER_FACTS,
  ...GA_EXTRA_NUMBER_FACTS,
  ...GA_RBI_OFFICIAL_H2_NUMBER_FACTS,
  ...GA_MISSING_MATRIX_NUMBER_FACTS,
];
export const GA_ACRONYM_FACTS = [
  ...BASE_GA_ACRONYM_FACTS,
  ...GA_EXTRA_ACRONYM_FACTS,
  ...GA_RBI_OFFICIAL_H2_ACRONYM_FACTS,
  ...GA_MISSING_MATRIX_ACRONYM_FACTS,
];
export const GA_REPORT_MATRIX = [
  ...BASE_GA_REPORT_MATRIX,
  ...GA_EXTRA_REPORT_MATRIX,
  ...GA_RBI_OFFICIAL_H2_REPORT_MATRIX,
  ...GA_MISSING_MATRIX_REPORT_MATRIX,
];
export const GA_ONELINER_FACTS = BASE_GA_ONELINER_FACTS;
export { GA_ELITE_CHEAT_SHEET };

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

export {
  GA_PIB_BY_ID,
  GA_PIB_CATEGORIES,
  GA_PIB_DEFAULT_MONTH_ID,
  GA_PIB_MONTHS,
  GA_PIB_TOTAL_ENTRIES,
  GA_PIB_TOTAL_VERIFIED_ITEMS,
  GA_PIB_TOTAL_WATCH_ITEMS,
  GA_PIB_VERIFIED_ASOF,
  GA_PIB_VERIFIED_MONTHS,
} from './gaPibData';
