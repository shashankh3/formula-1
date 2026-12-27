import { DojoCardItem } from '../src/data/dojoLevelsData';
import { QuestionSpec } from './types';

export interface StudifiedChecklistStep {
  step: number;
  label: string;
  targetText: string;
  topicId: string;
  tip: string;
}

/**
 * Daily Quant Checklist sequence modeled on Ashish Arora Sir's (Studified) practice structure.
 * Used strictly as study-order & practice content (Carbon analytics/scoring stays untouched).
 */
export const STUDIFIED_CHECKLIST_STEPS: StudifiedChecklistStep[] = [
  {
    step: 1,
    label: 'Speed & Approx',
    targetText: '5 Qs • VBODMAS / Split %',
    topicId: 'rbi-approx',
    tip: 'Use Base Splitting & Digital Sum (exact only) — solve without pen.',
  },
  {
    step: 2,
    label: 'Number Series',
    targetText: '5 Qs • 30–40s Cap',
    topicId: 'number-series',
    tip: 'Check growth rate first, scan right-to-left, verify 2 broken links.',
  },
  {
    step: 3,
    label: 'Quadratic',
    targetText: '5 Qs • Sign First',
    topicId: 'quadratic',
    tip: 'Read signs right-to-left before factoring; cross-multiply coefficients.',
  },
  {
    step: 4,
    label: 'DI & Ratios',
    targetText: '5 Qs • Cancel Base',
    topicId: 'data-interpretation',
    tip: 'Read header & units first; cancel common ₹ total in ratio & % more Qs.',
  },
  {
    step: 5,
    label: 'Arithmetic & DS',
    targetText: '5 Qs • Ratio / LCM',
    topicId: 'bank-arithmetic',
    tip: 'Kaushik & Ashish rule: Kill x-equations with Ratio, Cross-Multiply, LCM & Alligation.',
  },
  {
    step: 6,
    label: 'DS & Q1/Q2',
    targetText: '5 Qs • Mains Logic',
    topicId: 'mains-ds-qty',
    tip: 'Check uniqueness in DS & smart boundary plug-in for Quantity I vs II.',
  },
];

export const STUDIFIED_METHOD_FILTERS = [
  'All',
  'Speed Maths',
  'Arithmetic',
  'Series & Quad',
  'DI & Checklist',
] as const;

export const STUDIFIED_PLAYBOOK_CARDS: DojoCardItem[] = [
  {
    id: 'st-base-split',
    category: 'Speed Maths',
    front: 'Percentage Base Splitting (Solve Without Pen)',
    primary: 'Split awkward % into 50%, 25%, 10%, 5%, 1%',
    secondary: '37% of 400 = (40% − 3%) = 160 − 12 = 148',
    detail: 'Use reciprocal table up to 1/20 before multiplying directly (e.g. 18.75% = 3/16).',
    trap: 'Never multiply 0.37 × 400 digit-by-digit when a 2-part split takes 2 seconds.',
  },
  {
    id: 'st-digital-sum',
    category: 'Speed Maths',
    front: 'Digital Sum (Cast Out 9s) Verification',
    primary: 'Reduce every number to sum of digits (mod 9)',
    secondary: 'LHS digital sum MUST equal RHS digital sum',
    detail: 'Drop digits summing to 9 (9 ≡ 0). For negative results, add 9 (e.g. −2 ≡ 7).',
    trap: 'EXACT Simplification only! NEVER apply Digital Sum to Approximation questions.',
  },
  {
    id: 'st-ab-rule',
    category: 'Arithmetic',
    front: 'AB / Constant Product Rule (A × B = Constant)',
    primary: 'If A rises +x/y  →  B drops −x/(x+y)',
    secondary: 'Price +25% (+1/4) → Consumption −20% (−1/5)',
    detail: 'Works for Price×Qty = Exp, Speed×Time = Dist, and reverse "% more vs % less".',
    trap: 'If A falls −x/y, denominator shrinks: B rises +x/(y−x).',
  },
  {
    id: 'st-ratio-method',
    category: 'Arithmetic',
    front: 'Ratio Method (Ditch x & y Variables)',
    primary: 'Convert % & words into integer ratio units',
    secondary: '1 Ratio Unit = Actual Gap ÷ Unit Gap',
    detail: 'Ideal for Partnerships, Ages, P&L, SI/CI & Speed-Time-Distance.',
    trap: 'Always equalize the unchanged quantity (e.g., total sum or age gap) first.',
  },
  {
    id: 'st-cross-mult',
    category: 'Arithmetic',
    front: 'Cross-Multiplication Method (Ratio Shifts)',
    primary: 'Unit = |Cross-Prod of Savings| ÷ |Cross-Prod of Ratios|',
    secondary: 'Income A:B, Exp C:D, Savings S₁, S₂ → |A·D − B·C| units = |C·S₂ − D·S₁|',
    detail: 'Replaces 2 simultaneous linear equations in Income-Exp, Ages & Mixture Qs.',
    trap: 'Always put the cross-multiplied unit difference against the INITIAL ratio (top row)!',
  },
  {
    id: 'st-lcm-work',
    category: 'Arithmetic',
    front: 'LCM Method (Time & Work / Pipes)',
    primary: 'Total Work = LCM of all given days/hours',
    secondary: 'Efficiency (units/day) = Total Work ÷ Time',
    detail: 'Kills 1/12 + 1/18 fraction algebra completely. Negative efficiency = leak pipe.',
    trap: 'For "leaves X days before finish", add X days of their work to total & divide by ALL.',
  },
  {
    id: 'st-deviation-avg',
    category: 'Arithmetic',
    front: 'Deviation / Shifting Method (Averages & DI)',
    primary: 'True Avg = Assumed Base + (Sum of Deviations ÷ N)',
    secondary: 'Assume base near the cluster (e.g. 70), track only +/− gaps',
    detail: 'Crushes weighted averages of 3–5 groups & DI table average comparisons fast.',
    trap: 'Never forget to multiply each group’s deviation by its weight (count/ratio)!',
  },
  {
    id: 'st-alligation',
    category: 'Arithmetic',
    front: 'Alligation Criss-Cross (Weighted Mix Shortcut)',
    primary: 'Qty₁ : Qty₂ = (High − Mean) : (Mean − Low)',
    secondary: 'Always subtract diagonally; Mean must sit strictly between Low & High',
    detail: 'Use on Price mixes, SI split rates, Profit % blends & Male/Female % growth.',
    trap: 'Ratio output is ALWAYS in terms of the denominator base (CP, Time, Total qty).',
  },
  {
    id: 'st-quad-cross',
    category: 'Series & Quad',
    front: 'Quadratic Sign Chart & Cross-Multiply Coeff',
    primary: 'Signs right→left: (+,+→−,−) · (−,+→+,+) · (both c<0 → CND)',
    secondary: 'Avoid dividing by a₁, a₂ — multiply roots of I by a₂ & roots of II by a₁!',
    detail: 'Keeps comparisons integer-only with zero decimal rounding slips.',
    trap: 'Check "x² = 16" (±4) vs "y = √16" (+4 only) — classic PO trap!',
  },
  {
    id: 'st-wrong-series',
    category: 'Series & Quad',
    front: 'Wrong Number Series Golden Rule (30–40s Cap)',
    primary: 'Slow = Diff / Double-Diff / Primes • Fast = × / ×0.5 dip',
    secondary: 'Scan RIGHT-to-LEFT when large multipliers hide early',
    detail: 'A wrong middle term breaks BOTH adjacent gaps (1st/last wrong terms break 1 gap) — verify neighbors!',
    trap: 'If logic doesn’t click in 30–40 seconds, SKIP immediately to protect the clock.',
  },
  {
    id: 'st-di-cancel',
    category: 'DI & Checklist',
    front: 'DI Header-First & Cancel-Base Rule',
    primary: 'Read footnotes & units first; cancel common total pool',
    secondary: 'For Ratio or % More in Pie/Bar DI, ignore ₹ total completely!',
    detail: 'Pie angles divide by 3.6 to get %. Draw Caselets into a Table/Venn BEFORE solving.',
    trap: 'Check whether the footnote shifts base (e.g., % of Total vs % of Valid/Remaining).',
  },
  {
    id: 'st-checklist-loop',
    category: 'DI & Checklist',
    front: 'Studified Daily Error-Log Revision Loop',
    primary: 'Speed Math → Series → Quad → DI → Arithmetic + Error Review',
    secondary: 'Revisit missed & skipped questions weekly inside Black Ledger',
    detail: 'Foundation (tables 30, squares 50, cubes 30, fractions 1/20) beats blind mock spam.',
    trap: 'Skip guessing in −⅓ exams; analysis after practice matters more than raw volume.',
  },
];

export interface StudifiedTip {
  methodName: string;
  tip: string;
  kind?:
    | 'ab_rule'
    | 'digital_sum'
    | 'base_split'
    | 'cross_mult'
    | 'lcm'
    | 'deviation'
    | 'alligation'
    | 'wrong_series_2link'
    | 'quad_cross'
    | 'di_cancel';
}

export function getStudifiedTipForTopic(
  topicId: string,
  trapTag?: string | null,
  context?: { subtopic?: string; cardId?: string | null; prompt?: string }
): StudifiedTip {
  const ctxBlob = `${context?.subtopic ?? ''} ${context?.cardId ?? ''} ${context?.prompt ?? ''}`.toLowerCase();

  // Context-specific overrides so unrelated diagram/tip kinds never appear on a question
  if (ctxBlob.includes('seating') || ctxBlob.includes('anti-clockwise') || ctxBlob.includes('clockwise')) {
    return {
      methodName: 'Circle Direction Anchor',
      tip: 'Facing center: Left = Clockwise, Right = Anti-clockwise. Opposite seats sit exactly N ÷ 2 places away.',
    };
  }
  if (ctxBlob.includes('table di') || ctxBlob.includes('gnpa') || ctxBlob.includes('credit-deposit')) {
    return {
      methodName: 'DI Table Base Check',
      tip: 'Confirm which column is the denominator first (CD Ratio → Deposits, GNPA ₹ → Advances) and compare ratios fast.',
      kind: 'di_cancel',
    };
  }
  if (ctxBlob.includes('digital sum') || ctxBlob.includes('st-digital-sum')) {
    return {
      methodName: 'Digital Sum (Exact Only)',
      tip: 'Drop digits summing to 9 and match LHS ≡ RHS mod 9. NEVER apply Digital Sum to Approximation questions!',
      kind: 'digital_sum',
    };
  }
  if (ctxBlob.includes('base split') || ctxBlob.includes('st-base-split')) {
    return {
      methodName: 'Percentage Base Splitting',
      tip: 'Break awkward % into 50%, 25%, 10%, 5%, 1% chunks (e.g. 37% = 40% − 3%) to solve mentally without pen.',
      kind: 'base_split',
    };
  }
  if (
    ctxBlob.includes('efficient') ||
    ctxBlob.includes('lcm') ||
    ctxBlob.includes('days') ||
    ctxBlob.includes('ba-work-lcm') ||
    ctxBlob.includes('ba-efficiency') ||
    ctxBlob.includes('st-lcm-work')
  ) {
    return {
      methodName: 'LCM Efficiency Method',
      tip: 'Set Total Work = LCM(days) or combined rate × days; for someone leaving X days early, add X days of their work to total.',
      kind: 'lcm',
    };
  }
  if (ctxBlob.includes('prob') || ctxBlob.includes('coin')) {
    return {
      methodName: 'Complement Probability Rule',
      tip: 'For "at least one" questions, compute 1 − P(none) to finish in 1 line without listing every case.',
    };
  }
  if (ctxBlob.includes('coding') || ctxBlob.includes('opposite-pair') || ctxBlob.includes('br-rev-coding')) {
    return {
      methodName: 'Sum-27 Mirror Coding',
      tip: 'Pair opposite letters with Front + Reverse = 27 (A↔Z, B↔Y, C↔X … M↔N) using EJOTY anchors.',
    };
  }
  if (ctxBlob.includes('inequality') || ctxBlob.includes('br-either-or') || ctxBlob.includes('br-ineq')) {
    return {
      methodName: 'Inequality Priority & Either–Or',
      tip: 'Priority: > beats ≥ beats =. Matching endpoints covering > and = for ≥ combine into Either I or II!',
    };
  }
  if (
    ctxBlob.includes('coded-blood') ||
    ctxBlob.includes('coded-gender') ||
    ctxBlob.includes('father of') ||
    ctxBlob.includes('sister of')
  ) {
    return {
      methodName: 'Gender-First Blood Check',
      tip: 'Verify the gender and generation gap of the target person before drawing — unknown gender = Cannot be determined.',
    };
  }
  if (trapTag === 'equal_cp_vs_sp_trap') {
    return {
      methodName: 'Ratio / Net Change',
      tip: 'Equal CP cancels to 0%. Equal SP always yields −(x²/100)% loss — verify base before solving.',
    };
  }
  if (trapTag === 'faulty_weight_base_trap') {
    return {
      methodName: 'Ratio Base Rule',
      tip: 'Write Actual CP : Claimed SP ratio (e.g. 800 : 1000 = 4 : 5 → +1/4 = +25% profit).',
    };
  }
  if (trapTag === 'free_items_denominator_trap') {
    return {
      methodName: 'Ratio Discount Rule',
      tip: 'Discount = Free (Y) ÷ Total items handed over (X + Y) — skip long CP assumptions.',
    };
  }
  if (trapTag === 'pct_more_vs_of_trap') {
    return {
      methodName: 'AB / Constant Product',
      tip: '+1/n more implies −1/(n+1) less (and vice versa). Cancel the common total pool in DI!',
      kind: 'ab_rule',
    };
  }
  if (trapTag === 'approx_rounding_trap') {
    return {
      methodName: 'Base Split (No Digital Sum!)',
      tip: 'Respect “of” before ÷. Digital Sum is for EXACT Simplification only — split % & round opposite ways in Approx.',
      kind: 'digital_sum',
    };
  }
  if (trapTag === 'series_wrong_term_trap') {
    return {
      methodName: '2-Link Verification + R→L Scan',
      tip: 'Check slow diff vs fast × / ×0.5 dip, scan right-to-left, and confirm a wrong middle term breaks 2 consecutive gaps (1 if first/last).',
      kind: 'wrong_series_2link',
    };
  }
  if (trapTag === 'quadratic_coeff_trap' || trapTag === 'quadratic_cnd_trap') {
    return {
      methodName: 'Sign Chart + Cross-Multiply a',
      tip: 'Check signs right-to-left first (both c<0 = CND). Cross-multiply leading coeffs instead of dividing!',
      kind: 'quad_cross',
    };
  }
  if (trapTag === 'pie_deg_pct_trap') {
    return {
      methodName: 'DI Cancel-Base & ÷3.6 Map',
      tip: 'Read header/footnotes first. Use angles directly in ratio & % more Qs; convert 36°=10%, 18°=5%.',
      kind: 'di_cancel',
    };
  }
  if (trapTag === 'mixture_replacement_trap') {
    return {
      methodName: 'LCM / Ratio Multiplier',
      tip: 'Use LCM(days) for Time & Work, and multiplicative (1 − x/V)ⁿ for repeated mixture swaps.',
      kind: 'lcm',
    };
  }
  if (trapTag === 'deviation_avg_trap') {
    return {
      methodName: 'Shifting / Deviation Method',
      tip: 'Assume a convenient base mean and average only the weighted +/− deviations — skip huge sums!',
      kind: 'deviation',
    };
  }
  if (trapTag === 'cross_mult_trap') {
    return {
      methodName: 'Cross-Multiplication Rule',
      tip: 'Cross-multiply ratio rows to find 1 unit directly — zero simultaneous x/y equations!',
      kind: 'cross_mult',
    };
  }
  if (trapTag === 'alligation_trap') {
    return {
      methodName: 'Alligation Criss-Cross',
      tip: 'Subtract diagonally (High−Mean) : (Mean−Low). Mean must sit strictly between Low and High.',
      kind: 'alligation',
    };
  }

  switch (topicId) {
    case 'fractions':
    case 'pct-to-fractions':
      return {
        methodName: 'Reciprocal Split Method',
        tip: 'Lock 1/2 → 1/20 reciprocals, then build complex % by splitting (e.g. 41.67% = 50% − 8.33%).',
        kind: 'base_split',
      };
    case 'squares-10-20':
    case 'squares-21-50':
    case 'cubes-1-30':
    case 'prime-tables-50':
      return {
        methodName: 'Studified Foundation Drill',
        tip: 'Anchor tables 30, squares 50 & cubes 30 as reflex — split primes near ×10 or ×5.',
        kind: 'base_split',
      };
    case 'rbi-approx':
      return {
        methodName: 'Base Splitting & VBODMAS',
        tip: 'Split awkward % into 10%/5%/1% chunks or fractions; reserve Digital Sum for exact Qs.',
        kind: 'digital_sum',
      };
    case 'number-series':
      return {
        methodName: 'Growth Rate + Right→Left Scan',
        tip: 'Slow → diff/double-diff; Fast → × or ×0.5 dip. Give Wrong Series max 30–40s before skipping.',
        kind: 'wrong_series_2link',
      };
    case 'quadratic':
      return {
        methodName: 'Sign First, Cross-Multiply a',
        tip: 'Compare signs before factoring. Multiply roots by the opposite coefficient to kill fractions.',
        kind: 'quad_cross',
      };
    case 'data-interpretation':
      return {
        methodName: 'Header-First + Cancel Base',
        tip: 'Read footnotes/units first. In ratios & % comparisons, cancel the shared total ₹ pool.',
        kind: 'di_cancel',
      };
    case 'bank-arithmetic':
      return {
        methodName: 'Ratio · LCM · Cross-Mult',
        tip: 'Replace equations with Ratio units, LCM total work, Alligation criss-cross, or Deviation avg.',
        kind: 'lcm',
      };
    case 'boats-streams':
      return {
        methodName: 'Ratio Speed Rule',
        tip: 'Convert D = B+S, U = B−S directly; same distance means Time ratio = inverse Speed ratio.',
        kind: 'ab_rule',
      };
    case 'si-ci':
      return {
        methodName: 'Effective Ratio / Tree',
        tip: 'CI grows by multiplier (1 + 1/n)ᵗ; SI adds flat 1/n per year. Check 2Y/3Y diff ratios first.',
      };
    case 'profit-loss':
      return {
        methodName: 'CP : MP : SP Ratio Chain',
        tip: 'Chain markup & discount ratios (CP→MP→SP) instead of assuming x; keep profit % on CP.',
        kind: 'ab_rule',
      };
    case 'mains-ds-qty':
      return {
        methodName: 'DS Uniqueness & Smart Plug-In',
        tip: 'Check each statement ALONE first (zero leakage). In Q1 vs Q2, test negative & fraction values before concluding.',
      };
    case 'rbi-finance-quant':
      return {
        methodName: 'Finance Quant Ratios',
        tip: 'Money Multiplier = 1/CRR; Real rate ≈ i − π; Rule of 72 (doubling) vs 114 (tripling); Break-Even = Fixed Cost ÷ (SP − VC).',
      };
    case 'bank-reasoning':
      return {
        methodName: 'Minimal-Overlap Rule',
        tip: 'Test “Only a few” with both Some + Some Not; check Either–Or whenever endpoints match.',
      };
    default:
      return {
        methodName: 'Studified Speed Mindset',
        tip: 'Eliminate variables with Ratio/Split methods and protect your clock under −⅓ marking.',
      };
  }
}

/**
 * 10 high-yield applied questions specifically reinforcing Ashish Arora (Studified) methods.
 * Mapped cleanly to existing topicIds so Gemini Carbon's analytics/pillars stay 100% intact.
 */
export const STUDIFIED_APPLIED_QUESTIONS: Omit<QuestionSpec, 'selectionReason'>[] = [
  {
    questionKey: 'st:ap:base-split-37',
    topicId: 'rbi-approx',
    topicLabel: 'Approx',
    subtopic: 'Base Split',
    cardId: 'st-base-split',
    cardLabel: 'Base Split: 37% = 40% − 3%',
    skillType: 'calculation',
    trapTag: 'approx_rounding_trap',
    difficulty: 1,
    targetMs: 7000,
    prompt: 'Without pen (Base Split): What is 37% of 600?',
    options: ['222', '216', '228', '212'],
    correctOption: '222',
    explanation: 'Split 37% into easy pieces: 40% − 3%. First find 40% of 600 = 240. Next find 3% of 600 = 18. Subtract them: 240 − 18 = 222 in two seconds!',
  },
  {
    questionKey: 'st:ap:digital-sum-exact',
    topicId: 'rbi-approx',
    topicLabel: 'Approx',
    subtopic: 'Digital Sum',
    cardId: 'st-digital-sum',
    cardLabel: 'Digital Sum (Exact Only)',
    skillType: 'trap',
    trapTag: 'approx_rounding_trap',
    difficulty: 2,
    targetMs: 8500,
    prompt: 'Exact Simplification (use Digital Sum!): 342 × 18 = ?',
    options: ['6,156', '6,146', '6,164', '6,256'],
    correctOption: '6,156',
    explanation: 'Add the digits of each number (treat 9 as 0): 3+4+2 = 9, and 1+8 = 9. So the exact answer’s digits must also add up to 9! Check the options: only 6+1+5+6 = 18 → 1+8 = 9 matches (and ends in 2×8 = 16 → 6). Only use Digital Sum for exact questions, never approximation.',
  },
  {
    questionKey: 'st:di:ab-rule-20',
    topicId: 'data-interpretation',
    topicLabel: 'DI & Pie',
    subtopic: 'AB Rule',
    cardId: 'st-ab-rule',
    cardLabel: 'AB Rule: +20% ⇒ −16.67%',
    skillType: 'calculation',
    trapTag: 'pct_more_vs_of_trap',
    difficulty: 2,
    targetMs: 7000,
    prompt: 'Constant Product (AB Rule): Sugar price rises by 20%. Cut consumption by how much to keep spend constant?',
    options: ['16.67%', '20%', '25%', '15%'],
    correctOption: '16.67%',
    explanation: 'When price goes UP, use the AB Rule shortcut: +20% equals +1/5. Keep the top number (1) and add it to the bottom (5 + 1 = 6) to get the required drop: −1/6 = 16.67% (sometimes printed 16.66%). Check: if price rises from ₹5 to ₹6, you cut 1 out of 6 = 16.67% less!',
  },
  {
    questionKey: 'st:ba:cross-mult-inc',
    topicId: 'bank-arithmetic',
    topicLabel: 'Bank Arith',
    subtopic: 'Cross-Multiply',
    cardId: 'st-cross-mult',
    cardLabel: 'Cross-Mult: Inc/Exp/Save',
    skillType: 'calculation',
    trapTag: 'cross_mult_trap',
    difficulty: 3,
    targetMs: 12000,
    prompt: 'Income ratio A:B = 5:4, Expenditure ratio = 3:2. Each saves ₹2,000. What is A’s income?',
    options: ['₹5,000', '₹4,000', '₹6,000', '₹8,000'],
    correctOption: '₹5,000',
    explanation: 'Write Income (5 : 4), Expense (3 : 2), and Savings (2000 : 2000). Cross-multiply the two ratios: |5×2 − 4×3| = |10 − 12| = 2 units. Now cross-multiply Expense × Savings: |3×2000 − 2×2000| = ₹2,000. So 2 units = ₹2,000 → 1 unit = ₹1,000 → A’s income (5 units) = ₹5,000.',
  },
  {
    questionKey: 'st:ba:lcm-leave-early',
    topicId: 'bank-arithmetic',
    topicLabel: 'Bank Arith',
    subtopic: 'LCM Work',
    cardId: 'st-lcm-work',
    cardLabel: 'LCM: Leaves X days before',
    skillType: 'calculation',
    trapTag: 'mixture_replacement_trap',
    difficulty: 3,
    targetMs: 12000,
    prompt: 'A finishes in 10d, B in 15d. Both start, A leaves 2 days before finish. Total days taken?',
    options: ['7.2 days', '6.0 days', '6.8 days', '8.0 days'],
    correctOption: '7.2 days',
    explanation: 'Take Total Work = LCM(10, 15) = 30 units. A does 3 units/day and B does 2 units/day. Trick: pretend A did NOT leave 2 days early — add A’s extra 2 days of work (2 × 3 = 6 units) to the total: 30 + 6 = 36 units. Now divide by their combined speed (3 + 2 = 5 units/day) → 36 ÷ 5 = 7.2 days.',
  },
  {
    questionKey: 'st:di:deviation-avg',
    topicId: 'data-interpretation',
    topicLabel: 'DI & Pie',
    subtopic: 'Shifting Method',
    cardId: 'st-deviation-avg',
    cardLabel: 'Deviation / Shifting Avg',
    skillType: 'calculation',
    trapTag: 'deviation_avg_trap',
    difficulty: 2,
    targetMs: 9500,
    prompt: 'Shifting Method: Average of 68, 72, 75, 67, 78?',
    options: ['72', '71', '73', '70'],
    correctOption: '72',
    explanation: 'Pick an easy center number like 70 and measure how far each value sits from it: −2, +2, +5, −3, +8. Add those small gaps: −2 + 2 + 5 − 3 + 8 = +10. Share that +10 equally across all 5 numbers (+2 each) → Average = 70 + 2 = 72.',
  },
  {
    questionKey: 'st:ba:alligation-mix',
    topicId: 'bank-arithmetic',
    topicLabel: 'Bank Arith',
    subtopic: 'Alligation',
    cardId: 'st-alligation',
    cardLabel: 'Alligation Criss-Cross',
    skillType: 'calculation',
    trapTag: 'alligation_trap',
    difficulty: 2,
    targetMs: 9000,
    prompt: 'Alligation: In what ratio must ₹40/kg and ₹60/kg rice be mixed to get ₹46/kg?',
    options: ['7 : 3', '3 : 7', '2 : 3', '5 : 2'],
    correctOption: '7 : 3',
    explanation: 'Subtract diagonally from the target price ₹46: Cheap share = 60 − 46 = 14, and Dear share = 46 − 40 = 6. Simplify the ratio 14 : 6 to 7 : 3. Remember: because ₹46 is closer to ₹40, you need MORE of the cheaper ₹40 rice!',
  },
  {
    questionKey: 'st:qd:cross-coeff',
    topicId: 'quadratic',
    topicLabel: 'Quadratic',
    subtopic: 'Cross-Coeff',
    cardId: 'st-quad-cross',
    cardLabel: 'Cross-Mult Leading Coeff',
    skillType: 'calculation',
    trapTag: 'quadratic_coeff_trap',
    difficulty: 3,
    targetMs: 11000,
    prompt: 'Compare (cross-multiply coeffs!): I. 2x² − 7x + 6 = 0   |   II. 3y² − 11y + 6 = 0',
    options: ['CND', 'x > y', 'x < y', 'x ≥ y'],
    correctOption: 'CND',
    explanation: 'Skip messy decimals by cross-multiplying the leading numbers (2 and 3)! First find the unscaled roots: for I (product 2×6 = 12, sum 7) → 3 and 4; for II (product 3×6 = 18, sum 11) → 2 and 9. Multiply x’s roots by 3 → (9, 12), and y’s roots by 2 → (4, 18). Since 9 sits between 4 and 18, no single relation holds → instant CND!',
  },
  {
    questionKey: 'st:ns:wrong-2link',
    topicId: 'number-series',
    topicLabel: 'Series',
    subtopic: 'Wrong Term',
    cardId: 'st-wrong-series',
    cardLabel: 'Wrong Series: 2-Link Break',
    skillType: 'trap',
    trapTag: 'series_wrong_term_trap',
    difficulty: 3,
    targetMs: 12000,
    prompt: 'Golden Rule (scan R→L): Spot the WRONG term in 4, 5, 12, 40, 160, 805',
    options: ['40', '12', '160', '805'],
    correctOption: '40',
    explanation: 'Check the rule: ×1+1, ×2+2, ×3+3, ×4+4, ×5+5. Let’s test it: 4×1+1 = 5, 5×2+2 = 12, 12×3+3 = 39 (NOT 40!), and checking the next link gives 39×4+4 = 160 and 160×5+5 = 805. Both links around 40 break — so 40 is the wrong term!',
  },
  {
    questionKey: 'st:di:cancel-pool',
    topicId: 'data-interpretation',
    topicLabel: 'DI & Pie',
    subtopic: 'Cancel Base',
    cardId: 'st-di-cancel',
    cardLabel: 'Cancel Total Pool in DI',
    skillType: 'calculation',
    trapTag: 'pie_deg_pct_trap',
    difficulty: 2,
    targetMs: 7500,
    prompt: 'Pie DI (Total = ₹4,873 Cr): Sector A = 90°, Sector B = 72°. A is what % more than B?',
    options: ['25%', '20%', '18%', '30%'],
    correctOption: '25%',
    explanation: 'Ignore the big ₹4,873 Cr total completely — both sectors share the exact same pie! Just compare their angles: A : B = 90° : 72° = 5 : 4. A is 1 part bigger than B (4 parts), so 1 ÷ 4 = 25% more in 3 seconds!',
  },
];
