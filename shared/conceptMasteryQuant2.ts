import type { ConceptMasteryGuide } from './conceptMasteryTypes';

/**
 * Quant Part 2 mastery enrichment (Chapters 13–24):
 * Core Arithmetic, DI, Mensuration & Geometry/Trig/AP-GP —
 * every shortcut clearly explained with step-by-step reasoning.
 */
export const CONCEPT_MASTERY_QUANT_2: Record<string, ConceptMasteryGuide> = {
  'q-profit-loss': {
    intuitiveHook:
      'Every shop product wears 3 tags: CP (what the shop paid), MP (the inflated sticker price), and SP (the final cash received). Profit % always sits on CP, Discount % always comes off MP — SP is simply where the two meet!',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'One-Row CP : SP : MP Ratio Chain',
      coreTrick:
        'Convert Markup %, Discount %, and faulty weights straight into simple fractions and multiply them in ONE row! Each fraction tells you "money received ÷ real cost" — cancel top & bottom before multiplying, zero "let CP = x" needed.',
      whenToUse:
        'Markup + Discount, successive discounts, Buy X Get Y free, and dishonestly weighed goods.',
      quickSteps: [
        'Write each change as a fraction: Markup +50% → 150/100 = 3/2; Discount −20% → 80/100 = 4/5.',
        'Include Freebies (paid ÷ total taken) and Faulty Weight (claimed ÷ actual grams given) in the same row.',
        'Cancel matching numbers top-to-bottom, multiply, and compare the result to 1 (e.g., 4/3 = +1/3 = +33.33%).',
      ],
    },
    comparison: {
      samplePrompt: 'A shop marks goods +50%, gives a 20% discount, AND uses 900g instead of 1 kg. Find net profit %.',
      normalSec: '~68s',
      normalWay: [
        'Assumes CP of 1,000g = ₹1,000 → so 900g really costs ₹900.',
        'Marks up MP = 1,000 × 1.5 = ₹1,500.',
        'Applies 20% discount: SP = 1,500 × 0.8 = ₹1,200.',
        'Profit = (1,200 − 900) ÷ 900 × 100 = 300/9 = 33.33%.',
      ],
      smartSec: '~9s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Turn Markup into a fraction: +50% means ₹100 becomes ₹150 → multiplier = 150/100 = 3/2.',
        'Turn Discount into a fraction: −20% means you keep 80% → multiplier = 80/100 = 4/5.',
        'Turn Faulty Weight into a fraction: Shop charges for 1,000g while giving only 900g → multiplier = 1,000/900 = 10/9.',
        'Multiply all three & cancel: (3/2) × (4/5) × (10/9) = 120/90 = 4/3 (every ₹3 of real cost brings ₹4 back!).',
        'Read net profit %: Profit is 1 part out of 3 → 1/3 = 33.33% profit.',
      ],
      answer: '33.33% profit',
      whyFaster:
        'Each fraction already holds its exact ratio — chaining them skips inventing ₹1,000, ₹1,500, and ₹1,200 completely!',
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
      'Simple Interest adds the exact same amount every year (on the starting sum only). Compound Interest also earns interest on your past interest — that is why 2 years uses the 2:1 pattern and 3 years uses 3:3:1.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Quick Ratio Pattern (2:1, 3:3:1, 4:6:4:1)',
      coreTrick:
        'Skip the long (1 + R/100)³ formula! Find a = R% of P, then b = R% of a, then c = R% of b. Why 3:3:1? Year 1 earns a; Year 2 earns a + b; Year 3 earns a + 2b + c — add all 3 years and you get 3a + 3b + c! Notice 3a is always SI, and (3b + c) is always (CI − SI).',
      whenToUse:
        'Exact 2Y/3Y CI totals, (CI − SI) differences, and awkward rates like 12.5% or 16.67%.',
      quickSteps: [
        'Find three tiny numbers: a = R% of P, then b = R% of a, then c = R% of b.',
        'For 2 years: CI = 2a + b (SI = 2a, gap = b).',
        'For 3 years: CI = 3a + 3b + c (SI = 3a, gap = 3b + c).',
      ],
    },
    comparison: {
      samplePrompt: 'Find 3-year Compound Interest on ₹10,000 at 10% p.a. (and the CI − SI gap).',
      normalSec: '~55s',
      normalWay: [
        'Writes A = 10,000 × (11/10)³ = 10,000 × 1,331/1,000 = ₹13,310.',
        'Subtracts 13,310 − 10,000 = ₹3,310.',
        'Separately computes SI = (10,000 × 10 × 3) ÷ 100 = 3,000 → gap = ₹310.',
      ],
      smartSec: '~8s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Take 10% three times in a chain: a = 10% of 10,000 = ₹1,000 → b = 10% of 1,000 = ₹100 → c = 10% of 100 = ₹10.',
        'See where 3 : 3 : 1 comes from: Year 1 earns ₹1,000 (a); Year 2 earns ₹1,000 + ₹100 (a + b); Year 3 earns ₹1,000 + ₹200 + ₹10 (a + 2b + c).',
        'Add all 3 years together: 3(1,000) + 3(100) + 1(10) = 3,000 + 300 + 10 = ₹3,310.',
        'Read CI − SI straight off the tail: The first part (₹3,000) is Simple Interest, so the extra compound tail is 3(100) + 10 = ₹310!',
      ],
      answer: 'CI = ₹3,310  |  CI − SI = ₹310',
      whyFaster:
        'The 3:3:1 pattern hands you SI, CI, and (CI − SI) at the exact same time from three effortless 10% steps!',
    },
    mentalBlueprint: [
      { label: 'Check Compounding', hint: 'Half-yearly: R÷2, T×2 · Qtr: R÷4, T×4' },
      { label: 'Pick Best Weapon', hint: 'Clean % → Eff % · 3Y/diff → 3:3:1' },
      { label: 'Fraction Rate Hack', hint: 'R = 1/n → 2Y diff 1 : n² · 3Y (3n+1) : n³' },
      { label: 'Extract R Fast', hint: 'R% = (CI₂ − SI₂) ÷ (SI₂ ÷ 2) × 100' },
    ],
  },
  'q-ab-successive': {
    intuitiveHook:
      'When two numbers multiply to a fixed total (Price × Qty = ₹500), raising one forces the other to drop — if Price goes up by +1/4 (+25%), Qty must drop by −1/5 (−20%) to keep the total the same.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Ratio Table Before → After',
      coreTrick:
        'For 2 or more successive percentage steps (especially fractional ones like +12.5%, +16.67%, −20%), stack tiny Initial → Final integer columns and multiply vertically (cancelling cross-wise between the two columns!).',
      whenToUse:
        '2-step constant-product flips (use AB rule), or 3+ successive steps (use Initial : Final columns).',
      quickSteps: [
        'Constant product: if A rises by +x/y (from y to y+x), B must drop by −x/(y+x) back to y.',
        'If A drops by −x/y (from y to y−x), B must rise by +x/(y−x) back to y.',
        '3+ steps: write Old : New per line, cancel diagonals, and multiply down both columns.',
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
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Write +25% as a fraction: +25% = +1/4, so Price rises from 4 parts to 5 parts.',
        'Flip the parts for usage: To keep Price × Usage identical (4 × 5 = 5 × 4 = 20!), Usage must go from 5 parts down to 4 parts.',
        'Turn the drop into %: Going from 5 to 4 drops 1 part out of the 5 we started with → 1/5 = 20%.',
      ],
      answer: '20% drop',
      whyFaster:
        'Flipping 4 → 5 into 5 → 4 keeps the product identical at 20 — zero 10,000 division needed!',
    },
    mentalBlueprint: [
      { label: 'Spot A × B = Const', hint: 'Price×Qty, Speed×Time, L×B = Area' },
      { label: 'Keep Top Number', hint: 'Up: add top to bottom · Down: subtract' },
      { label: 'Chain 3+ Steps', hint: 'Multiply fraction columns & cross-cancel' },
      { label: 'Same ±x% Shortcut', hint: 'Always net −(x² ÷ 100)% decrease' },
    ],
  },
  'q-time-work-pipes': {
    intuitiveHook:
      'Skip fractions like 1/12 + 1/18! Pick Total Work = LCM of all given days so each worker does a clean whole number of units per day. A leaking pipe simply removes units (negative rate).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Efficiency Ratio & Chain Rule (MDH/W)',
      coreTrick:
        'When days aren’t given (e.g. "A is 40% more efficient than B"), skip LCM and start directly with Efficiency Ratio (A : B = 7 : 5), then Total Work = Combined Eff × Days. For crew questions ("12 men, 8 hrs, 15 days"), use M₁D₁H₁ ÷ W₁ = M₂D₂H₂ ÷ W₂.',
      whenToUse:
        'Efficiency % comparisons, Men-Women-Boys swaps, and multi-shift MDH word problems.',
      quickSteps: [
        'Days given → pick Total Work = LCM(days), then find bricks per day for each person.',
        'Efficiency % given → lock integer ratio first, multiply by known days for Total Work.',
        'Left X days BEFORE finish → pretend they stayed (ADD X days of their bricks) and divide by ALL workers.',
      ],
    },
    comparison: {
      samplePrompt: 'A finishes a job in 10 days, B in 15 days. Both start, A leaves 2 days before finish. Total days?',
      normalSec: '~58s',
      normalWay: [
        'Lets total days = T and writes (T − 2)/10 + T/15 = 1.',
        'Takes LCM 30: 3(T − 2) + 2T = 30 → 5T − 6 = 30.',
        'Solves 5T = 36 → T = 7.2 days.',
      ],
      smartSec: '~8s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Turn the job into bricks: Pick Total Work = LCM(10, 15) = 30 bricks.',
        'Find daily speeds: A lays 30 ÷ 10 = 3 bricks/day; B lays 30 ÷ 15 = 2 bricks/day.',
        'Pretend A did NOT leave early: In those last 2 days, A would have laid 2 × 3 = 6 extra bricks. Add them in: 30 + 6 = 36 bricks total.',
        'Now both work every single day: Together they lay 3 + 2 = 5 bricks/day → 36 ÷ 5 = 7.2 days!',
      ],
      answer: '7.2 days',
      whyFaster:
        'Adding the early leaver’s missing bricks keeps everyone on the same clock from Day 1 to finish — zero algebra!',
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
      'For the same distance, higher speed means less time (speed ratio 4:5 gives time ratio 5:4). When two trains cross each other, total distance covered is ALWAYS both train lengths added together (L₁ + L₂).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Stoppage Formula & Meet-After-Crossing',
      coreTrick:
        'Convert Speed Ratio directly into Time Ratio (S₁ : S₂ = 4 : 5 → T₁ : T₂ = 5 : 4) so 1 unit equals the minutes late/early! Two classic 1-liners: Stoppage min/hr = [(S_fast − S_avg) ÷ S_fast] × 60, and if two travelers start together and take t₁ and t₂ after crossing to reach each other’s starting points, their time to meet from the start is √(t₁ × t₂).',
      whenToUse:
        'Late/early office problems, bus stoppage questions, and two trains meeting after passing.',
      quickSteps: [
        'Match units first: km/h → m/s multiply × 5/18; m/s → km/h multiply × 18/5.',
        'Same distance → flip Speed ratio to Time ratio; the gap equals (late + early) minutes.',
        'Trains crossing: always add lengths (L₁ + L₂); opposite direction adds speeds, same direction subtracts.',
      ],
    },
    comparison: {
      samplePrompt: 'A bus averages 60 km/h without stoppages and 45 km/h with stoppages. How many minutes does it stop per hour?',
      normalSec: '~45s',
      normalWay: [
        'Assumes a distance of 180 km (LCM). Nonstop takes 3 hrs; stopping takes 4 hrs.',
        'Finds total stopping time = 1 hr across a 4-hr journey.',
        'Divides 60 minutes ÷ 4 = 15 minutes per hour.',
      ],
      smartSec: '~4s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Compare 1 hour of travel: Nonstop, the bus goes 60 km. With stops, it only goes 45 km.',
        'Find the missing distance: The bus fell short by 60 − 45 = 15 km because it stood still at stops!',
        'Ask how long 15 km takes at cruising speed (60 km/h): Time = 15 ÷ 60 = 1/4 of an hour.',
        'Convert to minutes: (1/4) × 60 = 15 minutes stopped every hour!',
      ],
      answer: '15 min/hr',
      whyFaster:
        'Thinking "missed km ÷ cruising speed" skips inventing a 180 km route and works in one glance!',
    },
    mentalBlueprint: [
      { label: 'Match Units First', hint: 'Smaller m/s gets 5/18 · Larger gets 18/5' },
      { label: 'Flip Ratio (Const D)', hint: 'S₁:S₂ → T₂:T₁ (gap = late+early)' },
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
        'Look at the round-trip time T BEFORE doing algebra! If downstream speed + upstream speed equals total time (like d/15 + d/12 = 27), then distance equals 15 × 12 = 180 km instantly because (15 + 12) cancels on both sides! Also remember round-trip avg speed is (B² − S²) ÷ B — ALWAYS slower than still-water B.',
      whenToUse:
        'Every round-trip distance, upstream/downstream ratio, and river-time gap question.',
      quickSteps: [
        'Write B = (D + U)/2 and S = (D − U)/2 right away.',
        'Round-trip total time T = (2Bd) ÷ (B² − S²); time gap ΔT = (2Sd) ÷ (B² − S²).',
        'Before taking LCM, check if D + U equals total time T — if yes, d = D × U immediately!',
      ],
    },
    comparison: {
      samplePrompt: 'A boat goes downstream at 15 km/h and returns upstream at 12 km/h. Total round-trip time = 27 hrs. Find distance d.',
      normalSec: '~40s',
      normalWay: [
        'Sets up d/15 + d/12 = 27.',
        'Takes LCM 60: (4d + 5d) ÷ 60 = 27 → 9d = 1,620.',
        'Divides d = 1,620 ÷ 9 = 180 km.',
      ],
      smartSec: '~3s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Look at the equation d/15 + d/12 = 27: Combining the left side gives d × (12 + 15) ÷ (15 × 12) = 27.',
        'Spot the exact match: 15 + 12 = 27 — it matches the total time 27 on the right!',
        'Cancel 27 from both sides: d ÷ (15 × 12) = 1 → d = 15 × 12 = 180 km! (Quick check: 180/15 + 180/12 = 12 + 15 = 27 hrs ✓)',
      ],
      answer: '180 km',
      whyFaster:
        'Any time d/a + d/b = a + b, the sum (a + b) cancels right out — leaving d = a × b with zero LCM work!',
    },
    mentalBlueprint: [
      { label: 'Lock D, U, B, S', hint: 'D=B+S · U=B−S · B=(D+U)/2 · S=(D−U)/2' },
      { label: 'Test d = D × U', hint: 'Check if D + U matches total time T!' },
      { label: 'Pick 2B vs 2S', hint: 'Total T → 2B · Gap ΔT → 2S underneath' },
      { label: 'Avg Speed Check', hint: 'Round-trip avg = (B²−S²)/B < B (for S > 0)' },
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
        'Ages: equalize (A − B) across both ratios → the jump in parts equals the years elapsed.',
        'Partnership: profit share = (Money × Active Months) — cancel matching zeros and divide months by GCD first.',
        '"Joins after 3 months" in a 1-year deal means 12 − 3 = 9 active months; deduct any salary BEFORE splitting.',
      ],
    },
    comparison: {
      samplePrompt: 'A invests ₹40,000 for 12 months; B joins after 3 months with ₹60,000. Split ₹34,000 profit.',
      normalSec: '~45s',
      normalWay: [
        'Multiplies 40,000 × 12 = 480,000 and 60,000 × 9 = 540,000.',
        'Reduces 480,000 : 540,000 → 48 : 54 → 8 : 9.',
        'Splits ₹34,000 in 8 : 9 → ₹16,000 and ₹18,000.',
      ],
      smartSec: '~8s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Profit share = Money × Active Months: B joined AFTER 3 months, so B stayed 12 − 3 = 9 months (not 3!).',
        'Simplify the money first: Drop 4 zeros from ₹40,000 : ₹60,000 → 4 : 6 → divide by 2 → 2 : 3.',
        'Simplify the months too: Divide 12 : 9 by 3 → 4 : 3.',
        'Multiply the tiny numbers: A = 2 × 4 = 8 parts, B = 3 × 3 = 9 parts (total = 8 + 9 = 17 parts).',
        'Split ₹34,000: 1 part = ₹34,000 ÷ 17 = ₹2,000 → A gets 8 × 2,000 = ₹16,000, B gets 9 × 2,000 = ₹18,000.',
      ],
      answer: 'A = ₹16,000, B = ₹18,000',
      whyFaster:
        'Shrinking both the money and the months BEFORE multiplying keeps every number under 10 — zero 6-digit ratios!',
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
      'Alligation finds the mix ratio between a cheaper and a costlier rate: the final mix sits between both, and gets more weight from whichever side it is closer to. In repeated replacement, after the 1st draw you remove a MIX — never pure liquid.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Constant-Substance Lock (Zero Equations)',
      coreTrick:
        'When a problem pours in ONLY water (or evaporates water) from a milk+water jar, stare at the MILK — its actual liters never changed! Simply equate Milk % of Old Total = Milk % of New Total and solve in 1 line.',
      whenToUse:
        'Adding/evaporating a single liquid in mixtures, plus vessel-merge LCM ratio balancing.',
      quickSteps: [
        'Mixing 2 rates → Alligation: (High − Mean) : (Mean − Low), all on the SAME basis (all CP!).',
        'Adding only water or only milk → lock the liters of the liquid that did NOT change.',
        'Repeated replacement → Pure left = V × (1 − x/V)ⁿ ("repeated 3 more times" means 1 + 3 = 4 cycles!).',
      ],
    },
    comparison: {
      samplePrompt: 'A 40 L mix has 25% water. How much water must be added to make water 40%?',
      normalSec: '~46s',
      normalWay: [
        'Finds starting water = 10 L and milk = 30 L.',
        'Sets up (10 + x) ÷ (40 + x) = 40/100 = 2/5.',
        'Cross-multiplies: 50 + 5x = 80 + 2x → 3x = 30 → x = 10 L.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Focus on the MILK (it never changes!): Since water is 25%, milk is 75% of 40 L = 30 L of pure milk.',
        'Find milk’s NEW percentage: After adding water, water becomes 40%, so milk is now 100% − 40% = 60% of the new total.',
        'Find the new total volume: Since 60% = 30 L (notice 30 is half of 60!), 100% = 30 ÷ 0.60 = 50 L.',
        'Subtract to find water added: 50 L − 40 L = 10 L of water added!',
      ],
      answer: '10 L water',
      whyFaster:
        'Tracking the untouched liquid lets you dodge setting up (10 + x)/(40 + x) = 2/5 completely.',
    },
    mentalBlueprint: [
      { label: 'Same-Basis Check', hint: 'All CP (never mix CP & SP in Alligation!)' },
      { label: 'Check Output Unit', hint: 'Ratio matches bottom unit (kg, CP, Time, P)' },
      { label: 'Lock Unchanged', hint: 'Adding water? Equate milk liters directly' },
      { label: 'Count Cycles Twice', hint: '"Repeated 3 MORE times" = n = 4 cycles' },
    ],
  },
  'q-pnc-probability': {
    intuitiveHook:
      'Use C (Combination) when order does not matter (picking a group). Use P (Permutation) when order matters (1st/2nd/3rd place, codes, or seating). For "at least one", calculate 1 − P(none).',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Slot Filling & Complementary Subtraction',
      coreTrick:
        'Skip bulky nPr/nCr notation for simple arrangements: draw horizontal blank slots and write the exact choices allowed inside each slot, then multiply left-to-right! In Probability, "AND" multiplies (×), "OR" adds (+), and small-integer transfer options can be plugged in directly.',
      whenToUse:
        'Digits/passwords, vowels-together words, "at least one" draws, and card/ball probability.',
      quickSteps: [
        'Group pick → ⁿCᵣ (= ⁿCₙ₋ᵣ). Ordered line → draw slots & multiply choices.',
        '"At least one" → always compute 1 − P(none) in one quick step.',
        'Different-color pair without replacement (1 Blue, 1 Green) → count BOTH orders (BG + GB, so ×2!).',
      ],
    },
    comparison: {
      samplePrompt: 'From 4 Red & 3 Blue balls, draw 2 without putting them back. Probability at least 1 is Red?',
      normalSec: '~55s',
      normalWay: [
        'Splits into two cases: (1 Red + 1 Blue) OR (2 Red).',
        'Calculates (⁴C₁ × ³C₁) ÷ ⁷C₂ = 12/21 and ⁴C₂ ÷ ⁷C₂ = 6/21.',
        'Adds 12/21 + 6/21 = 18/21 = 6/7.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Flip the question: The ONLY way to fail "at least 1 Red" is getting ZERO Red — meaning BOTH balls are Blue!',
        '1st ball Blue: 3 Blue out of 7 total balls → probability = 3/7.',
        '2nd ball Blue (without putting the 1st back): Now 2 Blue left out of 6 balls → probability = 2/6.',
        'Multiply ("AND" means ×): P(both Blue) = (3/7) × (2/6) = 6/42 = 1/7.',
        'Subtract from 1: 1 − 1/7 = 6/7!',
      ],
      answer: '6/7',
      whyFaster:
        'Subtracting the single "no Red" case is way faster than adding separate combination cases.',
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
      'Always read DI titles, units (Lakhs vs Crores), and footnotes for 15–20 seconds before calculating. If two slices come from the same pie or total, ignore the big rupee total and compare % or degrees directly.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Visual Option Gap & Cancel-Pool Scan',
      coreTrick:
        'Resist calculating every table cell before reading Question 1 — compute only what each question asks, reusing numbers in a tiny margin grid. For variable pies/tables, sum percentages to 100% (or degrees to 360°) FIRST so x locks cleanly for all 5 marks.',
      whenToUse:
        'Pie charts, bar/line graphs, missing/variable DI tables, Banking CD/GNPA sets & caselets.',
      quickSteps: [
        'Read Title, Units (₹ Lakhs vs Thousands), and Notes BEFORE touching a single number.',
        'Ratio or "% more/less" inside the same pie/total → ignore the giant ₹ total!',
        'Sold − Unsold = 2×Sold − Total · GNPA ₹ = GNPA% × Advances (not Deposits).',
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
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Drop ₹4,873 Cr: Both slices come from the EXACT same pie, so the ₹4,873 Cr cancels in any ratio or % comparison!',
        'Simplify the angles: Divide 90° and 72° both by 18° → A : B = 5 : 4.',
        'Find "% more than B": A is 1 part bigger than B (4 parts — B is the base after "than") → 1 ÷ 4 = 25% more!',
      ],
      answer: '25% more',
      whyFaster:
        'Cancelling the shared ₹4,873 Cr removes three messy decimal calculations with zero loss of accuracy.',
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
      'Keep 3 measures separate: Perimeter (length around, in m), Area/Surface Area (outside surface, in m² — Hemisphere TSA includes the flat circle top!), and Volume (space inside, in m³). Melting keeps Volume equal, so cancel π first.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: '11-Divisibility Check & Ratio Scaling',
      coreTrick:
        'When π = 22/7 appears and r doesn’t cancel the 11 inside 22, scan the options for divisibility by 11 BEFORE multiplying! When comparing two similar shapes, scale area by (ratio)² and volume by (ratio)³ — skip writing πr²h twice.',
      whenToUse:
        'Circle/cylinder/cone/sphere MCQs, melting recasts, and scaling percentage-change geometry.',
      quickSteps: [
        'Halve diameter immediately (r = d ÷ 2) and match all units (cm vs m).',
        'Melting / recasting → V_big = N × V_small (cancel π and 1/3 before plugging numbers).',
        'If 22/7 stays uncancelled in an integer MCQ → test options for ÷11 (|odd-pos sum − even-pos sum| = 0 or a multiple of 11, e.g. 11, 22).',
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
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Set volumes equal: Sphere = N × Cone → (4/3)πR³ = N × (1/3)πr²h.',
        'Cancel matching pieces first: Drop π and 1/3 from both sides → 4 × R³ = N × r² × h.',
        'Plug in the numbers (keep 6³ expanded!): 4 × 6 × 6 × 6 = N × (3 × 3) × 4.',
        'Cancel cleanly: Drop 4 from both sides, and divide (6 × 6 = 36) by (3 × 3 = 9) = 4 → N = 4 × 6 = 24 cones!',
      ],
      answer: '24 cones',
      whyFaster:
        'Cancelling π, 1/3, and common factors before multiplying turns ugly decimal division into 4 × 6.',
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
      'Learn common right-triangle triplets (3-4-5, 5-12-13, 8-15-17) so you skip Pythagoras squaring. In sequences, AP adds the same gap each step while GP multiplies by the same number each step — both use (n − 1) jumps for the nth term.',
    companionMethod: {
      badge: 'Kaushik Mohanty Style',
      methodName: 'Prime Cancellation & Triplet Snap',
      coreTrick:
        'In GP sums and terms (like 4 × 3⁶ ÷ 6), never multiply 3⁶ = 729 out first — split 6 = 2 × 3 and slice primes away cleanly. In Trigonometry / Heights & Distances, memorize tan 30° = 1/√3, tan 45° = 1 (height = shadow!), tan 60° = √3 as simple triangle side ratios.',
      whenToUse:
        'AP/GP terms & sums, heights & distances, and SSC/Mains triangle/circle angle hunts.',
      quickSteps: [
        'Check Pythagoras triplets first (3-4-5, 5-12-13, 7-24-25, 8-15-17, 9-40-41).',
        'AP/GP nth term ALWAYS uses (n − 1) jumps from the 1st term, not n.',
        'For heights & distances, draw the triangle and mark side ratios (30° → 1 : √3, 45° → 1 : 1, 60° → √3 : 1).',
      ],
    },
    comparison: {
      samplePrompt: 'A tower casts a 15 m shadow when sun elevation is 45°. What shadow if elevation becomes 60°?',
      normalSec: '~45s',
      normalWay: [
        'Writes tan 45° = h/15 → h = 15 m.',
        'Writes tan 60° = 15/x → √3 = 15/x → x = 15/√3.',
        'Rationalizes 15√3 ÷ 3 = 5√3 m.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Find tower height using 45°: A 45° triangle has Height : Shadow = 1 : 1 (equal sides!), so tower height h = 15 m.',
        'Switch to 60° ratio: Because tan 60° = √3, a 60° triangle has Height : Shadow = √3 : 1 (steeper sun = shorter shadow).',
        'Divide height by √3: Shadow = 15 ÷ √3. Rewrite 15 as (5 × 3) = (5 × √3 × √3) so one √3 cancels → 5√3 m!',
      ],
      answer: 'h = 15 m, shadow at 60° = 5√3 m',
      whyFaster:
        'Ratio templates (1 : 1 and √3 : 1) turn trigonometry into quick picture reading — and splitting 15 = 5 × √3 × √3 cancels the root cleanly!',
    },
    mentalBlueprint: [
      { label: 'Spot Triplets', hint: '3-4-5 · 5-12-13 · 7-24-25 · 8-15-17' },
      { label: 'Use (n − 1) Steps', hint: 'AP: a+(n−1)d · GP: a·r^(n−1)' },
      { label: 'Special Trig Ratios', hint: '30°→1:√3 · 45°→1:1 · 60°→√3:1' },
      { label: 'Factor Before Power', hint: 'Cancel primes in GP fractions early' },
    ],
  },
};
