import { ConceptLesson } from './conceptsTypes';

/**
 * Quantitative Aptitude — Deep Master Lessons, Part 3 (Chapters 19–24:
 * Ages & Partnership, Mixtures/Alligation, P&C/Probability, DI & Banking Ratios,
 * Mensuration 2D/3D, and Geometry/Trig/AP-GP/Surds).
 */
export const QUANT_CONCEPTS_PART_3: ConceptLesson[] = [
  {
    id: 'q-ages-partnership',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 19,
    title: 'Ages & Partnership',
    tagline: 'Frozen age differences & Capital × Time partnership shares',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'Ages and Partnership are two of the safest arithmetic marks in Banking and SSC exams — minimal traps, clean integer ratios, and solve times under 25 seconds once you apply the frozen-gap rule and cancel common zeros.',
    simpleIdea:
      'Ages obey one unbreakable law of nature: time adds the SAME number of years to everyone, so the age GAP (A − B) never changes — not 10 years ago, not 50 years from now! Equalize that gap across both ratios and the question solves itself.\n\nPartnership is simply fairness: someone investing ₹50,000 for 12 months deserves more profit than someone investing ₹50,000 for 4 months! So always multiply Capital × Active Time (in the exact same time unit: months or years).',
    rules: [
      { heading: '1. Frozen Age Gap Equalizer', detail: 'Because time adds the exact same number of years to every person, the age difference (A − B) stays frozen forever — in the past, today, and 50 years from now.\n\nCompute (A − B) in both given ratios. If the gaps differ, scale each ratio by multiplying both terms until the two gaps match (use their LCM). Once the gaps are equal, both people jump by the same number of ratio units, so 1 unit = Total years elapsed ÷ Unit increase. Watch out when bridging past to future: "5 years ago" to "5 years hence" is 5 + 5 = 10 years, not 0.' },
      { heading: '2. Sum-of-Ages Shift Trap', detail: 'When shifting the TOTAL age of a group of N people forward or backward by t years, EVERY member ages by t years — so the total shifts by N × t, never just t.\n\nFor example, 4 members totaling 100 today total 100 + (4 × 5) = 120 five years later (not 105!). Going backward, check whether any young member was born yet: if a 4-year-old is part of a 5-person family today, then 6 years ago only 4 people existed, so subtract 4 × 6 = 24 from the sum of those 4 older members (or drop the child first).' },
      { heading: '3. Double-Blank Ages Rule (Mains)', detail: 'In SBI PO Mains double-blank questions, you are asked which pair of values (k, y) satisfies two age ratios where k is a gap or present age and y is a past/future shift.\n\nDo NOT plug every option blindly into fractions from scratch. Instead, write present ages in terms of one variable using the first ratio (using the frozen gap k to anchor them), then build one short equation tying y to k (for example, k = 2y or y = 1.5k). Cross-multiply once, simplify, and test all 4 option pairs mentally in seconds.' },
      { heading: '4. Partnership Core Formula', detail: 'Profit sharing is strictly about fairness: money working for longer earns more profit. So every partner’s share is proportional to Investment (Capital) × Active Duration, with every partner’s time expressed in the exact same unit (all in months or all in years).\n\nBefore multiplying, cancel common factors across ALL partners: drop shared trailing zeros from capitals (40,000 : 60,000 → 2 : 3) and divide durations by their GCD (12, 8, 6 → 6, 4, 3). This cuts mental arithmetic by half and prevents careless digit errors.' },
      { heading: '5. Mid-Year Joining / Withdrawal', detail: 'Read joining language with extreme care! "Joins after 4 months" in a 1-year business means the partner is active for 12 − 4 = 8 months — NOT 4 months (and in a 2-year business, 24 − 4 = 20 months!).\n\nWhenever a partner adds or withdraws capital mid-term, split their timeline into constant-capital segments and add them: Share = (C₁ × t₁) + (C₂ × t₂) + …. Double-check that the durations t₁ + t₂ + … add up cleanly to the total business period before simplifying ratios.' },
      { heading: '6. Working (Active) vs Sleeping Partner', detail: 'An active (working) partner runs day-to-day operations and is rewarded with a fixed salary, stipend, or commission before sharing investment returns; a sleeping partner only supplies capital.\n\nAlways deduct the active partner’s salary or commission from the Total Profit FIRST (if salary is ₹/month, multiply by 12 for an annual pool!). Split ONLY the remaining profit in the Capital × Time ratio, then add the salary back to get the active partner’s final payout. Watch whether commission is "% of total profit" or "% of remaining profit".' },
    ],
    workedExample: {
      label: 'Example 1 · Partnership With Late Joiner',
      problem: 'A puts ₹40,000 for 12 months; B joins after 3 months with ₹60,000. Split ₹34,000 annual profit.',
      steps: [
        'B’s active time = 12 − 3 = 9 months.',
        'Cancel 4 zeros first: A = 4 × 12 = 48; B = 6 × 9 = 54.',
        'Divide both by 6 → A : B = 8 : 9 (total = 17 parts).',
        '1 part = ₹34,000 ÷ 17 = ₹2,000 → A = ₹16,000, B = ₹18,000!',
      ],
      answer: 'A = ₹16,000, B = ₹18,000',
    },
    extraExamples: [
      {
        label: 'Example 2 · Double-Blank Ages (SBI PO Mains)',
        problem: 'Present A:B = 3:4, C:D = 3:5. If (B − A) = k yrs, then y yrs ago A:B equalled C:D. Test pair (k = 16, y = 20) vs (k = 12, y = 18).',
        steps: [
          'Since A:B = 3:4, gap is 1 part = k → A = 3k, B = 4k.',
          'Set (3k − y) ÷ (4k − y) = 3 ÷ 5 → 15k − 5y = 12k − 3y → 3k = 2y → y = 1.5k!',
          'Check (12, 18): 1.5 × 12 = 18 ✓ (VALID).',
          'Check (16, 20): 1.5 × 16 = 24 ≠ 20 ✗ (INVALID).',
        ],
        answer: '(12, 18) works; (16, 20) fails',
      },
    ],
    shortcut: 'In Partnership, also divide months by 3 if all durations are multiples of 3 (12, 9, 6 → 4, 3, 2)!',
    commonTrap: 'Multiplying by the join month (3) instead of months actually stayed (12 − 3 = 9), or forgetting to add N × years for group age sums.',
    whenToSkip: 'Always grab Ages & Partnership in Round 1/2 — very high accuracy ROI.',
    remember: 'Age gap NEVER changes. Partnership = Capital × Months STAYED.',
  },
  {
    id: 'q-mixtures-alligation',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 20,
    title: 'Mixtures, Alligation & Replacement',
    tagline: 'Criss-cross mixing, 3-mixture balance trick & n-cycle replacement',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'Alligation solves mixing problems across FIVE different chapters (Mixtures, Profit %, SI rates, Averages, and Speeds!) in 10 seconds — while Repeated Replacement appears almost every year in SBI PO Pre & Mains.',
    simpleIdea:
      'Alligation finds the mixing ratio when combining two items with different prices (or rates) to hit a target middle price. Put the cheaper price on the left, the costlier price on the right, and the final mix price in the middle.\n\nSubtract across diagonally: Qty(Low) : Qty(High) = (High − Mean) : (Mean − Low). Whichever price the target sits closer to gets the bigger share.\n\nFor Repeated Replacement ("remove 30 L from pure milk, refill with water, repeat..."), after the first time you are pouring out a MIX of milk and water — not pure milk. So multiply the remaining fraction each time: Pure Left = V × (1 − x ÷ V)ⁿ. Never subtract linearly!',
    rules: [
      { heading: '1. Alligation Criss-Cross Formula', detail: 'Alligation is a weighted-average balance rule: place the cheaper rate (Low) on the left, the dearer rate (High) on the right, and the final mixture rate (Mean) strictly between them.\n\nSubtract diagonally to get the mixing ratio: Qty(Low) : Qty(High) = (High − Mean) : (Mean − Low). Whichever side the Mean leans closer to gets the heavier share! Huge Banking trap: all 3 numbers MUST be on the same basis — if Low and High are Cost Prices and the prompt gives a Selling Price with profit %, convert SP to Mean CP first (CP = SP ÷ [1 + P%/100])!' },
      { heading: '2. What Ratio Does Alligation Return?', detail: 'Alligation never guesses what you want — it ALWAYS returns the ratio of the DENOMINATOR unit of the rate you plugged in! Checking that unit stops 90% of careless Banking errors.\n\nPrice (₹/kg) → Weight (kg) ratio | Profit % (on CP) → CP ratio (NOT SP!) | Speed (km/h) → TIME ratio (NOT distance!) | SI rate % (per ₹100) → Principal ratio | Marks avg (marks/student) → Student count ratio. Always verify with "rate × ratio = total numerator" if unsure.' },
      { heading: '3. Repeated Replacement Formula', detail: 'When you remove x litres from a full V-litre jar of pure liquid and top up with water, draw #1 removes pure liquid — but draw #2 pours out a blended MIX of both pure liquid and water! Because the pure concentration shrinks after every stir, you MUST multiply exponentially, never subtract linearly (V − n×x is ALWAYS wrong!).\n\nFormula: Pure Left after n identical cycles = V × (1 − x ÷ V)ⁿ. For unequal draws x₁, x₂, multiply step by step: V × (1 − x₁ ÷ V) × (1 − x₂ ÷ V). Notice the ratio Pure Left ÷ V depends only on the fraction (x ÷ V)!' },
      { heading: '4. "Repeated K MORE Times" Trap (Mains!)', detail: 'In SBI PO Mains and RBI Grade A, the single most expensive wording trap in Replacement is confusing "total cycles" with "extra repeats". Read the exact verb!\n\n"x L replaced, and this process is repeated 3 MORE times" means 1 initial cycle + 3 extra cycles = n = 4 total cycles (NOT 3!). By contrast, "repeated 3 times in total" or "done thrice" means n = 3. When in doubt, underline the word "more" or "further" before picking your exponent n.' },
      { heading: '5. Working Backwards With Roots', detail: 'When the final amount is given and you need the draw size x, rearrange the replacement formula to isolate the base: (1 − x ÷ V)ⁿ = Pure Left ÷ V, then take the nth root of both sides!\n\nMemorize small powers (4³=64, 5³=125, 6³=216, 8⁴=4,096, 10⁴=10,000) so roots fall out instantly. Critical Mains trap: if the problem gives Pure : Water = 64 : 61, ADD them first to get Total = 64 + 61 = 125! Always take the root of Pure ÷ Total (64/125 → 4/5 kept → 1/5 removed), never Pure ÷ Water.' },
      { heading: '6. 3-Mixture Balance Equation (Mains)', detail: 'Two-way Alligation breaks down when blending 3 mixtures (A, B, C) into a target Milk : Water ratio a : b. Instead of painful fraction algebra, assign each mixture a single "surplus/deficit score"!\n\nTarget Milk : Water = a : b is equivalent to b×M − a×W = 0. For each mixture, compute (b×M − a×W) per liter (milk-rich gives +, water-rich gives −). Multiply each score by its liters and set the sum equal to 0! That compresses a messy 3-jar system into one effortless linear equation ideal for double-blank option testing.' },
    ],
    workedExample: {
      label: 'Example 1 · 4-Cycle Replacement (SBI PO Mains)',
      problem: 'Z litres of honey are drawn from a full 150 L jar and replaced with water; repeated 3 MORE times. Honey left is 88.56 L less than 150 L. Find Z.',
      steps: [
        'Total cycles n = 1 + 3 = 4 (NOT 3!).',
        'Honey left = 150 − 88.56 = 61.44 L.',
        'Remaining fraction = 61.44 ÷ 150 = 0.4096 = 4,096 ÷ 10,000.',
        'Take 4th root (remember 8⁴ = 4,096 and 10⁴ = 10,000!) → 8/10 = 4/5 kept each cycle.',
        'So 1/5 of jar is removed per cycle → Z = 150 ÷ 5 = 30 L!',
      ],
      answer: '30 L',
    },
    extraExamples: [
      {
        label: 'Example 2 · 3-Mixture Balance Equation (Mains Double Blanks)',
        problem: 'Mixtures A (3:2), B (5:1), C (7:3) of Milk:Water. Mix a L of A, 30 L of B, c L of C for target 5:2. Test (a=30, c=10) vs (a=40, c=30).',
        steps: [
          'Target 5:2 means 2M − 5W = 0.',
          'Fixed B (30 L of 5:1 = 25M, 5W): 2(25) − 5(5) = +25.',
          'A (per 5 L = 3M, 2W): 2(3) − 5(2) = −4 → −0.8 per liter.',
          'C (per 10 L = 7M, 3W): 2(7) − 5(3) = −1 → −0.1 per liter.',
          'Balance: 0.8a + 0.1c = 25 → ×10 → 8a + c = 250! Check (30,10): 240+10=250 ✓. Check (40,30): 320+30=350 ✗!',
        ],
        answer: '(30, 10) works; (40, 30) fails',
      },
    ],
    shortcut: 'Adding ONLY water to milk+water? Keep the MILK quantity identical before and after — solves in 2 lines!',
    commonTrap: 'Subtracting replaced liters linearly (V − n×x), using "3 more times" as n=3 instead of 4, or applying Alligation to Profit % thinking it yields SP ratio (it yields CP ratio!).',
    whenToSkip: 'Direct Alligation & 2-step replacement are quick Round-1/2 marks. Skip ugly unequal-volume 4-jar transfers on Round 1.',
    remember: '"3 more times" = n = 4.  Ratio matches denominator base (CP, Time, Principal).',
  },
  {
    id: 'q-pnc-probability',
    subject: 'quant',
    unit: 'Arithmetic',
    order: 21,
    title: 'Permutation, Combination & Probability',
    tagline: 'Order vs selection, complement rule & shifting probability caselets',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'Probability is one of SBI PO Mains’ favourite full-length Caselet topics (3-Box balls, marble transfers, algebraic x/y draws). Once you stop mixing up "AND" (×) vs "OR" (+), these become reliable 5-mark sets!',
    simpleIdea:
      'Ask one simple question to choose Permutation (P) vs Combination (C):\n\nDoes ORDER matter (1st prize vs 2nd prize, password digits, seating line)? Use Permutation (ⁿPᵣ).\n\nAre you just picking a group (picking 2 balls, forming a 3-person committee)? Use Combination (ⁿCᵣ).\n\nProbability = Favorable Ways ÷ Total Ways (always between 0 and 1). When a question says "at least one", flip it to 1 − P(none) — it is much faster than listing every case.',
    rules: [
      { heading: '1. Core Formulas & Factorials', detail: 'Use Combination ⁿCᵣ when ORDER does not matter (committees, grabbing balls): ⁿCᵣ = n! ÷ [r!(n − r)!]. Use Permutation ⁿPᵣ when ORDER matters (ranks, codes, seating): ⁿPᵣ = n! ÷ (n − r)! = ⁿCᵣ × r!.\n\nSpeed shortcuts: ⁿC₀ = ⁿCₙ = 1, ⁿC₁ = n, and symmetry ⁿCᵣ = ⁿCₙ₋ᵣ (so ¹⁰C₈ = ¹⁰C₂ = 45, saving huge time!). Factorials to lock: 0!=1 | 1!=1 | 2!=2 | 3!=6 | 4!=24 | 5!=120 | 6!=720 | 7!=5,040.' },
      { heading: '2. "AND" vs "OR"', detail: 'Probability combines events with two logic gates: "AND" (both must occur, in sequence or together) means MULTIPLY (×); "OR" (either option satisfies the condition) means ADD (+).\n\nWatch two classic traps! First, for dependent "AND" (drawing without replacement), shrink the denominator (and numerator if same colour) on every next draw. Second, for overlapping "OR" (not mutually exclusive, like King OR Heart), subtract the double-counted intersection: P(A or B) = P(A) + P(B) − P(A and B).' },
      { heading: '3. "At Least One" Complement Rule', detail: 'Whenever a question says "at least one red", "at least one head", or "minimum 1 woman", direct counting forces you to split into 2, 3, or 4 separate cases (1 red, 2 red, 3 red…). Flip it instead!\n\nUse the complement: P(at least 1 target) = 1 − P(ZERO target). Because "none" is always one single case, it cuts solving time to 5 seconds and eliminates dropped cases. Same idea works for "P(Blue or Green)" inside a 3-colour bag: just compute 1 − P(Red).' },
      { heading: '4. Without Replacement (Two Different Colours)', detail: 'Drawing 1 blue and 1 green marble from a bag of (x blue, y green) WITHOUT replacement causes two traps: the denominator drops by 1 on the second draw, AND there are TWO valid sequences — Blue then Green (BG) OR Green then Blue (GB).\n\nMultiply by 2: P(1B & 1G) = 2xy ÷ [(x + y)(x + y − 1)], which matches the Combination shortcut (ˣC₁ × ʸC₁) ÷ ˣ⁺ʸC₂. By contrast, drawing two of the SAME colour (e.g. both blue) has only ONE order, so NO factor of 2: x(x − 1) ÷ [(x + y)(x + y − 1)].' },
      { heading: '5. Word Arrangements (Vowels Together / Repeat Letters)', detail: 'To count distinct permutations of a word with n letters, start with n! and divide by k! for every repeated letter (since swapping identical copies like two P’s does not create a new word): e.g. APPLE = 5! ÷ 2! = 60.\n\nFor "all vowels together", glue every vowel into ONE giant super-block, count arrangements of (consonants + 1 block), then multiply by internal swaps of the vowels! If a vowel repeats inside the glued block, divide by its duplicate factorial too.' },
      { heading: '6. Fixed-Numerator Probability Shift (Mains!)', detail: 'If balls of colour B are added or removed while colour A is untouched, A’s count (numerator) stays completely FIXED — so P(A) is purely inversely proportional to the Total count!\n\nFor instance, if P(yellow) jumps from p to 1.5p (scaled ×3/2), then the New Total MUST be the reciprocal: 2/3 of Original Total! That instantly tells you 1 − 2/3 = 1/3 of the jar was removed, bypassing messy simultaneous algebra. Also read transfer wordings carefully: moving x balls from EACH of 2 boxes adds +2x, not +x!' },
      { heading: '7. Standard Sample Spaces', detail: 'Lock the three classic sample spaces so you never rebuild them under exam pressure:\n\nCoins (2ⁿ): 1 coin = 2 | 2 coins = 4 | 3 coins = 8. Dice (6ⁿ): 1 die = 6 | 2 dice = 36 (sum frequencies peak at 7: sums 2→1, 3→2, 4→3, 5→4, 6→5, 7→6, 8→5, 9→4, 10→3, 11→2, 12→1). Playing cards (52): 4 suits × 13 (26 red Hearts/Diamonds, 26 black Spades/Clubs) | 12 face cards (J, Q, K — Ace is NOT a face card!) | 4 aces.' },
    ],
    workedExample: {
      label: 'Example 1 · Fixed Numerator Shift (SBI PO Mains)',
      problem: 'A jar holds yellow, orange & purple marbles. P(yellow) = p. Removing half the orange marbles boosts P(yellow) to 1.5p. If 1/4 of all marbles are purple, find p.',
      steps: [
        'Yellow count never changed! Since Probability × 3/2, New Total = 2/3 × Original Total.',
        'Thus the removed half-orange marbles equal 1 − 2/3 = 1/3 of the jar!',
        'Therefore ALL orange marbles = 2 × (1/3) = 2/3 of the jar.',
        'Purple = 1/4 of the jar → Yellow p = 1 − (2/3 + 1/4) = 1 − 11/12 = 1/12!',
      ],
      answer: '1/12',
    },
    extraExamples: [
      {
        label: 'Example 2 · Transfer x Balls Between Boxes (Mains)',
        problem: 'Box Q has 3 Red out of 10 balls. Shifting x Red balls from EACH of P and R into Q boosts P(Red from Q) by 7/60. Find x.',
        steps: [
          'CAREFUL: x from P AND x from R adds 2x red balls (and +2x to total)!',
          'New probability = (3 + 2x) ÷ (10 + 2x).',
          'Plug x = 1: (5/12) − (3/10) = (25/60) − (18/60) = 7/60 ✓!',
        ],
        answer: 'x = 1',
      },
    ],
    shortcut: 'In algebraic probability MCQs with small x options (1, 2, 3, 4), plug the option directly — way faster than solving a quadratic!',
    commonTrap: 'Forgetting the factor of 2 in unordered different-colour draws (BG + GB), or adding x instead of 2x when shifting from two boxes!',
    whenToSkip: 'Always grab 1-step ball/dice/card probability! Skip giant conditional Bayes wordings or complex 7-letter constraint arrangements on Round 1.',
    remember: 'AND = ×.  OR = +.  At least one = 1 − P(none).  Check if 2 orders (BG/GB) apply!',
  },
  {
    id: 'q-data-interpretation',
    subject: 'quant',
    unit: 'DI & Geometry',
    order: 22,
    title: 'Data Interpretation & Banking Ratios',
    tagline: 'Pie degrees, cancel-base ratios, caselets, Donut+Line DI, CD & GNPA traps',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'data-interpretation',
    whyItMatters:
      'DI carries 35% to 50% of the total marks in RBI Grade A, SBI PO Prelims, and SBI PO Mains! Mastering DI parsing and Cancel-Base shortcuts lifts your total score faster than any other single chapter.',
    simpleIdea:
      'Before doing any calculation in DI, take 20 seconds to check three things: (1) Title and Year, (2) Units (₹ Lakhs vs ₹ Crores vs Thousands), and (3) Footnotes (for example, "GNPA% is of Advances, NOT Deposits").\n\nIf a question asks for a ratio or "% more/less" between two parts of the SAME pie or total (like ₹8,45,000), ignore that big total completely! Compare the percentages or degrees directly.',
    rules: [
      { heading: '1. Complete Pie Chart Degree ↔ % Table', detail: 'A full circle holds 360° = 100%, so 1% = 3.6° and 1° = 5/18%. To convert degrees → %, divide by 3.6 (or multiply by 5/18); to convert % → degrees, multiply by 3.6. Never combine percentages from two DIFFERENT pies unless you first convert them to actual values!\n\n18°=5% | 36°=10% | 54°=15% | 72°=20% | 90°=25% | 108°=30% | 126°=35% | 144°=40% | 180°=50%' },
      { heading: '2. Variable % / Degree Column-Sum Rule (Mains!)', detail: 'Modern SBI PO Mains and RBI Grade A pie/table DI sets hide unknown variables (x, y, P) inside slices like 25%, (2x+5)%, 28%, (x+12)% — or angles like (P−60)°, 1.08P°.\n\nBefore reading Question 1, sum EVERY percentage slice/column to 100% (or every degree slice to 360°). Solving that one linear equation locks x or P permanently for all 5 questions in the set. Verify your substituted values sum cleanly to 100% (or 360°) to catch sign slips instantly!' },
      { heading: '3. Cancel-Base Rule', detail: 'When two quantities come from ONE shared total pool (for example, ₹8,45,000 or 97,500 applicants), the total multiplies BOTH numerator and denominator — so it cancels out to 1!\n\nIn ratio or "% more/less" questions inside the same pool, NEVER calculate the actual values. Compare raw percentages, fractions, or degrees directly (e.g., 75% of 36% vs 80% of 24% = 27 : 19.2 = 45 : 32). Warning: do NOT cancel the base when comparing across TWO different years/totals, or when absolute counts/₹ are asked.' },
      { heading: '4. Reconstruct Missing Totals Cleanly', detail: 'Tables often give you "Sold count" and "Sold %", leaving Total Made or Unsold blank. Convert % to a fraction whenever possible (75% = 3/4, 72% = 18/25) and reverse once: Total Made = Sold ÷ Sold%.\n\nWhen the question asks specifically for Unsold, Failed, or Remaining, skip computing Sold% separately — jump straight to the complement: Unsold = Made × (100% − Sold%), or directly from Sold without even finding Made: Unsold = Sold × [(100% − Sold%) ÷ Sold%].' },
      { heading: '5. Sold − Unsold One-Line Hack', detail: 'Because Sold + Unsold = Total, substituting Unsold = Total − Sold collapses the gap between them into a single multiplication: Sold − Unsold = 2 × Sold − Total!\n\nThis saves a subtraction step on every row of a multi-shop or multi-year table DI. If the result turns negative, Unsold exceeds Sold by that magnitude (equivalently, Unsold − Sold = Total − 2 × Sold). Check signs carefully so you do not reverse "more unsold" vs "more sold".' },
      { heading: '6. Banking Table DI Terms (RBI / SBI PO)', detail: 'Banking DI tests exact domain definitions — mixing up the denominator costs all 5 marks!\n\nCD Ratio (Credit-Deposit) = (Advances ÷ Deposits) × 100 | GNPA ₹ = GNPA% × Advances (NEVER Deposits!) | Net Profit = Income − Expenditure | Profit % = (Profit ÷ Expenditure) × 100 (confirm footnote if calculated on Income!) | Income = Expenditure + Savings | YoY Growth % = [(New − Old) ÷ Old] × 100. Always read units (₹ Lakhs vs ₹ Crores vs Thousands) first!' },
      { heading: '7. Old Gap Shift Shortcut (Projections)', detail: 'In projection questions comparing two quantities (say S > Q initially) after small percentage gains or losses, do not rebuild both full totals just to subtract them again!\n\nTrack only the changes: New Gap (S − Q) = Old Gap + ΔS − ΔQ. If S drops (−33) and Q rises (+28), both changes shrink the gap: New Gap = Old Gap − 33 − 28. If the formula goes negative, Q has overtaken S and the positive gap is the magnitude!' },
    ],
    workedExample: {
      label: 'Example 1 · Variable Degree Pie DI (SBI PO Mains)',
      problem: 'Pie (600 cookies): A=(P−60)°, B=1.08P°, C=(P−114)°, D=(P−78)°. A sells 40%; D sells 60% or 80%. Find |Unsold(A) − Unsold(D)| that is divisible by 7.',
      steps: [
        'Sum all 4 angles = 360°: 4.08P − 252 = 360 → 4.08P = 612 → P = 150.',
        'Angles: A = 90° (= 25% of 600 = 150 cookies); D = 72° (= 20% of 600 = 120 cookies).',
        'A unsold = 60% of 150 = 90.',
        'D unsold = 40% of 120 = 48 (if 60% sold) OR 20% of 120 = 24 (if 80% sold).',
        'Check gaps: |90 − 48| = 42 (divisible by 7 ✓!); |90 − 24| = 66 (not ÷7). Answer = 42!',
      ],
      answer: '42',
    },
    extraExamples: [
      {
        label: 'Example 2 · Cancel-Base Ratio Without Touching 24,000',
        problem: 'Call Center (24,000 initial calls): A gets 40% (80% become leads); B gets 30%. Find A’s lead calls : B’s initial calls.',
        steps: [
          'Cancel the shared 24,000 immediately!',
          'A’s leads share = 80% of 40% = 32%.',
          'B’s initial share = 30%.',
          'Ratio = 32 : 30 = 16 : 15!',
        ],
        answer: '16 : 15',
      },
    ],
    shortcut: 'Write down one tiny neat master table ONCE when solving a 5-question DI/Caselet set — it pays back all 5 marks in 90 seconds!',
    commonTrap: 'Multiplying GNPA% by Deposits instead of Advances, computing % increase on the NEW value, or spending time computing absolute values when a ratio is asked.',
    whenToSkip: 'Always do clean Bar/Table/Pie DI on Round 1! Skip dense 10-line variable Income-Tax Caselets until Round 2 if >60s just to decode.',
    remember: 'Read units & footnotes FIRST. 1% = 3.6°. Cancel shared base in ratios!',
  },
  {
    id: 'q-mensuration',
    subject: 'quant',
    unit: 'DI & Geometry',
    order: 23,
    title: 'Mensuration 2D & 3D (Complete Formulas)',
    tagline: 'Every 2D/3D formula + Mains inscribed shapes & diagonal bounds',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-arithmetic',
    whyItMatters:
      'Mensuration guarantees 2 to 3 clean marks in every Prelims & Mains paper — IF you know the exact formulas (and don’t forget Cone’s ⅓ or Hemisphere’s flat circle base in TSA).',
    simpleIdea:
      'Keep these three types clear:\n\nPerimeter / Circumference (units: m): total length around the outside boundary.\n\nArea / Surface Area (units: m²): flat space covered. Curved/Lateral Surface Area (CSA/LSA) counts side walls only; Total Surface Area (TSA) adds the top and/or bottom.\n\nVolume (units: m³): space inside a 3D shape. When one solid is melted and reshaped into smaller solids, total Volume stays the same: Volume(big) = N × Volume(small).',
    rules: [
      { heading: '1. Complete 2D Shapes', detail: 'Keep 1D boundaries (m) separate from 2D flat areas (m²), and always halve a given diameter (r = d ÷ 2) before plugging into circle formulas!\n\nSquare: A=s², P=4s, d=s√2 | Rectangle: A=lb, P=2(l+b), d=√(l²+b²) | Parallelogram: A=b×h | Rhombus: A=½d₁d₂ (side = ½√(d₁²+d₂²)) | Trapezium: A=½(a+b)h | Circle: A=πr², C=2πr | Triangle: A=½bh | Equilateral: A=(√3/4)s², h=(√3/2)s. For a circular path/ring, Area = π(R² − r²).' },
      { heading: '2. Cube & Cuboid (3D)', detail: 'Visualizing faces prevents every surface-area trap: LSA covers ONLY the 4 side walls (think room painting excluding ceiling and floor), while TSA adds both top and bottom.\n\nCube: V=s³, LSA=4s², TSA=6s², Diag=s√3 | Cuboid: V=lbh, LSA=2h(l+b), TSA=2(lb+bh+hl), Diag=√(l²+b²+h²). Classic traps: open-top box area = lb + 2h(l+b); longest rod that fits inside a room = space diagonal; gluing 2 cubes hides 2 faces, so combined TSA = 10s² (NOT 12s²!).' },
      { heading: '3. Cylinder, Cone & Sphere (3D)', detail: 'Remember Cone is exactly ⅓ of a same-base Cylinder, and always check whether a solid is hollow/open or closed (a conical tent has NO floor, so canvas area = CSA = πrl, not TSA!).\n\nCylinder: V=πr²h, CSA=2πrh, TSA=2πr(r+h) | Cone: V=⅓πr²h, CSA=πrl, TSA=πr(r+l), slant l=√(r²+h²) | Sphere: V=(4/3)πr³, SA=4πr² | Hemisphere: V=(2/3)πr³, CSA=2πr², TSA=3πr² (adds the flat circular base πr² — huge exam trap!).' },
      { heading: '4. Melting / Dropping Spheres Into Cylinder', detail: 'Melting or recasting a solid NEVER changes total Volume — set V_big = N × V_small and cancel π on both sides first! Similarly, dropping N submerged spheres into water raises volume by the exact displaced cylinder slice: πR² × Δh = N × (4/3)πr³ (assuming no overflow!).\n\nMains speed hack: if 5 identical spheres raise the water level by 50% of a cylinder’s height, each sphere equals 50% ÷ 5 = 10% = (1/10)V_cyl instantly — zero π needed!' },
      { heading: '5. Inscribed Shapes & Grids (Mains Classic!)', detail: 'When shapes pack tightly inside one another, translate the geometry straight into equal side/diameter links before plugging into any formula:\n\n8 equal small cubes → 2×2×2 large cube (S = 2s); 27 → 3×3×3 (S = 3s) | 9 max circles on a square face → 3×3 grid (side = 3d = 6r) | Max cylinder inside cube of side s → r = s/2, h = s | Max sphere inside cube → r = s/2 | Max square inside circle → d = 2r, A = 2r² | Cube inside sphere → s√3 = 2r.' },
      { heading: '6. π = 22/7 Divisibility Check', detail: 'Because π ≈ 22/7 and 22 = 2 × 11, any circle, cylinder, cone, or sphere result that uses 22/7 (and whose radius cancels the 7 cleanly without cancelling 11) MUST be divisible by 11 when the result is an integer (and no denominator factor like 3 or 11 remains)! Test 11-divisibility on options FIRST: |sum of odd-place digits − sum of even-place digits| = 0 or multiple of 11.\n\nIf only 1 option passes, mark it and move on in 3 seconds! Exception: skip this shortcut if the problem states "use π = 3.14", if the expression divides out 11 (e.g. finding r from a given area), or if 2+ options pass.' },
    ],
    workedExample: {
      label: 'Example 1 · Cube Cut → Circles → Cylinder (SBI PO Mains)',
      problem: 'A large cube is cut into 8 equal small cubes. 9 equal max circles fit on one small face (sum of 2 diameters = 8 cm). Find (1/3) × max cylinder volume inside the large cube.',
      steps: [
        '1 circle diameter d = 8 ÷ 2 = 4 cm.',
        '9 circles sit in a 3 × 3 grid → small cube edge = 3 × 4 = 12 cm.',
        '8 small cubes form a 2 × 2 × 2 cube → large cube edge = 2 × 12 = 24 cm.',
        'Largest cylinder inside 24 cm cube: r = 24 ÷ 2 = 12 cm, h = 24 cm.',
        'Compute (1/3) × π × r² × h = (1/3) × π × 144 × 24 = 144 × 8π = 1,152π cm³!',
      ],
      answer: '1,152π cm³',
    },
    extraExamples: [
      {
        label: 'Example 2 · Rectangular Diagonal & Walking Bound (Mains)',
        problem: 'Diagonal AC = 5√13 m. Walking L + B takes 5 s at speed < 4 m/s. Which length L works: 12 m, 18 m, or 20 m?',
        steps: [
          'Square diagonal: L² + B² = (5√13)² = 25 × 13 = 325.',
          'Walking bound: L + B < 5 × 4 = 20 m.',
          'Test 12: B = √(325 − 144) = √181 ≈ 13.45 m > 12 m (not the larger side!) and 12 + 13.45 ≈ 25.45 m ≮ 20 m. Test 20: 400 > 325 (impossible).',
          'Test 18: 325 − 324 = 1 → B = 1 m, and 18 + 1 = 19 < 20 ✓!',
        ],
        answer: 'Only 18 m',
      },
    ],
    shortcut: 'Watch % change in dimensions (when all linear dimensions scale uniformly by s): Area scales by s² (apply successive % twice!). Volume scales by s³!',
    commonTrap: 'Using 2πr² for Hemisphere TSA (forgets flat base πr² → true TSA is 3πr²!), or forgetting the ⅓ factor on Cones.',
    whenToSkip: 'Skip multi-step hollow-pipe thickness + cost-painting arithmetic in Prelims if >45s; always grab direct ratio/π-cancel problems!',
    remember: 'Cone = ⅓ Cylinder.  Hemisphere TSA = 3πr².  Melting keeps Volume equal!',
  },
  {
    id: 'q-geometry-trig-apgp',
    subject: 'quant',
    unit: 'DI & Geometry',
    order: 24,
    title: 'Geometry, Trigonometry, AP/GP & Surds',
    tagline: 'Complete Quant syllabus essentials for SSC CGL & advanced Mains',
    examTags: ['SSC', 'SBI Mains', 'RBI'],
    practiceTopicId: 'number-series',
    whyItMatters:
      'While Banking exams lean heavily on DI and Arithmetic, AP/GP progressions and Exponent/Surd laws appear directly in SBI PO Mains — and Geometry + Trigonometry round out 100% of the complete Quant syllabus (including SSC CGL).',
    simpleIdea:
      'Focus on 4 main parts instead of trying to memorize everything at once:\n\nAP & GP sequences (AP adds the same gap d each step; GP multiplies by the same number r each step).\n\nRight-triangle triplets like (3,4,5) and (5,12,13), which work in both Geometry and Trigonometry.\n\nThree core Trig identities, plus basic power (exponent) and log rules.',
    rules: [
      { heading: '1. AP & GP Progressions', detail: 'AP adds a constant common difference d each step; GP multiplies by a constant ratio r. Classic trap: the nth term ALWAYS uses (n − 1) jumps from term 1 — never n!\n\nAP: Tₙ = a + (n − 1)d | Count n = (l − a) ÷ d + 1 (for d ≠ 0; don’t forget +1!) | Sₙ = (n/2)(a + l) = (n/2)[2a + (n − 1)d]. GP: Tₙ = a·rⁿ⁻¹ | Sₙ = a(rⁿ − 1) ÷ (r − 1) for r > 1 (use a(1 − rⁿ) ÷ (1 − r) for r < 1, r ≠ 1; if r = 1, Sₙ = n·a) | Infinite GP (|r| < 1): S∞ = a ÷ (1 − r).' },
      { heading: '2. Angles, Triangles & Similarity', detail: 'Triangle fundamentals solve most SSC CGL and Mains geometry items: interior angles sum to 180°, any exterior angle equals the sum of the two opposite interior angles, and any 2 sides must sum strictly greater than the 3rd side.\n\nWhen two triangles are similar (same angles, e.g. via a line parallel to the base), side, perimeter, height, and median ratios all equal k — while AREA ratio equals k²! Also lock: centroid splits every median in 2 : 1 (vertex : base midpoint); when a transversal cuts two parallel lines, alternate interior angles are equal.' },
      { heading: '3. Circle Properties', detail: 'Five circle rules cover nearly every Banking and SSC question — sketch a quick circle to check them:\n\nAngle inside a semicircle = 90° | Tangent meets radius at 90°, and two tangents from an outside point are equal (PA = PB) | Inscribed angle on the remaining arc = ½ the central angle on that arc (angles in the same segment are equal) | In a 4-sided shape inside a circle (cyclic quadrilateral), opposite angles add to 180° | Equal chords sit equally far from the center, and a line from the center at 90° cuts any chord in half.' },
      { heading: '4. Essential Pythagoras Triplets', detail: 'Right-triangle side triples power Geometry, Cone slant heights, Direction Sense, and Trigonometry — memorizing them skips squaring and square roots completely!\n\n(3,4,5) | (6,8,10) | (5,12,13) | (8,15,17) | (7,24,25) | (9,40,41) | (11,60,61) | (12,35,37). Scaling rule: multiply ANY triplet by a constant k (e.g. ×3 gives 9,12,15; ×0.5 gives 4, 7.5, 8.5) — or divide given sides by their GCD first to spot the base triplet instantly!' },
      { heading: '5. Trig Identities & Standard Angles', detail: 'Right-triangle ratios: sin θ = P/H, cos θ = B/H, tan θ = P/B = sin θ ÷ cos θ (angle of elevation = angle of depression!). Three Pythagorean identities: sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ.\n\nStandard values (0°, 30°, 45°, 60°, 90°): sin = 0, ½, 1/√2, √3/2, 1 (cos reverses!). tan = 0, 1/√3, 1, √3, undefined. Complementary link: sin(90°−θ) = cos θ. Trap: never swap tan 30° (1/√3, shorter height) with tan 60° (√3, taller height)!' },
      { heading: '6. Exponents, Surds & Logs', detail: 'Exponent laws (same base a): aᵐ × aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0) | (aᵐ)ⁿ = aᵐⁿ | a⁰ = 1 (a ≠ 0) | a⁻ⁿ = 1/aⁿ (a ≠ 0) | a^(p/q) = (qth root of a)ᵖ (a ≥ 0 if q is even). Big trap: (2³)² = 2⁶ = 64, NOT 2^(3²) = 2⁹ = 512! For surd denominators like 1 ÷ (√a − √b) (with a, b ≥ 0 and a ≠ b), multiply top and bottom by (√a + √b) to rationalize into (√a + √b) ÷ (a − b).\n\nLog laws (positive arguments, valid base): log(ab) = log a + log b | log(a/b) = log a − log b | log(aⁿ) = n·log a | logₐa = 1 | logₐ1 = 0. Trap: log(a + b) ≠ log a + log b!' },
    ],
    workedExample: {
      label: 'Example 1 · GP Power Cancellation (SBI PO Mains)',
      problem: 'Series: a², (5a+2), (a+4)², (a²×3³)… where a is the smallest prime. Find (7th term ÷ 6).',
      steps: [
        'Smallest prime is a = 2 → terms become 4, 12, 36, 108… (GP with a₁ = 4, r = 3).',
        '7th term = 4 × 3⁷⁻¹ = 4 × 3⁶.',
        'Cancel 6 (= 2 × 3) BEFORE multiplying out: (4 × 3⁶) ÷ (2 × 3) = 2 × 3⁵.',
        'Recall 3⁵ = 243 → 2 × 243 = 486!',
      ],
      answer: '486',
    },
    extraExamples: [
      {
        label: 'Example 2 · Triangular Exponent Series (SBI PO Mains)',
        problem: 'T2 = 2¹, T3 = 2³, √T4 = 2³, √T5 = 2⁵. Following the exponent pattern, find T6 ÷ T4.',
        steps: [
          'Square both roots: T4 = 2⁶ and T5 = 2¹⁰.',
          'List exponents: 1, 3, 6, 10 → gaps are +2, +3, +4 → next gap = +5 → T6 = 2¹⁵!',
          'Divide exponents (subtract!): T6 ÷ T4 = 2¹⁵⁻⁶ = 2⁹ = 512!',
        ],
        answer: '512',
      },
    ],
    shortcut: 'In Height & Distance problems with 45°, height = horizontal distance instantly (tan 45° = 1)!',
    commonTrap: 'Using rⁿ instead of rⁿ⁻¹ for the nth term of a GP (off by one full factor of r!), or mixing up tan 30° (1/√3) with tan 60° (√3).',
    whenToSkip: 'For Banking exams focus on AP/GP + exponents + triplets first; add Geometry/Trig depth specifically if targeting SSC CGL.',
    remember: 'Nth term of AP/GP always uses (n − 1).  aᵐ ÷ aⁿ = aᵐ⁻ⁿ.',
  },
];
