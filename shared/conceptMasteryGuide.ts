import { CONCEPT_MASTERY_QUANT_1 } from './conceptMasteryQuant1';
import { CONCEPT_MASTERY_QUANT_2 } from './conceptMasteryQuant2';
import { CONCEPT_MASTERY_REASONING } from './conceptMasteryReasoning';
import type { ConceptMasteryGuide } from './conceptMasteryTypes';

export type {
  ConceptMasteryGuide,
  MethodComparison,
  SecondaryMethodCard,
  VisualFlowStep,
} from './conceptMasteryTypes';

export const CONCEPT_MASTERY_GUIDES: Record<string, ConceptMasteryGuide> = {
  ...CONCEPT_MASTERY_QUANT_1,
  ...CONCEPT_MASTERY_QUANT_2,
  ...CONCEPT_MASTERY_REASONING,
};
