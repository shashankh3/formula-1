import type { ConceptMasteryGuide } from './conceptMasteryTypes';

/**
 * Quant Part 1 mastery enrichment (Chapters 1–12):
 * Beginner-friendly mental hooks, Kaushik Mohanty (Career Definer) methods,
 * Slow-vs-Topper side-by-side comparisons, and 4-step mental blueprints.
 */
export const CONCEPT_MASTERY_QUANT_1: Record<string, ConceptMasteryGuide> = {
  'q-vbodmas-digitalsum': {
    intuitiveHook:
      'Think of a math line like traffic lights: a top bar and brackets jump the queue, "of" locks hands like a married couple before division, and equal signs (± or ÷×) simply drive left-to-right.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'One-Line Mental Merge & Factor Cancel',
      coreTrick:
        'Break the expression into independent "+" / "−" islands separated by plus and minus signs. Finish each island mentally in one gulp (converting "%" directly to fractions and cancelling divisors) so your rough sheet only holds 3 tiny numbers instead of 6 messy lines.',
      whenToUse:
        'When the expression has 3+ additive chunks with fractions, percentages, or big exact products.',
      quickSteps: [
        'Draw light slashes mentally between top-level "+" and "−" signs to isolate islands.',
        'Evaluate each island completely (keeping fractions un-multiplied so common factors cancel).',
        'Combine those tiny finished integers left-to-right, then sanity-check Unit Digit.',
      ],
    },
    comparison: {
      samplePrompt: 'Evaluate: 48 ÷ 6 of 2 + 25% of 160 − 18 + 12',
      normalSec: '~42s',
      normalWay: [
        'Reads left-to-right blindly or converts 25% to 25/100 × 160 = 4000/100 = 40.',
        'Does 48 ÷ 6 = 8 then × 2 = 16 (WRONG — skipped "of" priority!).',
        'Groups 18 + 12 = 30 instead of −18 + 12 = −6.',
      ],
      smartSec: '~9s',
      smartWay: [
        '3 islands: [48 ÷ 6 of 2] + [25% of 160] + [−18 + 12].',
        'Island 1: "6 of 2" = 12 → 48 ÷ 12 = 4.',
        'Island 2: 1/4 × 160 = 40  |  Island 3: −18 + 12 = −6.',
        'Merge: 4 + 40 − 6 = 38.',
      ],
      answer: '38',
      whyFaster: 'Splitting at top-level +/− signs protects order of operations and turns one scary line into 3 tiny mental sums.',
    },
    mentalBlueprint: [
      { label: 'Scan Bars & Brackets', hint: 'Solve vinculum, (), {}, [] inside-out' },
      { label: 'Glue "Of" First', hint: 'Bind a of b before any nearby ÷' },
      { label: 'Solve Islands', hint: 'Finish ÷/× chains strictly left → right' },
      { label: 'Last-Second Check', hint: 'Unit digit + DS (EXACT MCQs only!)' },
    ],
  },
  'q-approximation': {
    intuitiveHook:
      'Approximation is weighing apples on a balance scale: look how far apart the options sit first, then tilt one side slightly up and the other slightly down when multiplying so errors cancel out.',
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
        'Round base to a clean multiple of that fraction’s denominator and solve mentally.',
      ],
    },
    comparison: {
      samplePrompt: 'Approximate: 37.54% of 479.8 + 16.65% of 359.7',
      normalSec: '~55s',
      normalWay: [
        'Rounds 37.54% to 38% and multiplies 38 × 480 ÷ 100 = 182.4.',
        'Rounds 16.65% to 17% and multiplies 17 × 360 ÷ 100 = 61.2.',
        'Adds 182.4 + 61.2 = 243.6 (risks landing on decoy 245 instead of 240!).',
      ],
      smartSec: '~8s',
      smartWay: [
        'Snap straight to fractions: 37.54% ≈ 3/8 and 16.65% ≈ 1/6.',
        'Clean bases: 479.8 ≈ 480 and 359.7 ≈ 360.',
        '3/8 × 480 = 180  |  1/6 × 360 = 60.',
        'Add: 180 + 60 = 240 (exact is 240.01!).',
      ],
      answer: '240',
      whyFaster: 'Fraction snapping eliminates two 2-digit multiplications AND stays within 0.01 of the true answer.',
    },
    mentalBlueprint: [
      { label: 'Check Option Gap', hint: 'Wide gap = bold round; tight = track ↑↓' },
      { label: 'Snap Famous %', hint: '12.5→1/8, 14.3→1/7, 16.7→1/6, 37.5→3/8' },
      { label: 'Balance Nudges', hint: '× opposite ways · ÷ same way' },
      { label: 'No Digital Sum', hint: 'Verify mentally with reverse multiply' },
    ],
  },
  'q-pct-fractions': {
    intuitiveHook:
      'A percentage is just a nickname for a fraction out of 100 — 16⅔% (16.67%) is literally one slice of a 6-slice pizza. And whenever a percentage looks awkward, you can legally swap A% of B into B% of A!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Ratio Scaling From Fraction Families',
      coreTrick:
        'Convert every "% more / % less" immediately into a tiny integer pair: "28.57% more" = +2/7 means Old : New = 7 : 9. Once you live in small whole-number ratios, you avoid decimals, 100s, and multi-step formulas across the entire Arithmetic paper.',
      whenToUse:
        'In word problems linking two salaries, prices, marks, or successive percentage changes.',
      quickSteps: [
        'Turn the % into a reduced fraction a/b (denominator b is always the OLD base).',
        'Write Old : New as b : (b + a) for increase, or b : (b − a) for decrease.',
        'Scale directly: (Given value ÷ its ratio part) × required ratio part.',
      ],
    },
    comparison: {
      samplePrompt: 'A’s income is 14²/₇% (14.29%) more than B’s. If A earns ₹3,200, find B’s income.',
      normalSec: '~48s',
      normalWay: [
        'Lets B = x and sets x + (14.29/100)x = 3,200.',
        'Writes 114.29x = 320,000.',
        'Divides 320,000 ÷ 114.29 clumsily on rough paper.',
      ],
      smartSec: '~6s',
      smartWay: [
        '14²/₇% = 1/7 → B is 7 parts, A is 7 + 1 = 8 parts (B : A = 7 : 8).',
        'Given A = 3,200 (8 parts) → 1 part = 3,200 ÷ 8 = ₹400.',
        'B = 7 × ₹400 = ₹2,800.',
      ],
      answer: '₹2,800',
      whyFaster: 'Converting 14²/₇% to 1/7 collapses ugly decimal division into 32 ÷ 8 × 7.',
    },
    mentalBlueprint: [
      { label: 'Spot the Base', hint: 'Word right after "of" or "than" = bottom' },
      { label: 'Fraction or Split', hint: 'Famous → 1/n; odd → 50/10/5/1% chunks' },
      { label: 'Try the Swap', hint: 'Check if B% of A is cleaner than A% of B' },
      { label: 'Watch pp vs %', hint: '20%→25% = +5 pp, +25% relative growth' },
    ],
  },
  'q-squares-cubes-roots': {
    intuitiveHook:
      'Think of squares 1–30 and cubes 1–15 as your math vocabulary — like reading whole words instead of spelling letter-by-letter. For cube roots, only two cheeky pairs swap last digits: 2↔8 and 3↔7!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Base-50/100 Anchor + Instant Power Recognition',
      coreTrick:
        'Anchor every square mentally around 25, 50, or 100 — and treat √x² vs √16 as two separate ideas. When hunting large square roots inside DI/Approx, lock the tens digit range first (e.g. 50² = 2,500, 60² = 3,600) and check the last digit + midpoint (55² = 3,025).',
      whenToUse:
        'Any square between 26²–125², perfect square/cube roots, and CI power factors like 1.07².',
      quickSteps: [
        'For 26–75: let d = |n − 50|. First part = (25 ± d); last 2 digits = d² (pad with 0 if <10, carry 1+ left if ≥100).',
        'For 76–125: let d = |n − 100|. First part = (n ± d); last 2 digits = d² (carry left if d ≥ 10).',
        'For ∛: flip ending digit (2↔8, 3↔7) to get UNITS digit; drop last 3 digits and pick largest cube ≤ left for TENS digit; combine both.',
      ],
    },
    comparison: {
      samplePrompt: 'Compute 47² + ∛12,167 mentally.',
      normalSec: '~50s',
      normalWay: [
        'Multiplies 47 × 47 digit-by-digit with carries = 2,209.',
        'Guesses 21³, 22³, 23³ by multiplying three times each.',
        'Adds 2,209 + 23 = 2,232.',
      ],
      smartSec: '~7s',
      smartWay: [
        '47² (d = 3 below 50): first part = 25 − 3 = 22; last 2 digits = 3² = 09 (pad 0 to make 2 digits) → join 22 & 09 = 2,209.',
        '∛12,167: ends in 7 → flip (3↔7, since 3³ = 27) gives units digit = 3. Drop last 3 digits (167) → left is 12. Since 2³ = 8 ≤ 12 < 27 = 3³, tens digit = 2. Combine tens (2) + units (3) = 23.',
        'Add: 2,209 + 23 = 2,232.',
      ],
      answer: '2,232',
      whyFaster: 'Base-50 splits the square into two tiny chunks (22 and 09), and the 3↔7 cube flip reads units (3) + tens (2) = 23 instantly.',
    },
    mentalBlueprint: [
      { label: 'Pick Nearest Base', hint: '50 (anchor 25) or 100 (anchor n±d)' },
      { label: 'Pad 2 Right Digits', hint: '47²: left 22, right 09 → 2,209' },
      { label: 'Cube Last-Digit Flip', hint: 'Only 2↔8 & 3↔7 swap; others stay' },
      { label: 'Lock √ Sign Rule', hint: 'x² = 16 → ±4 · √16 → +4 only' },
    ],
  },
  'q-number-system': {
    intuitiveHook:
      'Think of numbers like Lego bricks built out of prime blocks. Divisibility rules and factor pairs let you peek right inside any huge number without cracking it open by long division.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Prime Factorization & Min-Max Squeeze',
      coreTrick:
        'In Mains word puzzles ("product is 32", "max possible age"), list the exact valid factor pairs FIRST and check boundary words ("distinct", "strictly greater", "even"). To maximize one variable in a fixed sum, push every other variable to its absolute floor.',
      whenToUse:
        'Divisibility checks (3, 4, 8, 9, 11), remainder cycles, and Mains integer-constraint puzzles.',
      quickSteps: [
        'Convert big composite divisors into coprime chunks (72 = 8 × 9, 88 = 8 × 11).',
        'Test the easiest digit rule first (8 = last 3 digits, 9 = digit sum, 11 = alt diff).',
        'For max/min sums, enforce "distinct" before assigning floors (e.g. 1, 2, 3, not 1, 1, 1).',
      ],
    },
    comparison: {
      samplePrompt: 'If 5-digit number 47A8B is divisible by 72 and B is even, find max A + B.',
      normalSec: '~70s',
      normalWay: [
        'Tests values 47080, 47082, 47084… by dividing by 72 one by one.',
        'Misses a digit pair or forgets there are multiple valid B values.',
      ],
      smartSec: '~14s',
      smartWay: [
        'Split 72 = 8 × 9 (coprime!). Test 8 first on last 3 digits "A8B".',
        'For largest B, try B = 8 → "A88" ÷ 8 requires A even (0, 2, 4, 6, 8).',
        'Sum of digits = 4+7+A+8+8 = 27 + A → divisible by 9 gives A = 9 (odd, fails!) or A = 0 (A+B = 8).',
        'Check other even B: B = 2, 6 fail ÷4 (82, 86 not ÷4); B = 4 needs odd A for ÷8, but 23+A ÷9 gives A = 4 (even, fails!).',
        'B = 0 → "A80" ÷ 8 needs A even; 19+A ÷9 gives A = 8! Max A+B = 8 (from 0+8 or 8+0).',
      ],
      answer: '8  (valid pairs: A=0,B=8 and A=8,B=0)',
      whyFaster: 'Splitting 72 into 8 × 9 eliminates brute-force long division completely.',
    },
    mentalBlueprint: [
      { label: 'Split Coprime', hint: '72→8×9 · 88→8×11 · 36→4×9' },
      { label: 'Lock Tail Digits', hint: 'Check ÷2/4/5/8 first to fix the end' },
      { label: 'Apply Sum/Alt Rules', hint: 'Use ÷9 digit sum & ÷11 alt gap' },
      { label: 'Guard Strict Words', hint: 'Distinct? Non-zero? Even? < vs ≤?' },
    ],
  },
  'q-hcf-lcm-primes': {
    intuitiveHook:
      'HCF is the BIGGEST piece size both ropes cut into evenly (never bigger than the smaller rope). LCM is the FIRST moment two blinking lights flash together again (never smaller than the bigger number).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Ratio-Gap HCF & "Bigger-Multiple" LCM',
      coreTrick:
        'Skip prime-factor ladders for small numbers! For HCF, subtract the two numbers — HCF MUST divide their gap. For LCM, start at the BIGGEST number and test ×2, ×3, ×4 until every smaller number divides it cleanly.',
      whenToUse:
        'Finding LCM for Time & Work, bells/lights problems, and HCF/LCM ratio word questions.',
      quickSteps: [
        'HCF shortcut: check if |A − B| (or its simple factor) divides both A and B.',
        'LCM shortcut: take max number, multiply by missing prime factors of the others.',
        'For ratio a:b with HCF = h → Numbers are (ha, hb) and LCM = h × a × b.',
      ],
    },
    comparison: {
      samplePrompt: 'Two numbers are in ratio 3 : 5 with HCF = 14. Find their LCM.',
      normalSec: '~45s',
      normalWay: [
        'Computes numbers: 3 × 14 = 42 and 5 × 14 = 70.',
        'Applies HCF × LCM = Product → 14 × LCM = 42 × 70 = 2,940.',
        'Divides 2,940 ÷ 14 = 210.',
      ],
      smartSec: '~5s',
      smartWay: [
        'Direct formula: LCM = HCF × a × b (since 3 & 5 are coprime!).',
        'LCM = 14 × 3 × 5 = 14 × 15 = 210.',
      ],
      answer: '210',
      whyFaster: 'Skipping the intermediate product (2,940) keeps everything under mental multiplication range.',
    },
    mentalBlueprint: [
      { label: 'Know Direction', hint: 'HCF ≤ smallest · LCM ≥ largest' },
      { label: 'Use Gap / Multiples', hint: 'HCF divides gap; grow largest for LCM' },
      { label: 'Ratio Bridge', hint: 'LCM = HCF × a × b (coprime a, b)' },
      { label: 'Fraction Rule', hint: 'Asked word (HCF or LCM) stays on top' },
    ],
  },
  'q-number-series': {
    intuitiveHook:
      'Treat a series like a mountain trail: a gentle flat slope means someone is adding or subtracting; a sudden vertical cliff means multiplication is hiding; and a brief step-down halfway means "×0.5" just showed up!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Double-Gap Ladder & End-Ratio Estimate',
      coreTrick:
        'Check the ratio of the LAST two numbers first (roughly 1×, 2×, 3×, 4×?). That single glance tells you whether to take gaps or test multipliers. For Wrong Series, write all gaps in one neat row — a wrong middle term corrupts two adjacent gaps (1 gap if first/last).',
      whenToUse:
        'Missing and Wrong Number Series in Prelims & RBI Grade A.',
      quickSteps: [
        'Inspect last jump ratio: ~1×→diff/double-diff; ≥2×→× pattern; dip at step 2→×0.5.',
        'If first gap looks random, immediately write the 2nd row (double difference).',
        'Check classic decoys: n²±1, n³±n, primes (skip 9!), and alternating pairs.',
      ],
    },
    comparison: {
      samplePrompt: 'Spot the wrong term: 4, 5, 12, 40, 160, 805',
      normalSec: '~55s',
      normalWay: [
        'Subtracts gaps from left: +1, +7, +28, +120, +645 — looks completely random.',
        'Tries taking double differences (+6, +21, +92…) and wastes over a minute.',
      ],
      smartSec: '~12s',
      smartWay: [
        'Scan right end: 160 → 805 screams ×5 + 5! Test ×1+1, ×2+2, ×3+3, ×4+4, ×5+5.',
        '4×1+1 = 5 ✓  |  5×2+2 = 12 ✓  |  12×3+3 = 39 (NOT 40!).',
        'Verify neighbor link: 39×4+4 = 160 ✓  |  160×5+5 = 805 ✓ — both links around 40 broke!',
      ],
      answer: '40  (should be 39)',
      whyFaster: 'Reading the largest right-end jump exposes the multiplication rule immediately instead of wasting time on differences.',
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
      'Signs are a free cheat sheet before you factor a single number: reading the two signs right-to-left tells you both roots’ signs in half a second — and when both equations end in minus, they overlap immediately (CND)!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Prime-Factor Atom Regrouping',
      coreTrick:
        'When a × c feels huge (like 120, 216, or 360), never hunt factor pairs by guesswork. Split (a × c) into tiny prime atoms (2, 3, 5, 7) and regroup them into two numbers whose SUM (when c > 0) or DIFFERENCE (when c < 0) equals |b|!',
      whenToUse:
        'Whenever c ≥ 60 or a × c ≥ 100 stalls normal multiplication-table intuition.',
      quickSteps: [
        'Check signs right-to-left first (if both c < 0 → mark CND in 1 second!).',
        'Break (a × c) into prime factors and regroup into 2 clean parts matching |b|.',
        'Cross-multiply opposite leading coefficients (a₂·x vs a₁·y) instead of dividing.',
      ],
    },
    comparison: {
      samplePrompt: 'Compare: I. 2x² − 7x + 6 = 0   |   II. 3y² − 11y + 6 = 0',
      normalSec: '~55s',
      normalWay: [
        'Factors I into (2x − 3)(x − 2) = 0 → x = 1.5, 2.',
        'Factors II into (3y − 2)(y − 3) = 0 → y = 0.67, 3.',
        'Converts decimals and checks 4 pairs carefully.',
      ],
      smartSec: '~10s',
      smartWay: [
        'Signs (−, +) → both give (+, +). Raw roots: I (prod 12, sum 7) = (3, 4); II (prod 18, sum 11) = (2, 9).',
        'Cross-scale (zero decimals!): x × 3 = (9, 12)  |  y × 2 = (4, 18).',
        '9 sits strictly between 4 and 18 → CND instantly!',
      ],
      answer: 'CND (no relation)',
      whyFaster: 'Cross-multiplying leading coefficients eliminates all fractions and decimals in one step.',
    },
    mentalBlueprint: [
      { label: 'Read Signs First', hint: 'Both c < 0 → instant CND (1 sec!)' },
      { label: 'Factor With Primes', hint: 'c>0 sum = |b| · c<0 diff = |b|' },
      { label: 'Cross-Scale a₁, a₂', hint: 'Multiply x by a₂ and y by a₁' },
      { label: 'Check All 4 Pairs', hint: 'Watch ties turning > into ≥' },
    ],
  },
  'q-data-sufficiency': {
    intuitiveHook:
      'Think of Data Sufficiency as a judge asking "is there enough evidence to convict?", NOT "calculate the exact sentence to 2 decimal places!" Stop the instant you confirm ONE unique answer exists.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Zero-Leakage Equation Counting',
      coreTrick:
        'Before solving ugly arithmetic, count unknowns vs independent equations (remembering real-world locks like positive length or integer people). A ratio alone NEVER determines rupees — it always needs one real-unit anchor.',
      whenToUse:
        'Every 2-statement or 3-statement Data Sufficiency set in SBI PO Mains & RBI Grade A.',
      quickSteps: [
        'Read question stem & underline exact ask (value? Yes/No? unique ratio?).',
        'Test I alone; stop as soon as uniqueness is proven (or 2 valid answers break it).',
        'Wipe I completely from memory, test II alone, then combine ONLY if needed.',
      ],
    },
    comparison: {
      samplePrompt: 'What is the area of a circle?  I. Radius = 7 cm.  II. Circumference = 44 cm.',
      normalSec: '~45s',
      normalWay: [
        'Computes πr² = (22/7) × 49 = 154 cm² from I.',
        'Solves 2πr = 44 → r = 7 → computes 154 cm² again from II.',
      ],
      smartSec: '~6s',
      smartWay: [
        'I gives unique positive r → area is uniquely locked (STOP — don’t multiply!).',
        'II gives 2πr = 44 → unique positive r → area uniquely locked (STOP!).',
        'Each statement alone is sufficient!',
      ],
      answer: 'Either I or II alone is sufficient',
      whyFaster: 'Confirming uniqueness without doing full π arithmetic saves 35+ seconds per question.',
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
      'Quantity I vs II is a stress test, not a one-number demo. Never assume a mystery variable is a friendly positive integer like 2 — try negative numbers and tiny fractions to see if the winner flips!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: '4-Point Boundary Plug-In',
      coreTrick:
        'Test the 4 sneaky zones: (−2), (−0.5), (+0.5), (+2) — plus 0 if allowed! If Quantity I wins on +2 and loses on −2 (or +0.5), stop immediately and mark CND.',
      whenToUse:
        'Algebraic, ratio, or unrestricted-variable Q1 vs Q2 problems in SBI/IBPS Mains.',
      quickSteps: [
        'Scan restrictions first: positive? integer? non-zero? different?',
        'Cancel shared positive constants from both sides before computing.',
        'Run the 4-number stress test (−2, −0.5, +0.5, +2) when signs are open.',
      ],
    },
    comparison: {
      samplePrompt: 'Compare Q1: x² vs Q2: x  (given x is a real number, no sign restriction).',
      normalSec: '~30s',
      normalWay: [
        'Tests x = 2 → 4 > 2, tests x = 3 → 9 > 3, marks Q1 > Q2 (WRONG trap!).',
      ],
      smartSec: '~5s',
      smartWay: [
        'Test x = 2: x² (4) > x (2).',
        'Test x = 0.5: x² (0.25) < x (0.5) — flipped!',
        'Winner flips → CND (no relation)!',
      ],
      answer: 'CND (no relation)',
      whyFaster: 'Always checking the (0, 1) fraction zone catches the #1 Mains comparison trap immediately.',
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
      'A ratio is just a recipe card ("3 cups milk : 2 cups water"), never the actual bowl size. One-line unitary scaling and Cross-Multiplication let you solve Income, Ages, and Caselets without touching x or y!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'One-Line Unitary Scaling & Gap Equalizer',
      coreTrick:
        'Skip solving "let 1 unit = k" on a separate line! Write (Given Value ÷ Its Ratio Part) × Required Ratio Part in one clean gulp. When both sides shift equally (like ages or equal savings), simply equalize the gap between the ratios.',
      whenToUse:
        'All direct ratio word problems, 3-variable chains, and Caselet DI bridge links.',
      quickSteps: [
        'Merge A:B & B:C by making B equal to LCM of both B values.',
        'Equal change on both sides → equalize |A − B| and |C − D| gaps.',
        'Unequal changes S₁, S₂ → Cross-Multiply |AD−BC|u = |CS₂−DS₁| (plug in TOP row!).',
      ],
    },
    comparison: {
      samplePrompt: 'Income A:B = 5:3, Expense = 9:5. A saves ₹2,600, B saves ₹1,800. Find A’s income.',
      normalSec: '~75s',
      normalWay: [
        'Writes (5x − 2600) ÷ (3x − 1800) = 9 ÷ 5.',
        'Cross-expands: 25x − 13,000 = 27x − 16,200.',
        'Rearranges: 2x = 3,200 → x = 1,600 → A = 5(1,600) = ₹8,000.',
      ],
      smartSec: '~12s',
      smartWay: [
        'Top 5:3 | Mid 9:5 | Bottom 2,600 : 1,800 (same sign).',
        'Ratio cross: |25 − 27| = 2 units.',
        'Money cross: |9×1,800 − 5×2,600| = |16,200 − 13,000| = ₹3,200.',
        '2u = ₹3,200 → A (5u) = (3,200 ÷ 2) × 5 = ₹8,000.',
      ],
      answer: '₹8,000',
      whyFaster: 'Cross-multiplication jumps straight to "2 units = ₹3,200" with zero algebraic rearrangement.',
    },
    mentalBlueprint: [
      { label: 'Match Bridge Term', hint: 'Link A:B & B:C using LCM of B' },
      { label: 'Check Total Match', hint: 'Do ratio parts already divide the total?' },
      { label: 'Pick Equalizer vs Cross', hint: 'Same Δ → Gap · Different Δ → Cross' },
      { label: 'Plug Into TOP Row', hint: '1 unit always scales the INITIAL ratio' },
    ],
  },
  'q-averages-deviation': {
    intuitiveHook:
      'Think of Average as everyone pooling their extra pocket money and sharing evenly so all piles match. You never need to count the full ₹500 each friend already has — only measure the tiny leftovers!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Junior Satisfaction Method (JSM)',
      coreTrick:
        'When merging groups of different sizes (e.g. boys & girls, or sections), hand every single person the MINIMUM group average (the "junior" floor). Then gather only the surplus held by the bigger groups and divide that extra evenly across the SUM of all group ratios!',
      whenToUse:
        'Weighted averages, combined class pass %, mixed profit %, and multi-group DI comparisons.',
      quickSteps: [
        'Reduce group headcounts to simplest ratio (e.g. 20:10 → 2:1).',
        'Set baseline = smallest group average ("everyone gets the junior share").',
        'Add [Σ Extra × Group Ratio] ÷ (Sum of ALL Ratios) onto the baseline.',
      ],
    },
    comparison: {
      samplePrompt: '20 boys average 60% and 10 girls average 90%. Find the overall class average.',
      normalSec: '~42s',
      normalWay: [
        'Computes total boy marks: 20 × 60 = 1,200.',
        'Computes total girl marks: 10 × 90 = 900.',
        'Divides total: (1,200 + 900) ÷ 30 = 2,100 ÷ 30 = 70%.',
      ],
      smartSec: '~6s',
      smartWay: [
        'Ratio Boys : Girls = 2 : 1 (total = 3 parts).',
        'JSM baseline = 60%. Extra from girls = (90 − 60) × 1 = +30%.',
        'Share across 3 parts: 30 ÷ 3 = +10% → Overall = 60 + 10 = 70%!',
      ],
      answer: '70%',
      whyFaster: 'Zero negative signs and zero 4-digit sums — pure positive sharing across tiny ratio parts.',
    },
    mentalBlueprint: [
      { label: 'Pick Best Method', hint: 'Groups → JSM · Plain list → Shift Base' },
      { label: 'Cancel +/− Pairs', hint: 'Pair +4 with −4 before dividing' },
      { label: 'Weight Every Group', hint: 'Never ignore headcount ratios!' },
      { label: 'Join vs Replace', hint: 'Joins = (N+1)×Δ · Replaces = N×Δ' },
    ],
  },
};
