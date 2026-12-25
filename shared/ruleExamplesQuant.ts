import { QUANT_RULE_EXAMPLES_PART_1 } from './ruleExamplesQuantPart1';
import { QUANT_RULE_EXAMPLES_PART_2 } from './ruleExamplesQuantPart2';
import { QUANT_RULE_EXAMPLES_PART_3 } from './ruleExamplesQuantPart3';
import type { RuleQuickExample } from './ruleExamplesTypes';

export type { RuleQuickExample };

/**
 * Step-by-step worked examples rendered directly below every Quant core concept
 * on both Web (LibraryView) and Mobile (ConceptReaderModal & ConceptQuickSheet).
 * Covers all 24 Quant chapters and 160 core concepts.
 */
export const QUANT_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...QUANT_RULE_EXAMPLES_PART_1,
  ...QUANT_RULE_EXAMPLES_PART_2,
  ...QUANT_RULE_EXAMPLES_PART_3,
};
