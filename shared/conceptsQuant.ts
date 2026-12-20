import { QUANT_CONCEPTS_PART_1 } from './conceptsQuantPart1';
import { QUANT_CONCEPTS_PART_2 } from './conceptsQuantPart2';
import { QUANT_CONCEPTS_PART_3 } from './conceptsQuantPart3';
import { ConceptLesson } from './conceptsTypes';

/**
 * COMPLETE Quantitative Aptitude syllabus (24 detailed master lessons) covering
 * 100% of RBI Grade A, SBI PO Prelims & Mains, SSC CGL foundations, and every
 * pattern appearing inside the 1,031-question bank.
 */
export const QUANT_CONCEPTS: ConceptLesson[] = [
  ...QUANT_CONCEPTS_PART_1,
  ...QUANT_CONCEPTS_PART_2,
  ...QUANT_CONCEPTS_PART_3,
];
