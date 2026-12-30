/**
 * Ashish Arora Sir (Studified) signature exam tips, speed tricks, and checklist
 * habits tailored specifically to each of the 36 Quant & Reasoning chapters.
 * Clearly presented as practical study methods inspired by his checklist approach.
 */
export interface AshishAroraChapterTip {
  methodName: string;
  coreTrick: string;
  speedHabits: string[];
  dailyDrill: string;
}

export const ASHISH_ARORA_TIPS: Record<string, AshishAroraChapterTip> = {
  // ---- QUANT (24 chapters) ----
  'q-vbodmas-digitalsum': {
    methodName: 'No-Pen VBODMAS & Digital Sum',
    coreTrick:
      'Solve the easy inner additions and divisions in your head — write only ONE intermediate number per line. On exact MCQs, match LHS ≡ RHS using Digital Sum (throw away 9s as 0) instead of multiplying huge 3-digit numbers.',
    speedHabits: [
      'Always circle "of" first so it runs BEFORE "÷".',
      'Check Unit Digit first (1 second), then Digital Sum (2 seconds).',
      'Split fast multipliers mentally: ×11 (shift-add), ×25 (÷4×100), ×125 (÷8×1000), ×99 (×100 − n).',
      'NEVER touch Digital Sum on Approximation or when denominator simplifies to 3, 6, or 9.',
    ],
    dailyDrill: 'Checklist Step 1: solve 10 exact Simplification Qs daily targeting <15s each without rough-sheet clutter.',
  },
  'q-approximation': {
    methodName: 'Controlled Rounding Without Panic',
    coreTrick:
      'Glance at the 4 options BEFORE rounding a single number! Wide gaps let you round fast; close gaps ask you to balance rounding (multiply: one UP, one DOWN; divide: move BOTH the same way).',
    speedHabits: [
      'Snap ugly decimals straight to reciprocal fractions (12.48% = 1/8, 33.29% = 1/3).',
      'Keep squares 1²–50² and cubes 1³–30³ ready so √624.5 hits 25 instantly.',
      'Mark tiny ↑ / ↓ arrows mentally so three UP-roundings don’t push you onto a decoy option.',
    ],
    dailyDrill: 'Do 5 Approximation Qs every morning straight after opening your Quant Checklist.',
  },
  'q-pct-fractions': {
    methodName: 'Base Splitting & Fraction Families',
    coreTrick:
      'Never multiply percentages column-by-column! Split awkward % into friendly 50%, 25%, 10%, 5%, and 1% chunks (37% = 40% − 3%), and memorize the full 1/2 to 1/20 reciprocal table plus >100% splits (137.5% = 11/8).',
    speedHabits: [
      'Use Swap Trick whenever the right number is friendlier: 16% of 75 = 75% of 16 = 12.',
      'Spotting cyclic .29/.57/.86/.14/.43/.71 (or 14.28%-multiple .28/.56/.84/.85)? Think 1/7 family! Spotting .166/.167? Think 1/24!',
      'Read the word right after "than" or "of" — that ALWAYS sits in the denominator.',
    ],
    dailyDrill: 'Spend 3 minutes reciting 1/6 to 1/20 and sibling multiples (3/8, 5/8, 5/6, 2/7, 4/7) aloud daily.',
  },
  'q-squares-cubes-roots': {
    methodName: 'Speed Foundation (Tables 30, Squares 50, Cubes 30)',
    coreTrick:
      'Learn tables to 30, squares to 50, and cubes to 30 first. For Base-50 squares (26²–75²), find how far the number is from 50 (gap d): left part = 25 ± d, last 2 digits = d² (always 2 digits). For exact cube roots, swap only 2↔8 and 3↔7; keep 0, 1, 4, 5, 6, 9 the same.',
    speedHabits: [
      'Base-50 example: 47² is 3 below 50 → left = 25 − 3 = 22, right = 3² = 09 (write 0 to keep 2 digits) → 2,209. If d² is 100 or more, carry left: 62² → 25+12 = 37, 12² = 144 → 3,844.',
      'Spot 256, 512, 1024, 4096 immediately as powers of 2 (and 0.8⁴ = 0.4096!).',
      'Remember the exam favourite: x² = 16 gives ±4, while √16 gives +4 only.',
    ],
    dailyDrill: 'Drill Cards (Levels 1–3) until squares 10–50 and cubes 1–20 fire in under 2 seconds.',
  },
  'q-number-system': {
    methodName: 'Factor Pairs & Divisibility Elimination',
    coreTrick:
      'Don’t brute-force Mains number puzzles — list factor pairs FIRST (like C×R = 32 → only (4,8) works!) and check divisibility by 3, 7, 9, and 11 directly on the 4 options.',
    speedHabits: [
      'Lock definitions cold: 2 is the only even prime, 1 is neither prime nor composite, 91 = 7×13.',
      'To maximize one number in a fixed sum, squeeze every other variable to its strict minimum.',
      'Watch strict "<" vs "≤" — never let two distinct integers tie at 61 & 61!',
    ],
    dailyDrill: 'When reviewing any wrong Number System Q, write the missed definition in one line inside your Error Log.',
  },
  'q-hcf-lcm-primes': {
    methodName: 'Prime Table Reflex & Cancellation',
    coreTrick:
      'Knowing prime tables up to 47 (especially 13, 17, 19, 23, 29, 37) lets you slice ugly DI and P&L fractions in one look instead of doing long division on rough paper.',
    speedHabits: [
      'Remember 37 × 3 = 111: any 3-digit repeat number (222, 333, 666, 999) divides evenly by 37.',
      'Check ratio + HCF fast: LCM = HCF × a × b (never multiply by HCF twice!).',
      'For fraction HCF/LCM (after reducing fractions to lowest terms), keep the asked word (HCF or LCM) strictly in the numerator.',
    ],
    dailyDrill: 'Run 1 quick Cards sprint on Level 4 Prime Tables before starting DI sets.',
  },
  'q-number-series': {
    methodName: 'Slope First, Right-to-Left & 2-Link Rule',
    coreTrick:
      'In Wrong Number Series, read from the BIG end (right to left) — large gaps expose multiplication instantly! A wrong middle term breaks BOTH adjacent gaps (1 gap if first/last), so verify neighbors before clicking.',
    speedHabits: [
      'Step 2 drops to half? Test ×0.5, ×1, ×1.5, ×2, ×2.5 immediately!',
      'Slow climb? Take gap, then double gap; check n²+1, n³−n, n³+n², and primes (SKIP 9!).',
      'STRICT 30–40s skip cap! Never let one stubborn series eat 2 minutes of Prelims clock.',
    ],
    dailyDrill: 'Checklist Step 2: 5 Missing + 5 Wrong Series daily with a stopwatch — log every new gap pattern you miss.',
  },
  'q-quadratic': {
    methodName: 'Sign First & Cross-Multiply Leading Coeffs',
    coreTrick:
      'Read signs RIGHT-TO-LEFT first (standard form with a > 0)! If both constants c < 0, mark CND in 1 second. When leading coefficients a₁, a₂ > 0 differ, cross-multiply the raw split factors (a₂ × raw x vs a₁ × raw y, before dividing by a) to stay in clean integers with zero decimals!',
    speedHabits: [
      'Lock sign table cold (a > 0): (+,+→−,−), (−,+→+,+), (+,−→−big,+small), (−,−→+big,−small).',
      'Compare ALL 4 pairs (x₁ vs y₁, x₁ vs y₂, x₂ vs y₁, x₂ vs y₂) so a tied root turns > into ≥.',
      'On Mains quadratics, jump straight to Vieta: Sum = −b/a, Product = c/a.',
    ],
    dailyDrill: 'Checklist Step 3: solve 5 Quadratics in under 60–75 seconds total.',
  },
  'q-data-sufficiency': {
    methodName: 'Stop Early — Uniqueness Only',
    coreTrick:
      'Don’t finish solving ugly arithmetic in Data Sufficiency! Test Statement I alone, completely WIPE your memory, test II alone, and STOP the moment you confirm "1 equation, 1 valid positive unknown".',
    speedHabits: [
      'A ratio alone never locks rupees/area — pair it with 1 real-unit anchor.',
      'Reject ±x values (unless real-world length/age/CP rules out the negative).',
      'In 3-statement Mains DS, watch for redundant statements repeating info already given!',
    ],
    dailyDrill: 'Checklist Step 6: practice 5 DS questions daily and write ONLY "Yes / No / Combine" — zero extra multiplication!',
  },
  'q-quantity-compare': {
    methodName: 'Smart Boundary Plug-In',
    coreTrick:
      'Never stop after testing x = 2! Always run the 4-number stress test (−2, −0.5, +0.5, +2) whenever variables have no sign or integer restriction.',
    speedHabits: [
      'Watch proportional traps like x = 0.9a — negative a flips the comparison straight to CND!',
      'Even count of negative inputs multiplies to a HUGE positive (e.g. −10 × −10 × 35 = +3,500!).',
      'Compare pure numeric values cleanly unless units force conversion.',
    ],
    dailyDrill: 'Do 3 Q1/Q2 comparisons right after DS inside your daily Checklist.',
  },
  'q-ratio-crossmult': {
    methodName: 'Ratio Method & Cross-Multiplication (Skip x & y)',
    coreTrick:
      'Ditch simultaneous x & y equations! When two ratios shift by different rupee amounts (Income A:B → Exp C:D), use Cross-Multiplication: |AD − BC| units = |CS₂ − DS₁|. Plug 1 unit strictly into the TOP (initial) row!',
    speedHabits: [
      'Check if ratio parts already add directly to the given total before inventing a variable k.',
      'When both sides change by the exact same amount, equalize the ratio GAP instead.',
      'Same change signs → subtract cross-products; opposite signs → ADD them!',
    ],
    dailyDrill: 'Re-solve 2 textbook x/y word problems purely using Ratio or Cross-Multiplication today.',
  },
  'q-averages-deviation': {
    methodName: 'Deviation / Shifting Base Method',
    coreTrick:
      'Pick a clean round Assumed Base sitting right in the middle of the cluster and track ONLY tiny +/− gaps! Cancel matching pairs (+4 and −4 = 0) before dividing the tiny leftover by N.',
    speedHabits: [
      'For unequal groups (boys/girls, class A/B), switch to Junior Satisfaction (JSM) — zero negatives!',
      'New member joins → shift × (N + 1).  One replaces another → shift × N.',
      'Works brilliantly on long DI table average comparisons without summing 4-digit rows.',
    ],
    dailyDrill: 'Pick 5 numbers from any DI row today and find their average mentally using Shifting Base.',
  },
  'q-profit-loss': {
    methodName: 'Golden CP–MP Bridge & Multiplier Chains',
    coreTrick:
      'Never write "let CP = x"! Use CP/MP = (100 − D%) / (100 + P%) [or 100 − L% on loss] directly, and chain markups + discounts + faulty weights as ONE single fraction product (SP/CP)!',
    speedHabits: [
      'Same unit CP & SP across two shops? Multiply profit-per-unit directly without computing SP!',
      'Buy X Get Y Free: discount = Y free ÷ TOTAL (X + Y) items taken home. Faulty weight divides profit by ACTUAL grams given (your true cost!).',
      'Equal CP (±x%) = 0% (same ₹ base cancels!).  Equal SP (±x%) = ALWAYS (x²/100)% loss (because the losing item had the BIGGER CP!).',
    ],
    dailyDrill: 'Review all 3 base traps (Free Items, Faulty Weight, Profit on SP) weekly until automatic.',
  },
  'q-si-ci': {
    methodName: 'Effective % Conversion & n-Ratio Tree',
    coreTrick:
      'Stop expanding (1 + R/100)³! Convert SI into flat % (R × T) and CI into memorized effective 2Y % (10%→21%, 15%→32.25%, 20%→44%) or clean 1:n² / (3n+1):n³ fraction ratios.',
    speedHabits: [
      'SI "n-times" is linear on (n − 1). CI "k-times" is multiplicative powers (kᵐ).',
      'Divide (CI₂ − SI₂) by ONE year of SI (half of SI₂) to extract Rate % instantly.',
      'm-monthly compounding: k = 12/m → Rate ÷ k, Time × k.',
    ],
    dailyDrill: 'Drill SI/CI 2Y & 3Y fraction difference cards until 1/n ratios fire automatically.',
  },
  'q-ab-successive': {
    methodName: 'AB / Constant Product Rule',
    coreTrick:
      'Whenever A × B stays constant (Price×Qty, Speed×Time, L×B), flip the fraction in 1 second: up +x/y forces down −x/(y+x); down −x/y forces up +x/(y−x). Zero equations!',
    speedHabits: [
      'Keep the numerator frozen; ONLY add to bottom (rising) or subtract from bottom (falling).',
      'Use +x% then −x% = ALWAYS −(x²/100)%.',
      'For 3+ successive steps, chain fractions (11/10 × 6/5 × 3/4) instead of running a+b twice.',
    ],
    dailyDrill: 'Spot 3 real-life examples (petrol, length-breadth, speed-time) and flip their fractions mentally.',
  },
  'q-time-work-pipes': {
    methodName: 'LCM Total Work Bricks',
    coreTrick:
      'Throw away 1/12 + 1/18 forever! Pick Total Work = LCM of all days so every worker gets a clean whole-number daily efficiency. Add work back when someone leaves X days BEFORE finish!',
    speedHabits: [
      'Leak/outlet pipe = negative daily efficiency.',
      'For "4M + 6W with 2M = 3W", turn the entire team into one unit (12W) immediately.',
      'Half-work : Full-work time = 1:4 ⇒ full-work time 1:2 → efficiency 2:1! (Both half-work in 1:4 would be 4:1.)',
    ],
    dailyDrill: 'Solve 5 Work & Pipes Qs in Checklist Step 5 purely via LCM units.',
  },
  'q-tsd-trains': {
    methodName: 'Ratio Flip & Speed-to-Minutes Anchors',
    coreTrick:
      'For fixed distance, flip speed ratio directly into time ratio (7:6 → 6:7) — half the time, the actual distance D isn’t even needed! Memorize 40 km/h = 1.5 min/km for multi-leg Mains clocks.',
    speedHabits: [
      'Smaller unit (m/s) gets smaller number (5/18) on top! Multiples of 18 convert in 1 glance.',
      'Train crossing platform/train ALWAYS adds BOTH lengths (L₁ + L₂).',
      'Opposite direction adds speeds; same direction subtracts speeds.',
    ],
    dailyDrill: 'Convert 36, 54, 72, 90, 108 km/h → m/s in your head once a day.',
  },
  'q-boats-streams': {
    methodName: '2B vs 2S + 1-Second d = ab Check',
    coreTrick:
      'Always check if round-trip time T equals (Down + Up)! Because d/15 + d/12 = d(12+15)/(15×12) = 27, canceling 27 gives d = 15 × 12 = 180 km!',
    speedHabits: [
      'Round-trip Total T → 2B underneath.  Time Gap ΔT → 2S underneath.',
      'Use U = D − 2S to jump between two rivers fast.',
      'Read 2-boat Mains questions backwards — the final clue often exposes stream S directly.',
    ],
    dailyDrill: 'Write D, U, B, S on a single tiny cross line before plugging numbers.',
  },
  'q-ages-partnership': {
    methodName: 'Frozen Gap & Zero-Cancel Partnership',
    coreTrick:
      'Equalize the age GAP (A − B) across both ratios first — time shifts both ages equally! In Partnership, slash common zeros from capitals AND divide months by 3 before multiplying.',
    speedHabits: [
      '"Joins after 3 months" in a 1-year deal = 9 active months (NOT 3!).',
      'For double-blank ages, lock one formula linking Blank 2 to Blank 1, then test all 4 pairs.',
      'Deduct active partner salary first before splitting remaining profit.',
    ],
    dailyDrill: 'Knock out 3 Partnership/Ages Qs cleanly at the start of Arithmetic practice.',
  },
  'q-mixtures-alligation': {
    methodName: 'Alligation Criss-Cross & Balance Equation',
    coreTrick:
      'Always subtract diagonally (High − Mean) : (Mean − Low) and verify Mean sits strictly between Low & High. In 3-mixture Mains problems, compute each mixture’s surplus/deficit against the target ratio and set sum = 0!',
    speedHabits: [
      'Alligation output ratio ALWAYS matches the denominator base (CP, Time, Principal, kg).',
      'Replacement "repeated 3 MORE times" = n = 4 cycles! Multiply (1 − x/V)⁴, never subtract!',
      'Take √, ∛, or 4th root immediately when remaining fraction is given.',
    ],
    dailyDrill: 'Spot whether each word problem in Checklist Step 5 fits Alligation before writing any equation.',
  },
  'q-pnc-probability': {
    methodName: 'Complement First & Option Plug-In',
    coreTrick:
      'The second you read "at least one", flip it to 1 − P(none)! And in algebraic ball-transfer questions where options are small integers (1, 2, 3, 4), plug the option straight in instead of solving a quadratic.',
    speedHabits: [
      'AND = ×, OR = +.  Without replacement lowers bottom by 1 on draw 2.',
      'Different-colour pair (x blue, y green) in sequential draws = 2 orders (BG + GB) → multiply by 2! (Not when using nCr, which already counts both orders.)',
      'Fixed-numerator jump: probability ×3/2 means total jar shrank to 2/3!',
    ],
    dailyDrill: 'Practice 3 short ball/card probability Qs twice a week so complements become reflex.',
  },
  'q-data-interpretation': {
    methodName: 'DI Header-First & Cancel-Base Rule',
    coreTrick:
      'Spend 15–20 calm seconds reading the title, units (lakhs vs thousands), and footnotes BEFORE touching a number! Whenever a single pie or total pool asks for a Ratio or "% more/less", CANCEL the giant ₹ total completely!',
    speedHabits: [
      'Sum percentage columns to 100% and degree pies to 360° first on variable Mains tables.',
      'Asked for Unsold/Failed? Multiply straight by (100% − Sold%).',
      'Sold − Unsold = 2 × Sold − Total.  GNPA ₹ = GNPA% × Advances (NOT Deposits!).',
    ],
    dailyDrill: 'Checklist Step 4: build one neat mini-table before solving any 5-Q DI or Caselet set.',
  },
  'q-mensuration': {
    methodName: 'Ratio Scaling & π Divisibility Check',
    coreTrick:
      'Cancel π whenever comparing two shapes or melting solids — Volume stays equal! When π = 22/7 gives integer answers, scan the 4 options for divisibility by 11 right away.',
    speedHabits: [
      'Cone = ⅓ Cylinder; Hemisphere TSA = 3πr² (never forget the flat circle base!).',
      '9 equal circles on square face = 3×3 grid (edge = 3d); 8 small cubes = 2×2×2 big cube.',
      'Max cylinder inside cube of side s: r = s/2, h = s.',
    ],
    dailyDrill: 'Write out all 6 core 3D volumes/TSAs once every Sunday in 2 minutes from memory.',
  },
  'q-geometry-trig-apgp': {
    methodName: 'Factor Cancel & Triplet Recognition',
    coreTrick:
      'In GP series fractions (like 4 × 3⁶ ÷ 6), cancel prime factors (6 = 2 × 3) BEFORE multiplying out giant powers! Memorize the 6 core Pythagoras triplets so Geometry, Trig, and Direction questions snap into integers.',
    speedHabits: [
      'AP and GP nth term ALWAYS use (n − 1), never n.',
      'tan 45° = 1 means Height = Horizontal Distance instantly.',
      'Convert roots into exponents (√T4 = 2³ → T4 = 2⁶) to read jumping gaps cleanly.',
    ],
    dailyDrill: 'Add 2 exponent/GP problems weekly if preparing for SBI PO Mains or SSC CGL.',
  },

  // ---- REASONING (12 chapters) ----
  'r-syllogism': {
    methodName: 'Two-Check Venn & Fast Reverse Elimination',
    coreTrick:
      'Translate "Only a few A are B" into BOTH arrows (Some A are B + dot of A banned from B) on sight! In Reverse Syllogisms, delete every option missing a negative wall (when conclusion says "cannot be") in 1 second.',
    speedHabits: [
      'Underline reversed coding direction (P@Q = "Q ... P") before decoding a single line.',
      'Remember "All + No" is NEVER an Either–Or pair.',
      'Possibility only needs ONE legal diagram; Definite needs ALL diagrams.',
    ],
    dailyDrill: 'Always clear Syllogisms in Round 1 (target 15–20s per Prelims Q, 100% accuracy).',
  },
  'r-inequality': {
    methodName: 'Zero-Rewrite Gate Scan',
    coreTrick:
      'Scan endpoints directly with your eyes along open gates — > beats ≥ beats =. On Mains coded sets, write the 5 tiny symbol pairs ONCE in the corner and jump straight to semicolon ";" shortcut bridges!',
    speedHabits: [
      'Check Either–Or immediately whenever matching endpoints fail alone.',
      'In Banking exams, proven strict V < T makes inclusive V ≤ T FALSE.',
      'Opposite gate anywhere along the path = broken road (no relation).',
    ],
    dailyDrill: 'Hit 5 Inequalities in under 55 seconds with zero careless flips.',
  },
  'r-blood-relations': {
    methodName: 'Gender Filter Before Drawing',
    coreTrick:
      'In "which option means X is grandmother/son-in-law of Y?", filter by target gender (+/−) and generation level (+2/−2) FIRST — deletes 3 wrong options in 2 seconds without drawing a single family tree!',
    speedHabits: [
      'Mark hidden spouse gender immediately when two parents share one child.',
      'Never assume gender from a name or trailing uncoded letter.',
      'Double-check who the question asks about ("A related to B" = what B calls A).',
    ],
    dailyDrill: 'Use consistent notation (+ male, − female, ══ couple, ── sibling) on every practice Q.',
  },
  'r-direction-sense': {
    methodName: 'Coordinate Graph (Zero Crooked Sketches)',
    coreTrick:
      'Drop crooked hand lines forever! Anchor start at (0, 0) and track (East +x / West −x, North +y / South −y). Decode coded distance offsets (−10m / +3m) FIRST, and check 1-step inverse pairs before drawing the full chain.',
    speedHabits: [
      'Facing South flips Left ↔ Right (Left = EAST!).',
      'Always stand AT the point after "with respect to".',
      'Spotting (6, 8) or (5, 12)? Write 10 or 13 instantly — zero squaring needed!',
    ],
    dailyDrill: 'Solve 3 coded Mains direction chains purely with (x, y) coordinates.',
  },
  'r-coding-alphabet': {
    methodName: 'Instant Number Mapping (EJOTY + 27)',
    coreTrick:
      'Convert letters straight into 1–26 numbers the second you read a shift or letter-pair puzzle ("TRANSMISSION")! Opposite letters ALWAYS sum to 27 (L=12 ↔ O=15).',
    speedHabits: [
      'Count letter pairs BOTH forward and backward unless restricted.',
      'In Chinese coding, intersect sentences sharing exactly ONE word.',
      'Read conditional rules (vowel start + odd digit end) right before choosing your final answer!',
    ],
    dailyDrill: 'Drill Level 5 A–Z Cards daily for 2 minutes until forward + reverse ranks are instant.',
  },
  'r-words-ranking': {
    methodName: 'Extreme-End Anchor & X/Y Check',
    coreTrick:
      'Check "WITHOUT jumbling" first — saves huge time! In 9-letter Mains word puzzles, anchor the extreme end (slot 9) before testing movable pairs, and ALWAYS pause 3 seconds to check if a second anagram triggers option Y.',
    speedHabits: [
      'Number every letter of the source word on paper (1=P, 2=R, 3=I, 4=O…) — zero index swaps!',
      'Ranking: Total = L + R − 1; Overlap gap = (L + R) − Total − 2.',
      'Keep a small list of tricky 4-letter anagram twins (RATE/TEAR/TARE, PALE/LEAP/PEAL).',
    ],
    dailyDrill: 'Practice 2 Word Formation Qs per week with zero guessing on rare vocabulary.',
  },
  'r-seating-puzzles': {
    methodName: 'Two-Case Parallel & Round-1 Triage',
    coreTrick:
      'NEVER erase a puzzle mid-way — draw Case 1 & Case 2 side by side the moment a clue branches! On Mains papers, protect your clock ruthlessly: skip giant 6-variable puzzles until every standalone question is banked.',
    speedHabits: [
      'Facing Center: Left = CW, Right = ACW. Facing Outward: flip both!',
      '"Who / which" = nearest noun; "and / but / while" = first noun.',
      'Hard cap: 2.5 minutes per Prelims 5-Q puzzle; park stuck puzzles immediately.',
    ],
    dailyDrill: 'Time every single puzzle with a stopwatch and log whether you picked the right Round-1 order.',
  },
  'r-input-output-ds': {
    methodName: 'Final Step First & 1-Letter Shorthand',
    coreTrick:
      'Jump straight to the FINAL step before reading Step I — destination reveals the machine rule immediately! Write only the FIRST letter of each word (a, c, d) so you trace 3× faster with zero clutter.',
    speedHabits: [
      'Watch free auto-placed elements (0 steps spent!).',
      'In Reasoning DS, erase Statement I completely before reading II.',
      'Two possible orderings = NOT sufficient — stop right there!',
    ],
    dailyDrill: 'Always inspect Final Step of Mains Input–Output for 30s before deciding attempt vs skip.',
  },
  'r-critical-reasoning': {
    methodName: 'Drop Extreme Words (High Mains Score)',
    coreTrick:
      'In Critical Reasoning, you can score fast marks (30–40s each) without heavy rough work. Rule out extreme words ("all", "only", "never", "solely", "completely") and test assumptions by flipping them to the opposite (Negation Test).',
    speedHabits: [
      'Check scope switches: "NEW vs EXISTING", "BUY vs EAT", "mixed response vs everyone".',
      'In Cause & Effect: the PROBLEM (5× fraud) is the Cause; committees/rules are Effects.',
      'Read "CANNOT be inferred" and "NOT true" TWICE before tapping!',
    ],
    dailyDrill: 'Solve 5 standalone CR questions every alternate day — calibrate your nose for balanced wording.',
  },
  'r-series-analogy-odd': {
    methodName: 'Opposite-Add / Same-Subtract Jump',
    coreTrick:
      'Never hop finger-by-finger twice on Alphanumeric Series! Opposite sides (L+R) ADD; same sides (L+L / R+R) SUBTRACT — then count straight from the LAST side named!',
    speedHabits: [
      'Write small visual brackets for filters: [Consonant] [Vowel] [Digit].',
      'Split repeated letter blanks cleanly by total length (12→3×4, 16→4×4, 20→4×5).',
      'In Odd One Out, confirm ONE strict rule unifying all 3 other choices.',
    ],
    dailyDrill: 'Clear 5 Alphanumeric Qs in under 60s at the start of Prelims Reasoning drills.',
  },
  'r-clocks-calendars': {
    methodName: '2-Formula Lock (|30H − 5.5M| & Mod 7)',
    coreTrick:
      'Treat 5.5M as "5M + half of M" so |30H − 5.5M| becomes instant mental math! Treat every calendar gap purely as remainder after dividing by 7 (odd days).',
    speedHabits: [
      'Mirror time: subtract from 11:60 (or 23:60 for 12 o’clock).',
      'Always check if century year divides by 400 (1900 is NOT leap; 2000 IS leap!).',
      'Double-check whether Feb 29 actually sits inside the start-to-end date range.',
    ],
    dailyDrill: 'Compute angle for 3 random clock times today in your head in <10 seconds each.',
  },
  'r-nonverbal-cubes-venn': {
    methodName: 'Mechanical Rules (Zero Guessing)',
    coreTrick:
      'Spin common dice faces clockwise to pair opposites, and memorize the 4 painted-cube cut formulas (always verify they sum to n³!). Cuts = 3 × (n − 1).',
    speedHabits: [
      'Vertical Mirror flips LEFT↔RIGHT; horizontal Water flips TOP↔BOTTOM.',
      'Square n×n grid counts 1² + 2² + … + n² (3×3 grid = 14 squares, NOT 9!).',
      'Check "ONLY A" vs "A and B" carefully inside Venn wordings.',
    ],
    dailyDrill: 'Check your 4 painted-cube numbers on n=3, 4, 5 once weekly — takes 60 seconds.',
  },
};
