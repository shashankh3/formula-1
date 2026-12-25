import { REASONING_RULE_EXAMPLES_PART_1 } from './ruleExamplesReasoningPart1';
import { REASONING_RULE_EXAMPLES_PART_2 } from './ruleExamplesReasoningPart2';
import type { RuleQuickExample } from './ruleExamplesTypes';

export type { RuleQuickExample };

/**
 * Step-by-step worked examples rendered directly below every Reasoning core concept
 * on both Web (LibraryView) and Mobile (ConceptReaderModal & ConceptQuickSheet).
 * Covers all 12 Reasoning chapters and 75 core concepts.
 */
export const REASONING_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...REASONING_RULE_EXAMPLES_PART_1,
  ...REASONING_RULE_EXAMPLES_PART_2,
};
