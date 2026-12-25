import type { RuleQuickExample } from './ruleExamplesTypes';

/**
 * Rich, step-by-step worked examples for Reasoning Part 2
 * (Chapters 31–36: 6 chapters, 36 rules — keyed as `chapterId:ruleIndex`).
 */
export const REASONING_RULE_EXAMPLES_PART_2: Record<string, RuleQuickExample> = {
  // 31. r-seating-puzzles (6)
  'r-seating-puzzles:0': {
    title: 'Mixed Facing Arrow Flip',
    prompt: 'In an 8-seat circle, P sits at 6 o’clock facing CENTER and Q sits at 3 o’clock facing OUTWARD. Which clock position sits 2nd LEFT of P, and which sits 2nd LEFT of Q?',
    steps: [
      'Draw the 8 seats at clock marks (12, 1.5, 3, 4.5, 6, 7.5, 9, 10.5) — or simply number seats 1 to 8 clockwise so 12=1, 3=3, 6=5, 9=7.',
      'Mark an inward arrow at P (seat 5, 6 o’clock): facing center means LEFT = Clockwise (+1). Move 2 steps CW: 5 → 6 → 7 (9 o’clock).',
      'Mark an outward arrow at Q (seat 3, 3 o’clock): facing outward reverses LEFT = Anti-clockwise (−1). Move 2 steps ACW: 3 → 2 → 1 (12 o’clock).',
      'Cross-check physically: stand at 3 o’clock looking out to the right — your left hand points straight up toward 12 o’clock.',
    ],
    answer: '2nd left of P = 9 o’clock; 2nd left of Q = 12 o’clock',
    takeaway: 'Always draw an arrow on the person you are counting FROM — outward facing flips Left and Right instantly.',
  },
  'r-seating-puzzles:1': {
    title: 'Even vs Odd Opposite Seats',
    prompt: 'Eight friends sit equally spaced around a circular table numbered 1 to 8 clockwise. Who sits opposite seat #2, and how far away is seat #7’s opposite?',
    steps: [
      'Check parity: N = 8 is even, so exact opposite seats exist across the center diameter.',
      'Compute jump = N ÷ 2 = 8 ÷ 2 = 4 seats in either direction (CW or ACW).',
      'From seat #2: 2 + 4 = seat #6 (checking ACW: 2 → 1 → 8 → 7 → 6, exact same seat).',
      'From seat #7: 4 steps CW wraps past 8: 7 → 8 → 1 → 2 → 3, so opposite of #7 is seat #3.',
    ],
    answer: 'Opposite #2 = seat #6; opposite #7 = seat #3 (both 4 seats away)',
    takeaway: 'For even N, N ÷ 2 CW and N ÷ 2 ACW always collide on the exact same chair — odd N has no opposite.',
  },
  'r-seating-puzzles:2': {
    title: 'Who vs And Connector Trap',
    prompt: 'Compare two clues around a circle: (i) “A sits 2nd left of B, who faces center.” (ii) “A sits 2nd left of B and faces center.” Whose facing is fixed in each?',
    steps: [
      'In clue (i), circle the connector “who” — relative pronouns (who, which, whose) always point to the NEAREST person immediately before them, which is B.',
      'Rewrite clue (i) mentally as two clean lines: “B faces center” + “A sits 2nd left of B” (A’s own facing direction stays UNKNOWN!).',
      'In clue (ii), circle the connector “and” — coordinating connectors (and, but, while) point back to the FIRST subject of the sentence, which is A.',
      'Rewrite clue (ii) mentally as: “A faces center” + “A sits 2nd left of B” (now B’s facing is UNKNOWN!).',
    ],
    answer: '(i) Only B faces center; (ii) Only A faces center',
    takeaway: 'Never read “who” and “and” as interchangeable — substituting the real name on paper prevents losing an entire 5-mark set.',
  },
  'r-seating-puzzles:3': {
    title: 'Floor Funnel & Gap Math',
    prompt: 'In a 7-floor building (1 bottom to 7 top): (i) X lives on floor 4, (ii) 2 floors are between X and Y, (iii) Y does not live on the topmost floor. Fix Y and list valid floors for Z if Z lives above Y.',
    steps: [
      'Start with the definite clue: lock X = 4 on a vertical 7-down-to-1 ladder.',
      'Translate “2 floors between X and Y” into gap = 2 + 1 = 3 floors: Y = 4 + 3 = 7 OR Y = 4 − 3 = 1.',
      'Apply negative clue (iii) as “×Y” beside floor 7 — crossing out Y = 7 leaves ONLY Y = 1!',
      'Confirm visually: floors 2 and 3 sit between Y(1) and X(4) ✓. Now “Z above Y” permits any unfilled floor {2, 3, 5, 6, 7} (not just floor 2!).',
    ],
    answer: 'X = 4, Y = 1 (Z ∈ {2, 3, 5, 6, 7})',
    takeaway: '“k floors between” means numerical difference k + 1, and “above” means ANY higher floor — only “immediately above” means +1.',
  },
  'r-seating-puzzles:4': {
    title: 'Dual-Row Opposite & Diagonal',
    prompt: 'Row 1 (South-facing, top): A B C D left-to-right on page. Row 2 (North-facing, bottom): P Q R S left-to-right on page. Who sits (a) 2nd left of B, (b) faces B, and (c) diagonally opposite A?',
    steps: [
      'Label page directions: Row 1 faces ↓ South, so Row 1’s RIGHT is page-left and LEFT is page-right. Row 2 faces ↑ North, so LEFT is page-left and RIGHT is page-right.',
      'For (a) 2nd left of B: move 2 steps toward page-RIGHT in Row 1 → B → C (1st left) → D (2nd left).',
      'For (b) who faces B: drop straight down from column 2 (B) into Row 2 → Q faces B.',
      'For (c) diagonally opposite A: A sits at the page-left extreme of Row 1, so the opposite extreme corner of Row 2 is S.',
    ],
    answer: '(a) D, (b) Q, (c) S',
    takeaway: 'Mark L and R arrows at both ends of each row once so you never mentally invert a South-facing person mid-puzzle.',
  },
  'r-seating-puzzles:5': {
    title: 'Mains Round-1 Triage Order',
    prompt: 'You start SBI PO Mains Reasoning (60 min) and see: (A) 6-variable blood+floor combo (5 Qs), (B) Critical Reasoning (8 Qs), (C) Coded Inequality + DS (6 Qs), (D) Clean 2-case linear puzzle (5 Qs). Pick the best attack order.',
    steps: [
      'Rank by marks-per-minute and risk of getting stuck: standalone logic questions yield steady marks with zero cascading error.',
      'Round 1 (first ~12–15 min): sweep (B) Critical Reasoning and (C) Coded Inequality + DS → banks up to 14 marks rapidly while your brain is fresh.',
      'Round 2: solve (D) the clean 2-case linear puzzle with a strict 5-minute check-in cap (+5 marks).',
      'Round 3: only NOW attempt (A) the 6-variable combo puzzle (or cherry-pick easy clues) — even if it stalls, you already secured the section cutoff and strong score!',
    ],
    answer: 'Order: B → C → D → A (or C → B → D → A)',
    takeaway: 'In Mains, puzzle selection beats raw puzzle speed — never gamble 12 minutes on one mega-puzzle while easy standalone marks wait untouched.',
  },

  // 32. r-input-output-ds (5)
  'r-input-output-ds:0': {
    title: 'Final-Step Dual Order Decode',
    prompt: 'Final Step of a machine reads: “ball 12 kite 24 tree 38”. Decode the complete arrangement rule before reading Steps I–III.',
    steps: [
      'Separate the two categories in the Final line: Words = {ball, kite, tree}; Numbers = {12, 24, 38}.',
      'Check each category’s order: words run A → Z (b, k, t) and numbers run ascending (12 < 24 < 38).',
      'Inspect positions: odd slots (1, 3, 5) hold words and even slots (2, 4, 6) hold numbers — strict alternating Word–Number layout.',
      'Verify with Step I next to confirm whether 1 item or 2 items pull into place per step.',
    ],
    answer: 'Alternating: Word (A→Z) at odd slots & Number (Low→High) at even slots',
    takeaway: 'Reading the Final line first reveals the entire target structure in 5 seconds instead of hunting blindly from Step I.',
  },
  'r-input-output-ds:1': {
    title: 'Speed Check: 1 vs 2 Moves',
    prompt: 'Two machines transform Input “cat 42 ant 18” into Final “ant cat 18 42”. Machine A shows Step I: “ant cat 42 18”, Step II: “ant cat 18 42”. Machine B shows Step I: “ant cat 18 42” (done!). Compare their speeds.',
    steps: [
      'In Machine A, compare Input → Step I: only “ant” moved to the front while “cat 42 18” kept their original order → speed = 1 item per step.',
      'Check Step I → Step II in Machine A: only “18” shifted ahead of “42” to finish “ant cat 18 42” (still 1 move in Step II).',
      'In Machine B, Input → Step I locked BOTH “ant” on the left AND “42” on the right simultaneously (sliding “cat 18” into the middle) → speed = 2 items per step.',
      'In longer 6- or 8-item inputs, always inspect Step II as well to verify whether new elements lock at the OUTER edges or push INWARD toward the center.',
    ],
    answer: 'Machine A = 1 item/step; Machine B = 2 items/step',
    takeaway: 'Step I reveals sorting speed (1 vs 2 moves), while Step II proves whether newly locked items stay outside or push inward.',
  },
  'r-input-output-ds:2': {
    title: 'Digit Math Shifting Pattern',
    prompt: 'A Mains Input–Output box machine maps Step I inputs into Step II outputs as: 42 → 6,  37 → 10,  51 → 6,  89 → 17. Predict the output for 64 and check for trap rules.',
    steps: [
      'Outputs are much smaller than inputs (42→6, 89→17), so immediately test addition/difference of digits rather than sorting.',
      'Check digit sum: 4 + 2 = 6 ✓, 3 + 7 = 10 ✓, 5 + 1 = 6 ✓, 8 + 9 = 17 ✓.',
      'Check alternative hypotheses (e.g. product, difference, square): 4×2 = 8 ≠ 6, |4−2| = 2 ≠ 6 — eliminated immediately.',
      'Apply confirmed rule to 64: 6 + 4 = 10.',
    ],
    answer: '64 → 10 (rule: sum of digits)',
    takeaway: 'When numbers shrink or morph across steps instead of rearranging, switch straight to digit math (sum, diff, product, square).',
  },
  'r-input-output-ds:3': {
    title: 'Zero-Cost Auto-Skip Trap',
    prompt: 'Machine rule: arrange words A→Z at the front, 1 word per step. Input: “apple dog ball cat”. How many total steps are needed to finish?',
    steps: [
      'Target final order is: apple, ball, cat, dog.',
      'Check index 1: target “apple” is ALREADY at index 1 → auto-skip for FREE (0 steps spent!).',
      'Step I: pull next target “ball” ahead of “dog” → “apple ball dog cat”.',
      'Step II: pull next target “cat” ahead of “dog” → “apple ball cat dog”. Check index 4: “dog” is now already in place → done!',
    ],
    answer: '2 steps (NOT 3 or 4)',
    takeaway: 'Every item already standing in its target position costs zero steps — missing an auto-skip guarantees an off-by-one wrong answer.',
  },
  'r-input-output-ds:4': {
    title: 'Strict Uniqueness in DS',
    prompt: 'Question: Among A, B, C, D, who is 2nd tallest?  I. A is tallest and D is shortest.  II. B is taller than D, and C is shorter than A.',
    steps: [
      'Test I alone: A > _ > _ > D. Middle slots {2, 3} can be (B, C) OR (C, B) → two answers (B or C) → I alone is NOT sufficient.',
      'Forget I completely! Test II alone: B > D and A > C gives no link between {A, B} or {B, C} → multiple orders possible → II alone is NOT sufficient.',
      'Now combine I + II: A is tallest, D is shortest, B > D (already known), C < A (already known).',
      'Both A > B > C > D AND A > C > B > D still satisfy ALL clues → 2nd tallest could still be B OR C!',
    ],
    answer: 'Neither I nor II (even together, not sufficient)',
    takeaway: 'Data Sufficiency demands ONE guaranteed answer — two valid rankings mean NOT sufficient, even if both feel plausible.',
  },

  // 33. r-critical-reasoning (8)
  'r-critical-reasoning:0': {
    title: 'Negation Test on Assumptions',
    prompt: 'Statement: “Install CCTV cameras inside every store aisle to reduce shoplifting.” Test assumptions: (I) CCTV visibility discourages potential shoplifters. (II) Shoplifting is completely eliminated after installing CCTV.',
    steps: [
      'Negate I: “CCTV visibility does NOT discourage potential shoplifters.” If true, installing cameras to reduce shoplifting becomes completely pointless → statement collapses! So I IS implicit.',
      'Negate II: “Shoplifting is NOT completely eliminated after installing CCTV.” Even if it drops by 60% instead of 100%, installing CCTV still reduces shoplifting! Statement survives intact.',
      'Notice the extreme word “completely” inside II — another huge red flag against validity.',
    ],
    answer: 'Only I is implicit',
    takeaway: 'Only a belief whose negation destroys the original statement counts as an implicit assumption — ignore extreme promises.',
  },
  'r-critical-reasoning:1': {
    title: 'In Spite Of Contrast Clue',
    prompt: 'Statement: “In spite of three-hour train delays, passengers on Route 4 did not protest at the station.” Check: (I) Three-hour delays normally trigger passenger protests. (II) Passengers are happy with Route 4 service.',
    steps: [
      'Circle the contrast phrase “In spite of” — it tells you the actual outcome (no protest) went AGAINST normal expectations.',
      'Read off the hidden expectation: normally, three-hour delays DO trigger protests → Assumption I holds ✓.',
      'Test II: silence does NOT prove happiness (maybe passengers were exhausted or late for work) → outside guess, II is invalid.',
    ],
    answer: 'Only I is implicit',
    takeaway: 'Contrast triggers (“in spite of”, “despite”, “even though”) always assume the opposite outcome is what normally happens.',
  },
  'r-critical-reasoning:2': {
    title: 'Extreme Word Elimination',
    prompt: 'Passage: “Recent hospital pilots show AI triage tools flag X-ray anomalies faster, helping radiologists handle higher caseloads.” Choose the valid inference: (A) AI will completely replace radiologists soon. (B) AI tools may assist doctors in managing heavier workloads.',
    steps: [
      'Check Option A for extreme words: “completely replace” goes far beyond “helping radiologists” — text says AI assists, not replaces → eliminate A.',
      'Also note “soon” injects an unsupported timeline prediction not mentioned in the pilot.',
      'Check Option B: “may assist” (measured!) matches “helping”, and “heavier workloads” matches “higher caseloads” — 100% faithful to text.',
    ],
    answer: 'Option B',
    takeaway: 'When unsure between two inferences, cross out extreme absolutes (all, completely, never, solely) and pick the passage-faithful, balanced claim.',
  },
  'r-critical-reasoning:3': {
    title: 'Proportionate Course of Action',
    prompt: 'Problem: “Over-speeding on the ring road doubled fatal crashes this quarter.” Evaluate actions: (A) Ban all private cars from the city permanently. (B) Deploy speed cameras with automated fines and improve night signage.',
    steps: [
      'Test (A) against the 3 golden criteria: legal/proportionate? NO — banning all cars causes massive collateral disruption and punishes safe drivers.',
      'Test (B): practical? Yes (standard tech). Legal & proportionate? Yes (targets law-breakers only). Addresses the exact cause (over-speeding)? Yes!',
      'Confirm (B) is not a vague “wait and watch” or unrelated fix (like changing bus paint).',
    ],
    answer: 'Only Action B is valid',
    takeaway: 'Valid Courses of Action fix the stated cause proportionally — extreme blanket bans are almost always instant eliminations.',
  },
  'r-critical-reasoning:4': {
    title: 'Problem vs Policy Response',
    prompt: 'Classify Cause vs Effect: (1) Unauthorized UPI payment fraud surged 5× this year. (2) RBI launched a real-time fraud intelligence platform. (3) A committee proposed tighter small-wallet limits.',
    steps: [
      'Identify the raw triggering problem: (1) fraud jumping 5× creates immediate pressure on banking safety.',
      'Check whether (2) and (3) could realistically happen BEFORE fraud jumped, or whether they react TO it: both are defensive policy responses.',
      'Confirm chronology and direction: (1) does not result from (2) or (3); rather, (1) directly triggered both (2) and (3) as independent effects.',
    ],
    answer: '(1) is the Cause; (2) and (3) are both Effects',
    takeaway: 'Raw crises/spikes are usually the Cause, while task forces, committees, apps, and regulations announced afterward are Effects.',
  },
  'r-critical-reasoning:5': {
    title: 'Core Risk vs Side Opinion',
    prompt: 'Question: “Should firms restrict automated AI screening in hiring?” Compare arguments: (I) Yes, biased historical data can unfairly filter out qualified candidates without transparency. (II) No, the office cafeteria already uses smart vending machines.',
    steps: [
      'Test Argument (I): directly relevant to hiring? Yes. Addresses a core substantive risk (bias & lack of transparency) with clear logical impact? Yes → STRONG.',
      'Test Argument (II): compares high-stakes employment decisions to vending machines — completely irrelevant analogy that proves nothing → WEAK.',
      'Verify tone: notice (I) does not rely on hype or “everyone agrees”; it names a concrete failure mode.',
    ],
    answer: 'Only Argument I is strong',
    takeaway: 'Judge strength by direct relevance and concrete risk/impact — never by whether you personally agree with the “Yes” or “No” side.',
  },
  'r-critical-reasoning:6': {
    title: 'Buyer vs Consumer Scope Swap',
    prompt: 'Survey: “78% of people who pay for kids’ STEM kits are parents aged 30–45.” Claim: “Therefore, most people who play with kids’ STEM kits are aged 30–45.” Spot the logical flaw.',
    steps: [
      'Underline the exact noun in the evidence: “people who PAY for” (buyers).',
      'Underline the exact noun in the claim: “people who PLAY with” (users/consumers).',
      'Recognize the hidden scope swap: parents buy gifts that children actually use — buyer ≠ consumer! No evidence in the survey tracks who uses the kit.',
    ],
    answer: 'Invalid conclusion (Buyer ≠ User scope-switch flaw)',
    takeaway: 'Circle key nouns and timeframes in both passage and conclusion — swapping one word (new/existing, buyer/user, intent/result) ruins the claim.',
  },
  'r-critical-reasoning:7': {
    title: '80% & 70% Overlap Either–Or',
    prompt: 'In an office, 80% of staff earn >₹5,000 and 70% are supervisors. Check: (I) All supervisors earn >₹5,000. (II) Fewer than 100% of supervisors earn >₹5,000. (Bonus: check “Some supervisors earn >₹5,000”.)',
    steps: [
      'Compute overlap range of A = 80% and B = 70%: minimum = 80 + 70 − 100 = 50% of all staff; maximum = min(80, 70) = 70% of all staff.',
      'Since minimum overlap is 50% (> 0), the Bonus claim “Some supervisors earn >₹5,000” is DEFINITELY TRUE (at least 50 ÷ 70 ≈ 71.4% of supervisors!).',
      'Test I alone: true ONLY if overlap hits the max 70% (fails if overlap is 50%–69%) → uncertain alone.',
      'Test II alone: true ONLY if overlap < 70% (fails if overlap = 70%) → uncertain alone. Together, overlap = 70% OR overlap < 70% covers 100% of valid worlds → Either I or II!',
    ],
    answer: 'Either I or II follows (and the Bonus “Some” claim is Definitely True)',
    takeaway: 'When overlap spans [min, max], “Some” is guaranteed whenever min > 0 — only “All” vs “Less than 100%” creates an Either–Or pair.',
  },

  // 34. r-series-analogy-odd (5)
  'r-series-analogy-odd:0': {
    title: 'Opposite-End Direction Math',
    prompt: 'Row (length 20): A 4 % K 9 # M 2 @ P 7 & R 5 * T 8 ! W 3. Find the 5th element to the LEFT of the 12th element from the RIGHT end.',
    steps: [
      'Identify the two directions: LEFT and RIGHT are opposite sides → ADD the ranks: 12 + 5 = 17.',
      'Lock onto the LAST reference end named in the sentence: “from the RIGHT end” → target is 17th from the RIGHT.',
      'Count straight from right: 3=1, W=2, !=3, 8=4, T=5, *=6, 5=7, R=8, &=9, 7=10, P=11, @=12, 2=13, M=14, #=15, 9=16, K=17.',
      'Quick verification (from left = N − r + 1): 20 − 17 + 1 = 4th from left → A(1), 4(2), %(3), K(4) ✓!',
    ],
    answer: 'K (17th from the right / 4th from the left)',
    takeaway: 'Opposite sides = ADD, same sides = SUBTRACT, and always count from the reference end written last in the question.',
  },
  'r-series-analogy-odd:1': {
    title: '3-Slot Preceded/Followed Scan',
    prompt: 'Count how many DIGITS are immediately preceded by a symbol AND immediately followed by a vowel in: # 4 E @ 9 A % 2 B ! 5 U & 8 O',
    steps: [
      'Translate the wording into a 3-slot visual template: [Symbol] [Digit] [Vowel]. (“Preceded by” sits left; “followed by” sits right.)',
      'Scan left-to-right checking only digits: 4 → (# before ✓, E vowel after ✓) = HIT #1; 9 → (@ before ✓, A vowel after ✓) = HIT #2.',
      'Continue: 2 → (% before ✓, B consonant after ×); 5 → (! before ✓, U vowel after ✓) = HIT #3; 8 → (& before ✓, O vowel after ✓) = HIT #4.',
      'Confirm no digit was skipped: digits in string are {4, 9, 2, 5, 8} — 4 of the 5 match.',
    ],
    answer: '4 (#4E, @9A, !5U, &8O)',
    takeaway: 'Sketch [Left] [Target] [Right] once before scanning — it removes all confusion between “preceded by” and “followed by”.',
  },
  'r-series-analogy-odd:2': {
    title: 'Cube + 1 Analogy Ladder',
    prompt: 'Complete the number analogy:  3 : 28 :: 5 : ?',
    steps: [
      'Climb the Analogy Testing Order — test (1) Square / Cube ± k first before guessing multiplication.',
      'Check square: 3² = 9 (far from 28). Check cube: 3³ = 27 → 27 + 1 = 28 ✓!',
      'Apply the exact same rule (n³ + 1) to 5: 5³ + 1 = 125 + 1 = 126.',
      'Note trap: someone skipping cubes might write 3 × 9 + 1 = 28 → 5 × 9 + 1 = 46, yet n³ + 1 always ranks above arbitrary linear multipliers when both fit.',
    ],
    answer: '126',
    takeaway: 'Always check squares and cubes (± k) at the top of your ladder before forcing multiplication tricks.',
  },
  'r-series-analogy-odd:3': {
    title: 'Disguised Composite Trap',
    prompt: 'Pick the odd one out: 17, 29, 41, 51',
    steps: [
      'Test divisibility systematically instead of trusting “they all end in odd digits / look prime”.',
      '17: not divisible by 2 or 3 → prime. 29: not divisible by 2, 3, or 5 → prime. 41: not divisible by 2, 3, or 5 → prime.',
      'Check 51 with digit-sum test for 3: 5 + 1 = 6 (divisible by 3!) → 51 = 3 × 17 (composite!).',
      'Verify a single clear rule unites the other 3: 17, 29, and 41 are all prime numbers.',
    ],
    answer: '51',
    takeaway: 'Always test digit-sum ÷ 3 and factors 7, 11, 13 — numbers like 51, 57, 87, and 91 love disguising themselves as primes.',
  },
  'r-series-analogy-odd:4': {
    title: 'Total-Length Chunk Splitting',
    prompt: 'Fill the 4 blanks in the continuous letter series:  p _ r s _ q r _ p q _ s',
    steps: [
      'Count TOTAL characters including every blank: 8 letters + 4 blanks = 12 positions.',
      'Factor 12 into equal chunks (3×4 or 4×3); four distinct letters (p, q, r, s) strongly signal blocks of 4.',
      'Draw vertical bars splitting into three blocks of 4: [p _ r s] | [_ q r _] | [p q _ s].',
      'Match columns across blocks: col 1 = p, col 2 = q, col 3 = r, col 4 = s → fill blanks in order: q, p, s, r.',
    ],
    answer: 'q, p, s, r  (pqrs pqrs pqrs)',
    takeaway: 'Count total length INCLUDING blanks, note how many distinct letters exist, and slice into matching vertical bars.',
  },

  // 35. r-clocks-calendars (6)
  'r-clocks-calendars:0': {
    title: 'Reflex Angle Subtraction Trap',
    prompt: 'Find the smaller interior angle between the hour and minute hands of a clock at 10:15.',
    steps: [
      'Plug H = 10 and M = 15 into Angle = |30H − 5.5M|.',
      'Calculate both terms mentally: 30 × 10 = 300°; 5.5 × 15 = (5 × 15) + (0.5 × 15) = 75 + 7.5 = 82.5°.',
      'Subtract: |300 − 82.5| = 217.5°.',
      'Spot the trap! 217.5° > 180° (that is the outer reflex angle) → subtract from 360°: 360 − 217.5 = 142.5°.',
    ],
    answer: '142.5°',
    takeaway: 'Never stop after |30H − 5.5M| without checking if it exceeds 180° — subtract from 360° for the smaller angle.',
  },
  'r-clocks-calendars:1': {
    title: 'Why 22 Overlaps, Not 24',
    prompt: 'How many times do the hour and minute hands (a) coincide (0°), (b) stand opposite (180°), and (c) form a right angle (90°) in one full 24-hour day?',
    steps: [
      'The minute hand gains 5.5°/min over the hour hand, so it completes one full 360° lap every 720 ÷ 11 = 65⁵/₁₁ minutes.',
      'Divide 12 hours (720 min) by 65⁵/₁₁ min: exactly 11 overlaps in 12 hours — the 11–12 and 12–1 chances merge at 12:00!',
      'Therefore in 24 hours: 0° happens 11 × 2 = 22 times; 180° also happens 11 × 2 = 22 times (merging at 6:00).',
      'Right angles (90°) occur twice per lap minus the merges at 3:00 and 9:00 → 22 in 12 hours = 44 times in 24 hours.',
    ],
    answer: '0° = 22 times,  180° = 22 times,  90° = 44 times',
    takeaway: 'Hands do NOT meet once per hour — answering 24 or 48 times/day is the single oldest clock trap in SSC exams.',
  },
  'r-clocks-calendars:2': {
    title: 'Mirror Time 11 & 12 Edge Case',
    prompt: 'Find the mirror-image clock time for (a) 3:20, (b) 11:25, and (c) 12:40.',
    steps: [
      'For H from 1 to 11, subtract from 11:60 (equivalent to 12:00).',
      '(a) 11:60 − 3:20 = 8:40 (check: 3:20 + 8:40 = 12:00 ✓).',
      '(b) 11:60 − 11:25 = 0:35 — hour 0 on an analog clock reads as 12 → 12:35 (check: 11:25 + 12:35 = 24:00 ✓).',
      '(c) H = 12 uses 23:60: 23:60 − 12:40 = 11:20 (check: 12:40 + 11:20 = 24:00 ✓).',
    ],
    answer: '(a) 8:40,  (b) 12:35,  (c) 11:20',
    takeaway: 'Use 11:60 for hours 1–11 (converting hour 0 to 12) and 23:60 for hour 12 — quick sum back to 12:00 or 24:00 proves accuracy.',
  },
  'r-clocks-calendars:3': {
    title: 'Century Leap & 400-Yr Count',
    prompt: 'Which years among {1800, 1900, 2000, 2024, 2100} are leap years, and how many leap years occur in years 1–400?',
    steps: [
      'Separate non-century years from century years (multiples of 100): 2024 is non-century and 2024 ÷ 4 = 506 → LEAP ✓.',
      'Test century years strictly by ÷ 400: 1800 ÷ 400 (no), 1900 ÷ 400 (no), 2100 ÷ 400 (no) → all three are ORDINARY.',
      '2000 ÷ 400 = 5 exact → 2000 is LEAP ✓.',
      'Count years 1–400: first three centuries have 24 leap years each (skipping 100, 200, 300), fourth century has 25 (keeping 400) → 24 + 24 + 24 + 25 = 97.',
    ],
    answer: 'Leap: 2000 and 2024 only; 97 leap years in 400 years',
    takeaway: 'Every 400-year block drops 3 century leap days (100, 200, 300) — never claim there are 25 leap years in 100 years or 100 in 400.',
  },
  'r-clocks-calendars:4': {
    title: 'Exact Weekday From Scratch',
    prompt: 'Find the day of the week on 15 August 1947 using calendar odd days (mod 7).',
    steps: [
      'Count COMPLETED years before 1947: 1946 = 1600 + 300 + 46.',
      'Century odd days: 1600 yrs (4 × 400) = 0; 300 yrs = 1 odd day.',
      'Remaining 46 completed yrs = 11 leap (⌊46÷4⌋) + 35 ordinary → 11(2) + 35(1) = 57 days → 57 mod 7 = 1 odd day.',
      '1947 is ordinary (Feb = 0). Jan–Jul odd days: 3 + 0 + 3 + 2 + 3 + 2 + 3 = 16 ≡ 2; plus 15 days in Aug ≡ 1.',
      'Total odd days = 0 + 1 + 1 + 2 + 1 = 5 → code 5 = Friday (0=Sun, 1=Mon, …, 5=Fri)!',
    ],
    answer: 'Friday',
    takeaway: 'Always stop at COMPLETED years (1946, not 1947) and reduce mod 7 as you go so numbers stay tiny and error-free.',
  },
  'r-clocks-calendars:5': {
    title: 'Same-Year Jump With Leap Feb',
    prompt: 'If 1 January 2024 was a Monday, what weekday was 1 June 2024?',
    steps: [
      'Notice 2024 ÷ 4 = 506 exact (and not a century year), so 2024 IS a leap year → February has 29 days (1 odd day, not 0!).',
      'List month odd days from Jan through May (stop before June since we target 1 June): Jan(3) + Feb(1) + Mar(3) + Apr(2) + May(3).',
      'Sum = 3 + 1 + 3 + 2 + 3 = 12 days → 12 mod 7 = 5 odd days.',
      'Shift forward from Monday: Monday + 5 = Saturday (verified: 2024 passes Feb 29 inside the gap!).',
    ],
    answer: 'Saturday',
    takeaway: 'Memorize 31→3, 30→2, Feb→0/1 — and double-check whether Feb 29 sits strictly inside your date interval.',
  },

  // 36. r-nonverbal-cubes-venn (6)
  'r-nonverbal-cubes-venn:0': {
    title: '1-Common vs 2-Common Dice',
    prompt: 'View 1 shows (2, 3, 5) clockwise; View 2 shows (2, 6, 4) clockwise. (a) Find the face opposite 3 and opposite 2. (b) In another die, View A shows (1, 4, 5) and View B shows (1, 5, 2) — opposite of 4?',
    steps: [
      'Part (a) has exactly 1 common face (2). Write both views strictly clockwise starting from 2: View 1 → 2, 3, 5; View 2 → 2, 6, 4.',
      'Align vertically to lock opposites: 3 ↔ 6 and 5 ↔ 4. The missing number 1 MUST oppose the common face 2 (2 ↔ 1).',
      'Part (b) shares 2 common faces (1 and 5) — no spin needed at all!',
      'Drop the common pair {1, 5}: the remaining uncommon faces 4 and 2 are automatic opposites (4 ↔ 2).',
    ],
    answer: '(a) 3↔6, 2↔1 (and 5↔4); (b) 4↔2',
    takeaway: '1 common face → spin BOTH views clockwise; 2 common faces → the two leftover faces oppose each other directly.',
  },
  'r-nonverbal-cubes-venn:1': {
    title: 'Spot General Die Before 7−x',
    prompt: 'Two single-view dice appear in an SSC paper: Die X shows {2, 3, 6}; Die Y shows {2, 5, 6}. Which die is DEFINITELY a General die, and what sits opposite 2 on a Standard die?',
    steps: [
      'Test all 3 adjacent visible pairs on Die X: 2+3=5, 3+6=9, 2+6=8 — none equals 7, so Die X passes the Standard die check.',
      'Test Die Y’s adjacent pairs: 2+5 = 7! Since opposite faces cannot touch on a Standard die, Die Y is DEFINITELY a General (non-standard) die.',
      'On a confirmed Standard die, opposite faces sum to 7: opposite of 2 = 7 − 2 = 5 (never apply this to Die Y!).',
    ],
    answer: 'Die Y is definitely General; Standard die opposite 2 = 5',
    takeaway: 'Always check if any adjacent pair sums to 7 FIRST — one touching pair summing to 7 instantly disqualifies the 7 − x shortcut.',
  },
  'r-nonverbal-cubes-venn:2': {
    title: 'Painted Cube Full Check & Cuts',
    prompt: 'A solid cube painted blue on all sides is cut into 64 identical small cubes. Find: (a) minimum cuts, (b) 1-face painted, (c) at least 2 faces painted.',
    steps: [
      'Solve side cut count n: n³ = 64 ⇒ n = ∛64 = 4.',
      '(a) Minimum straight cuts = 3(n − 1) = 3 × 3 = 9 cuts (3 along each axis: length, width, height).',
      '(b) 1-face painted = 6(n − 2)² = 6 × 2² = 6 × 4 = 24 cubes.',
      '(c) “At least 2 faces” = 2-face + 3-face! 2-face = 12(4 − 2) = 24; 3-face = 8 corners → 24 + 8 = 32 cubes.',
      'Sanity check total = 8 (3-face) + 24 (2-face) + 24 (1-face) + 8 (0-face: 2³) = 64 ✓!',
    ],
    answer: '(a) 9 cuts, (b) 24 cubes, (c) 32 cubes',
    takeaway: '“At least 2 faces” adds the 8 corners to 12(n − 2) — always verify the 4 groups sum back to n³.',
  },
  'r-nonverbal-cubes-venn:3': {
    title: 'Only Rectangles vs Squares Trap',
    prompt: 'Consider a 4 × 3 grid of unit squares. Find (a) total squares, (b) total rectangles (including squares), and (c) ONLY rectangles (excluding squares).',
    steps: [
      '(a) Squares in m × n grid: multiply dimensions and step down by 1 until reaching 1 → (4×3) + (3×2) + (2×1) = 12 + 6 + 2 = 20 squares.',
      '(b) Total rectangles (incl. squares) = [m(m+1)/2] × [n(n+1)/2] = (4×5 ÷ 2) × (3×4 ÷ 2) = 10 × 6 = 60.',
      '(c) “ONLY rectangles” excludes squares: subtract (a) from (b) → 60 − 20 = 40.',
      'Double-check note: every square IS mathematically a rectangle, which is why the raw grid formula always gives 60, not 40!',
    ],
    answer: '(a) 20 squares, (b) 60 total rectangles, (c) 40 only rectangles',
    takeaway: 'Read the question twice for the word “ONLY” — subtracting total squares from total rectangles saves the easiest SSC mark.',
  },
  'r-nonverbal-cubes-venn:4': {
    title: 'Mirror vs Water Symmetry Test',
    prompt: 'How does the printed word “MAT” look in (a) a vertical Mirror on the right, and (b) a horizontal Water surface below?',
    steps: [
      'For (a) Mirror (flips Left ↔ Right, keeps Top & Bottom fixed): letter closest to the mirror (T) appears first in the reflection → order reverses to T, A, M.',
      'Check each letter’s L↔R symmetry: M, A, and T are all vertically symmetric, so each keeps its own shape — the reflected word reads “TAM”.',
      'For (b) Water (flips Top ↔ Bottom, keeps Left & Right fixed): left-to-right order stays M, A, T, while every letter flips upside down: M → W, A → ∀, T → ⊥.',
      'Notice single letter M looks unchanged in Mirror yet transforms into W in Water.',
    ],
    answer: '(a) TAM (letters keep shape, order reverses); (b) W ∀ ⊥ (order kept, letters flip upside down)',
    takeaway: 'Mirror flips left-to-right (reversing word order AND asymmetrical letters); Water keeps word order and flips every shape upside down.',
  },
  'r-nonverbal-cubes-venn:5': {
    title: 'ONLY vs Inclusive Venn Region',
    prompt: 'Pick the Venn diagram for (a) Delhi, India, Asia and (b) Women, Mothers, Doctors. In a 3-ring diagram (Doctors, Teachers, Women), what separates “Doctors who are Teachers” from “Doctors who are ONLY Teachers”?',
    steps: [
      'Part (a): every point of Delhi lies inside India, and every point of India lies inside Asia → 3 nested concentric circles (Delhi ⊂ India ⊂ Asia).',
      'Part (b): every Mother is necessarily a Woman (Mothers ⊂ Women — not merely partial overlap), while Doctors can be male, non-mother women, or mothers → the Doctors ring cuts across both.',
      'In a numbered 3-ring Venn (Doctors, Teachers, Women), “Doctors who are Teachers” = the Doctors∩Teachers-only region PLUS the triple-overlap center (Women too!).',
      'Adding “ONLY” (“ONLY Doctors and Teachers”) strips out the triple-overlap center, leaving solely the two-ring intersection excluding Women.',
    ],
    answer: '(a) 3 concentric circles; (b) Mothers inside Women, Doctors overlapping both; inclusive adds triple overlap, ONLY excludes Women',
    takeaway: 'Test mandatory subset links (“all Mothers are Women”) before drawing generic overlapping rings, and underline “ONLY”!',
  },
};
