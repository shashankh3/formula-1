import { ConceptLesson } from './conceptsTypes';

/**
 * Quantitative Aptitude — Complete Deep Master Lessons, Part 1 (Chapters 1–10:
 * Speed Math & Number Foundations + Algebra, Series & Comparisons).
 * Every lesson is written in thorough, beginner-friendly plain English with
 * Unicode math only, multiple step-by-step worked examples, and exact exam traps.
 */
export const QUANT_CONCEPTS_PART_1: ConceptLesson[] = [
  {
    id: 'q-vbodmas-digitalsum',
    subject: 'quant',
    unit: 'Speed Math',
    order: 1,
    title: 'Simplification, VBODMAS & Digital Sum',
    tagline: 'Master strict operation order and 3-second exact answer checking',
    examTags: ['RBI', 'SBI Pre', 'SSC'],
    practiceTopicId: 'rbi-approx',
    whyItMatters:
      'Simplification questions are pure free marks in Prelims and RBI Grade A — yet one single slip between "of" and "÷" flips a guaranteed +1 into a painful −¼ or −⅓ penalty. Mastering VBODMAS and Digital Sum lets you clear 5 questions in under 90 seconds.',
    simpleIdea:
      'Think of a math expression like a kitchen recipe with a strict priority line. If you cook step 4 before step 1, the entire dish collapses even if every tiny ingredient is right. VBODMAS is simply the universal order everyone on earth agrees to follow.\n\nThe biggest surprise for beginners is the word "of". Many schoolbooks casually tell you "of means multiply", which makes students treat it the same as ×. In actual exams, "of" behaves like a glued mini-bracket — it binds its left and right numbers TOGETHER tightly BEFORE normal division (÷) is even allowed to run.\n\nDigital Sum (also called "Casting Out 9s") is your built-in lie detector. Whenever you add the digits of a number repeatedly until a single digit remains (for example 473 → 4+7+3=14 → 1+4=5), any exact equation keeps the exact same Digital Sum on both sides!',
    rules: [
      {
        heading: '1. Complete VBODMAS Hierarchy',
        detail:
          'VBODMAS sets the exact priority line so two people solving the same expression always reach one answer. V = Vinculum (a top horizontal bar covering numbers, acting as an invisible bracket — evaluate what sits under the bar FIRST, even before the minus sign in front of it). B = Brackets strictly inside-out: round ( ) → curly { } → square [ ]. O = Of and Orders (powers like ², ³ and roots like √, ∛).\n\nOnly after V, B, and O are cleared do you execute D = Division (÷), M = Multiplication (×), A = Addition (+), and S = Subtraction (−). Exam trap in SSC CGL & SBI Pre: ignoring a top bar covering (9 − 3) in "14 − 9 − 3" wrongly yields 2 instead of 8.',
      },
      {
        heading: '2. "Of" Always Beats Division',
        detail:
          'Students hear "of means multiply" and treat it equal to ×, which costs easy marks. In Simplification, "of" behaves like an invisible bracket glued around its two neighbouring terms — it runs at rank O, strictly BEFORE normal Division (D) or Multiplication (M).\n\nProcedure: rewrite "a of b" as "(a × b)" before doing any ÷ next to it. For example, 36 ÷ 6 of 2 becomes 36 ÷ 12 = 3, whereas 36 ÷ 6 × 2 has no "of" so ÷ and × go left-to-right: (36 ÷ 6) × 2 = 12. Always watch for "÷ ... of ..." and "% of ..." chains in RBI Grade A and SBI PO Pre.',
      },
      {
        heading: '3. Equal-Rank Left-to-Right Rule',
        detail:
          'The letters D/M and A/S are NOT "do all M after all D" or "do all + before all −" — they are tied pairs sharing equal rank. Whenever you face a chain of ÷ and × (with no "of"), or a chain of + and −, march strictly left-to-right.\n\nWhy? Every − sign belongs only to the single number directly after it, not to terms further right. Example: 100 − 40 + 15 = (100 − 40) + 15 = 75 (NOT 100 − 55 = 45!). Same for 120 ÷ 6 × 4 = 20 × 4 = 80 (NOT 120 ÷ 24 = 5). Use this check on every final line before ticking an option.',
      },
      {
        heading: '4. Mixed Fraction Simplification Trick',
        detail:
          'A mixed fraction like 12¾ literally means 12 + ¾, NOT 12 × ¾. Converting big mixed numbers into improper fractions creates huge numerators and wastes 20–30 seconds multiplying and dividing needlessly.\n\nProcedure: group all whole numbers in one bracket and all fractional parts in a second bracket, then add the two results. Example: 12¾ + 7½ − 5¼ = (12 + 7 − 5) + (¾ + ½ − ¼) = 14 + 1 = 15. Edge case: if the fraction result turns negative (say 14 − ¼), borrow 1 from the whole part: 13 + (1 − ¼) = 13¾.',
      },
      {
        heading: '5. How Digital Sum Works',
        detail:
          'Digital Sum (casting out 9s) finds a number’s remainder when divided by 9. Because 10 ≡ 1 (mod 9), every digit contributes just itself, so any exact addition, subtraction, or multiplication preserves Digital Sum on both sides of the "=" sign.\n\nProcedure: drop every 9 and every group of digits summing to 9 (1+8, 2+7, 3+6, 4+5), then add whatever remains until a single digit (1–9) appears. Example: 5,427,183 → drop (5+4), (2+7), (1+8) → DS = 3. If every digit cancels out, DS = 0, which is identical to DS = 9. Remember: matching DS eliminates wrong options, though two options can share a DS — pair it with Unit Digit.',
      },
      {
        heading: '6. Division inside Digital Sum',
        detail:
          'You cannot simply divide two Digital Sums (e.g. DS 6 ÷ DS 3 ≠ 2 reliably). Instead, multiply both numerator and denominator by the "mod-9 friend" that turns the denominator’s Digital Sum into 1 (since dividing by 1 changes nothing).\n\nLookup pairs: ÷2 → ×5 (10→1) | ÷4 → ×7 (28→1) | ÷5 → ×2 (10→1) | ÷7 → ×4 (28→1) | ÷8 → ×8 (64→1). Edge case: NEVER apply Digital Sum directly when the denominator’s DS is 3, 6, or 9 — first divide top AND bottom by the common 3 or 9 to make the fraction exact and clean. If a factor of 3 remains in the denominator, skip Digital Sum.',
      },
      {
        heading: '7. Negative Digital Sum Fix',
        detail:
          'Digital Sum works on a repeating circle of 9 numbers (1 through 9, where 0 and 9 occupy the same spot). If subtracting Digital Sums gives a negative result — like 2 − 7 = −5 — you have simply stepped backwards past 0 on that circle.\n\nFix: add 9 once (or multiples of 9 until positive) to return to the 1–9 circle: −5 + 9 = 4. Check: 65 − 16 = 49 → DS(65) = 2, DS(16) = 7, 2 − 7 = −5 → +9 = 4, and DS(49) = 4+9 = 13 → 4 ✓. Never leave a negative sign or blindly drop the minus sign (turning −5 into 5 is wrong!).',
      },
      {
        heading: '8. Sacred Exact-Only Rule',
        detail:
          'Digital Sum checks EXACT integer/terminating-decimal identities modulo 9. Even a tiny change of ±0.01 breaks the exact remainder mod 9, completely corrupting the check.\n\nTherefore, use Digital Sum ONLY on EXACT Simplification questions (never on Approximation questions asking "what approximate value"). Also watch recurring decimals like 33.33% (= 1/3) or rounded percentages in exact prompts: convert them to exact fractions first before trusting Digital Sum, otherwise your own rounding ruins a reliable lie detector.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Classic "of" vs "÷" Trap',
      problem: 'Evaluate: 48 ÷ 6 of 2 + 15 × 4 − 12',
      steps: [
        'Scan for V, B, O first: we see "6 of 2". Because "of" binds tighter than ÷, compute 6 × 2 = 12.',
        'Rewrite the line cleanly: 48 ÷ 12 + 15 × 4 − 12.',
        'Run Division next: 48 ÷ 12 = 4.',
        'Run Multiplication next: 15 × 4 = 60.',
        'Now only + and − remain, so move strictly left to right: 4 + 60 = 64; then 64 − 12 = 52.',
      ],
      answer: '52',
    },
    extraExamples: [
      {
        label: 'Example 2 · Mixed Fractions Without Ugly Multiplications',
        problem: 'Simplify: 18⅔ + 11½ − 9⅙',
        steps: [
          'Split whole numbers: 18 + 11 − 9 = 20.',
          'Split fraction parts with common bottom 6: ⅔ = 4/6, ½ = 3/6, −⅙ = −1/6.',
          'Combine tops: (4 + 3 − 1) ÷ 6 = 6/6 = 1.',
          'Add whole + fraction: 20 + 1 = 21!',
        ],
        answer: '21',
      },
      {
        label: 'Example 3 · Digital Sum Verification (Exact MCQ)',
        problem: 'Check if 34 × 26 + 112 = 996 or 986 using Digital Sum (no full multiplication).',
        steps: [
          'DS(34) = 3 + 4 = 7. DS(26) = 2 + 6 = 8.',
          'Multiply: 7 × 8 = 56 → 5 + 6 = 11 → 1 + 1 = 2.',
          'DS(112) = 1 + 1 + 2 = 4. Total LHS DS = 2 + 4 = 6.',
          'Check options: DS(996) = drop 9s → 6 ✓! DS(986) = drop 9 → 8+6=14→5 ✗.',
        ],
        answer: '996',
      },
    ],
    shortcut: 'Pair Unit Digit + Digital Sum together on exact MCQs: Unit digit deletes half the options in 1 second, Digital Sum confirms the winner in 2 more seconds.',
    commonTrap: 'Doing 100 − 40 + 15 as 100 − 55 = 45 (treating − as covering +15), solving ÷ before "of", or using Digital Sum on Approximation questions.',
    whenToSkip: 'Simplification should take 12–20 seconds max. If a nested fraction takes >35s and looks ugly with repeating decimals, skip and return on Round 2.',
    remember: '"Of" marries first. Split mixed fractions. Digital Sum = EXACT questions ONLY.',
  },
  {
    id: 'q-approximation',
    subject: 'quant',
    unit: 'Speed Math',
    order: 2,
    title: 'Approximation & Smart Rounding',
    tagline: 'Balance rounding errors and crack square roots without exact decimals',
    examTags: ['RBI', 'SBI Pre'],
    practiceTopicId: 'rbi-approx',
    whyItMatters:
      'SBI PO Prelims and RBI Grade A regularly give 5 Approximation questions worth 5 clean marks in ~2 minutes. The trap is wasting time calculating exact decimals when the options sit 15–40 units apart — or rounding carelessly in the same direction until you land on a decoy choice.',
    simpleIdea:
      'Approximation is controlled estimation — NOT wild guessing. First glance at the 4 options! If options are 120, 160, 200, 240, you have massive room to round comfortably. If options are 121, 124, 127, 130, stay sharp and track whether your rounding went slightly UP or slightly DOWN.\n\nImagine weighing groceries on two balance pans. When multiplying A × B, if you round A slightly UP (say 19.6 → 20), gently nudge B slightly DOWN (say 14.3 → 14) so the two tiny errors cancel each other out! When dividing A ÷ B, nudge BOTH in the same direction (both slightly up or both slightly down) so the ratio stays rock-solid.',
    rules: [
      {
        heading: '1. Standard Rounding Cutoff',
        detail:
          'When rounding to the nearest whole number, look at the tenths digit (the digit right after the decimal point). If the decimal part is .50 or higher, round UP (24.89 → 25, 19.52 → 20); if strictly below .50, round DOWN (19.12 → 19, 34.41 → 34).\n\nException to watch: if a number ends very close to .50 (like 19.49 or 20.51) AND it is multiplied by a large number such as 200, losing 0.49 changes the product by nearly 98! In those cases keep ".5" (= 1/2) instead of forcing a full integer round.',
      },
      {
        heading: '2. Glance at Option Spread First',
        detail:
          'Always scan the 5 options for 1 second BEFORE touching any number. The gap between the closest two options tells you how much rounding slack you actually have.\n\nWide spread (e.g. 120, 145, 180, 210 — gaps ≥ 25): round boldly to friendly multiples of 5 or 10 for 10-second solves. Tight spread (e.g. 42, 44, 46, 48 — gaps of 2): keep integers exact and mentally accumulate the discarded decimal pieces (e.g. three +0.4 pieces add up to +1.2, easily flipping the winner!).',
      },
      {
        heading: '3. Opposite Rounding in Multiplication',
        detail:
          'In A × B, pushing both factors UP exaggerates the product twice (creating a fake decoy match), while pushing both DOWN undershoots badly. Think of a see-saw: nudging one factor slightly UP (+0.4) and the other slightly DOWN (−0.3) cancels the percentage errors.\n\nCheck: 19.6 × 14.3 ≈ 20 × 14 = 280, vs exact 280.28 (just 0.1% off!). Note the relative size rule: +1 added to a small number (like 10) causes a +10% jump, so compensate with a roughly equal % nudge on the bigger factor.',
      },
      {
        heading: '4. Same-Direction Rounding in Division',
        detail:
          'A fraction A ÷ B stays nearly unchanged when you scale top and bottom in the SAME direction (both slightly UP or both slightly DOWN), because multiplying numerator and denominator by the same factor keeps a ratio exact.\n\nExample: 398 ÷ 19.8 → bump both UP → 400 ÷ 20 = 20 (exact 20.10!). Exam trap: rounding top UP and bottom DOWN (400 ÷ 19 = 21.05) doubles the error in division, making you drift straight onto a wrong option in SBI PO Prelims.',
      },
      {
        heading: '5. Snap Percentages to Famous Fractions',
        detail:
          'Approximation questions deliberately hide classic fraction percentages behind ugly decimals like 12.48%, 16.65%, 33.31%, 14.27%, 37.54%, or 66.64%. Never round 12.48% to 12% or 16.65% to 17% — snapping to the nearest whole % throws off the answer by 4–8 units on big bases!\n\nInstead snap straight to the fraction: 12.48% ≈ 1/8, 16.65% ≈ 1/6, 33.31% ≈ 1/3, 14.27% ≈ 1/7, 37.54% ≈ 3/8, 66.64% ≈ 2/3. Combine with rounding the base to a clean multiple of the denominator (e.g. 14.27% of 349.8 → 1/7 × 350 = 50).',
      },
      {
        heading: '6. Approximate Square Roots Fast',
        detail:
          'In Banking Prelims, almost every square root inside an Approximation line sits within ±2 of an exact perfect square (e.g. √624.5 near 625 = 25², √1,295 near 1,296 = 36²). Memorizing 1²–35² turns every root into a 1-second lookup.\n\nIf a root sits halfway between two squares (say √210, between 14² = 196 and 15² = 225), estimate proportionally: 210 is 14 out of 29 of the way across → ≈ 14.48 (exact 14.49!). Always check nearby squares before wasting time on long division.',
      },
      {
        heading: '7. Zero Digital Sum Allowed',
        detail:
          'Digital Sum detects exact equality modulo 9 — changing a value by even ±0.12 shifts the remainder completely and makes Digital Sum useless. Students trained on Simplification often slip into checking DS on Approximation MCQs out of muscle memory and accidentally delete the TRUE option.\n\nRule: the instant you see the words "approximate value" or "≈", lock Digital Sum away. Use mental ↑ / ↓ drift tracking and quick reverse sanity checks (multiply quotient × divisor) instead.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Classic Prelims Approximation',
      problem: 'Approximate: 24.89% of 399.8 + √624.5 − 19.92 = ?',
      steps: [
        'Snap decimals cleanly: 24.89% ≈ 25% (= 1/4), 399.8 ≈ 400, √624.5 ≈ √625 = 25, 19.92 ≈ 20.',
        'Compute 1/4 of 400 = 100.',
        'Add √625: 100 + 25 = 125.',
        'Subtract 20: 125 − 20 = 105.',
      ],
      answer: '105',
    },
    extraExamples: [
      {
        label: 'Example 2 · Tight Opposite Rounding in Multiplication',
        problem: 'Approximate: 33.31% of 899.7 + 14.27% of 349.8',
        steps: [
          'Recognize fractions: 33.31% ≈ 1/3 and 14.27% ≈ 1/7.',
          'Round totals cleanly: 899.7 ≈ 900 and 349.8 ≈ 350.',
          '1/3 of 900 = 300.',
          '1/7 of 350 = 50.',
          'Sum = 300 + 50 = 350!',
        ],
        answer: '350',
      },
      {
        label: 'Example 3 · Division Same-Direction Check',
        problem: 'Approximate: 1,196.4 ÷ 29.88 + 11.98²',
        steps: [
          'Bump both division numbers slightly UP: 1,196.4 → 1,200 and 29.88 → 30.',
          '1,200 ÷ 30 = 40.',
          'Square term: 12² = 144.',
          'Add: 40 + 144 = 184.',
        ],
        answer: '184',
      },
    ],
    shortcut: 'Always write a tiny ↑ or ↓ arrow above rounded numbers in tight-option questions — if you rounded three terms ↑, subtract a couple units mentally at the end.',
    commonTrap: 'Rounding both factors UP in multiplication (20.4 × 15.4 → 21 × 16 = 336 vs exact 314.16) and landing directly on a trap option.',
    whenToSkip: 'Never skip Approximation unless options sit within 1 unit of each other with messy cube roots — clear these in Round 1 (15–22s each).',
    remember: 'Multiply = opposite rounding. Divide = same rounding. Check option gap FIRST.',
  },
  {
    id: 'q-pct-fractions',
    subject: 'quant',
    unit: 'Speed Math',
    order: 3,
    title: 'Percentages, Base Split & Reciprocal Fractions',
    tagline: 'Replace slow % math with instant fractions, swaps & base splits',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'pct-to-fractions',
    whyItMatters:
      'Percentages sit inside 70% of the entire Quant paper — Data Interpretation, Profit & Loss, SI & CI, Mixtures, Ratios, Caselets, and Arithmetic all speak in %. Converting ugly % into tiny fractions instantly doubles your speed.',
    simpleIdea:
      '"Percent" literally translates to "per 100" — imagine cutting any whole quantity into 100 equal pizza slices. Instead of counting 25 slices out of 100 every single time, your brain knows 25/100 is just 1 quarter (1/4)! The exact same shortcut works for ugly-looking decimals like 14.28% (= 1/7) and 16.67% (= 1/6).\n\nWhen a percentage does NOT match a famous fraction (like 37% or 68%), don’t do long column multiplication! Split it into friendly building blocks your brain already loves: 50% (half), 25% (quarter), 10% (move decimal left 1 place), 5% (half of 10%), and 1% (move decimal left 2 places).\n\nFinally, remember the magic Swap Trick: A% of B ALWAYS equals B% of A (because (A × B)/100 = (B × A)/100). If someone asks 16% of 75, flip it instantly to 75% of 16 = ¾ of 16 = 12!',
    rules: [
      {
        heading: '1. Complete Reciprocal Table (1/2 to 1/25)',
        detail:
          'Every fraction 1/n converts to (100 ÷ n)% — memorizing 1/2 to 1/25 turns ugly decimal multiplications into single-digit divisions across DI, Profit & Loss, and SI/CI.\n\n1/2 = 50% | 1/3 = 33⅓% (33.33%) | 1/4 = 25% | 1/5 = 20% | 1/6 = 16⅔% (16.67%) | 1/7 = 14²/₇% (14.29%, often printed 14.28%) | 1/8 = 12.5% | 1/9 = 11¹/₉% (11.11%) | 1/10 = 10% | 1/11 = 9¹/₁₁% (9.09%) | 1/12 = 8⅓% (8.33%) | 1/13 = 7⁹/₁₃% (7.69%) | 1/14 = 7¹/₇% (7.14%) | 1/15 = 6⅔% (6.67%) | 1/16 = 6.25% | 1/17 = 5¹⁵/₁₇% (5.88%) | 1/18 = 5⁵/₉% (5.56%) | 1/19 = 5⁵/₁₉% (5.26%) | 1/20 = 5% | 1/21 = 4¹⁶/₂₁% (4.76%) | 1/22 = 4⁶/₁₁% (4.55%) | 1/23 = 4⁸/₂₃% (4.35%) | 1/24 = 4⅙% (4.1667%) | 1/25 = 4%.\n\nExam tip: notice the neat mirror pair 1/9 = 11.11% vs 1/11 = 9.09% — they swap digits! And 1/14 is simply half of 1/7, while 1/24 is half of 1/12.',
      },
      {
        heading: '2. Sibling Multiples of 1/7 & 1/8',
        detail:
          'Once you know the base unit fraction, multiply the numerator to catch every disguise exams throw at you. For the 1/7 family (exact × 14.2857%, often printed using 14.28 multiples): 1/7 = 14.29% (14.28), 2/7 = 28.57% (28.56), 3/7 = 42.86% (42.84), 4/7 = 57.14% (57.12), 5/7 = 71.43% (71.40), 6/7 = 85.71% (85.68).\n\n1/8 family (exact .5 decimals): 1/8 = 12.5%, 3/8 = 37.5%, 5/8 = 62.5%, 7/8 = 87.5%. 1/6 family: 1/6 = 16⅔%, 5/6 = 83⅓%. Recognizing 57.12% = 4/7 saves 30 seconds in a single pie chart step.',
      },
      {
        heading: '3. Splitting > 100% Improper Fractions',
        detail:
          'Any percentage above 100% just represents more than 1 whole. Instead of multiplying by 1.375 or 2.6667, split off the whole hundreds first: 100% = 1, 200% = 2, 300% = 3, then snap the remaining tail to its famous fraction.\n\nExamples: 137.5% = 100% + 37.5% = 1 + 3/8 = 11/8. 116⅔% = 1 + 1/6 = 7/6. 144⁴/₉% = 1 + 4/9 = 13/9. 266⅔% = 2 + 2/3 = 8/3. Watch for percentage-increase traps: "increased BY 137.5%" means multiply by 1 + 11/8 = 19/8, whereas "became 137.5% OF" means multiply by 11/8!',
      },
      {
        heading: '4. The 1/24 = 4.166% Mains Signature',
        detail:
          'Since 1/12 = 8⅓% (8.3333%), dividing by 2 gives 1/24 = 4⅙% (exact 4.1667%, rounded 4.17%, often truncated as 4.166% in Indian banking papers). SBI PO Mains and RBI Grade A love planting this figure in salary, markup, and income-ratio caselets to spook students who only memorized up to 1/16.\n\nShortcut multipliers: "4.1667% more" = ×(25/24), and "4.1667% less" = ×(23/24). Whenever you see decimals ending in ".166%" / ".167%" or ".833%" (since 5/6 = 83.33% and 1/12 = 8.33%), test multiples of 1/24 or 1/12 immediately!',
      },
      {
        heading: '5. Base Splitting (Friendly Blocks)',
        detail:
          'When a percentage isn’t a clean reciprocal (like 37%, 63%, or 68%), build it out of effortless mental anchors: 50% (÷2), 10% (shift decimal left 1), 5% (half of 10%), 1% (shift decimal left 2). Using subtraction (nearest round multiple minus a tiny piece) is usually even faster than adding four chunks.\n\nExamples: 37% of 600 = (40% − 3%) of 600 = 240 − 18 = 222. 68% of 1,250 = (70% − 2%) of 1,250 = 875 − 25 = 850 (or swap to 1,250% of 68 = 12.5 × 68 = 6,800 ÷ 8 = 850!). Works reliably in Data Interpretation tables.',
      },
      {
        heading: '6. Swap Trick (A% of B = B% of A)',
        detail:
          'Because multiplication is commutative, (A × B) ÷ 100 is always identical to (B × A) ÷ 100 — so you can freely swap the % sign onto whichever number turns into a famous fraction (25, 50, 75, 12.5, 20, 33.33, etc.).\n\nExamples: 16% of 75 = 75% of 16 = ¾ × 16 = 12. 24% of 50 = 50% of 24 = 12. 36% of 25 = 25% of 36 = 9. 84% of 12.5 = 12.5% of 84 = 84 ÷ 8 = 10.5. Check both ways whenever you see numbers ending in 25, 50, 75, 12.5, or 37.5 — it wipes out decimal multiplication instantly.',
      },
      {
        heading: '7. "More Than" vs "Of" Base Switch',
        detail:
          'In percentage comparisons, choosing the wrong denominator ruins even perfect arithmetic. Always locate the anchor word directly following "of" or "than" — THAT quantity always sits in the denominator!\n\nThree distinct questions: (1) A is what % OF B → (A ÷ B) × 100. (2) A is what % MORE than B → [(A − B) ÷ B] × 100. (3) B is what % LESS than A → [(A − B) ÷ A] × 100. Notice why 125 is 25% more than 100, yet 100 is only 20% less than 125 — the gap is 25 both times, only the base switched!',
      },
      {
        heading: '8. Percentage Points (pp) vs % Growth',
        detail:
          'When comparing two percentages (like profit margin, literacy rate, or market share moving from 20% to 25%), exams love testing whether you mix up absolute difference (percentage points, pp) with relative % growth.\n\nFormula: pp change = New% − Old% = 25% − 20% = +5 pp (simple subtraction). Relative % growth = [(New% − Old%) ÷ Old%] × 100 = (5 ÷ 20) × 100 = +25%! In RBI Grade A DI and SBI PO Mains, mixing up "+5 pp" and "+5%" is one of the most frequent −¼ mark traps.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Improper Fraction + Swap Trick',
      problem: 'Calculate: 137.5% of 640 + 16% of 75',
      steps: [
        'Split 137.5% = 100% + 37.5% = 1 + 3/8 = 11/8.',
        '(11/8) × 640: divide first (640 ÷ 8 = 80), then multiply (11 × 80 = 880).',
        'Apply Swap Trick to 16% of 75: flip to 75% of 16 = (3/4) × 16 = 12.',
        'Add both clean integers: 880 + 12 = 892.',
      ],
      answer: '892',
    },
    extraExamples: [
      {
        label: 'Example 2 · Mains 4.166% (= 1/24) Application',
        problem: 'Q’s income is 4.166% more than P’s income of ₹14,400. Find Q’s income.',
        steps: [
          'Recognize 4.166% = 1/24 (half of 1/12 = 8.33%).',
          '"More by 1/24" means multiply by (1 + 1/24) = 25/24.',
          'Divide first: 14,400 ÷ 24 = 600.',
          'Multiply: 600 × 25 = ₹15,000!',
        ],
        answer: '₹15,000',
      },
      {
        label: 'Example 3 · Reverse Base & Percentage Points Trap',
        problem: 'A shop’s profit margin moved from 20% to 25%. Find both (a) change in percentage points and (b) relative % growth.',
        steps: [
          '(a) Percentage points = simple subtraction: 25% − 20% = +5 percentage points.',
          '(b) Relative % growth uses old base (20%): (25 − 20) ÷ 20 × 100 = 5/20 × 100 = +25%!',
        ],
        answer: '+5 pp, and +25% relative growth',
      },
    ],
    shortcut: 'See ".166%/.167%" think 1/24. See cyclic ".29/.57/.86/.14/.43/.71" (or truncated ".28/.56/.84") think 1/7 family. See ".5%" think 1/8 family. See ".33% / .67%" think 1/3, 1/6, or 1/12.',
    commonTrap: 'Dividing by the new number instead of the old/original number (the word after "than"), or confusing "+5 pp" with "+5% growth".',
    whenToSkip: 'Never skip percentage basics — memorize 1/2 to 1/25 once and every DI & Arithmetic chapter immediately feels twice as easy.',
    remember: 'Word after "than" or "of" goes underneath. Swap A% of B = B% of A.',
  },
  {
    id: 'q-squares-cubes-roots',
    subject: 'quant',
    unit: 'Speed Math',
    order: 4,
    title: 'Squares, Cubes & Principal Roots',
    tagline: 'Instant Base-50 squares, cube-root flips, power tables & the √16 trap',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'squares-21-50',
    whyItMatters:
      'Every Quadratic, Number Series, SI/CI, Mensuration, and Replacement question quietly tests whether you recognize numbers like 289 (17²), 676 (26²), 1,331 (11³), 512 (2⁹ / 8³), and 4,096 (8⁴ = 16³ = 2¹²). Instant recognition turns a 45-second hunt into a 3-second spot.',
    simpleIdea:
      'Think of squares and cubes as the alphabet of Quant — you shouldn’t have to spell out 17 × 17 in the middle of an exam sentence! Memorize 1²–30² and 1³–15³ until they fire like reflexes.\n\nFor numbers near 50 (like 47² or 56²), use Base-50: compare distance d from 50, shift 25 by ±d for the left digits, and paste d² (always 2 digits!) on the right. And for cube roots of perfect cubes, notice a weird miracle of base-10 math: only TWO pairs swap last digits (2↔8 and 3↔7), while every other digit ends in itself!',
    rules: [
      {
        heading: '1. Base-50 Square Formula (26² to 75²)',
        detail:
          'Expanding (50 ± d)² gives 2,500 ± 100d + d² — which simply puts (25 ± d) in the hundreds place and d² in the last two digits! This lets you square any integer from 26 to 75 mentally in 2 seconds using only 1²–25².\n\nProcedure: find d = |n − 50|. First part (left) = 25 ± d (minus below 50, plus above). Last 2 digits (right) = d², written as EXACTLY 2 digits (pad with 0 if d ≤ 3, carry extra hundreds digit left if d² ≥ 100!). Examples: 47² (d=3): left 22, right 09 → 2,209. 56² (d=6): left 31, right 36 → 3,136. 62² (d=12): left 37, right 144 → carry 1 left → 38 & 44 = 3,844. Trap: forgetting the pad zero (47² ≠ 229) or carry!',
      },
      {
        heading: '2. Base-100 Square Formula (76² to 125²)',
        detail:
          'Expanding (100 ± d)² gives 10,000 ± 200d + d², which equals 100 × (n ± d) + d². Because (100 ± 2d) is just the number n shifted again by its own distance ±d from 100, there is no "25" anchor to remember here.\n\nProcedure: find d = |n − 100|. First part (left) = n − d (if below 100) or n + d (if above). Last 2 digits (right) = d² in EXACTLY 2 digits (pad leading 0 if d ≤ 3, carry left if d ≥ 10!). Examples: 96² (d=4): left 92, right 16 → 9,216. 107² (d=7): left 114, right 49 → 11,449. Ideal for compound interest 2-year factors like 1.07² = 1.1449!',
      },
      {
        heading: '3. Numbers Ending in 5',
        detail:
          'For any number written as 10n + 5, expanding (10n + 5)² gives 100n² + 100n + 25 = 100n(n + 1) + 25. So every square ending in 5 always finishes with "25", while the digits to the left equal n × (n + 1).\n\nExamples: 35² → 3×4 = 12, attach 25 → 1,225. 75² → 7×8 = 56, attach 25 → 5,625. 115² → 11×12 = 132, attach 25 → 13,225. Bonus exam trick: this instantly helps estimate √3,025 = 55 or bracket non-squares like √4,200 (just below 65² = 4,225) in Mensuration and Quadratics!',
      },
      {
        heading: '4. Cube Root Last-Digit Flip',
        detail:
          'In base-10 arithmetic, the unit digit of a cube uniquely matches the unit digit of its root — no two digits collide! Even easier, 8 of the 10 digits keep themselves unchanged: 0→0, 1→1, 4→4, 5→5, 6→6, 9→9. Only TWO complement pairs (adding to 10) flip: 2↔8 (since 2³=8, 8³=512) and 3↔7 (3³=27, 7³=343).\n\nProcedure: read the last digit (flip if 2, 3, 7, 8) for the UNITS digit; drop the last 3 digits and take the largest cube ≤ the remaining left part for the TENS digit; combine tens + units (e.g. ∛12,167: 7 flips to 3 units; drop 167 → 12 has 2³=8 ≤ 12 < 27=3³ → 2 tens → 23). Strict rule: works ONLY on EXACT perfect cubes (up to 6 digits).',
      },
      {
        heading: '5. Square Root End-Digit Filter',
        detail:
          'First, an instant disqualifier: NO perfect square EVER ends in 2, 3, 7, or 8 — useful for eliminating fake options in SSC CGL and Number System! For valid perfect squares, the end digit narrows choices to a pair summing to 10: 1→(1,9), 4→(2,8), 5→5, 6→(4,6), 9→(3,7).\n\nProcedure: hide the last 2 digits; take the largest n with n² ≤ left part as the tens digit. To pick the smaller vs larger unit candidate, compare left part against n × (n + 1): if left < n(n+1), pick SMALLER; if left ≥ n(n+1), pick LARGER. Always verify the candidate is a true square first!',
      },
      {
        heading: '6. High-Yield Power Bank',
        detail:
          'Banking Mains and Number Series repeatedly reuse a compact cluster of higher powers disguised with decimals or roots. Recognizing them on sight saves 30–60 seconds on SI/CI, Mixtures (4-cycle replacement!), and exponent questions.\n\nPowers of 2: 2⁵=32, 2⁶=64, 2⁷=128, 2⁸=256, 2⁹=512, 2¹⁰=1,024, 2¹¹=2,048, 2¹²=4,096. Powers of 3: 3⁴=81, 3⁵=243, 3⁶=729. Cross-identities: 4,096 = 8⁴ = 16³ = 2¹² (so 0.8⁴ = 0.4096!), 729 = 9³ = 27² = 3⁶, and 64 = 4³ = 8² = 2⁶. Also keep 11³=1,331 and 12³=1,728 locked for CI!',
      },
      {
        heading: '7. Sacred Principal Root Rule (Exam Trap!)',
        detail:
          'By universal mathematical definition, the radical sign √ always means the principal (non-negative) square root ONLY. By contrast, an even-power equation like x² = 16 asks "which numbers square to 16?", giving TWO roots: +4 and −4.\n\nCompare: x² = 16 ⇒ x ∈ {+4, −4}, whereas y = √16 ⇒ y = +4 ONLY, so comparing x vs y yields x ≤ y (NOT x = y!). Same trap in expressions: −2 × √9 = −2 × (+3) = −6 (NEVER ±6!). Meanwhile odd-power equations like z³ = −64 keep the original sign and give a single real root z = −4.',
      },
    ],
    workedExample: {
      label: 'Example 1 · 5-Digit Cube Root in 2 Seconds',
      problem: 'Find ∛19,683',
      steps: [
        'Last digit of 19,683 is 3 → flip rule (3↔7) gives unit digit 7.',
        'Ignore the last 3 digits (683) → left number is 19.',
        'Check cubes ≤ 19: 2³ = 8 ≤ 19, while 3³ = 27 > 19 → tens digit is 2.',
        'Combine: ∛19,683 = 27!',
      ],
      answer: '27',
    },
    extraExamples: [
      {
        label: 'Example 2 · Base-50 With Carry & Square Root Check',
        problem: 'Compute 62² mentally and find √3,136.',
        steps: [
          '62 is 12 above 50: left = 25 + 12 = 37; right = 12² = 144.',
          'Keep 2 digits on right (44), carry 1 to 37 → 3844!',
          'For √3,136: ends in 6 → unit digit is 4 or 6. Hide last 2 digits (31): largest square ≤ 31 is 5² = 25 → tens digit 5.',
          'Compare 31 vs 5×6 = 30: since 31 > 30, pick the LARGER digit (6) → √3,136 = 56!',
        ],
        answer: '62² = 3,844 and √3,136 = 56',
      },
      {
        label: 'Example 3 · Principal Root Exam Trap',
        problem: 'If −2 is a root of 2x² + 7x + k = 0, find p = −2 × √(k + 3).',
        steps: [
          'Plug x = −2: 2(4) + 7(−2) + k = 0 → 8 − 14 + k = 0 → k = 6.',
          'Evaluate √(k + 3) = √9 = +3 ONLY (never ±3!).',
          'Multiply: p = −2 × (+3) = −6!',
        ],
        answer: '−6 (NOT ±6)',
      },
    ],
    shortcut: 'Notice 256, 512, 1024, 4096 are all pure powers of 2 — spotting them instantly cracks exponent series and 4-cycle replacement questions!',
    commonTrap: 'Treating √9 as ±3 instead of +3, or forgetting the middle digit carry in Base-50 when d ≥ 10 (e.g. 62² ≠ 37144, it is 3844!).',
    whenToSkip: 'Never skip memorizing 1²–30² and 1³–15³ — spend 5 minutes in the Cards tab daily until recall takes <2 seconds.',
    remember: 'x² = 16 → ±4.  √16 → +4 ONLY.  Cube flip: 2↔8, 3↔7.',
  },
  {
    id: 'q-number-system',
    subject: 'quant',
    unit: 'Speed Math',
    order: 5,
    title: 'Number System, Divisibility & Bounds',
    tagline: 'Prime definitions, divisibility tests, mixed fractions & integer bounds',
    examTags: ['RBI', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'SBI PO Mains loves disguising simple Number System facts inside puzzles — like "smallest even prime", "proper mixed fraction", or "5 distinct integer weights summing to 200". One forgotten definition (like thinking 1 is prime or 91 is prime) destroys the entire setup.',
    simpleIdea:
      'Number System is about reading the personality of numbers instead of crunching them. Is it prime or composite? Even or odd? Can it divide by 3, 9, or 11? Is it forced to stay positive or an integer?\n\nFor "Maximum / Minimum" integer puzzles (a huge SBI PO Mains staple), picture a fixed budget of ₹200 shared among 5 friends with strict rank order M < O < N < P < Q. To let Q grab the BIGGEST possible pile, everyone below Q must take the TINY minimum allowed by the strict "<" gaps!',
    rules: [
      {
        heading: '1. Prime Number Sacred Facts',
        detail:
          'A prime number is an integer greater than 1 with EXACTLY two positive factors: 1 and itself. Therefore 1 is NEITHER prime nor composite (only 1 factor), and 2 is the SMALLEST and ONLY even prime number. Memorize key counts: 15 primes ≤ 50, 25 primes ≤ 100 (and 10 primes between 50 and 100).\n\nQuick test for any n < 121: try dividing only by primes 2, 3, 5, and 7. Watch famous composite impostors tested in SSC CGL & SBI Mains: 51 (3×17), 57 (3×19), 87 (3×29), 91 (7×13), 93 (3×31), and 49 (7×7).',
      },
      {
        heading: '2. Complete Divisibility Toolkit',
        detail:
          'Divisibility rules inspect digits instead of long dividing, letting you eliminate options in 2 seconds across Pie DI, Mensuration, and Number Puzzles. ÷2: last digit even | ÷3: digit sum ÷3 | ÷4: last 2 digits ÷4 | ÷5: ends 0 or 5 | ÷8: last 3 digits ÷8 | ÷9: digit sum ÷9 | ÷25: last 2 digits 00/25/50/75 | ÷11: |(sum of odd positions) − (sum of even positions)| = 0 or multiple of 11.\n\nComposite divisor rule: split ONLY into COPRIME factors! Check ÷6 via (2 & 3), ÷12 via (3 & 4), ÷72 via (8 & 9), ÷88 via (8 & 11) — never test ÷12 via (2 & 6), which shares factor 2 and lets 18 sneak through!',
      },
      {
        heading: '3. Proper Mixed Fraction Rule',
        detail:
          'A mixed fraction A(B/C) splits a value into whole part A plus fractional part B/C. Calling it a "proper" mixed fraction strictly enforces 0 < B < C — numerator B must be smaller than denominator C (with natural-number inputs B ≥ 1, C ≥ 2).\n\nWhy exams care: one simple inequality like "B > 2" cascades instantly into B ≥ 3 and forces C ≥ 4, wiping out almost all candidate factor pairs in SBI PO Mains puzzles! Never allow B = C (that equals 1 whole) or B > C (that is an improper fraction).',
      },
      {
        heading: '4. Unit Digit Cycles (Exponents)',
        detail:
          'The last digit of aⁿ depends only on the last digit of a and repeats in a short cycle of length 1, 2, or 4. Cyclicity 1 (always end in themselves for n ≥ 1): 0, 1, 5, 6. Cyclicity 2: 4 (odd→4, even→6) and 9 (odd→9, even→1). Cyclicity 4: 2, 3, 7, 8.\n\nProcedure for 2, 3, 7, 8: divide exponent n by 4 and take the remainder r. If r = 1, 2, or 3, compute (last digit)ʳ. Critical edge case: if r = 0 (exact multiple of 4), use power 4 (NEVER power 0 — e.g. 2⁴ ends in 6, not 1!). And for any nonzero base with exponent literally 0, unit digit is 1.',
      },
      {
        heading: '5. Max/Min Strict Inequality Bounds',
        detail:
          'In sum-constrained integer puzzles with strict ordering (say distinct integers M < O < N < P < Q summing to 200, with M and N fixed), imagine a fixed pot of ₹200 shared among ranked friends. To maximize ONE variable, starve every movable neighbour down to its smallest allowed integer gap (+1).\n\nExample (M = 21, N = 35 fixed): to maximize Q, push O = M+1 = 22 and P = N+1 = 36, leaving Q = 200 − (21+22+35+36) = 86. To maximize P while keeping P < Q, push O = 22 (leaving P + Q = 122), then split evenly (61, 61) and nudge 1 apart → P = 60, Q = 62. Edge case: check if "distinct" or "strict <" forbids ties!',
      },
      {
        heading: '6. Remainder Basics & Natural Sums',
        detail:
          'Every integer division satisfies the Euclidean identity: Dividend = Divisor × Quotient + Remainder, strictly subject to 0 ≤ R < Divisor. If a problem gives a "remainder" larger than the divisor, keep subtracting the divisor until R sits inside range; if negative (say −3 mod 7), add the divisor (−3 + 7 = 4).\n\nPair this with three instant sum formulas used in Averages and Number Series: first n natural numbers (1+2+…+n) = n(n+1)/2; first n odd numbers (1+3+…+(2n−1)) = n²; first n even numbers (2+4+…+2n) = n(n+1). Quick sanity check for n = 4: naturals = 10, odds = 16, evens = 20.',
      },
    ],
    workedExample: {
      label: 'Example 1 · SBI PO Mains Mixed Fraction Puzzle',
      problem: 'Two proper mixed fractions A(B/C) and P(Q/R) use natural numbers: A+P=8, P−A=4 (P>A), B>2, Q>4, C×R=32. Find the largest possible mixed fraction.',
      steps: [
        'Solve A and P: P = (8 + 4) ÷ 2 = 6, so A = 2.',
        'Proper fraction means numerator < denominator: B ≥ 3 → C ≥ 4; Q ≥ 5 → R ≥ 6.',
        'List ALL factor pairs of 32: (1, 32), (2, 16), (4, 8).',
        'Test C ≥ 4 AND R ≥ 6: only (C, R) = (4, 8) survives (note: (8, 4) fails R ≥ 6!).',
        'To maximize P(Q/R) = 6(Q/8), choose largest integer Q < 8 → Q = 7 → 6(7/8)!',
      ],
      answer: '6(7/8)',
    },
    extraExamples: [
      {
        label: 'Example 2 · Distinct Integer Max/Min Bounds (Mains)',
        problem: '5 distinct integers M < O < N < P < Q sum to 200. M = 21 and N = 35. Find (a) max O, (b) max Q, and (c) max P.',
        steps: [
          '(a) Since 21 < O < 35, largest integer O = 34.',
          'Remaining sum O + P + Q = 200 − 56 = 144. Push O to minimum (= 22) → max (P + Q) = 122.',
          '(b) To maximize Q, push P to minimum (> 35) = 36 → max Q = 122 − 36 = 86.',
          '(c) To maximize P while keeping P < Q: split 122 evenly (61, 61) then nudge 1 step apart → P = 60, Q = 62! So max P = 60.',
        ],
        answer: 'max O = 34, max Q = 86, max P = 60',
      },
    ],
    shortcut: 'Whenever an answer option asks for a multiple of 7, 9, or 11 (common in Pie DI & Mensuration), run divisibility checks on the 4 options BEFORE solving the whole equation!',
    commonTrap: 'Forgetting that 1 is NOT prime, 9 and 91 (=7×13) are NOT prime, or picking (P=61, Q=61) when strict "<" requires P=60, Q=62.',
    whenToSkip: 'Skip abstract multi-variable Number System riddles in Round 1 if they exceed 45 seconds without locking a factor pair — return after clearing DI and Series.',
    remember: 'Even prime = 2. 1 is NOT prime. Maximize one = minimize all others.',
  },
  {
    id: 'q-hcf-lcm-primes',
    subject: 'quant',
    unit: 'Speed Math',
    order: 6,
    title: 'HCF, LCM & Prime Tables (13 to 47)',
    tagline: 'Instant cancellation, fraction HCF/LCM & bells/remainders',
    examTags: ['RBI', 'SBI Pre', 'SSC'],
    practiceTopicId: 'prime-tables-50',
    whyItMatters:
      'Prime tables up to 47 secretly power DI division, Profit & Loss cancellation (₹7,440 ÷ 31, 119 = 17×7, 133 = 19×7), and Number Series. Without them, every calculation feels sluggish.',
    simpleIdea:
      'HCF (Highest Common Factor) is the BIGGEST ruler that measures two boards with zero leftover wood. LCM (Lowest Common Multiple) is the FIRST time two traffic lights flashing on different cycles blink together again.\n\nBecause LCM already contains all prime building blocks of both numbers (and HCF counts the overlap once), multiplying HCF × LCM always recreates the exact original product a × b!',
    rules: [
      {
        heading: '1. Golden Two-Number Identity',
        detail:
          'For any two positive integers a and b, HCF picks the lowest power of each shared prime while LCM picks the highest power of every prime. Together they cover every prime power exactly as a × b does, so HCF(a, b) × LCM(a, b) = a × b always holds.\n\nProcedure: given any 3 of the 4 quantities, solve the 4th in one division. Sacred trap: this identity holds strictly for TWO numbers only — never for 3 numbers! Counterexample: for 2, 4, 6, HCF = 2 and LCM = 12, so HCF × LCM = 24 ≠ 48 (= 2 × 4 × 6). Also note HCF always divides LCM evenly.',
      },
      {
        heading: '2. Coprime Numbers Rule',
        detail:
          'Two integers are coprime (relatively prime) when their only shared positive factor is 1 — they do NOT need to be prime themselves (e.g. 8 and 9 are both composite yet coprime!). Any two distinct primes (like 2 & 7) and any two consecutive integers (like 14 & 15) are guaranteed coprime.\n\nResult: HCF = 1 and LCM = a × b immediately, with zero prime-factoring needed. Exam use: in word problems saying "product is 24 and the two numbers are coprime", list all factor pairs and discard any pair sharing a factor > 1 — drop (2, 12) and (4, 6), keeping only (1, 24) and (3, 8)! Always verify gcd(x, y) = 1 directly.',
      },
      {
        heading: '3. HCF & LCM of Fractions',
        detail:
          'To measure or synchronize fractions, put the quantity being asked on top and the opposite on the bottom: HCF of fractions = HCF(numerators) ÷ LCM(denominators), and LCM of fractions = LCM(numerators) ÷ HCF(denominators). Memory hook: the asked word always stays in the numerator.\n\nCritical prerequisite (huge SSC CGL trap!): ALWAYS reduce every fraction to its lowest terms FIRST before applying the formula! For instance, HCF(6/8, 10/15) must first be reduced to HCF(3/4, 2/3) = HCF(3,2)/LCM(4,3) = 1/12 — applying it unreduced wrongly produces 2/120 = 1/60!',
      },
      {
        heading: '4. Ratio + HCF Formula',
        detail:
          'When two positive integers are given in simplest (coprime) ratio a : b and their HCF is h, the factor h was the exact number cancelled out to simplify them! So multiplying back immediately recovers the actual numbers as a×h and b×h.\n\nTheir LCM is h × a × b (NOT h² × a × b — a classic Banking trap, since h is counted only once in LCM!). Handy bonus: Sum = h(a + b), Difference = h|a − b|, and Product = h² × a × b. Verify first that gcd(a, b) = 1 before plugging into these shortcuts.',
      },
      {
        heading: '5. Same Remainder & Common-Gap Clues',
        detail:
          'Two classic remainder templates dominate SSC CGL and Prelims bell/tile/grouping questions. Template 1 (same remainder r when divided by a, b, c): Number = k × LCM(a, b, c) + r (with 0 ≤ r < smallest divisor; usually k ≥ 1 gives the least number larger than the divisors — watch whether the prompt allows k = 0 giving r itself!).\n\nTemplate 2 (different remainders r₁, r₂, r₃ sharing a constant gap d = a − r₁ = b − r₂ = c − r₃): Number = k × LCM(a, b, c) − d (with k ≥ 1). For "largest 4-digit number", pick the largest k keeping the result ≤ 9,999.',
      },
      {
        heading: '6. High-Yield Prime Table Anchors',
        detail:
          'Standard school tables stop at 12, yet Banking DI, Profit & Loss, and Series love dividing by primes 13, 17, 19, 23, 29, 31, and 37 — spotting these composites instantaneously avoids frantic trial division.\n\n13×7=91, 13×8=104, 13×9=117 | 17×6=102, 17×7=119, 17×8=136, 17×9=153 | 19×6=114, 19×7=133, 19×8=152, 19×9=171 | 23×4=92, 23×6=138, 23×7=161 | 29×3=87, 29×6=174 | 31×3=93, 31×4=124 | 37×3=111, 37×6=222, 37×9=333 (every 3-digit repdigit aaa = a × 3 × 37!). Watch 91, 119, 133, and 161 — all are multiples of 7.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Ratio + HCF to LCM',
      problem: 'Two numbers are in ratio 4 : 7 and their HCF is 13. Find the two numbers and their LCM.',
      steps: [
        'Multiply ratio parts by HCF (13): 4 × 13 = 52 and 7 × 13 = 91.',
        'Compute LCM = HCF × 4 × 7 = 13 × 28 = 364.',
        'Quick check: 52 × 91 = 4,732; 13 × 364 = 4,732 ✓!',
      ],
      answer: '52, 91 and LCM = 364',
    },
    extraExamples: [
      {
        label: 'Example 2 · Bells Ringing Together',
        problem: 'Three bells ring every 12, 18, and 24 seconds. If they ring together at 9:00 AM, when do they next ring together?',
        steps: [
          'Find LCM(12, 18, 24): prime factors 12=2²×3, 18=2×3², 24=2³×3.',
          'Take highest power of each prime: 2³ × 3² = 8 × 9 = 72 seconds.',
          'Convert 72 s = 1 min 12 sec → next simultaneous ring = 9:01:12 AM!',
        ],
        answer: '9:01:12 AM',
      },
    ],
    shortcut: 'Magic number 37 × 3 = 111! So 666 ÷ 37 = 18 instantly (6 × 3). Any 3-digit repdigit (111, 222, …, 999) divides cleanly by 37!',
    commonTrap: 'Multiplying by HCF² instead of HCF when computing LCM from ratios, or applying HCF × LCM = a × b × c to three numbers.',
    whenToSkip: 'Direct HCF/LCM takes <20 seconds; clear immediately in Round 1.',
    remember: 'HCF(a,b) × LCM(a,b) = a × b.  Asked word (HCF/LCM) stays on TOP for fractions.',
  },
  {
    id: 'q-number-series',
    subject: 'quant',
    unit: 'Algebra & Series',
    order: 7,
    title: 'Number Series: Missing, Wrong & 3-Qty',
    tagline: 'Read the growth slope first to spot any pattern in under 10 seconds',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'number-series',
    whyItMatters:
      'Number Series appears in nearly every Banking Prelims and Mains paper (usually 3 to 5 questions). Missing series are fast marks, whereas Wrong Number Series is the #1 time-sink trap if you refuse to skip when stuck past 35 seconds.',
    simpleIdea:
      'Stop staring blankly at numbers hoping magic strikes! Look only at the FIRST number and the LAST number to read the "speedometer" (slope) of the series:\n\n• If the numbers climb gradually (e.g. 12 → 17 → 27 → 44 → 70), it is ALWAYS Addition / Subtraction gaps (or squares/cubes/primes).\n• If term 2 dips down to roughly HALF of term 1 (e.g. 24 → 12 → 12 → 18 → 36), scream "×0.5" immediately! Multipliers rise in half-steps: ×0.5, ×1, ×1.5, ×2, ×2.5.\n• If the numbers explode huge by the end (e.g. 3 → 7 → 22 → 89 → 446), test Multiplication ± Adjustment (×1, ×2, ×3, ×4, ×5).',
    rules: [
      {
        heading: '1. Slow Slope — Difference & Double Difference',
        detail:
          'When a series rises or falls gently (last term is under 3× to 4× the first), skip multiplication trials and immediately write the first-row gaps (next − previous). If Row 1 looks messy, subtract consecutive Row-1 gaps to reveal Row 2 (Double Difference).\n\nWhy it works: any quadratic sequence hides a constant Row-2 step (like +4, +4, +4 or +6, +6, +6), while cubic sequences settle at Row 3! Exam trap: always write the "+" or "−" sign beside every gap so a shrinking-then-growing turn does not fool you, and check at least 3 consecutive terms before trusting Row 2.',
      },
      {
        heading: '2. Signature Square & Cube Offset Families',
        detail:
          'Examiners rarely hand out raw 1, 4, 9, 16; instead they shift squares or cubes by ±1, ±n, or ±n². Knowing these anchor strings lets your eye trigger instantly in 3 seconds rather than taking 3 rows of differences.\n\nn²: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 | n² + 1: 2, 5, 10, 17, 26, 37, 50 | n² − 1: 0, 3, 8, 15, 24, 35, 48 | n³ − n: 0, 6, 24, 60, 120, 210 | n³ + n²: 2, 12, 36, 80, 150, 252 (a direct SBI PO Mains favourite!). Check whether these numbers are the terms themselves OR the gaps between terms!',
      },
      {
        heading: '3. Prime Gap Trap',
        detail:
          'Prime-number gaps look almost identical to odd-number gaps at the beginning (+3, +5, +7), which lures rushed candidates into guessing "+9" next and falling directly onto the examiner’s decoy option.\n\nTrue prime sequence: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31. Notice TWO instant fingerprints: if the gaps start with +2, +3, +5, +7 (including even prime 2), OR if +11 follows +7 (skipping 9) and +17 follows +13 (skipping 15), it is a Prime series. Always inspect 4+ gaps before committing to "odd numbers" vs "primes".',
      },
      {
        heading: '4. Step-2 Dip (Half-Step Multiplier)',
        detail:
          'Whenever term 2 drops to roughly half of term 1 (sometimes slightly above or below half, e.g. 10 → 6 or 24 → 12), and the terms then bounce back and speed up, recognize the classic ×0.5 multiplier ladder.\n\nTest immediately: ×0.5, ×1, ×1.5, ×2, ×2.5, ×3 (either pure multiplication or with adjustments like +1, +2, +3, +4 or alternating +1, −1). A second dead giveaway in Banking Prelims/Mains is seeing a ".5" decimal sitting mid-series (like 8.5 or 17.5) surrounded by whole numbers — that almost guarantees a ×1.5 or ×2.5 step!',
      },
      {
        heading: '5. Alternating Up-Down Series',
        detail:
          'When terms swing up, down, up, down (zigzag shape), testing a single rising gap wastes time. Two distinct mechanisms produce zigzags, and you should check both in 10 seconds.\n\nType A (single alternating sign rule): consecutive gaps switch signs (+2, −4, +6, −8, or +1², −2², +3², −4²). Type B (two interleaved series): cover every other term and read positions 1, 3, 5, 7 independently, then positions 2, 4, 6, 8 independently — often each sub-series is a super simple AP or GP! Check which rule stays simpler and fits every single term.',
      },
      {
        heading: '6. Wrong Number Series — Right-to-Left 2-Link Rule',
        detail:
          'Wrong Number Series eats more time than any other Prelims topic because a single bad term poisons TWO adjacent gaps (before it and after it). Scanning left-to-right can trap you at the tiny numbers where multiple patterns fit.\n\nProcedure: start from the BIG right end, where ratios (like ×2 or ×3) stand out unmistakably. Find the candidate replacement value that fixes the gap BEFORE it, then ALWAYS verify that the SAME replacement fixes the gap AFTER it! Watch the boundary edge case: if only the very FIRST or very LAST term breaks the chain, it corrupts just 1 gap.',
      },
      {
        heading: '7. Mains Multi-Series & Quadratic-Fed Series',
        detail:
          'Modern SBI PO Mains and RBI Grade A wrap an ordinary series inside a tiny algebra clue — giving a quadratic equation whose root equals "a", or telling you "p is the smallest even prime", and writing terms as a², 5a+2, (a+4)².\n\nDo not panic at the symbols! Step 1: solve the side clue first to lock the exact number (remember positive/prime constraints). Step 2: substitute immediately so every algebraic term turns into a plain integer. Step 3: solve the resulting baby series normally, and double-check the exact term number asked (e.g. 6th vs 7th term — off-by-one costs the whole mark!).',
      },
    ],
    workedExample: {
      label: 'Example 1 · Wrong Number Series (Swapped n² + 1 Gaps)',
      problem: 'Find the wrong term: 12, 17, 27, 44, 70, 120, 157',
      steps: [
        'Write consecutive gaps: 17−12 = +5, 27−17 = +10, 44−27 = +17, 70−44 = +26, 120−70 = +50, 157−120 = +37.',
        'Spot n² + 1: 5 (2²+1), 10 (3²+1), 17 (4²+1), 26 (5²+1).',
        'Next gap MUST be 6² + 1 = +37 (NOT +50!).',
        'Replace 120 with 70 + 37 = 107. Verify next gap: 107 + (7² + 1) = 107 + 50 = 157 ✓ (both links fixed!).',
      ],
      answer: '120 (should be 107)',
    },
    extraExamples: [
      {
        label: 'Example 2 · Mains Half-Step Dip With .5 Decimal',
        problem: 'Find Y: 10, 6, 5, 8.5, 16, Y',
        steps: [
          'Dip from 10 to 6 + decimal 8.5 screams ×0.5, ×1, ×1.5, ×2, ×2.5!',
          'Check 10 × 0.5 + 1 = 6.',
          'Check 6 × 1 − 1 = 5.',
          'Check 5 × 1.5 + 1 = 8.5.',
          'Check 8.5 × 2 − 1 = 16.',
          'Apply alternating +1: Y = 16 × 2.5 + 1 = 40 + 1 = 41!',
        ],
        answer: '41',
      },
      {
        label: 'Example 3 · Fractional Gap Ratio Working Backwards (SBI Mains)',
        problem: 'Find a: a, b, 102, 104, 107, 113, 128, 173',
        steps: [
          'Compute known gaps from 102 rightwards: +2, +3, +6, +15, +45.',
          'Check ratios between gaps: 2→3 (×1.5), 3→6 (×2), 6→15 (×2.5), 15→45 (×3)!',
          'Step backwards: before +2 (÷1) = +2 → b = 102 − 2 = 100.',
          'Step back again (÷0.5) = +4 → a = 100 − 4 = 96!',
        ],
        answer: 'a = 96 (b = 100)',
      },
    ],
    shortcut: 'Memorize the gap triplet (2, 12, 36, 80, 150) = n³ + n² and (2, 3, 6, 15, 45) = ×1.5, ×2, ×2.5, ×3 — they repeat across SBI PO Mains!',
    commonTrap: 'Staring at a Wrong Number Series for 90 seconds out of ego, or assuming 9 is prime inside prime gaps.',
    whenToSkip: 'STRICT 35-second cap on any Wrong Number Series! If two sweeps show no pattern, hit Skip immediately — never sacrifice 3 easy DI questions for 1 stubborn series.',
    remember: 'Slow = subtract. Dip = ×0.5. Steep = multiply. Wrong middle term = fix 2 links (1 if end) or skip at 35s.',
  },
  {
    id: 'q-quadratic',
    subject: 'quant',
    unit: 'Algebra & Series',
    order: 8,
    title: 'Quadratic Equations & Sign Shortcuts',
    tagline: 'Solve root comparisons in 3–8 seconds with zero messy decimals',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains'],
    practiceTopicId: 'quadratic',
    whyItMatters:
      'Quadratic Equations is the fastest 5-mark gift in RBI Grade A and SBI PO Prelims — a trained candidate clears all 5 in under 60–90 seconds! And in Mains, quadratic root properties (Vieta’s formulas) feed straight into DI and Number Series.',
    simpleIdea:
      'In ax² + bx + c = 0, you look for two numbers that MULTIPLY to (a × c) and ADD to b — then flip both signs to get the true roots. Because sign-flipping is 100% predictable, you don’t even need to solve the numbers when signs alone tell you which variable is bigger!\n\nThink of the Sign Table as a radar screen: if one equation produces (+, +) and the other produces (−, −), x > y is instantly proven in 0.5 seconds. If BOTH equations have constant term c < 0, each has one positive and one negative root — they ALWAYS crisscross each other, so the answer is instant CND (No Relation)!',
    rules: [
      {
        heading: '1. Complete 4-Row Sign Table (Equation → Roots)',
        detail:
          'When written in standard form ax² + bx + c = 0 with a > 0 (if a < 0, multiply the whole equation by −1 FIRST!), the signs of (b, c) lock the exact signs of both real roots before you factor a single digit.\n\n(+, +) → (−, −) [both negative] | (−, +) → (+, +) [both positive] | (+, −) → (−big, +small) | (−, −) → (+big, −small). Why? Because product = c/a and sum = −b/a! Remember: always put the larger magnitude number first when factoring (e.g. for x² + 5x − 24 = 0, split 24 into 8 and 3, then write −8 and +3).',
      },
      {
        heading: '2. Instant CND Shortcut (Both c < 0)',
        detail:
          'Assuming standard form with a₁ > 0 and a₂ > 0 (more generally, a₁·c₁ < 0 and a₂·c₂ < 0), any real quadratic with a negative constant term c has root product c/a < 0 — which forces one strictly positive root and one strictly negative root.\n\nCompare any two pairs (+, −) and (+, −): x’s positive root beats y’s negative root (x > y), while x’s negative root loses to y’s positive root (x < y). Both > and < happen simultaneously, so the answer is INSTANT "No relation / CND" in 1 second — never waste time factoring large constants once you confirm both a·c < 0!',
      },
      {
        heading: '3. Leading Coefficient Cross-Multiply (Zero Decimals!)',
        detail:
          'To compare roots of a₁x² + b₁x + c₁ = 0 and a₂y² + b₂y + c₂ = 0 (with a₁, a₂ > 0), you normally divide x’s split factors by a₁ and y’s split factors by a₂, creating ugly fractions like 5/2 vs 12/5. Multiplying BOTH sets by the positive number (a₁ × a₂) preserves every inequality direction!\n\nProcedure: factor (a₁·c₁) into raw split pair (r₁, r₂) and apply signs; multiply raw x by a₂ only. Factor (a₂·c₂) into (s₁, s₂) and apply signs; multiply raw y by a₁ only. Clean integers every time! Trap: make sure a₁ and a₂ are both positive before cross-multiplying.',
      },
      {
        heading: '4. Vieta’s Formulas (Mains Superpower)',
        detail:
          'For any quadratic ax² + bx + c = 0 (a ≠ 0) with roots α and β, you do NOT need to calculate α or β separately to find their sum or product: Sum (α + β) = −b ÷ a, and Product (α × β) = c ÷ a.\n\nSBI PO Mains loves pairing Vieta’s formulas with identities like α² + β² = (α + β)² − 2αβ, (α − β)² = (α + β)² − 4αβ, or finding a missing parameter k when one root is double the other (α, 2α). Double-check the negative sign on −b/a — forgetting it when b is negative is the #1 careless error.',
      },
      {
        heading: '5. Tie-Boundary Rule (> vs ≥)',
        detail:
          'Never stop after comparing just the largest roots! Write the two root sets side by side and test ALL 4 combinations: (x₁ vs y₁), (x₁ vs y₂), (x₂ vs y₁), and (x₂ vs y₂).\n\nDecision rule: all 4 say > ⇒ x > y. Mix of > and = (even ONE single tie!) ⇒ x ≥ y. All 4 say < ⇒ x < y. Mix of < and = ⇒ x ≤ y. All equal (e.g. both roots identical) ⇒ x = y. ANY mix of > and < ⇒ CND (No relation). Picking x > y when one root ties at 4 = 4 is the single most common Prelims slip in Quadratics!',
      },
      {
        heading: '6. Linear vs Square vs √ Trap',
        detail:
          'Three tiny symbols generate wildly different root sets — read the exponent and radical carefully before writing answers! First, x² = 16 has even power, giving TWO roots: +4 and −4. Second, y = √16 uses the principal radical symbol, giving +4 ONLY (never −4!).\n\nThird, z³ = 64 or z³ = −64 has odd power, keeping the original sign and giving ONLY one real root (+4 or −4 respectively). Thus x² = 16 vs y = √16 gives x ≤ y (NOT x = y!), and x² = 16 vs z³ = 64 also gives x ≤ z. Also check linear equations like 3x + 5 = 17 (single root only).',
      },
      {
        heading: '7. Common Root / Prime Coefficient Mains Trick',
        detail:
          'Before running big factor hunts in SBI PO Mains or when coefficients are primes/unknowns, run two 1-second root checks on ax² + bx + c = 0. Test 1: if a + b + c = 0, then x = +1 is GUARANTEED to be a root (and the second root is immediately c/a!).\n\nTest 2: if a + c = b (equivalently a − b + c = 0), then x = −1 is GUARANTEED to be a root (and the second root is immediately −c/a!). Checking ±1 collapses ugly equations like 5x² − 9x + 4 = 0 or 17x² + 48x + 31 = 0 in 2 seconds flat, leaving zero guesswork.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Cross-Multiply Without Decimals',
      problem: 'Compare: I. 2x² − 11x + 15 = 0   II. 3y² − 11y + 10 = 0',
      steps: [
        'Both have (−, +) signs → both root pairs are (+, +).',
        'Eq I: split 2 × 15 = 30 into 6 and 5 (sum 11) → raw x = (6, 5).',
        'Eq II: split 3 × 10 = 30 into 6 and 5 (sum 11) → raw y = (6, 5).',
        'Cross-multiply: scale raw x by a₂ (3) → (18, 15). Scale raw y by a₁ (2) → (12, 10).',
        'Compare all 4 pairs: 18>12, 18>10, 15>12, 15>10 → x > y!',
      ],
      answer: 'x > y',
    },
    extraExamples: [
      {
        label: 'Example 2 · Vieta’s Sum Cancels Unknowns (SBI PO Mains)',
        problem: 'Eq I: x² − 7x + t = 0 has roots (p, q). Eq II: y² − 4y + (t − 9) = 0 has roots (p, q − p). Find (t − 8)^q.',
        steps: [
          'In Eq II, add the two roots: p + (q − p) = q! From −b/a, sum = 4 → q = 4 instantly!',
          'In Eq I, sum of roots p + q = 7 → p = 7 − 4 = 3.',
          'Product of roots in Eq I: t = p × q = 3 × 4 = 12.',
          'Plug in: (t − 8)^q = (12 − 8)⁴ = 4⁴ = 256!',
        ],
        answer: '256',
      },
      {
        label: 'Example 3 · Equal-Root & Instant CND Check',
        problem: '(a) x² − 5x + 6 = 0 vs y² − 9y + 18 = 0.   (b) 5x² + 12x − 17 = 0 vs 3y² − 8y − 11 = 0.',
        steps: [
          '(a) x = (2, 3), y = (3, 6). Compare: 2<3, 2<6, 3=3, 3<6 → x ≤ y (note the tie at 3!).',
          '(b) Check both constant signs: c₁ = −17 < 0 AND c₂ = −11 < 0 → INSTANT CND without factoring!',
        ],
        answer: '(a) x ≤ y   |   (b) CND',
      },
    ],
    shortcut: 'Before picking up your pen on any Quadratic comparison: (1) Check both c < 0 (CND!). (2) Check (+,+) vs (−,+) (instant y > x!). Only factor when signs actually overlap.',
    commonTrap: 'Forgetting to scale by leading coefficient a, writing x > y instead of x ≥ y on a tied root, or missing that x² = 25 gives −5 too!',
    whenToSkip: 'Never skip Prelims Quadratics — clear all 5 first! Only skip a Mains factor question if giant 4-digit constants force >45s trial factoring.',
    remember: 'Both c < 0 → CND. Cross-multiply a₁ & a₂. Tied root turns > into ≥.',
  },
  {
    id: 'q-data-sufficiency',
    subject: 'quant',
    unit: 'Algebra & Series',
    order: 9,
    title: 'Data Sufficiency (2 & 3 Statements)',
    tagline: 'Test uniqueness strictly in isolation — never leak clues across statements',
    examTags: ['RBI', 'SBI Mains'],
    practiceTopicId: 'mains-ds-qty',
    whyItMatters:
      'Data Sufficiency is the #1 smart-selection weapon in SBI PO Mains and RBI Grade A. Because you do NOT need to finish ugly final multiplications, DS gives higher marks-per-minute than heavy arithmetic — IF you obey the isolation rule.',
    simpleIdea:
      'Imagine you are a detective testing two separate witness folders: Folder I and Folder II. First open Folder I alone and ask: "Does this guarantee ONE single exact answer?" Now CLOSE Folder I and wipe it completely from your memory! Open Folder II alone and ask the exact same question.\n\nMost students fail DS by accidently keeping a clue from Folder I in their head while reading Folder II (making them falsely think "II alone works!"). Remember: only combine I + II if BOTH fail individually.',
    rules: [
      {
        heading: '1. Sacred Isolation Checklist',
        detail:
          'Data Sufficiency tests logical discipline more than math. Human memory naturally leaks clues from Statement I into Statement II, causing false "II alone works" errors in RBI Grade A and SBI PO Mains.\n\nStrict checklist: (1) Read the question stem alone and write down what exact quantity or Yes/No you need. (2) Test I completely alone; mark ✓ or ✗. (3) Mentally ERASE I completely and test II alone; mark ✓ or ✗. (4) For 3-statement Mains DS, erase I & II and test III alone. (5) Combine pairs (I+II, I+III, II+III) ONLY from statements that failed alone, and test all 3 only if every pair fails.',
      },
      {
        heading: '2. Unique Answer Requirement',
        detail:
          'For a value question ("Find x" or "What is the profit?"), "sufficient" strictly means ONE single exact numerical value — never a range, never two possibilities like x = +5 or −5, and never "depends on k". If Statement II yields x² = 25 with no sign hint, it fails.\n\nImportant real-world exception: quantities like age, distance, side length, principal, count of people, or cost price must be positive (and counts must be non-negative integers!). Those implicit rules let you discard negative roots (or fractional people) and lock a unique answer — always check physical meaning before marking ✗.',
      },
      {
        heading: '3. Yes/No Sufficiency Rule',
        detail:
          'In Yes/No questions ("Is x > 10?" or "Is m even?"), students frequently confuse "No" with "Not sufficient" — that is completely wrong! "Sufficient" means the statement gives ONE definite, unchanging answer every single time.\n\nAlways "Yes" = SUFFICIENT. Always "No" (e.g. m is always 7, so "Is m even?" is definitely No!) = SUFFICIENT. "Sometimes Yes, sometimes No" (e.g. m = 6 gives Yes, m = 7 gives No) = NOT sufficient. Test two extreme valid cases whenever you suspect ambiguity: if one says Yes and another says No, stop immediately and mark ✗.',
      },
      {
        heading: '4. Ratio + Real Anchor Rule',
        detail:
          'Ratios and percentages (such as A : B = 3 : 4, L = 1.25B, or "20% more than B") fix only the PROPORTIONS or SHAPE — you can double every quantity and the ratio still holds! Therefore, pure ratios/percentages alone can NEVER yield an absolute answer in ₹, metres, kg, years, or count of items.\n\nRule: to find an absolute value, you need at least ONE real-unit anchor (a sum, difference, area, perimeter, or single known value) alongside the ratio. Exception: if the question ITSELF asks only for a ratio, %, or angle, then ratios alone ARE sufficient!',
      },
      {
        heading: '5. Stop Early — Never Over-Compute',
        detail:
          'Data Sufficiency gives zero bonus marks for calculating the final ugly number — you only decide IF the answer can be uniquely determined. Wasting 30 seconds dividing 324 ÷ 0.18 or solving 4-digit compound interest destroys your section pacing.\n\nThe instant you verify "1 linear equation in 1 unknown" (like 0.18 × CP = 324) or "known P, R, T in SI formula", STOP and mark Sufficient! Watch the only warning case where early stopping backfires: hidden cancellations (e.g. 2x + 4y = 10 and 4x + 8y = 20 look like 2 equations, yet the second is just ×2 of the first!), or quadratics giving 2 positive roots.',
      },
      {
        heading: '6. Redundant Statement Check (3-Statement Mains)',
        detail:
          'In 3-statement SBI PO Mains DS, examiners often plant a decoy option "All three statements I, II and III together are required" when one statement merely repeats information already tucked inside another statement!\n\nBefore ticking "All three", ask: "If I cover Statement II with my thumb, does I + III still lock every single variable?" Example: Statement II says "loan runs 5 years", while Statement III says "₹4,000 repaid after 3 years and balance 2 years later" — since 3 + 2 = 5 already, Statement II adds zero new data! Drop redundant statements and choose the minimal sufficient set.',
      },
      {
        heading: '7. "Either I or II" Verification',
        detail:
          'When Statement I alone marks ✓ AND Statement II alone marks ✓ (remembering you wiped I before testing II!), NEVER tick "Both I and II are required" — the correct answer is "Either I alone or II alone is sufficient", because you only need one of them to reach a unique answer.\n\nOn well-formed Banking DS items, both independent statements point to the same numeric answer (a handy sanity check if you ever suspect a misread). In 3-statement DS, watch the combo phrasing "II together with either I or III" when one statement is mandatory and either of the other two finishes the job.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Ratio Alone vs Ratio + Size (SBI PO Mains)',
      problem: 'Find the area of rectangle ABCD.  I. Perimeter = 4.5 × breadth.  II. L² − B² = 5.4 × breadth.',
      steps: [
        'Test I alone: 2(L + B) = 4.5B → L + B = 2.25B → L = 1.25B. Only a ratio (infinite rectangles!) → NOT sufficient.',
        'Wipe I! Test II alone: L² − B² = 5.4B. Two unknowns (L and B), one equation → NOT sufficient.',
        'Combine I + II: plug L = 1.25B into II → (1.5625 − 1)B² = 5.4B → 0.5625B² = 5.4B → B = 9.6, L = 12 → unique area! Sufficient together.',
      ],
      answer: 'Both I and II together are needed',
    },
    extraExamples: [
      {
        label: 'Example 2 · 3-Statement Mains DS (Redundant Statement Trap)',
        problem: 'Total amount repaid on a bank loan?  I. Loan = ₹7,000 at 5% p.a. SI.  II. Plans to repay over 5 years.  III. Paid ₹3,000 after 3 yrs, cleared balance 2 yrs later.',
        steps: [
          'Test I alone: has P & R, missing time/payments → NO.',
          'Test II alone: no P, no R → NO. Test III alone: missing P & R → NO.',
          'Check I + III: P=₹7,000, R=5%, ₹3,000 paid at year 3, balance cleared at year 3+2=5! Every number is locked → Sufficient!',
          'II ("5 years") adds zero new info — already inside III! So I & III only (NOT all three).',
        ],
        answer: 'Statements I and III together',
      },
    ],
    shortcut: 'Watch for the phrase "either I or II" in 3-statement Mains DS when two shapes are involved (e.g. Cube needs II; Cuboid can be solved by I OR III → II + either I or III)!',
    commonTrap: 'Forgetting to erase Statement I before checking II, accepting ±x as unique, or choosing "All three needed" when one statement is completely redundant.',
    whenToSkip: 'Always attempt short DS in Round 1/2! Skip only if a single DS question drags in a huge 6-line multi-person caselet.',
    remember: 'I alone → erase memory → II alone → combine last. Never leak clues.',
  },
  {
    id: 'q-quantity-compare',
    subject: 'quant',
    unit: 'Algebra & Series',
    order: 10,
    title: 'Quantity I vs Quantity II (Q1 vs Q2)',
    tagline: 'Beat sign flips, fractions between 0–1 & negative-product traps',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains'],
    practiceTopicId: 'mains-ds-qty',
    whyItMatters:
      'Q1 vs Q2 looks easy — solve two mini-problems and compare! That is exactly why examiners hide sneaky edge cases (negatives, decimals between 0 and 1, or even-count negative products) to catch careless students rushing at full speed.',
    simpleIdea:
      'Most people live in a "positive whole number world" (they instinctively test x = 2 or a = 10). SBI PO Mains ruthlessly punishes that habit! A single negative sign flips inequalities backwards (−9 is GREATER than −10!), and a tiny fraction like 0.5 shrinks when squared (0.5² = 0.25) yet explodes when inverted (1 ÷ 0.5 = 2).\n\nAlways compare ONLY the pure numerical values (even when Q1 is speed in km/h and Q2 is time in hours) unless the problem explicitly restricts units.',
    rules: [
      {
        heading: '1. The Mandatory 4-Number Stress Test',
        detail:
          'Most candidates instinctively test x = 2 or x = 5 and miss sign/fraction reversals hiding in other zones of the number line. Whenever a Q1 vs Q2 prompt gives NO restriction (or merely says "real number" / "x ≠ 0"), divide the number line into 4 zones before locking >, <, or =.\n\nMandatory test values: x = −2 (big negative), x = −0.5 (negative fraction), x = +0.5 (positive fraction), and x = +2 (big positive) — plus 0, −1, and +1 if allowed! If ANY two valid plugs give opposite symbols (say > and <), stop immediately and mark CND (No relation). Read words like "natural", "integer", or "positive" twice!',
      },
      {
        heading: '2. Sign-Flip Rule for Inequalities',
        detail:
          'A fraction less than 1 shrinks a positive number, yet it makes a negative number LESS negative — which is GREATER on the number line (remember −9 sits to the right of −10, so −9 > −10!). The exact same flip happens when multiplying or dividing both sides of an inequality by a negative number.\n\nClassic Mains trap: x = 0.9a with no sign given! For a = +10, x = 9 < 10 (Q1 < Q2); for a = −10, x = −9 > −10 (Q1 > Q2); for a = 0, x = 0 = 0. Because opposite signs reverse the direction, any equation of the form x = k·a (k ≠ 1, no sign limit) yields instant CND!',
      },
      {
        heading: '3. Fraction Behavior (0 < x < 1)',
        detail:
          'Normal intuition says "squaring makes numbers bigger, square-rooting makes them smaller". Between 0 and 1, EVERY single instinct flips completely backwards! Multiplying a fraction by itself takes a piece of a piece, shrinking it further toward 0, while dividing by a tiny fraction explodes upward.\n\nRank order for ANY x in (0, 1) — verify with x = 0.5: x³ (0.125) < x² (0.25) < x (0.5) < √x (≈0.707) < 1 < 1/x (2). Also memorize the negative-fraction flip for −1 < x < 0 — verify with x = −0.5: x² (0.25) > 0 > x³ (−0.125) > x (−0.5)! Check both zones whenever x² vs x³ appears.',
      },
      {
        heading: '4. Negative × Negative Explosion (Mains Classic!)',
        detail:
          'When maximizing a product (like p × q × r) with a fixed sum, students automatically split the sum equally into positive numbers (e.g. 5 × 5 × 5 = 125). SBI PO Mains breaks that reflex by sneaking a lower bound such as "integers ≥ −10" into the prompt.\n\nWhy it explodes: picking an EVEN count of large negatives (two negatives: −10 and −10) turns their product hugely POSITIVE (+100), AND forces the remaining positive number WAY higher (+35 instead of +5) to keep the fixed sum! Result: (−10)×(−10)×35 = +3,500, crushing 125. Always check if an even count of extreme negatives is allowed!',
      },
      {
        heading: '5. Compare Numeric Values Only',
        detail:
          'In Banking Prelims and Mains Q1/Q2 sets, Quantity I might be a speed (say 40 km/h), a cost (₹40), or a percentage (40%), while Quantity II is a time (40 hours) or a length (40 m). Students often hesitate and wrongly tick "CND — different units cannot be compared".\n\nExam convention: compare the pure numeric magnitudes directly (40 vs 40 ⇒ Q1 = Q2; 4.5 km/h vs 4 hrs ⇒ 4.5 > 4 ⇒ Q1 > Q2). Only convert units when the prompt asks you to compare two quantities OF the same physical type explicitly expressed in mismatched units (e.g. Q1 in m/s vs Q2 in km/h for speed).',
      },
      {
        heading: '6. Shortcut Substitution',
        detail:
          'When Q1 and Q2 are messy algebraic expressions like (x + y)² − 4xy vs (x − y)² + 1, expanding everything carefully works — but plugging smart, small numbers (0, 1, −1, 2) eliminates wrong options in 5 seconds flat.\n\nTwo golden rules for substitution: (1) Always test at least 2–3 DIFFERENT values (including a negative or 0!) — plugging catches a contradiction (CND) in 1 step, yet one single agreeing plug NEVER proves "always >" or "always =". (2) If the same answer holds across 3 diverse plugs, do a 3-second mental algebra check (e.g. Q1 − Q2 = +1) to seal 100% certainty.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Negative Product Explosion (SBI PO Mains)',
      problem: 'If p + q + r = 15, compare Q1: max(pqr) for positive integers   vs   Q2: max(pqr) for integers ≥ −10.',
      steps: [
        'Q1 (all positive): to maximize product of fixed sum, make numbers equal → 5 × 5 × 5 = 125.',
        'Q2 (allows ≥ −10): remember Minus × Minus = PLUS! Pick TWO lowest negatives: p = −10, q = −10.',
        'To keep sum = 15, solve r = 15 − (−10) − (−10) = +35.',
        'Compute product: (−10) × (−10) × 35 = +3,500!',
        'Compare: 125 < 3,500 → Q1 < Q2!',
      ],
      answer: 'Q1 < Q2',
    },
    extraExamples: [
      {
        label: 'Example 2 · Sign-Flip CND Trap (SBI PO Mains)',
        problem: 'Given (4x − 3a) ÷ x = 2/3, compare Q1: x   vs   Q2: a.',
        steps: [
          'Cross-multiply: 3(4x − 3a) = 2x → 12x − 9a = 2x → 10x = 9a → x = 0.9a.',
          'Case 1 (a = +10): x = 9 → 9 < 10 (Q1 < Q2).',
          'Case 2 (a = −10): x = −9 → −9 > −10 (Q1 > Q2!).',
          'Opposite signs flip the comparison → No definite relation (CND)!',
        ],
        answer: 'CND (No relation)',
      },
    ],
    shortcut: 'Read the inequality constraint word-for-word! Words like "integers", "real numbers", "distinct", "≥ −10", and "positive" decide the entire answer.',
    commonTrap: 'Assuming "negative inputs make products smaller" (false for an even count of negatives!) or ignoring negative values in x = 0.9a.',
    whenToSkip: 'If Q1 and Q2 are both mini-arithmetic problems taking >35s each, skip one? Actually do easy Q1 first — if you see a quick sign trap, grab it in 10s!',
    remember: 'Always ask: "What if x is NEGATIVE or 0.5?" Even count of negatives = HUGE positive!',
  },
];
