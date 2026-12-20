export type ConceptVisualKey =
  | 'fractions'
  | 'squares'
  | 'cubes'
  | 'primes'
  | 'alphabet_coding'
  | 'boats'
  | 'si_ci'
  | 'profit_loss'
  | 'faulty_weight'
  | 'pie_di'
  | 'table_di'
  | 'approx'
  | 'number_series'
  | 'quadratic'
  | 'work_lcm'
  | 'mixture'
  | 'train_speed'
  | 'probability'
  | 'data_suff'
  | 'syllogism'
  | 'inequality'
  | 'seating'
  | 'blood_relations'
  | 'average_dev';

/**
 * Concept keys backed by real 3D studio JPGs inside Neon Object Storage (`uploads` bucket).
 * Only verified existing objects are listed here so the client never gets a 404.
 * The remaining keys (`alphabet_coding`, `quadratic`, `work_lcm`, `mixture`, `train_speed`,
 * `table_di`, `syllogism`) render bespoke shaded SVG thumbnails until dedicated JPGs are added.
 */
export const CONCEPT_OBJECT_KEYS: Partial<Record<ConceptVisualKey, string>> = {
  fractions: 'concepts/fractions.jpg',
  squares: 'concepts/squares.jpg',
  cubes: 'concepts/cubes.jpg',
  primes: 'concepts/primes.jpg',
  boats: 'concepts/boats.jpg',
  si_ci: 'concepts/si_ci.jpg',
  profit_loss: 'concepts/profit_loss.jpg',
  faulty_weight: 'concepts/inequality.jpg', // tilted brass balance scale
  pie_di: 'concepts/di_ratios.jpg',
  approx: 'concepts/speed_math.jpg',
  number_series: 'concepts/series_quad.jpg',
  probability: 'concepts/probability.jpg',
  data_suff: 'concepts/data_suff.jpg',
  inequality: 'concepts/inequality.jpg',
  seating: 'concepts/reasoning.jpg', // 6 chairs around marble table
  blood_relations: 'concepts/blood_relations.jpg',
  average_dev: 'concepts/average_dev.jpg',
};

export const CONCEPT_LABELS: Record<ConceptVisualKey, string> = {
  fractions: 'Fractions & %',
  squares: 'Squares & Roots',
  cubes: 'Cubes & Cube Roots',
  primes: 'Prime Tables',
  alphabet_coding: 'A–Z Coding',
  boats: 'Boats & Streams',
  si_ci: 'SI & CI',
  profit_loss: 'Profit & Loss',
  faulty_weight: 'Faulty Weight',
  pie_di: 'Pie & Ratio DI',
  table_di: 'Table DI',
  approx: 'Speed & Approx',
  number_series: 'Number Series',
  quadratic: 'Quadratic',
  work_lcm: 'Time & Work',
  mixture: 'Mixtures',
  train_speed: 'Trains & Speed',
  probability: 'Probability',
  data_suff: 'DS & Q1/Q2',
  syllogism: 'Syllogism',
  inequality: 'Inequality',
  seating: 'Seating Puzzle',
  blood_relations: 'Blood Relations',
  average_dev: 'Averages',
};

export function resolveConceptVisualKey(params: {
  topicId: string;
  trapTag?: string | null;
  subtopic?: string;
  cardId?: string | null;
  questionKey?: string;
  prompt?: string;
}): ConceptVisualKey {
  const blob = `${params.questionKey ?? ''} ${params.cardId ?? ''} ${params.subtopic ?? ''} ${params.prompt ?? ''}`.toLowerCase();

  // High-precision trap & subtopic matching first so EVERY question shows its exact relevant picture
  if (
    params.trapTag === 'faulty_weight_base_trap' ||
    blob.includes('dishonest') ||
    blob.includes('faulty weight') ||
    blob.includes('800g') ||
    blob.includes('900g')
  ) {
    return 'faulty_weight';
  }
  if (
    blob.includes('seating') ||
    blob.includes('anti-clockwise') ||
    blob.includes('clockwise') ||
    blob.includes('opposite to') ||
    blob.includes('sits 2nd') ||
    blob.includes('sits immediately') ||
    blob.includes('sits directly')
  ) {
    return 'seating';
  }
  if (
    blob.includes('table di') ||
    blob.includes('di-set-bank-table') ||
    blob.includes(':bt-q') ||
    blob.includes('gnpa') ||
    blob.includes('credit-deposit') ||
    blob.includes('cd ratio')
  ) {
    return 'table_di';
  }
  if (
    blob.includes('coded-blood') ||
    blob.includes('coded-gender') ||
    blob.includes('father of') ||
    blob.includes('sister of') ||
    blob.includes('blood relation')
  ) {
    return 'blood_relations';
  }
  if (
    params.trapTag === 'deviation_avg_trap' ||
    blob.includes('deviation') ||
    blob.includes('shifting') ||
    blob.includes('weighted avg') ||
    blob.includes('combined average') ||
    blob.includes('average of')
  ) {
    return 'average_dev';
  }
  if (
    params.trapTag === 'train_ms_kmh_trap' ||
    blob.includes('train') ||
    blob.includes('km/h') ||
    blob.includes('m/s')
  ) {
    return 'train_speed';
  }
  if (
    blob.includes('cross-mult') ||
    blob.includes('income ratio') ||
    blob.includes('partnership') ||
    blob.includes('profit sharing')
  ) {
    return 'pie_di';
  }
  if (
    blob.includes('ba-ages-gap') ||
    blob.includes('age gap')
  ) {
    return 'average_dev';
  }
  if (
    params.trapTag === 'alligation_trap' ||
    blob.includes('alligation') ||
    blob.includes('mixture') ||
    blob.includes('milk') ||
    blob.includes('mix-40-4')
  ) {
    return 'mixture';
  }
  if (
    blob.includes('ba-work-lcm') ||
    blob.includes('ba-efficiency') ||
    blob.includes('st-lcm-work') ||
    blob.includes('work-') ||
    blob.includes('eff-2x') ||
    blob.includes('lcm-leave-early') ||
    (params.topicId === 'bank-arithmetic' &&
      (blob.includes('days') || blob.includes('efficient') || blob.includes('finishes') || blob.includes('pipe')))
  ) {
    return 'work_lcm';
  }
  if (
    blob.includes('ba-prob') ||
    blob.includes('prob-') ||
    blob.includes('coin') ||
    blob.includes('dice') ||
    blob.includes('probability')
  ) {
    return 'probability';
  }
  if (blob.includes('ap-cbrt-snap') || blob.includes('∛')) {
    return 'cubes';
  }
  if (blob.includes('ap-sqrt-round') || blob.includes('sqrt1600') || blob.includes('diff-squares')) {
    return 'squares';
  }
  if (
    blob.includes('br-only') ||
    params.trapTag === 'syllogism_only_few_trap' ||
    blob.includes('syllogism') ||
    blob.includes('loans are bonds')
  ) {
    return 'syllogism';
  }
  if (
    blob.includes('br-either-or') ||
    blob.includes('br-ineq') ||
    params.trapTag === 'inequality_either_or_trap' ||
    blob.includes('inequality')
  ) {
    return 'inequality';
  }
  if (
    blob.includes('br-rev-coding') ||
    blob.includes('rev-cat') ||
    blob.includes('opposite-pair') ||
    blob.includes('coding') ||
    blob.includes('alphabet')
  ) {
    return 'alphabet_coding';
  }

  switch (params.topicId) {
    case 'fractions':
    case 'pct-to-fractions':
      return 'fractions';
    case 'squares-10-20':
    case 'squares-21-50':
      return 'squares';
    case 'cubes-1-30':
      return 'cubes';
    case 'prime-tables-50':
      return 'primes';
    case 'alphabet-codes':
      return 'alphabet_coding';
    case 'boats-streams':
      return 'boats';
    case 'si-ci':
      return 'si_ci';
    case 'profit-loss':
      return 'profit_loss';
    case 'data-interpretation':
      return 'pie_di';
    case 'rbi-approx':
      return 'approx';
    case 'number-series':
      return 'number_series';
    case 'quadratic':
      return 'quadratic';
    case 'bank-arithmetic':
      return 'mixture';
    case 'bank-reasoning':
      return 'syllogism';
    case 'mains-ds-qty':
    case 'rbi-finance-quant':
      return 'data_suff';
    default:
      return 'approx';
  }
}
