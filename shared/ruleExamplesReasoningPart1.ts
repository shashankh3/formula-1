import type { RuleQuickExample } from './ruleExamplesTypes';

/**
 * Step-by-step worked examples for Reasoning Part 1 (Chapters 25–30, 39 rules):
 * r-syllogism (8), r-inequality (7), r-blood-relations (6),
 * r-direction-sense (6), r-coding-alphabet (6), r-words-ranking (6).
 */
export const REASONING_RULE_EXAMPLES_PART_1: Record<string, RuleQuickExample> = {
  // 25. r-syllogism (8)
  'r-syllogism:0': {
    title: 'All + No Wall Check',
    prompt: 'Statements: All Cats are Dogs. No Dog is Bird. Conclusions: (I) Some Dogs are Cats. (II) Some Cats are Birds.',
    steps: [
      'Draw the Cat circle completely inside the Dog circle ("All Cats are Dogs").',
      'Draw the Bird circle completely separate from Dog, with a crossed wall (Dog ──×── Bird).',
      'Check (I): because Cat occupies part of Dog, the statement "Some Dogs are Cats" holds in every valid diagram → TRUE.',
      'Check (II): Cat is trapped inside Dog, and no part of Dog can touch Bird — so Cat can never touch Bird → FALSE.',
    ],
    answer: 'Only I follows (II is definitely false)',
    takeaway: 'If A sits inside B and B has a "No" wall against C, then A automatically inherits that exact "No" wall against C.',
  },
  'r-syllogism:1': {
    title: 'Only a Few Double Meaning',
    prompt: 'Statement: Only a few Pens are Blue. Check: (I) All Pens being Blue is a possibility. (II) All Blue being Pens is a possibility. (III) No Pen is Blue.',
    steps: [
      'Translate "Only a few Pens are Blue" into two mandatory facts: "Some Pens are Blue" AND "Some Pens are NOT Blue".',
      'Check (I): the permanent "Some Pens are NOT Blue" dot prevents every Pen from ever entering Blue → FALSE.',
      'Check (II): nothing stops the Blue circle from shrinking inside the Pen circle while leaving that outside Pen dot untouched → TRUE.',
      'Check (III): "No Pen is Blue" directly contradicts the mandatory "Some Pens are Blue" overlap → FALSE.',
    ],
    answer: 'Only II follows (I and III are false)',
    takeaway: '"Only a few A are B" blocks all of A from entering B, while still letting all of B fit inside A.',
  },
  'r-syllogism:2': {
    title: 'Exclusive Ownership Lock',
    prompt: 'Statements: Only Mango is Fruit. Some Mango are Sweet. Check: (I) All Fruit are Mango. (II) Some Fruit being Sweet is a possibility. (III) No Fruit is Sweet.',
    steps: [
      'Flip and lock "Only Mango is Fruit": it means "All Fruit are Mango", AND Fruit is sealed exclusively inside Mango with a wall against every other circle.',
      'Check (I): "All Fruit are Mango" matches the exact translated meaning → TRUE.',
      'Check (II): Sweet is a third circle, so even a possible touch between Fruit and Sweet breaks exclusivity → FALSE.',
      'Check (III): because Sweet can never touch Fruit, "No Fruit is Sweet" holds in every valid diagram → TRUE (note Mango itself is still free to overlap Sweet!).',
    ],
    answer: 'I and III follow; II is false',
    takeaway: 'In "Only A are B", the exclusivity wall locks B alone — A remains free to overlap other circles like Sweet.',
  },
  'r-syllogism:3': {
    title: 'Definite vs Possibility Test',
    prompt: 'Statements: Some A are B. Some B are C. Check: (I) All A are C. (II) Some A being C is a possibility. (III) Some A being B is a possibility.',
    steps: [
      'Draw three overlapping chain circles (A overlaps B, B overlaps C) with A and C separated — this diagram obeys every rule.',
      'Check (I): in that valid diagram, zero A touches C, so "All A are C" fails as a definite conclusion → FALSE.',
      'Check (II): redraw A and C overlapping lightly (still obeying both "Some" rules) → one legal diagram exists → TRUE.',
      'Check (III): "Some A are B" is ALREADY definitely true, so wrapping it in "is a possibility" violates uncertainty → FALSE in Banking exams!',
    ],
    answer: 'Only II follows (I and III are false)',
    takeaway: 'A possibility needs just one legal diagram that obeys all rules — but attaching "possibility" to a definite fact makes it false.',
  },
  'r-syllogism:4': {
    title: 'Complementary Either–Or Pair',
    prompt: 'Statements: Some A are B. Some B are C. Conclusions: (I) Some A are C. (II) No A is C.',
    steps: [
      'Verify both individually: A and C can either stay apart (kills I) or overlap (kills II), so BOTH are false alone.',
      'Verify same elements: both conclusions compare the exact same two circles (A and C).',
      'Verify complementary type: "Some + No" is a valid positive + negative pair — one of them MUST hold in every possible drawing!',
      'Quick trap check: had the pair been "All A are C" + "No A is C", partial overlap would make both false at once (NOT Either–Or).',
    ],
    answer: 'Either I or II follows',
    takeaway: 'Before marking Either–Or in Banking keys, confirm both fail alone, share identical elements, and form (Some + No) or same-order (All + Some Not). Note: (Some + Some Not) is NOT accepted as Either–Or in IBPS/SBI/RBI keys.',
  },
  'r-syllogism:5': {
    title: 'No Negative From Positives',
    prompt: 'Statements: All A are B. All B are C. Check: (I) No A is C. (II) Some A are not C. (III) Some C are A.',
    steps: [
      'Draw concentric circles: A sits wholly inside B, and B sits wholly inside C — zero "No" walls exist anywhere.',
      'Check (I) and (II): purely positive statements can never force separation, so both definite negative conclusions fail → FALSE.',
      'Check (III): because all of A sits inside C, the portion of C containing A definitely belongs to A → TRUE (valid conversion, not a verbatim repeat).',
    ],
    answer: 'Only III follows (I and II are false)',
    takeaway: 'Statements containing only "All" and "Some" can never yield a definite negative conclusion ("No" or "Some not").',
  },
  'r-syllogism:6': {
    title: 'Reversed Coded Symbol Flip',
    prompt: 'Code (REVERSED!): "P @ Q" = Only a few Q are P; "P $ Q" = All Q are P. Decode: "A @ B $ C".',
    steps: [
      'Spot the reversal immediately: the SECOND letter (Q) jumps to the front in both definitions.',
      'Decode first pair "A @ B" right-to-left: swap A and B → "Only a few B are A".',
      'Decode second pair "B $ C" right-to-left: swap B and C → "All C are B".',
      'Verify meaning before sketching: C sits inside B, while B has both an overlap with A and a dot permanently outside A.',
    ],
    answer: 'Only a few B are A; All C are B',
    takeaway: 'Always translate every reversed coded statement onto rough paper first — one forward misread ruins the whole puzzle.',
  },
  'r-syllogism:7': {
    title: 'Reverse Syllogism Elimination',
    prompt: 'Target: "Some X cannot be Y" (definite negative). Option A: All X are Z; Some Z are Y. Option B: Only a few X are Z; All Z are Y. Option C: All X are Z; No Z is Y.',
    steps: [
      'Filter 1 (negative check): target demands a definite negative, so drop Option A instantly — it has only positive statements!',
      'Test Option B: "Only a few X are Z" locks some X outside Z, NOT outside Y (since Y can swallow the rest of X outside Z) → fails target!',
      'Test Option C: all X sit inside Z, and No Z is Y → NO X can be Y, which proves "Some X cannot be Y" (if All cannot, Some cannot) → TRUE.',
    ],
    answer: 'Only Option C works (A dropped in 1s)',
    takeaway: 'In Reverse Syllogism, delete all-positive options immediately whenever the target conclusion contains "No", "Some not", or "cannot be".',
  },

  // 26. r-inequality (7)
  'r-inequality:0': {
    title: 'One-Way Sign Priority',
    prompt: 'Statement: A ≥ B > C = D. Find the definite relation between A and D.',
    steps: [
      'Walk left-to-right from A to D and list every gate: ≥, >, =.',
      'Check direction: all gates allow travel left-to-right (none flip against you).',
      'Apply priority ladder (> beats ≥ beats =): the single strict ">" between B and C outranks both ≥ and =.',
      'Verify with numbers: take A = 10, B = 10, C = 9, D = 9 → A (10) > D (9) strictly; equality is impossible.',
    ],
    answer: 'A > D',
    takeaway: 'Along any aligned path, even one strict sign (> or <) permanently removes equality and wins the conclusion.',
  },
  'r-inequality:1': {
    title: 'Broken Bridge Detection',
    prompt: 'Statement: P > Q ≤ R. Conclusions: (I) P > R. (II) P ≤ R. (Check individually.)',
    steps: [
      'List signs walking from P to R: > then ≤.',
      'Spot the direction flip: ">" points right, while "≤" points left — the bridge collapses at Q.',
      'Test numbers: P = 10, Q = 5, R = 8 gives P > R; P = 10, Q = 5, R = 12 gives P < R; P = 10, Q = 5, R = 10 gives P = R.',
      'Because all three cases (>, <, =) remain possible, neither I nor II holds on its own.',
    ],
    answer: 'No definite relation (both false individually)',
    takeaway: 'Opposite signs between two letters kill every definite comparison — stop immediately and check only for Either–Or.',
  },
  'r-inequality:2': {
    title: 'Either–Or Type 1 (Inclusive)',
    prompt: 'Statement: P ≥ Q = R ≥ S. Conclusions: (I) P > S. (II) S = P.',
    steps: [
      'Walk from P to S: signs are ≥, =, ≥ → strongest sign proven is inclusive P ≥ S.',
      'Check alone: P = S is possible (kills I), and P > S is possible (kills II) → both are FALSE alone.',
      'Normalize order in II: "S = P" is identical to "P = S".',
      'Combine both: (> or =) matches proven P ≥ S completely — exactly one of them must hold.',
    ],
    answer: 'Either I or II follows',
    takeaway: 'A proven ≥ (or ≤) splits cleanly into Either–Or across its strict sign and =, even when the second conclusion flips the letters.',
  },
  'r-inequality:3': {
    title: 'Either–Or Type 2 (Broken Path)',
    prompt: 'Statement: P > Q < R = S. Conclusions: (I) P > S. (II) S ≥ P. (Also check trap pair: P ≥ S and P ≤ S.)',
    steps: [
      'Signs flip between P and S (> then <) → broken bridge, NO definite relation proven.',
      'Normalize II: flip "S ≥ P" to read P-first → "P ≤ S" (covers both < and =).',
      'Check coverage: I covers (>) and II covers (<, =) → all 3 mutually exclusive possibilities are covered!',
      'Trap check: "P ≥ S" and "P ≤ S" overlap on "=" (both turn true if P = S), so strict Banking keys reject that pair as Either–Or.',
    ],
    answer: 'Either I or II follows',
    takeaway: 'On a broken path, Either–Or needs the same two letters, zero overlap on "=", and all three cases (>, <, =) covered.',
  },
  'r-inequality:4': {
    title: 'Semicolon Shortcut Bridge',
    prompt: 'Statement: A > B < C = D ; C ≥ E. Conclusions: (I) A > E. (II) D ≥ E.',
    steps: [
      'Notice the first chain breaks at B (> then <), so A cannot connect to C, D, or E via the left side.',
      'Jump straight to the semicolon bridge: C ≥ E links directly to C = D without touching B!',
      'Check (I): A to E still crosses the broken B gate → FALSE.',
      'Check (II): D = C ≥ E → aligned signs (=, ≥) prove D ≥ E → TRUE.',
    ],
    answer: 'Only II follows',
    takeaway: 'Always scan semicolon fragments for a common bridge letter before declaring two endpoints disconnected.',
  },
  'r-inequality:5': {
    title: 'Strict Kills Inclusive (Banking)',
    prompt: 'Statement: V < W ≤ T. Conclusions: (I) V ≤ T. (II) V < T.',
    steps: [
      'Walk from V to T: signs are < and ≤ → strict "<" outranks inclusive "≤", proving strict V < T.',
      'Check (II): matches the exact proven strict relation V < T → TRUE.',
      'Check (I): "V ≤ T" claims V could be less than OR equal to T — but strict V < T rules out equality completely!',
      'Apply Banking Reasoning rule: proven strict (<) kills inclusive (≤), marking conclusion (I) FALSE.',
    ],
    answer: 'Only II follows (I is FALSE)',
    takeaway: 'In SBI, IBPS, and RBI exams, a proven strict sign (< or >) always kills the matching inclusive sign (≤ or ≥).',
  },
  'r-inequality:6': {
    title: 'Negative-Worded Coded Legend',
    prompt: 'Code: Ω = "neither smaller nor equal"; × = "neither smaller nor greater"; β = "not greater". Decode "A Ω B × C β D" and compare A vs D.',
    steps: [
      'Translate into your scratchpad corner first: Ω → ">", × → "=", β → "≤".',
      'Swap symbols directly: A > B = C ≤ D.',
      'Check A to D: ">" points right while "≤" points left → signs flip between C and D!',
      'Quick check on A vs C: A > B = C gives A > C cleanly, whereas A vs D has NO definite relation.',
    ],
    answer: 'A > C (true); A vs D has no definite relation',
    takeaway: 'Jot the 5 decoded symbols in one corner first so negative wording like "neither smaller nor equal" never trips you mid-chain.',
  },

  // 27. r-blood-relations (6)
  'r-blood-relations:0': {
    title: '1-Second Gender Elimination',
    prompt: 'Code: # = brother, ¥ = mother, $ = father. Target: "X is Grandmother of Y". Test option (A) "X # M ¥ Y" vs (B) "X ¥ M $ Y".',
    steps: [
      'Identify X’s required gender: a Grandmother MUST be female (−).',
      'Scan Option (A): "X # M" immediately declares X is M’s brother → X is male (+) → eliminate in 1 second!',
      'Check Option (B): "X ¥ M" locks X as female (−, mother of M), and "M $ Y" makes M father of Y (+).',
      'Verify full relation in (B): X is Y’s father’s mother = Paternal Grandmother → matches!',
    ],
    answer: 'Eliminate (A); Option (B) matches',
    takeaway: 'Check the target person’s required gender first — it eliminates wrong Mains options before you draw a single line.',
  },
  'r-blood-relations:1': {
    title: 'Generation Floor Sum',
    prompt: 'Code: $ = father, ¥ = mother, # = brother. Find the generation gap from A to D in "A $ B # C ¥ D".',
    steps: [
      'Assign vertical step values: parent ($, ¥) = +1 floor up; sibling (#) = 0 (same floor).',
      'Sum along the chain A → D: (+1 for A $ B) + (0 for B # C) + (+1 for C ¥ D) = +2 floors.',
      'Check gender of A: "A $ B" locks A as male (+).',
      'Combine gap +2 with male (+): A is D’s mother’s brother’s father = Maternal Grandfather!',
    ],
    answer: 'Gap +2 (A is Maternal Grandfather of D)',
    takeaway: 'Counting +1 for parents and 0 for siblings filters out wrong-generation options in seconds.',
  },
  'r-blood-relations:2': {
    title: 'Hidden Trailing Spouse Lock',
    prompt: 'Given: "S is father of T. T is daughter of V." Find V’s exact gender and relation to S.',
    steps: [
      'Tag S: "S is father of T" locks S as male (+) on floor +1.',
      'Analyze T and V: "T is daughter of V" locks T as female (−) on floor −1 relative to V, so V sits on floor +1.',
      'Deduce the hidden marriage: since T already has S(+) as father, the second parent V MUST be T’s mother (−)!',
      'Draw the double line: S(+) ══ V(−) — V is S’s wife, even though no symbol follows V.',
    ],
    answer: 'V is Female (−), Mother of T (Wife of S)',
    takeaway: 'Never leave the final letter marked unknown if the previous person already revealed the other biological parent.',
  },
  'r-blood-relations:3': {
    title: 'Unproven Gender Trap',
    prompt: 'Statement: "A is brother of B. B is sibling of C. C is named Kiran." How is C related to A?',
    steps: [
      'Draw the sibling line on floor 0: A(+) ── B(?) ── C(?).',
      'Check gender clues for C: "A is brother of B" locks only A (+), while "sibling" gives zero gender clue for B or C.',
      'Ignore the name "Kiran" — in Reasoning exams, names never legally prove whether someone is male or female.',
      'Because C could be either A’s brother (+) or A’s sister (−), no single definite relationship holds.',
    ],
    answer: 'Cannot be determined (brother or sister)',
    takeaway: 'Names and words like "sibling", "child", or "cousin" never prove gender — keep (?) until a clue locks it.',
  },
  'r-blood-relations:4': {
    title: 'Maternal Side & In-Law Check',
    prompt: 'Identify (a) "Ravi’s mother’s brother’s daughter" and (b) "Ravi’s sister’s husband" — both in terms of how they relate to Ravi.',
    steps: [
      'Trace (a): Ravi (0) → Mother (+1, maternal side) → Brother (+1, Maternal Uncle) → Daughter (0).',
      'Because she sits on Ravi’s generation (0) via his mother’s side, she is Ravi’s Maternal Cousin.',
      'Trace (b): Ravi (0) ── Sister (0) ══ Husband (0, married into family) → Brother-in-law.',
      'Double-check reverse direction: if asked "How is Ravi related to his sister’s husband?", Ravi is also Brother-in-law (assuming Ravi is male).',
    ],
    answer: '(a) Maternal Cousin  |  (b) Brother-in-law',
    takeaway: 'Draw double lines (══) for spouses and single lines (──) for siblings so in-laws and blood cousins never mix.',
  },
  'r-blood-relations:5': {
    title: 'Female Speaker Only-Son Trap',
    prompt: 'A woman points to a photograph of a man and says, "He is the son of my father’s only son." How is the man related to the woman?',
    steps: [
      'Start at "MY" with exact speaker gender: Woman (−).',
      'Resolve "my father’s only son": because the speaker is female (−), she cannot be the son — that person MUST be her BROTHER (+) !',
      'Step down one level: "the son of [her brother]" = her brother’s son.',
      'Read off generation gap (−1) and male (+): the man in the photo is her Nephew.',
    ],
    answer: 'Her Nephew',
    takeaway: 'Always lock the speaker’s gender first — "my father’s only son" means "myself" for a man, but "her brother" for a woman!',
  },

  // 28. r-direction-sense (6)
  'r-direction-sense:0': {
    title: 'Coded Distance Offset First',
    prompt: 'Code: "A * B (n)" means A is (n − 10)m North of B; "A & B (n)" means A is (n − 10)m East of B. Given: M * N (18), N & P (16). Position of M wrt P?',
    steps: [
      'Decode EVERY bracket offset first: 18 − 10 = 8m North; 16 − 10 = 6m East.',
      'Anchor P at (0, 0).',
      'Plot N 6m East of P → N = (6, 0). Plot M 8m North of N → M = (6, 8).',
      'Check M wrt P: (+6, +8) → North-East, and distance = √(6² + 8²) = 10m (6-8-10 triplet).',
    ],
    answer: '10m North-East of P',
    takeaway: 'Decode every offset formula before plotting — Mains traps rushed solvers who plug in raw numbers 18 and 16.',
  },
  'r-direction-sense:1': {
    title: 'South-Facing Left Turn Flip',
    prompt: 'Ananya faces South, walks 5m, turns LEFT for 4m, then turns RIGHT for 3m. Which direction is she finally facing?',
    steps: [
      'Start facing South (down arrow on the page).',
      'Use the clock rule (Left = 90° anticlockwise): from South (6 o’clock), 90° anticlockwise turns to 3 o’clock = EAST (NOT West!).',
      'From East (3 o’clock), Right = 90° clockwise: rotates back down to 6 o’clock = SOUTH.',
      'Quick sanity check: 1 Left turn + 1 Right turn always cancel out back to your starting facing!',
    ],
    answer: 'Facing South (after turning East then South)',
    takeaway: 'Facing South flips Left and Right relative to the page — always use clockwise = Right and anticlockwise = Left.',
  },
  'r-direction-sense:2': {
    title: 'Displacement vs Total Walked',
    prompt: 'A hiker walks 10m North, 4m East, 6m South, and 4m West. Find (a) net position from start and (b) total distance walked.',
    steps: [
      'Split into N/S and E/W buckets: N/S = +10 − 6 = +4 (4m North); E/W = +4 − 4 = 0.',
      'Net displacement (shortest position from start) = 4m North of origin.',
      'Total distance walked ignores directions and adds every segment: 10 + 4 + 6 + 4 = 24m.',
    ],
    answer: '(a) 4m North of start  |  (b) 24m total walked',
    takeaway: 'Opposite-direction cancellation finds net displacement, never total distance walked — read the exact wording!',
  },
  'r-direction-sense:3': {
    title: 'A With Respect to B Formula',
    prompt: 'Point A is at (5, 7) and Point B is at (2, 3). Find the direction and distance of A wrt B (and compare B wrt A).',
    steps: [
      'For "A wrt B", stand AT B and compute (x_A − x_B, y_A − y_B) = (5 − 2, 7 − 3) = (+3, +4).',
      'Check quadrant signs: (+, +) means East and North → North-East!',
      'Find straight-line distance: √(3² + 4²) = √25 = 5 units (3-4-5 triplet).',
      'Compare trap "B wrt A": flips both signs to (−3, −4) = South-West (opposite quadrant).',
    ],
    answer: 'A wrt B = 5 units North-East (B wrt A = South-West)',
    takeaway: 'Always stand on the point right after "with respect to" and subtract it from the first point.',
  },
  'r-direction-sense:4': {
    title: 'Scaled Pythagoras Triplet',
    prompt: 'A cyclist rides 10 km West, then 24 km North. Find the shortest straight-line distance back to the start.',
    steps: [
      'Write net deltas: Δx = −10, Δy = +24.',
      'Recognize the scaled (5, 12, 13) triplet: (10, 24) = 2 × (5, 12).',
      'Multiply hypotenuse by 2: 2 × 13 = 26 km.',
      'Quick arithmetic check: √(10² + 24²) = √(100 + 576) = √676 = 26 km ✓.',
    ],
    answer: '26 km',
    takeaway: 'Spot multiples of (3,4,5), (5,12,13), (8,15,17), and (7,24,25) to solve shortest distance without squaring huge numbers.',
  },
  'r-direction-sense:5': {
    title: 'Sunrise Shadow Facing Check',
    prompt: 'At Sunrise, Ravi faces a friend whose shadow falls to Ravi’s RIGHT. Which direction is Ravi facing?',
    steps: [
      'Fix the sun first: at Sunrise, the sun is in the East → EVERY shadow falls straight WEST.',
      'Plug in the clue: the shadow (West) falls to Ravi’s RIGHT hand.',
      'Test North vs South: facing North puts West on your LEFT; facing SOUTH puts West on your RIGHT!',
      'Verify his friend: since Ravi faces South, the friend facing him faces North (shadow falls to the friend’s left).',
    ],
    answer: 'South',
    takeaway: 'At Sunrise, shadow = West: West on your left means facing North; West on your right means facing South.',
  },

  // 29. r-coding-alphabet (6)
  'r-coding-alphabet:0': {
    title: 'EJOTY & Wrap-Around Shift',
    prompt: 'Find the ranks of R and K without counting from A, then shift Y forward by +4 places (wrapping A–Z).',
    steps: [
      'For R: start at O(15) in CFILORUX → next multiple of 3 is R = 18 (or 2 back from T=20 → 18).',
      'For K: start at J(10) in EJOTY → 1 step right gives K = 11.',
      'For Y + 4: Y = 25 → 25 + 4 = 29; because 29 > 26, subtract 26 → 3 = C!',
    ],
    answer: 'R = 18,  K = 11,  Y + 4 = C',
    takeaway: 'Anchor ranks save 10–15 seconds per question, and subtracting 26 handles any shift past Z cleanly.',
  },
  'r-coding-alphabet:1': {
    title: 'Sum-27 Opposite Letter Check',
    prompt: 'Find the opposite (reverse-paired) letters of G, K, and M, and verify each pair.',
    steps: [
      'Get forward ranks: G = 7, K = 11, M = 13.',
      'Subtract each from 27 (NOT 26!): 27 − 7 = 20 (T), 27 − 11 = 16 (P), 27 − 13 = 14 (N).',
      'Cross-check with memory hooks: G↔T (GT Road), K↔P (Kanpur), M↔N (MaN) — all match!',
    ],
    answer: 'T, P, and N',
    takeaway: 'Forward Rank + Reverse Rank always equals 27 — never subtract from 26.',
  },
  'r-coding-alphabet:2': {
    title: 'Verify Exact Letter-Pair Gaps',
    prompt: 'Count all valid alphabet letter pairs in "TABLE" (both forward and backward, no wrap-around).',
    steps: [
      'Write exact ranks under positions: pos1=T(20), pos2=A(1), pos3=B(2), pos4=L(12), pos5=E(5).',
      'Forward (count +1 going right): T(20)→21,22,23,24 (0 hits); A(1)→2 hits B(2) ✓, 3(L), 4(E); B(2)→3(L), 4(E — E is 5, NOT 4!); L(12)→13(E).',
      'Backward (count +1 going left): E(5)→6,7,8,9 (0); L(12)→13,14,15 (0); B(2)→3,4 (0); A(1)→2 (0).',
      'Verify the lone match: A–B has |2−1| = 1 = |3−2| (0 letters between in both alphabet and word).',
    ],
    answer: '1 pair (A–B forward only)',
    takeaway: 'Always verify |rank₂ − rank₁| = |pos₂ − pos₁| — casual counting falsely grabs near-misses like B–E in TABLE (rank gap 3 vs position gap 2)!',
  },
  'r-coding-alphabet:3': {
    title: 'Chinese Coding Common-Pair Lock',
    prompt: '"red sky blue" = "la mo ti"; "sky is high" = "ti nu pa"; "blue night" = "mo ke". Find the code for "red".',
    steps: [
      'Compare lines 1 & 2: the only common word is "sky" and the only common code is "ti" → sky = ti.',
      'Compare lines 1 & 3: the only common word is "blue" and the only common code is "mo" → blue = mo.',
      'Cross out "sky" and "blue" from line 1: only "red" and "la" remain → red = la!',
    ],
    answer: 'red = la  (sky = ti, blue = mo)',
    takeaway: 'Never read left-to-right positionally in Chinese coding — isolate words by intersecting two lines that share exactly one word.',
  },
  'r-coding-alphabet:4': {
    title: 'Conditional Swap Check (Mains)',
    prompt: 'Codes: A=@, 4=$, #=%, 7=&. Rule 1: If 1st element is vowel & last is odd digit, swap their codes. Rule 2: If a symbol sits beside a digit, replace symbol code with ★. Code "A 4 # 7".',
    steps: [
      'Check Rule 1 against the ORIGINAL string "A 4 # 7": 1st = A (vowel ✓), last = 7 (odd digit ✓) → swap their codes: A gets &, 7 gets @.',
      'Check Rule 2 too (never stop at Rule 1!): "#" sits between digits 4 and 7 → Rule 2 ALSO fires, changing # from % to ★!',
      'Keep unaffected element 4 = $ in place.',
      'Assemble left-to-right: &  $  ★  @.',
    ],
    answer: '&  $  ★  @',
    takeaway: 'Check ALL conditional rules against the original string — Mains frequently hides a second firing rule right at the bottom.',
  },
  'r-coding-alphabet:5': {
    title: 'Digit Transform & Rank Order',
    prompt: 'In 4725, add 1 to each odd digit and subtract 1 from each even digit, arrange descending, then find the 2nd highest digit.',
    steps: [
      'Check parity carefully: 4 (even) − 1 = 3; 7 (odd) + 1 = 8; 2 (even) − 1 = 1; 5 (odd) + 1 = 6.',
      'New digit set is {3, 8, 1, 6}.',
      'Arrange in descending order (high → low): 8, 6, 3, 1.',
      'Pick the 2nd highest digit from the left → 6. (Edge reminder: if a prompt contains digit 9, check whether +1 becomes 0 or 10!)',
    ],
    answer: '6',
    takeaway: 'Write every transformed digit before sorting — rushing ascending vs descending or odd vs even ruins a free 1-mark question.',
  },

  // 30. r-words-ranking (6)
  'r-words-ranking:0': {
    title: 'Fixed-Order Index Extraction',
    prompt: 'Pick the 4th, 5th, 6th, and 10th letters of "UNIVERSITY" WITHOUT rearranging them.',
    steps: [
      'Number every letter straight on rough paper: 1=U, 2=N, 3=I, 4=V, 5=E, 6=R, 7=S, 8=I, 9=T, 10=Y.',
      'Read off the requested indexes in exact order: 4=V, 5=E, 6=R, 10=Y.',
      'Check whether it forms a real English word as-is: V-E-R-Y → VERY (no jumbling needed!).',
    ],
    answer: 'VERY',
    takeaway: 'Number every letter of the source word first so you never slip off by 1 index on repeated letters like I or R.',
  },
  'r-words-ranking:1': {
    title: 'Extreme-End Slot Anchor',
    prompt: 'In a 9-letter word, L is at position 9 and sits 4th to the right of T. Two letters sit between D and T. Find the only possible slots for D.',
    steps: [
      'Draw 9 numbered blanks: 1 _ 2 _ 3 _ 4 _ 5 _ 6 _ 7 _ 8 _ 9 _.',
      'Lock the extreme clue first: L sits in slot 9.',
      'Count 4 places left from 9 to place T: 9 − 4 = slot 5 (check: 5→6,7,8,9 = 4th right ✓).',
      'Leave exactly 2 blanks on either side of T(5): left gives slot 2 (3, 4 between); right gives slot 8 (6, 7 between).',
    ],
    answer: 'T = 5, L = 9, and D ∈ {2, 8}',
    takeaway: 'Anchor fixed extreme ends first to collapse millions of shuffles into just 2 tiny cases you can verify in seconds.',
  },
  'r-words-ranking:2': {
    title: 'Anagram Family Multiple-Word Trap',
    prompt: 'How many meaningful 4-letter English words can be formed using E, A, L, M once each? (Mark X if none, Y if more than one.)',
    steps: [
      'Find your first obvious word: M-E-A-L (MEAL). Do NOT stop yet!',
      'Rotate starting consonant M → L and test vowel slots: M-A-L-E (MALE) ✓.',
      'Rotate L to front and keep A–E spacing: L-A-M-E (LAME) ✓.',
      'Because 3 valid everyday English words exist (MEAL, MALE, LAME), pick the "more than one" code Y.',
    ],
    answer: '3 words (MEAL, MALE, LAME) → pick Y',
    takeaway: 'Never lock the first word you spot — always spend 8 seconds checking vowel flips for anagram twins so you don’t miss option Y!',
  },
  'r-words-ranking:3': {
    title: 'Single-Line Rank Formula',
    prompt: 'Ravi is 12th from the left end and 15th from the right end of a queue. How many total people are in the queue? (Verify the reverse check too.)',
    steps: [
      'Notice counting 12 from left and 15 from right both include Ravi, counting him TWICE.',
      'Subtract 1 once: Total = L + R − 1 = 12 + 15 − 1 = 26 students.',
      'Cross-check in reverse: if Total = 26 and Left = 12, Right = 26 − 12 + 1 = 15th ✓.',
    ],
    answer: '26 students',
    takeaway: 'Always subtract 1 when adding Left and Right ranks of the same person, and add 1 when solving back for a rank.',
  },
  'r-words-ranking:4': {
    title: 'Overlap Minimum Gap Check',
    prompt: 'In a row of 20 people, A is 14th from the left and B is 12th from the right. How many people sit between A and B?',
    steps: [
      'Test overlap condition: L + R = 14 + 12 = 26, which is ≥ Total + 2 (22) → overlap IS forced (distinct people)!',
      'Apply overlap gap formula: (L + R) − Total − 2 = 26 − 20 − 2 = 4.',
      'Verify with actual seat numbers from the left: A sits at seat 14; B sits at seat (20 − 12 + 1) = 9.',
      'Count seats strictly between 9 and 14: seats 10, 11, 12, 13 → exactly 4 people ✓!',
    ],
    answer: '4 people (overlap case)',
    takeaway: 'When L + R ≥ Total + 2, overlap puts both people past each other — subtract Total AND 2 (never forget the −2)!',
  },
  'r-words-ranking:5': {
    title: 'Only-X Height Slot Lock',
    prompt: 'Six friends P–U have different heights. "R is shorter than ONLY 2 people" and "S is taller than ONLY 2 people." Place R and S.',
    steps: [
      'Draw 6 descending height slots: 1 > 2 > 3 > 4 > 5 > 6 (slot 1 = tallest, slot 6 = shortest).',
      'Place R: "shorter than ONLY 2 people" puts exactly 2 people ahead (slots 1, 2) → R locks into slot 3.',
      'Place S: "taller than ONLY 2 people" puts exactly 2 people behind (slots 5, 6) → S locks into slot 4.',
      'Double-check: R is 3rd tallest (4th shortest), and S is immediately shorter than R (4th tallest / 3rd shortest).',
    ],
    answer: 'R = Slot 3 (3rd tallest),  S = Slot 4 (4th tallest)',
    takeaway: '"Shorter than only k" locks slot k+1 from the tallest end, while "taller than only k" locks slot k+1 from the shortest end.',
  },
};
