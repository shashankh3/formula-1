import { RichExplanation } from './types';

export interface SimpleExample {
  setup: string;
  calc: string;
  result: string;
}

export interface SimpleExplanation {
  headline: string;
  plainEnglish: string;
  example?: SimpleExample;
  steps: string[];
  answerLine?: string;
  shortcut?: string;
  commonMistake?: string;
  quickCheck?: string;
  sourceLabel?: string;
  memoryHook: string;
}

export interface SimpleExplanationInput {
  topicId: string;
  rawExplanation: string;
  correctOption?: string;
  trapTag?: string | null;
  subtopic?: string;
  questionKey?: string;
  cardId?: string | null;
  prompt?: string;
  richExplanation?: RichExplanation;
  sourceLabel?: string;
  mode?: 'solved' | 'wrong' | 'skipped' | 'guide';
  hideExample?: boolean;
}

interface ConceptGuide {
  plain: string;
  hook: string;
}

const TOPIC_PLAIN_GUIDE: Record<
  string,
  { plain: string; example: SimpleExample; hook: string }
> = {
  fractions: {
    plain:
      'Think of 1 whole pizza as 100%. Knowing the size of common slices lets you skip slow long division in every DI & Percentage question.',
    example: {
      setup: 'Find 16.67% of 360',
      calc: '16.67% is just 1/6 → divide 360 by 6',
      result: '360 ÷ 6 = 60 (done in 2 seconds!)',
    },
    hook: 'Master 1/8 = 12.5% and 1/6 = 16.67% first — most other fractions are doubles or halves of them.',
  },
  'pct-to-fractions': {
    plain:
      'Big or ugly percentages become super friendly when split into small familiar pieces you already know.',
    example: {
      setup: 'What fraction is 137.5%?',
      calc: 'Split into 100% (1) + 37.5% (3/8)',
      result: '1 + 3/8 = 11/8',
    },
    hook: 'Always split above 100% into "1 whole + the leftover slice" — never multiply by 100 manually.',
  },
  'squares-10-20': {
    plain:
      'Squares are the building blocks of Quadratic Equations, Compound Interest, and Number Series jumps.',
    example: {
      setup: 'Spot 17² fast',
      calc: '17 × 17 ends in 9 (7×7=49), sits just below 18²=324',
      result: '17² = 289',
    },
    hook: 'Lock 11² to 20² like phone numbers — they appear in almost every Prelims set.',
  },
  'squares-21-50': {
    plain:
      'Instead of multiplying 46 × 46 by hand, check how far 46 is from 50 (4 below 50). Subtract 4 from 25 for the left part, and square 4 for the last 2 digits.',
    example: {
      setup: 'Find 46² (Base-50 trick)',
      calc: '46 is 4 below 50 → left = 25 − 4 = 21, last 2 digits = 4² = 16',
      result: '46² = 2,116',
    },
    hook: 'Base-50: compare to 50 (gap d). Left = 25 − d (below 50) or 25 + d (above 50). Right = d² as 2 digits (write 09 for 9; carry left if 100+).',
  },
  'cubes-1-30': {
    plain:
      'For an exact perfect cube, the last digit tells you how its cube root ends. Swap 2↔8 and 3↔7; keep 0, 1, 4, 5, 6, 9 the same.',
    example: {
      setup: 'Find ∛1,728',
      calc: 'Ends in 8, so last digit is 2 (since 2³ = 8). Drop last 3 digits (728) to leave 1. Biggest cube ≤ 1 is 1³ = 1, so first digit is 1.',
      result: '∛1,728 = 12',
    },
    hook: 'Exact cube roots: swap 2↔8 and 3↔7; keep 0, 1, 4, 5, 6, 9 the same.',
  },
  'prime-tables-50': {
    plain:
      'Never memorize awkward prime products blindly — snap to the nearest round ten and add or subtract the tiny leftover.',
    example: {
      setup: 'Multiply 19 × 7',
      calc: '19 is 1 less than 20 → do (20 × 7) − (1 × 7)',
      result: '140 − 7 = 133',
    },
    hook: 'Rounding 19→20, 29→30, or 47→50−3 makes mental multiplication effortless.',
  },
  'alphabet-codes': {
    plain:
      'Every English letter has a seat number from the front (A=1) and a mirror seat from the back (Z=1).',
    example: {
      setup: 'Find mirror partner of C',
      calc: 'C is 3rd → 27 − 3 = 24th letter',
      result: '24th letter = X  (C ↔ X)',
    },
    hook: 'Remember EJOTY (5·10·15·20·25). Front seat + Mirror seat ALWAYS equals 27!',
  },
  'boats-streams': {
    plain:
      'Imagine walking on an airport moving walkway: going WITH the flow speeds you up (B + S); going AGAINST slows you down (B − S).',
    example: {
      setup: 'Downstream = 18 km/h, Upstream = 10 km/h',
      calc: 'Boat = (18 + 10) ÷ 2  |  Stream = (18 − 10) ÷ 2',
      result: 'Boat = 14 km/h, Stream = 4 km/h',
    },
    hook: 'Add to cancel the river (get Boat). Subtract to cancel the boat (get Stream).',
  },
  'si-ci': {
    plain:
      'Simple Interest pays the exact same ₹ every year. Compound Interest is like a snowball — last year’s interest earns extra interest too.',
    example: {
      setup: '₹1,000 at 10% for 2 years',
      calc: 'SI = 100 + 100 = ₹200  |  CI adds 10% on ₹100 too (+₹10)',
      result: 'CI = ₹210 (gap = ₹10)',
    },
    hook: 'Same addition every year = SI. Multiplying growth each year = CI.',
  },
  'profit-loss': {
    plain:
      'A shop buys at Cost Price (CP), sticks a higher tag called Marked Price (MP), then gives a Discount to sell at Selling Price (SP).',
    example: {
      setup: 'CP ₹100, marked up +40%, discount 20%',
      calc: 'MP = ₹140 → 20% off ₹140 is ₹28 → SP = 140 − 28 = ₹112',
      result: 'Net profit = ₹12 (12% on CP)',
    },
    hook: 'Discounts ALWAYS come off MP. Profit or Loss % ALWAYS sits on CP (unless stated on SP).',
  },
  'data-interpretation': {
    plain:
      'Do not rush into multiplying huge rupee totals! Compare ratios, percentages, or pie degrees first — the shared total cancels right out.',
    example: {
      setup: 'Total = ₹4,873 Cr; A = 90°, B = 72°. A is what % more than B?',
      calc: 'Ignore ₹4,873 Cr! Compare angles: (90 − 72) ÷ 72 = 18 ÷ 72',
      result: '1/4 = 25% more (zero big math!)',
    },
    hook: 'Always read the denominator right after "MORE THAN" or "OF" before picking.',
  },
  'rbi-approx': {
    plain:
      'Turn messy decimals into friendly nearby numbers, solve "of" BEFORE division, and split odd percentages into 10% / 5% / 1% chunks.',
    example: {
      setup: 'Find 37% of 600 mentally',
      calc: '37% = 40% − 3% → 40% of 600 = 240, 3% = 18',
      result: '240 − 18 = 222',
    },
    hook: 'Digital Sum is for EXACT Simplification only — NEVER use it on Approximation questions!',
  },
  'number-series': {
    plain:
      'Measure how fast the numbers climb: gentle climbs mean addition/subtraction; sudden giant leaps mean multiplication (or a ×0.5 dip first).',
    example: {
      setup: 'Spot pattern in 12, 6, 6, 9, 18, ?',
      calc: 'First term drops by half (×0.5), then ×1, ×1.5, ×2',
      result: 'Next = 18 × 2.5 = 45',
    },
    hook: 'For Wrong Number Series, scan right-to-left and stop after 30–40 seconds if stuck.',
  },
  quadratic: {
    plain:
      'Read the two equation signs from right to left before doing ANY math. Half of all Prelims questions finish in 1 second from signs alone!',
    example: {
      setup: 'x² − 7x + 12 = 0   vs   y² + 5y + 6 = 0',
      calc: '(−, +) always gives (+, +) roots  |  (+, +) always gives (−, −) roots',
      result: 'Every + beats every − → x > y!',
    },
    hook: 'If BOTH equations end with a minus constant (c < 0, in standard form with a > 0), pick CND immediately!',
  },
  'bank-arithmetic': {
    plain:
      'Ditch slow x & y algebra equations. Pick one clean number (like LCM of days), ratios, or the Alligation criss-cross to solve in 3 lines.',
    example: {
      setup: 'A finishes in 10 days, B in 15 days. Together?',
      calc: 'Take Total Work = LCM(10, 15) = 30 units → A does 3/day, B does 2/day',
      result: 'Together: 30 ÷ (3 + 2) = 6 days',
    },
    hook: 'Speed units: km/h → m/s multiply by 5/18. Reverse uses 18/5.',
  },
  'bank-reasoning': {
    plain:
      'Draw the smallest overlapping circles that fit the sentences. Look closely for hidden limits in words like "Only a few" and "Only".',
    example: {
      setup: '"Only a few Loans are Bonds." Can ALL Loans be Bonds?',
      calc: 'Statement forces BOTH: some Loans are Bonds AND some are NOT Bonds',
      result: '"All Loans can be Bonds" = FALSE!',
    },
    hook: 'All B can still fit inside A — only A cannot fully fit inside B!',
  },
  'mains-ds-qty': {
    plain:
      'In Data Sufficiency, you are the judge — not the calculator! Ask only: "Does this clue lock down ONE single unique answer?"',
    example: {
      setup: 'Find integer x:  I. x² = 25   II. x³ = −125',
      calc: 'I gives +5 OR −5 (2 answers → fails!)  |  II gives −5 ONLY (1 answer → wins!)',
      result: 'Only Statement II is sufficient',
    },
    hook: 'Check I alone → wipe it from memory → check II alone. Combine only if both fail!',
  },
};

const TRAP_PLAIN_HOOK: Record<string, ConceptGuide> = {
  equal_cp_vs_sp_trap: {
    plain:
      'Buying two items at the SAME Cost Price (+x% and −x%) cancels cleanly to 0%. Selling two items at the SAME Selling Price ALWAYS produces a net loss of (x² ÷ 100)%.',
    hook: 'Equal CP = 0% change.  Equal SP = ALWAYS −(x² ÷ 100)% loss.',
  },
  faulty_weight_base_trap: {
    plain:
      'A cheating shopkeeper only pays for the REAL weight leaving the shop — so that smaller weight given is always the denominator.',
    hook: 'Gain % = (Claimed − Actual) ÷ Actual × 100.',
  },
  free_items_denominator_trap: {
    plain:
      'In "Buy X, Get Y Free", count EVERY item the buyer walks out with (X + Y) as the denominator — never just the paid count X.',
    hook: 'Discount % = Free (Y) ÷ Total items (X + Y) × 100.',
  },
  sp_profit_base_trap: {
    plain:
      'Profit or loss % normally sits on Cost Price (CP). If profit/loss equals the Selling Price of K items out of N sold, adjust the CP base to (N − K) for gain or (N + K) for loss.',
    hook: 'CP of X = SP of Y → swap numbers (CP/SP = Y/X). Gain = K/(N−K).',
  },
  sign_confusion: {
    plain:
      'Downstream adds the stream push (D = B + S) and Upstream subtracts it (U = B − S). Add D and U to cancel the stream (find B); subtract to cancel the boat (find S).',
    hook: 'Add → Boat B = (D + U)/2.  Subtract → Stream S = (D − U)/2.',
  },
  roundtrip_2b_vs_2s_trap: {
    plain:
      'Total round-trip time adds both legs together (2B in denominator). Time difference subtracts them (2S in denominator).',
    hook: 'Total time T → d = T(B²−S²)/2B.  Time gap ΔT → d = ΔT(B²−S²)/2S.',
  },
  si_vs_ci_power_trap: {
    plain:
      'Simple Interest adds the same interest every year (linear on n − 1). Compound Interest multiplies the entire sum every period (raises to powers kᵐ).',
    hook: 'SI uses (n−1)/T.  CI raises multiplier k to power m every T years.',
  },
  diff_2y_vs_3y_ratio: {
    plain:
      'For Simple vs Compound Interest, turn the annual rate into fraction 1/n: the 2-year gap is 1 part out of n², and the 3-year gap is (3n + 1) parts out of n³.',
    hook: '2Y diff : P = 1 : n²  |  3Y diff : P = (3n + 1) : n³.',
  },
  gt_100_split_trap: {
    plain:
      'Split percentages above 100% into whole numbers plus a friendly slice (e.g., 100% + extra %) so you immediately get an improper fraction.',
    hook: '100% = 1 whole — split above 100% into "1 + leftover fraction".',
  },
  fraction_family_confusion: {
    plain:
      'Convert the percentage to its base unit fraction family (1/6, 1/7, 1/8, 1/9, 1/12, 1/16) and multiply by the numerator instead of doing long division.',
    hook: 'Lock 1/8 = 12.5%, 1/16 = 6.25%, 1/6 = 16.67%, 1/7 = 14.29%, 1/12 = 8.33%.',
  },
  reverse_rank_27_slip: {
    plain:
      'Every letter has a forward seat (A=1…Z=26) and a reverse seat from the back (Z=1…A=26). Opposite letters always add up to 27.',
    hook: 'Forward seat + Reverse seat = 27 (EJOTY = 5·10·15·20·25).',
  },
  same_unit_digit_slip: {
    plain:
      'Distractors often share the same last digit to catch quick guesses. Check the tens/hundreds estimate (or nearby benchmark square/cube/×10 multiple) to lock the exact number.',
    hook: 'Match both the unit digit AND the rough size before tapping!',
  },
  pct_more_vs_of_trap: {
    plain:
      'The quantity right after "than" or "of" is always your dividing base. Swapping comparison direction switches the denominator!',
    hook: 'Read "MORE THAN" vs "OF" carefully — check the exact denominator.',
  },
  pie_deg_pct_trap: {
    plain:
      'A full pie chart is 360° = 100%, so every 1% equals 3.6°. For ratios or "% more" comparisons, compare degrees directly and skip multiplying by the big total.',
    hook: '18°=5%  •  36°=10%  •  54°=15%  •  72°=20%  •  90°=25%.',
  },
  approx_rounding_trap: {
    plain:
      'Follow VBODMAS strictly ("of" binds tighter than ÷) and balance rounding so your estimate does not drift into a neighboring option.',
    hook: 'VBODMAS rule: compute "of" BEFORE division (÷)!',
  },
  series_wrong_term_trap: {
    plain:
      'Check how fast the series grows: gentle climbs use differences/double-differences/squares/cubes; rapid jumps use multiplication (or a ×0.5 dip first).',
    hook: 'For Wrong Number Series, a wrong middle term breaks both adjacent gaps (1 gap if first/last).',
  },
  quadratic_cnd_trap: {
    plain:
      'If both quadratic equations (in standard form, a > 0) end with a negative constant (c < 0), each gives one + and one − root so their ranges overlap → instant CND.',
    hook: 'Both c < 0 (a > 0) → instant CND.  x² = k vs y = √k → x ≤ y.',
  },
  quadratic_coeff_trap: {
    plain:
      'Read equation signs right-to-left first (a > 0). When leading coefficients a₁, a₂ > 0 differ (like 2x² vs 3y²), cross-multiply the raw split factors (before dividing by a) to compare integers cleanly.',
    hook: '(−,+) → (+,+)  •  (+,+) → (−,−)  •  Check overlapping equal roots (≥ / ≤)!',
  },
  mixture_replacement_trap: {
    plain:
      'Every time you scoop liquid out, some added water leaves too — so the remaining pure liquid shrinks multiplicatively, not by linear subtraction.',
    hook: 'Pure left = Start × (1 − scoop ÷ total)ⁿ.',
  },
  train_ms_kmh_trap: {
    plain:
      'm/s is always a smaller number than km/h. Multiply by 5/18 to go from km/h → m/s, and by 18/5 to go from m/s → km/h.',
    hook: 'Want smaller (m/s)? Put 5 on top.  Want bigger (km/h)? Put 18 on top.',
  },
  syllogism_only_few_trap: {
    plain:
      '"Only a few A are B" puts a fence inside A: some A share with B AND some A can never join B.',
    hook: '"All A can be B" is FALSE, while "All B can be A" stays TRUE!',
  },
  inequality_either_or_trap: {
    plain:
      'When a chain yields P ≥ S, P is either strictly greater than S OR equal to S. Together those two uncertain conclusions cover every case → Either I or II.',
    hook: 'Same two letters + both uncertain alone + cover > and = → Either I or II!',
  },
  deviation_avg_trap: {
    plain:
      'Pick a clean base number near the middle, track only the tiny +/− gaps from it, and add the average gap back to the base.',
    hook: 'True Avg = Assumed Base + (Sum of weighted gaps ÷ N).',
  },
  cross_mult_trap: {
    plain:
      'Put the starting ratio on top and the new ratio below. Cross-multiply diagonally to find 1 simple ratio unit without x & y.',
    hook: 'Always plug 1 unit back into the TOP row (initial ratio)!',
  },
  alligation_trap: {
    plain:
      'The mixture mean must sit strictly between the cheap and costly values. Subtract diagonally to find how much of each to mix.',
    hook: 'Whichever price sits closer to the mean gets the LARGER share!',
  },
  ds_non_unique_trap: {
    plain:
      'Sufficient means ONE locked unique answer (or a consistent Yes/No everywhere) — never two values like +5 and −5. Keep Statement I and Statement II separate first.',
    hook: 'Check I alone → wipe it from memory → check II alone → combine only if both fail!',
  },
  qty_compare_sign_trap: {
    plain:
      'Testing only positive integers hides fraction and negative traps! Always plug x = −1 and x = 0.5 too before comparing algebraic quantities.',
    hook: 'Fractions between 0 and 1 shrink when squared or cubed (0.5² = 0.25 > 0.5³ = 0.125).',
  },
  input_output_shift_trap: {
    plain:
      'In Machine Input-Output, jump straight to the FINAL line first to decode the arrangement rule instead of tracing step-by-step.',
    hook: 'Check the final step first to spot alternating asc/desc or shift rules.',
  },
  critical_assumption_trap: {
    plain:
      'Negate the option (flip it to its opposite). If the original statement stops making sense, it IS a hidden implicit assumption.',
    hook: 'Extreme words ("all", "only", "never", "always") are almost always wrong.',
  },
};

/**
 * Resolve concept-accurate plain English & memory hook for the EXACT question asked,
 * preventing mismatched trap/topic templates (e.g., milk-replacement copy on Time & Work,
 * syllogism copy on Circular Seating, or x² vs √16 copy on both-c<0 CND questions).
 */
function resolveQuestionGuide(params: SimpleExplanationInput): ConceptGuide | null {
  const key = (params.questionKey ?? '').toLowerCase();
  const cardId = (params.cardId ?? '').toLowerCase();
  const sub = (params.subtopic ?? '').toLowerCase();
  const prompt = (params.prompt ?? '').toLowerCase();
  const blob = `${key} ${cardId} ${sub} ${prompt}`;

  // --- Data Interpretation / Tables / Seating ---
  if (
    sub.includes('seating') ||
    key.includes('seating') ||
    prompt.includes('anti-clockwise') ||
    prompt.includes('clockwise') ||
    prompt.includes('opposite to') ||
    prompt.includes('sits 2nd') ||
    prompt.includes('sits immediately') ||
    prompt.includes('sits directly')
  ) {
    return {
      plain:
        'When everyone faces the center of a circle, turning LEFT moves clockwise and turning RIGHT moves anti-clockwise. Opposite seats sit half a circle away (3 steps in a 6-seat circle).',
      hook: 'Facing CENTER: Left = Clockwise, Right = Anti-clockwise. Opposite = N ÷ 2 seats away.',
    };
  }
  if (
    sub.includes('table') ||
    key.includes('di-set-bank-table') ||
    key.includes(':bt-q') ||
    prompt.includes('gnpa') ||
    prompt.includes('credit-deposit') ||
    prompt.includes('cd ratio')
  ) {
    return {
      plain:
        'Check the exact base column named in the table note before calculating: CD Ratio uses Deposits as base, while Gross NPA ₹ is always calculated on Advances — never Deposits.',
      hook: 'CD Ratio = Advances ÷ Deposits.  GNPA ₹ = GNPA% × Advances.',
    };
  }
  if (blob.includes('weighted avg') || sub === 'averages' && prompt.includes('combined average')) {
    return {
      plain:
        'When two groups have different sizes, the combined average leans toward the larger group — never take a simple midpoint of the two averages!',
      hook: 'Shrink group sizes into a small ratio first: (n₁A₁ + n₂A₂) ÷ (n₁ + n₂).',
    };
  }
  if (cardId === 'di-pct-points' || key.includes('pp-vs-growth') || prompt.includes('percentage points') || prompt.includes('relative percentage growth')) {
    return {
      plain:
        'Subtracting two percentages (25% − 20% = 5) gives percentage points (pp). Relative growth % always divides that gap by the STARTING value (5 ÷ 20 = 25%).',
      hook: 'Difference in % = pp.  Relative Growth % = (New − Old) ÷ Old × 100.',
    };
  }
  if (cardId === 'di-successive' || key.includes('cum-10-20') || prompt.includes('year 1') && prompt.includes('year 2')) {
    return {
      plain:
        'Year 2 growth compounds on top of Year 1’s larger total, so two successive jumps never just add linearly — always include the extra (a × b ÷ 100)% term.',
      hook: 'Net successive change = a + b + (a × b) ÷ 100.',
    };
  }
  if (cardId === 'st-ab-rule' || key.includes('ab-rule') || prompt.includes('constant product')) {
    return {
      plain:
        'When Price × Quantity stays constant, an increase of +x/y in one forces a drop of −x/(y+x) in the other so the product balances right back to 1.',
      hook: 'AB Rule: +x/y rise → −x/(y+x) drop (e.g. +1/5 → −1/6 = −16.67%).',
    };
  }
  if (cardId === 'st-di-cancel' || key.includes('cancel-pool')) {
    return {
      plain:
        'When both items come from the same pie or total pool, that total cancels out in ratios and "% more/less" questions — compare the degrees or % shares directly.',
      hook: 'Ignore the big ₹ total for ratios and "% more/less" — compare angles directly!',
    };
  }
  if (cardId === 'st-deviation-avg' || sub.includes('shifting') || params.trapTag === 'deviation_avg_trap') {
    return TRAP_PLAIN_HOOK.deviation_avg_trap;
  }

  // --- Approximation / Speed Math ---
  if (cardId === 'st-digital-sum' || key.includes('digital-sum') || prompt.includes('digital sum')) {
    return {
      plain:
        'Digital Sum reduces each number to its digit sum mod 9 (drop 9s as 0). For EXACT arithmetic, LHS digital sum must equal RHS digital sum — use it to eliminate wrong options fast.',
      hook: 'Digital Sum is for EXACT Simplification ONLY — never use it on Approximation!',
    };
  }
  if (cardId === 'st-base-split' || key.includes('base-split') || prompt.includes('base split')) {
    return {
      plain:
        'Break awkward percentages into friendly round parts (like 40% − 3% or 50% − 12.5%) so you compute each chunk mentally without multiplying decimals.',
      hook: 'Snap odd % to the nearest 10%, 25%, or 50%, then add/subtract 1% or 5% chunks.',
    };
  }
  if (cardId === 'ap-sqrt-round' || key.includes('sqrt1600') || (params.topicId === 'rbi-approx' && sub === 'roots' && prompt.includes('√') && !prompt.includes('∛'))) {
    return {
      plain:
        'For approximate square roots, snap the decimal inside √ to the nearest clean perfect square before combining with the rest of the expression.',
      hook: 'Know squares up to 50² so √1599.8 → 40 and √528.8 → 23 happen instantly.',
    };
  }
  if (cardId === 'ap-cbrt-snap' || key.includes('cbrt-sqrt') || prompt.includes('∛')) {
    return {
      plain:
        'For exact perfect cubes, the last digit tells you the root’s last digit: swap 2↔8 and 3↔7, and keep 0, 1, 4, 5, 6, 9 the same. Drop the last 3 digits to find the tens digit.',
      hook: 'Exact cube roots: swap 2↔8 and 3↔7; keep 0, 1, 4, 5, 6, 9 the same.',
    };
  }
  if (cardId === 'ap-unit-cancel' || key.includes('pct-1875') || (params.topicId === 'rbi-approx' && sub === 'fractions')) {
    return {
      plain:
        'Replace familiar percentages with their unit fractions (like 18.75% = 3/16, 62.5% = 5/8, 37.5% = 3/8) or cancel two zeros against "%" to finish without pen.',
      hook: 'A% of B = B% of A — convert messy % to clean fractions before multiplying!',
    };
  }

  // --- Quadratic Equations ---
  if (cardId === 'qd-even-vs-sqrt' || key.includes('x2-vs-sqrt') || (prompt.includes('√') && prompt.includes('² ='))) {
    return {
      plain:
        'A squared variable (x² = k) has BOTH a positive and a negative solution (+√k and −√k). A plain square root symbol (√k) represents ONLY the positive principal root (+√k).',
      hook: 'x² = 16 gives ±4.  y = √16 gives +4 only → x ≤ y (NOT x = y)!',
    };
  }
  if (cardId === 'qd-cnd-rule' || key.includes('cnd-both-neg')) {
    return {
      plain:
        'Whenever a quadratic in standard form (a > 0) ends in a negative constant (c < 0), its two roots have opposite signs (one + and one −). When both equations have c < 0 (and a > 0), their intervals overlap → instant CND.',
      hook: 'Both c < 0 (with a > 0) → instant CND (zero factoring needed)!',
    };
  }
  if (cardId === 'qd-minus-plus' || key.includes('sign-instant') || key.includes('overlap-geq')) {
    return {
      plain:
        'Read the equation signs right-to-left (standard form, a > 0): (−, +) always produces two positive roots, and (+, +) produces two negative roots. Compare EVERY root of x against EVERY root of y to catch "=" overlaps (≥ / ≤).',
      hook: '(−,+) → (+,+)  •  (+,+) → (−,−)  •  Shared boundary root turns > into ≥ (or < into ≤)!',
    };
  }

  // --- Number Series ---
  if (params.topicId === 'number-series' && (sub === 'power gap' || sub === 'multiply' || prompt.includes('next') || prompt.includes('missing number') || prompt.includes('missing term'))) {
    return {
      plain:
        'Check how fast the terms change: steady steps point to differences, squares (n²±1), or cubes (n³−n); a dip to half points to ×0.5, ×1, ×1.5; steep jumps point to ×2±k.',
      hook: 'Slow climb → check gaps/powers.  First-term drop → test ×0.5.  Fast jump → test ×2±k.',
    };
  }
  if (params.topicId === 'number-series' && (sub === 'wrong term' || prompt.includes('wrong'))) {
    return {
      plain:
        'One wrong number breaks BOTH adjacent links — the step entering it AND the step leaving it. Scan from the clean right-hand end to isolate it fast.',
      hook: 'Verify both neighbor gaps around the suspect term; skip after 30–40s if stuck!',
    };
  }

  // --- Boats & Streams ---
  if (cardId === 'bs-avg-speed' || key.includes('avg-')) {
    return {
      plain:
        'Because the boat spends MORE time fighting the current upstream than flying downstream, the round-trip average speed is always slightly slower than still-water speed B.',
      hook: 'Equal up & down avg speed = (B² − S²) ÷ B = 2DU ÷ (D + U) — always < B!',
    };
  }
  if (cardId === 'bs-time-ratio' || key.includes('ratio-3td')) {
    return {
      plain:
        'For the same distance, speed is the inverse of time (D : U = Tᵤ : T_d). Apply componendo–dividendo directly to turn the time ratio into B : S.',
      hook: 'B : S = (Tᵤ + T_d) : (Tᵤ − T_d) — add for Boat, subtract for Stream!',
    };
  }

  // --- SI & CI ---
  if (cardId === 'sc-rate-from-diff' || key.includes('diff2-rate')) {
    return {
      plain:
        'Over 2 years, Simple Interest splits evenly into two identical years. The extra amount earned in Compound Interest is simply the rate R% applied to Year 1’s interest!',
      hook: 'R% = [(CI₂ − SI₂) ÷ (SI₂ ÷ 2)] × 100 — divide by 1-year SI, NOT 2-year SI!',
    };
  }
  if (cardId === 'sc-compounding-split' || key.includes('8monthly')) {
    return {
      plain:
        'When interest compounds more than once per year (every m months), set k = 12 ÷ m. Divide the annual rate by k and multiply the number of years by k.',
      hook: 'k = 12 ÷ compounding months → Rate ÷ k,  Periods = Years × k.',
    };
  }
  if (cardId === 'sc-2yr-diff' || key.includes('diff2-5k')) {
    return {
      plain:
        'For 2 years, the entire gap between Compound and Simple Interest is just "interest on Year 1’s interest" — a single step of P × (R ÷ 100)².',
      hook: '2Y (CI − SI) = P × (R / 100)²  (or 1 : n² when R = 1/n).',
    };
  }
  if (cardId === 'sc-3yr-diff' || key.includes('diff3-10k')) {
    return {
      plain:
        'Turn the annual rate into fraction 1/n. Over 3 years, the CI − SI difference scales as (3n + 1) parts out of n³ principal parts.',
      hook: '3Y (CI − SI) : P = (3n + 1) : n³  (at 10%, n=10 → 31 : 1,000).',
    };
  }

  // --- Profit & Loss ---
  if (cardId === 'pl-equal-cp' || key.includes('equal-cp')) {
    return {
      plain:
        'When two items are BOUGHT at the exact same Cost Price (CP), gaining x% on one and losing x% on the other adds and subtracts the exact same ₹ amount — netting to zero.',
      hook: 'Equal CP (±x%) = 0% (No Profit, No Loss).  Equal SP (±x%) = −(x²/100)% Loss.',
    };
  }
  if (cardId === 'pl-equal-sp' || key.includes('equal-sp')) {
    return {
      plain:
        'When two items are SOLD at the exact same Selling Price (SP), the losing item started with a larger Cost Price — so the loss outweighs the gain and always yields a net loss.',
      hook: 'Equal SP (±x%) ALWAYS loses (x² ÷ 100)%.',
    };
  }
  if (cardId === 'pl-markup-disc' || key.includes('markup-disc')) {
    return {
      plain:
        'Markup (+M%) lifts CP up to MP, then Discount (−D%) comes off that LARGER MP — so you lose slightly more than D% of CP.',
      hook: 'Net Profit % = M − D − (M × D) ÷ 100.',
    };
  }
  if (cardId === 'pl-net-disc' || key.includes('succ-disc')) {
    return {
      plain:
        'The second discount applies only to the already-reduced price, not the original 100 — so two successive discounts always combine to LESS than their plain sum.',
      hook: 'Single equivalent discount = D₁ + D₂ − (D₁ × D₂) ÷ 100.',
    };
  }
  if (cardId === 'pl-cp-x-sp-y' || key.includes('cp15-sp12')) {
    return {
      plain:
        'If CP of X items equals SP of Y items, simply swap the two numbers to get the per-item price ratio: CP : SP = Y : X.',
      hook: 'CP of X = SP of Y → swap values → CP/SP = Y/X, then compute profit on CP.',
    };
  }

  // --- Bank PO Arithmetic ---
  if (
    cardId === 'ba-work-lcm' ||
    cardId === 'ba-efficiency' ||
    cardId === 'st-lcm-work' ||
    key.includes('work-') ||
    key.includes('eff-') ||
    key.includes('lcm-leave-early') ||
    (params.topicId === 'bank-arithmetic' && (prompt.includes('days') || prompt.includes('efficient') || prompt.includes('finishes')))
  ) {
    return {
      plain:
        'Replace messy 1/x work fractions by setting Total Work to a clean number (the LCM of days or combined rate × days). Each worker’s efficiency adds straight together.',
      hook: 'Total Work = LCM(days).  If someone leaves X days early, add X days of their work and divide by ALL!',
    };
  }
  if (cardId === 'ba-prob-complement' || key.includes('prob-') || sub === 'probability' && prompt.includes('coin')) {
    return {
      plain:
        'Whenever a question asks for "at least one", it is way faster to calculate the opposite case ("none at all") and subtract it from 1.',
      hook: 'P(at least 1) = 1 − P(none).',
    };
  }
  if (cardId === 'ba-ages-gap' || prompt.includes('age gap')) {
    return {
      plain:
        'Two people grow older by the same number of years every year, so the difference between their ages never changes — equalize ratio gaps instead of using x.',
      hook: 'Age gap (A − B) is invariant across past, present, and future.',
    };
  }
  if (cardId === 'ba-partnership' || prompt.includes('partnership')) {
    return {
      plain:
        'In partnerships, profit splits strictly in proportion to Capital × Time invested — always convert months and years to the same unit first.',
      hook: 'Profit Share Ratio = (Capital₁ × Time₁) : (Capital₂ × Time₂).',
    };
  }
  if (cardId === 'ba-relative-speed' || prompt.includes('relative speed')) {
    return {
      plain:
        'Two objects moving toward each other close the gap at S₁ + S₂; moving the same way closes it at |S₁ − S₂|. Crossing trains always travel total length L₁ + L₂.',
      hook: 'Opposite → add speeds (S₁ + S₂).  Same → subtract speeds |S₁ − S₂|.',
    };
  }

  // --- Data Sufficiency & Mains Reasoning ---
  if (cardId === 'ds-never-bleed' || key.includes('ds-profit-ratio')) {
    return {
      plain:
        'Percentage questions (like profit % or ratio change) only need a ratio — you do not need the actual rupee amount. Always evaluate Statement I completely alone before touching Statement II.',
      hook: 'Check I alone → forget it → check II alone. Ratios alone lock % answers!',
    };
  }
  if (cardId === 'ds-range-ineq' || key.includes('range-gt2')) {
    return {
      plain:
        'For a Yes/No Data Sufficiency question, a range IS sufficient as long as every number inside it produces the exact same answer (all YES or all NO).',
      hook: 'If a clue allows BOTH Yes and No values (like x = −3 and +3), it is NOT sufficient.',
    };
  }
  if (cardId === 'mr-coded-gender' || key.includes('coded-blood') || prompt.includes('father of') || prompt.includes('sister of')) {
    return {
      plain:
        'In Blood Relation questions, verify the gender of the SPECIFIC person being asked about before picking "Son" or "Daughter" — the last person in a chain often has unknown gender.',
      hook: 'Check generation gap AND gender first — unknown gender = Cannot be determined!',
    };
  }
  if (cardId === 'br-only-rule' || (prompt.includes('"only a are b"') && !prompt.includes('only a few'))) {
    return {
      plain:
        '"Only A are B" flips the order to "All B are A" and locks B completely inside A so B cannot touch any third group.',
      hook: '"Only A are B" = All B are A (B is exclusive to A).',
    };
  }
  if (cardId === 'br-rev-coding' || key.includes('rev-cat') || prompt.includes('opposite-pair') || (params.topicId === 'bank-reasoning' && sub === 'coding')) {
    return {
      plain:
        'In opposite-pair coding, replace every letter with its mirror partner from the back of the alphabet using Front + Reverse = 27 (A↔Z, B↔Y, C↔X…).',
      hook: 'Front rank + Mirror rank = 27 (e.g. C=3 ↔ X=24, A=1 ↔ Z=26, T=20 ↔ G=7).',
    };
  }
  if (cardId === 'br-dir-cancel' || prompt.includes('turn cancellation')) {
    return {
      plain:
        'Opposite 90° turns cancel out: pair each Left turn with one Right turn and only trace what remains.',
      hook: '1 Left + 1 Right = 0°.  2 Rights (or 2 Lefts) = 180° opposite!',
    };
  }
  if (key.includes('qty-work-vs-ratio')) {
    return {
      plain:
        'Compute Quantity I and Quantity II separately using quick shortcuts (LCM for Time & Work; a + b − ab/100 for successive discounts), then compare the two final numbers.',
      hook: 'Always evaluate Q1 and Q2 independently before choosing >, <, =, or CND.',
    };
  }

  return null;
}

function expandFriendlyTerms(text: string): string {
  // Expand shorthand exam acronyms gently on first mention so beginners never feel lost
  let out = text;
  if (/\bCP\b/.test(out) && !/cost price/i.test(out)) {
    out = out.replace(/\bCP\b/, 'CP (Cost Price)');
  }
  if (/\bSP\b/.test(out) && !/selling price/i.test(out)) {
    out = out.replace(/\bSP\b/, 'SP (Selling Price)');
  }
  if (/\bMP\b/.test(out) && !/marked price/i.test(out)) {
    out = out.replace(/\bMP\b/, 'MP (Marked Price)');
  }
  if (/\bSI\b/.test(out) && !/simple interest/i.test(out)) {
    out = out.replace(/\bSI\b/, 'SI (Simple Interest)');
  }
  if (/\bCI\b/.test(out) && !/compound interest/i.test(out)) {
    out = out.replace(/\bCI\b/, 'CI (Compound Interest)');
  }
  return out;
}

function splitIntoReadableSteps(raw: string): string[] {
  const cleaned = raw
    .replace(/Studified\s+[^:]+:\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];

  // Protect common abbreviations and Roman numeral statement labels from sentence splitting
  const protectedText = cleaned
    .replace(/\be\.g\.\s+/gi, 'e__DOT__g__DOT__ ')
    .replace(/\bi\.e\.\s+/gi, 'i__DOT__e__DOT__ ')
    .replace(/\bvs\.\s+/gi, 'vs__DOT__ ')
    .replace(/\betc\.\s+/gi, 'etc__DOT__ ')
    .replace(/\b(I{1,3})\.\s+/g, '$1__DOT__ ')
    .replace(/\b([A-Za-z])\.\s+(?=[a-z])/g, '$1__DOT__ ');

  const parts = protectedText
    .split(/(?:\.\s+|\s+\|\s+|\s+;\s+|\s+•\s+)/)
    .map((s) =>
      s
        .replace(/__DOT__/g, '.')
        .trim()
        .replace(/\.$/, '')
    )
    .filter((s) => s.length >= 2)
    .map((s, idx) => (idx === 0 ? expandFriendlyTerms(s) : s));

  return parts.slice(0, 10);
}

export function buildSimpleExplanation(params: SimpleExplanationInput): SimpleExplanation {
  const mode = params.mode ?? 'guide';
  const topicGuide = TOPIC_PLAIN_GUIDE[params.topicId] ?? {
    plain:
      'First figure out what base number the question is comparing against, shrink big numbers into small friendly ratios, and check units before picking an answer.',
    example: {
      setup: 'Pick the simplest base first',
      calc: 'Use 100 or clean fractions instead of x & y',
      result: 'Check sign & unit before tapping!',
    },
    hook: 'Pause 2 seconds to check signs, denominators, and wording.',
  };

  // Rich hand-crafted beginner-friendly explanation wins whenever available!
  if (mode !== 'guide' && params.richExplanation) {
    const rich = params.richExplanation;
    const headline =
      mode === 'skipped'
        ? 'Good skip — learn it calmly'
        : mode === 'wrong'
        ? 'Here is the easy way to solve it'
        : 'Simple recap';

    return {
      headline,
      plainEnglish: rich.simpleIdea,
      steps: rich.steps,
      answerLine: params.correctOption ? `Answer: ${params.correctOption}` : undefined,
      shortcut: rich.shortcut,
      commonMistake: rich.commonMistake,
      quickCheck: rich.quickCheck,
      sourceLabel: rich.sourceLabel ?? params.sourceLabel,
      memoryHook:
        mode === 'skipped'
          ? `Nice job avoiding a negative-mark guess! Remember: ${rich.memoryLine}`
          : rich.memoryLine,
    };
  }

  // Prefer question-specific guide → trap guide → topic guide
  const specificGuide = mode === 'guide' ? null : resolveQuestionGuide(params);
  const trapGuide = params.trapTag ? TRAP_PLAIN_HOOK[params.trapTag] : undefined;

  const plainEnglish = specificGuide?.plain ?? trapGuide?.plain ?? topicGuide.plain;
  const rawHook = specificGuide?.hook ?? trapGuide?.hook ?? topicGuide.hook;

  // Only show generic topic example in 'guide' mode (never on a specific graded question!)
  const showGenericExample = mode === 'guide' && !params.hideExample;
  const example = showGenericExample ? topicGuide.example : undefined;

  const steps = splitIntoReadableSteps(params.rawExplanation);

  const headline =
    mode === 'skipped'
      ? 'Good skip — learn it calmly'
      : mode === 'wrong'
      ? 'Here is the easy way to solve it'
      : mode === 'solved'
      ? 'Simple recap'
      : 'How this works (made simple)';

  const memoryHook =
    mode === 'skipped'
      ? `Nice job avoiding a negative-mark guess! Remember: ${rawHook}`
      : rawHook;

  const answerLine =
    mode !== 'guide' && params.correctOption
      ? `Answer: ${params.correctOption}`
      : undefined;

  return {
    headline,
    plainEnglish,
    example,
    steps:
      steps.length > 0
        ? steps
        : params.correctOption
        ? [`The correct answer is ${params.correctOption}.`]
        : [],
    answerLine,
    commonMistake:
      mode !== 'guide' && trapGuide && specificGuide
        ? trapGuide.plain
        : undefined,
    sourceLabel: params.sourceLabel,
    memoryHook,
  };
}
