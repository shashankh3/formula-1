import type { ConceptMasteryGuide } from './conceptMasteryTypes';

/**
 * Quant Part 2 mastery enrichment (Chapters 13–24):
 * Core Arithmetic, DI, Mensuration & Geometry/Trig/AP-GP.
 */
export const CONCEPT_MASTERY_QUANT_2: Record<string, ConceptMasteryGuide> = {
  'q-profit-loss': {
    intuitiveHook:
      'Every shop product wears 3 tags: CP (what the shop paid), MP (the inflated sticker price), and SP (the final cash received). Profit % always lives on CP, Discount % always comes off MP — SP is simply where the two meet!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'One-Row CP : SP : MP Ratio Chain',
      coreTrick:
        'Convert Profit % and Discount % straight into clean fractions and stitch CP : SP and SP : MP together by matching SP (or jump straight via CP : MP = (100−D) : (100+P)). Zero "let CP = x" needed, even when freebies or faulty weights stack up!',
      whenToUse:
        'Markup + Discount, successive discounts, Buy X Get Y free, and dishonestly weighed goods.',
      quickSteps: [
        'Write every step as one multiplier (SP/CP): Markup = (1+M), Disc = (1−D).',
        'Include Freebie = X/(X+Y) and Faulty Weight = Claimed/Actual in the same row.',
        'Multiply all fractions together and cancel cleanly — subtract 1 to read net P/L%.',
      ],
    },
    comparison: {
      samplePrompt: 'Markup +50%, discount 20%, AND uses 900g for 1 kg. Find net profit %.',
      normalSec: '~68s',
      normalWay: [
        'Assumes CP of 1,000g = ₹1,000 → 900g costs ₹900.',
        'Marks up MP = 1,000 × 1.5 = ₹1,500.',
        'Applies 20% discount: SP = 1,500 × 0.8 = ₹1,200.',
        'Profit = (1,200 − 900) ÷ 900 × 100 = 300/9 = 33.33%.',
      ],
      smartSec: '~9s',
      smartWay: [
        'Markup +50% → 3/2 | Discount −20% → 4/5 | Faulty 900g → 10/9.',
        'Multiply in 1 line: (3/2) × (4/5) × (10/9) = 120/90 = 4/3.',
        '4/3 is +1/3 above CP → +33.33% profit!',
      ],
      answer: '33.33% profit',
      whyFaster: 'Chaining fractions collapses 4 intermediate rupee prices into one instant cancellation.',
    },
    mentalBlueprint: [
      { label: 'Lock the Base', hint: 'P/L on CP · Disc on MP · Free = Y/(X+Y)' },
      { label: 'Use CP/MP Bridge', hint: 'CP : MP = (100 − D%) : (100 + P%)' },
      { label: 'Chain Multipliers', hint: 'Multiply markup × disc × faulty weight' },
      { label: 'Twin Trap Check', hint: 'Same CP = 0% · Same SP = −(x²/100)%' },
    ],
  },
  'q-si-ci': {
    intuitiveHook:
      'Simple Interest pays flat pocket money every single year. Compound Interest is a snowball — last year’s interest earns extra interest of its own! That is why 2Y uses 2:1 and 3Y uses 3:3:1.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Pascal Ratio Method (2:1, 3:3:1, 4:6:4:1)',
      coreTrick:
        'Kill the bulky (1 + R/100)³ formula forever! Take R% of P to get a, R% of a to get b, and R% of b to get c. Multiply by 2:1 (for 2Y) or 3:3:1 (for 3Y). Even better: the FIRST term is always SI, and everything after it is directly (CI − SI)!',
      whenToUse:
        'Exact 2Y/3Y CI totals, (CI − SI) differences, and awkward rates like 12.5% or 16.67%.',
      quickSteps: [
        'For 3Y: compute a = R% of P → b = R% of a → c = R% of b.',
        'CI = 3a + 3b + c  |  SI = 3a  |  (CI − SI) = 3b + c.',
        'For fraction rates like 1/n, assume P = n² (2Y) or n³ (3Y) to keep zero decimals!',
      ],
    },
    comparison: {
      samplePrompt: 'Find 3-year Compound Interest on ₹10,000 at 10% p.a. (and CI − SI).',
      normalSec: '~55s',
      normalWay: [
        'Writes A = 10,000 × (11/10)³ = 10,000 × 1,331/1,000 = ₹13,310.',
        'Subtracts 13,310 − 10,000 = ₹3,310.',
        'Separately computes SI = (10,000×10×3)/100 = 3,000 → diff = ₹310.',
      ],
      smartSec: '~8s',
      smartWay: [
        'a = 10% of 10,000 = 1,000 | b = 10% of 1,000 = 100 | c = 10% of 100 = 10.',
        'Apply 3:3:1 → 3(1,000) + 3(100) + 1(10) = ₹3,310.',
        'Tail gives CI − SI directly: 3(100) + 10 = ₹310!',
      ],
      answer: 'CI = ₹3,310  |  CI − SI = ₹310',
      whyFaster: 'Pascal’s 3:3:1 hands you SI, CI, and (CI − SI) simultaneously from three trivial 10% steps.',
    },
    mentalBlueprint: [
      { label: 'Check Compounding', hint: 'Half-yearly: R÷2, T×2 · Qtr: R÷4, T×4' },
      { label: 'Pick Best Weapon', hint: 'Clean % → Eff % · 3Y/diff → 3:3:1' },
      { label: 'Fraction Rate Hack', hint: 'R = 1/n ⇒ 2Y diff 1 : n² · 3Y (3n+1) : n³' },
      { label: 'Extract R Fast', hint: 'R% = (CI₂ − SI₂) ÷ (SI₂ ÷ 2) × 100' },
    ],
  },
  'q-ab-successive': {
    intuitiveHook:
      'Whenever two numbers multiply to the same fixed budget (Price × Qty = ₹500), raising one forces the other to shrink — imagine stretching a rubber sheet sideways: keeping the area equal pulls the height down.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Ratio Table Before → After',
      coreTrick:
        'For 2 or more successive percentage steps (especially fractional ones like +12.5%, +16.67%, −20%), stack tiny Initial → Final integer columns and multiply vertically (cancelling cross-wise between the two columns!).',
      whenToUse:
        '2-step constant-product flips (use AB rule), or 3+ successive steps (use Initial:Final columns).',
      quickSteps: [
        'Constant Product: +x/y ⇒ −x/(y+x)  |  −x/y ⇒ +x/(y−x).',
        '3+ steps: write Old:New per line, cancel diagonals across Old & New, multiply.',
        'Same +x% and −x% always nets a LOSS of −(x²/100)%.',
      ],
    },
    comparison: {
      samplePrompt: 'Petrol price rises 25%. By what % must usage drop to keep total bill unchanged?',
      normalSec: '~32s',
      normalWay: [
        'Assumes price = 100, qty = 100 → bill = 10,000.',
        'New price = 125 → new qty = 10,000 ÷ 125 = 80.',
        'Drop = (100 − 80) ÷ 100 × 100 = 20%.',
      ],
      smartSec: '~3s',
      smartWay: [
        'Price rises +25% = +1/4 (goes from 4 parts → 5 parts).',
        'To keep bill constant, Qty flips 5 → 4 (drop of 1 out of 5 = −1/5).',
        'Usage drop = 1/5 = 20%.',
      ],
      answer: '20% drop',
      whyFaster: 'Adding numerator to denominator replaces the entire 100-table calculation in 2 seconds.',
    },
    mentalBlueprint: [
      { label: 'Spot A × B = Const', hint: 'Price×Qty, Speed×Time, L×B = Area' },
      { label: 'Freeze Numerator', hint: 'Up: add top to bottom · Down: subtract' },
      { label: 'Chain 3+ Steps', hint: 'Multiply fraction columns & cross-cancel' },
      { label: 'Same ±x% Shortcut', hint: 'Always net −(x² ÷ 100)% decrease' },
    ],
  },
  'q-time-work-pipes': {
    intuitiveHook:
      'Ditch 1/12 + 1/18 fractions forever! Think of the job as building a wall of LEGO bricks: pick a smart brick count (LCM of days) so every worker lays clean whole bricks per day — and a leaking pipe simply steals bricks!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Efficiency Ratio & Chain Rule (MDH/W)',
      coreTrick:
        'When days aren’t given (e.g. "A is 40% more efficient than B"), skip LCM and start directly with Efficiency Ratio (A:B = 7:5), then Total Work = Combined Eff × Days. For crew questions ("12 men 8 hrs 15 days"), use M₁D₁H₁ ÷ W₁ = M₂D₂H₂ ÷ W₂.',
      whenToUse:
        'Efficiency % comparisons, Men-Women-Boys swaps, and multi-shift MDH word problems.',
      quickSteps: [
        'Days given → Total Work = LCM(days), get daily bricks.',
        'Efficiency % given → lock integer ratio first, multiply by known days for Total Work.',
        'Left X days BEFORE finish → ADD X days of their bricks back and divide by ALL.',
      ],
    },
    comparison: {
      samplePrompt: 'A finishes in 10d, B in 15d. Both start, A leaves 2 days before finish. Total days?',
      normalSec: '~58s',
      normalWay: [
        'Lets total days = T. Writes (T − 2)/10 + T/15 = 1.',
        'Takes LCM 30: 3(T − 2) + 2T = 30 → 5T − 6 = 30.',
        '5T = 36 → T = 7.2 days.',
      ],
      smartSec: '~8s',
      smartWay: [
        'Total Work = LCM(10, 15) = 30 bricks → A = 3/d, B = 2/d.',
        'Pretend A stayed those last 2 days (+6 bricks) → 30 + 6 = 36 bricks.',
        'Divide by both (3 + 2 = 5/d) → 36 ÷ 5 = 7.2 days!',
      ],
      answer: '7.2 days',
      whyFaster: 'Adding the early leaver’s missing bricks keeps everyone working the full clock — zero T equations.',
    },
    mentalBlueprint: [
      { label: 'Bricks Not Fractions', hint: 'Days → LCM · Eff% → Ratio' },
      { label: 'Tag Leak Signs', hint: 'Outlet / drain pipe = negative bricks/hr' },
      { label: 'Left Early Trick', hint: 'After start: −work · Before end: +work' },
      { label: 'Single Unit Team', hint: 'If 2M=3W, convert whole team to W first' },
    ],
  },
  'q-tsd-trains': {
    intuitiveHook:
      'Same distance is a seesaw: go 20% faster and time shrinks automatically! And when two trains cross each other, imagine walking past a parked train — you walk your own body length PLUS the whole other train’s length.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Stoppage Formula & Meet-After-Crossing',
      coreTrick:
        'Convert Speed Ratio directly into Time Ratio (S₁:S₂ = 4:5 ⇒ T₁:T₂ = 5:4) so 1 unit equals the minutes late/early! Memorize two exam-gold 1-liners: Stoppage min/hr = [(S_fast − S_avg) ÷ S_fast] × 60, and Meeting time after two travelers cross = √(t₁ × t₂).',
      whenToUse:
        'Late/early office problems, bus stoppage questions, and two trains meeting after passing.',
      quickSteps: [
        'Always align units first (km/h → m/s multiply ×5/18; reverse ×18/5).',
        'Constant D → flip Speed ratio to Time ratio; gap = late + early minutes.',
        'Train crossing platform/train → add lengths (L₁ + L₂); opposite +S, same −S.',
      ],
    },
    comparison: {
      samplePrompt: 'A bus averages 60 km/h excl. stoppages and 45 km/h incl. stoppages. Minutes stopped/hr?',
      normalSec: '~45s',
      normalWay: [
        'Takes distance = 180 km (LCM). Nonstop time = 3 hr; stopping time = 4 hr.',
        'Total stop time = 1 hr over 4 hrs of total journey.',
        'Divides 60 min ÷ 4 = 15 min/hr.',
      ],
      smartSec: '~4s',
      smartWay: [
        'Speed gap = 60 − 45 = 15 km/h.',
        'Divide by NONSTOP speed (60): 15/60 = 1/4 of an hour.',
        '1/4 × 60 = 15 min/hr!',
      ],
      answer: '15 min/hr',
      whyFaster: 'Dividing lost speed straight by nonstop speed skips inventing a distance completely.',
    },
    mentalBlueprint: [
      { label: 'Match Units First', hint: 'Smaller m/s gets 5/18 · Larger gets 18/5' },
      { label: 'Flip Ratio (Const D)', hint: 'S₁:S₂ ⇒ T₂:T₁ (gap = late+early)' },
      { label: 'Relative Speed Rule', hint: 'Opposite: S₁+S₂ · Same: |S₁−S₂|' },
      { label: 'Add Train Lengths', hint: 'Pole/man = L₁ · Platform/train = L₁+L₂' },
    ],
  },
  'q-boats-streams': {
    intuitiveHook:
      'Picture an airport moving walkway: walking WITH the belt adds your speed + belt speed (B+S); walking AGAINST subtracts (B−S). Adding D+U cancels the river to hand you 2B; subtracting D−U cancels the boat to hand you 2S!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: '2B / 2S Denominator Match & d = a×b',
      coreTrick:
        'Look at the round-trip time T BEFORE doing algebra! If downstream + upstream = total time (like d/15 + d/12 = 27), distance equals 15 × 12 = 180 km immediately. Also remember: round-trip average speed is (B² − S²) ÷ B — ALWAYS slower than still-water B.',
      whenToUse:
        'Every round-trip distance, upstream/downstream ratio, and river-time gap question.',
      quickSteps: [
        'Write B = (D+U)/2 and S = (D−U)/2 in one glance.',
        'Round-trip total T = (2Bd) ÷ (B²−S²)  |  Time gap ΔT = (2Sd) ÷ (B²−S²).',
        'Check if D + U = T (or a clean factor of T) for an instant d = D×U kill.',
      ],
    },
    comparison: {
      samplePrompt: 'Boat goes downstream at 15 km/h, returns upstream at 12 km/h. Total time = 27 hrs. Find d.',
      normalSec: '~40s',
      normalWay: [
        'Sets d/15 + d/12 = 27.',
        'Takes LCM 60: (4d + 5d)/60 = 27 → 9d = 1,620.',
        'Divides d = 1,620 ÷ 9 = 180 km.',
      ],
      smartSec: '~3s',
      smartWay: [
        'Check D + U: 15 + 12 = 27 — exact match with Total Time T = 27!',
        'Instant answer: d = D × U = 15 × 12 = 180 km.',
      ],
      answer: '180 km',
      whyFaster: 'When d/a + d/b = a + b, d is identically a × b — zero LCM work!',
    },
    mentalBlueprint: [
      { label: 'Lock D, U, B, S', hint: 'D=B+S · U=B−S · B=(D+U)/2 · S=(D−U)/2' },
      { label: 'Test d = D × U', hint: 'Check if D + U matches total time T!' },
      { label: 'Pick 2B vs 2S', hint: 'Total T → 2B · Gap ΔT → 2S underneath' },
      { label: 'Avg Speed Check', hint: 'Round-trip avg = (B²−S²)/B < B' },
    ],
  },
  'q-ages-partnership': {
    intuitiveHook:
      'Time adds the exact same birthdays to both people, so the age gap (A − B) stays frozen for life! And Partnership is simple fairness: ₹1 invested for 12 months earns the same as ₹3 invested for 4 months.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Frozen-Gap Scaling & Zero-Cancel Shares',
      coreTrick:
        'Never introduce x for ages! Line up Past/Present/Future ratios and scale them so |A − B| matches in every row — then vertical shift directly equals elapsed years. In Partnership, cross out common zeros from capital AND divide all months by their GCD before multiplying.',
      whenToUse:
        'All Ages ratio shifts, group-sum shifts, late-joiner partnerships, and active-partner salary splits.',
      quickSteps: [
        'Ages: equalize (A − B) across both ratios → vertical jump = years elapsed.',
        'Partnership: slash trailing zeros & divide months by GCD first.',
        '"Joins after 3 months" in 1 yr = 9 ACTIVE months; deduct salary BEFORE splitting.',
      ],
    },
    comparison: {
      samplePrompt: 'A invests ₹40,000 for 12m; B joins after 3m with ₹60,000. Split ₹34,000 profit.',
      normalSec: '~45s',
      normalWay: [
        'Multiplies 40,000 × 12 = 480,000 and 60,000 × 9 = 540,000.',
        'Reduces 480,000 : 540,000 → 48:54 → 8:9.',
        'Splits ₹34,000 in 8:9 → ₹16,000 & ₹18,000.',
      ],
      smartSec: '~8s',
      smartWay: [
        'Slash 4 zeros (4:6 = 2:3) and divide months by 3 (12:9 = 4:3).',
        'Multiply tiny numbers: A = 2×4 = 8, B = 3×3 = 9 (total 17).',
        '1 part = ₹34,000 ÷ 17 = ₹2,000 → ₹16,000 & ₹18,000!',
      ],
      answer: 'A = ₹16,000, B = ₹18,000',
      whyFaster: 'Cancelling common zeros and GCD of months keeps products under 10.',
    },
    mentalBlueprint: [
      { label: 'Ages: Freeze Gap', hint: 'Equalize (A−B) across both ratios' },
      { label: 'Group Sum Shift', hint: 'N people +t yrs adds N×t (watch newborns)' },
      { label: 'Cancel Before ×', hint: 'Slash zeros & months GCD in Partnership' },
      { label: 'Months STAYED', hint: 'After 3m in 1 yr = 9m · Salary deducted 1st' },
    ],
  },
  'q-mixtures-alligation': {
    intuitiveHook:
      'Alligation is a playground seesaw: the final blend always sits between Cheap and Dear — and pulls heavier toward whichever side it leans closer to! In replacement jars, remember draw #2 pours out a MIX, never pure liquid.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Constant-Substance Lock (Zero Equations)',
      coreTrick:
        'When a problem pours in ONLY water (or evaporates water) from a milk+water jar, stare at the MILK — its actual liters never changed! Simply equate Milk % of Old Total = Milk % of New Total and solve in 1 line.',
      whenToUse:
        'Adding/evaporating a single liquid in mixtures, plus vessel-merge LCM ratio balancing.',
      quickSteps: [
        'Mixing 2 rates → Alligation: (High−Mean):(Mean−Low) on identical basis (all CP!).',
        'Adding only water/milk → lock the UNCHANGED component’s liters.',
        'Repeated replacement → Pure = V × (1 − x/V)ⁿ ("3 more times" ⇒ n = 4!).',
      ],
    },
    comparison: {
      samplePrompt: '40 L mix has 25% water. How much water must be added to make water 40%?',
      normalSec: '~46s',
      normalWay: [
        'Finds water = 10 L, milk = 30 L.',
        'Sets (10 + x) ÷ (40 + x) = 40/100 = 2/5.',
        'Cross-multiplies: 50 + 5x = 80 + 2x → 3x = 30 → x = 10 L.',
      ],
      smartSec: '~6s',
      smartWay: [
        'Milk didn’t change! Initial milk = 75% of 40 = 30 L.',
        'New milk share = 60% of New Total → New Total = 30 ÷ 0.6 = 50 L.',
        'Water added = 50 − 40 = 10 L!',
      ],
      answer: '10 L water',
      whyFaster: 'Tracking the untouched liquid bypasses setting up and solving a fraction equation.',
    },
    mentalBlueprint: [
      { label: 'Same-Basis Check', hint: 'All CP (never mix CP & SP in Alligation!)' },
      { label: 'Check Output Unit', hint: 'Ratio matches denominator (kg, CP, Time, P)' },
      { label: 'Lock Unchanged', hint: 'Adding water? Equate milk liters directly' },
      { label: 'Count Cycles Twice', hint: '"Repeated 3 MORE times" = n = 4!' },
    ],
  },
  'q-pnc-probability': {
    intuitiveHook:
      'Pick C (Combination) when grabbing a handful (order doesn’t care), pick P (Permutation) when handing out Gold-Silver-Bronze medals (order matters!). And whenever you read "at least one", flip straight to 1 − P(none)!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Slot Filling & Complementary Subtraction',
      coreTrick:
        'Skip bulky nPr/nCr notation for simple arrangements: draw horizontal blank slots and write the exact choices allowed inside each slot, then multiply left-to-right! In Probability, "AND" multiplies (×), "OR" adds (+), and small-integer transfer options can be plugged in directly.',
      whenToUse:
        'Digits/passwords, vowels-together words, "at least one" draws, and card/ball probability.',
      quickSteps: [
        'Group pick → ⁿCᵣ (= ⁿCₙ₋ᵣ).  Ordered line → draw slots & multiply choices.',
        '"At least one" → compute 1 − P(none) in one single step.',
        'Different-colour pair without replacement (1B, 1G) → remember ×2 orders (BG + GB)!',
      ],
    },
    comparison: {
      samplePrompt: 'From 4 Red & 3 Blue balls, draw 2 without replacement. Probability at least 1 is Red?',
      normalSec: '~55s',
      normalWay: [
        'Lists 2 cases: (1R + 1B) + (2R).',
        '1R+1B = (⁴C₁×³C₁)/⁷C₂ = 12/21  |  2R = ⁴C₂/⁷C₂ = 6/21.',
        'Adds 12/21 + 6/21 = 18/21 = 6/7.',
      ],
      smartSec: '~6s',
      smartWay: [
        'Flip "at least 1 Red" → 1 − P(ZERO Red = both Blue).',
        'P(both Blue) = (3/7) × (2/6) = 6/42 = 1/7.',
        '1 − 1/7 = 6/7!',
      ],
      answer: '6/7',
      whyFaster: 'Subtracting the single "none" case replaces splitting and adding multiple combinations.',
    },
    mentalBlueprint: [
      { label: 'Order Check', hint: 'Group = C · Ranks/words/codes = P' },
      { label: 'AND vs OR Gate', hint: 'AND = × (shrink bottom) · OR = +' },
      { label: 'Complement First', hint: '"At least 1" = 1 − P(none)' },
      { label: '2-Order Trap', hint: '1B & 1G = BG + GB (×2!)' },
    ],
  },
  'q-data-interpretation': {
    intuitiveHook:
      'Think of DI like reading a restaurant menu before ordering: check the units (Lakhs vs Crores) and footnotes for 15 calm seconds first. And if two slices live in the same pie, throw away the giant rupee total completely!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Visual Option Gap & Cancel-Pool Scan',
      coreTrick:
        'Resist calculating every table cell before reading Question 1 — compute only what each question asks, reusing numbers in a tiny margin grid. For variable pies/tables, sum percentages to 100% (or degrees to 360°) FIRST so x locks cleanly for all 5 marks.',
      whenToUse:
        'Pie charts, bar/line graphs, missing/variable DI tables, Banking CD/GNPA sets & caselets.',
      quickSteps: [
        'Read Title, Units (₹ Lakhs vs Thousands), and Notes BEFORE touching a number.',
        'Ratio or "% more/less" from same pool → cancel total immediately!',
        'Sold − Unsold = 2×Sold − Total  |  GNPA ₹ = GNPA% × Advances (not Deposits).',
      ],
    },
    comparison: {
      samplePrompt: 'Pie total = ₹4,873 Cr. Sector A = 90°, Sector B = 72°. A is what % more than B?',
      normalSec: '~58s',
      normalWay: [
        'Computes A = (90/360) × 4,873 = ₹1,218.25 Cr.',
        'Computes B = (72/360) × 4,873 = ₹974.60 Cr.',
        'Divides (243.65 ÷ 974.60) × 100 ≈ 25%.',
      ],
      smartSec: '~4s',
      smartWay: [
        'Both live in the SAME pie → delete ₹4,873 Cr completely!',
        'A : B = 90° : 72° = 5 : 4.',
        '(5 − 4) ÷ 4 = 1/4 = 25% more!',
      ],
      answer: '25% more',
      whyFaster: 'Cancelling the shared ₹4,873 Cr base removes three messy decimal calculations.',
    },
    mentalBlueprint: [
      { label: '20s Header Scan', hint: 'Title, units (Lakh/Cr) & footnote base' },
      { label: 'Lock Variables 1st', hint: 'Sum % = 100% or degrees = 360°' },
      { label: 'Cancel Shared Pool', hint: 'Compare raw % / ° for ratios & % more' },
      { label: 'Banking Term Guard', hint: 'CD = Adv/Dep · GNPA = % of Advances' },
    ],
  },
  'q-mensuration': {
    intuitiveHook:
      'Sort every shape question into 3 buckets: Fence (1D perimeter, m), Paint (2D area/TSA, m² — remember Hemisphere TSA adds the flat lid!), and Water (3D volume, m³). Melting never loses water — cancel π immediately!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: '11-Divisibility Check & Ratio Scaling',
      coreTrick:
        'When π = 22/7 appears and r doesn’t cancel the 11 inside 22, scan the options for divisibility by 11 BEFORE multiplying! When comparing two similar shapes, scale area by (ratio)² and volume by (ratio)³ — skip writing πr²h twice.',
      whenToUse:
        'Circle/cylinder/cone/sphere MCQs, melting recasts, and scaling percentage-change geometry.',
      quickSteps: [
        'Halve diameter immediately (r = d ÷ 2) and match all units (cm vs m).',
        'Melting / recasting → V_big = N × V_small (cancel π on both sides first).',
        'π = 22/7 integer MCQs → test 11-divisibility (alt digit sum diff = 0 or 11).',
      ],
    },
    comparison: {
      samplePrompt: 'A sphere of radius 6 cm is melted into cones of r = 3 cm, h = 4 cm. How many cones?',
      normalSec: '~52s',
      normalWay: [
        'Computes sphere volume = (4/3) × (22/7) × 216 = 905.14 cm³.',
        'Computes cone volume = (1/3) × (22/7) × 9 × 4 = 37.71 cm³.',
        'Divides 905.14 ÷ 37.71 ≈ 24.',
      ],
      smartSec: '~6s',
      smartWay: [
        'Equate volumes, cancel π and 1/3 immediately: 4 × R³ = N × r² × h.',
        '4 × 6 × 6 × 6 = N × 9 × 4 → cancel 4 on both sides; cancel 9 against (6×6 = 36) leaving 4 → N = 4 × 6 = 24!',
      ],
      answer: '24 cones',
      whyFaster: 'Cancelling π and 1/3 before multiplying turns ugly decimal division into 4 × 6.',
    },
    mentalBlueprint: [
      { label: 'Fence / Paint / Water', hint: '1D=m · 2D=m² (CSA vs TSA) · 3D=m³' },
      { label: 'Guard Classic Traps', hint: 'Cone = ⅓ cyl · Hemisphere TSA = 3πr²' },
      { label: 'Cancel π on Recasts', hint: 'Set V_big = N × V_small first' },
      { label: 'Test ÷11 Shortcut', hint: 'Works whenever 22/7 stays uncancelled' },
    ],
  },
  'q-geometry-trig-apgp': {
    intuitiveHook:
      'Think of Pythagorean triplets (3-4-5, 5-12-13, 8-15-17) as instant right-triangle shortcuts, and AP/GP as steady climbing stairs — AP climbs by adding the same step, GP climbs by multiplying the same zoom factor (both using n − 1)!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Prime Cancellation & Triplet Snap',
      coreTrick:
        'In GP sums and terms (like 4 × 3⁶ ÷ 6), never multiply 3⁶ = 729 out first — split 6 = 2 × 3 and slice primes away cleanly. In Trigonometry / Heights & Distances, memorize tan 30° = 1/√3, tan 45° = 1 (height = shadow!), tan 60° = √3 as simple triangle side ratios.',
      whenToUse:
        'AP/GP terms & sums, heights & distances, and SSC/Mains triangle/circle angle hunts.',
      quickSteps: [
        'Check Pythagoras triplets first (3-4-5, 5-12-13, 7-24-25, 8-15-17, 9-40-41).',
        'AP/GP nth term ALWAYS uses (n − 1) jumps, not n.',
        'For heights & distances, draw the triangle and label ratio sides (1 : √3 : 2 or 1 : 1 : √2).',
      ],
    },
    comparison: {
      samplePrompt: 'A tower casts a 15 m shadow when sun elevation is 45°. What if elevation becomes 60°?',
      normalSec: '~45s',
      normalWay: [
        'Writes tan 45° = h/15 → h = 15 m.',
        'Writes tan 60° = 15/x → √3 = 15/x → x = 15/√3.',
        'Rationalizes 15√3 / 3 = 5√3 m.',
      ],
      smartSec: '~6s',
      smartWay: [
        '45° triangle is 1 : 1 → tower height h = shadow = 15 m.',
        '60° triangle has (Height : Base) = √3 : 1 → Base = 15 ÷ √3 = 5√3 m!',
      ],
      answer: 'h = 15 m, shadow at 60° = 5√3 m',
      whyFaster: 'Ratio templates (1:1 and √3:1) solve heights & distances purely visually.',
    },
    mentalBlueprint: [
      { label: 'Spot Triplets', hint: '3-4-5 · 5-12-13 · 7-24-25 · 8-15-17' },
      { label: 'Use (n − 1) Steps', hint: 'AP: a+(n−1)d · GP: a·r^(n−1)' },
      { label: 'Special Trig Ratios', hint: '30°→1:√3 · 45°→1:1 · 60°→√3:1' },
      { label: 'Factor Before Power', hint: 'Cancel primes in GP fractions early' },
    ],
  },
};
