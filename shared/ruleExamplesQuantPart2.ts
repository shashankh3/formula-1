import type { RuleQuickExample } from './ruleExamplesTypes';

/**
 * Rich step-by-step worked examples for Quantitative Aptitude Part 2
 * (Chapters 11–18, 53 rules: q-ratio-crossmult through q-boats-streams).
 */
export const QUANT_RULE_EXAMPLES_PART_2: Record<string, RuleQuickExample> = {
  // 11. q-ratio-crossmult (7)
  'q-ratio-crossmult:0': {
    title: 'Chain Three Ratios via LCM',
    prompt: 'If A : B = 2 : 3 and B : C = 4 : 5, find the combined ratio A : B : C (and A’s share out of ₹700).',
    steps: [
      'Spot the shared linking term B: it is 3 in the first ratio and 4 in the second, so they are on different scales.',
      'Find LCM(3, 4) = 12 so both ratios describe B using the exact same number of parts.',
      'Scale A : B = 2 : 3 by ×4 → 8 : 12. Scale B : C = 4 : 5 by ×3 → 12 : 15.',
      'Merge directly now that B matches: A : B : C = 8 : 12 : 15 (check: 8 + 12 + 15 = 35 parts).',
      'For ₹700 total: 1 part = 700 ÷ 35 = ₹20, so A = 8 × ₹20 = ₹160.',
    ],
    answer: 'A : B : C = 8 : 12 : 15 (A’s share = ₹160; check: 160 + 240 + 300 = ₹700)',
    takeaway: 'Always scale the entire ratio pair when matching the shared middle term — never adjust B alone.',
  },
  'q-ratio-crossmult:1': {
    title: 'Direct Ratio-Sum Total Match',
    prompt: 'Toys sold by shops A, B, and C are in the ratio 30 : 25 : 19, and total toys sold across all three shops are 148. Find B’s sales.',
    steps: [
      'Add the raw ratio parts before introducing any variable: 30 + 25 + 19 = 74 parts.',
      'Compare 74 parts with the actual total 148: notice 148 ÷ 74 = 2 cleanly.',
      'So 1 ratio part = 2 actual toys — no algebra or long division needed.',
      'Multiply B’s share by 2: B = 25 × 2 = 50 toys.',
    ],
    answer: '50 toys (check: A = 60, B = 50, C = 38 → 60 + 50 + 38 = 148)',
    takeaway: 'Checking the sum of ratio parts first often hands you a ×1 or ×2 multiplier in one second.',
  },
  'q-ratio-crossmult:2': {
    title: 'Bridge Variable in Mains Caselet',
    prompt: 'Wooden toys at shops A and B are in ratio 2 : 3. Plastic toys at shop B equal wooden toys at shop A. If total toys at B equal 100, find wooden toys at B.',
    steps: [
      'Assign one shared letter k to the given base ratio: W_A = 2k and W_B = 3k.',
      'Use the bridge clue (Plastic at B = Wooden at A) to write P_B = W_A = 2k in the same letter k.',
      'Sum shop B’s toys: Total B = W_B + P_B = 3k + 2k = 5k.',
      'Set 5k = 100 ⇒ k = 20, then evaluate W_B = 3 × 20 = 60.',
    ],
    answer: '60 wooden toys at B (check: W_A = 40, P_B = 40, W_B = 60 → Total B = 100)',
    takeaway: 'One bridge equality collapses two separate items into a single variable k.',
  },
  'q-ratio-crossmult:3': {
    title: 'Cross-Multiplication for Unequal Savings',
    prompt: 'The incomes of A and B are in ratio 5 : 3 and their expenditures are in ratio 9 : 5. If A saves ₹2,600 and B saves ₹1,800, find A’s income.',
    steps: [
      'Stack the three rows: Top (Income) = 5 : 3, Middle (Expenditure) = 9 : 5, Bottom (Changes) = −2,600 and −1,800.',
      'Compute the ratio cross-product gap: |5×5 − 3×9| = |25 − 27| = 2 units.',
      'Both changes are decreases (same sign −), so SUBTRACT the bottom cross-products: |9×1,800 − 5×2,600| = |16,200 − 13,000| = ₹3,200.',
      'Equate: 2 units = ₹3,200 ⇒ 1 unit = ₹1,600.',
      'Plug 1 unit into the TOP (Income) row: A = 5 × ₹1,600 = ₹8,000.',
    ],
    answer: '₹8,000 (check: B = ₹4,800; exp = 5,400 and 3,000 → 5,400 : 3,000 = 9 : 5)',
    takeaway: 'Same-direction changes subtract at the bottom, opposite-direction changes add — and always plug 1 unit into the TOP row.',
  },
  'q-ratio-crossmult:4': {
    title: 'Same-Difference Gap Equalizer',
    prompt: 'Present ages of A and B are in ratio 3 : 5. After 8 years, their ratio becomes 5 : 7. Find B’s present age.',
    steps: [
      'Both A and B age by the exact same +8 years, so their actual age gap stays constant.',
      'Check the ratio gaps: Initial (5 − 3) = 2 parts; Final (7 − 5) = 2 parts — already equal!',
      'Compare either person’s jump: A rises from 3 to 5 (+2 parts) and B rises from 5 to 7 (+2 parts).',
      'Equate +2 parts = 8 years ⇒ 1 part = 4 years.',
      'Multiply B’s present share: B = 5 × 4 = 20 years.',
    ],
    answer: '20 years (check: now 12 : 20 = 3 : 5; in 8 yrs 20 : 28 = 5 : 7)',
    takeaway: 'Whenever both quantities shift equally, match their ratio gap instead of cross-multiplying.',
  },
  'q-ratio-crossmult:5': {
    title: 'Mean, Third & Fourth Proportionals',
    prompt: 'Find the mean proportional of 4 and 9, the third proportional of 4 and 6, and the fourth proportional of 3, 6, and 8.',
    steps: [
      'Mean proportional of (a, b) = √(a × b) = √(4 × 9) = √36 = 6.',
      'Third proportional of (a, b) = b² ÷ a = 6² ÷ 4 = 36 ÷ 4 = 9 (note: 4/6 = 6/9).',
      'Fourth proportional of (a, b, c) = (b × c) ÷ a = (6 × 8) ÷ 3 = 48 ÷ 3 = 16 (note: 3/6 = 8/16).',
    ],
    answer: 'Mean = 6, Third = 9, Fourth = 16',
    takeaway: 'Keep term order strict — third proportional of (4, 6) puts the second number 6² on top, not 4².',
  },
  'q-ratio-crossmult:6': {
    title: 'Convert Split % Straight to Ratio',
    prompt: 'In a class, 45% of students are boys and there are 110 girls. How many boys are in the class?',
    steps: [
      'Since boys and girls make up 100% of the class, girls = 100% − 45% = 55%.',
      'Write the direct ratio Boys : Girls = 45 : 55 and divide both sides by 5 → 9 : 11.',
      'Link girls directly: 11 parts = 110 girls ⇒ 1 part = 10 students.',
      'Calculate boys: 9 × 10 = 90 boys (no need to compute total 200 first!).',
    ],
    answer: '90 boys (check: 90 ÷ 200 = 45%)',
    takeaway: 'Turning a split percentage directly into Boys : Girls lets you jump from one subgroup to the other in one blink.',
  },

  // 12. q-averages-deviation (6)
  'q-averages-deviation:0': {
    title: 'Weighted Deviation Around Smart Base',
    prompt: '20 boys average 60% marks and 10 girls average 90% marks. Find the combined class average.',
    steps: [
      'Simplify group sizes to their ratio to keep math tiny: 20 : 10 = 2 : 1 (total weight = 3).',
      'Pick a clean Assumed Base equal to the lower group average: Base = 60%.',
      'Compute weighted deviations: boys = 2 × (60 − 60) = 0; girls = 1 × (90 − 60) = +30.',
      'Divide total deviation by total weight: +30 ÷ 3 = +10%, then add to base: 60% + 10% = 70%.',
    ],
    answer: '70% (check: (1,200 + 900) ÷ 30 = 2,100 ÷ 30 = 70%)',
    takeaway: 'Never take the plain average (75%) when groups have unequal sizes — always weight deviations by count.',
  },
  'q-averages-deviation:1': {
    title: 'New Member Joins (Use N + 1)',
    prompt: 'The average weight of 10 students is 48 kg. When a teacher joins, the average rises to 50 kg. Find the teacher’s weight.',
    steps: [
      'Spot the keyword "joins": headcount expands from N = 10 to N + 1 = 11 people.',
      'Compute the average shift: d = 50 − 48 = +2 kg per person.',
      'Apply New = Old Avg + (N + 1) × d = 48 + (11 × 2) = 48 + 22 = 70 kg.',
    ],
    answer: '70 kg (check: (10×48 + 70) ÷ 11 = 550 ÷ 11 = 50 kg)',
    takeaway: 'A newcomer must lift their own new seat as well as the existing N seats, so multiply shift by N + 1.',
  },
  'q-averages-deviation:2': {
    title: 'Member Replaced (N Stays Fixed)',
    prompt: 'The average weight of 10 students is 48 kg. A 40 kg student is replaced by a new student, raising the average to 50 kg. Find the new student’s weight.',
    steps: [
      'Spot the keyword "replaced": one leaves and one enters, so N stays fixed at 10.',
      'Compute the average shift: d = 50 − 48 = +2 kg per student.',
      'Total extra weight brought over the departed student = N × d = 10 × 2 = +20 kg.',
      'Add that surplus to the REPLACED student (not the old average!): 40 + 20 = 60 kg.',
    ],
    answer: '60 kg (check: (480 − 40 + 60) ÷ 10 = 500 ÷ 10 = 50 kg)',
    takeaway: 'Replacement keeps headcount at N and adds N × d directly onto the departed person’s value.',
  },
  'q-averages-deviation:3': {
    title: 'Member Leaves (Use N − 1)',
    prompt: 'Six friends have an average age of 30 years. When one leaves, the remaining five average 32 years. Find the age of the friend who left.',
    steps: [
      'Spot the keyword "leaves": remaining group size drops from N = 6 to N − 1 = 5.',
      'Because the average ROSE by +2 years when they left, the departing friend was BELOW the old average.',
      'Apply Departed = Old Avg − (N − 1) × d = 30 − (5 × 2) = 30 − 10 = 20 years.',
    ],
    answer: '20 years (check: (180 − 20) ÷ 5 = 160 ÷ 5 = 32 years)',
    takeaway: 'Someone leaving and raising the group average means they were pulling it down — subtract (N − 1) × d.',
  },
  'q-averages-deviation:4': {
    title: 'Middle Term of Consecutive Even AP',
    prompt: 'Find the average of 7 consecutive even numbers starting from 10.',
    steps: [
      'List the first and last terms without summing everything: since consecutive even numbers step by 2, the 7th term is 10 + 6 × 2 = 22.',
      'For any evenly spaced sequence (AP), Average = (First + Last) ÷ 2 = (10 + 22) ÷ 2 = 16.',
      'Cross-check using the middle (4th) term of 10, 12, 14, 16, 18, 20, 22 → 16.',
    ],
    answer: '16',
    takeaway: 'With an odd count of evenly spaced terms, the average is always the exact middle term.',
  },
  'q-averages-deviation:5': {
    title: 'Round Only at the Final Step',
    prompt: 'A student scored 26, 27, and 27 in three quizzes. Find the average rounded to the nearest whole number — and the minimum integer score needed in quiz 4 to average at least 28.',
    steps: [
      'Sum the three scores accurately first: 26 + 27 + 27 = 80.',
      'Divide by 3: 80 ÷ 3 = 26.67 → since .67 ≥ .50, it rounds UP to 27.',
      'For quiz 4 to push the 4-quiz average to at least 28, total must reach 4 × 28 = 112.',
      'Subtract current exact total (80, not the rounded 27 × 3 = 81!): 112 − 80 = 32.',
    ],
    answer: 'Rounded avg = 27; minimum 4th score = 32 (check: (80 + 32) ÷ 4 = 28)',
    takeaway: 'Never reuse a rounded intermediate average to compute a target sum — always keep exact totals until the final step.',
  },

  // 13. q-profit-loss (8)
  'q-profit-loss:0': {
    title: 'Direct CP to MP Ratio Bridge',
    prompt: 'A shopkeeper allows a 20% discount on MRP and still earns a 25% profit. Find CP : MP (and MP if CP = ₹640).',
    steps: [
      'Apply the Golden Bridge directly: CP ÷ MP = (100 − D%) ÷ (100 + P%).',
      'Plug in D = 20 and P = 25 → CP : MP = (100 − 20) : (100 + 25) = 80 : 125.',
      'Simplify by dividing both terms by 5 → CP : MP = 16 : 25.',
      'If CP = ₹640, then 16 parts = ₹640 ⇒ 1 part = ₹40 ⇒ MP = 25 × ₹40 = ₹1,000.',
    ],
    answer: 'CP : MP = 16 : 25 (MP = ₹1,000; check: 20% off ₹1,000 = ₹800, which is +25% on ₹640)',
    takeaway: 'Discount always pairs with CP on top and Profit pairs with MP underneath in the CP ÷ MP bridge.',
  },
  'q-profit-loss:1': {
    title: 'Markup Followed by Discount Net %',
    prompt: 'An article is marked 50% above Cost Price and then sold at a 25% discount. Find the net profit percentage.',
    steps: [
      'Set M = +50 and D = 25 in Net Profit % = M − D − (M × D) ÷ 100.',
      'Compute the linear gap first: 50 − 25 = 25.',
      'Subtract the overlap term because discount acts on the inflated MP: (50 × 25) ÷ 100 = 12.5.',
      'Final net profit = 25 − 12.5 = +12.5% (same as multiplying 3/2 × 3/4 = 9/8 = +1/8).',
    ],
    answer: '12.5% profit (check: CP ₹100 → MP ₹150 → SP ₹112.50)',
    takeaway: 'Subtracting M − D alone ignores the discount taken on the markup slice — always subtract (M × D) ÷ 100.',
  },
  'q-profit-loss:2': {
    title: 'Single Equivalent Successive Discount',
    prompt: 'Find the single equivalent discount equal to two successive discounts of 20% and 10%.',
    steps: [
      'Plug D₁ = 20 and D₂ = 10 into D₁ + D₂ − (D₁ × D₂) ÷ 100.',
      'Add both discounts first: 20 + 10 = 30.',
      'Subtract the discount-on-discount overlap: (20 × 10) ÷ 100 = 2.',
      'Result: 30 − 2 = 28% (check on ₹100: ₹100 → ₹80 → ₹72, total off = ₹28).',
    ],
    answer: '28% single discount (never 30%!)',
    takeaway: 'Successive discounts always sum to strictly LESS than D₁ + D₂ because the second cut hits a smaller price.',
  },
  'q-profit-loss:3': {
    title: 'Buy X Get Y Free Denominator',
    prompt: 'A clothing store advertises "Buy 3 Shirts, Get 1 Free". What is the effective discount percentage?',
    steps: [
      'Count total shirts leaving the store: X + Y = 3 paid + 1 free = 4 shirts.',
      'Count free shirts given away: Y = 1 shirt.',
      'Apply Discount % = Free ÷ Total × 100 = (1 ÷ 4) × 100 = 25%.',
    ],
    answer: '25% discount (NOT 33.33%!)',
    takeaway: 'Always divide free items by TOTAL items taken home (X + Y), never by paid items alone (X).',
  },
  'q-profit-loss:4': {
    title: 'Faulty Weight (Dishonest Seller) Gain %',
    prompt: 'A grocer claims to sell rice at cost price but uses an 800 g weight instead of 1 kg (1,000 g). Find his actual gain %.',
    steps: [
      'Identify what the customer pays for (Claimed = 1,000 g) and what leaves the shop (Actual cost = 800 g).',
      'Compute the stolen gap: 1,000 − 800 = 200 g.',
      'Divide by the grocer’s TRUE cost (800 g given, never 1,000 g!): (200 ÷ 800) × 100 = 25%.',
    ],
    answer: '25% profit (NOT 20%!)',
    takeaway: 'In faulty-weight problems, your denominator is always the ACTUAL weight handed over, because that is what the seller paid for.',
  },
  'q-profit-loss:5': {
    title: 'CP of X = SP of Y (and SP Profit Base)',
    prompt: '(a) CP of 12 pens equals SP of 10 pens. (b) Selling 33 m of cloth yields a profit equal to SP of 11 m. Find profit % in both.',
    steps: [
      'For (a), write 12 × CP = 10 × SP → swap to get CP ÷ SP = 10 ÷ 12.',
      'So gain on 10 is 2 → Profit % = (2 ÷ 10) × 100 = 20%.',
      'For (b), profit equals SP of K = 11 out of N = 33 sold, so actual CP = (N − K) = 33 − 11 = 22 m of SP.',
      'Divide profit by CP base: (11 ÷ 22) × 100 = 50%.',
    ],
    answer: '(a) 20% profit   |   (b) 50% profit',
    takeaway: 'When profit is measured in SP of K items, subtract K from N for the CP base (for loss, add K to N).',
  },
  'q-profit-loss:6': {
    title: 'Equal Selling Price Twin Trap',
    prompt: 'A trader sells two chairs at ₹1,200 each — gaining 20% on one and losing 20% on the other. Find the net % and rupee result.',
    steps: [
      'Recognize EQUAL Selling Price with equal +x% and −x% (x = 20) — this is ALWAYS a net loss.',
      'Apply Net Loss % = (x² ÷ 100)% = (20² ÷ 100)% = 400 ÷ 100 = 4% loss.',
      'Verify in rupees: CP₁ = 1,200 ÷ 1.2 = ₹1,000; CP₂ = 1,200 ÷ 0.8 = ₹1,500.',
      'Total CP = ₹2,500 vs Total SP = ₹2,400 → loss = ₹100 (and 100 ÷ 2,500 = 4%).',
    ],
    answer: '4% net loss (₹100 loss)',
    takeaway: 'Same CP at ±x% breaks even at 0%, while same SP at ±x% always loses (x² ÷ 100)%.',
  },
  'q-profit-loss:7': {
    title: 'Profit Per Unit DI Shortcut',
    prompt: 'Shops A and B both buy a notebook at ₹300 and sell at 20% profit. If A sells 15 notebooks and B sells 10, find combined profit.',
    steps: [
      'Since CP and profit % match across both shops, compute profit per unit once: 20% of ₹300 = ₹60.',
      'Add the unit counts first instead of calculating total SP for each shop: 15 + 10 = 25 notebooks.',
      'Multiply units × profit per unit: 25 × ₹60 = ₹1,500.',
    ],
    answer: '₹1,500 (skip computing SP = ₹360 and revenue = ₹9,000 entirely!)',
    takeaway: 'Lock profit per unit whenever CP and margin stay constant across DI rows.',
  },

  // 14. q-si-ci (7)
  'q-si-ci:0': {
    title: 'SI Linear n-Times Interest Parts',
    prompt: 'A sum at Simple Interest doubles itself in 5 years. In how many years will it triple at the same rate?',
    steps: [
      'Convert "doubles" to interest earned: 2P − P = 1P of interest earned in 5 years.',
      'Convert "triples" to interest needed: 3P − P = 2P of interest.',
      'Apply (n₁ − 1) ÷ T₁ = (n₂ − 1) ÷ T₂ → (2 − 1) ÷ 5 = (3 − 1) ÷ T₂ → 1 ÷ 5 = 2 ÷ T₂.',
      'Solve T₂ = 2 × 5 = 10 years.',
    ],
    answer: '10 years (check: at R = 20% p.a., ₹100 earns ₹20/yr → +₹100 in 5y, +₹200 in 10y)',
    takeaway: 'Under SI, count the (n − 1) parts of extra interest you earn — never multiply time directly by n.',
  },
  'q-si-ci:1': {
    title: 'CI Compounding Power Rule',
    prompt: 'A sum at Compound Interest doubles itself in 5 years. In how many years will it become 8 times itself?',
    steps: [
      'Express the target multiple as a power of the first multiple: 8 = 2³ (so exponent m = 3).',
      'Each 5-year block multiplies the balance by ×2, so 3 blocks give ×2 × 2 × 2 = ×8.',
      'Multiply block length by exponent: m × T = 3 × 5 = 15 years.',
    ],
    answer: '15 years (never 7 × 5 = 35 years!)',
    takeaway: 'SI adds (n − 1) steps; CI multiplies in powers kᵐ across equal time blocks.',
  },
  'q-si-ci:2': {
    title: 'Memorized 2-Year Effective CI Rate',
    prompt: 'Find the 2-year Compound Interest on ₹10,000 at 12% p.a. compounded annually.',
    steps: [
      'Recall (or build) the 2-year effective CI rate: R + R + R² ÷ 100 = 12 + 12 + 144 ÷ 100.',
      'Simplify: 24 + 1.44 = 25.44% effective CI rate.',
      'Multiply directly by principal: 25.44% × ₹10,000 = ₹2,544.',
    ],
    answer: '₹2,544 (check: Year 1 = ₹1,200; Year 2 = ₹1,200 + ₹144 = ₹1,344 → total ₹2,544)',
    takeaway: 'Converting 2-year CI into a single % of Principal removes exponent work completely.',
  },
  'q-si-ci:3': {
    title: '3-Year (CI − SI) Fraction Ratio',
    prompt: 'Find the difference between 3-year Compound Interest and 3-year Simple Interest on ₹10,000 at 10% p.a.',
    steps: [
      'Convert rate to a unit fraction: 10% = 1/10, so n = 10.',
      'Apply the 3-year ratio (CI − SI) : P = (3n + 1) : n³ = (30 + 1) : 10³ = 31 : 1,000.',
      'Match principal: 1,000 parts = ₹10,000 ⇒ 1 part = ₹10.',
      'Multiply difference parts: 31 × ₹10 = ₹310.',
    ],
    answer: '₹310 (check: 3Y CI = ₹3,310; 3Y SI = ₹3,000 → diff = ₹310)',
    takeaway: 'When R = 1/n, lock 1 : n² for 2 years and (3n + 1) : n³ for 3 years.',
  },
  'q-si-ci:4': {
    title: 'Rate % From 2Y SI and CI',
    prompt: 'On a certain sum, 2-year SI is ₹400 and 2-year CI is ₹420. Find the annual rate R% and Principal P.',
    steps: [
      'Split 2-year SI evenly to get 1-year interest: SI₁ = ₹400 ÷ 2 = ₹200.',
      'Compute the extra CI slice: CI₂ − SI₂ = ₹420 − ₹400 = ₹20 (this is Year 2 interest on Year 1’s ₹200).',
      'Divide by 1-year SI (never full ₹400!): R = (20 ÷ 200) × 100 = 10% p.a.',
      'Recover Principal: 10% of P = ₹200 ⇒ P = ₹2,000.',
    ],
    answer: 'R = 10% p.a., P = ₹2,000 (check: Year 1 = ₹200; Year 2 = ₹200 + ₹20 = ₹220)',
    takeaway: 'Divide (CI₂ − SI₂) by ONE year of SI (half of SI₂) — dividing by full 2Y SI cuts your rate in half.',
  },
  'q-si-ci:5': {
    title: '8-Monthly Compounding Conversion',
    prompt: '₹12,500 is invested at 12% p.a. for 2 years, compounded every 8 months. Find the effective rate, periods, and final amount.',
    steps: [
      'Compute compounding frequency per year: k = 12 ÷ 8 = 1.5 cycles/year.',
      'Divide annual rate by k: effective rate per cycle = 12% ÷ 1.5 = 8%.',
      'Multiply years by k: total periods = 2 × 1.5 = 3 cycles (three 8-month blocks = 24 months).',
      'Compute amount using ×(27/25) per cycle: 12,500 × (1.08)³ = 12,500 × 1.259712 = ₹15,746.40.',
    ],
    answer: '8% per cycle for 3 cycles; Amount = ₹15,746.40',
    takeaway: 'Always scale rate down by k and periods up by k where k = 12 ÷ m months.',
  },
  'q-si-ci:6': {
    title: 'Equal CI Annual Installments',
    prompt: '₹2,100 is borrowed at 10% p.a. CI and repaid in 2 equal annual installments. Find each installment.',
    steps: [
      'Convert 10% into a 1-year growth ratio: 10 → 11 (since 1 + 1/10 = 11/10).',
      'Write 2-year row by squaring: 10² → 11² = 100 → 121.',
      'Scale row 1 by ×11 so both installments match at 121: row 1 becomes 110 → 121.',
      'Sum principal parts: 110 + 100 = 210 parts = ₹2,100 ⇒ 1 part = ₹10.',
      'Evaluate each installment: 121 × ₹10 = ₹1,210.',
    ],
    answer: '₹1,210 per year (check: after yr 1, 2,310 − 1,210 = 1,100; after yr 2, 1,210 − 1,210 = 0)',
    takeaway: 'Equalize the right-hand installment column first, then sum the left-hand present-value column to match the loan.',
  },

  // 15. q-ab-successive (6)
  'q-ab-successive:0': {
    title: 'AB Rule Constant Expenditure',
    prompt: 'Petrol price rises by 25%. By what percentage must a family cut petrol consumption to keep monthly spend unchanged?',
    steps: [
      'Convert the price rise into a fraction: +25% = +1/4 (so x = 1, y = 4).',
      'Since Price × Qty = Constant, keep numerator 1 and add it to the denominator: −1 ÷ (4 + 1) = −1/5.',
      'Convert −1/5 to percentage: −20%.',
    ],
    answer: '20% reduction (check: 1.25 × 0.80 = 1.00 exactly)',
    takeaway: 'Rising by +x/y always cancels with dropping by −x/(y + x) — never the same percentage.',
  },
  'q-ab-successive:1': {
    title: 'Benchmark Fraction Pair Swap',
    prompt: 'If sugar price jumps by 16.67%, by what exact % must consumption fall to keep spending identical?',
    steps: [
      'Recognize the standard benchmark fraction: +16.67% ≈ +1/6.',
      'Recall its immediate AB partner: +1/6 swaps straight to −1/7.',
      'Convert −1/7 to decimal: −14.29% (often printed 14.28%).',
    ],
    answer: '14.29% reduction (check: 7/6 × 6/7 = 1)',
    takeaway: 'Memorizing the chain 1/2 ↔ 1/3 ↔ 1/4 ↔ 1/5 ↔ 1/6 ↔ 1/7 solves constant-product problems on sight.',
  },
  'q-ab-successive:2': {
    title: '2D Area Successive % Change',
    prompt: 'A rectangle’s length increases by 20% and its breadth decreases by 10%. Find the net % change in area.',
    steps: [
      'Because Area = Length × Breadth, apply Net % = a + b + (a × b) ÷ 100 with a = +20 and b = −10.',
      'Compute linear part: 20 + (−10) = +10.',
      'Add product term with sign: (20 × −10) ÷ 100 = −2.',
      'Combine: +10 − 2 = +8% (increase).',
    ],
    answer: '+8% increase (check: 12 × 9 = 108 vs 10 × 10 = 100)',
    takeaway: 'Carry explicit (+) and (−) signs into both parts of a + b + ab/100 so you never flip the final sign.',
  },
  'q-ab-successive:3': {
    title: 'Equal Rise Then Fall Net Drop',
    prompt: 'An employee’s salary is raised by 25% and later cut by 25%. Find the net % change from the original salary.',
    steps: [
      'Recognize equal opposite changes (+x% and −x% with x = 25) — the net result is always a drop, never 0%.',
      'Apply the shortcut −(x² ÷ 100)% = −(25² ÷ 100)% = −625 ÷ 100 = −6.25%.',
      'Verify on ₹100 salary: after +25% it becomes ₹125; cutting 25% removes ₹31.25, leaving ₹93.75 (−6.25%).',
    ],
    answer: '6.25% net decrease (check: ₹100 → ₹125 → ₹93.75)',
    takeaway: 'Any +x% followed by −x% (in either order) always shrinks the original by (x² ÷ 100)%.',
  },
  'q-ab-successive:4': {
    title: '3-Step Ratio Multiplier Chain',
    prompt: 'A town’s population changes by +10% in year 1, +20% in year 2, and −25% in year 3. Find the overall % change.',
    steps: [
      'Turn each step into its exact multiplier fraction: +10% = 11/10, +20% = 6/5, −25% = 3/4.',
      'Multiply all three across: (11 × 6 × 3) ÷ (10 × 5 × 4) = 198 ÷ 200.',
      'Simplify to out of 100: 198 ÷ 200 = 99 ÷ 100 = 99% of original population.',
      'Subtract 100%: 99% − 100% = −1% net change.',
    ],
    answer: '1% net decrease',
    takeaway: 'For 3 or more successive changes, fraction multipliers beat repeating a + b + ab/100 every time.',
  },
  'q-ab-successive:5': {
    title: 'Election Valid Votes Successive Trap',
    prompt: 'Out of 10,000 enrolled voters, 10% did not cast a vote, and 10% of the votes CAST were invalid. How many valid votes remained?',
    steps: [
      'Notice "10% of the votes cast" is successive on the surviving pool (NOT 10% of 10,000).',
      'Votes cast = 10,000 × (9/10) = 9,000 votes.',
      'Valid votes = 9,000 × (9/10) = 8,100 votes (900 invalid, not 1,000!).',
    ],
    answer: '8,100 valid votes (note: if the prompt said "10% of total list invalid", it would be 8,000)',
    takeaway: 'Check whether each % acts on the remaining cast pool (multiply) or the original total list (subtract).',
  },

  // 16. q-time-work-pipes (7)
  'q-time-work-pipes:0': {
    title: 'Basic LCM Bricks Setup',
    prompt: 'A can finish a job in 12 days and B can finish it in 18 days. How many days will they take working together?',
    steps: [
      'Set Total Work = LCM(12, 18) = 36 units (zero fractions!).',
      'Find daily speeds: A = 36 ÷ 12 = 3 units/day; B = 36 ÷ 18 = 2 units/day.',
      'Add combined daily speed: 3 + 2 = 5 units/day.',
      'Divide Total Work by combined speed: 36 ÷ 5 = 7.2 days (7⅕ days).',
    ],
    answer: '7.2 days (7 days 4.8 hrs)',
    takeaway: 'Always replace 1/x work rates with integer LCM bricks to avoid fraction addition mistakes.',
  },
  'q-time-work-pipes:1': {
    title: 'Inlet Pipe Plus Drain Leak',
    prompt: 'An inlet fills a tank in 10 hours, while a leak at the bottom empties a full tank in 15 hours. If both are open, how long to fill the tank?',
    steps: [
      'Set Tank Capacity = LCM(10, 15) = 30 units.',
      'Assign signed speeds: Inlet = +30 ÷ 10 = +3 units/hr; Leak = −30 ÷ 15 = −2 units/hr.',
      'Compute net fill speed: +3 − 2 = +1 unit/hr (positive, so tank fills).',
      'Time to fill = 30 ÷ 1 = 30 hours.',
    ],
    answer: '30 hours',
    takeaway: 'Give every outlet/leak a negative sign so net speed instantly shows whether the tank fills or empties.',
  },
  'q-time-work-pipes:2': {
    title: 'Quits Before Finish vs After Start',
    prompt: 'A (10 days) and B (15 days) start together. (a) A leaves 2 days BEFORE finish. (b) Instead, A leaves 2 days AFTER start. Find total days for each.',
    steps: [
      'Set Total Work = LCM(10, 15) = 30 units → A = 3/day, B = 2/day (together = 5/day).',
      '(a) Left 2 days BEFORE finish → pretend A stayed! ADD A’s missed work (2 × 3 = 6) → 36 ÷ 5 = 7.2 days.',
      '(b) Left 2 days AFTER start → SUBTRACT work done by A & B in 2 days (2 × 5 = 10) → left = 20 units.',
      'In (b), B alone finishes 20 units at 2/day in 10 more days → total = 2 + 10 = 12 days.',
    ],
    answer: '(a) 7.2 days   |   (b) 12 days',
    takeaway: 'Before finish = ADD missed work & divide by all; after start = SUBTRACT done work & divide by remaining.',
  },
  'q-time-work-pipes:3': {
    title: 'Efficiency From Half-Work Time Ratio',
    prompt: 'A and B together complete half a job in 1/4 the time C takes for the full job. Find the efficiency ratio (A + B) : C.',
    steps: [
      'Match BOTH groups to the exact same FULL job before comparing times.',
      '(A + B) do 1/2 job in 1 part of time ⇒ they do 1 FULL job in 2 parts of time.',
      'Compare full-job times: Time(A + B) : Time(C) = 2 : 4 = 1 : 2.',
      'Flip the time ratio to get efficiency ratio: (A + B) : C = 2 : 1.',
    ],
    answer: '2 : 1',
    takeaway: 'Always normalize to the same amount of work (100%) before flipping time ratio into efficiency ratio.',
  },
  'q-time-work-pipes:4': {
    title: 'Alternate Days With Remainder Turn',
    prompt: 'A finishes a job in 8 days and B in 12 days. They work on alternate days starting with A on Day 1. In how many days does the job finish?',
    steps: [
      'Set Total Work = LCM(8, 12) = 24 units → A = 3/day, B = 2/day.',
      'One full cycle (Day 1 A + Day 2 B = 2 days) completes 3 + 2 = 5 units.',
      'Fit maximum full cycles without exceeding 24: 4 cycles (8 days) = 4 × 5 = 20 units; remainder = 4 units.',
      'Assign remaining 4 units turn by turn: Day 9, A lays 3 units (1 unit left); Day 10, B needs 1 ÷ 2 = ½ day.',
      'Total time = 8 + 1 + ½ = 9½ days.',
    ],
    answer: '9½ days (9.5 days; never divide 24 ÷ 5 × 2 = 9.6 days!)',
    takeaway: 'Keep the leftover work smaller than one full cycle and hand it out strictly day by day in starting order.',
  },
  'q-time-work-pipes:5': {
    title: 'Mixed-Team MDH Chain Rule',
    prompt: 'If 2 men equal 3 women in speed, and 6 men working 8 hrs/day finish a wall in 10 days, how many days will 6 women working 6 hrs/day take to build a double wall?',
    steps: [
      'Convert the second team into men using 3W = 2M ⇒ 6W = 4M (both teams now use the same unit).',
      'Apply (M₁ × D₁ × H₁) ÷ W₁ = (M₂ × D₂ × H₂) ÷ W₂ with W₁ = 1 and W₂ = 2.',
      'Plug in: (6 × 10 × 8) ÷ 1 = (4 × D₂ × 6) ÷ 2 ⇒ 480 = 12 × D₂.',
      'Solve D₂ = 480 ÷ 12 = 40 days.',
    ],
    answer: '40 days',
    takeaway: 'Convert mixed teams to one gender first, and keep Work W strictly in the denominator.',
  },
  'q-time-work-pipes:6': {
    title: 'Split Wages by Actual Work Done',
    prompt: 'A (efficiency 3 units/day) works 4 days and B (efficiency 2 units/day) works 3 days to finish a job paying ₹1,800. Find each share.',
    steps: [
      'Multiply each worker’s daily efficiency by days actually worked: A = 3 × 4 = 12 units; B = 2 × 3 = 6 units.',
      'Write the work ratio A : B = 12 : 6 = 2 : 1 (3 parts total).',
      'Divide ₹1,800 by 3 parts: 1 part = ₹600.',
      'Pay accordingly: A = 2 × ₹600 = ₹1,200; B = 1 × ₹600 = ₹600.',
    ],
    answer: 'A = ₹1,200, B = ₹600 (check: 1,200 + 600 = ₹1,800)',
    takeaway: 'Pay strictly by actual work contributed (efficiency × days worked), never by days alone.',
  },

  // 17. q-tsd-trains (6)
  'q-tsd-trains:0': {
    title: 'Convert km/h to m/s and Back',
    prompt: 'Convert 72 km/h to m/s, and convert 25 m/s back to km/h.',
    steps: [
      'For km/h → m/s (smaller unit), put smaller 5 on top: 72 × (5/18) = 4 × 5 = 20 m/s.',
      'For m/s → km/h (larger unit), put larger 18 on top: 25 × (18/5) = 5 × 18 = 90 km/h.',
      'Sanity check the ladder: 18 km/h = 5 m/s, so ×4 gives 72 km/h = 20 m/s and ×5 gives 90 km/h = 25 m/s.',
    ],
    answer: '72 km/h = 20 m/s   |   25 m/s = 90 km/h',
    takeaway: 'Smaller unit (m/s) uses smaller numerator 5; larger unit (km/h) uses larger numerator 18.',
  },
  'q-tsd-trains:1': {
    title: 'Relative Speed With Head Start',
    prompt: 'Two cities are 220 km apart. Car A leaves at 8:00 AM at 40 km/h; Car B leaves from the opposite city at 9:00 AM at 50 km/h. When do they meet?',
    steps: [
      'Handle A’s 1-hour head start first: from 8:00 to 9:00 AM, A covers 40 × 1 = 40 km.',
      'Find remaining gap at 9:00 AM when BOTH are moving: 220 − 40 = 180 km.',
      'Opposite directions → ADD speeds: 40 + 50 = 90 km/h.',
      'Meeting time after 9:00 AM = 180 ÷ 90 = 2 hours → 11:00 AM.',
    ],
    answer: '11:00 AM (check: A drives 3×40 = 120 km, B drives 2×50 = 100 km → total 220 km)',
    takeaway: 'Always align both objects to the same starting clock before dividing gap by relative speed.',
  },
  'q-tsd-trains:2': {
    title: 'Train Crossing Platform vs Train',
    prompt: 'A 200 m train at 72 km/h crosses (a) a 300 m platform, and (b) a 160 m train running opposite at 36 km/h. Find both crossing times.',
    steps: [
      'Convert speeds immediately to m/s: 72 km/h = 20 m/s; 36 km/h = 10 m/s.',
      '(a) Stationary platform: add both lengths → 200 + 300 = 500 m; Time = 500 ÷ 20 = 25 seconds.',
      '(b) Opposite train: STILL add both lengths → 200 + 160 = 360 m; relative speed = 20 + 10 = 30 m/s.',
      'Time for (b) = 360 ÷ 30 = 12 seconds.',
    ],
    answer: '(a) 25 seconds   |   (b) 12 seconds',
    takeaway: 'Always add L₁ + L₂ when crossing any platform, bridge, or second train — direction only changes speeds, never lengths.',
  },
  'q-tsd-trains:3': {
    title: 'Early vs Late Arrival Distance Gap',
    prompt: 'Walking to office at 20 km/h, Ravi arrives 10 minutes late. At 30 km/h, he arrives 5 minutes early. Find the distance.',
    steps: [
      'Opposite labels (late & early) ADD the time gap: Δt = 10 + 5 = 15 minutes.',
      'Convert minutes to hours: 15 ÷ 60 = 0.25 hr (1/4 hr).',
      'Apply D = (S₁ × S₂ ÷ |S₁ − S₂|) × Δt = (20 × 30 ÷ 10) × 0.25.',
      'Compute: 60 × 0.25 = 15 km.',
    ],
    answer: '15 km (check: 15/20 = 45 min vs 15/30 = 30 min → 15 min gap)',
    takeaway: 'Opposite timing (late + early) adds minutes; same timing (both late or both early) subtracts them.',
  },
  'q-tsd-trains:4': {
    title: 'Round-Trip Harmonic Average Speed',
    prompt: 'A car travels from city A to B at 40 km/h and returns along the same route at 60 km/h. Find the average speed.',
    steps: [
      'Because both halves cover the exact same distance, apply Avg = (2 × S₁ × S₂) ÷ (S₁ + S₂).',
      'Plug in S₁ = 40 and S₂ = 60 → (2 × 40 × 60) ÷ (40 + 60) = 4,800 ÷ 100.',
      'Result = 48 km/h (strictly below the plain average 50 km/h!).',
    ],
    answer: '48 km/h (check on 120 km one-way: 240 ÷ (3 + 2) = 48 km/h)',
    takeaway: 'For equal distances with different speeds (S₁ ≠ S₂), average speed is always lower than (S₁ + S₂) ÷ 2 because you spend more time at the slower speed.',
  },
  'q-tsd-trains:5': {
    title: 'Minutes-Per-km Multi-Leg Clock',
    prompt: 'A cyclist rides 18 km at 40 km/h and then 24 km at 30 km/h. Find total journey time in minutes.',
    steps: [
      'Convert both speeds into minutes per km: 40 km/h = 60 ÷ 40 = 1.5 min/km; 30 km/h = 60 ÷ 30 = 2 min/km.',
      'Leg 1 time = 18 × 1.5 = 27 minutes.',
      'Leg 2 time = 24 × 2 = 48 minutes.',
      'Sum both legs: 27 + 48 = 75 minutes (1 hr 15 min).',
    ],
    answer: '75 minutes (1 hr 15 min)',
    takeaway: 'Turning speed into min/km makes multi-leg arrival-time calculations effortless and avoids messy decimal hours.',
  },

  // 18. q-boats-streams (6)
  'q-boats-streams:0': {
    title: 'Find B, S and Jump via 2S',
    prompt: 'A boat moves downstream at 18 km/h and upstream at 10 km/h. Find still-water speed B, stream speed S, and verify U = D − 2S.',
    steps: [
      'Since B sits halfway between U and D: B = (18 + 10) ÷ 2 = 14 km/h.',
      'Stream speed equals half the gap: S = (18 − 10) ÷ 2 = 4 km/h.',
      'Verify the 2-river shortcut: D − 2S = 18 − (2 × 4) = 10 km/h = U.',
    ],
    answer: 'B = 14 km/h, S = 4 km/h',
    takeaway: 'Use U = D − 2S to switch directly between downstream and upstream without ever finding B.',
  },
  'q-boats-streams:1': {
    title: 'Round-Trip Total Time (Use 2B)',
    prompt: 'A boat’s still-water speed is 10 km/h and stream speed is 2 km/h. It takes 5 hours for a round trip. Find the one-way distance.',
    steps: [
      'Because total round-trip time T = 5 hrs is given, use 2B in the denominator: d = T × (B² − S²) ÷ (2B).',
      'Compute B² − S² = 10² − 2² = 100 − 4 = 96.',
      'Divide by 2B = 20 and multiply by T = 5: d = 5 × 96 ÷ 20 = 480 ÷ 20 = 24 km.',
    ],
    answer: '24 km one-way (check: 24/12 + 24/8 = 2 + 3 = 5 hrs)',
    takeaway: 'Big TOTAL time T puts 2B underneath — and double d if asked for total round-trip distance (48 km).',
  },
  'q-boats-streams:2': {
    title: 'Up-Minus-Down Time Gap (Use 2S)',
    prompt: 'With B = 10 km/h and S = 2 km/h, a boat takes 2 hours MORE upstream than downstream. Find the one-way distance.',
    steps: [
      'Because a time DIFFERENCE ΔT = 2 hrs is given, use 2S in the denominator: d = ΔT × (B² − S²) ÷ (2S).',
      'Compute B² − S² = 100 − 4 = 96, and 2S = 2 × 2 = 4.',
      'Solve d = 2 × 96 ÷ 4 = 192 ÷ 4 = 48 km.',
    ],
    answer: '48 km one-way (check: 48/8 − 48/12 = 6 − 4 = 2 hrs)',
    takeaway: 'Small time GAP ΔT puts 2S underneath — never swap 2S with 2B.',
  },
  'q-boats-streams:3': {
    title: 'Round-Trip Average Boat Speed',
    prompt: 'A boat with still-water speed 10 km/h rows equal distances downstream and upstream in a 2 km/h current. Find the average speed.',
    steps: [
      'Apply Avg = (B² − S²) ÷ B directly (distance d is not needed!).',
      'Plug in B = 10 and S = 2: (10² − 2²) ÷ 10 = (100 − 4) ÷ 10 = 96 ÷ 10 = 9.6 km/h.',
      'Double-check via 2DU ÷ (D + U) = (2 × 12 × 8) ÷ (12 + 8) = 192 ÷ 20 = 9.6 km/h.',
    ],
    answer: '9.6 km/h (strictly slower than B = 10 km/h!)',
    takeaway: 'Current hurts you upstream longer than it helps you downstream, so round-trip average speed is always below B.',
  },
  'q-boats-streams:4': {
    title: 'B : S Directly From Time Ratio',
    prompt: 'A boat takes twice as long to row upstream as downstream over the same distance. Find the ratio of boat speed to stream speed (B : S).',
    steps: [
      'Write the time ratio T_up : T_down = 2 : 1.',
      'Apply B : S = (T_up + T_down) : (T_up − T_down) directly.',
      'Evaluate: (2 + 1) : (2 − 1) = 3 : 1.',
    ],
    answer: 'B : S = 3 : 1 (check: D = 4, U = 2 → U takes 2× as long as D)',
    takeaway: 'Adding and subtracting the up/down time ratio gives B : S in two seconds without distance.',
  },
  'q-boats-streams:5': {
    title: '1-Second d = D × U Cancellation Hack',
    prompt: 'A boat with downstream speed 15 km/h and upstream speed 12 km/h completes a round trip in 27 hours. Find the one-way distance.',
    steps: [
      'Check if total time T equals D + U: 15 + 12 = 27 hours — exact match!',
      'Write the hidden structure: d × (15 + 12) ÷ (15 × 12) = 27 → (15 + 12) cancels 27 cleanly.',
      'Read off distance instantly: d = D × U = 15 × 12 = 180 km.',
    ],
    answer: '180 km (check: 180/15 + 180/12 = 12 + 15 = 27 hrs)',
    takeaway: 'Whenever T = D + U (or ΔT = D − U), the distance is immediately d = D × U.',
  },
};
