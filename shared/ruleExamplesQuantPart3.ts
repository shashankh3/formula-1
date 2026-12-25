import type { RuleQuickExample } from './ruleExamplesTypes';

/**
 * Rich, beginner-friendly step-by-step worked examples for Quantitative Aptitude
 * Part 3 (Chapters 19–24, 38 rules).
 */
export const QUANT_RULE_EXAMPLES_PART_3: Record<string, RuleQuickExample> = {
  // 19. q-ages-partnership (6)
  'q-ages-partnership:0': {
    title: 'Equalizing Unequal Age Gaps',
    prompt: 'At present, A : B = 2 : 5. After 10 years, A : B becomes 1 : 2. Find the present ages of A and B.',
    steps: [
      'Find the gap in each ratio: Ratio 1 has 5 − 2 = 3 parts; Ratio 2 has 2 − 1 = 1 part.',
      'Equalize the gaps by multiplying Ratio 2 by 3 → 1 : 2 becomes 3 : 6 (gap is now 6 − 3 = 3 parts!).',
      'Compare unit shift over 10 years: A moves 2 → 3 (+1 unit) and B moves 5 → 6 (+1 unit).',
      'So 1 unit = 10 years → present A = 2 × 10 = 20 years, B = 5 × 10 = 50 years.',
    ],
    answer: 'A = 20 years, B = 50 years  (check: 10 yrs later → 30 : 60 = 1 : 2)',
    takeaway: 'Never read raw ratios side by side until both age gaps match — time shifts everyone equally.',
  },
  'q-ages-partnership:1': {
    title: 'Group Sum & Newborn Trap',
    prompt: 'A 5-member family has total age 120 years today, and the youngest child is 4 years old. Find (a) total age 5 years later, and (b) total age 6 years ago.',
    steps: [
      '5 years later all 5 members age +5 years → total = 120 + (5 × 5) = 120 + 25 = 145 years.',
      'Going back 6 years, watch the newborn trap: the 4-year-old child was NOT born yet!',
      'Remove the child first to get the sum of the 4 older members today: 120 − 4 = 116 years.',
      'Subtract 6 years for ONLY those 4 members: 116 − (4 × 6) = 116 − 24 = 92 years.',
    ],
    answer: '5 yrs later: 145 years  |  6 yrs ago: 92 years',
    takeaway: 'Always multiply the year shift by the exact number of people alive during that shift (not blindly 120 − 30 = 90).',
  },
  'q-ages-partnership:2': {
    title: 'Double-Blank Ratio Link (Mains)',
    prompt: 'Present ages have A : B = 5 : 7 and (B − A) = k years. Exactly y years ago, A : B was 2 : 3. Test which pair works: (k = 14, y = 7) or (k = 10, y = 8).',
    steps: [
      'Let present A = 5u and B = 7u, so their age gap is k = 7u − 5u = 2u.',
      'Write the past ratio equation: (5u − y) ÷ (7u − y) = 2 ÷ 3.',
      'Cross-multiply: 15u − 3y = 14u − 2y ⇒ u = y. Since k = 2u, the required link is k = 2y!',
      'Test (14, 7): 2 × 7 = 14 ✓ (A=35, B=49 → 7 yrs ago 28 : 42 = 2 : 3). Test (10, 8): 2 × 8 = 16 ≠ 10 ✗.',
    ],
    answer: 'Only (k = 14, y = 7) is valid',
    takeaway: 'Derive one crisp link between the two blanks (k = 2y) first, then filter every option pair in seconds.',
  },
  'q-ages-partnership:3': {
    title: 'Cancel Zeros & Months First',
    prompt: 'A invests ₹40,000 for 12 months, B invests ₹60,000 for 8 months, and C invests ₹80,000 for 6 months. Split an annual profit of ₹48,000.',
    steps: [
      'Cancel ₹20,000 from every capital: 40,000 : 60,000 : 80,000 → 2 : 3 : 4.',
      'Divide every duration by 2 months: 12 : 8 : 6 → 6 : 4 : 3.',
      'Multiply Capital × Time for each: A = 2 × 6 = 12, B = 3 × 4 = 12, C = 4 × 3 = 12.',
      'Reduce 12 : 12 : 12 → 1 : 1 : 1 (3 equal parts) → ₹48,000 ÷ 3 = ₹16,000 each.',
    ],
    answer: 'A = ₹16,000, B = ₹16,000, C = ₹16,000',
    takeaway: 'Reducing both capitals and months before multiplying turns giant products like 4,80,000 into single-digit math.',
  },
  'q-ages-partnership:4': {
    title: 'Late Joiner & Capital Withdrawal',
    prompt: 'In a 1-year business, A starts with ₹30,000. After 4 months, A withdraws ₹10,000 and B joins with ₹45,000. Split ₹32,000 profit.',
    steps: [
      'Find B’s active time: 12 − 4 = 8 months (NOT 4 months!).',
      'Divide all capitals by ₹5,000 to keep integers: A starts 6, drops to 4; B puts 9.',
      'Sum A’s two segments: (6 × 4) + (4 × 8) = 24 + 32 = 56. Compute B: 9 × 8 = 72.',
      'Divide 56 : 72 by 8 → A : B = 7 : 9 (16 parts). 1 part = ₹32,000 ÷ 16 = ₹2,000 → A = ₹14,000, B = ₹18,000.',
    ],
    answer: 'A = ₹14,000, B = ₹18,000  (check: ₹14k + ₹18k = ₹32k)',
    takeaway: 'Split any mid-year change into separate (Capital × Months) segments and double-check total months = 12.',
  },
  'q-ages-partnership:5': {
    title: 'Active Partner Fee & Monthly Salary',
    prompt: 'Annual profit is ₹45,000. Active partner A receives 10% of total profit as commission plus ₹500/month salary. The remainder is split with sleeping partner B in capital ratio 2 : 3. Find A’s total share.',
    steps: [
      'Compute A’s commission on total profit: 10% of ₹45,000 = ₹4,500.',
      'Annualize the monthly salary (×12!): ₹500 × 12 = ₹6,000. Total pre-split payout = ₹10,500.',
      'Subtract before splitting: Remaining profit = ₹45,000 − ₹10,500 = ₹34,500.',
      'Split ₹34,500 in 2 : 3 (5 parts → 1 part = ₹6,900): A gets 2 × ₹6,900 = ₹13,800 (B = ₹20,700).',
      'Add A’s payouts: ₹10,500 + ₹13,800 = ₹24,300.',
    ],
    answer: 'A’s total share = ₹24,300  (check: ₹24,300 + ₹20,700 = ₹45,000)',
    takeaway: 'Deduct commission and annualized salary BEFORE dividing the leftover profit — never forget ×12 on monthly pay.',
  },

  // 20. q-mixtures-alligation (6)
  'q-mixtures-alligation:0': {
    title: 'Convert SP to CP Before Alligating',
    prompt: 'In what ratio must tea costing ₹40/kg and ₹70/kg be mixed so that selling the blend at ₹60/kg yields a 20% profit?',
    steps: [
      'Trap check: ₹60/kg is Selling Price, NOT Cost Price! Convert to Mean CP first: 60 ÷ 1.20 = ₹50/kg.',
      'Verify Mean lies strictly between Low and High: ₹40 < ₹50 < ₹70 ✓.',
      'Apply criss-cross: Qty(₹40) : Qty(₹70) = (High − Mean) : (Mean − Low) = (70 − 50) : (50 − 40) = 20 : 10.',
      'Reduce 20 : 10 → 2 : 1 (check: 2×40 + 1×70 = ₹150 for 3 kg → ₹50/kg CP → ₹60/kg SP).',
    ],
    answer: '2 : 1  (cheaper : dearer)',
    takeaway: 'All three values in Alligation must share the exact same basis — convert SP to CP before subtracting diagonally.',
  },
  'q-mixtures-alligation:1': {
    title: 'Speed Alligation Gives Time Ratio',
    prompt: 'A 5-hour trip is covered partly at 40 km/h and partly at 60 km/h, giving an overall average speed of 48 km/h. Find time and distance spent at each speed.',
    steps: [
      'Apply Alligation on speeds: (60 − 48) : (48 − 40) = 12 : 8 = 3 : 2.',
      'Denominator of km/h is hours, so 3 : 2 is the TIME ratio (NOT the distance ratio!).',
      'Total 5 parts = 5 hours → 3 hours at 40 km/h and 2 hours at 60 km/h.',
      'Compute distances: 3 × 40 = 120 km and 2 × 60 = 120 km (total 240 km ÷ 5 hrs = 48 km/h ✓).',
    ],
    answer: '3 hrs (120 km) at 40 km/h  |  2 hrs (120 km) at 60 km/h',
    takeaway: 'Alligation always returns the denominator unit’s ratio — for speed (km/h), that ratio is always TIME.',
  },
  'q-mixtures-alligation:2': {
    title: 'Two-Cycle Milk Replacement',
    prompt: 'A jar holds 50 L of pure milk. 10 L are drawn out and replaced with water, and this is done once more (2 total cycles). Find milk and water remaining.',
    steps: [
      'Find fraction of pure milk kept per cycle: 1 − (10 ÷ 50) = 1 − 1/5 = 4/5.',
      'Apply n = 2 cycles exponentially: Milk left = 50 × (4/5)² = 50 × 16/25 = 32 L.',
      'Find water remaining: Total − Milk = 50 − 32 = 18 L.',
      'Sanity check draw-by-draw: after cycle 1 → 40 L milk, 10 L water (4:1). Draw 2 pulls 8 L milk + 2 L water → 32 L milk left ✓.',
    ],
    answer: '32 L milk, 18 L water',
    takeaway: 'Never subtract 2 × 10 = 20 L linearly (that falsely gives 30 L), because draw #2 removes water along with milk.',
  },
  'q-mixtures-alligation:3': {
    title: '"Repeated 2 More Times" Trap',
    prompt: 'From 80 L of pure alcohol, 20 L are drawn and replaced with water. The operation is repeated 2 MORE times. How much pure alcohol remains?',
    steps: [
      'Count total cycles carefully: 1 initial draw + "2 MORE times" = n = 3 cycles (NOT 2!).',
      'Pure fraction kept per cycle: 1 − (20 ÷ 80) = 1 − 1/4 = 3/4.',
      'Compute pure left: 80 × (3/4)³ = 80 × (27 ÷ 64) = (5 × 27) ÷ 4 = 135 ÷ 4 = 33.75 L.',
    ],
    answer: '33.75 L pure alcohol',
    takeaway: 'Underline "more" or "further" every time — using n = 2 instead of n = 3 would wrongly give 45 L.',
  },
  'q-mixtures-alligation:4': {
    title: 'Pure : Water Ratio Backwards (Cube Root)',
    prompt: 'From a full drum of pure wine, a fixed fraction is replaced with water 3 times in total. The final ratio of Wine : Water is 64 : 61. What % is removed per cycle?',
    steps: [
      'Trap check: 61 is WATER, not Total! Add to get Total = 64 + 61 = 125.',
      'Set Pure ÷ Total = (1 − x/V)³ ⇒ (1 − x/V)³ = 64 ÷ 125.',
      'Take the cube root of both sides: 1 − x/V = ∛64 ÷ ∛125 = 4/5 kept per cycle.',
      'Fraction removed per cycle = 1 − 4/5 = 1/5 = 20% (check: (4/5)³ = 64/125 → 64 : 61 ✓).',
    ],
    answer: '20% (1/5 of the drum) per cycle',
    takeaway: 'Always convert Pure : Water into Pure : Total BEFORE taking square, cube, or fourth roots.',
  },
  'q-mixtures-alligation:5': {
    title: '3-Mixture Balance Score (Mains)',
    prompt: 'Mixtures A (M:W = 1:3), B (4:1), and C (3:2) are blended using a L of A, 20 L of B, and 10 L of C to get target Milk : Water = 1 : 1. Find a.',
    steps: [
      'Target 1 : 1 means 1·M − 1·W = 0, so score each mixture by (M − W).',
      'Fixed B (20 L of 4:1 = 16M, 4W): score = 16 − 4 = +12. Fixed C (10 L of 3:2 = 6M, 4W): score = 6 − 4 = +2.',
      'A per 4 L (1M, 3W) scores 1 − 3 = −2, which equals −0.5 per liter.',
      'Balance total to zero: 12 + 2 − 0.5a = 0 ⇒ 0.5a = 14 ⇒ a = 28 L.',
    ],
    answer: 'a = 28 L  (check: A 7M/21W + B 16M/4W + C 6M/4W = 29M : 29W = 1 : 1)',
    takeaway: 'Scoring each mixture as (bM − aW) turns intimidating 3-way mixing into one linear balance equation.',
  },

  // 21. q-pnc-probability (7)
  'q-pnc-probability:0': {
    title: 'Selection vs Ranked Assignment',
    prompt: 'From 6 candidates, how many ways can you (a) choose a 2-person committee, and (b) appoint a President and a Secretary?',
    steps: [
      'Committee (order does NOT matter) → Combination: ⁶C₂ = 6! ÷ (2! × 4!) = (6 × 5) ÷ 2 = 15.',
      'President & Secretary (order DOES matter) → Permutation: ⁶P₂ = 6! ÷ 4! = 6 × 5 = 30.',
      'Notice the direct link: ⁶P₂ = ⁶C₂ × 2! = 15 × 2 = 30.',
    ],
    answer: 'Committee: 15 ways  |  President & Secretary: 30 ways',
    takeaway: 'Ask "if I swap the two names, is it a different outcome?" — No means C; Yes means P.',
  },
  'q-pnc-probability:1': {
    title: 'Overlapping OR & Dependent AND',
    prompt: 'From a 52-card deck: (a) draw 1 card — find P(King OR Heart); (b) draw 2 cards without replacement — find P(both are Aces).',
    steps: [
      'Part (a) has an overlap (King of Hearts is counted in BOTH groups!), so subtract 1/52 once.',
      'P(King OR Heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.',
      'Part (b) is dependent "AND" (1st Ace AND 2nd Ace without replacement): multiply and shrink both counts by 1.',
      'P(both Aces) = (4/52) × (3/51) = (1/13) × (1/17) = 1/221.',
    ],
    answer: '(a) 4/13   |   (b) 1/221',
    takeaway: 'Subtract the overlap on non-disjoint OR events, and shrink remaining totals on sequential draws without replacement.',
  },
  'q-pnc-probability:2': {
    title: '"At Least One" Complement Flip',
    prompt: 'A bag holds 4 red, 3 blue, and 2 green balls (9 total). If 2 balls are drawn without replacement, find P(at least 1 red).',
    steps: [
      'Instead of summing (1 red + 2 red) cases, flip it: P(at least 1 red) = 1 − P(ZERO red).',
      'Count non-red balls: 3 blue + 2 green = 5 balls out of 9.',
      'P(no red in 2 draws) = (5/9) × (4/8) = 20/72 = 5/18.',
      'Subtract from 1: 1 − 5/18 = 13/18.',
    ],
    answer: '13/18  (check direct: 12/72 + 40/72 = 52/72 = 13/18)',
    takeaway: 'Whenever you spot the words "at least one", always calculate 1 − P(none) first.',
  },
  'q-pnc-probability:3': {
    title: 'Two-Order Mixed Draw vs Same Colour',
    prompt: 'A bag has 5 blue and 4 green marbles (9 total). Draw 2 without replacement. Find (a) P(1 blue AND 1 green), and (b) P(both blue).',
    steps: [
      '1B & 1G has TWO orders (BG or GB), so multiply by 2: P = 2 × (5 × 4) ÷ (9 × 8) = 40/72 = 5/9.',
      'Same-check with Combinations: (⁵C₁ × ⁴C₁) ÷ ⁹C₂ = (5 × 4) ÷ 36 = 20/36 = 5/9 ✓.',
      'Both blue has only ONE order (BB), so NO ×2 factor: P = (5 × 4) ÷ (9 × 8) = 20/72 = 5/18.',
    ],
    answer: '(a) 5/9   |   (b) 5/18',
    takeaway: 'Two different colours need the factor of 2 (BG + GB); two of the same colour never do.',
  },
  'q-pnc-probability:4': {
    title: 'Repeated Letters & Glued Vowels',
    prompt: 'Find the number of distinct arrangements of: (a) LETTER, and (b) ORANGE with all vowels kept together.',
    steps: [
      'LETTER has 6 letters with E repeated twice and T repeated twice → 6! ÷ (2! × 2!) = 720 ÷ 4 = 180.',
      'In ORANGE (all 6 unique), glue the 3 vowels (O, A, E) into 1 single super-block.',
      'Arrange the 4 items (block + R, N, G): 4! = 24 ways.',
      'Multiply by internal arrangements inside the vowel block (3! = 6): 24 × 6 = 144 ways.',
    ],
    answer: '(a) 180 words   |   (b) 144 words',
    takeaway: 'Divide by k! for duplicate letters, and always multiply by internal swaps when gluing vowels into one block.',
  },
  'q-pnc-probability:5': {
    title: 'Fixed-Numerator Reciprocal Shift (Mains)',
    prompt: 'A bag holds red, blue, and green tokens, where green is 1/6 of all tokens. Removing 1/4 of the blue tokens raises P(red) from p to 1.2p (red untouched). Find p.',
    steps: [
      'Because red count never changed, P(red) scales inversely with Total tokens.',
      'P(red) multiplied by 1.2 (= 6/5) ⇒ New Total = 5/6 of Original Total.',
      'Therefore the removed 1/4 of blue tokens equals 1 − 5/6 = 1/6 of the entire bag!',
      'So all blue tokens = 4 × (1/6) = 2/3 of the bag. Red p = 1 − (2/3 + 1/6) = 1 − 5/6 = 1/6.',
    ],
    answer: 'p = 1/6  (check with 12 tokens: G=2, B=8, R=2 → remove 2 B → 2/10 = 1.2 × 1/6)',
    takeaway: 'If one item’s count stays fixed and its probability multiplies by k, the total pool scaled by 1/k immediately.',
  },
  'q-pnc-probability:6': {
    title: 'Two-Dice Sums & Red Face Cards',
    prompt: 'Find (a) P(sum is 7 OR 10) when rolling 2 fair dice, and (b) P(drawing a red face card) from a 52-card deck.',
    steps: [
      'Two dice yield 6 × 6 = 36 equally likely pairs. Sum 7 has 6 pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1).',
      'Sum 10 has 3 pairs: (4,6),(5,5),(6,4). Mutually exclusive → P(7 or 10) = (6 + 3) ÷ 36 = 9/36 = 1/4.',
      'Red face cards = J, Q, K of Hearts (3) + J, Q, K of Diamonds (3) = 6 cards (Aces are NOT face cards!).',
      'Divide by deck size: P(red face card) = 6/52 = 3/26.',
    ],
    answer: '(a) 1/4   |   (b) 3/26',
    takeaway: 'Remember sum 7 peaks at 6/36 on two dice, and Aces never count among the 12 face cards.',
  },

  // 22. q-data-interpretation (7)
  'q-data-interpretation:0': {
    title: 'Pie Degrees to % & Budget Total',
    prompt: 'In a ₹4,000 household budget pie chart, Rent spans 126° and Food spans 20%. Find Rent %, Food degrees, and their combined ₹ amount.',
    steps: [
      'Convert Rent degrees → % (divide by 3.6°): 126 ÷ 3.6 = 35% (or split 90° + 36° = 25% + 10% = 35%).',
      'Convert Food % → degrees (multiply by 3.6°): 20 × 3.6 = 72°.',
      'Combine both inside the SAME pie first: 35% + 20% = 55%.',
      'Compute 55% of ₹4,000 = (50% + 5%) = ₹2,000 + ₹200 = ₹2,200.',
    ],
    answer: 'Rent = 35%  |  Food = 72°  |  Combined = ₹2,200',
    takeaway: 'Anchor on 36° = 10% and 18° = 5% to convert pie angles mentally without long division.',
  },
  'q-data-interpretation:1': {
    title: 'Lock Variable Pie Slices Once',
    prompt: 'A pie chart of 600 units splits into (2x + 5)%, 28%, (x + 12)%, and 25%. Find x and the count in the smallest slice.',
    steps: [
      'Sum every slice to 100%: (2x + 5) + 28 + (x + 12) + 25 = 100.',
      'Combine terms: 3x + 70 = 100 ⇒ 3x = 30 ⇒ x = 10.',
      'Plug x = 10 back in to verify: 25%, 28%, 22%, 25% (sum = 100% ✓).',
      'Smallest slice is 22%: 22% of 600 = 22 × 6 = 132 units.',
    ],
    answer: 'x = 10  |  Smallest slice = 132 units',
    takeaway: 'Always verify that your solved slices actually sum to 100% (or 360°) before answering Questions 1–5.',
  },
  'q-data-interpretation:2': {
    title: 'Cancel-Base Ratio With Ugly Total',
    prompt: 'Out of 48,750 applicants, City A receives 36% (75% pass screening) and City B receives 24% (80% pass screening). Find the ratio of screened-in A to screened-in B.',
    steps: [
      'Both cities draw from the exact same 48,750 pool — drop 48,750 completely!',
      'City A screened-in % = 75% of 36% = (3/4) × 36 = 27%.',
      'City B screened-in % = 80% of 24% = 0.8 × 24 = 19.2%.',
      'Clear decimal (×10) and simplify: 270 : 192 → divide both by 6 → 45 : 32.',
    ],
    answer: '45 : 32',
    takeaway: 'Never compute absolute values like 13,162.5 and 9,360 when both sides share one common base.',
  },
  'q-data-interpretation:3': {
    title: 'Reconstruct Made & Unsold From %',
    prompt: 'A bakery sold 540 cakes, representing 72% of its daily output. Find total cakes made and cakes left unsold.',
    steps: [
      'Reverse the percentage: Total Made = 540 ÷ 72% = (540 × 100) ÷ 72.',
      'Cancel 9 first: (60 × 100) ÷ 8 = 6,000 ÷ 8 = 750 cakes made.',
      'Jump directly to the unsold complement (100% − 72% = 28%): 28% of 750 = (28 × 750) ÷ 100 = 210.',
      'Verify: 540 sold + 210 unsold = 750 made ✓.',
    ],
    answer: 'Made = 750 cakes,  Unsold = 210 cakes',
    takeaway: 'Reduce fractions before dividing (540/72 = 60/8 = 7.5) and verify Sold + Unsold = Made.',
  },
  'q-data-interpretation:4': {
    title: 'Sold − Unsold Single-Line Formula',
    prompt: 'A factory produced 1,240 units and sold 780 of them. Find (Sold − Unsold) without calculating Unsold separately.',
    steps: [
      'Apply Sold − Unsold = 2 × Sold − Total.',
      'Double Sold: 2 × 780 = 1,560.',
      'Subtract Total: 1,560 − 1,240 = 320.',
      'Verify check: Unsold = 1,240 − 780 = 460; 780 − 460 = 320 ✓.',
    ],
    answer: '320 units',
    takeaway: '2 × Sold − Total eliminates an extra subtraction step across every row of a multi-company DI table.',
  },
  'q-data-interpretation:5': {
    title: 'CD Ratio & GNPA Base Trap',
    prompt: 'Bank X reports Deposits = ₹2,500 Cr, Advances = ₹2,000 Cr, GNPA = 4.5%, Income = ₹320 Cr, and Expenditure = ₹240 Cr. Find CD Ratio, GNPA ₹, and Net Profit.',
    steps: [
      'CD Ratio = (Advances ÷ Deposits) × 100 = (2,000 ÷ 2,500) × 100 = 80%.',
      'GNPA ₹ is ALWAYS calculated on Advances (never Deposits!): 4.5% of ₹2,000 Cr = ₹90 Cr.',
      'Notice the trap value: 4.5% of ₹2,500 Cr = ₹112.5 Cr is WRONG.',
      'Net Profit = Income − Expenditure = ₹320 − ₹240 = ₹80 Cr.',
    ],
    answer: 'CD Ratio = 80%  |  GNPA = ₹90 Cr  |  Net Profit = ₹80 Cr',
    takeaway: 'Exam setters love putting GNPA next to Deposits — always anchor GNPA% strictly to Advances.',
  },
  'q-data-interpretation:6': {
    title: 'Old Gap Shift Projection Shortcut',
    prompt: 'In 2025, Store S = 400 and Store Q = 200. In 2026, S falls by 8.25% while Q grows by 14%. Find the new gap (S − Q) via change tracking.',
    steps: [
      'Start with the old gap: 400 − 200 = 200.',
      'Compute each raw shift: ΔS = −8.25% of 400 = −33; ΔQ = +14% of 200 = +28.',
      'Apply New Gap = Old Gap + ΔS − ΔQ = 200 + (−33) − (+28) = 139.',
      'Verify directly: S = 367, Q = 228 → 367 − 228 = 139 ✓.',
    ],
    answer: 'New gap = 139',
    takeaway: 'Tracking deltas instead of rebuilding totals works even faster when percentage drops/gains are clean.',
  },

  // 23. q-mensuration (6)
  'q-mensuration:0': {
    title: 'Trapezium & Rhombus Area Check',
    prompt: 'Find the area of (a) a trapezium with parallel sides 12 cm and 18 cm and height 8 cm, and (b) a rhombus with diagonals 10 cm and 24 cm (plus its perimeter).',
    steps: [
      'Trapezium area = ½ × (sum of parallel sides) × height = ½ × (12 + 18) × 8 = ½ × 30 × 8 = 120 cm².',
      'Rhombus area = ½ × d₁ × d₂ = ½ × 10 × 24 = 120 cm².',
      'Bonus rhombus perimeter: diagonals bisect at 90° into half-lengths 5 cm and 12 cm → triplet (5, 12, 13) gives side = 13 cm.',
      'Perimeter = 4 × 13 = 52 cm.',
    ],
    answer: 'Trapezium: 120 cm²  |  Rhombus: 120 cm² (P = 52 cm)',
    takeaway: 'Always halve the sum of parallel sides in a trapezium and multiply half-diagonals with Pythagoras for rhombus sides.',
  },
  'q-mensuration:1': {
    title: 'Glued Cubes TSA Trap',
    prompt: 'Two solid cubes of edge 6 cm are glued face-to-face into a cuboid. Find its Volume, TSA, and space diagonal.',
    steps: [
      'Dimensions become l = 12 cm, b = 6 cm, h = 6 cm.',
      'Volume adds cleanly: 12 × 6 × 6 = 432 cm³ (matches 2 × 6³ = 432 ✓).',
      'TSA hides 2 glued faces (10 visible faces instead of 12!): 2(12×6 + 6×6 + 6×12) = 2(180) = 360 cm² (= 10 × 6²).',
      'Space diagonal = √(12² + 6² + 6²) = √(144 + 36 + 36) = √216 = 6√6 cm.',
    ],
    answer: 'V = 432 cm³,  TSA = 360 cm²,  Diag = 6√6 cm',
    takeaway: 'Joining two cubes keeps total Volume equal to 2s³ but shrinks TSA from 12s² down to 10s² because 2 faces vanish inside.',
  },
  'q-mensuration:2': {
    title: 'Hemisphere 3πr² & Cone Slant Height',
    prompt: 'A solid hemisphere and a solid cone both have radius r = 7 cm; the cone has height h = 24 cm. Find the TSA of each solid (use π = 22/7).',
    steps: [
      'Hemisphere TSA includes the flat circle base → 3πr² = 3 × (22/7) × 7 × 7 = 3 × 154 = 462 cm² (NOT 2πr² = 308!).',
      'Find cone slant height via (7, 24, 25) triplet: l = √(7² + 24²) = 25 cm.',
      'Cone TSA = πr(r + l) = (22/7) × 7 × (7 + 25) = 22 × 32 = 704 cm².',
    ],
    answer: 'Hemisphere TSA = 462 cm²  |  Cone TSA = 704 cm²',
    takeaway: 'For solid closed hemispheres always use 3πr², and use Pythagoras triplets to spot cone slant height immediately.',
  },
  'q-mensuration:3': {
    title: 'Displaced Cylinder Water-Rise',
    prompt: 'A cylindrical jar of radius 6 cm contains water. Dropping 3 identical submerged metal spheres raises the water level by 3 cm (no overflow). Find each sphere’s radius.',
    steps: [
      'Volume of displaced water slice = π × R² × Δh = π × 6² × 3 = 108π cm³.',
      'Volume of 3 identical spheres = 3 × (4/3)πr³ = 4πr³ (the 3 cancels 1/3 cleanly!).',
      'Equate and cancel π: 4r³ = 108 ⇒ r³ = 27 ⇒ r = 3 cm.',
      'Check: 1 sphere = 36π cm³, 3 spheres = 108π cm³ = π × 36 × 3 ✓.',
    ],
    answer: 'r = 3 cm',
    takeaway: 'Cancel π first whenever setting displaced water equal to submerged solids — the remaining arithmetic is tiny.',
  },
  'q-mensuration:4': {
    title: 'Inscribed Cylinder & 2×2 Circle Grid',
    prompt: 'Inside a solid cube of side 14 cm, find (a) the volume of the largest cylinder that fits inside, and (b) the radius of 4 equal max circles arranged 2×2 on one face.',
    steps: [
      'Largest cylinder touches all 4 side walls and top/bottom: radius r = s ÷ 2 = 7 cm, height h = s = 14 cm.',
      'Compute cylinder volume: (22/7) × 7² × 14 = 22 × 7 × 14 = 2,156 cm³ (divisible by 11 check: 2+5 − 1+6 = 0 ✓).',
      'Four circles in a 2×2 grid span 2 diameters across 14 cm: 2d = 14 ⇒ d = 7 cm.',
      'Divide diameter by 2 for each circle’s radius: r = 3.5 cm.',
    ],
    answer: '(a) V = 2,156 cm³   |   (b) r = 3.5 cm',
    takeaway: 'Match geometry edges directly (s = 2r for max cylinder, s = 2d for 2×2 circles, s = 3d for 3×3 circles).',
  },
  'q-mensuration:5': {
    title: '11-Divisibility Fast Option Filter',
    prompt: 'Without doing full multiplication, pick the exact area of a circle of radius 21 cm from: 1,382 | 1,386 | 1,390 | 1,394 cm² (use π = 22/7).',
    steps: [
      'Since A = (22/7) × 21 × 21 and 22 = 2 × 11 (with no factor dividing out 11), the answer MUST be divisible by 11.',
      'Compute |(odd-place digit sum) − (even-place digit sum)| for each option:',
      '1,382 → |9 − 5| = 4 (✗)  |  1,386 → |9 − 9| = 0 (✓)  |  1,390 → |10 − 3| = 7 (✗)  |  1,394 → |10 − 7| = 3 (✗).',
      'Confirm only if needed: 22 × 3 × 21 = 22 × 63 = 1,386 cm² ✓.',
    ],
    answer: '1,386 cm²',
    takeaway: 'Whenever π = 22/7 leaves 11 untouched, check 11-divisibility on options before multiplying.',
  },

  // 24. q-geometry-trig-apgp (6)
  'q-geometry-trig-apgp:0': {
    title: 'AP Term Count & Infinite GP Sum',
    prompt: 'Find (a) the number of terms and total sum of the AP 5, 9, 13, …, 81; and (b) the infinite sum of the GP 12 + 6 + 3 + …',
    steps: [
      'AP has a = 5, d = 4, l = 81. Term count n = [(81 − 5) ÷ 4] + 1 = 19 + 1 = 20 terms (don’t forget +1!).',
      'AP sum: S₂₀ = (20 ÷ 2) × (5 + 81) = 10 × 86 = 860.',
      'Infinite GP has a = 12, r = 6 ÷ 12 = 1/2 (|r| < 1, so it converges!).',
      'Infinite GP sum: S∞ = a ÷ (1 − r) = 12 ÷ (1 − 1/2) = 12 ÷ 1/2 = 24.',
    ],
    answer: '(a) n = 20, S₂₀ = 860   |   (b) S∞ = 24',
    takeaway: 'Always add +1 when counting terms in an AP, and check |r| < 1 before using a ÷ (1 − r).',
  },
  'q-geometry-trig-apgp:1': {
    title: 'Similar Triangles & Trapezium Split',
    prompt: 'In △ABC, line DE is parallel to BC and cuts sides AB and AC so that AD : DB = 2 : 3. Find Area(△ADE) : Area(△ABC) and Area(△ADE) : Area(trapezium DBCE).',
    steps: [
      'Since DE ∥ BC, △ADE is similar to △ABC by AA similarity.',
      'Build the FULL side ratio carefully: AB = AD + DB = 2 + 3 = 5 parts (so AD : AB = 2 : 5, NOT 2 : 3!).',
      'Square the side ratio for areas: Area(△ADE) : Area(△ABC) = 2² : 5² = 4 : 25.',
      'Subtract △ADE from △ABC to get the trapezium: 25 − 4 = 21 parts → △ADE : DBCE = 4 : 21.',
    ],
    answer: '△ADE : △ABC = 4 : 25   |   △ADE : DBCE = 4 : 21',
    takeaway: 'Always square the side ratio (AD : AB, never AD : DB) to move from lengths to areas in similar triangles.',
  },
  'q-geometry-trig-apgp:2': {
    title: 'Central, Inscribed & Cyclic Angles',
    prompt: 'Chord AB subtends ∠AOB = 100° at circle center O. Point P lies on the major arc AB and point Q lies on the minor arc AB. Find ∠APB and ∠AQB.',
    steps: [
      'The inscribed angle on the major arc equals HALF the central angle on the same arc: ∠APB = ½ × 100° = 50°.',
      'Points A, P, B, Q all lie on the circle, forming cyclic quadrilateral APBQ.',
      'Opposite angles of a cyclic quadrilateral sum to 180° → ∠AQB = 180° − 50° = 130°.',
      'Double-check via reflex center angle: (360° − 100°) ÷ 2 = 260° ÷ 2 = 130° ✓.',
    ],
    answer: '∠APB = 50°,  ∠AQB = 130°',
    takeaway: 'Combine "inscribed = ½ central" with "cyclic opposite angles = 180°" to unlock almost any circle angle puzzle.',
  },
  'q-geometry-trig-apgp:3': {
    title: 'Scale Down to Spot the Triplet',
    prompt: 'A right triangle has hypotenuse 34 cm and one leg 16 cm. Find the other leg and the triangle’s area without squaring 34.',
    steps: [
      'Divide both given sides by their common factor 2: (16, ?, 34) ÷ 2 → (8, ?, 17).',
      'Recognize the primitive Pythagoras triplet (8, 15, 17).',
      'Scale back up by 2: missing leg = 15 × 2 = 30 cm (check: 16² + 30² = 256 + 900 = 1,156 = 34² ✓).',
      'Area = ½ × base × height = ½ × 16 × 30 = 240 cm².',
    ],
    answer: 'Other leg = 30 cm,  Area = 240 cm²',
    takeaway: 'Divide given sides by their GCD first — scaled triplets hide in plain sight across Geometry and Mensuration.',
  },
  'q-geometry-trig-apgp:4': {
    title: 'Two-Point Tower Elevation (30° to 60°)',
    prompt: 'From level ground, a tower’s top has angle of elevation 30°. Walking 20 m closer raises the elevation to 60°. Find the tower’s height h.',
    steps: [
      'Let x be the remaining distance after walking closer. At 60°: tan 60° = h ÷ x = √3 ⇒ x = h ÷ √3.',
      'At the starting point (x + 20 away): tan 30° = h ÷ (x + 20) = 1 ÷ √3 ⇒ x + 20 = h√3.',
      'Eliminate x by subtracting the two equations: h√3 − (h ÷ √3) = 20 ⇒ (3h − h) ÷ √3 = 20.',
      'Solve 2h ÷ √3 = 20 ⇒ h = 10√3 m (≈ 17.32 m). Check: x = 10 m, x + 20 = 30 m; 10√3 ÷ 30 = 1/√3 ✓.',
    ],
    answer: 'h = 10√3 m  (≈ 17.32 m)',
    takeaway: 'For any 30° → 60° approach by distance d, notice the clean shortcut h = (d ÷ 2)√3 and near distance x = d ÷ 2.',
  },
  'q-geometry-trig-apgp:5': {
    title: 'Power Tower, Log Merge & Rationalize',
    prompt: 'Simplify: (2³)² ÷ 2⁴  +  log₁₀(25) + log₁₀(4)  +  6 ÷ (√5 − √2).',
    steps: [
      'Exponent trap check: (2³)² = 2^(3×2) = 2⁶ (NOT 2⁹!). Divide: 2⁶ ÷ 2⁴ = 2⁶⁻⁴ = 2² = 4.',
      'Merge logs with same base: log₁₀(25) + log₁₀(4) = log₁₀(25 × 4) = log₁₀(100) = 2.',
      'Rationalize by multiplying top & bottom by conjugate (√5 + √2): 6(√5 + √2) ÷ (5 − 2) = 2(√5 + √2).',
      'Combine all three parts: 4 + 2 + 2√5 + 2√2 = 6 + 2√5 + 2√2.',
    ],
    answer: '6 + 2√5 + 2√2',
    takeaway: 'Keep (aᵐ)ⁿ = aᵐⁿ distinct from a^(m^n), merge added logs into products, and clear surds with conjugates.',
  },
};
