export interface RuleQuickExample {
  prompt: string;
  steps?: string;
  answer: string;
}

/**
 * Instant, single-glance examples shown right below every Quant Core Rule
 * in the web Library reader (24 chapters, 160 rules).
 */
export const QUANT_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  // 1. q-vbodmas-digitalsum (8)
  'q-vbodmas-digitalsum:0': {
    prompt: '12 − [8 − {6 − (4 − 2)}]',
    steps: 'Round: 4−2 = 2 → Curly: 6−2 = 4 → Square: 8−4 = 4 → 12−4',
    answer: '8',
  },
  'q-vbodmas-digitalsum:1': {
    prompt: 'Compare 36 ÷ 6 of 2  vs  36 ÷ 6 × 2',
    steps: 'With "of": 36 ÷ (6×2) = 36 ÷ 12 = 3 · With "×": (36 ÷ 6) × 2 = 6 × 2',
    answer: '3  vs  12',
  },
  'q-vbodmas-digitalsum:2': {
    prompt: '100 − 40 + 15',
    steps: 'Left-to-right: (100 − 40) + 15 = 60 + 15 (never 100 − 55)',
    answer: '75',
  },
  'q-vbodmas-digitalsum:3': {
    prompt: '12¾ + 7½ − 5¼',
    steps: 'Wholes: 12 + 7 − 5 = 14 · Fractions: 3/4 + 2/4 − 1/4 = 4/4 = 1',
    answer: '15',
  },
  'q-vbodmas-digitalsum:4': {
    prompt: 'Find Digital Sum of 5,427,183',
    steps: 'Cancel 9-pairs: (5+4), (2+7), (1+8) → remaining digit is 3',
    answer: 'DS = 3',
  },
  'q-vbodmas-digitalsum:5': {
    prompt: 'Digital Sum of 288 ÷ 4',
    steps: 'Multiply top & bottom by 7: (DS 9 × 7) ÷ 28(→1) = 9 ÷ 1',
    answer: 'DS = 9  (72 → 7+2 = 9)',
  },
  'q-vbodmas-digitalsum:6': {
    prompt: 'Check 65 − 16 using Digital Sum',
    steps: 'DS(65) = 2, DS(16) = 7 → 2 − 7 = −5 → add 9 → 4',
    answer: 'DS = 4  (49 → 4+9 = 13 → 4)',
  },
  'q-vbodmas-digitalsum:7': {
    prompt: '24.98 × 11.97 ≈ ?  (Approximation)',
    steps: 'Rounding breaks mod-9 remainder → compute directly: 25 × 12',
    answer: '300  (skip Digital Sum!)',
  },

  // 2. q-approximation (7)
  'q-approximation:0': {
    prompt: 'Round 24.89, 19.52, and 34.41',
    steps: '.89 ≥ .50 → 25 · .52 ≥ .50 → 20 · .41 < .50 → 34',
    answer: '25, 20, and 34',
  },
  'q-approximation:1': {
    prompt: '43.12 + 0.88  with options (42, 44, 46, 48)',
    steps: 'Tight gap of 2 → keep exact decimals: 43.12 + 0.88 = 44.00',
    answer: '44',
  },
  'q-approximation:2': {
    prompt: '19.6 × 14.3',
    steps: 'Round opposite ways: 20 (+0.4) × 14 (−0.3) = 280',
    answer: '≈ 280  (exact: 280.28)',
  },
  'q-approximation:3': {
    prompt: '398 ÷ 19.8',
    steps: 'Bump both UP together: 400 ÷ 20 = 20',
    answer: '≈ 20  (exact: 20.10)',
  },
  'q-approximation:4': {
    prompt: '16.65% of 360 + 12.48% of 400',
    steps: 'Snap to fractions: (1/6 × 360) + (1/8 × 400) = 60 + 50',
    answer: '110',
  },
  'q-approximation:5': {
    prompt: '√624.5 + √1,295.4',
    steps: 'Nearest squares: √625 = 25 and √1,296 = 36 → 25 + 36',
    answer: '≈ 61',
  },
  'q-approximation:6': {
    prompt: '149.8 × 9.1 (approx) vs Digital Sum',
    steps: 'Rounding changes mod-9 → just multiply 150 × 9 = 1,350',
    answer: '1,350  (exact: 1,363.18)',
  },

  // 3. q-pct-fractions (8)
  'q-pct-fractions:0': {
    prompt: 'Find 14.28% of 420 + 8.33% of 240',
    steps: 'Convert instantly: (1/7 × 420) + (1/12 × 240) = 60 + 20',
    answer: '80',
  },
  'q-pct-fractions:1': {
    prompt: 'Find 28.56% of 350 and 37.5% of 640',
    steps: '2/7 × 350 = 100 · 3/8 × 640 = 240',
    answer: '100  and  240',
  },
  'q-pct-fractions:2': {
    prompt: 'Find 137.5% of 64',
    steps: '137.5% = 100% + 37.5% = 1 + 3/8 = 11/8 → 11/8 × 64',
    answer: '88',
  },
  'q-pct-fractions:3': {
    prompt: 'Salary ₹48,000 rises by 4.166%. New salary?',
    steps: '4.166% = 1/24 → multiply by 25/24 → 48,000 ÷ 24 × 25',
    answer: '₹50,000',
  },
  'q-pct-fractions:4': {
    prompt: 'Find 37% of 600',
    steps: 'Split into 40% − 3% → 240 − 18',
    answer: '222',
  },
  'q-pct-fractions:5': {
    prompt: 'Find 84% of 12.5',
    steps: 'Swap to 12.5% of 84 → 1/8 of 84 = 84 ÷ 8',
    answer: '10.5',
  },
  'q-pct-fractions:6': {
    prompt: 'A = 125, B = 100. A is what % MORE than B, and B is what % LESS than A?',
    steps: 'More than B: 25 ÷ 100 = 25% · Less than A: 25 ÷ 125 = 20%',
    answer: '+25% more  vs  −20% less',
  },
  'q-pct-fractions:7': {
    prompt: 'Share moves from 20% to 25%. Find pp change vs % growth.',
    steps: 'Gap = 25 − 20 = +5 pp · Growth = (5 ÷ 20) × 100 = +25%',
    answer: '+5 pp  vs  +25% growth',
  },

  // 4. q-squares-cubes-roots (7)
  'q-squares-cubes-roots:0': {
    prompt: 'Find 47² and 62²',
    steps: '47²: (25−3)|09 = 2209 · 62²: (25+12)|144 → carry 1 → 3844',
    answer: '2,209  and  3,844',
  },
  'q-squares-cubes-roots:1': {
    prompt: 'Find 96² and 107²',
    steps: '96²: (96−4)|4² = 9216 · 107²: (107+7)|7² = 11449',
    answer: '9,216  and  11,449',
  },
  'q-squares-cubes-roots:2': {
    prompt: 'Find 75² and 115²',
    steps: '75²: (7×8)|25 = 5625 · 115²: (11×12)|25 = 13225',
    answer: '5,625  and  13,225',
  },
  'q-squares-cubes-roots:3': {
    prompt: 'Find ∛13,824',
    steps: 'Ends in 4 → unit 4 · Hide 824, left is 13 · Largest cube ≤ 13 is 2³ = 8',
    answer: '24',
  },
  'q-squares-cubes-roots:4': {
    prompt: 'Find √4,624',
    steps: 'Ends in 4 → 2 or 8 · Left 46 lies between 6²=36 & 7²=49 → 6×7=42 < 46 → pick larger',
    answer: '68',
  },
  'q-squares-cubes-roots:5': {
    prompt: 'Evaluate (0.8)⁴ + 2¹⁰',
    steps: '8⁴ = 4,096 → 0.4096 · 2¹⁰ = 1,024',
    answer: '1,024.4096',
  },
  'q-squares-cubes-roots:6': {
    prompt: 'Compare Eq I: x² = 16  vs  Eq II: y = √16',
    steps: 'x = +4 or −4 (two roots) · y = +4 only (principal root)',
    answer: 'x ≤ y',
  },

  // 5. q-number-system (6)
  'q-number-system:0': {
    prompt: 'Which is prime: 51, 57, 89, or 91?',
    steps: '51 = 3×17 · 57 = 3×19 · 91 = 7×13 · 89 has no divisor ≤ 9',
    answer: '89',
  },
  'q-number-system:1': {
    prompt: 'Is 4,752 divisible by 11 and by 9?',
    steps: 'Odd places: 4+5=9 · Even: 7+2=9 · Diff = 0 (÷11 ✓) · Sum = 18 (÷9 ✓)',
    answer: 'Yes (divisible by 99)',
  },
  'q-number-system:2': {
    prompt: 'A(B/C) is a proper mixed fraction with B = 3. Smallest possible C?',
    steps: 'Numerator B must be strictly less than denominator C → C > 3',
    answer: 'C ≥ 4',
  },
  'q-number-system:3': {
    prompt: 'Find the unit digit of 7⁴³',
    steps: 'Divide 43 ÷ 4 → remainder 3 → same unit digit as 7³ = 343',
    answer: '3',
  },
  'q-number-system:4': {
    prompt: 'Distinct integers P < Q with P + Q = 122. Max possible P?',
    steps: 'Keep P and Q closest with P < Q: 61+61 violates P<Q → pick 60 and 62',
    answer: 'P = 60',
  },
  'q-number-system:5': {
    prompt: 'Sum of first 15 odd numbers?',
    steps: 'Use n² directly: 15² = 225',
    answer: '225',
  },

  // 6. q-hcf-lcm-primes (6)
  'q-hcf-lcm-primes:0': {
    prompt: 'Two numbers have HCF = 6, LCM = 180, one number is 36. Find the other.',
    steps: 'b = (HCF × LCM) ÷ a = (6 × 180) ÷ 36 = 1,080 ÷ 36',
    answer: '30',
  },
  'q-hcf-lcm-primes:1': {
    prompt: 'Find HCF and LCM of 14 and 15',
    steps: 'Consecutive integers are always coprime → HCF = 1, LCM = 14 × 15',
    answer: 'HCF = 1,  LCM = 210',
  },
  'q-hcf-lcm-primes:2': {
    prompt: 'Find HCF of 2/3 and 4/9',
    steps: 'HCF(2, 4) ÷ LCM(3, 9) = 2 ÷ 9',
    answer: '2/9',
  },
  'q-hcf-lcm-primes:3': {
    prompt: 'Ratio 3 : 5 with HCF = 4. Find both numbers & LCM.',
    steps: 'Numbers: 3×4 = 12 and 5×4 = 20 · LCM = 4 × 3 × 5',
    answer: '12, 20  (LCM = 60)',
  },
  'q-hcf-lcm-primes:4': {
    prompt: 'Least number leaving remainder 2 when divided by 6 and 8?',
    steps: 'LCM(6, 8) + 2 = 24 + 2',
    answer: '26',
  },
  'q-hcf-lcm-primes:5': {
    prompt: 'Factor 133 and 161 fast in a series or ratio',
    steps: 'From prime table anchors: 133 = 19 × 7 · 161 = 23 × 7',
    answer: '133 : 161  =  19 : 23',
  },

  // 7. q-number-series (7)
  'q-number-series:0': {
    prompt: '4, 10, 20, 34, 52, ?',
    steps: 'Row 1 gaps: +6, +10, +14, +18 · Row 2: +4 each → next gap +22 → 52 + 22',
    answer: '74',
  },
  'q-number-series:1': {
    prompt: '0, 6, 24, 60, 120, ?',
    steps: 'Recognize n³ − n: 1³−1, 2³−2, 3³−3, 4³−4, 5³−5 → next 6³−6 = 216−6',
    answer: '210',
  },
  'q-number-series:2': {
    prompt: '5, 7, 10, 15, 22, 33, ?',
    steps: 'Gaps are consecutive primes: +2, +3, +5, +7, +11 → next +13 → 33 + 13',
    answer: '46',
  },
  'q-number-series:3': {
    prompt: '10, 6, 8, 15, 34, ?',
    steps: 'Rule ×0.5+1, ×1+2, ×1.5+3, ×2+4 → next: 34×2.5 + 5 = 85 + 5',
    answer: '90',
  },
  'q-number-series:4': {
    prompt: '10, 12, 8, 14, 6, ?',
    steps: 'Alternating gaps: +2, −4, +6, −8 → next +10 → 6 + 10',
    answer: '16',
  },
  'q-number-series:5': {
    prompt: 'Find wrong term: 2, 4, 8, 14, 32, 64',
    steps: 'Scan right-to-left (×2 pattern): 14 breaks both 8→16 and 16→32!',
    answer: '14  (should be 16)',
  },
  'q-number-series:6': {
    prompt: 'If a = 2, find 4th term of: a², 5a+2, (a+4)², ?',
    steps: 'Plug a=2 first → 4, 12, 36, ? → clearly ×3 each step → 36 × 3',
    answer: '108',
  },

  // 8. q-quadratic (7)
  'q-quadratic:0': {
    prompt: 'x² − 7x + 12 = 0',
    steps: 'Signs (−, +) → both roots (+) · Factors of 12 summing to 7: 4 and 3',
    answer: 'x = +4, +3',
  },
  'q-quadratic:1': {
    prompt: 'I. 2x² + 5x − 12 = 0   II. y² − 3y − 10 = 0',
    steps: 'Both constant terms c₁ = −12 < 0 and c₂ = −10 < 0 → each has (+, −) roots',
    answer: 'CND (No relation)',
  },
  'q-quadratic:2': {
    prompt: 'I. 2x² − 7x + 6 = 0   II. 3y² − 5y + 2 = 0',
    steps: 'Raw x: (4, 3) × a₂(3) = (12, 9) · Raw y: (3, 2) × a₁(2) = (6, 4)',
    answer: 'x > y  (12,9 > 6,4)',
  },
  'q-quadratic:3': {
    prompt: 'For 2x² − 10x + 8 = 0, find α + β and α × β',
    steps: 'Sum = −b/a = 10/2 = 5 · Product = c/a = 8/2 = 4',
    answer: 'Sum = 5,  Product = 4',
  },
  'q-quadratic:4': {
    prompt: 'Compare x ∈ {5, 4}  vs  y ∈ {4, 3}',
    steps: '5>4, 5>3, 4=4, 4>3 → one equality plus three > signs',
    answer: 'x ≥ y',
  },
  'q-quadratic:5': {
    prompt: 'Compare x² = 25  vs  y = √25',
    steps: 'x = +5, −5 · y = +5 only → +5 = +5 and −5 < +5',
    answer: 'x ≤ y',
  },
  'q-quadratic:6': {
    prompt: 'Check if x = −1 is a root of 3x² + 7x + 4 = 0',
    steps: 'Quick test a + c = b: 3 + 4 = 7 ✓ → x = −1 is a root instantly!',
    answer: 'Roots: −1  and  −4/3',
  },

  // 9. q-data-sufficiency (7)
  'q-data-sufficiency:0': {
    prompt: 'Find x.  I: x + 2 = 7   II: x² = 25',
    steps: 'I alone gives x = 5 (✓) · II alone gives ±5 (✗, forget I while testing II!)',
    answer: 'Only Statement I sufficient',
  },
  'q-data-sufficiency:1': {
    prompt: 'Find age of Ravi.  I: Ravi² = 400',
    steps: 'Algebra gives +20 or −20, but age MUST be positive → unique 20!',
    answer: 'Sufficient (Ravi = 20)',
  },
  'q-data-sufficiency:2': {
    prompt: 'Is x > 10?  I: x = 4',
    steps: 'Answer is ALWAYS "No" (definite answer, zero ambiguity)',
    answer: 'Sufficient ("Always No")',
  },
  'q-data-sufficiency:3': {
    prompt: 'Find perimeter.  I: L : B = 3 : 2   II: L = 12 m',
    steps: 'I alone only gives ratio · Combine with anchor II (L=12 → B=8) → P = 40 m',
    answer: 'Both I & II together needed',
  },
  'q-data-sufficiency:4': {
    prompt: 'Find CP.  I: Selling at 18% profit yields ₹324 profit',
    steps: '0.18 × CP = 324 → 1 linear equation, 1 unknown → STOP dividing!',
    answer: 'Sufficient (CP solvable)',
  },
  'q-data-sufficiency:5': {
    prompt: 'Find SI rate.  I: SI=₹600  II: T=5y  III: Paid ₹3k at yr 3, rest 2y later',
    steps: 'III already gives T = 3 + 2 = 5y → Statement II is redundant!',
    answer: 'Drop II (I & III only)',
  },
  'q-data-sufficiency:6': {
    prompt: 'Find CP.  I: Sold ₹720 at 20% gain  II: Sold ₹480 at 20% loss',
    steps: 'I alone gives ₹600 · II alone gives ₹600 → both work independently',
    answer: 'Either I or II alone',
  },

  // 10. q-quantity-compare (6)
  'q-quantity-compare:0': {
    prompt: 'Compare Q1: x²  vs  Q2: x',
    steps: 'Test x = 2 → 4 > 2 · Test x = 0.5 → 0.25 < 0.5 (flips!)',
    answer: 'CND (No relation)',
  },
  'q-quantity-compare:1': {
    prompt: 'Compare Q1: 0.9a  vs  Q2: a  (no sign restriction)',
    steps: 'a = +10 → 9 < 10 · a = −10 → −9 > −10 (flips!)',
    answer: 'CND (No relation)',
  },
  'q-quantity-compare:2': {
    prompt: 'Order x³, x², x, √x for x = 0.25',
    steps: '0.0156 < 0.0625 < 0.25 < 0.50 (powers shrink, root grows)',
    answer: 'x³ < x² < x < √x',
  },
  'q-quantity-compare:3': {
    prompt: 'Maximize p·q·r if p+q+r = 15 and p, q, r ≥ −10',
    steps: 'Pick (−10, −10, 35) → (−10)×(−10)×35 = +3,500 (beats 5×5×5 = 125!)',
    answer: '+3,500',
  },
  'q-quantity-compare:4': {
    prompt: 'Q1 = 4.5 km/h  vs  Q2 = 4 hrs',
    steps: 'Compare pure numeric values only: 4.5 vs 4',
    answer: 'Q1 > Q2',
  },
  'q-quantity-compare:5': {
    prompt: 'Compare Q1: (x+1)²  vs  Q2: x² + 2x',
    steps: 'Plug x = 0 → Q1 = 1, Q2 = 0 · In general Q1 = Q2 + 1 always',
    answer: 'Q1 > Q2',
  },

  // 11. q-ratio-crossmult (7)
  'q-ratio-crossmult:0': {
    prompt: 'A : B = 2 : 3 and B : C = 4 : 5. Find A : B : C',
    steps: 'LCM of B(3, 4) = 12 → A:B = 8:12, B:C = 12:15',
    answer: '8 : 12 : 15',
  },
  'q-ratio-crossmult:1': {
    prompt: 'Toys A:B:C = 30:25:19 and Total Sold = 74. Find B.',
    steps: '30 + 25 + 19 = 74 directly → 1 part = 1 toy!',
    answer: 'B = 25 toys',
  },
  'q-ratio-crossmult:2': {
    prompt: 'Wooden A:B = 2:3, Plastic(B) = Wooden(A), Total B = 100. Find Wooden(B).',
    steps: 'W_A=2k, W_B=3k, P_B=2k → Total B = 5k = 100 → k = 20',
    answer: 'W_B = 3×20 = 60',
  },
  'q-ratio-crossmult:3': {
    prompt: 'Income 5:3, Exp 9:5, Savings ₹2,600 & ₹1,800. Find A’s income.',
    steps: '|5×5−3×9| = 2u · |9×1800−5×2600| = ₹3,200 → 1u = ₹1,600 → top row 5u',
    answer: '₹8,000',
  },
  'q-ratio-crossmult:4': {
    prompt: 'Ages A:B = 3:4 now, 4:5 after 5 yrs. Find A’s present age.',
    steps: 'Both gaps equal 1 (4−3 = 5−4) → +1u = 5 yrs → A = 3×5',
    answer: '15 years',
  },
  'q-ratio-crossmult:5': {
    prompt: 'Find mean proportional of 4 and 9, and third proportional of 4 and 6.',
    steps: 'Mean = √(4×9) = √36 = 6 · Third = 6² ÷ 4 = 36 ÷ 4 = 9',
    answer: 'Mean = 6,  Third = 9',
  },
  'q-ratio-crossmult:6': {
    prompt: 'A class has 45% boys and 110 girls. Find number of boys.',
    steps: 'Boys : Girls = 45 : 55 = 9 : 11 → Boys = (9/11) × 110',
    answer: '90 boys',
  },

  // 12. q-averages-deviation (6)
  'q-averages-deviation:0': {
    prompt: '20 boys avg 60% and 10 girls avg 90%. Combined average?',
    steps: 'Base 60%: boys 20×0 = 0, girls 10×(+30) = +300 → 300 ÷ 30 = +10',
    answer: '70%',
  },
  'q-averages-deviation:1': {
    prompt: '10 students avg 48 kg; teacher joins → avg 50 kg. Teacher’s weight?',
    steps: 'Joining makes N+1 = 11 → 48 + (11 × 2) = 48 + 22',
    answer: '70 kg',
  },
  'q-averages-deviation:2': {
    prompt: '10 students avg 48 kg; 40 kg student replaced → avg 50 kg. New weight?',
    steps: 'Replacement keeps N = 10 → 40 + (10 × 2) = 40 + 20',
    answer: '60 kg',
  },
  'q-averages-deviation:3': {
    prompt: '6 friends avg 30 yrs; 1 leaves → avg rises to 32 yrs. Age of leaver?',
    steps: 'Remaining N−1 = 5 → Left = 30 − (5 × 2) = 30 − 10',
    answer: '20 years',
  },
  'q-averages-deviation:4': {
    prompt: 'Average of 7 consecutive even numbers starting at 10?',
    steps: 'Sequence: 10,12,14,16,18,20,22 → exact middle (4th) = (10+22) ÷ 2',
    answer: '16',
  },
  'q-averages-deviation:5': {
    prompt: 'Avg of 26, 27, and 27 rounded to nearest whole number?',
    steps: '80 ÷ 3 = 26.67 → decimal ≥ .50 rounds UP to 27',
    answer: '27',
  },

  // 13. q-profit-loss (8)
  'q-profit-loss:0': {
    prompt: '20% discount still earns 25% profit. Find CP : MP.',
    steps: '(100 − 20) : (100 + 25) = 80 : 125 → divide by 5',
    answer: '16 : 25',
  },
  'q-profit-loss:1': {
    prompt: 'Markup +50%, then discount −25%. Find net profit %.',
    steps: '50 − 25 − (50×25)/100 = 25 − 12.5',
    answer: '+12.5% profit',
  },
  'q-profit-loss:2': {
    prompt: 'Single equivalent discount for 20% and 10% off?',
    steps: '20 + 10 − (20×10)/100 = 30 − 2',
    answer: '28%  (not 30%!)',
  },
  'q-profit-loss:3': {
    prompt: 'Offer: "Buy 3, Get 1 Free". Effective discount %?',
    steps: 'Free ÷ Total = 1 ÷ (3 + 1) = 1/4 × 100',
    answer: '25%  (not 33.33%!)',
  },
  'q-profit-loss:4': {
    prompt: 'Dealer gives 800g instead of 1,000g at CP. Gain %?',
    steps: 'Error ÷ Given = 200 ÷ 800 = 1/4 × 100',
    answer: '25%  (not 20%!)',
  },
  'q-profit-loss:5': {
    prompt: 'CP of 12 pens = SP of 10 pens. Profit %?',
    steps: 'Swap: CP = 10, SP = 12 → gain = (2 ÷ 10) × 100',
    answer: '20% profit',
  },
  'q-profit-loss:6': {
    prompt: 'Sold 2 items at ₹1,200 each (+20% on one, −20% on other). Net?',
    steps: 'Equal SP always loses (x² ÷ 100)% = (20² ÷ 100)%',
    answer: '4% net loss',
  },
  'q-profit-loss:7': {
    prompt: 'Both shops have CP ₹300 and 20% profit. Shop A sells 15, Shop B sells 10. Total profit?',
    steps: 'Profit/unit = 20% of ₹300 = ₹60 → (15 + 10) × ₹60',
    answer: '₹1,500',
  },

  // 14. q-si-ci (7)
  'q-si-ci:0': {
    prompt: 'At SI, money doubles in 5 years. When does it triple?',
    steps: '2× means +1P gain in 5y → 3× needs +2P gain → 2 × 5',
    answer: '10 years',
  },
  'q-si-ci:1': {
    prompt: 'At CI, money doubles in 5 years. When does it become 8×?',
    steps: '8 = 2³ → 3 cycles of 5 years = 3 × 5',
    answer: '15 years  (never 35y!)',
  },
  'q-si-ci:2': {
    prompt: 'Find 2-year CI on ₹10,000 at 12% p.a.',
    steps: 'Effective 2Y rate at 12% = 25.44% → 25.44% × 10,000',
    answer: '₹2,544',
  },
  'q-si-ci:3': {
    prompt: 'Find 3-year (CI − SI) on ₹10,000 at 10% p.a.',
    steps: '10% = 1/10 → ratio (3n+1) : n³ = 31 : 1,000 = 3.1% → 3.1% of 10,000',
    answer: '₹310',
  },
  'q-si-ci:4': {
    prompt: '2Y SI = ₹400, 2Y CI = ₹420. Find Rate %.',
    steps: '1Y SI = ₹200 · Diff = ₹20 → R = (20 ÷ 200) × 100',
    answer: '10% p.a.',
  },
  'q-si-ci:5': {
    prompt: '12% p.a. compounded 8-monthly for 2 years. Effective R & periods?',
    steps: 'k = 12 ÷ 8 = 1.5 → R = 12 ÷ 1.5 = 8% · Periods = 2 × 1.5 = 3',
    answer: '8%  for  3 periods',
  },
  'q-si-ci:6': {
    prompt: 'Borrow ₹2,100 at 10% CI, repay in 2 equal annual installments.',
    steps: 'Ratio 210 → ₹121 each · Scale ×10 → each installment = 121 × 10',
    answer: '₹1,210 per year',
  },

  // 15. q-ab-successive (6)
  'q-ab-successive:0': {
    prompt: 'Price rises by +1/4 (+25%). Cut qty by how much to keep spend same?',
    steps: 'AB Rule: +x/y → −x/(y+x) = −1/(4+1) = −1/5',
    answer: '−20% reduction',
  },
  'q-ab-successive:1': {
    prompt: 'Sugar price jumps +16.66%. Required consumption drop?',
    steps: '+16.66% (+1/6) pairs straight with −1/7 = −14.28%',
    answer: '−14.28%',
  },
  'q-ab-successive:2': {
    prompt: 'Length +20%, Breadth −10%. Net area change?',
    steps: '20 + (−10) + (20 × −10)/100 = 10 − 2',
    answer: '+8% increase',
  },
  'q-ab-successive:3': {
    prompt: 'Salary rises +25% then falls −25%. Net change?',
    steps: 'Equal rise & fall always drops (x² ÷ 100)% = 625 ÷ 100',
    answer: '−6.25% net drop',
  },
  'q-ab-successive:4': {
    prompt: 'Apply +10%, +20%, −25% sequentially.',
    steps: '(11/10) × (6/5) × (3/4) = 198/200 = 99% of original',
    answer: '−1% net change',
  },
  'q-ab-successive:5': {
    prompt: '10,000 voters, 10% did not vote, 10% of cast invalid. Valid votes?',
    steps: '10,000 × (9/10) × (9/10) = 10,000 × 81/100',
    answer: '8,100 valid votes',
  },

  // 16. q-time-work-pipes (7)
  'q-time-work-pipes:0': {
    prompt: 'A finishes in 12d, B in 18d. Time working together?',
    steps: 'LCM = 36 units · A = 3/d, B = 2/d → 36 ÷ (3 + 2)',
    answer: '7.2 days',
  },
  'q-time-work-pipes:1': {
    prompt: 'Inlet fills in 10h, leak empties in 15h. Time to fill together?',
    steps: 'LCM = 30 · Inlet = +3/h, Leak = −2/h → Net +1/h → 30 ÷ 1',
    answer: '30 hours',
  },
  'q-time-work-pipes:2': {
    prompt: 'A (10d) & B (15d) start. A leaves 2d BEFORE finish. Total days?',
    steps: 'LCM = 30 (A=3, B=2) · Add A’s missed 2×3 = 6 → 36 ÷ (3+2)',
    answer: '7.2 days',
  },
  'q-time-work-pipes:3': {
    prompt: 'A & B together take half the time of C. Find (A+B) : C efficiency.',
    steps: 'Time ratio 1 : 2 → flip for efficiency ratio 2 : 1',
    answer: '2 : 1',
  },
  'q-time-work-pipes:4': {
    prompt: 'A (6d) and B (12d) work alternate days, A starts. Total days?',
    steps: 'LCM = 12 (A=2, B=1) · 1 cycle (2d) = 3 units → 4 cycles = 8 days',
    answer: '8 days',
  },
  'q-time-work-pipes:5': {
    prompt: '6 men take 10 days. How many days for 15 men?',
    steps: 'M₁D₁ = M₂D₂ → 6 × 10 = 15 × D₂ → 60 ÷ 15',
    answer: '4 days',
  },
  'q-time-work-pipes:6': {
    prompt: 'A (eff 3) works 4d, B (eff 2) works 3d. Split ₹1,800.',
    steps: 'Work ratio = (3×4) : (2×3) = 12 : 6 = 2 : 1 → A gets 2/3 of ₹1,800',
    answer: 'A = ₹1,200,  B = ₹600',
  },

  // 17. q-tsd-trains (6)
  'q-tsd-trains:0': {
    prompt: 'Convert 72 km/h to m/s',
    steps: 'Smaller unit m/s → multiply by 5/18: 72 × 5/18 = 4 × 5',
    answer: '20 m/s',
  },
  'q-tsd-trains:1': {
    prompt: 'Cars at 50 km/h & 40 km/h move toward each other (180 km apart). Meet time?',
    steps: 'Opposite → add speeds: 50 + 40 = 90 km/h → 180 ÷ 90',
    answer: '2 hours',
  },
  'q-tsd-trains:2': {
    prompt: '200m train at 72 km/h (20 m/s) crosses a 300m platform. Time?',
    steps: 'Distance = 200 + 300 = 500m → Time = 500 ÷ 20',
    answer: '25 seconds',
  },
  'q-tsd-trains:3': {
    prompt: 'At 20 km/h: 10 min late. At 30 km/h: 5 min early. Find distance.',
    steps: 'Δt = 15 min = 0.25 hr → (20×30 ÷ 10) × 0.25 = 60 × 0.25',
    answer: '15 km',
  },
  'q-tsd-trains:4': {
    prompt: 'Go at 40 km/h, return same distance at 60 km/h. Average speed?',
    steps: '(2 × 40 × 60) ÷ (40 + 60) = 4,800 ÷ 100',
    answer: '48 km/h  (not 50!)',
  },
  'q-tsd-trains:5': {
    prompt: 'Time to drive 18 km at 40 km/h?',
    steps: 'At 40 km/h, pace = 1.5 min/km → 18 × 1.5',
    answer: '27 minutes',
  },

  // 18. q-boats-streams (6)
  'q-boats-streams:0': {
    prompt: 'Downstream D = 18 km/h, Upstream U = 10 km/h. Find B and S.',
    steps: 'B = (18 + 10) ÷ 2 = 14 · S = (18 − 10) ÷ 2 = 4',
    answer: 'B = 14,  S = 4 km/h',
  },
  'q-boats-streams:1': {
    prompt: 'B = 10, S = 2, total round-trip time T = 5 hrs. One-way distance?',
    steps: 'd = 5 × (100 − 4) ÷ (2 × 10) = 5 × 96 ÷ 20',
    answer: '24 km',
  },
  'q-boats-streams:2': {
    prompt: 'B = 10, S = 2, Up takes ΔT = 2 hrs more than Down. Distance?',
    steps: 'd = 2 × (100 − 4) ÷ (2 × 2) = 2 × 96 ÷ 4',
    answer: '48 km',
  },
  'q-boats-streams:3': {
    prompt: 'B = 10 km/h, S = 2 km/h. Equal up & down average speed?',
    steps: '(10² − 2²) ÷ 10 = (100 − 4) ÷ 10',
    answer: '9.6 km/h  (slower than 10!)',
  },
  'q-boats-streams:4': {
    prompt: 'Upstream takes twice as long as Downstream (T_u = 2·T_d). Find B : S.',
    steps: '(2 + 1) : (2 − 1)',
    answer: '3 : 1',
  },
  'q-boats-streams:5': {
    prompt: 'Solve d/15 + d/12 = 27',
    steps: 'Since 15 + 12 = 27 directly → d = 15 × 12',
    answer: '180 km',
  },

  // 19. q-ages-partnership (6)
  'q-ages-partnership:0': {
    prompt: 'A : B = 2 : 3 now, 3 : 4 after 5 yrs. Find A now.',
    steps: 'Gaps match (1 = 1) → +1u = 5 yrs → A = 2 × 5',
    answer: '10 years',
  },
  'q-ages-partnership:1': {
    prompt: '4 family members sum to 100 today. Sum 5 years later?',
    steps: 'Every person ages +5 → 100 + (4 × 5)',
    answer: '120 years  (not 105!)',
  },
  'q-ages-partnership:2': {
    prompt: 'A − B = k, and y = 1.5k yrs ago A:B = 2:1. Test pair (k=8, y=12).',
    steps: 'Check link: 1.5 × 8 = 12 ✓ — eliminates invalid option pairs instantly',
    answer: 'Pair (8, 12) matches',
  },
  'q-ages-partnership:3': {
    prompt: 'A puts ₹40,000 for 12m, B puts ₹60,000 for 8m. Profit ratio?',
    steps: 'Cancel zeros (4:6 = 2:3) → (2×12) : (3×8) = 24 : 24',
    answer: '1 : 1',
  },
  'q-ages-partnership:4': {
    prompt: 'A puts ₹10k for 12m; B joins after 4m with ₹15k. Ratio?',
    steps: 'B active time = 12 − 4 = 8m → (10×12) : (15×8) = 120 : 120',
    answer: '1 : 1',
  },
  'q-ages-partnership:5': {
    prompt: 'Profit ₹1,000; active A takes ₹200 salary, rest split 1:1 with B.',
    steps: 'Remaining = 1,000 − 200 = ₹800 → ₹400 each → A gets 200+400',
    answer: 'A = ₹600,  B = ₹400',
  },

  // 20. q-mixtures-alligation (6)
  'q-mixtures-alligation:0': {
    prompt: 'Mix ₹40/kg and ₹70/kg tea to sell at ₹50/kg. Find ratio.',
    steps: '(High − Mean) : (Mean − Low) = (70−50) : (50−40) = 20 : 10',
    answer: '2 : 1  (₹40 : ₹70)',
  },
  'q-mixtures-alligation:1': {
    prompt: 'Part of a journey at 40 km/h, part at 60 km/h, avg 48 km/h. Ratio of TIMES?',
    steps: '(60−48) : (48−40) = 12 : 8 = 3 : 2 (speed gives TIME ratio!)',
    answer: '3 : 2  (time ratio)',
  },
  'q-mixtures-alligation:2': {
    prompt: '50 L pure milk: replace 10 L with water twice. Pure milk left?',
    steps: '50 × (1 − 10/50)² = 50 × (4/5)² = 50 × 16/25',
    answer: '32 L pure milk',
  },
  'q-mixtures-alligation:3': {
    prompt: 'Draw 10 L once, then "repeat 2 MORE times". What is n?',
    steps: 'Initial 1 draw + 2 more draws = 3 total cycles',
    answer: 'n = 3  (not 2!)',
  },
  'q-mixtures-alligation:4': {
    prompt: 'After 3 equal replacements, Pure ÷ Total = 64 / 125. Fraction removed?',
    steps: 'Cube root of 64/125 = 4/5 kept each time → 1 − 4/5 removed',
    answer: '1/5 (20%) per cycle',
  },
  'q-mixtures-alligation:5': {
    prompt: 'Balance target Milk : Water = 1 : 1 across 3 mixes.',
    steps: 'Set b=1, a=1 → score each mix as (M − W) per liter and solve Σ = 0',
    answer: '1 linear equation solves it',
  },

  // 21. q-pnc-probability (7)
  'q-pnc-probability:0': {
    prompt: 'Choose 2 people from 5 (⁵C₂) vs arrange 2 in chairs (⁵P₂)',
    steps: '⁵C₂ = 5! ÷ (2!3!) = 10 · ⁵P₂ = 5! ÷ 3! = 20',
    answer: '⁵C₂ = 10,  ⁵P₂ = 20',
  },
  'q-pnc-probability:1': {
    prompt: 'Coin flip AND die roll: P(Head AND 6) vs P(die is 1 OR 6)',
    steps: 'AND → (1/2) × (1/6) = 1/12 · OR → (1/6) + (1/6) = 2/6 = 1/3',
    answer: '1/12  vs  1/3',
  },
  'q-pnc-probability:2': {
    prompt: 'Bag has 3 red, 2 blue. Draw 2 — P(at least 1 red)?',
    steps: '1 − P(zero red) = 1 − (2/5 × 1/4) = 1 − 1/10',
    answer: '9/10',
  },
  'q-pnc-probability:3': {
    prompt: 'Bag has 3 blue, 2 green. Draw 2 without replacement — P(1B & 1G)?',
    steps: '2 × (3×2) ÷ (5×4) = 12 ÷ 20',
    answer: '3/5',
  },
  'q-pnc-probability:4': {
    prompt: 'Number of distinct arrangements of APPLE?',
    steps: '5 letters with P repeated twice → 5! ÷ 2! = 120 ÷ 2',
    answer: '60 words',
  },
  'q-pnc-probability:5': {
    prompt: 'Yellow count unchanged; removing orange marbles raises P(Y) from 0.2 to 0.3.',
    steps: 'P(Y) scaled ×1.5 (×3/2) → Total shrunk to 2/3 → removed 1/3 of marbles',
    answer: '1/3 of total removed',
  },
  'q-pnc-probability:6': {
    prompt: 'Roll 2 fair dice. Probability sum equals 7?',
    steps: '6 pairs give 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) out of 36',
    answer: '6/36 = 1/6',
  },

  // 22. q-data-interpretation (7)
  'q-data-interpretation:0': {
    prompt: 'Convert 72° and 108° sectors in a pie chart to %.',
    steps: 'Divide by 3.6° per 1%: 72 ÷ 3.6 = 20% · 108 ÷ 3.6 = 30%',
    answer: '20%  and  30%',
  },
  'q-data-interpretation:1': {
    prompt: 'Pie shares: 25%, 35%, x%, (x + 10)%. Find x.',
    steps: 'Sum = 100% → 60 + 2x + 10 = 100 → 2x = 30',
    answer: 'x = 15%',
  },
  'q-data-interpretation:2': {
    prompt: 'Pool = 24,000. Shop A = 80% of 40%, Shop B = 30%. Ratio A : B?',
    steps: 'Ignore 24,000 completely → (0.8 × 40) : 30 = 32 : 30',
    answer: '16 : 15',
  },
  'q-data-interpretation:3': {
    prompt: '450 shirts sold at 75% sell-through. Find total made & unsold.',
    steps: 'Made = 450 ÷ 0.75 = 600 · Unsold = 600 × 25%',
    answer: 'Made 600,  Unsold 150',
  },
  'q-data-interpretation:4': {
    prompt: 'Total = 500 items, Sold = 320. Find (Sold − Unsold) in 1 line.',
    steps: '2 × 320 − 500 = 640 − 500',
    answer: '140',
  },
  'q-data-interpretation:5': {
    prompt: 'Bank: Deposits ₹1,000 Cr, Advances ₹800 Cr, GNPA 5%. Find CD ratio & GNPA ₹.',
    steps: 'CD = 800 ÷ 1,000 = 80% · GNPA ₹ = 5% of Advances (800) = ₹40 Cr',
    answer: 'CD 80%,  GNPA ₹40 Cr',
  },
  'q-data-interpretation:6': {
    prompt: 'S = 400, Q = 200 (gap 200). Next yr Q rises +28, S drops −33. New gap?',
    steps: '200 − 28 − 33 = 139 (check: 367 − 228 = 139 ✓)',
    answer: '139',
  },

  // 23. q-mensuration (6)
  'q-mensuration:0': {
    prompt: 'Equilateral triangle of side 4 cm: Area?',
    steps: '(√3 ÷ 4) × 4² = 4√3 cm²',
    answer: '4√3 cm²',
  },
  'q-mensuration:1': {
    prompt: 'Cube of side 5 cm: Volume, TSA, and main diagonal?',
    steps: 'V = 5³ = 125 · TSA = 6×25 = 150 · Diag = 5√3',
    answer: '125 cm³,  150 cm²,  5√3 cm',
  },
  'q-mensuration:2': {
    prompt: 'Cone with r = 3 cm, h = 4 cm: slant height l & CSA?',
    steps: '3-4-5 triplet → l = 5 cm · CSA = π × 3 × 5 = 15π',
    answer: 'l = 5 cm,  CSA = 15π cm²',
  },
  'q-mensuration:3': {
    prompt: '5 identical spheres dropped into a tank raise water by 50%. One sphere = ?',
    steps: '5 spheres = 50% of V → 1 sphere = 10% (no π needed!)',
    answer: '1/10 of cylinder volume',
  },
  'q-mensuration:4': {
    prompt: 'Largest cylinder inside a cube of side 14 cm: radius & height?',
    steps: 'r = s ÷ 2 = 7 cm · h = s = 14 cm',
    answer: 'r = 7 cm,  h = 14 cm',
  },
  'q-mensuration:5': {
    prompt: 'Circle area with r = 14 cm (choose from 612, 616, 620, 625)',
    steps: '22/7 × 14 × 14 → only 616 is divisible by 11 (6+6−1 = 11)!',
    answer: '616 cm²',
  },

  // 24. q-geometry-trig-apgp (6)
  'q-geometry-trig-apgp:0': {
    prompt: 'AP: 3, 7, 11, … — find 10th term and sum of first 10 terms.',
    steps: 'T₁₀ = 3 + 9×4 = 39 · S₁₀ = (10/2) × (3 + 39) = 5 × 42',
    answer: 'T₁₀ = 39,  S₁₀ = 210',
  },
  'q-geometry-trig-apgp:1': {
    prompt: 'Similar triangles have side ratio 2 : 3. Area ratio?',
    steps: 'Square the side ratio: 2² : 3²',
    answer: '4 : 9',
  },
  'q-geometry-trig-apgp:2': {
    prompt: 'Central angle of an arc is 80°. Inscribed angle on same arc?',
    steps: 'Inscribed angle = ½ × central angle = ½ × 80°',
    answer: '40°',
  },
  'q-geometry-trig-apgp:3': {
    prompt: 'Walk 8 km East then 15 km North. Shortest distance back?',
    steps: 'Recall triplet (8, 15, 17) — zero squaring needed!',
    answer: '17 km',
  },
  'q-geometry-trig-apgp:4': {
    prompt: 'A 10m ladder touches a wall at 60° to the ground. Height reached?',
    steps: 'sin 60° = √3 / 2 → h = 10 × (√3 / 2)',
    answer: '5√3 m',
  },
  'q-geometry-trig-apgp:5': {
    prompt: 'Simplify log(100) + log(10) − log(1)',
    steps: 'log₁₀(100) = 2, log₁₀(10) = 1, log₁₀(1) = 0 → 2 + 1 − 0',
    answer: '3',
  },
};
