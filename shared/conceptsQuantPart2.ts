import { ConceptLesson } from './conceptsTypes';

/**
 * Quantitative Aptitude — Deep Master Lessons, Part 2 (Chapters 11–18:
 * Core Arithmetic — Ratios, Averages, Profit & Loss, SI/CI, AB Rule, Work, TSD, Boats).
 */
export const QUANT_CONCEPTS_PART_2: ConceptLesson[] = [
  {
    id: 'q-ratio-crossmult',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 11,
    title: 'Ratio, Proportion & Cross-Multiplication',
    tagline: 'Replace messy x & y equations with crisp integer units',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'data-interpretation',
    whyItMatters:
      'Ratio is the backbone of Arithmetic and Caselet DI. Almost every SBI PO Mains problem involving incomes, savings, toys, schools, or students collapses in 20 seconds once you lock everything into ONE shared unit letter "u" instead of writing three x/y/z equations.',
    simpleIdea:
      'A ratio does NOT tell you actual amounts — it only tells you the recipe! Saying Milk : Water = 3 : 2 simply means "3 cups of milk for every 2 cups of water". Whether you make 5 cups or 500 cups, the recipe stays 3 : 2.\n\nWhen two ratios share a common ingredient (like A:B and B:C), make that shared ingredient match in both recipes before combining. And when BOTH sides shift by different rupee amounts (like Income A:B minus Savings S₁, S₂ giving Expenditure C:D), Cross-Multiplication eliminates algebra completely and hands you "1 unit" directly!',
    rules: [
      {
        heading: '1. Chaining Ratios (A:B and B:C)',
        detail:
          'Ratios can only merge when they share the exact same scale for their linking term. If A:B = 2:3 and B:C = 4:5, B holds 3 parts in the first recipe and 4 in the second, so you cannot write 2:3:5 directly.\n\nFind LCM(3, 4) = 12, then multiply each ratio so B equals 12: A:B = 8:12 and B:C = 12:15 → A:B:C = 8:12:15. For 4-term chains (A:B, B:C, C:D), merge left-to-right or fill adjacent gaps and cancel any common factor at the end. Exam trap: never multiply just B without scaling its partner term by the same factor.',
      },
      {
        heading: '2. Direct Total Match Check',
        detail:
          'Before writing k or u equations, add the ratio parts and glance at the actual total given in the problem. If A:B:C = 30:25:19 sums to 74 and total items sold = 74, then 1 part = 1 item — the actual counts literally are 30, 25, and 19.\n\nEven when the total is a clean multiple like 148 or 740, you immediately spot the multiplier (×2 or ×10) in one second without division scratchwork. Use this check first in SBI Pre/Mains Caselet DI tables, where examiners frequently plant exact-sum or clean-multiple totals to reward observant solvers.',
      },
      {
        heading: '3. Bridge Variable Collapse (Mains Caselets)',
        detail:
          'Mains caselets love linking two different categories with an equality sentence such as "Plastic toys in B equal Wooden toys in A" while giving Wooden A:B = 2:3 and Total B = 100. Instead of defining x, y, and z, assign the base ratio first: W_A = 2k and W_B = 3k.\n\nImmediately carry the bridge equality across in the same letter: P_B = W_A = 2k. Now Total B = W_B + P_B = 5k = 100 ⇒ k = 20, unlocking every cell at once. Trap: do not reuse k for a second independent ratio unless a bridge equation genuinely ties them together.',
      },
      {
        heading: '4. Cross-Multiplication Method (Zero x & y!)',
        detail:
          'Use Cross-Multiplication when an initial ratio (A:B) shifts to a final ratio (C:D) after unequal changes S₁ and S₂ (e.g., different savings or unequal additions).\n\nStack Top row A : B, Middle row C : D, and Bottom row changes S₁, S₂ (+ for rise, − for drop). Compute |A×D − B×C| units = |C×S₂ − D×S₁|. Using positive magnitudes: subtract bottom cross-products if both move the same way; ADD them if one rises and one drops. Trap: always plug 1 unit into the TOP row, never the bottom.',
      },
      {
        heading: '5. Same-Difference Equalizer',
        detail:
          'When both quantities change by the exact same amount — two people aging +5 years, equal savings ₹S, or adding equal balls to two bags — their actual difference never shifts, so skip cross-multiplication.\n\nCompare ratio gaps (A − B) and (C − D). If they differ, multiply the first ratio by |C − D| and the second by |A − B| so both gaps match. Then the jump from A to C equals B to D, handing you 1 unit directly. Trap: verify both items truly changed equally before skipping cross-mult.',
      },
      {
        heading: '6. Proportion Identities',
        detail:
          'Four positive numbers a, b, c, d are in proportion when a ÷ b = c ÷ d, so outer product = inner product (a×d = b×c). From this one equality come three exam favorites for SSC CGL and Banking Prelims:\n\nMean proportional of (a, b) = √(ab) | Third proportional of (a, b) = b² ÷ a | Fourth proportional of (a, b, c) = (b × c) ÷ a.\n\nOrder matters strictly: third proportional of (4, 6) is 6² ÷ 4 = 9, NOT 4² ÷ 6. When a question says "same x is added to each of four numbers to make them proportional," verify options quickly instead of expanding quadratics.',
      },
      {
        heading: '7. Converting % to Ratio Fast',
        detail:
          'In two-group splits (boys/girls, pass/fail, sold/unsold), knowing one percentage locks the whole ratio because both parts sum to 100%. If boys are 45%, girls are automatically 55%, so Boys : Girls = 45 : 55 = 9 : 11.\n\nIn SBI Mains DI, whenever you know the girls’ count (or girls’ ratio across schools), multiply by 9/11 to jump straight to boys without computing the school total first. Trap: verify the % comes out of the combined total — "45% more than girls" gives 145 : 100 = 29 : 20, not 9 : 11!',
      },
    ],
    workedExample: {
      label: 'Example 1 · Cross-Multiplication With Different Savings',
      problem: 'Income ratio of A : B is 5 : 3. Expenditure ratio is 9 : 5. If A saves ₹2,600 and B saves ₹1,800, find A’s income.',
      steps: [
        'Write Top row (Income): 5 : 3.  Middle row (Exp): 9 : 5.  Bottom row (Savings): −2,600 and −1,800 (same sign!).',
        'Top cross-product gap: |5×5 − 3×9| = |25 − 27| = 2 units.',
        'Bottom cross-product gap (same signs → subtract): |9×1,800 − 5×2,600| = |16,200 − 13,000| = ₹3,200.',
        'So 2 units = ₹3,200 → 1 unit = ₹1,600.',
        'Plug back into TOP row: A’s income = 5 × ₹1,600 = ₹8,000!',
      ],
      answer: '₹8,000',
    },
    extraExamples: [
      {
        label: 'Example 2 · Mains Boys % + Girls Ratio Link',
        problem: 'Boys % in schools P, Q, R, S are 60%, 70%, 20%, 45%. Girls ratio = 6:3:5:11. Boys(S) − Boys(Q+R) = 15. Find Boys(P+S).',
        steps: [
          'Convert Boys % to Boys:Girls ratios: P=3:2, Q=7:3, R=1:4, S=9:11.',
          'Set Girls = 6u, 3u, 5u, 11u → multiply each by its Boys/Girls ratio: Boys P=9u, Q=7u, R=1.25u, S=9u.',
          'Apply clue: 9u − (7u + 1.25u) = 0.75u = 15 → u = 15 ÷ 0.75 = 20.',
          'Boys(P + S) = (9u + 9u) = 18 × 20 = 360!',
        ],
        answer: '360',
      },
    ],
    shortcut: 'Opposite change signs (one +₹500, one −₹300)? ADD the bottom cross-products instead of subtracting!',
    commonTrap: 'Plugging the solved unit from Cross-Multiplication into the FINAL (bottom) ratio row instead of the INITIAL (top) ratio row.',
    whenToSkip: 'Never skip Ratio questions — they are the backbone of high-ROI Arithmetic and Caselet DI.',
    remember: 'Always plug "1 unit" into the TOP (initial) row. Same sign = subtract; opposite sign = add.',
  },
  {
    id: 'q-averages-deviation',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 12,
    title: 'Averages & Deviation (Shifting) Method',
    tagline: 'Level out numbers around a smart base instead of adding giant totals',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'data-interpretation',
    whyItMatters:
      'In Data Interpretation tables, examiners often ask the average of five 4-digit numbers (like 1,248 + 1,263 + 1,239 + 1,255 + 1,245). Adding those blindly wastes 30 seconds and invites carry errors; the Deviation Method finishes it mentally in 5 seconds!',
    simpleIdea:
      'Imagine 5 friends holding unequal piles of coins: ₹498, ₹506, ₹492, ₹504, ₹510. "Average" simply means putting everyone’s extra coins into a middle pot and sharing equally so all 5 piles match.\n\nInstead of counting all 2,510 coins, pretend everyone already has ₹500 (your Assumed Base)! Now track ONLY the tiny leftovers: −2, +6, −8, +4, +10. That adds up to +10 coins in the pot. Split +10 across 5 friends = +2 each → True Average = 500 + 2 = ₹502!',
    rules: [
      {
        heading: '1. Weighted Deviation Formula',
        detail:
          'When combining groups of different sizes, pick a clean Assumed Base B near the middle. Each group’s deviation is (group avg − B), and because every member inside that group holds that gap, you must multiply by the group count (weight).\n\nFormula: True Avg = B + [Σ Countᵢ × (Avgᵢ − B)] ÷ Total N. Notice you can even reduce group counts to their simplest ratio (e.g., 20 : 10 → 2 : 1) before weighting to keep numbers tiny. Trap: taking the plain average of group averages is only valid when every group has the exact same size.',
      },
      {
        heading: '2. New Member Joins (N → N + 1)',
        detail:
          'Think of a newcomer bringing enough value to cover the old average, plus extra to lift (or minus a shortage to pull down) every person now in the room — including themselves! That is why the count becomes N + 1.\n\nFormula: If avg rises by +d, New = Old Avg + (N + 1) × d. If avg drops by −d, New = Old Avg − (N + 1) × d. Use this whenever a teacher, manager, or new innings joins an existing group. Trap: verify whether N in the wording is before joining or after joining — if it says "after joining, 11 people average 50," use 11, not 12.',
      },
      {
        heading: '3. Member Replaced (N stays constant!)',
        detail:
          'In a replacement, one member exits and one enters, so total headcount stays N. The average can only shift by d per person if the newcomer differs from the departed person by N × d in total.\n\nFormula: New = Old Person + (N × d) when average rises by d, or Old Person − (N × d) when average falls by d. Notice it compares against the OLD person’s value, NOT the group average! Exam trap: swapping N with N + 1 (mixing up joining and replacing) or adding N × d to the old average instead of the replaced member.',
      },
      {
        heading: '4. Member Leaves (N → N − 1)',
        detail:
          'Think in reverse: when one member leaves and the remaining (N − 1) people rise in average by +d, the departing member was pulling the group down and left behind (N − 1) × d worth of surplus for the others to share.\n\nFormula: If remaining avg rises by +d, Departed = Old Avg − (N − 1) × d. If remaining avg drops by −d, Departed = Old Avg + (N − 1) × d. Note the opposite signs! High value leaving lowers the average; low value leaving raises it. Always double-check sign logic with a quick sanity check.',
      },
      {
        heading: '5. Consecutive Numbers (AP) Shortcut',
        detail:
          'In any Arithmetic Progression (consecutive integers, consecutive even/odd numbers, or multiples of k), terms sit symmetrically around the center, so positive and negative gaps cancel perfectly.\n\nFormula: Avg = (First + Last) ÷ 2 = exact middle term (when count is odd) or halfway between the two middle terms (when count is even). Also handy: adding k more consecutive terms raises the average by +(k/2) × common difference. SSC CGL favorite — trap: "consecutive even numbers" step by 2, so 7 of them span 12 (not 6) from first to last.',
      },
      {
        heading: '6. Rounding & Target Averages',
        detail:
          'Many DI and Arithmetic questions end with "approximate," "nearest integer," or "minimum score needed in the next test." Compute the exact fraction (Sum ÷ N) first, and round only at the very final step so rounding errors never compound.\n\nStandard rule: decimal ≥ .50 rounds up; < .50 rounds down. For "minimum integer score to average at least A," compute Target Sum − Current Sum and check carefully whether the prompt allows decimals or forces an integer ceiling. Trap: rounding intermediate group averages before combining them.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Deviation Method on Big Numbers',
      problem: 'Find the average of 496, 512, 488, 504, 520, and 498.',
      steps: [
        'Pick clean base = 500.',
        'List tiny gaps from 500: −4, +12, −12, +4, +20, −2.',
        'Cancel pairs instantly: (−4 + 4 = 0) and (+12 − 12 = 0)! Leftover = +20 − 2 = +18.',
        'Divide by N = 6: +18 ÷ 6 = +3.',
        'True Average = 500 + 3 = 503!',
      ],
      answer: '503',
    },
    extraExamples: [
      {
        label: 'Example 2 · Joining vs Replacing Trap',
        problem: 'Average weight of 10 students is 48 kg. (a) When a teacher joins, avg becomes 50 kg. (b) Instead, if a 40 kg student is replaced by a new student and avg becomes 50 kg, find the new student’s weight.',
        steps: [
          '(a) Teacher joins → N becomes 11! Shift = +2 kg → Teacher = 48 + (11 × 2) = 70 kg.',
          '(b) Replacement → N stays 10! Shift = +2 kg → Total gain = 10 × 2 = +20 kg → New student = 40 + 20 = 60 kg!',
        ],
        answer: '(a) 70 kg   |   (b) 60 kg',
      },
    ],
    shortcut: 'Watch for the phrase "A new member joins" vs "replaces": Joining uses (N+1); Replacing uses N!',
    commonTrap: 'Forgetting to weight deviations by group size (e.g. averaging 20 boys @ 60% and 10 girls @ 90% is 70%, NOT 75%!).',
    whenToSkip: 'Average questions are fast Round-1 marks — only watch wordy multi-replacement puzzles if >45s.',
    remember: 'Joining = (N+1) × shift.  Replacing = N × shift.  Cancel +/− gap pairs first!',
  },
  {
    id: 'q-profit-loss',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 13,
    title: 'Profit, Loss, Markup & Discounts',
    tagline: 'Master CP/MP bridge, free items, faulty weight, equal SP & resale chains',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'profit-loss',
    whyItMatters:
      'Profit & Loss is packed with classic exam traps that look innocent yet punish anyone dividing by the wrong base (CP vs SP vs MP, or X vs X+Y, or 1000g vs actual weight). Knowing these 7 sacred bases guarantees 100% accuracy.',
    simpleIdea:
      'Think of three price tags attached to every product:\n1. CP (Cost Price): what the shopkeeper PAID to buy/make it. Profit % and Loss % live on CP (unless explicitly told "calculated on SP").\n2. MP (Marked Price / MRP): the inflated price tag stuck on the box. Markup % goes UP from CP to MP. Discount % ALWAYS cuts DOWN from MP.\n3. SP (Selling Price): the final cash paid by the customer — where Profit and Discount shake hands!\n\nWhenever you chain multiple markups, discounts, or a cheater’s faulty weight, convert every single step into a fraction multiplier (SP/CP) and multiply them together in ONE clean line!',
    rules: [
      {
        heading: '1. Golden CP ↔ MP Direct Bridge',
        detail:
          'Selling Price is the meeting point of two paths: SP = CP × (100 + P%) ÷ 100 and SP = MP × (100 − D%) ÷ 100. Setting those equal cancels 100 immediately and links Cost Price straight to Marked Price without ever computing SP.\n\nFormula: CP ÷ MP = (100 − D%) ÷ (100 + P%). If the sale makes a loss L% instead of a profit, replace (100 + P%) with (100 − L%). Use this whenever a question gives both discount % and profit % and asks for CP, MP, or markup %. Trap: never put D% on top of MP or P% on top of CP.',
      },
      {
        heading: '2. Markup + Discount Net Profit %',
        detail:
          'Marking an item up by M% raises the tag from CP to MP, and then giving D% discount cuts the tag from MP down to SP. Because D% acts on the larger Marked Price (not the original CP), you cannot just subtract M − D.\n\nFormula: Net Profit % = M − D − (M × D) ÷ 100 (positive = profit, negative = loss, 0 = no profit/no loss). Equivalently, multiply factors: SP/CP = (1 + M/100) × (1 − D/100), which works faster for ugly fractions like +16.67% markup or two discounts in a row.',
      },
      {
        heading: '3. Successive Discounts',
        detail:
          'Discounts apply one after another on the reduced price, never both on the original MRP. That is why 20% off followed by 10% off leaves 0.80 × 0.90 = 0.72 of the price — a 28% discount, not 30%.\n\nFormula: Single equivalent discount = D₁ + D₂ − (D₁ × D₂) ÷ 100. Order does not matter (10% then 20% also equals 28%). For 3+ discounts or fraction discounts like 12.5%, multiply remaining-price fractions (e.g., 7/8 × 4/5) and subtract from 1. Trap: shoppers and students often add D₁ + D₂ blindly and lose easy Prelims marks.',
      },
      {
        heading: '4. Buy X Get Y Free (Denominator Trap!)',
        detail:
          'Discount always measures what you got free divided by the total marked price of everything you carried out the door — both paid and free items. In "Buy 3 Get 1 Free," you pay for 3 items while taking home 4 identical items.\n\nFormula: Discount % = Free ÷ Total × 100 = Y ÷ (X + Y) × 100. If a store adds an extra cash discount d% on top of "Buy X Get Y Free," convert the freebie to a multiplier X ÷ (X + Y) and multiply by (1 − d/100). Trap: dividing Y by X (getting 33.33% for Buy 3 Get 1) is the #1 exam trap in this topic.',
      },
      {
        heading: '5. Faulty Weight (Cheater Shopkeeper)',
        detail:
          'Suppose a dealer claims to sell 1,000 g at cost price but secretly gives only 800 g. He recovers money for 1,000 g while spending only the cost of 800 g, so his actual investment (denominator) is 800 g — never 1,000 g.\n\nFormula (at CP): Gain % = (Claimed − Actual) ÷ Actual × 100. If he also adds a markup, discount, or extra profit % at the same time, include (Claimed ÷ Actual) inside your SP/CP multiplier chain. Trap: SSC and Banking options almost always include (Claimed − Actual) ÷ Claimed (20% instead of 25%) to catch rushed candidates.',
      },
      {
        heading: '6. CP of X = SP of Y & Profit on SP Base',
        detail:
          'Two classic wording twists hide the true Cost Price inside item counts. First, if CP of X = SP of Y, rearrange to CP ÷ SP = Y ÷ X (simply swap the numbers!). Then gain/loss % uses Y as the denominator.\n\nSecond, if selling N items produces a profit equal to SP of K items, write Profit = N·SP − N·CP = K·SP ⇒ N·CP = (N − K)·SP, so Profit % = K ÷ (N − K) × 100. For a LOSS equal to SP of K items, Loss % = K ÷ (N + K) × 100. Trap: if profit is stated as CP of K items, the denominator stays N itself!',
      },
      {
        heading: '7. Equal CP vs Equal SP Twin Trap',
        detail:
          'Compare two identical-looking statements carefully! If two articles have the SAME Cost Price and sell at +x% and −x%, their rupee gain and rupee loss cancel identically → 0% net (no profit, no loss).\n\nIf two articles sell at the SAME Selling Price with +x% profit and −x% loss, the losing item must have had a much larger CP, so its rupee loss always outweighs the rupee gain → ALWAYS a net LOSS of (x² ÷ 100)%. When percentages differ (+a% and −b%), compute each CP separately from a convenient common SP (like LCM) instead of guessing.',
      },
      {
        heading: '8. Profit Per Unit Shortcut (DI Profit)',
        detail:
          'In Banking DI tables, multiple shops or days often sell the same item at identical CP and profit %. Computing total revenue and cost per row wastes time and invites multiplication slips.\n\nLock one constant: Profit per unit = CP × P%. Then Total Profit = Units Sold × Profit per unit, and combining shops simply adds unit counts first: (U₁ + U₂) × Profit per unit. Trap: use this only when CP and margin stay identical across rows — check if any shop offers a discount first.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Multiplier Chain (Markup + Discount + Faulty Weight)',
      problem: 'A shopkeeper marks goods +50% above CP, offers 20% discount, AND uses a 900g weight instead of 1 kg. Find net profit %.',
      steps: [
        'Markup +50% multiplier = 1.5 = 3/2.',
        'Discount −20% multiplier = 0.8 = 4/5.',
        'Faulty weight (charges for 1000g, hands over 900g) multiplier = 1000/900 = 10/9.',
        'Multiply ALL three: (3/2) × (4/5) × (10/9) = 120 ÷ 90 = 4/3.',
        '4/3 means SP is 1/3 above CP → +33.33% net profit!',
      ],
      answer: '33.33% profit',
    },
    extraExamples: [
      {
        label: 'Example 2 · Double-Blank Chain Resale (SBI PO Mains)',
        problem: 'Dealer buys at ₹6,000, marks +55%, gives 20% then d% discount to a shopkeeper, who marks +50% and gives 25% off for profit P. Test pair (d=20%, P=₹748).',
        steps: [
          'Base cost after dealer’s +55% and −20%: 6,000 × 1.55 × 0.80 = ₹7,440.',
          'Shopkeeper’s fixed profit % (+50%, −25%): 50 − 25 − (50×25)/100 = +12.5% (= 1/8).',
          'Base profit = 7,440 ÷ 8 = ₹930. Actual profit formula = ₹930 × (1 − d%).',
          'Test d = 20%: ₹930 × 0.80 = ₹744 (NOT ₹748!) → pair (20, 748) is FALSE!',
        ],
        answer: 'False (true profit for d=20% is ₹744)',
      },
      {
        label: 'Example 3 · Profit Measured on SP (Classic Trap)',
        problem: 'By selling 33 meters of cloth, a trader earns profit equal to the SP of 11 meters. Find profit %.',
        steps: [
          'Profit measured on SP of K = 11 out of N = 33 sold.',
          'Actual CP = 33 − 11 = 22 meters’ SP.',
          'Profit % = 11 ÷ 22 × 100 = 50% (NOT 11 ÷ 33 = 33.33%!).',
        ],
        answer: '50%',
      },
    ],
    shortcut: 'Always compute 1 − d% factors with the Golden Multiplier (SP/CP) — skips finding intermediate ₹ SP entirely!',
    commonTrap: 'Dividing Buy 3 Get 1 Free by 3 (33.33%) instead of 4 (25%), or dividing faulty weight gain by 1000g instead of actual grams given.',
    whenToSkip: 'Single-step P&L takes <20s. Multi-tier dealer→wholesaler→retailer chains can take 45s — tackle on Round 2 if busy.',
    remember: 'Free = Y/(X+Y).  Faulty wt = (C−A)/A.  Equal SP ±x% = ALWAYS (x²/100)% loss.',
  },
  {
    id: 'q-si-ci',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 14,
    title: 'Simple & Compound Interest (SI & CI)',
    tagline: 'Linear growth vs snowball powers, 2Y/3Y diff ratios & compounding frequency',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'si-ci',
    whyItMatters:
      'SI/CI problems look scary because of exponents like (1 + R/100)³ — yet Banking exams almost ALWAYS pick friendly rates (5%, 10%, 12%, 15%, 20%, 25%) where fraction tree / ratio rules solve them in 15 seconds with zero exponent pain!',
    simpleIdea:
      'Think of SI (Simple Interest) as straight stairs: every year you earn the exact same rupee interest on the ORIGINAL principal only. So if ₹1,000 earns ₹100 in Year 1, it earns ₹100 in Year 2, ₹100 in Year 3, forever!\n\nThink of CI (Compound Interest) as a snowball rolling downhill: in Year 2, you earn interest on Principal PLUS interest on Year 1’s interest! That tiny "interest on interest" IS literally (CI − SI). Because CI multiplies your money every cycle, doubling in 5 years turns into 4× in 10 years and 8× in 15 years (powers, NEVER addition!).',
    rules: [
      {
        heading: '1. SI Linear "n-Times" Rule',
        detail:
          'Under Simple Interest, your original Principal P never grows — only the earned interest piles up at a constant rate per year. So to become n times your starting sum, you actually earn (n − 1) parts of interest, NOT n parts!\n\nFormula (at constant rate R): (n₁ − 1) ÷ T₁ = (n₂ − 1) ÷ T₂. Similarly, at constant time T: (n₁ − 1) ÷ R₁ = (n₂ − 1) ÷ R₂. Example: doubling (+1P) in 5 years means tripling (+2P) takes 10 years. Trap: multiplying time by n instead of (n − 1) — claiming 2× in 5y gives 3× in 7.5y is the classic mistake.',
      },
      {
        heading: '2. CI Snowball Power Rule',
        detail:
          'Under Compound Interest, each fixed time block T multiplies your ENTIRE balance by the same growth factor k, because interest itself starts earning interest. So in 1 block you reach k¹×, in 2 blocks k²×, and in m blocks kᵐ×.\n\nFormula: ×k in T years ⇒ ×kᵐ in m × T years. Match both multiples to the same base (e.g., 4 = 2², 8 = 2³, 27 = 3³) and multiply time by the exponent m. Trap: applying the linear SI rule to CI (saying doubling in 5y gives 4× in 15y instead of 10y) instantly costs the mark.',
      },
      {
        heading: '3. Memorized 2-Year Effective CI Rates',
        detail:
          'Two years of CI at R% p.a. adds Year 1 interest (R%), Year 2 principal interest (R%), plus Year 2 interest on Year 1’s interest (R²/100%). Converting CI into one single % of Principal lets you compare SI and CI terms side by side.\n\nFormula: R + R + R² ÷ 100.\n5% → 10.25% | 8% → 16.64% | 10% → 21% | 12% → 25.44% | 15% → 32.25% | 20% → 44% | 25% → 56.25%.\n\nNote that the tail (R² ÷ 100)% is literally the 2-year (CI − SI) difference! Huge time-saver in SBI PO Mains equation sets.',
      },
      {
        heading: '4. 2Y & 3Y (CI − SI) Fraction Ratios',
        detail:
          'When rate R% converts cleanly to a unit fraction 1/n (like 10% = 1/10, 20% = 1/5, 12.5% = 1/8, 25% = 1/4), the compound interest tree produces exact integer ratios with zero decimal work.\n\n2-Year (CI − SI) : P = 1 : n² | 3-Year (CI − SI) : P = (3n + 1) : n³.\n\nQuick check: for R = 1/10, 2Y diff = 1% and 3Y diff = 3.1%. Equivalently in general % form, 2Y diff = P × (R/100)² and 3Y diff = P × (R/100)² × (3 + R/100). Trap: this fraction form needs numerator 1 (for 15% = 3/20, use the general % formula!).',
      },
      {
        heading: '5. Direct Rate Formula From 2Y SI & CI',
        detail:
          'For the first year, SI and CI are identical. For two years, SI gives two equal slabs (each = SI₂ ÷ 2), while CI adds just one extra slice — namely, interest earned during Year 2 on Year 1’s single-year interest.\n\nFormula: R% = [(CI₂ − SI₂) ÷ (SI₂ ÷ 2)] × 100. Once you find R%, recover Principal immediately via SI₁ = P × R ÷ 100. Trap: dividing (CI₂ − SI₂) by the full 2-year SI₂ instead of 1-year SI₁ (which cuts your answer in half!). Always check your result by rebuilding Year 1 and Year 2 interest.',
      },
      {
        heading: '6. Half-Yearly / Quarterly / m-Monthly Compounding',
        detail:
          'When interest compounds more often than once a year, simply shrink the rate per cycle and raise the count of cycles proportionally so total annual time stays equivalent.\n\nIf compounded every m months, cycles per year k = 12 ÷ m. Then Effective Rate per cycle = R ÷ k and Total Periods n = T × k.\nHalf-yearly (6m): k = 2 | Quarterly (3m): k = 4 | 8-monthly: k = 1.5 | 5-monthly: k = 2.4.\n\nExam trap: applying the full annual rate R for T × k periods, or forgetting fractional years (e.g., 1½ yrs half-yearly = 3 periods).',
      },
      {
        heading: '7. Equal CI Installments Formula',
        detail:
          'Each installment I paid at the end of year t retires a smaller present value I ÷ (1 + r)ᵗ today, because the bank charges interest for t years on that slice. Sum of all present values equals the loan P.\n\nFast ratio method: turn R% into growth fraction a → b (10% ⇒ 10 → 11). For 2 installments, list (a → b) and (a² → b²); scale row 1 by b so both installments equal b²! Then Total P = (a·b + a²) units pays two installments of b² units. Trap: never divide total CI Amount equally across years — earlier payments cut future interest.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Rate & Principal From 2Y SI and CI',
      problem: '2-year SI on a sum is ₹800 and 2-year CI is ₹840. Find Rate R% and Principal P.',
      steps: [
        '1-year SI = ₹800 ÷ 2 = ₹400 (Year 1 gives ₹400, Year 2 gives ₹400).',
        'Extra ₹40 in CI (840 − 800) is simply Year 2’s interest ON Year 1’s ₹400!',
        'Rate R = (40 ÷ 400) × 100 = 10% p.a.',
        'Since 10% of P = ₹400 → P = ₹4,000!',
      ],
      answer: 'R = 10% p.a., P = ₹4,000',
    },
    extraExamples: [
      {
        label: 'Example 2 · Linked SI & CI Equations (SBI PO Mains)',
        problem: '₹x at 8% SI (4 yrs) vs ₹1.5x at 15% CI (2 yrs): CI exceeds SI by ₹1,965. Find x.',
        steps: [
          'Total SI = 8% × 4 = 32% of x = 0.32x.',
          '2Y CI at 15% = 15 + 15 + (15²/100) = 32.25%. On ₹1.5x = 1.5 × 32.25% = 48.375% of x.',
          'Difference = (48.375% − 32%) of x = 16.375% of x = ₹1,965.',
          'Compute x = 1,965 ÷ 0.16375 = ₹12,000! (Check: 12 × 163.75 = 1,965 ✓!)',
        ],
        answer: '₹12,000',
      },
      {
        label: 'Example 3 · 3-Year (CI − SI) Instant Ratio',
        problem: 'Find the 3-year difference between CI and SI on ₹25,000 at 20% p.a.',
        steps: [
          'Write 20% = 1/5 → so n = 5.',
          'Apply 3Y ratio (3n + 1) : n³ = (15 + 1) : 125 = 16 : 125.',
          'Compare P: 125 parts = ₹25,000 → 1 part = ₹200.',
          'Diff = 16 × ₹200 = ₹3,200!',
        ],
        answer: '₹3,200',
      },
    ],
    shortcut: 'Turn every SI & CI term into a single % of Principal (e.g. 32% vs 48.375%) so you only subtract once!',
    commonTrap: 'Dividing (CI₂ − SI₂) by 2Y SI instead of 1Y SI, adding CI years linearly, or forgetting n−1 in SI "doubles/triples".',
    whenToSkip: 'Skip ugly non-round 3-year compounding with odd rates like 13% or 17% unless options sit far apart (use Approximation!).',
    remember: 'SI adds (n−1). CI multiplies (kᵐ). 2Y diff = R²/100%. 3Y = (3n+1)/n³.',
  },
  {
    id: 'q-ab-successive',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 15,
    title: 'AB Rule (Constant Product) & Successive %',
    tagline: 'Price up, qty down — plus net multi-step % changes in 2 seconds',
    examTags: ['RBI', 'SBI Pre', 'SSC'],
    practiceTopicId: 'fractions',
    whyItMatters:
      'Whenever exams keep Expenditure, Distance, Area, or Revenue constant, the AB Rule cuts a 4-line fraction equation down to ONE glance. Successive % handles population, depreciation, markup-discount, and 2D area scaling.',
    simpleIdea:
      'Suppose your monthly petrol budget is fixed at ₹1,000. If petrol price shoots UP, you must buy LESS petrol to stay at ₹1,000. Notice the exact symmetry: +25% (+1/4) does NOT cancel with −25% — it cancels with −20% (−1/5)!\n\nWhy? Going from 4 up to 5 is "+1 out of 4" (+25%). Coming back down from 5 to 4 is "−1 out of 5" (−20%)! The numerator stays frozen; only the denominator changes (+top when going up, −top when going down).',
    rules: [
      {
        heading: '1. AB Constant Product Rule',
        detail:
          'Whenever A × B stays fixed (Price × Qty = Budget, Speed × Time = Distance, Length × Breadth = Area), any increase in A must be offset by a smaller-percentage drop in B because B’s denominator becomes the new larger value.\n\nIf A rises by +x/y, B must drop by −x/(y + x). If A drops by −x/y, B must rise by +x/(y − x). Notice the numerator x never changes — only add x to y when rising, or subtract x from y when falling. Also works verbatim for "If A is +x/y more than B, how much % is B less than A?"',
      },
      {
        heading: '2. Quick Benchmark Pairs',
        detail:
          'Memorizing these adjacent unit-fraction swaps solves Prelims expenditure, area, and salary comparison questions in under two seconds without any division.\n\n+50% (+1/2) ↔ −33.33% (−1/3) | +33.33% (+1/3) ↔ −25% (−1/4) | +25% (+1/4) ↔ −20% (−1/5) | +20% (+1/5) ↔ −16.67% (−1/6) | +16.67% (+1/6) ↔ −14.29% (−1/7).\n\nNotice the exact reciprocal pattern: rising from n to n + 1 always pairs with dropping from n + 1 back to n. Trap: 1/7 rounds to 14.29% (sometimes printed 14.28%).',
      },
      {
        heading: '3. Successive % Change Formula',
        detail:
          'When two percentage changes happen one after the other on the SAME quantity (or multiply together as in Area = L × B, Revenue = Price × Sales), the second change acts on the updated value, not the original 100.\n\nFormula: Net % = a + b + (a × b) ÷ 100. Plug increases as (+) and decreases as (−), and watch the sign of a × b carefully (two negatives make a positive term!). Use when values are clean integers; switch to fraction multipliers when rates are messy like 14.29% or 37.5%.',
      },
      {
        heading: '4. Equal Rise & Fall (+x% then −x%)',
        detail:
          'In a +x% followed by −x% sequence, the linear terms (+x and −x) cancel out, leaving only the cross term −x² ÷ 100. Intuitively, the cut hits a larger inflated base, so it always drags you below where you started.\n\nFormula: Net change = −(x² ÷ 100)% ALWAYS (order does not matter: −x% then +x% gives the exact same loss!). Benchmarks: ±10% → −1% | ±20% → −4% | ±25% → −6.25% | ±30% → −9%. Trap: never answer "0% no change" in Prelims salary or population questions.',
      },
      {
        heading: '5. 3+ Step Chain (Use Ratios!)',
        detail:
          'Applying a + b + ab/100 twice in a row creates messy decimals and rounding slips. Converting every step into a single fraction multiplier (Final ÷ Initial) lets you cross-cancel tops and bottoms in one line.\n\nExample: +10% (×11/10), +20% (×6/5), −25% (×3/4) multiply to 198/200 = 99/100 → −1%. Even better for reverse questions ("after 3 changes it equals ₹X, find start"): just multiply X by the flipped fractions! Always check the prompt asks for % change vs final % of original.',
      },
      {
        heading: '6. Election / Valid Votes & Population',
        detail:
          'Election and population problems are disguised successive chains — each stage trims or grows the surviving pool. Write: Final = Total × (1 − not cast%) × (1 − invalid%) × winner%.\n\nRead every word like a hawk! "10% of votes cast were invalid" multiplies the cast pool by 9/10 (successive). By contrast, "10% of the total voter list were invalid" subtracts 10% from the ORIGINAL 100% base (additive, NOT successive!). Confusing those two phrases is the #1 SSC CGL and SBI Pre election trap.',
      },
    ],
    workedExample: {
      label: 'Example 1 · AB Rule Price vs Consumption',
      problem: 'Petrol price increases by 25%. By what % should a driver cut usage to keep monthly petrol spend unchanged?',
      steps: [
        'Write +25% as a fraction: +1/4.',
        'Keep top (1) unchanged; add top to bottom (4 + 1 = 5) → −1/5.',
        'Convert 1/5 to % = 20% reduction!',
      ],
      answer: '20% reduction',
    },
    extraExamples: [
      {
        label: 'Example 2 · Area Change With Successive %',
        problem: 'A rectangle’s length increases by 20% and breadth drops by 10%. Find % change in area.',
        steps: [
          'Area = Length × Breadth → apply Successive % with a = +20, b = −10.',
          'Net = 20 − 10 + (20 × −10) ÷ 100 = 10 − 2 = +8% increase!',
        ],
        answer: '+8% increase',
      },
    ],
    shortcut: 'Same rise-fall pairs like "+10% then −10%" or "+30% then −30%" drop by 1% and 9% instantly (x²/100).',
    commonTrap: 'Answering "if A is 25% more than B, then B is 25% less than A" (wrong! B is 1/5 = 20% less than A).',
    whenToSkip: 'Never skip AB Rule / Successive % — instant 10-second free marks!',
    remember: 'Up +x/y ↔ Down −x/(y+x).  Down −x/y ↔ Up +x/(y−x).',
  },
  {
    id: 'q-time-work-pipes',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 16,
    title: 'Time & Work, Pipes & MDH Rule',
    tagline: 'Replace ugly 1/x fractions with whole-unit LCM Bricks',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'Time & Work / Pipes shows up in every single Prelims, Mains, and SSC paper — and school-method fraction algebra (1/12 + 1/18 − 1/30) is painfully slow and error-prone. LCM Bricks eliminates fractions completely!',
    simpleIdea:
      'Never say "A does 1/12 of the job per day"! Pick a brick count equal to the LCM of all day-counts (for 12 and 18 days, say the job is building a 36-brick wall!). Immediately A lays 3 bricks/day and B lays 2 bricks/day — zero fractions, pure counting!\n\nIf a pipe is a leak/outlet, it simply steals bricks (negative speed!). And if someone leaves X days BEFORE the wall finishes, use the genius shortcut: pretend they DID stay, ADD their missed bricks to the pile, and divide by ALL workers!',
    rules: [
      {
        heading: '1. Core LCM Setup',
        detail:
          'School-method fractions (1/12 + 1/18) waste time on common denominators every line. Instead, define Total Work as a concrete whole-unit wall equal to LCM of all given day-counts (or hours).\n\nStep 1: Total Work = LCM(days). Step 2: Efficiency = Total Work ÷ each worker’s days. Step 3: Time together = Total Work ÷ (sum of efficiencies). If a worker gives a fractional day count like 7½ (= 15/2), take LCM of the numerators only! Check: efficiencies stay exact integers, making every follow-up shift effortless.',
      },
      {
        heading: '2. Outlet / Leak Pipe',
        detail:
          'Treat pipes and cisterns identically to Time & Work, except a drain or leak works in reverse by removing bricks from the tank every hour.\n\nAssign positive speed (+e units/hr) to every filling inlet and negative speed (−e units/hr) to every outlet or leak. Net Rate = Sum of Inlets − Sum of Outlets. If net rate > 0, the tank fills; if net rate < 0, an already full tank empties in (Current Water ÷ |Net Rate|). Trap: watch if the tank starts half-full or a leak only activates at half-height!',
      },
      {
        heading: '3. Leaving X Days After Start vs Before Finish',
        detail:
          'Two similar sentences demand opposite operations! If someone works X days AFTER the start and then quits, that X days of work is already finished — SUBTRACT it from Total Work and divide the rest by the remaining workers only.\n\nIf someone quits X days BEFORE completion, pretend they stayed until the end: ADD their X days of missed work to Total Work and divide by ALL workers (including the quitter!). Trap: never mix up "left after 3 days" (subtract, divide by remaining) with "left 3 days before end" (add, divide by all).',
      },
      {
        heading: '4. Efficiency ↔ Time Inverse Rule',
        detail:
          'For the same fixed job, faster workers finish in proportionally less time, so Efficiency × Time = Constant. If A is 50% more efficient than B (ratio 3 : 2), A’s time to B’s time is the flipped ratio 2 : 3.\n\nWatch fractional-work Mains twists: if (A + B) finish half the work in 1/4 of the time C takes for full work, scale (A + B) up to full work (×2 time = 1/2 of C’s time), giving efficiency ratio (A + B) : C = 2 : 1. Trap: never treat "half work" and "full work" times as the same job before scaling.',
      },
      {
        heading: '5. Alternate Days Rule',
        detail:
          'When A and B work on alternate days (A on Day 1, B on Day 2), bundle them into 1 cycle of 2 days (or k days for k workers). Find bricks done per cycle, then multiply cycles to land just at or below Total Work.\n\nDo NOT divide Total Work ÷ cycle work blindly into a decimal! Assign any remaining bricks strictly day by day in starting order, because A and B have different daily speeds. Crucial pipe trap: for alternate fill/drain pipes, stop the moment the tank hits FULL during a fill turn (never let a final drain cycle undo it!).',
      },
      {
        heading: '6. MDH Chain Rule',
        detail:
          'When Men, Days, Hours/day, and Work output all shift together, remember every unit of output takes proportional worker-hours: (M₁ × D₁ × H₁) ÷ W₁ = (M₂ × D₂ × H₂) ÷ W₂. If efficiency E differs, place E in the numerator beside M.\n\nFor mixed-gender teams ("2 men = 3 women"), convert BOTH the initial and final teams into ONE single unit (all men or all women) before plugging in. Notice Work W sits in the denominator — double the wall means twice the man-days, so keep W₁ and W₂ on opposite diagonals!',
      },
      {
        heading: '7. Wages Split Rule',
        detail:
          'Workers are never paid just for showing up on more calendar days — they get paid strictly for the actual bricks they contributed to the completed wall.\n\nFormula: Wage share ratio = (Efficiency₁ × Days₁) : (Efficiency₂ × Days₂) : … Only when everyone works the exact same number of days from start to finish do days cancel, reducing wages to the efficiency ratio (or inverse of solo time ratio). Trap: splitting ₹1,800 in the direct ratio of solo days (paying the slower worker MORE!) is an instant error.',
      },
    ],
    workedExample: {
      label: 'Example 1 · Worker Leaves Before Completion Shortcut',
      problem: 'A finishes a job in 12 days, B in 18 days. They start together, but A leaves 3 days before completion. Total days?',
      steps: [
        'Total Work = LCM(12, 18) = 36 units.',
        'Efficiencies: A = 36 ÷ 12 = 3/day; B = 36 ÷ 18 = 2/day (together = 5/day).',
        'A left 3 days BEFORE finish → ADD A’s missed 3 days: 36 + (3 × 3) = 45 units.',
        'Divide by combined speed: 45 ÷ 5 = 9 days total!',
      ],
      answer: '9 days',
    },
    extraExamples: [
      {
        label: 'Example 2 · Mains Half-Work Ratio Puzzle (SBI PO Mains)',
        problem: 'A’s efficiency equals (B+C)’s. Time for (A+B) to do 50% work : Time for C to do 100% work = 1 : 4. Together A+B+C finish in 3 days. Find B alone.',
        steps: [
          'A = B + C → A does EXACTLY 1/2 of total daily speed.',
          '(A+B) takes 1/4 time for 1/2 work → takes 2/4 = 1/2 of C’s time for FULL work → speed (A+B) : C = 2 : 1 → C does 1/3 of total speed.',
          'Pick total daily speed = 6 units/day (divides cleanly by 2 and 3!) → Total Work = 6 × 3 = 18 units.',
          'A = 3/day, C = 2/day → B = 6 − 3 − 2 = 1 unit/day → B alone = 18 ÷ 1 = 18 days!',
        ],
        answer: '18 days',
      },
    ],
    shortcut: 'For "2 men + 3 women" problems, notice 4M + 6W with 2M = 3W converts straight into 6W + 6W = 12W — solve using M₁D₁ = M₂D₂!',
    commonTrap: 'Subtracting instead of adding when a worker leaves X days before finish, or dividing wages by time taken instead of work done.',
    whenToSkip: 'Standard LCM work takes 20–30s. Skip long alternate-day 3-pipe puzzles if taking >50s in Prelims.',
    remember: 'Leaves early (before end) = ADD their work. Leak = negative speed.',
  },
  {
    id: 'q-tsd-trains',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 17,
    title: 'Time, Speed, Distance & Trains',
    tagline: 'Master 5/18 vs 18/5, relative speed, train lengths & time-gap shortcuts',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'TSD & Trains test unit discipline under speed pressure. Almost every mistake happens for just two silly reasons: swapping 5/18 with 18/5, or forgetting to add BOTH lengths when trains pass each other.',
    simpleIdea:
      'One core equation powers everything: Distance = Speed × Time. For the SAME distance, Speed and Time flip like a seesaw — if you drive in ratio 7 : 6 faster, your trip takes time in ratio 6 : 7 shorter!\n\nWhen two moving objects interact, freeze one of them mentally: moving TOWARDS each other makes them close the gap faster (ADD speeds: S₁ + S₂). Chasing in the SAME direction makes the gap shrink slower (SUBTRACT speeds: |S₁ − S₂|).',
    rules: [
      {
        heading: '1. Unit Conversion (5/18 vs 18/5)',
        detail:
          'Since 1 km = 1,000 m and 1 hr = 3,600 s, 1 km/h equals 1,000 ÷ 3,600 = 5/18 m/s. Lock this foolproof anchor so you never flip it under exam stress: moving to the SMALLER unit (m/s) puts the SMALLER number (5) on top; moving to the LARGER unit (km/h) puts the LARGER number (18) on top.\n\nMemorize the clean ladder: 18, 36, 54, 72, 90, 108 km/h = 5, 10, 15, 20, 25, 30 m/s. Trap: never plug km/h directly into a formula alongside meters or seconds.',
      },
      {
        heading: '2. Relative Speed',
        detail:
          'Instead of tracking two moving objects independently, pretend one stands still and assign their combined closing (or separation) speed to the other.\n\nOpposite directions (moving toward or away from each other): Relative Speed = S₁ + S₂. Same direction (chasing or overtaking): Relative Speed = |S₁ − S₂|. Meeting Time = Initial Gap ÷ Relative Speed. Trap: when object A leaves earlier than B (head start), first subtract the distance A already covered before turning on the relative speed clock!',
      },
      {
        heading: '3. Crossing Lengths (Trains)',
        detail:
          'A crossing starts the instant the train’s front nose enters and finishes only when its last carriage clears — so the engine travels its own length PLUS whatever it crosses.\n\nPoint object (pole, tree, standing person, or moving person): Distance = Train Length L only. Extended object (platform, bridge, tunnel, or another train): Distance = L₁ + L₂ ALWAYS — whether the two trains move opposite or in the same direction! Trap: if a person sits inside train B, train A crosses only train A’s length relative to that person.',
      },
      {
        heading: '4. Early / Late Arrival Gap Formula',
        detail:
          'When traveling the exact same distance D at two different speeds S₁ and S₂ produces arrival times separated by Δt hours, writing D/S₁ − D/S₂ = Δt factors directly into one line.\n\nFormula: D = (S₁ × S₂ ÷ |S₁ − S₂|) × Δt (in hours!). Find Δt with care: opposite labels (late & early) ADD minutes (10 min late + 5 min early = 15 min); same labels (both late or both early) SUBTRACT minutes (10 min late vs 4 min late = 6 min). Always divide minutes by 60 to get hours!',
      },
      {
        heading: '5. Average Speed',
        detail:
          'Average speed is ALWAYS Total Distance ÷ Total Time — never a plain average of speeds, because you spend far MORE time creeping at the slower speed than zooming at the faster speed!\n\nSpecial case (two equal distance segments, e.g., round trip): Avg Speed = 2S₁S₂ ÷ (S₁ + S₂), which is ALWAYS strictly less than (S₁ + S₂) ÷ 2. Three equal segments: 3S₁S₂S₃ ÷ (S₁S₂ + S₂S₃ + S₃S₁). If distances are unequal (or equal TIMES are given), go straight back to Total Distance ÷ Total Time.',
      },
      {
        heading: '6. Speed-to-Minutes Mental Table',
        detail:
          'Multi-leg Banking Mains journeys mix awkward distances with clean speeds and ask for exact clock arrival time. Converting speed into "minutes per km" (60 ÷ S) turns division into instant mental multiplication.\n\n60 km/h = 1 min/km | 45 km/h = 4/3 min/km | 40 km/h = 1.5 min/km | 30 km/h = 2 min/km | 20 km/h = 3 min/km | 120 km/h = 0.5 min/km.\n\nNote also: 96 km/h = 5/8 min/km, so 256 km takes 160 min (= 2 hr 40 min). Use this trick whenever answers show exact hours and minutes like 4:00 PM!',
      },
    ],
    workedExample: {
      label: 'Example 1 · Swapping Speeds Time Ratio (SBI PO Mains)',
      problem: 'Speeds of A & B are 70 km/h and 60 km/h. Swapping speeds over distance D makes A take 2 hrs more. Find T_A + T_B.',
      steps: [
        'Speed ratio S_A : S_B = 70 : 60 = 7 : 6.',
        'Same distance D flips the time ratio → T_A : T_B = 6 : 7.',
        'Gap = 7 − 6 = 1 part = 2 hrs.',
        'Total time (6 + 7 = 13 parts) = 13 × 2 = 26 hours! (Notice D=840 km wasn’t even needed!)',
      ],
      answer: '26 hours',
    },
    extraExamples: [
      {
        label: 'Example 2 · Multi-Leg Journey Mental Clock (Mains)',
        problem: 'Leaves at 8:00 AM: 186 km by bus @ 45 km/h, 256 km by train @ 96 km/h, then 48 km by taxi @ 40 km/h. Arrival time?',
        steps: [
          'Bus: 186 ÷ 45 = 4 hrs + (6/45 × 60) = 4 hr 08 min.',
          'Train: 256 ÷ 96 = 8/3 hrs = 2 hr 40 min.',
          'After Bus+Train: 6 hr 48 min elapsed → 2:48 PM.',
          'Taxi at 40 km/h (= 1.5 min/km): 48 × 1.5 = 72 min = 1 hr 12 min → 4:00 PM!',
        ],
        answer: '4:00 PM',
      },
    ],
    shortcut: 'Watch for clean km/h multiples of 18 (18, 36, 54, 72, 90, 108) → they equal 5, 10, 15, 20, 25, 30 m/s immediately!',
    commonTrap: 'Mixing km/h with seconds/meters, forgetting to add both train lengths during overtaking, or taking simple average (S₁+S₂)/2 for round trips.',
    whenToSkip: 'Skip complex thief-policeman-dog chase stories if you already spent >45s without setting up a clean relative-speed gap.',
    remember: 'km/h → m/s = ×5/18.  Train + Train = ALWAYS add both lengths.',
  },
  {
    id: 'q-boats-streams',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 18,
    title: 'Boats & Streams',
    tagline: 'Downstream, upstream, 2B vs 2S round-trip formulas & 1-second d = ab hack',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'boats-streams',
    whyItMatters:
      'Boats & Streams is a compact, formula-tight chapter where 3 tiny formulas handle 95% of Prelims and Mains questions. Zero reason to ever lose marks here!',
    simpleIdea:
      'Imagine walking on a flat airport moving walkway:\n• Walk WITH the belt (Downstream): D = B + S (belt helps you).\n• Walk AGAINST the belt (Upstream): U = B − S (belt slows you).\n\nNotice your own walking speed B sits EXACTLY halfway between U and D! That means adding D + U and dividing by 2 cancels S and hands you B; subtracting D − U and dividing by 2 cancels B and hands you S!',
    rules: [
      {
        heading: '1. Core 5 Identities',
        detail:
          'Boat speed in still water (B) and stream speed (S) combine linearly (always with B > S to move upstream). Because B sits exactly halfway between U and D, adding cancels S and subtracting cancels B.\n\nD = B + S | U = B − S | B = (D + U) ÷ 2 | S = (D − U) ÷ 2 | U = D − 2S.\n\nThat fifth link (U = D − 2S, or D = U + 2S) is gold in 2-river SBI Mains sets because it flips between downstream and upstream without solving for B! Trap: read "speed in still water" as B, never D.',
      },
      {
        heading: '2. Total Round-Trip Time T Formula',
        detail:
          'For a one-way distance d covered downstream and back upstream, total time is T = d/(B + S) + d/(B − S). Combining over the common denominator (B² − S²) puts (B − S) + (B + S) = 2B on top, which flips underneath when solving for d.\n\nFormula: d = T × (B² − S²) ÷ (2B) = T × (D × U) ÷ (D + U). Memory hook: Big TOTAL time T uses the Big denominator 2B. Trap: d is the ONE-WAY distance — if the prompt asks for total distance covered (going + returning), double d at the end!',
      },
      {
        heading: '3. Time Difference ΔT (Up − Down) Formula',
        detail:
          'Going upstream always takes longer than going downstream by ΔT = d/(B − S) − d/(B + S). Here the B terms cancel on top, leaving (B + S) − (B − S) = 2S, which moves underneath when isolating d.\n\nFormula: d = ΔT × (B² − S²) ÷ (2S) = ΔT × (D × U) ÷ (D − U). Memory hook: Small time GAP ΔT uses the Small denominator 2S. Trap: convert minute gaps (e.g., "48 min more") into hours (48/60 = 4/5 hr) before plugging in, and never swap 2S with 2B.',
      },
      {
        heading: '4. Round-Trip Average Speed',
        detail:
          'A round trip covers equal distance d downstream (at D) and upstream (at U), so apply the harmonic mean formula: Avg = 2DU ÷ (D + U). Substituting D = B + S and U = B − S simplifies this neatly to (B² − S²) ÷ B.\n\nBecause the boat spends more time fighting the current upstream than riding it downstream, round-trip average speed is ALWAYS strictly smaller than still-water speed B! Notice d cancels completely — you never need distance. Trap: answering B (the plain average of D and U) is always wrong whenever S > 0.',
      },
      {
        heading: '5. Time Ratio Shortcut (Same Distance)',
        detail:
          'Over the same distance d, speeds and times are inversely proportional: D : U = T_up : T_down. Plugging that directly into B = (D + U) ÷ 2 and S = (D − U) ÷ 2 cancels both d and the ÷2 immediately.\n\nFormula: B : S = (T_up + T_down) : (T_up − T_down). Notice the bigger sum always matches B and the smaller gap matches S (since B > S always!). Huge Prelims shortcut when told "upstream takes thrice as long as downstream" — read off B : S = 4 : 2 = 2 : 1 without touching a single equation.',
      },
      {
        heading: '6. The 1-Second d = a × b Trick',
        detail:
          'Look closely at the total-time equation d/D + d/U = T. Rewriting the left side gives d × (D + U) ÷ (D × U) = T. Whenever the examiner sets total time T literally equal to (D + U), the factor (D + U) cancels on both sides — handing you d = D × U in one glance!\n\nThe twin gap version works too: if d/U − d/D = (D − U), then again d = D × U! Test this in 1 second on SBI PO Mains round-trip prompts before touching LCMs. Trap: only fire this shortcut when T = D + U (or ΔT = D − U) exactly.',
      },
    ],
    workedExample: {
      label: 'Example 1 · 1-Second Round-Trip Hack (SBI PO Mains)',
      problem: 'Boat P (Down = 15, Up = 12 km/h) completes a round trip in 27 hrs. Time for Boat Q (Down = 18, Up = 15 km/h) over the same trip?',
      steps: [
        'Spot the magic sum: 15 + 12 = 27 (= total round-trip time of P!).',
        'Distance d = 15 × 12 = 180 km instantaneously!',
        'For Q: Down time = 180 ÷ 18 = 10 hrs; Up time = 180 ÷ 15 = 12 hrs.',
        'Total round-trip time for Q = 10 + 12 = 22 hours!',
      ],
      answer: '22 hours',
    },
    extraExamples: [
      {
        label: 'Example 2 · Two Boats, Two Rivers (U = D − 2S)',
        problem: 'Down(P) : Down(Q) = 6 : 5. Up(P) = Down(Q) − 8. P covers 160 km up in 5 hrs. River B is 2 km/h faster than River A. Time for Q to go 160 km upstream?',
        steps: [
          'Up(P) = 160 ÷ 5 = 32 km/h → Down(Q) = 32 + 8 = 40 km/h.',
          'Down(P) = (6/5) × 40 = 48 km/h.',
          'River A speed = (48 − 32) ÷ 2 = 8 km/h → River B speed = 8 + 2 = 10 km/h.',
          'Up(Q) = Down(Q) − 2 × River B = 40 − 20 = 20 km/h → Time = 160 ÷ 20 = 8 hrs!',
        ],
        answer: '8 hours',
      },
    ],
    shortcut: 'Memory hook: Total T uses 2B (Big denominator, Big total). Time gap ΔT uses 2S (Small denominator, Small gap).',
    commonTrap: 'Swapping 2B with 2S, confusing B with D when told "speed in still water", or assuming round-trip average speed equals B.',
    whenToSkip: 'Boats & Streams is usually clean Round-1/2 scoring (20–35s). Never skip unless stuck inside a massive quadratic stream equation.',
    remember: 'Total T → 2B underneath.  Gap ΔT → 2S underneath.  U = D − 2S.',
  },
];
