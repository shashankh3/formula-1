import type { ConceptMasteryGuide } from './conceptMasteryTypes';

/**
 * Quant Part 1 mastery enrichment (Chapters 1–12):
 * Beginner-friendly mental hooks, Kaushik Mohanty (Career Definer) methods,
 * crystal-clear Slow-vs-Smart side-by-side examples (zero skipped logic!),
 * and 4-step mental blueprints.
 */
export const CONCEPT_MASTERY_QUANT_1: Record<string, ConceptMasteryGuide> = {
  'q-vbodmas-digitalsum': {
    intuitiveHook:
      'VBODMAS is simply the agreed order for solving a math line: solve top bars and brackets first, then multiply "of" pairs before any nearby division (÷), then work ÷/× and +/− from left to right.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Split at +/− & Cancel Early',
      coreTrick:
        'Split a long math line at the top-level "+" and "−" signs into small separate parts. Finish each small part in your head (turn "%" into simple fractions and cancel common factors first) so you only write 3 small numbers on rough paper.',
      whenToUse:
        'When the expression has 3+ additive parts with fractions, percentages, or big exact products.',
      quickSteps: [
        'Spot each top-level "+" and "−" sign to break the line into small separate parts.',
        'Finish each part on its own (cancel fractions before multiplying big numbers).',
        'Add or subtract the small finished numbers left-to-right, then check the last digit.',
      ],
    },
    comparison: {
      samplePrompt: 'Evaluate: 48 ÷ 6 of 2 + 25% of 160 − 18 + 12',
      normalSec: '~42s',
      normalWay: [
        'Solves blindly left-to-right: 48 ÷ 6 = 8, then 8 × 2 = 16 (wrong — skipped "of" priority!).',
        'Writes 25% as (25 ÷ 100) × 160 = 4,000 ÷ 100 = 40 the slow way.',
        'Accidentally adds 18 + 12 = 30 instead of keeping the minus sign on −18.',
      ],
      smartSec: '~9s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Split at top-level +/− signs: [48 ÷ 6 of 2] + [25% of 160] + [−18 + 12].',
        'Part 1 ("of" goes before ÷): First multiply 6 × 2 = 12, then divide 48 ÷ 12 = 4.',
        'Part 2 (turn 25% into a fraction): 25% is 1/4, so 160 ÷ 4 = 40.',
        'Part 3 (keep the minus sign with 18): −18 + 12 = −6.',
        'Put all three together: 4 + 40 − 6 = 38.',
      ],
      answer: '38',
      whyFaster:
        'Splitting at top-level +/− signs protects the order of operations and turns one scary line into 3 tiny sums.',
    },
    mentalBlueprint: [
      { label: 'Scan Bars & Brackets', hint: 'Top bar first, then (), {}, [] inside-out' },
      { label: 'Do "Of" First', hint: 'Multiply "a of b" before any nearby ÷' },
      { label: 'Solve Each Part', hint: 'Run ÷/× chains strictly left → right' },
      { label: 'Final Quick Check', hint: 'Last digit + Digital Sum (exact MCQs only)' },
    ],
  },
  'q-approximation': {
    intuitiveHook:
      'In Approximation, look at how far apart the options are before rounding. When multiplying, round one number slightly UP and the other slightly DOWN so the errors cancel out. When dividing, round both the same way.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Smart Range Bracketing & % Split',
      coreTrick:
        'Never blindly round 16.65% to 17% or 33.3% to 33%! Lock a friendly fraction first (1/6, 1/3, 3/8), then adjust the second number slightly to a clean multiple of the denominator (359.7 → 360) so division happens with zero decimals.',
      whenToUse:
        'When decimal percentages or ugly fractions appear inside SBI/RBI Approximation lines.',
      quickSteps: [
        'Glance at the smallest gap between two options (wide ≥ 20 vs tight ≤ 3).',
        'Snap decimal % to its nearest fraction (12.48% ≈ 1/8, 14.27% ≈ 1/7).',
        'Round the base to a clean multiple of the bottom number and divide mentally.',
      ],
    },
    comparison: {
      samplePrompt: 'Approximate: 37.54% of 479.8 + 16.65% of 359.7',
      normalSec: '~55s',
      normalWay: [
        'Rounds 37.54% to 38% and multiplies 38 × 480 ÷ 100 = 182.4.',
        'Rounds 16.65% to 17% and multiplies 17 × 360 ÷ 100 = 61.2.',
        'Adds 182.4 + 61.2 = 243.6 — close enough to risk picking decoy option 245 instead of 240!',
      ],
      smartSec: '~8s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Spot friendly fractions: 12.5% = 1/8, so 37.54% (3 × 12.5%) is almost 3/8. And 16.65% is almost 1/6.',
        'Round both bases gently: 479.8 ≈ 480 (divides cleanly by 8!) and 359.7 ≈ 360 (divides cleanly by 6!).',
        'First part: 3/8 × 480 → divide 480 ÷ 8 = 60, then 60 × 3 = 180.',
        'Second part: 1/6 × 360 → divide 360 ÷ 6 = 60.',
        'Add them up: 180 + 60 = 240 (the exact answer is 240.01!).',
      ],
      answer: '240',
      whyFaster:
        'Snapping to 3/8 and 1/6 removes both messy multiplications AND lands within 0.01 of the exact value.',
    },
    mentalBlueprint: [
      { label: 'Check Option Gap', hint: 'Wide gap = bold round · Tight = track ↑↓' },
      { label: 'Snap Famous %', hint: '12.5→1/8 · 14.3→1/7 · 16.7→1/6 · 37.5→3/8' },
      { label: 'Balance Nudges', hint: '× opposite ways · ÷ same way' },
      { label: 'No Digital Sum', hint: 'Double-check mentally by multiplying back' },
    ],
  },
  'q-pct-fractions': {
    intuitiveHook:
      'A percentage is just a fraction out of 100 — for example, 16.67% is 1/6. And whenever a percentage looks awkward, you can swap the numbers: A% of B always equals B% of A (so 16% of 75 = 75% of 16 = 12).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Ratio Scaling From Fraction Families',
      coreTrick:
        'Turn every "% more / % less" immediately into a small whole-number pair: "28.57% more" = +2/7 means Old : New = 7 : 9. Working in small whole-number ratios lets you skip decimals, 100s, and multi-step equations across Arithmetic.',
      whenToUse:
        'In word problems linking two salaries, prices, marks, or successive percentage changes.',
      quickSteps: [
        'Turn the % into a reduced fraction a/b (bottom number b is always the OLD base).',
        'Write Old : New as b : (b + a) for increase, or b : (b − a) for decrease.',
        'Scale directly: (Given value ÷ its ratio part) × needed ratio part.',
      ],
    },
    comparison: {
      samplePrompt: 'A’s income is 14.29% more than B’s. If A earns ₹3,200, find B’s income.',
      normalSec: '~48s',
      normalWay: [
        'Sets B = x and writes x + (14.29 ÷ 100)x = 3,200.',
        'Combines into 114.29x = 320,000.',
        'Struggles dividing 320,000 ÷ 114.29 with decimals on rough paper.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Turn % into a fraction: 14.29% ≈ 1/7 (because 100 ÷ 7 = 14.2857%).',
        'Turn into easy parts: "More than B" makes B the base (7 parts). A is 1 part more, so A = 7 + 1 = 8 parts.',
        'Find 1 part: A earns ₹3,200 (8 parts), so 1 part = ₹3,200 ÷ 8 = ₹400.',
        'Find B (7 parts): 7 × ₹400 = ₹2,800.',
      ],
      answer: '₹2,800',
      whyFaster:
        'Swapping 14.29% for 1/7 turns ugly decimal division into simple 32 ÷ 8 × 7.',
    },
    mentalBlueprint: [
      { label: 'Spot the Base', hint: 'Word right after "of" or "than" = bottom' },
      { label: 'Fraction or Split', hint: 'Famous → 1/n · Odd → 50/10/5/1% chunks' },
      { label: 'Try the Swap', hint: 'Check if B% of A is easier than A% of B' },
      { label: 'Watch pp vs %', hint: '20%→25% = +5 pp, +25% relative growth' },
    ],
  },
  'q-squares-cubes-roots': {
    intuitiveHook:
      'Learn squares (1²–30²) and cubes (1³–15³) by heart so you recognize 289 (17²) or 1,331 (11³) immediately. For cube roots of exact perfect cubes, look at the last digit: 2↔8 and 3↔7 swap, and every other digit stays the same (0, 1, 4, 5, 6, 9).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Base-50/100 Squares & Quick Power Recognition',
      coreTrick:
        'Find squares from 26² to 125² fast using 50 or 100 as your starting point — and never mix up x² = 16 (±4) with √16 (+4 only). To find a large exact square root, first pin the tens digit using 50² = 2,500, 60² = 3,600, etc., then pick the ending digit using the midpoint (like 55² = 3,025).',
      whenToUse:
        'Any square between 26²–125², exact square/cube roots, and CI factors like 1.07².',
      quickSteps: [
        'Base-50 (26²–75²): find gap d from 50. Left = 25 − d (below 50) or 25 + d (above 50). Right = d² as 2 digits (write 09 for 9; carry hundreds left if 100+).',
        'Base-100 (76²–125²): find gap d from 100. Left = n − d (below 100) or n + d (above 100). Right = d² as 2 digits (pad 0 if under 10; carry left if 100+).',
        'Exact cube roots (up to 6 digits): swap 2↔8 or 3↔7 (keep 0,1,4,5,6,9) for the last digit. Drop the last 3 digits; take the biggest cube ≤ what remains for the first digit.',
      ],
    },
    comparison: {
      samplePrompt: 'Compute 47² + ∛12,167 mentally.',
      normalSec: '~50s',
      normalWay: [
        'Multiplies 47 × 47 digit-by-digit with carries = 2,209.',
        'Guesses 21³, 22³, 23³ by multiplying each one three times.',
        'Adds 2,209 + 23 = 2,232.',
      ],
      smartSec: '~7s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Find 47² (gap from 50 is 3): Because 47 is below 50, left part = 25 − 3 = 22. (Why? (50 − d)² = 100(25 − d) + d²!)',
        'Right 2 digits of 47²: 3² = 9, written as 2 digits → 09. Join left + right → 2,209.',
        'Cube root last digit: 12,167 ends in 7. Since 3³ = 27 ends in 7, the answer must end in 3.',
        'Cube root first digit: Drop the last 3 digits (167) to leave 12. Biggest cube ≤ 12 is 2³ = 8 (3³ = 27 is too big) → 2. So ∛12,167 = 23.',
        'Add them up: 2,209 + 23 = 2,232.',
      ],
      answer: '2,232',
      whyFaster:
        'Base-50 breaks 47² into two tiny parts (22 and 09), and the cube-root ending rule hands you 23 without guessing.',
    },
    mentalBlueprint: [
      { label: 'Pick 50 or 100', hint: 'Near 50 → use 25±d · Near 100 → use n±d' },
      { label: 'Keep 2 Right Digits', hint: '47²: 25−3 = 22 and 3² = 09 → 2,209' },
      { label: 'Cube Last-Digit Rule', hint: 'Swap 2↔8 & 3↔7 · Keep 0,1,4,5,6,9' },
      { label: 'Check √ Sign Rule', hint: 'x² = 16 → ±4 · √16 → +4 only' },
    ],
  },
  'q-number-system': {
    intuitiveHook:
      'Every whole number is built from prime factors (like 72 = 8 × 9). Divisibility rules let you test whether a big number divides cleanly without doing long division.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Prime Factorization & Min-Max Squeeze',
      coreTrick:
        'First split big divisors into coprime chunks (like 72 = 8 × 9). For ÷8, check ÷4 on the last 2 digits first — then remember: since 100 ÷ 8 leaves remainder 4, an EVEN hundreds digit checks last 2 digits alone, while an ODD hundreds digit adds 4 first! For min-max puzzles, push every other variable as low as the wording allows.',
      whenToUse:
        'Divisibility checks (3, 4, 8, 9, 11), remainder cycles, and Mains integer-constraint puzzles.',
      quickSteps: [
        'Split big divisors into coprime pairs (no shared factor except 1): 72 = 8 × 9, 88 = 8 × 11, 36 = 4 × 9.',
        'Fast ÷8 check: last 2 digits must divide by 4 first. Then EVEN hundreds digit → last 2 digits ÷ 8; ODD hundreds digit → (last 2 digits + 4) ÷ 8.',
        'For ÷9, add all digits and match a multiple of 9 (9, 18, 27, 36). For max/min sums, enforce "distinct" before assigning floors.',
      ],
    },
    comparison: {
      samplePrompt: 'If 5-digit number 47A8B is divisible by 72 and B is even, find the largest value of A + B.',
      normalSec: '~70s',
      normalWay: [
        'Guesses numbers like 47,080, 47,082, 47,084… and does long division by 72 one by one.',
        'Takes too long and easily misses one of the valid (A, B) pairs.',
      ],
      smartSec: '~18s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Split 72 into 8 × 9: Because 8 and 9 share NO common factor except 1 (coprime), 47A8B must divide by BOTH 8 and 9. Test ÷8 first using the last 3 digits "A8B".',
        'Quick rule for ÷8 (remember this!): First, every multiple of 8 must also divide by 4 (check last 2 digits "8B"). Second, 100 ÷ 8 leaves remainder 4 — so if A (hundreds digit) is EVEN, "8B" alone must divide by 8; if A is ODD, "8B + 4" must divide by 8.',
        'Test B = 8 (ends in 88): 88 ÷ 8 = 11 (exact, remainder 0 ✓), so A must be EVEN (0, 2, 4, 6, 8). Now check ÷9: digit sum is 4 + 7 + A + 8 + 8 = 27 + A. For 27 + A to divide by 9, A can be 0 or 9. Since 9 is odd, only A = 0 works! → Pair: (A = 0, B = 8), number 47,088, A + B = 8.',
        'Rule out B = 6 and B = 2: Look at their last 2 digits — 86 ÷ 4 = 21.5 (✗) and 82 ÷ 4 = 20.5 (✗). Since they do NOT divide by 4, they can NEVER divide by 8, no matter what A is!',
        'Test B = 4 (ends in 84): 84 ÷ 4 = 21 (passes ÷4 ✓). Now check ÷8: 84 = 8 × 10 + 4 (leaves remainder 4). To reach a clean multiple of 8, we need another +4 from the hundreds digit — so A must be ODD (1, 3, 5, 7, 9). Now check ÷9: digit sum is 4 + 7 + A + 8 + 4 = 23 + A. The next multiple of 9 after 23 is 27, giving A = 27 − 23 = 4 (next would be 13, not a single digit). But A = 4 is EVEN, not odd — so 47,484 fails ÷8 (484 ÷ 8 = 60.5 ✗)!',
        'Test B = 0 (ends in 80): 80 ÷ 8 = 10 (exact, remainder 0 ✓), so A must be EVEN (0, 2, 4, 6, 8). Now check ÷9: digit sum is 4 + 7 + A + 8 + 0 = 19 + A. The next multiple of 9 after 19 is 27, giving A = 27 − 19 = 8. Since 8 IS even, (A = 8, B = 0) works! → Number 47,880 (check: 47,880 ÷ 72 = 665 ✓), A + B = 8.',
      ],
      answer: '8  (valid numbers: 47,088 and 47,880)',
      whyFaster:
        'Testing ÷4 on "8B" kills B = 2 and B = 6 immediately, and the even/odd rule for A tells you which digits pass ÷8 without testing 47,084, 47,184, 47,284 one by one!',
    },
    mentalBlueprint: [
      { label: 'Split Coprime', hint: '72 → 8×9 · 88 → 8×11 · 36 → 4×9' },
      { label: 'Kill via ÷4 First', hint: 'Last 2 digits must divide by 4 before ÷8' },
      { label: 'Even / Odd A Rule', hint: 'Rem 0 → A even · Rem 4 → A odd' },
      { label: 'Finish With ÷9', hint: 'Add ALL 5 digits & match 18, 27, or 36' },
    ],
  },
  'q-hcf-lcm-primes': {
    intuitiveHook:
      'HCF is the biggest number that divides both numbers evenly (always ≤ the smaller number). LCM is the smallest number both divide into evenly (always ≥ the bigger number).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Ratio-Gap HCF & "Bigger-Multiple" LCM',
      coreTrick:
        'Skip prime-factor ladders for small numbers! For HCF, subtract the two numbers — HCF MUST divide their gap. For LCM, start at the BIGGEST number and test ×2, ×3, ×4 until every smaller number divides it cleanly.',
      whenToUse:
        'Finding LCM for Time & Work, bells/lights problems, and HCF/LCM ratio word questions.',
      quickSteps: [
        'HCF shortcut: check if |A − B| (or a small factor of it) divides both A and B.',
        'LCM shortcut: start at the biggest number and try ×2, ×3, ×4 until the others divide cleanly.',
        'Ratio + HCF: if numbers are in ratio a : b (coprime) with HCF = h, they are h×a and h×b, so LCM = h × a × b.',
      ],
    },
    comparison: {
      samplePrompt: 'Two numbers are in ratio 3 : 5 with HCF = 14. Find their LCM.',
      normalSec: '~45s',
      normalWay: [
        'Finds both numbers first: 3 × 14 = 42 and 5 × 14 = 70.',
        'Multiplies them: 42 × 70 = 2,940, then sets 14 × LCM = 2,940.',
        'Divides 2,940 ÷ 14 = 210.',
      ],
      smartSec: '~5s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Picture the two numbers: they are (14 × 3) and (14 × 5). Notice 3 and 5 share NO common factor except 1.',
        'Build the LCM without doubling 14: keep the shared 14 ONCE, plus the unique parts 3 and 5 → LCM = 14 × 3 × 5.',
        'Multiply easily: 3 × 5 = 15, and 14 × 15 = 210 (check: 210 ÷ 42 = 5 ✓ and 210 ÷ 70 = 3 ✓).',
      ],
      answer: '210',
      whyFaster:
        'You never need to multiply 42 × 70 = 2,940 just to divide by 14 right after — keep the factors small!',
    },
    mentalBlueprint: [
      { label: 'Know Direction', hint: 'HCF ≤ smallest · LCM ≥ largest' },
      { label: 'Use Gap / Multiples', hint: 'HCF divides gap · Grow largest for LCM' },
      { label: 'Ratio Bridge', hint: 'LCM = HCF × a × b (coprime a, b)' },
      { label: 'Fraction Rule', hint: 'Asked word (HCF or LCM) stays on top' },
    ],
  },
  'q-number-series': {
    intuitiveHook:
      'Check how fast the series grows first: slow growth means adding or subtracting gaps; a big jump at the end means multiplication; and if term 2 drops to about half of term 1, try ×0.5, ×1, ×1.5, ×2.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Double-Gap Ladder & End-Ratio Estimate',
      coreTrick:
        'Check the ratio of the LAST two numbers first (roughly 1×, 2×, 3×, 4×?). That single glance tells you whether to take gaps or test multipliers. For Wrong Series, write all gaps in one neat row — a wrong middle term breaks TWO adjacent gaps (only 1 gap if it is the first or last term).',
      whenToUse:
        'Missing and Wrong Number Series in Prelims & RBI Grade A.',
      quickSteps: [
        'Check the last jump: ~1× → add/subtract gaps; ≥ 2× → multiply; dip at step 2 → try ×0.5.',
        'If the first row of gaps looks random, immediately write the 2nd row (gaps of the gaps).',
        'Check classic traps: n² ± 1, n³ ± n, primes (9 is NOT prime!), and alternating pairs.',
      ],
    },
    comparison: {
      samplePrompt: 'Spot the wrong term: 4, 5, 12, 40, 160, 805',
      normalSec: '~55s',
      normalWay: [
        'Subtracts gaps from left: +1, +7, +28, +120, +645 — looks totally random.',
        'Tries taking a second row of gaps (+6, +21, +92…) and wastes over a minute.',
      ],
      smartSec: '~12s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Scan the BIG end first: 160 → 805. Since 160 × 5 = 800 (just 5 short of 805!), try the rule "×n + n".',
        'Check from the left: 4 × 1 + 1 = 5 ✓, then 5 × 2 + 2 = 12 ✓.',
        'Spot the mismatch: Next should be 12 × 3 + 3 = 39 — NOT 40!',
        'Verify BOTH sides of 39: 39 × 4 + 4 = 156 + 4 = 160 ✓, and 160 × 5 + 5 = 805 ✓. Both neighbors of 40 broke, proving 40 is the wrong term!',
      ],
      answer: '40  (should be 39)',
      whyFaster:
        'Reading the biggest jump at the right end reveals multiplication immediately instead of wasting time on differences.',
    },
    mentalBlueprint: [
      { label: 'Judge Slope First', hint: 'Gentle = +/− · Steep = × · Dip = ×0.5' },
      { label: 'Scan Right → Left', hint: 'Biggest numbers expose the multiplier' },
      { label: 'Check 2 Broken Links', hint: 'Middle wrong term breaks both (1 if end)' },
      { label: '40-Second Skip Cap', hint: 'Never let 1 series eat 2 Prelims mins' },
    ],
  },
  'q-quadratic': {
    intuitiveHook:
      'Check the equation signs right-to-left before factoring — they tell you the signs of both roots right away. And if both equations end with a minus sign (c < 0, with a > 0), mark CND immediately.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Prime Factor Regrouping',
      coreTrick:
        'When a × c is large (like 120, 216, or 360), do not guess factor pairs. Split (a × c) into small prime factors (2, 3, 5, 7) and group them into two numbers whose SUM (if c > 0) or DIFFERENCE (if c < 0) equals |b|.',
      whenToUse:
        'Whenever c ≥ 60 or a × c ≥ 100 stalls normal multiplication-table intuition.',
      quickSteps: [
        'Check signs first (with a > 0): if both equations end in a minus (c < 0), mark CND right away.',
        'Break (a × c) into small prime factors and group into 2 numbers matching |b|.',
        'To avoid fractions/decimals, multiply raw x factors by a₂ and raw y factors by a₁.',
      ],
    },
    comparison: {
      samplePrompt: 'Compare: I. 2x² − 7x + 6 = 0   and   II. 3y² − 11y + 6 = 0',
      normalSec: '~55s',
      normalWay: [
        'Factors Equation I into (2x − 3)(x − 2) = 0 → x = 1.5 and 2.',
        'Factors Equation II into (3y − 2)(y − 3) = 0 → y = 0.67 and 3.',
        'Converts fractions to decimals and carefully compares all 4 pairs.',
      ],
      smartSec: '~12s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Read the signs first: Both have (−, +), which always gives two positive roots (+, +).',
        'Find raw split numbers (before dividing by a): For I, a × c = 2 × 6 = 12 → split 12 to sum to 7: (3, 4). For II, a × c = 3 × 6 = 18 → split 18 to sum to 11: (2, 9).',
        'Clear fractions in one move: True roots are (3/2, 4/2) and (2/3, 9/3). Multiply ALL roots by 2 × 3 = 6 so the bottom numbers cancel completely!',
        'Compare clean whole numbers: x becomes 3 × (3, 4) = (9, 12). y becomes 2 × (2, 9) = (4, 18).',
        'Check the overlap: 9 is BIGGER than 4 (x > y), yet 9 is SMALLER than 18 (x < y). Both > and < happen, so it is CND!',
      ],
      answer: 'CND (no relation)',
      whyFaster:
        'Multiplying both sides by (a₁ × a₂) removes every fraction and decimal while keeping the order exact.',
    },
    mentalBlueprint: [
      { label: 'Read Signs First', hint: 'Both c < 0 (a > 0) → instant CND' },
      { label: 'Factor With Primes', hint: 'c > 0: sum = |b| · c < 0: diff = |b|' },
      { label: 'Cross-Scale a₁, a₂', hint: 'Multiply x by a₂ and y by a₁' },
      { label: 'Check All 4 Pairs', hint: 'One tie turns > into ≥ (never miss =)' },
    ],
  },
  'q-data-sufficiency': {
    intuitiveHook:
      'In Data Sufficiency, you only need to decide IF there is enough information for ONE exact answer — you do not need to finish calculating the final number.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Zero-Leakage Equation Counting',
      coreTrick:
        'Before solving ugly arithmetic, count unknowns vs independent equations (remembering real-world locks like positive length or integer people). A ratio alone NEVER fixes rupees — it always needs one real-unit anchor.',
      whenToUse:
        'Every 2-statement or 3-statement Data Sufficiency set in SBI PO Mains & RBI Grade A.',
      quickSteps: [
        'Underline the exact ask first: exact value, ratio, or Yes/No? (A definite "No" IS sufficient!)',
        'Test Statement I alone; stop the second you know 1 unique answer exists (or 2 valid answers break it).',
        'Forget Statement I completely, test Statement II alone, then combine ONLY if neither worked alone.',
      ],
    },
    comparison: {
      samplePrompt: 'What is the area of a circle?  I. Radius = 7 cm.  II. Circumference = 44 cm.',
      normalSec: '~45s',
      normalWay: [
        'Calculates πr² = (22/7) × 49 = 154 cm² from Statement I.',
        'Solves 2πr = 44 → r = 7, then calculates 154 cm² a second time from Statement II.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Check Statement I alone: Area = πr² depends ONLY on radius r. Since r = 7 cm is one exact positive number, area is locked. Stop — no need to multiply!',
        'Forget I, check Statement II alone: Circumference = 2πr = 44 gives one exact positive radius (r = 44 ÷ 2π), which locks the area too. Stop!',
        'Decision: Both I alone and II alone give one definite answer.',
      ],
      answer: 'Either I or II alone is sufficient',
      whyFaster:
        'Confirming that a unique answer exists without finishing π arithmetic saves 35+ seconds per question.',
    },
    mentalBlueprint: [
      { label: 'Spot Exact Ask', hint: 'Value, ratio, or Yes/No? (Definite No = OK)' },
      { label: 'Test I Sealed', hint: 'Stop once 1 unique positive answer exists' },
      { label: 'Memory Wipe → II', hint: 'Never leak clues from I into II' },
      { label: 'Reject ± Twins', hint: 'x² = 16 fails unless x > 0 is forced' },
    ],
  },
  'q-quantity-compare': {
    intuitiveHook:
      'Never test only positive whole numbers like x = 2 in Q1 vs Q2! Always test negative numbers and fractions between 0 and 1 (like −2, −0.5, 0.5, and 2) to check if the larger side switches.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: '4-Number Test (−2, −0.5, 0.5, 2)',
      coreTrick:
        'Test these 4 values: −2, −0.5, +0.5, +2 (plus 0 if allowed). If Quantity I is bigger for one value and smaller for another, stop right away and mark CND.',
      whenToUse:
        'Algebraic, ratio, or unrestricted-variable Q1 vs Q2 problems in SBI/IBPS Mains.',
      quickSteps: [
        'Check restrictions first: positive? integer? non-zero? different values?',
        'Cancel identical positive constants from both sides before computing.',
        'Run the 4-number test (−2, −0.5, +0.5, +2) whenever signs are open.',
      ],
    },
    comparison: {
      samplePrompt: 'Compare Q1: x² vs Q2: x  (given x is a real number, with no restriction on sign).',
      normalSec: '~30s',
      normalWay: [
        'Only tries x = 2 (4 > 2) and x = 3 (9 > 3), then wrongly picks Q1 > Q2!',
      ],
      smartSec: '~5s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Test a whole number (x = 2): Q1 = 2² = 4, Q2 = 2 → here Q1 > Q2.',
        'Test a fraction between 0 and 1 (x = 0.5): Q1 = 0.5² = 0.25, Q2 = 0.5 → it flipped! Now Q1 < Q2.',
        'Conclusion: Because Q1 wins for x = 2 and loses for x = 0.5, no single relation always holds → CND!',
      ],
      answer: 'CND (no relation)',
      whyFaster:
        'Always checking the (0, 1) fraction zone catches the #1 Mains comparison trap in seconds.',
    },
    mentalBlueprint: [
      { label: 'Read Constraints', hint: 'Positive? Integer? Distinct? Units match?' },
      { label: 'Simplify Together', hint: 'Subtract/cancel common +terms cleanly' },
      { label: 'Stress Test 4 Zones', hint: '−2, −0.5, +0.5, +2 (and 0 if open)' },
      { label: 'Watch Even Negs', hint: '(−10)(−10) = +100 flips huge!' },
    ],
  },
  'q-ratio-crossmult': {
    intuitiveHook:
      'A ratio shows the proportion (like 3 cups milk for every 2 cups water), not the actual total. Scaling ratios directly and using Cross-Multiplication lets you solve word problems without x and y.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'One-Line Scaling & Gap Equalizer',
      coreTrick:
        'Skip writing "let 1 unit = k" on a separate line. Just compute (Given Value ÷ Its Ratio Part) × Needed Ratio Part in one step. When both sides change by the same amount (like ages or equal savings), make the gap between the two ratio numbers match.',
      whenToUse:
        'All direct ratio word problems, 3-variable chains, and Caselet DI bridge links.',
      quickSteps: [
        'Merge A:B & B:C by making B equal to LCM of both B values.',
        'Equal change on both sides → equalize |A − B| and |C − D| gaps.',
        'Unequal changes S₁, S₂ → Cross-Multiply (shortcut for (Au − S₁)/(Bu − S₂) = C/D), then plug 1u back into the TOP row!',
      ],
    },
    comparison: {
      samplePrompt: 'Income A : B = 5 : 3, Expense = 9 : 5. A saves ₹2,600, B saves ₹1,800. Find A’s income.',
      normalSec: '~75s',
      normalWay: [
        'Writes (5x − 2,600) ÷ (3x − 1,800) = 9 ÷ 5.',
        'Expands both sides: 25x − 13,000 = 27x − 16,200.',
        'Rearranges: 2x = 3,200 → x = 1,600 → A = 5 × 1,600 = ₹8,000.',
      ],
      smartSec: '~12s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Stack the 3 rows: Top (Income) 5 : 3, Middle (Expense) 9 : 5, Bottom (Savings) 2,600 : 1,800. Both are subtracted (same sign).',
        'Why this works: Cross-multiplying (5u − 2,600) ÷ (3u − 1,800) = 9 ÷ 5 collects the "u" terms on one side and the rupees on the other!',
        'Ratio cross-difference: |5 × 5 − 3 × 9| = |25 − 27| = 2 units.',
        'Money cross-difference (same sign → subtract): |9 × 1,800 − 5 × 2,600| = |16,200 − 13,000| = ₹3,200.',
        'Scale back to the TOP row: 2 units = ₹3,200 → 1 unit = ₹1,600 → A’s income (5 units) = 5 × ₹1,600 = ₹8,000.',
      ],
      answer: '₹8,000',
      whyFaster:
        'It is the exact same algebra as (5x − 2,600)/(3x − 1,800) = 9/5 — just stacked cleanly so you jump straight to "2 units = ₹3,200"!',
    },
    mentalBlueprint: [
      { label: 'Match Bridge Term', hint: 'Link A:B & B:C using LCM of B' },
      { label: 'Check Total Match', hint: 'Do ratio parts already divide the total?' },
      { label: 'Gap vs Cross-Mult', hint: 'Same change → Gap · Different → Cross' },
      { label: 'Plug Into TOP Row', hint: '1 unit always scales the INITIAL ratio' },
    ],
  },
  'q-averages-deviation': {
    intuitiveHook:
      'Average means sharing everything equally. Instead of adding big numbers like 498, 506, and 510, pick an easy middle number (500) and average only the small differences (−2, +6, +10).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Junior Satisfaction Method (JSM)',
      coreTrick:
        'When merging groups of different sizes (like boys & girls), give EVERY single person the smallest group average (the "junior" floor). Then gather only the extra held by the higher groups and divide that extra evenly across the SUM of all group ratios!',
      whenToUse:
        'Weighted averages, combined class pass %, mixed profit %, and multi-group DI comparisons.',
      quickSteps: [
        'Simplify group counts to the smallest ratio (e.g. 20 : 10 → 2 : 1).',
        'Set baseline = smallest group average (everyone starts with the junior share).',
        'Add (total extra × group ratio) ÷ (sum of ALL ratio parts) onto that baseline.',
      ],
    },
    comparison: {
      samplePrompt: '20 boys average 60% and 10 girls average 90%. Find the overall class average.',
      normalSec: '~42s',
      normalWay: [
        'Total boy marks: 20 × 60 = 1,200.',
        'Total girl marks: 10 × 90 = 900.',
        'Class average: (1,200 + 900) ÷ 30 = 2,100 ÷ 30 = 70%.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Simplify the group sizes: 20 boys : 10 girls = 2 : 1 (think of a mini-class of just 2 boys + 1 girl = 3 students!).',
        'Give everyone the lower average (60%): All 3 students now have 60% locked in.',
        'Gather the leftover extra: The 1 girl has 90% − 60% = +30% extra above the baseline.',
        'Share that extra equally among all 3: 30% ÷ 3 = +10% each → Overall average = 60% + 10% = 70%.',
      ],
      answer: '70%',
      whyFaster:
        'No negative signs and no 4-digit sums — just give everyone the lower score and share the extra!',
    },
    mentalBlueprint: [
      { label: 'Pick Best Method', hint: 'Groups → JSM · Plain list → Shift Base' },
      { label: 'Cancel +/− Pairs', hint: 'Pair +4 with −4 before dividing' },
      { label: 'Weight Every Group', hint: 'Never ignore headcount ratios!' },
      { label: 'Join vs Replace', hint: 'Joins = (N+1)×Δ · Replaces = N×Δ' },
    ],
  },
};
