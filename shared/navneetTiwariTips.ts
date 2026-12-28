/**
 * Navneet Tiwari Sir (Adda247 "Viral Maths" & personal "Viral Maths" YouTube channel)
 * signature shortcut tricks, named mental-math approaches, and exam drills for all
 * 24 Quant chapters. Verified for mathematical accuracy and formatted for fast revision.
 */
export interface NavneetTiwariChapterTip {
  methodName: string;
  sourceChannel: 'Adda247 · Viral Maths' | 'Viral Maths Personal' | 'Both Channels';
  coreTrick: string;
  speedHabits: string[];
  dailyDrill: string;
}

export const NAVNEET_TIWARI_TIPS: Record<string, NavneetTiwariChapterTip> = {
  'q-vbodmas-digitalsum': {
    methodName: 'One-Line Mental Calc & Multiplication Hacks',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Replace column arithmetic with pattern hacks taught daily in the 6 AM Viral Maths show: Split-and-Merge left-to-right addition, Base Method (including one-above/one-below), Just-Double (n × 2n = 2n²), and ×5/15/25/75/125/625 fraction conversions.',
    speedHabits: [
      'Just-Double product: n × 2n = 2n² → 14 × 28 = 2 × 196 = 392; 32 × 64 = 2 × 1,024 = 2,048.',
      'Fraction multipliers: ×5 = ÷2×10 | ×15 = (n + n/2)×10 (works for any n: 24×15 = 360, 25×15 = 375) | ×25 = ÷4×100 | ×75 = ×300÷4 | ×125 = ÷8×1000 | ×625 = ÷16×10000.',
      'Decimal combo: 32 × 5.75 = (32 × 5) + (32 × 3/4) = 160 + 24 = 184.',
      'Multiply by 99 / 999 (only when digits(n) ≤ count of 9s): write (n − 1), then 9’s complement of each digit → 564 × 999 = 563,436 (pad leading zeros if shorter; if n has more digits, use n × 1,000 − n).',
      'Multiply by 11 or 111: slide and add digits → 12 × 11 = 1 | (1+2) | 2 = 132; same tens & units sum 10: 32 × 38 = (3×4)|(2×8) = 1,216.',
      'Base Method (mixed signs): 212 × 198 (Base 200: +12, −2) → 210 × 200 = 42,000; subtract 12 × 2 = 24 → 41,976.',
      'Repeated 9s subtraction & one-line addition: round 999 up to 1,000, subtract, then add 1 back.',
    ],
    dailyDrill: 'Viral Maths 6 AM warm-up: solve 20 mixed mental calc drills (×15, ×25, ×99, n×2n, Base Method) with zero pen.',
  },
  'q-approximation': {
    methodName: 'Recurring-Bar Snap & Partition Rounding',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Partition expressions into clean chunks (wholes vs decimals) and snap ugly decimals immediately to known fraction families or division powers (÷2, ÷4, ÷8) before multiplying.',
    speedHabits: [
      'Recurring decimals to exact fractions: 0.444… = 4/9; mixed bar 0.35̅2̅ (0.3525252…, bar on both 5 & 2) = (352 − 3)/990 = 349/990.',
      'Partition big divisions: 1,459 ÷ 12 = (1,200 + 240 + 12 + 7) ÷ 12 = 121 + 7/12 ≈ 121.58.',
      'General ÷19 & ÷29 prime-denominator chains: 19 = 20 − 1 (repeatedly ÷2, pass (r × 10 + q) as next dividend); 29 = 30 − 1 (repeatedly ÷3, pass (r × 10 + q)).',
      'Check option gap first so balanced rounding (↑×↓ or ↑÷↑) never drifts into a neighbor option.',
    ],
    dailyDrill: 'Convert 10 tricky decimal sums and 5 recurring-bar decimals mentally in under 60 seconds.',
  },
  'q-pct-fractions': {
    methodName: 'Dal Badlu, Complementary %, Zoom & Branch Method',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Combine four signature Viral Maths marathon tools: "Dal Badlu" (symbol shift a% of b = b% of a), Complementary % Hack (when two % weights sum to 100%), Zoom Approach (jump straight to the fraction multiplier), and the Branch Method for remaining-balance salary/savings.',
    speedHabits: [
      'Complementary % Hack (a% + (100−a)% = 100%): 25% of 73 + 75% of 85 = 73 + 75% of (85 − 73) = 73 + 9 = 82 (use the % attached to the BIGGER number!).',
      'Zoom Approach (% change → direct fraction): −20% = −1/5 → multiply straight by 4/5 (360 × 4/5 = 288); +16.66% = +1/6 → ×7/6.',
      '"Dal Badlu" (Symbol Shifting): 24% of 25 = 25% of 24 = 6 (1/4 of 24) — shift the % sign onto whichever side is friendlier.',
      'Branch Method (salary/savings): split income into Spend vs Remaining branches step by step so "x% of remaining" never hits the original total.',
      'Perimeter Pitfall: successive % applies to 2D area, NOT 1D perimeter! +10% on both sides ⇒ +10% perimeter, +21% area.',
      'Remember "numerator brings the change": if 16.66% (= 1/6) is added and gives 490, 7 units = 490 → original 6 units = 420.',
    ],
    dailyDrill: 'Practice 5 complementary % pairs (e.g., 37% of 40 + 63% of 60), 3 Dal Badlu swaps, and 10 Zoom multipliers daily.',
  },
  'q-squares-cubes-roots': {
    methodName: 'Cube Ratio Row & Non-Perfect √ Trick',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Build 2-digit cubes (especially 11³–19³) in one horizontal 4-slot ratio row, estimate non-perfect square roots in 5 seconds, and lock 1–1,000 square patterns via Base 50/100 and Partitioning.',
    speedHabits: [
      'Cube of 18 (ratio 1:8:64:512): write [1 | 8 | 64 | 512], double middle pair [16 | 128], add right→left with carry → 5,832.',
      'Non-perfect √x ≈ √n + (x − n) ÷ (2√n), using nearest square n: √52 ≈ 7 + 3/14 ≈ 7.21.',
      'Ignore decimals while taking roots, then halve decimal places for √ (or divide by 3 for ∛): √0.4096 → √4096 = 64 → 0.64.',
      'Ends-in-5 squares: 95² → (9 × 10) | 25 = 9,025 (partition 90 = 9 × 10 works backwards for √9,025 too!).',
    ],
    dailyDrill: 'Recite cubes 11³–20³ once and estimate 5 non-perfect roots (√29, √41, √68, √87, √130) mentally.',
  },
  'q-number-system': {
    methodName: 'Origin-of-Numbers & Consecutive-Sum Hacks',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Combine Gauss’s 1-second consecutive sum formula with instant base/place-value checks and repeated-factor elimination — zero brute force on Bank/SSC Mains number puzzles.',
    speedHabits: [
      'Sum 1 to n in 1 second: n(n+1)/2 → 1 to 100 = 100 × 101 ÷ 2 = 5,050.',
      'Divide by 5/25/125 mentally: ÷5 = ×2 (1 decimal), ÷25 = ×4 (2 decimals), ÷125 = ×8 (3 decimals).',
      'Example: 1,257 ÷ 125 = (1,257 × 8) ÷ 1,000 = 10,056 ÷ 1,000 = 10.056.',
      'Check composite divisors via co-prime splits (36 = 4 × 9; 72 = 8 × 9; 88 = 8 × 11).',
    ],
    dailyDrill: 'Test divisibility by 8, 9, 11, and 37 on 5 random 4-digit numbers every morning.',
  },
  'q-hcf-lcm-primes': {
    methodName: 'Magic Number 37 & 1–100 Table Partition',
    sourceChannel: 'Both Channels',
    coreTrick:
      '37 is a favorite Viral Maths speed anchor because 37 × 3 = 111 turns every 3-digit repdigit into instant division. Pair it with left-to-right digit partitioning to recite any multiplication table from 1 to 100 in 5 seconds.',
    speedHabits: [
      'Magic Number 37 trick: kkk ÷ 37 = 3k = (k + k + k) → 666 ÷ 37 = 18; 222 ÷ 37 = 6; 999 ÷ 37 = 27 (3-digit repdigits only!).',
      'Any 37 × 3k product snaps back instantly: 37 × 12 = 37 × 3 × 4 = 444; 37 × 36 = 1,332.',
      'Mental table (1–100) by Partitioning: 96 × 2 = (90×2) + (6×2) = 180 + 12 = 192; 67 × 4 = 240 + 28 = 268.',
      'Spotting ratio fractions first (52/130 → both in 13’s table → 4/10 = 40%) makes ugly DI divisions effortless.',
    ],
    dailyDrill: 'Have someone call out 10 random 2-digit × 1-digit products (e.g. 87×6, 68×4, 94×7) and answer left-to-right.',
  },
  'q-number-series': {
    methodName: 'Pattern-Jump & Dual-Check Series Scan',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Read large leaps immediately as multiplication/square chains rather than slow differences. On oscillating or decimal series, check step-by-step multipliers (×0.5, ×1, ×1.5) and verify the square-plus-one cascade.',
    speedHabits: [
      'Watch rapid self-squaring chains like 3, 10, 101, ? (3²+1=10, 10²+1=101, 101²+1=10,202).',
      'When numbers dip then jump sharply (e.g. 12, 6, 6, 9, 18), lock the ×0.5, ×1, ×1.5, ×2 ladder immediately.',
      'In Wrong Number Series, find ONE ironclad pair near the big end and walk backwards — the wrong term breaks both sides.',
      'Don’t over-stay: if no pattern fires within 35 seconds, flag and move on.',
    ],
    dailyDrill: 'Drill 5 Missing + 5 Wrong Number Series in Viral Maths rapid-fire rounds (3 min total).',
  },
  'q-quadratic': {
    methodName: 'Newton’s Experiment, 4-Step Shortcut & Sign Rules',
    sourceChannel: 'Viral Maths Personal',
    coreTrick:
      'From Navneet Sir’s Quadratic marathon: lock Newton’s Experiment (x² = 49 gives ±7, while √49 = +7 only!), move all terms left, apply the 4-Step Shortcut & Sign Rules, balance leading coefficients with integer cross-scaling, and verify with α & β (sum = −b/a, product = c/a).',
    speedHabits: [
      'Newton’s Experiment: x² = 49 → x = +7, −7 (2 roots); √49 = +7 only (principal positive root).',
      'Sign-flip shortcut: (+,+) → (−,−) | (−,+) → (+,+) | (+,−) → (−big, +small) | (−,−) → (+big, −small).',
      'Large coeffs (4-Step Cross-Scale, zero decimals): 2x² + 6x + 4 = 0 vs y² + 6y + 8 = 0 → raw x (−4,−2), raw y (−4,−2); cross-scale x×1 = (−4,−2), y×2 = (−8,−4) → x ≥ y.',
      'CND in 1 second: if both equations have a > 0 and negative constant (−|c|), mark CND immediately.',
      'α & β quick check: sum of roots α + β = −b/a, product αβ = c/a. Bonus special case (general identity): if a + b + c = 0, roots are 1 and c/a.',
    ],
    dailyDrill: 'Solve 5 quadratic comparisons mentally in under 60 seconds using sign-first + cross-scaling.',
  },
  'q-data-sufficiency': {
    methodName: 'Stop-at-Uniqueness DS Strategy',
    sourceChannel: 'Adda247 · Viral Maths',
    coreTrick:
      'Scan Question + Statements strictly to check if unknowns match independent equations ("1 equation, 2 unknowns" cannot solve uniquely). Stop the moment uniqueness is guaranteed — never grind out full decimal answers.',
    speedHabits: [
      'Separate Statement I and Statement II mentally — reset completely before testing II.',
      'Check hidden constraints (ages > 0, people = integers, CP > 0) before accepting ±x as two answers.',
      'Watch ratios without a real rupee/unit anchor — they give only direction, never absolute value.',
      'Skip redundant calculations the moment 1 variable maps to 1 unique positive value.',
    ],
    dailyDrill: 'Classify 5 DS prompts purely as "I / II / Either / Both / Neither" without computing final numbers.',
  },
  'q-quantity-compare': {
    methodName: 'Sign-Extreme & Ratio-Cancel Comparison',
    sourceChannel: 'Adda247 · Viral Maths',
    coreTrick:
      'You never need exact values in Q1 vs Q2 when canceling shared factors/constants exposes the bigger side instantly — and always test negative/fractional boundaries whenever signs aren’t locked.',
    speedHabits: [
      'Drop identical additive or positive-multiplicative terms from both Q1 and Q2 first.',
      'Test (−2, −0.5, +0.5, +2) whenever variables lack "positive integer" wording.',
      'Even powers kill negative signs: if x² = 25, x can be +5 OR −5 — compare BOTH against Q2.',
      'Convert fractions to % (or cross-multiply diagonally) to compare ratios in 2 seconds.',
    ],
    dailyDrill: 'Compare 4 tricky fraction/algebra pairs daily by cross-multiplying instead of dividing.',
  },
  'q-ratio-crossmult': {
    methodName: 'Behrupiya, Ulta N, Luka-Chhupi, Zameen Kabza & Mahabharat',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Navneet Sir’s iconic 5-weapon Ratio suite replaces slow equations: Behrupiya (match common term’s face), Ulta N (3-term combine), Luka-Chhupi (hide-and-multiply), Zameen Kabza (4-term neighbor grid), and Mahabharat (first-vs-last column product) — always obeying the Same Unit Rule.',
    speedHabits: [
      'Behrupiya (Imposter): A:B = 2:3, B:C = 6:7 → B wears 2 faces (3 & 6); scale A:B ×2 ("Karan Arjun" — scale BOTH sides together!) → 4:6:7.',
      'Ulta N (Inverted N): A:B = 5:14, B:C = 7:9 → (5×7) : (14×7) : (14×9) = 35:98:126 → 5:14:18.',
      'Luka-Chhupi (Hide & Seek): 2A = 3B = 4C → hide each coeff, multiply rest → 12:8:6 → 6:4:3.',
      'Zameen Kabza (Grid Fill) for A:B:C:D: fill empty cells with nearest neighbor and multiply columns.',
      'Mahabharat (A:D only): multiply all left terms vs all right terms → A:D directly in 1 step.',
      'Panda Approach (unequal savings): cross-multiply Income vs Expense ratios and equate to cross-multiplied Expense vs Savings gap.',
      'Same Unit Rule & Coins: match units first (₹ vs paise, kg vs g); total ₹ given → use ₹ value ratio, total Coins given → use coin-count ratio.',
      'Latkan (chained ratios) & Unitary scaling: New value = Old × (Target ratio ÷ Given ratio) → raise 40 in 2:3 → 40 × 3/2 = 60.',
    ],
    dailyDrill: 'Drill 1 prompt each using Behrupiya, Luka-Chhupi, Zameen Kabza, and Panda Approach in 3 minutes.',
  },
  'q-averages-deviation': {
    methodName: 'Highway Method, Leader of a Group & Third Eye',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Use the Highway Method (visual number-line balance) and "Leader of a Group" (entry/exit & cricket/bowling shifts) from his Average marathon, uniform-shift rules, and the Adda247 "Third Eye" balance-point scan to kill bad options before calculating.',
    speedHabits: [
      'Third Eye (Balance-Point Option Elimination): weighted average always pulls toward the heavier weight — drop options sitting closer to the lighter side instantly!',
      'Highway Method & Leader of a Group: track how each newcomer/exit pushes the group line up or down by (gap ÷ new headcount) instead of multiplying huge totals.',
      'Uniform shift: add 5 to every number in a dataset → new average instantly rises by +5 (same for −k, ×k, ÷k!).',
      'Consecutive / odd / even series: Avg = (First + Last) ÷ 2; first 125 natural nos → 63; first 14 whole nos (0..13) → (0+13)/2 = 6.5.',
      'Cricket / bowling averages: adjust numerator (runs) & denominator (wickets/innings) cleanly around the group average.',
    ],
    dailyDrill: 'Eliminate 2 options via Third Eye balance-point and solve 3 consecutive/entry-exit averages mentally.',
  },
  'q-profit-loss': {
    methodName: 'Gap Method, Article-Swap Flip & Direct CP:MP',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Solve Profit & Loss without "let CP = x": use Gap Method for shifting profit/loss %, Article-Swap Flip for x·CP = y·SP, Quantity-Price cross multiply, and direct CP:MP = (100 − D%) : (100 + P%) for whole-number percentages.',
    speedHabits: [
      'Gap Method: −15% loss to +17% gain = 32% gap = ₹64 jump → 1% = ₹2 → CP (100%) = ₹200 (zero x equation!).',
      'Article-Swap Flip (x·CP = y·SP): flip straight into CP : SP = y : x → 20 CP = 18 SP ⇒ CP:SP = 9:10 (+11.11%).',
      'Quantity-Price Cross Multiply: buy 6 for ₹5, sell 5 for ₹6 → CP = 5×5 = 25, SP = 6×6 = 36 (+44%).',
      'Price-Drop Extra-Qty trick: 30% drop buys 3 kg more for ₹40 → Reduced price/kg = (30% of 40) ÷ 3 = ₹4/kg.',
      'CP : MP direct ratio (whole-number %): (100 − D%) : (100 + P%) [or 100 − L% on loss].',
      'Dishonest weight: single cheat = Error ÷ (True − Error) × 100; double cheat (buy 1,200g & sell 800g as 1 kg) → multiply ratios (1200/1000) × (1000/800) = 1.5 → +50% (NOT a+b+ab/100!).',
    ],
    dailyDrill: 'Solve 5 P&L word problems purely via Gap Method, Article-Swap Flip, and CP:MP — zero "let CP = x".',
  },
  'q-si-ci': {
    methodName: 'Slab Approach (2Y/3Y), Fraction Ratio & Effective Rate',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Pick whichever of Navneet Sir’s four SI/CI tools cancels cleanest: Slab Approach (2Y/3Y interest slabs), Fraction/Ratio Power (P→A), Effective Rate of Interest (2-step merge), and the 1-Year SI Rate Lock.',
    speedHabits: [
      'Slab Approach (2Y/3Y): list Year-1 simple interest on every slab row, then add interest-on-interest below to read CI, SI, and CI−SI simultaneously!',
      '1-Year SI Rate Lock: Rate % = (1-Year SI ÷ Principal) × 100; subtract SI from Amount ONLY at matching years.',
      'Effective Rate (2-step merge): 10% + 10% = 21%, then merge 21% + 10% = 31 + 2.1 = 33.1% for 3-year CI.',
      'Fraction / Ratio Power: R = 1/7 means ₹7 becomes ₹8 each year → over 3 years, P:A = 7³:8³ = 343:512.',
    ],
    dailyDrill: 'Compute 10%, 12%, 15%, and 20% effective 2Y & 3Y CI percentages using the 2-step merge and 2Y/3Y slab.',
  },
  'q-ab-successive': {
    methodName: 'AB Successive Merge & Fraction-Chain Flip',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Chain two-step successive changes with a + b + ab/100 (or negative sign for discounts), and switch immediately to fraction multipliers whenever a % is fractional (16.66%, 14.28%, 12.5%).',
    speedHabits: [
      'Two discounts: D_eq = A + B − (A×B)/100 (20% & 10% → 30 − 2 = 28% single discount).',
      '3+ discounts? Multiply surviving fractions: 30%, 15%, 10% → 100 × 0.70 × 0.85 × 0.90 = 53.55 → 46.45% off.',
      'Constant spend/area/distance: +a/b up demands −a/(b+a) down to stay flat (Perimeter Pitfall: +10% on sides = +10% perimeter, NOT +21%!).',
      'Check if successive % is faster via Zoom ratio (e.g. +16.66% then −14.28% = 7/6 × 6/7 = 1 → 0% net change!).',
    ],
    dailyDrill: 'Chain 3 fraction-based successive changes daily without converting to decimals.',
  },
  'q-time-work-pipes': {
    methodName: 'Toy-Work Visualization & Pair-Breakup Trick',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Turn abstract "work" into concrete toys/units using LCM — and when a Mains question gives only paired days (A+B and B+C worked separately), regroup their days into combined blocks like 4(A+B) + 12(B+C)!',
    speedHabits: [
      'Group-pair breakup: "A works 4d, B works 16d, C works 12d" = 4(A+B) + 12(B+C) — zero individual rates needed!',
      'Contractor "toys" check: 200 men × 30 days = 6,000 toys = 3/5 of work → remaining 2/5 = 4,000 toys directly.',
      'Same work finished by 2 groups? Equate Men₁ × Days₁ × Eff₁ ÷ Work₁ = Men₂ × Days₂ × Eff₂ ÷ Work₂.',
      'Outlet pipe/leak carries a minus sign straight inside the LCM efficiency table.',
    ],
    dailyDrill: 'Rewrite 2 "A left early / paired work" prompts using block grouping instead of simultaneous equations.',
  },
  'q-tsd-trains': {
    methodName: 'Cancel-Train-Length & Direct Ratio Split',
    sourceChannel: 'Both Channels',
    coreTrick:
      'For two platform/bridge crossings by the same train, subtract times and lengths directly — the train’s own length cancels out in one line! Keep distance proportional to speed when times match.',
    speedHabits: [
      'Same train crosses pole (t₁) & bridge L (t₂): Speed = L ÷ (t₂ − t₁) directly (train length cancels!).',
      'Equal-time legs split distance strictly in speed ratio; equal-distance legs flip speed ratio into time ratio.',
      'Unit flip: km/h → m/s multiply by 5/18 (small top); m/s → km/h multiply by 18/5 (big top).',
      'Opposite-direction trains approaching: ADD speeds and ADD both lengths.',
    ],
    dailyDrill: 'Solve 3 train-bridge crossing problems mentally in under 15s each using L ÷ Δt.',
  },
  'q-boats-streams': {
    methodName: 'D-U-B-S Cross & Standard Speed-Ratio Shortcut',
    sourceChannel: 'Viral Maths Personal',
    coreTrick:
      'Lock the 4-variable river cross (D, U, B, S) from his Boat & Stream marathon — and pair it with the standard speed-ratio shortcut B/S = (n + 1)/(n − 1) whenever downstream takes 1/n the time of upstream.',
    speedHabits: [
      'Standard speed-ratio shortcut: if D = n × U (same distance, time 1:n), then Still Water (B) : Stream (S) = (n + 1) : (n − 1).',
      'Quick mental check: D = B + S, U = B − S ⇒ B = (D+U)/2, S = (D−U)/2, and D − U = 2S.',
      'Round-trip sum check: if d/D + d/U = D + U, then d = D × U instantly with zero LCM.',
      'Notice the constant gap: D − B = B − U = S — always evenly spaced like a 3-term AP.',
    ],
    dailyDrill: 'Given any 2 of (D, U, B, S), rattle off the other 2 in under 3 seconds.',
  },
  'q-ages-partnership': {
    methodName: 'Internal-Gap Equalizer & Active-Month Scaling',
    sourceChannel: 'Viral Maths Personal',
    coreTrick:
      'Remember Viral Maths Ratio Rule #4: you can NEVER subtract two ratios until their internal gap matches! Equalize the age gap first, and always scale partnership capitals by active remaining months.',
    speedHabits: [
      'Internal-Gap rule: Ratio 1 = 3:5 (gap 2), Ratio 2 = 7:11 (gap 4) → double Ratio 1 to 6:10 (gap 4); subtracting aligned parts (7−6) : (11−10) = 1 unit elapsed for both people!',
      'One real age anchor locks the whole timeline — move backward/forward after scaling 1 unit.',
      'In Partnership, cancel common zeros across all capitals and divide months by HCF (3 or 4) BEFORE multiplying.',
      '"Joins after m months" in a 12-month cycle = (12 − m) active months, NOT m.',
    ],
    dailyDrill: 'Equalize 3 pairs of mismatched age ratios mentally before reading the question numbers.',
  },
  'q-mixtures-alligation': {
    methodName: 'Final-Ratio Lock, Alligation & Third Eye Seesaw',
    sourceChannel: 'Both Channels',
    coreTrick:
      'In ratio-based mixture changes (pour water or milk), anchor straight to the final milk:water parts and equate the untouched component’s real liters — and use Third Eye (seesaw balance-point) to eliminate impossible options in seconds.',
    speedHabits: [
      'Final-ratio anchor: if water is poured and final M:W = 2:5, lock milk’s real liters straight to the 2 units.',
      'Two-item P&L / SI / class-avg mix → Alligation cross (High − Mean) : (Mean − Low) outputs base ratio (CP/Principal/Headcount).',
      'Third Eye seesaw check: the mean always sits closer to the heavier quantity — drop options pulled toward the lighter side without cross-multiplying!',
      'Equal-cost zero-net case ("no profit no loss"): Center = 0 → ratio of CPs flips straight from |−L%| : |+P%| = P : L!',
      'Repeated replacement: track surviving fraction (1 − x/V)ⁿ for n TOTAL cycles (read "more times" twice!).',
    ],
    dailyDrill: 'Solve 2 "water added" and 2 "alligation zero-net" problems in under 20s each.',
  },
  'q-pnc-probability': {
    methodName: 'Instant nCr Boundary Rules',
    sourceChannel: 'Adda247 · Viral Maths',
    coreTrick:
      'Fire the instant combination shortcuts taught in Viral Maths rapid-fire rounds (nC0 = 1, nC1 = n, nC(n−1) = n, symmetry nCr = nC(n−r)) so probability numerators and denominators cancel in seconds.',
    speedHabits: [
      'nC0 = 1 and nCn = 1 always (even for 8000C0 = 1!).',
      'nC1 = n and nC(n−1) = n (so 5C4 = 5C1 = 5 immediately).',
      'Symmetry slash: always swap big r for (n − r) (e.g. 12C10 = 12C2 = 12×11/2 = 66).',
      '"At least one" → flip to 1 − P(none) before writing a single case.',
    ],
    dailyDrill: 'Evaluate 10 random nCr pairs (like 9C7, 10C2, 7C6, 15C0) mentally in under 30 seconds.',
  },
  'q-data-interpretation': {
    methodName: 'Sabka Maalik Ek, Ratio-First % & Pie 5/18',
    sourceChannel: 'Both Channels',
    coreTrick:
      'From Navneet Sir’s Viral Maths DI Notes: never compute huge ₹ totals when slices share one base ("Sabka Maalik Ek"), reduce values to ratios BEFORE taking %, and flip Pie ° ↔ % with 5/18 and 18/5.',
    speedHabits: [
      '"Sabka Maalik Ek" (Shared Total): B = 20%, D = 55% of 2,500 → ratio B:D = 20:55 = 4:11 directly (ignore 2,500!).',
      'Ratio-First % trick: "52 is what % of 130?" → divide by 13 → 4:10 → 40% in 1 second!',
      'Pie ° ↔ % conversion: % to ° (bigger number) = ×18/5 | ° to % (smaller number) = ×5/18 (126° × 5/18 = 35%).',
      'Venn DI caution: "Maths = 50" includes overlap; "Only Maths = 15" sits strictly outside overlap.',
      'Candle DI quick read: Green = bottom Open / top Close; Red = top Open / bottom Close; wicks = High/Low.',
    ],
    dailyDrill: 'Convert 5 pie angles (36°, 54°, 72°, 108°, 126°) to % and 3 ratios to % before opening a full DI set.',
  },
  'q-mensuration': {
    methodName: 'Rising-Water Displacement & Shape-Volume Cancel',
    sourceChannel: 'Viral Maths Personal',
    coreTrick:
      'Don’t calculate separate giant decimal volumes when dropping objects into a vessel or melting solids: equate Object Volume straight to the Rising-Liquid shape (e.g., submerged ball = rising cylinder) and cancel π immediately!',
    speedHabits: [
      'Submerged sphere(s) in cylinder: n × (4/3)πr³ = πR²Δh → cancel π immediately to solve height rise Δh.',
      'Liquid takes the vessel’s shape: water rising in a cuboidal tank = l × b × Δh; cylindrical jar = πR²Δh.',
      'Cancel π on every melt/recast/compare prompt; only plug 22/7 for final absolute area/volume (check ÷11 on options!).',
      'Brick/tile count: divide Big Volume by Small Volume in factored form — never multiply out first.',
    ],
    dailyDrill: 'Write 1 submerged-sphere and 1 recast-cone equation purely in symbols and cancel before plugging numbers.',
  },
  'q-geometry-trig-apgp': {
    methodName: 'Gauss Sum, Power-Compare & Pythagorean Triplets',
    sourceChannel: 'Both Channels',
    coreTrick:
      'Compare giant exponents like 2⁷² vs 5³⁶ by taking the HCF of the powers (shrink straight to 2² vs 5¹!), use Gauss n(n+1)/2 for AP sums, and keep Pythagorean triplets ready for instant right-triangle solutions.',
    speedHabits: [
      'Power-compare trick (Indices & Surds): HCF(72, 36) = 36 → compare (2²)³⁶ = 4³⁶ vs (5¹)³⁶ = 5³⁶ → 5³⁶ is bigger!',
      'Gauss series sum: 1 + 2 + … + n = n(n+1)/2; general AP sum = n × (First + Last) ÷ 2.',
      'Common Pythagorean triplets: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (20,21,29) + scaled multiples.',
      'For equations like 3^(x−1) = 3^(2x−5), lock same base first, then equate exponents cleanly.',
    ],
    dailyDrill: 'Compare 3 pairs of giant powers (e.g. 3⁴⁴ vs 2⁶⁶) mentally using HCF of exponents.',
  },
};
