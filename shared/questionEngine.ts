import { DOJO_LEVELS, DojoCardItem, DojoLevelData } from '../src/data/dojoLevelsData';
import { BANK_RBI_APPLIED_QUESTIONS, BANK_RBI_LEVELS, EXAM_TRACK_MAP } from './examCatalog';
import { RECURRING_QUANT_PART_1 } from './recurringQuantPart1';
import { RECURRING_QUANT_PART_2 } from './recurringQuantPart2';
import { SBI_PO_2025_QUANT } from './sbiPo2025Quant';
import { SBI_PO_2025_REASONING } from './sbiPo2025Reasoning';
import { SBI_PO_MAINS_QUANT } from './sbiPoMainsQuant';
import { SBI_PO_MAINS_REASONING } from './sbiPoMainsReasoning';
import { STUDIFIED_APPLIED_QUESTIONS, STUDIFIED_PLAYBOOK_CARDS } from './studifiedPlaybook';
import { ExamFocus, QuestionSpec, SkillType } from './types';

export const ALL_EXAM_LEVELS: DojoLevelData[] = [...DOJO_LEVELS, ...BANK_RBI_LEVELS];

export const TRAP_METADATA: Record<string, { title: string; description: string }> = {
  sign_confusion: {
    title: 'B vs S Sign Confusion',
    description: 'Swapping (D+U)/2 vs (D−U)/2 or Downstream vs Upstream signs.',
  },
  roundtrip_2b_vs_2s_trap: {
    title: 'Total T vs Gap ΔT Denominator',
    description: 'Using 2S instead of 2B for total round-trip time T (or vice versa).',
  },
  si_vs_ci_power_trap: {
    title: 'SI Linear vs CI Power Trap',
    description: 'Adding years linearly in Compound Interest instead of multiplying powers, or forgetting (n−1) in SI.',
  },
  diff_2y_vs_3y_ratio: {
    title: '2-Year vs 3-Year CI−SI Ratio',
    description: 'Confusing 2Y ratio (1 : n²) with 3Y ratio ((3n+1) : n³).',
  },
  equal_cp_vs_sp_trap: {
    title: 'Equal CP vs Equal SP Twin Trap',
    description: 'Equal CP (±x%) gives 0% net; Equal SP (±x%) always loses (x²/100)%.',
  },
  faulty_weight_base_trap: {
    title: 'Faulty Weight Base Error',
    description: 'Dividing by 1000g claimed weight instead of actual weight leaving the shop.',
  },
  free_items_denominator_trap: {
    title: 'Buy X Get Y Free Denominator',
    description: 'Dividing free items Y by X instead of total items (X + Y).',
  },
  sp_profit_base_trap: {
    title: 'Profit/Loss Base Trap (CP vs SP)',
    description: 'Forgetting base adjusts to N−K (gain) or N+K (loss) when profit/loss is measured on SP.',
  },
  gt_100_split_trap: {
    title: '>100% Fraction Split Slip',
    description: 'Misreading 100% + x% improper fractions (e.g. 137.5% = 11/8, 116.67% = 7/6).',
  },
  reverse_rank_27_slip: {
    title: 'Alphabet Forward vs Reverse (Sum 27)',
    description: 'Confusing forward rank (A=1..Z=26) with reverse rank (27 − pos).',
  },
  same_unit_digit_slip: {
    title: 'Middle-Digit Slip in Squares/Cubes/Primes',
    description: 'Getting the last digit right on squares, cubes, or prime tables while missing the tens/hundreds.',
  },
  fraction_family_confusion: {
    title: 'Fraction Family Mix-Up',
    description: 'Mixing up sibling numerators or denominators inside 1/7, 1/8, 1/12, 1/15, 1/16 families.',
  },
  money_multiplier_trap: {
    title: 'Money Multiplier / CRR Slip',
    description: 'Multiplying deposit by CRR% instead of dividing by decimal CRR (M = 1/CRR).',
  },
  real_vs_nominal_trap: {
    title: 'Real vs Nominal / EAR Slip',
    description: 'Adding inflation instead of subtracting (r ≈ i − π) or confusing nominal rate with EAR.',
  },
  rule72_slip: {
    title: 'Rule of 72 vs Rule of 114',
    description: 'Using 72 (doubling) for tripling problems instead of 114 (tripling).',
  },
  breakeven_margin_trap: {
    title: 'Break-Even / Quick Ratio Base Error',
    description: 'Dividing Fixed Cost by SP instead of (SP − VC), or keeping Inventory inside Quick Assets.',
  },
  pie_deg_pct_trap: {
    title: 'Pie Degree ↔ Percentage Slip',
    description: 'Misconverting sector angle (1% = 3.6°, 18° = 5%, 72° = 20%).',
  },
  pct_more_vs_of_trap: {
    title: '"% More" vs "% Of" / Percentage Points',
    description: 'Forgetting base switch on reverse % comparison, or reading percentage points as relative % growth.',
  },
  approx_rounding_trap: {
    title: 'Approximation & BODMAS Drift',
    description: 'Evaluating ÷ before "of", or over-rounding both terms in the same direction.',
  },
  series_wrong_term_trap: {
    title: 'Number Series Pattern Misread',
    description: 'Missing ×0.5 dip patterns, n³−n offsets, or prime gaps (skipping 9).',
  },
  quadratic_cnd_trap: {
    title: 'Quadratic CND & √x Principal Root Trap',
    description: 'Factoring needlessly when both c < 0 (with a > 0 in standard form — instant CND), or treating √16 as ±4 instead of +4.',
  },
  quadratic_coeff_trap: {
    title: 'Quadratic Sign or Leading Coefficient Trap',
    description: 'Swapping root sign pairs or forgetting to scale by leading coefficient "a".',
  },
  mixture_replacement_trap: {
    title: 'Linear Mixture / Efficiency Slip',
    description: 'Subtracting replaced quantity linearly instead of multiplying (1 − x/V)ⁿ, or mis-scaling combined work.',
  },
  train_ms_kmh_trap: {
    title: 'Train 5/18 vs 18/5 Conversion Trap',
    description: 'Swapping 5/18 (km/h → m/s) with 18/5 (m/s → km/h).',
  },
  syllogism_only_few_trap: {
    title: '"Only a Few" Syllogism Trap',
    description: 'Forgetting "Only a few A are B" means BOTH Some A are B AND Some A are NOT B.',
  },
  inequality_either_or_trap: {
    title: 'Inequality Either–Or Pair Trap',
    description: 'Declaring Neither when matching endpoints split P ≥ S into P > S and P = S.',
  },
  deviation_avg_trap: {
    title: 'Deviation / Shifting Average Slip',
    description: 'Forgetting group weights or sign (+/−) when adding net deviation back to the assumed base.',
  },
  cross_mult_trap: {
    title: 'Cross-Multiplication Ratio Row Slip',
    description: 'Mixing top/bottom ratio rows or forgetting to scale the initial ratio by the solved unit.',
  },
  alligation_trap: {
    title: 'Alligation Order / Mean Bounds Slip',
    description: 'Reversing diagonal subtraction order or forgetting the Mean sits strictly between Low & High.',
  },
  ds_non_unique_trap: {
    title: 'DS Non-Unique / Leakage Trap',
    description: 'Accepting ±x as sufficient, or leaking Statement I facts while evaluating Statement II.',
  },
  qty_compare_sign_trap: {
    title: 'Quantity I vs II Sign / Fraction Trap',
    description: 'Testing only positive integers (e.g. x=2) and missing fractions (0.5) or negatives.',
  },
  input_output_shift_trap: {
    title: 'Input-Output / Coded Gender Slip',
    description: 'Tracing step-by-step instead of decoding the final step, or assuming unknown gender in coded blood.',
  },
  critical_assumption_trap: {
    title: 'Critical Reasoning Extreme Word Trap',
    description: 'Picking assumptions with extreme qualifiers (all, only, never) instead of passing the negation test.',
  },
};

export const TARGET_MS_BY_SKILL: Record<SkillType, number> = {
  recall: 4500,
  reverse: 5000,
  formula: 6500,
  trap: 7000,
  calculation: 11000,
};

export function getTopicTargetMs(topicId: string): number {
  if (
    topicId === 'boats-streams' ||
    topicId === 'si-ci' ||
    topicId === 'profit-loss' ||
    topicId === 'formula-mix' ||
    topicId === 'mains-ds-qty' ||
    topicId === 'rbi-finance-quant' ||
    topicId === 'data-interpretation' ||
    topicId === 'rbi-approx' ||
    topicId === 'number-series' ||
    topicId === 'quadratic' ||
    topicId === 'bank-arithmetic' ||
    topicId === 'bank-reasoning'
  ) {
    return 8000;
  }
  return 5000;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(arr: T[], seedStr: string): T[] {
  const rng = mulberry32(hashString(seedStr));
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickDistinctDistractors(
  correct: string,
  pool: string[],
  seedStr: string,
  needed = 3
): string[] {
  const seen = new Set<string>([correct.trim()]);
  const unique: string[] = [];
  for (const candidate of seededShuffle(pool, seedStr)) {
    const clean = candidate.trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    unique.push(clean);
    if (unique.length >= needed) break;
  }
  return unique;
}

function formatWithCommas(n: number): string {
  return n.toLocaleString('en-US');
}

function numericSameLastDigitDistractors(value: number, stepOptions: number[], seedStr: string): string[] {
  const candidates: string[] = [];
  for (const delta of stepOptions) {
    const pos = value + delta;
    const neg = value - delta;
    if (pos > 0) candidates.push(formatWithCommas(pos));
    if (neg > 0) candidates.push(formatWithCommas(neg));
  }
  return pickDistinctDistractors(formatWithCommas(value), candidates, seedStr, 3);
}

const APPLIED_TRAP_QUESTIONS: Omit<QuestionSpec, 'selectionReason'>[] = [
  // BOATS & STREAMS
  {
    questionKey: 'app:bs:avg-10-2',
    topicId: 'boats-streams',
    topicLabel: 'Boats',
    subtopic: 'Round Trip',
    cardId: 'bs-avg-speed',
    cardLabel: 'Round-Trip Avg = (B²−S²)/B',
    skillType: 'calculation',
    trapTag: 'roundtrip_2b_vs_2s_trap',
    difficulty: 2,
    targetMs: 9000,
    prompt: 'Boat speed B = 10 km/h, Stream S = 2 km/h. Average speed for an equal up & down trip?',
    options: ['9.6 km/h', '10 km/h', '9.2 km/h', '8.8 km/h'],
    correctOption: '9.6 km/h',
    explanation: 'Formula: Round-trip Avg = (B² − S²) ÷ B. Compute (10² − 2²) ÷ 10 = (100 − 4) ÷ 10 = 9.6 km/h. Because fighting the current takes longer, the average is ALWAYS slower than boat speed B (10 km/h)!',
  },
  {
    questionKey: 'app:bs:avg-15-3',
    topicId: 'boats-streams',
    topicLabel: 'Boats',
    subtopic: 'Round Trip',
    cardId: 'bs-avg-speed',
    cardLabel: 'Round-Trip Avg = (B²−S²)/B',
    skillType: 'calculation',
    trapTag: 'roundtrip_2b_vs_2s_trap',
    difficulty: 2,
    targetMs: 10000,
    prompt: 'Boat speed B = 15 km/h, Stream S = 3 km/h. Round-trip average speed for equal distance?',
    options: ['14.4 km/h', '15 km/h', '14.2 km/h', '13.8 km/h'],
    correctOption: '14.4 km/h',
    explanation: 'Formula: Round-trip Avg = (B² − S²) ÷ B. Compute (15² − 3²) ÷ 15 = (225 − 9) ÷ 15 = 216 ÷ 15 = 14.4 km/h. A moving stream always slows your round-trip average below 15 km/h.',
  },
  {
    questionKey: 'app:bs:stream-18-10',
    topicId: 'boats-streams',
    topicLabel: 'Boats',
    subtopic: 'Core',
    cardId: 'bs-stream-speed',
    cardLabel: 'Stream S = (D − U)/2',
    skillType: 'calculation',
    trapTag: 'sign_confusion',
    difficulty: 1,
    targetMs: 7000,
    prompt: 'Downstream D = 18 km/h and Upstream U = 10 km/h. Speed of the stream (S)?',
    options: ['4 km/h', '14 km/h', '8 km/h', '5 km/h'],
    correctOption: '4 km/h',
    explanation: 'Subtract to cancel the boat: Stream S = (D − U) ÷ 2. Compute (18 − 10) ÷ 2 = 8 ÷ 2 = 4 km/h. Watch out: adding them gives Boat speed B = 14 km/h, not the stream!',
  },
  {
    questionKey: 'app:bs:boat-21-13',
    topicId: 'boats-streams',
    topicLabel: 'Boats',
    subtopic: 'Core',
    cardId: 'bs-boat-speed',
    cardLabel: 'Boat B = (D + U)/2',
    skillType: 'calculation',
    trapTag: 'sign_confusion',
    difficulty: 1,
    targetMs: 7000,
    prompt: 'Downstream D = 21 km/h and Upstream U = 13 km/h. Boat speed in still water (B)?',
    options: ['17 km/h', '4 km/h', '16 km/h', '8 km/h'],
    correctOption: '17 km/h',
    explanation: 'Add to cancel the river: Boat B = (D + U) ÷ 2. Compute (21 + 13) ÷ 2 = 34 ÷ 2 = 17 km/h. Watch out: subtracting gives Stream speed S = 4 km/h!',
  },
  {
    questionKey: 'app:bs:ratio-3td',
    topicId: 'boats-streams',
    topicLabel: 'Boats',
    subtopic: 'Ratio & Traps',
    cardId: 'bs-time-ratio',
    cardLabel: 'B/S = (Tᵤ + T_d)/(Tᵤ − T_d)',
    skillType: 'trap',
    trapTag: 'sign_confusion',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'For the same distance, upstream takes 3× the time of downstream (Tᵤ = 3·T_d). Ratio B : S?',
    options: ['2 : 1', '3 : 1', '4 : 1', '3 : 2'],
    correctOption: '2 : 1',
    explanation: 'Same distance means speed flips the time ratio (D : U = 3 : 1). Add for Boat (3 + 1 = 4) and subtract for Stream (3 − 1 = 2). So B : S = 4 : 2 = 2 : 1.',
  },
  {
    questionKey: 'app:bs:timediff-dist',
    topicId: 'boats-streams',
    topicLabel: 'Boats',
    subtopic: 'Round Trip',
    cardId: 'bs-timediff-dist',
    cardLabel: 'd = ΔT(B²−S²)/2S',
    skillType: 'calculation',
    trapTag: 'roundtrip_2b_vs_2s_trap',
    difficulty: 3,
    targetMs: 12000,
    prompt: 'Boat B = 6 km/h, Stream S = 2 km/h. Upstream takes 2 hrs MORE than downstream. Distance one-way?',
    options: ['16 km', '5.33 km', '12 km', '24 km'],
    correctOption: '16 km',
    explanation: 'Because the question gives a TIME GAP (2 hrs MORE), put 2S on the bottom: d = ΔT × (B² − S²) ÷ (2S). Compute 2 × (36 − 4) ÷ 4 = 2 × 32 ÷ 4 = 16 km. (Total trip time uses 2B on the bottom instead.)',
  },

  // SI & CI
  {
    questionKey: 'app:sc:si-double-5',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: 'SI',
    cardId: 'sc-si-times-jump',
    cardLabel: 'SI: (n₁−1)/T₁ = (n₂−1)/T₂',
    skillType: 'trap',
    trapTag: 'si_vs_ci_power_trap',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'At Simple Interest, a sum doubles (2×) in 5 years. In how many years will it become 4 times?',
    options: ['15 years', '10 years', '20 years', '12 years'],
    correctOption: '15 years',
    explanation: 'In Simple Interest, only count the EXTRA interest earned (n − 1). To double (2×) adds +1 part in 5 years. To become 4× adds +3 parts, which takes 3 × 5 = 15 years. (10 years is the Compound Interest trap!)',
  },
  {
    questionKey: 'app:sc:ci-double-5',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: 'CI',
    cardId: 'sc-ci-ktimes',
    cardLabel: 'CI: T → k× | m·T → kᵐ×',
    skillType: 'trap',
    trapTag: 'si_vs_ci_power_trap',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'At Compound Interest, a sum doubles (2×) in 5 years. In how many years will it become 8 times?',
    options: ['15 years', '20 years', '35 years', '10 years'],
    correctOption: '15 years',
    explanation: 'In Compound Interest, the money multiplies by 2 every 5 years: 2× in 5y → 4× in 10y → 8× in 15y. Since 8 = 2³, it takes 3 × 5 = 15 years. (Simple Interest would need 35 years!)',
  },
  {
    questionKey: 'app:sc:ci-double-4',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: 'CI',
    cardId: 'sc-ci-ktimes',
    cardLabel: 'CI: T → k× | m·T → kᵐ×',
    skillType: 'trap',
    trapTag: 'si_vs_ci_power_trap',
    difficulty: 2,
    targetMs: 7500,
    prompt: 'At Compound Interest, money becomes 3× in 4 years. When does it become 27×?',
    options: ['12 years', '36 years', '16 years', '52 years'],
    correctOption: '12 years',
    explanation: 'In Compound Interest, every 4 years multiplies the sum by 3: 3× in 4y → 9× in 8y → 27× in 12y. Since 27 = 3³, it takes 3 × 4 = 12 years.',
  },
  {
    questionKey: 'app:sc:diff2-5k',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: '2Y/3Y Diff',
    cardId: 'sc-2yr-diff',
    cardLabel: '2Y Diff = P(R/100)²',
    skillType: 'calculation',
    trapTag: 'diff_2y_vs_3y_ratio',
    difficulty: 2,
    targetMs: 9000,
    prompt: 'Find the 2-year (CI − SI) difference on ₹5,000 at 10% p.a.',
    options: ['₹50', '₹500', '₹100', '₹25'],
    correctOption: '₹50',
    explanation: '10% of ₹5,000 is ₹500 (Year 1 interest). The 2-year CI − SI gap is just 10% interest earned on that ₹500 → 10% of ₹500 = ₹50. (Shortcut: 5,000 ÷ 10² = ₹50.)',
  },
  {
    questionKey: 'app:sc:diff2-rate',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: '2Y/3Y Diff',
    cardId: 'sc-rate-from-diff',
    cardLabel: 'R% = (CI₂−SI₂)/(SI₂/2)',
    skillType: 'calculation',
    trapTag: 'diff_2y_vs_3y_ratio',
    difficulty: 2,
    targetMs: 10000,
    prompt: 'For a sum over 2 years, SI = ₹400 and CI = ₹420. What is the annual rate R%?',
    options: ['10%', '5%', '20%', '12%'],
    correctOption: '10%',
    explanation: 'Over 2 years, Simple Interest splits evenly: ₹400 ÷ 2 = ₹200 per year. Compound Interest earned ₹20 extra (₹420 − ₹400), which is interest on Year 1’s ₹200. Rate = (20 ÷ 200) × 100 = 10%. (Dividing by ₹400 wrongly gives 5%!)',
  },
  {
    questionKey: 'app:sc:diff3-10k',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: '2Y/3Y Diff',
    cardId: 'sc-3yr-diff',
    cardLabel: '3Y Diff : P = (3n+1) : n³',
    skillType: 'calculation',
    trapTag: 'diff_2y_vs_3y_ratio',
    difficulty: 3,
    targetMs: 11000,
    prompt: 'Find the 3-year (CI − SI) difference on ₹10,000 at 10% p.a.',
    options: ['₹310', '₹300', '₹100', '₹331'],
    correctOption: '₹310',
    explanation: 'Write 10% as 1/10 (so n = 10). The 3-year CI − SI ratio to Principal is (3n + 1) : n³ = 31 : 1,000. Scaling ₹1,000 up 10× to ₹10,000 gives 31 × 10 = ₹310.',
  },
  {
    questionKey: 'app:sc:8monthly',
    topicId: 'si-ci',
    topicLabel: 'SI & CI',
    subtopic: 'CI',
    cardId: 'sc-compounding-split',
    cardLabel: '8-Monthly CI Split',
    skillType: 'trap',
    trapTag: 'si_vs_ci_power_trap',
    difficulty: 2,
    targetMs: 8500,
    prompt: '₹P invested at 12% p.a. compounded 8-monthly for 2 years. Effective Rate and Periods?',
    options: ['8% for 3 periods', '6% for 4 periods', '4% for 3 periods', '8% for 2 periods'],
    correctOption: '8% for 3 periods',
    explanation: 'One year (12 months) has k = 12 ÷ 8 = 1.5 compounding cycles. Divide the annual rate by 1.5 (12 ÷ 1.5 = 8% per cycle) and multiply years by 1.5 (2 × 1.5 = 3 cycles).',
  },

  // PROFIT & LOSS
  {
    questionKey: 'app:pl:equal-sp-20',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Twins',
    cardId: 'pl-equal-sp',
    cardLabel: 'Equal SP Twin (±x%)',
    skillType: 'trap',
    trapTag: 'equal_cp_vs_sp_trap',
    difficulty: 2,
    targetMs: 7000,
    prompt: 'Two items are sold at the SAME Selling Price (₹1,200 each): one at +20% profit, one at −20% loss. Net result?',
    options: ['4% Loss', 'No Profit / No Loss', '4% Profit', '2% Loss'],
    correctOption: '4% Loss',
    explanation: 'Two items SOLD at the same Selling Price with +20% and −20% always end in a net loss. Shortcut: Loss % = (20 × 20) ÷ 100 = 4% Loss. (0% happens only when Cost Price is equal!)',
  },
  {
    questionKey: 'app:pl:equal-cp-20',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Twins',
    cardId: 'pl-equal-cp',
    cardLabel: 'Equal CP Twin (±x%)',
    skillType: 'trap',
    trapTag: 'equal_cp_vs_sp_trap',
    difficulty: 2,
    targetMs: 7000,
    prompt: 'Two items are BOUGHT at the SAME Cost Price (₹1,200 each), then sold at +20% and −20%. Net result?',
    options: ['No Profit / No Loss', '4% Loss', '4% Profit', '2% Loss'],
    correctOption: 'No Profit / No Loss',
    explanation: 'Both items were BOUGHT at ₹1,200 each (same Cost Price). +20% profit (+₹240) and −20% loss (−₹240) cancel completely → 0% (No Profit, No Loss). Always check CP vs SP!',
  },
  {
    questionKey: 'app:pl:dishonest-800',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Cheater',
    cardId: 'pl-dishonest-weight',
    cardLabel: 'Faulty Weight = Error/Given',
    skillType: 'calculation',
    trapTag: 'faulty_weight_base_trap',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'A dishonest dealer claims to sell at CP but uses 800g instead of 1 kg. Actual Profit %?',
    options: ['25%', '20%', '16.66%', '22.5%'],
    correctOption: '25%',
    explanation: 'The dealer pockets 200g free (1,000g − 800g) while only paying for the 800g actually given. Profit % = (200 ÷ 800) × 100 = 25%. Never divide by 1,000g!',
  },
  {
    questionKey: 'app:pl:dishonest-900',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Cheater',
    cardId: 'pl-dishonest-weight',
    cardLabel: 'Faulty Weight = Error/Given',
    skillType: 'trap',
    trapTag: 'faulty_weight_base_trap',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'Dealer gives 900g for 1 kg at Cost Price. Actual Profit %?',
    options: ['11.11%', '10%', '9.09%', '12.5%'],
    correctOption: '11.11%',
    explanation: 'The dealer saves 100g while handing over only 900g. Profit % = (100 ÷ 900) × 100 = 1/9 = 11.11%. Watch out: dividing by 1,000g gives the wrong 10% trap!',
  },
  {
    questionKey: 'app:pl:buy3-get1',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Discount',
    cardId: 'pl-buy-get-free',
    cardLabel: 'Buy X Get Y Free = Y/(X+Y)',
    skillType: 'trap',
    trapTag: 'free_items_denominator_trap',
    difficulty: 1,
    targetMs: 7000,
    prompt: 'Store offer: "Buy 3, Get 1 Free". What is the effective Discount %?',
    options: ['25%', '33.33%', '20%', '30%'],
    correctOption: '25%',
    explanation: 'You walk out with 3 + 1 = 4 items in total, and 1 of them is free. Discount % = 1 ÷ 4 = 25%. Never divide by just the 3 paid items (that gives the wrong 33.33% trap)!',
  },
  {
    questionKey: 'app:pl:cp15-sp12',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Twins',
    cardId: 'pl-cp-x-sp-y',
    cardLabel: 'CP of X = SP of Y',
    skillType: 'calculation',
    trapTag: 'sp_profit_base_trap',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'Cost Price of 15 articles equals Selling Price of 12 articles. Profit or Loss %?',
    options: ['25% Profit', '20% Profit', '20% Loss', '25% Loss'],
    correctOption: '25% Profit',
    explanation: 'When CP of 15 items equals SP of 12 items, swap the numbers: CP = 12 and SP = 15 (ratio 4 : 5). Profit = 1 part out of CP (4) = 1/4 = 25% Profit.',
  },
  {
    questionKey: 'app:pl:gain-sp-4',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Twins',
    cardId: 'pl-gain-sp-k',
    cardLabel: 'Gain = SP of K items',
    skillType: 'trap',
    trapTag: 'sp_profit_base_trap',
    difficulty: 3,
    targetMs: 10000,
    prompt: 'On selling 20 pens, a shopkeeper gains the Selling Price of 4 pens. Profit %?',
    options: ['25%', '20%', '16.66%', '30%'],
    correctOption: '25%',
    explanation: 'Gain equals the SP of 4 pens out of 20 sold, so the true Cost Price base shrinks to 20 − 4 = 16 pens. Profit % = (4 ÷ 16) × 100 = 25%. (20% would apply only if gain were on CP!)',
  },
  {
    questionKey: 'app:pl:markup-disc',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'CP / MP',
    cardId: 'pl-markup-disc',
    cardLabel: 'Net = M − D − MD/100',
    skillType: 'calculation',
    trapTag: null,
    difficulty: 2,
    targetMs: 8500,
    prompt: 'A trader marks up goods by +50% and gives a 20% discount. Net Profit %?',
    options: ['+20%', '+30%', '+25%', '+15%'],
    correctOption: '+20%',
    explanation: 'Suppose CP = ₹100. After +50% markup, MP = ₹150. A 20% discount off ₹150 cuts ₹30, leaving SP = ₹120. Net profit = +₹20 (+20%). Shortcut: 50 − 20 − (50 × 20) ÷ 100 = +20%.',
  },
  {
    questionKey: 'app:pl:succ-disc-20-10',
    topicId: 'profit-loss',
    topicLabel: 'Profit & Loss',
    subtopic: 'Discount',
    cardId: 'pl-net-disc',
    cardLabel: 'D₁ + D₂ − D₁D₂/100',
    skillType: 'calculation',
    trapTag: null,
    difficulty: 1,
    targetMs: 7500,
    prompt: 'Two successive discounts of 20% and 10% equal a single discount of?',
    options: ['28%', '30%', '32%', '26%'],
    correctOption: '28%',
    explanation: 'Start at ₹100. Take 20% off → ₹80. Now take 10% off ₹80 (that’s ₹8) → ₹72. Total cut = 100 − 72 = 28%. Shortcut: 20 + 10 − (20 × 10) ÷ 100 = 28%.',
  },

  // FRACTIONS & % APPLIED
  {
    questionKey: 'app:fr:calc-375-72',
    topicId: 'pct-to-fractions',
    topicLabel: '% → Fraction',
    subtopic: 'Decimals',
    cardId: 'pf-37-5',
    cardLabel: '37.5% = 3/8',
    skillType: 'calculation',
    trapTag: 'fraction_family_confusion',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'Mental shortcut: What is 37.5% of 72?',
    options: ['27', '24', '32', '28'],
    correctOption: '27',
    explanation: 'Remember 12.5% = 1/8, so 37.5% = 3/8. Divide 72 by 8 to get 9, then multiply by 3 → 3 × 9 = 27.',
  },
  {
    questionKey: 'app:fr:calc-1428-560',
    topicId: 'fractions',
    topicLabel: 'Fractions',
    subtopic: 'Core',
    cardId: 'f-1-7',
    cardLabel: '1/7 = 14.29%',
    skillType: 'calculation',
    trapTag: 'fraction_family_confusion',
    difficulty: 2,
    targetMs: 8000,
    prompt: 'Instant ratio: What is 14.29% of 560?',
    options: ['80', '70', '90', '112'],
    correctOption: '80',
    explanation: '14.29% (sometimes printed 14.28%) is the clean fraction 1/7. Just divide 560 by 7 → 560 ÷ 7 = 80 in one second!',
  },
  {
    questionKey: 'app:fr:calc-116-48',
    topicId: 'pct-to-fractions',
    topicLabel: '% → Fraction',
    subtopic: '>100% & Split',
    cardId: 'pf-116-6',
    cardLabel: '116.67% = 7/6',
    skillType: 'calculation',
    trapTag: 'gt_100_split_trap',
    difficulty: 3,
    targetMs: 9500,
    prompt: 'Split >100%: What is 116.67% of 48?',
    options: ['56', '54', '60', '52'],
    correctOption: '56',
    explanation: 'Split 116.67% into 100% (1) + 16.67% (1/6) = 7/6. Divide 48 by 6 to get 8, then multiply by 7 → 7 × 8 = 56.',
  },
  {
    questionKey: 'app:fr:calc-1375-64',
    topicId: 'pct-to-fractions',
    topicLabel: '% → Fraction',
    subtopic: '>100% & Split',
    cardId: 'pf-137-5',
    cardLabel: '137.5% = 11/8',
    skillType: 'calculation',
    trapTag: 'gt_100_split_trap',
    difficulty: 3,
    targetMs: 9500,
    prompt: 'What is 137.5% of 64?',
    options: ['88', '84', '96', '80'],
    correctOption: '88',
    explanation: 'Split 137.5% into 100% (1) + 37.5% (3/8) = 11/8. Divide 64 by 8 to get 8, then multiply by 11 → 11 × 8 = 88.',
  },
  {
    questionKey: 'app:fr:calc-5625-64',
    topicId: 'pct-to-fractions',
    topicLabel: '% → Fraction',
    subtopic: 'Decimals',
    cardId: 'pf-56-25',
    cardLabel: '56.25% = 9/16',
    skillType: 'calculation',
    trapTag: 'fraction_family_confusion',
    difficulty: 3,
    targetMs: 9500,
    prompt: 'What is 56.25% of 64?',
    options: ['36', '28', '40', '32'],
    correctOption: '36',
    explanation: 'Split 56.25% into 50% (1/2) + 6.25% (1/16) = 9/16. Divide 64 by 16 to get 4, then multiply by 9 → 9 × 4 = 36.',
  },
  {
    questionKey: 'app:fr:calc-4166-60',
    topicId: 'pct-to-fractions',
    topicLabel: '% → Fraction',
    subtopic: 'Mixed',
    cardId: 'pf-41-66',
    cardLabel: '41.67% = 5/12',
    skillType: 'calculation',
    trapTag: 'fraction_family_confusion',
    difficulty: 2,
    targetMs: 9000,
    prompt: 'What is 41.67% of 60?',
    options: ['25', '20', '35', '24'],
    correctOption: '25',
    explanation: 'Split 41.67% into 50% − 8.33% = 1/2 − 1/12 = 5/12. Divide 60 by 12 to get 5, then multiply by 5 → 5 × 5 = 25.',
  },
];

function ensureSentenceEnd(text: string): string {
  const t = text.trim();
  if (!t) return '';
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

function buildCardQuestionsForLevel(level: DojoLevelData): Omit<QuestionSpec, 'selectionReason'>[] {
  const questions: Omit<QuestionSpec, 'selectionReason'>[] = [];
  const allPrimaries = level.cards.map((c) => c.primary);
  const allFronts = level.cards.map((c) => c.front);

  for (const card of level.cards) {
    const subtopic = card.category ?? (card.primeBase ? `${card.primeBase} Table` : 'Core');

    if (level.cardLayout === 'formula2') {
      const sameCategoryPrimaries = level.cards
        .filter((c) => c.id !== card.id && c.category === card.category)
        .map((c) => c.primary);
      const distractors = pickDistinctDistractors(
        card.primary,
        [...sameCategoryPrimaries, ...allPrimaries],
        `q:${level.id}:${card.id}`
      );
      if (distractors.length === 3) {
        questions.push({
          questionKey: `card:${level.id}:${card.id}:formula`,
          topicId: level.id,
          topicLabel: level.shortLabel,
          subtopic,
          cardId: card.id,
          cardLabel: `${card.front} → ${card.primary}`,
          skillType: card.trap ? 'trap' : 'formula',
          trapTag: card.trap ? inferTrapTag(level.id, card) : null,
          difficulty: card.trap ? 2 : 1,
          targetMs: 7000,
          prompt: card.front,
          hint: card.category ? `Topic: ${level.shortLabel} • ${card.category}` : undefined,
          options: seededShuffle([card.primary, ...distractors], `opt:${level.id}:${card.id}`),
          correctOption: card.primary,
          explanation:
            [
              ensureSentenceEnd(`Key rule: ${card.primary}`),
              card.secondary ? card.secondary : '',
              card.detail ? card.detail : '',
              card.trap ? card.trap : '',
            ]
              .filter(Boolean)
              .join(' '),
        });
      }
      continue;
    }

    if (level.id === 'squares-10-20' || level.id === 'squares-21-50') {
      const n = parseInt(card.front.replace(/\D/g, ''), 10);
      const sq = n * n;
      const forwardDistractors = numericSameLastDigitDistractors(
        sq,
        [100, 200, 20, 40, 300, 10],
        `sq:${card.id}`
      );
      questions.push({
        questionKey: `card:${level.id}:${card.id}:fwd`,
        topicId: level.id,
        topicLabel: level.shortLabel,
        subtopic: n <= 20 ? '10–20' : n <= 35 ? '21–35' : '36–50',
        cardId: card.id,
        cardLabel: `${n}² = ${card.primary}`,
        skillType: 'recall',
        trapTag: 'same_unit_digit_slip',
        difficulty: n <= 20 ? 1 : 2,
        targetMs: 4500,
        prompt: `What is ${n}² ?`,
        options: seededShuffle([card.primary, ...forwardDistractors], `opt:sq:${card.id}`),
        correctOption: card.primary,
        explanation: `${n} × ${n} = ${card.primary}.${card.detail ? ` ${ensureSentenceEnd(`Easy split: ${card.detail}`)}` : ''}`,
      });

      if (n >= 12) {
        const revDistractors = pickDistinctDistractors(
          String(n),
          [String(n + 2), String(n - 2), String(n + 10), String(n - 10), String(50 - n), String(n + 4)]
            .filter((x) => parseInt(x, 10) > 5),
          `sqrt:${card.id}`
        );
        if (revDistractors.length === 3) {
          questions.push({
            questionKey: `card:${level.id}:${card.id}:rev`,
            topicId: level.id,
            topicLabel: level.shortLabel,
            subtopic: n <= 20 ? '10–20' : n <= 35 ? '21–35' : '36–50',
            cardId: card.id,
            cardLabel: `√${card.primary} = ${n}`,
            skillType: 'reverse',
            trapTag: 'same_unit_digit_slip',
            difficulty: n <= 20 ? 1 : 2,
            targetMs: 5000,
            prompt: `√${card.primary} = ?`,
            options: seededShuffle([String(n), ...revDistractors], `opt:sqrt:${card.id}`),
            correctOption: String(n),
            explanation: `Because ${n} × ${n} = ${card.primary}, the square root √${card.primary} is ${n}.${card.secondary ? ` Note: ${card.secondary}` : ''}`.trim(),
          });
        }
      }
      continue;
    }

    if (level.id === 'cubes-1-30') {
      const n = parseInt(card.front.replace(/\D/g, ''), 10);
      if (n < 3) continue;
      const cube = n * n * n;
      const fwdDistractors = numericSameLastDigitDistractors(
        cube,
        [100, 200, 1000, 20, 300, 500],
        `cb:${card.id}`
      );
      questions.push({
        questionKey: `card:${level.id}:${card.id}:fwd`,
        topicId: level.id,
        topicLabel: level.shortLabel,
        subtopic: n <= 12 ? '1–12' : n <= 20 ? '13–20' : '21–30',
        cardId: card.id,
        cardLabel: `${n}³ = ${card.primary}`,
        skillType: 'recall',
        trapTag: 'same_unit_digit_slip',
        difficulty: n <= 12 ? 1 : n <= 20 ? 2 : 3,
        targetMs: 5000,
        prompt: `What is ${n}³ ?`,
        options: seededShuffle([card.primary, ...fwdDistractors], `opt:cb:${card.id}`),
        correctOption: card.primary,
        explanation: `${n} × ${n} × ${n} = ${card.primary}.${card.detail ? ` ${ensureSentenceEnd(`Easy split: ${card.detail}`)}` : ''}`,
      });

      if (n >= 6) {
        const revDistractors = pickDistinctDistractors(
          String(n),
          [String(n + 10), String(Math.max(2, n - 10)), String(n + 2), String(Math.max(2, n - 2)), String(n + 3)],
          `cbrt:${card.id}`
        );
        if (revDistractors.length === 3) {
          questions.push({
            questionKey: `card:${level.id}:${card.id}:rev`,
            topicId: level.id,
            topicLabel: level.shortLabel,
            subtopic: n <= 12 ? '1–12' : n <= 20 ? '13–20' : '21–30',
            cardId: card.id,
            cardLabel: `∛${card.primary} = ${n}`,
            skillType: 'reverse',
            trapTag: 'same_unit_digit_slip',
            difficulty: n <= 12 ? 1 : 2,
            targetMs: 5500,
            prompt: `∛${card.primary} = ?`,
            options: seededShuffle([String(n), ...revDistractors], `opt:cbrt:${card.id}`),
            correctOption: String(n),
            explanation: `Because ${n} × ${n} × ${n} = ${card.primary}, the cube root ∛${card.primary} is ${n}.`,
          });
        }
      }
      continue;
    }

    if (level.id === 'prime-tables-50') {
      const mMatch = card.front.match(/(\d+)\s*×\s*(\d+)/);
      const p = mMatch ? parseInt(mMatch[1], 10) : 13;
      const m = mMatch ? parseInt(mMatch[2], 10) : 2;
      if (m === 1 || m === 10) continue; // skip trivial ×1 and ×10
      const prod = p * m;
      const distractors = numericSameLastDigitDistractors(
        prod,
        [10, 20, p, p * 2, 30],
        `pr:${card.id}`
      );
      questions.push({
        questionKey: `card:${level.id}:${card.id}:fwd`,
        topicId: level.id,
        topicLabel: level.shortLabel,
        subtopic: `${p} Table`,
        cardId: card.id,
        cardLabel: `${card.front} = ${card.primary}`,
        skillType: 'recall',
        trapTag: 'same_unit_digit_slip',
        difficulty: m >= 6 && p >= 23 ? 3 : 2,
        targetMs: 5000,
        prompt: `${card.front} = ?`,
        options: seededShuffle([card.primary, ...distractors], `opt:pr:${card.id}`),
        correctOption: card.primary,
        explanation: `${p} × ${m} = ${card.primary}.${card.secondary ? ` ${ensureSentenceEnd(`Quick mental split: ${card.secondary}`)}` : ''}`,
      });
      continue;
    }

    if (level.id === 'alphabet-codes') {
      const pos = parseInt(card.primary, 10);
      const rev = 27 - pos;
      const fwdDistractors = pickDistinctDistractors(
        String(pos),
        [String(pos + 1), String(pos - 1), String(pos + 2), String(pos - 2), String(rev)].filter(
          (v) => parseInt(v, 10) >= 1 && parseInt(v, 10) <= 26
        ),
        `az:fwd:${card.id}`
      );
      if (fwdDistractors.length === 3) {
        questions.push({
          questionKey: `card:${level.id}:${card.id}:fwd`,
          topicId: level.id,
          topicLabel: level.shortLabel,
          subtopic: 'Forward Position',
          cardId: card.id,
          cardLabel: `${card.front} = ${pos}`,
          skillType: 'recall',
          trapTag: 'reverse_rank_27_slip',
          difficulty: 1,
          targetMs: 4000,
          prompt: `Alphabet position of letter "${card.front}" (A=1 … Z=26)?`,
          options: seededShuffle([String(pos), ...fwdDistractors], `opt:az:fwd:${card.id}`),
          correctOption: String(pos),
          explanation: `Counting from A = 1, the letter "${card.front}" is at position ${pos}.${card.detail ? ` ${ensureSentenceEnd(`Memory cue: ${card.detail}`)}` : ''}`,
        });
      }

      const revDistractors = pickDistinctDistractors(
        String(rev),
        [String(pos), String(rev + 1), String(rev - 1), String(26 - pos), String(rev + 2)].filter(
          (v) => parseInt(v, 10) >= 1 && parseInt(v, 10) <= 26
        ),
        `az:rev:${card.id}`
      );
      if (revDistractors.length === 3) {
        questions.push({
          questionKey: `card:${level.id}:${card.id}:rev`,
          topicId: level.id,
          topicLabel: level.shortLabel,
          subtopic: 'Reverse Rank',
          cardId: card.id,
          cardLabel: `Rev(${card.front}) = ${rev}`,
          skillType: 'reverse',
          trapTag: 'reverse_rank_27_slip',
          difficulty: 2,
          targetMs: 5000,
          prompt: `Reverse rank of "${card.front}" from Z (Sum = 27)?`,
          options: seededShuffle([String(rev), ...revDistractors], `opt:az:rev:${card.id}`),
          correctOption: String(rev),
          explanation: `Opposite letter positions always add up to 27. Since "${card.front}" is ${pos} from A, subtract from 27: 27 − ${pos} = ${rev}.${card.secondary ? ` ${ensureSentenceEnd(`Pair cue: ${card.secondary}`)}` : ''}`,
        });
      }
      continue;
    }

    // Default: fractions & pct-to-fractions
    const isGt100 = card.category === '>100% & Split';
    const fwdDistractors = pickDistinctDistractors(
      card.primary,
      allPrimaries,
      `fr:fwd:${level.id}:${card.id}`
    );
    if (fwdDistractors.length === 3) {
      questions.push({
        questionKey: `card:${level.id}:${card.id}:fwd`,
        topicId: level.id,
        topicLabel: level.shortLabel,
        subtopic,
        cardId: card.id,
        cardLabel: `${card.front} → ${card.primary}`,
        skillType: 'recall',
        trapTag: isGt100 ? 'gt_100_split_trap' : 'fraction_family_confusion',
        difficulty: isGt100 ? 3 : 2,
        targetMs: 4500,
        prompt:
          level.id === 'fractions'
            ? `Percentage equivalent of ${card.front}?`
            : `Fraction equivalent of ${card.front}?`,
        options: seededShuffle([card.primary, ...fwdDistractors], `opt:fr:fwd:${card.id}`),
        correctOption: card.primary,
        explanation:
          level.id === 'fractions'
            ? `${card.front} equals ${card.primary}.${card.secondary ? ` ${ensureSentenceEnd(`Decimal form: ${card.secondary}`)}` : ''}${card.detail ? ` ${ensureSentenceEnd(`Tip: ${card.detail}`)}` : ''}`
            : `${card.front} equals the fraction ${card.primary}.${card.secondary ? ` ${ensureSentenceEnd(`Quick view: ${card.secondary}`)}` : ''}${card.detail ? ` ${ensureSentenceEnd(`Tip: ${card.detail}`)}` : ''}`,
      });
    }

    const revDistractors = pickDistinctDistractors(
      card.front,
      allFronts,
      `fr:rev:${level.id}:${card.id}`
    );
    if (revDistractors.length === 3) {
      questions.push({
        questionKey: `card:${level.id}:${card.id}:rev`,
        topicId: level.id,
        topicLabel: level.shortLabel,
        subtopic,
        cardId: card.id,
        cardLabel: `${card.primary} → ${card.front}`,
        skillType: 'reverse',
        trapTag: isGt100 ? 'gt_100_split_trap' : 'fraction_family_confusion',
        difficulty: isGt100 ? 3 : 2,
        targetMs: 5000,
        prompt:
          level.id === 'fractions'
            ? `Which fraction equals ${card.primary}?`
            : `Which percentage equals ${card.primary}?`,
        options: seededShuffle([card.front, ...revDistractors], `opt:fr:rev:${card.id}`),
        correctOption: card.front,
        explanation:
          level.id === 'fractions'
            ? `${card.primary} equals the fraction ${card.front}.${card.detail ? ` ${ensureSentenceEnd(`Tip: ${card.detail}`)}` : ''}`
            : `The fraction ${card.primary} equals ${card.front}.${card.detail ? ` ${ensureSentenceEnd(`Tip: ${card.detail}`)}` : ''}`,
      });
    }
  }

  return questions;
}

function inferTrapTag(levelId: string, card: DojoCardItem): string | null {
  if (levelId === 'boats-streams') {
    return card.category === 'Round Trip' ? 'roundtrip_2b_vs_2s_trap' : 'sign_confusion';
  }
  if (levelId === 'si-ci') {
    return card.category === '2Y/3Y Diff' ? 'diff_2y_vs_3y_ratio' : 'si_vs_ci_power_trap';
  }
  if (levelId === 'profit-loss') {
    if (card.id.includes('dishonest') || card.id.includes('cheater')) return 'faulty_weight_base_trap';
    if (card.id.includes('free')) return 'free_items_denominator_trap';
    if (card.id.includes('equal')) return 'equal_cp_vs_sp_trap';
    if (card.id === 'pl-cp-x-sp-y' || card.id === 'pl-gain-sp-k') return 'sp_profit_base_trap';
    return null;
  }
  if (levelId === 'mains-ds-qty') {
    if (card.category === 'Data Suff.') return 'ds_non_unique_trap';
    if (card.category === 'Qty I vs II') return 'qty_compare_sign_trap';
    if (card.id.includes('crit')) return 'critical_assumption_trap';
    return 'input_output_shift_trap';
  }
  if (levelId === 'rbi-finance-quant') {
    if (card.id.includes('money')) return 'money_multiplier_trap';
    if (card.id.includes('rule')) return 'rule72_slip';
    if (card.id.includes('quick') || card.id.includes('break')) return 'breakeven_margin_trap';
    return 'real_vs_nominal_trap';
  }
  if (levelId === 'data-interpretation') {
    return card.category === 'Pie Chart' ? 'pie_deg_pct_trap' : 'pct_more_vs_of_trap';
  }
  if (levelId === 'rbi-approx') return 'approx_rounding_trap';
  if (levelId === 'number-series') return 'series_wrong_term_trap';
  if (levelId === 'quadratic') {
    return card.id.includes('cnd') || card.id.includes('sqrt') ? 'quadratic_cnd_trap' : 'quadratic_coeff_trap';
  }
  if (levelId === 'bank-arithmetic') {
    return card.id.includes('train') ? 'train_ms_kmh_trap' : 'mixture_replacement_trap';
  }
  if (levelId === 'bank-reasoning') {
    return card.category === 'Syllogism' ? 'syllogism_only_few_trap' : 'inequality_either_or_trap';
  }
  return null;
}

let cachedCatalog: Omit<QuestionSpec, 'selectionReason'>[] | null = null;
let cachedCatalogByKey: Map<string, Omit<QuestionSpec, 'selectionReason'>> | null = null;

export function getFullQuestionCatalog(): Omit<QuestionSpec, 'selectionReason'>[] {
  if (cachedCatalog) return cachedCatalog;
  const all: Omit<QuestionSpec, 'selectionReason'>[] = [
    ...SBI_PO_MAINS_QUANT,
    ...SBI_PO_MAINS_REASONING,
    ...SBI_PO_2025_QUANT,
    ...SBI_PO_2025_REASONING,
    ...RECURRING_QUANT_PART_1,
    ...RECURRING_QUANT_PART_2,
    ...APPLIED_TRAP_QUESTIONS,
    ...BANK_RBI_APPLIED_QUESTIONS,
    ...STUDIFIED_APPLIED_QUESTIONS,
  ];
  for (const level of ALL_EXAM_LEVELS) {
    if (level.id === 'formula-mix') continue; // avoid duplicating Boats/SI-CI/PL cards under mix
    all.push(...buildCardQuestionsForLevel(level));
  }
  cachedCatalog = all;
  cachedCatalogByKey = new Map(all.map((q) => [q.questionKey, q]));
  return all;
}

export function getCatalogQuestionByKey(
  questionKey?: string | null
): Omit<QuestionSpec, 'selectionReason'> | undefined {
  if (!questionKey) return undefined;
  if (!cachedCatalogByKey) {
    getFullQuestionCatalog();
  }
  return cachedCatalogByKey?.get(questionKey);
}

export interface CardExplanationInfo {
  explanation: string;
  correctOption?: string;
  prompt?: string;
  subtopic?: string;
  trapTag?: string | null;
}

let cachedCardByKey: Map<string, CardExplanationInfo> | null = null;

export function getCardExplanationByKey(
  cardKey?: string | null
): CardExplanationInfo | undefined {
  if (!cardKey) return undefined;
  // Direct questionKey match first
  const directQ = getCatalogQuestionByKey(cardKey);
  if (directQ) {
    return {
      explanation: directQ.explanation,
      correctOption: directQ.correctOption,
      prompt: directQ.prompt,
      subtopic: directQ.subtopic,
      trapTag: directQ.trapTag,
    };
  }
  if (!cachedCardByKey) {
    const map = new Map<string, CardExplanationInfo>();
    for (const lvl of ALL_EXAM_LEVELS) {
      if (lvl.id === 'formula-mix') continue;
      for (const c of lvl.cards) {
        const parts = [c.secondary, c.detail, c.trap].filter(Boolean);
        map.set(c.id, {
          explanation: parts.length > 0 ? parts.join(' • ') : `${c.front} = ${c.primary}`,
          correctOption: c.primary,
          prompt: c.front,
          subtopic: c.category ?? (c.primeBase ? `${c.primeBase} Table` : 'Core'),
          trapTag: c.trap ? inferTrapTag(lvl.id, c) : null,
        });
      }
    }
    for (const c of STUDIFIED_PLAYBOOK_CARDS) {
      const parts = [c.secondary, c.detail, c.trap].filter(Boolean);
      map.set(c.id, {
        explanation: parts.length > 0 ? parts.join(' • ') : `${c.front} = ${c.primary}`,
        correctOption: c.primary,
        prompt: c.front,
        subtopic: c.category,
        trapTag: null,
      });
    }
    cachedCardByKey = map;
  }
  return cachedCardByKey.get(cardKey);
}

export interface AdaptiveSelectionInput {
  count: number;
  seed: string;
  examFocus?: ExamFocus;
  targetTopicId?: string | null;
  excludeSubtopics?: string[];
  topicMastery: Record<string, { masteryScore: number; attempts: number; avgResponseMs: number }>;
  cardMastery: Record<
    string,
    { weaknessScore: number; isPinned: boolean; nextReviewAt: string | null; attempts: number }
  >;
  pinnedCardIds: string[];
  recentQuestionKeys: string[];
}

export function selectAdaptiveQuestions(input: AdaptiveSelectionInput): QuestionSpec[] {
  const catalog = getFullQuestionCatalog();
  const pinnedSet = new Set(input.pinnedCardIds);
  const recentSet = new Set(input.recentQuestionKeys);
  const nowMs = Date.now();

  let pool = catalog;
  if (input.targetTopicId && input.targetTopicId !== 'formula-mix') {
    pool = catalog.filter((q) => q.topicId === input.targetTopicId);
  } else if (input.targetTopicId === 'formula-mix') {
    pool = catalog.filter(
      (q) => q.topicId === 'boats-streams' || q.topicId === 'si-ci' || q.topicId === 'profit-loss'
    );
  }

  if (pool.length === 0) pool = catalog;

  if (input.excludeSubtopics && input.excludeSubtopics.length > 0) {
    const excludeSet = new Set(input.excludeSubtopics);
    const filtered = pool.filter((q) => !q.subtopic || !excludeSet.has(q.subtopic));
    if (filtered.length > 0) pool = filtered;
  }

  const rng = mulberry32(hashString(input.seed));
  const examMeta = EXAM_TRACK_MAP[input.examFocus ?? 'rbi-grade-a'];
  const priorityTopics = new Set(examMeta?.priorityTopicIds ?? []);

  const scored = pool.map((q) => {
    const tStats = input.topicMastery[q.topicId];
    const cStats = q.cardId ? input.cardMastery[q.cardId] : undefined;
    const isPinned = q.cardId ? pinnedSet.has(q.cardId) || Boolean(cStats?.isPinned) : false;
    const isDue =
      cStats?.nextReviewAt != null && new Date(cStats.nextReviewAt).getTime() <= nowMs;

    let priority = 0;
    let reason: QuestionSpec['selectionReason'] = input.targetTopicId ? 'topic_focus' : 'fresh_mix';

    // Exam Focus boost (gentle so randomization still surfaces wide variety every day)
    if (!input.targetTopicId && priorityTopics.has(q.topicId)) {
      priority += 16;
    }

    if (isPinned) {
      priority += 28;
      reason = 'starred';
    }
    if (cStats && cStats.weaknessScore > 0) {
      priority += Math.min(40, cStats.weaknessScore * 0.55);
      if (cStats.weaknessScore >= 25) reason = 'weak_point';
    }
    if (tStats) {
      const topicDeficit = Math.max(0, 85 - tStats.masteryScore);
      priority += topicDeficit * 0.35;
      if (tStats.masteryScore < 65 && reason === 'fresh_mix') {
        reason = 'weak_point';
      }
    } else {
      // Untested topics get healthy discovery boost
      priority += 18;
    }

    if (isDue) {
      priority += 16;
      if (reason === 'fresh_mix') reason = 'due_review';
    }

    // Strongly prefer full applied exam questions over bare flashcard recall
    const isApplied = !q.questionKey.startsWith('card:');
    if (isApplied) {
      priority += 20;
    }
    if (q.richExplanation) {
      priority += 12;
    }
    if (q.skillType === 'trap' || q.skillType === 'calculation') {
      priority += 6;
    }

    // Strongly avoid repeating questions seen recently so every daily test feels fresh
    if (recentSet.has(q.questionKey)) {
      priority -= 75;
    }

    // Generous deterministic jitter so randomized daily tests draw from the full bank
    priority += rng() * 44;

    return { q, priority, reason };
  });

  scored.sort((a, b) => b.priority - a.priority);

  const chosen: QuestionSpec[] = [];
  const usedCards = new Set<string>();
  const topicCounts: Record<string, number> = {};
  let cardRecallCount = 0;
  const maxPerTopic = input.targetTopicId ? input.count : Math.max(2, Math.ceil(input.count / 4));
  const maxCardRecall = input.targetTopicId ? input.count : Math.max(1, Math.floor(input.count / 5));

  for (const item of scored) {
    if (chosen.length >= input.count) break;
    // Avoid asking both forward and reverse of the exact same card in the same session
    if (item.q.cardId && usedCards.has(item.q.cardId)) continue;
    const isCardRecall = item.q.questionKey.startsWith('card:');
    if (isCardRecall && cardRecallCount >= maxCardRecall) continue;
    const tCount = topicCounts[item.q.topicId] ?? 0;
    if (tCount >= maxPerTopic && scored.length > input.count * 2) continue;

    if (item.q.cardId) usedCards.add(item.q.cardId);
    if (isCardRecall) cardRecallCount += 1;
    topicCounts[item.q.topicId] = tCount + 1;
    chosen.push({
      ...item.q,
      options: seededShuffle(item.q.options, `${input.seed}:opts:${item.q.questionKey}`),
      selectionReason: item.reason,
    });
  }

  // Fill any remaining slots if strict diversity filter skipped some
  if (chosen.length < input.count) {
    const chosenKeys = new Set(chosen.map((c) => c.questionKey));
    for (const item of scored) {
      if (chosen.length >= input.count) break;
      if (chosenKeys.has(item.q.questionKey)) continue;
      chosenKeys.add(item.q.questionKey);
      chosen.push({
        ...item.q,
        options: seededShuffle(item.q.options, `${input.seed}:opts:${item.q.questionKey}`),
        selectionReason: item.reason,
      });
    }
  }

  // Order selected batch in Ashish Arora (Studified) Quant Checklist flow
  // (selection priority above remains 100% untouched for Carbon diagnostics!)
  const checklistOrder: Record<string, number> = {
    'rbi-approx': 1,
    fractions: 1,
    'pct-to-fractions': 1,
    'squares-10-20': 1,
    'squares-21-50': 1,
    'cubes-1-30': 1,
    'prime-tables-50': 1,
    'number-series': 2,
    quadratic: 3,
    'data-interpretation': 4,
    'mains-ds-qty': 5,
    'rbi-finance-quant': 5,
    'bank-arithmetic': 5,
    'boats-streams': 5,
    'si-ci': 5,
    'profit-loss': 5,
    'bank-reasoning': 6,
    'alphabet-codes': 6,
  };
  const shuffled = seededShuffle(chosen, `${input.seed}:order`);
  if (input.targetTopicId) return shuffled;
  return shuffled.sort(
    (a, b) => (checklistOrder[a.topicId] ?? 5) - (checklistOrder[b.topicId] ?? 5)
  );
}
