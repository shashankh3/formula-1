import { ConceptLesson } from './conceptsTypes';

/**
 * Reasoning — Complete Deep Master Lessons, Part 1 (Chapters 1–6:
 * Syllogism, Inequalities, Blood Relations, Directions, Coding & Alphabet, Word/Ranking).
 */
export const REASONING_CONCEPTS_PART_1: ConceptLesson[] = [
  {
    id: 'r-syllogism',
    subject: 'reasoning',
    unit: 'Core Logic',
    order: 1,
    title: 'Syllogism, "Only a Few" & Reverse',
    tagline: 'Master Venn circles, Only a Few, Possibilities & Reversed Coded Syllogisms',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Syllogism gives 3 to 5 guaranteed, fast marks in almost every Banking Prelims, RBI Grade A, and SBI PO Mains paper. Losing even 1 mark here from misreading "Only a few" or "Only" is unforgivable.',
    simpleIdea:
      'Rule #1 of Syllogism: throw away real-world facts! Even if the question says "All cats are tables", obey the circles blindly.\n\nTwo modern phrases decide 80% of Banking syllogisms:\n• "Only a few A are B" carries a DOUBLE meaning — it forces (1) Some A are B AND (2) Some A are permanently NOT B! That stops ALL of A from ever entering B, while B is still completely free to sit inside A!\n• "Only A are B" flips the order AND adds exclusivity — it means "All B are A", and B is locked inside A so NO other circle can ever touch B!',
    rules: [
      { heading: '1. Four Standard Statements', detail: 'All A are B (A completely inside B).   Some A are B (overlapping zone).   No A is B (strict wall separating A and B).   Some A are not B (at least a dot of A outside B).' },
      { heading: '2. "Only a Few A are B" (Double Rule!)', detail: 'Simultaneously means "Some A are B" AND "Some A are NOT B". So "All A being B is a possibility" = FALSE! Meanwhile "All B being A is a possibility" = TRUE!' },
      { heading: '3. "Only A are B" (Exclusive Ownership)', detail: 'Translates to "All B are A", AND B has a locked wall against every THIRD circle C (No B is C, unless C sits inside B — never!).' },
      { heading: '4. Definite vs Possibility Rules', detail: 'Definite conclusion: must remain TRUE in EVERY valid diagram you could draw.  Possibility conclusion: only needs ONE valid diagram that breaks zero rules! (If two circles have no "No" wall between them, positive possibility usually holds.)' },
      { heading: '5. Either–Or Complementary Pairs', detail: 'Check 3 conditions: (1) BOTH conclusions are false alone, (2) BOTH mention the exact same 2 elements, (3) one positive + one negative pair: (Some + No), (Some + Some Not), OR (All + Some Not). Note: "All + No" is NEVER Either–Or!' },
      { heading: '6. Same-Element Restatements', detail: 'If "Some A are B" is given directly, repeating "Some A are B" is treated carefully in exams — never invent negative links from purely positive statements!' },
      { heading: '7. Reversed Coded Syllogisms (SBI PO Mains!)', detail: 'Check symbol order FIRST! In "P@Q = Only a few Q are P", the SECOND letter (Q) comes FIRST when decoded! Decode every single statement onto rough paper before drawing circles.' },
      { heading: '8. Reverse Syllogism Elimination Hack', detail: 'Asked "which statements prove X?" — delete every option missing a required negative wall (if conclusion says "cannot be" / "no") OR putting a "No" wall right around a circle needed for a possibility!' },
    ],
    workedExample: {
      label: 'Example 1 · Reversed Coded Syllogism (SBI PO Mains)',
      problem: 'Code (REVERSED!): P@Q = Only a few Q are P; P#Q = All Q are P; P$Q = No Q is P. Statement: K@J # C$D ; K#B. Check: I. All D being J is a possibility. II. No J is K. III. Some D are not K.',
      steps: [
        'Decode right-to-left (Q first!): K@J → "Only a few J are K". J#C → "All C are J". C$D → "No D is C". K#B → "All B are K".',
        'I (All D being J possibility): D only has a "No" wall with C (inner part of J), NOT with the outer ring of J! So all D can sit cleanly inside J minus C → TRUE!',
        'II (No J is K): directly contradicts "Some J are K" (from Only a few J are K) → FALSE!',
        'III (Some D are not K): no negative link connects D and K anywhere → FALSE!',
      ],
      answer: 'Only I follows',
    },
    extraExamples: [
      {
        label: 'Example 2 · Reverse Syllogism (Goats & Birds)',
        problem: 'Which proves "I. Some Goats being Birds is a possibility" AND "II. Some Swans are Goats"?  A: All Goats are Swans; All Swans are Crows; No Crow is Bird.  B: All Goats are Swans; Some Goats are Crows; No Crow is Bird.',
        steps: [
          'Option A seals ALL Goats inside Swans inside Crows — and No Crow is Bird → ZERO Goats can ever touch Birds! Kills I immediately.',
          'Option B: "All Goats are Swans" proves II ("Some Swans are Goats"). Only SOME Goats are Crows (blocked from Birds), leaving the free Goats open to touch Birds → I TRUE!',
        ],
        answer: 'Only B',
      },
    ],
    shortcut: 'Whenever a Reverse Syllogism demands a negative conclusion ("All X can never be Y"), delete every option lacking "No" or "Only a few" in 1 second!',
    commonTrap: 'Thinking "Only a few A are B" blocks "All B can be A" (it only blocks All A!), or reading reversed coded symbols forward.',
    whenToSkip: 'Prelims Syllogism: ALWAYS clear in Round 1 (15–20s per Q). Mains 4-symbol reversed coded: decode carefully once (~40s) and bank the mark.',
    remember: '"Only a few A are B" caps A, NOT B.  "All + No" is NEVER Either–Or.',
  },
  {
    id: 'r-inequality',
    subject: 'reasoning',
    unit: 'Core Logic',
    order: 2,
    title: 'Inequalities, Bridges & Coded Signs',
    tagline: 'Open-gate priority, shortcut bridges & banking strict-vs-inclusive rules',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Inequalities is the highest accuracy-per-second chapter in all of Reasoning — 5 questions in under 60 seconds in Prelims, and coded bridge inequalities yield easy free marks in SBI PO Mains.',
    simpleIdea:
      'Picture every inequality symbol as a one-way traffic gate:\n• > lets you walk left → right (and < blocks you going left → right).\n• = is an open hallway allowing travel both ways.\n\nTo test whether P relates to S, just walk from P to S! If even ONE gate flips against your direction, the road collapses (no relation!). If all gates point your way, the strongest sign you stepped through wins.',
    rules: [
      { heading: '1. Sign Priority Ladder', detail: 'Strict (> or <)  >  Inclusive (≥ or ≤)  >  Equal (=). Even one strict sign anywhere along a valid path makes the final answer strict!' },
      { heading: '2. Opposite Signs = Broken Bridge', detail: 'Seeing (> then <) or (≥ then <) between endpoints means NO definite relationship (unless Type-2 Either–Or applies).' },
      { heading: '3. Either–Or Type 1 (Proven Inclusive ≥ or ≤)', detail: 'If the chain proves P ≥ S, then conclusion I (P > S) alone is FALSE, conclusion II (P = S) alone is FALSE — yet BOTH together form a valid "Either I or II"!' },
      { heading: '4. Either–Or Type 2 (Broken Path)', detail: 'If NO relation is proven between P and S, then Either–Or requires ALL THREE cases covered across the two conclusions: > , < , AND =! (e.g. "P > S" and "P ≤ S".)' },
      { heading: '5. Shortcut Bridges After Semicolon ";"', detail: 'Mains attaches a shortcut like "; H ≥ L" after a long broken chain! Always take the direct bridge instead of walking through broken middle letters.' },
      { heading: '6. Sacred Strict-Kills-Inclusive Rule (SBI/IBPS/RBI)', detail: 'If proven truth is strict V < T (equality impossible!), then "V ≤ T" is FALSE! Likewise, if proven truth is T ≥ L (could be equal!), then strict "T > L" is FALSE!' },
      { heading: '7. Coded Symbol Table Corner Hack', detail: 'For symbols like ?=<, ×==, β=≤, Ω=>, @=≥, jot the 5 tiny pairs in one corner of your scratchpad FIRST, then decode directly on screen.' },
    ],
    workedExample: {
      label: 'Example 1 · Shortcut Bridge & Strict-Kills-Inclusive (SBI Mains)',
      problem: 'Statement: T ≥ I = H > U < P ≤ V < L ; H ≥ L. Conclusions: I. T > L   II. V ≤ T   III. I ≥ L',
      steps: [
        'Skip the broken middle (U) and use the bridge H ≥ L: T ≥ I = H ≥ L.',
        'Check I (T > L): signs along T → L are ≥, =, ≥ (NO strict >) → proven T ≥ L, so strict T > L is FALSE!',
        'Check III (I ≥ L): I = H ≥ L → proven directly → TRUE!',
        'Check II (V ≤ T): follow V < L ≤ H = I ≤ T → because of strict V < L, strict V < T is proven! In banking exams, proven V < T kills V ≤ T → FALSE!',
      ],
      answer: 'Only III is true',
    },
    extraExamples: [
      {
        label: 'Example 2 · Either–Or Broken Path Check',
        problem: 'Statement: A > B < C = D. Conclusions: I. A > D   II. A ≤ D',
        steps: [
          'Between A and D, signs flip at B (> then <) → broken path (NO relation proven).',
          'Check coverage: I covers (>). II covers (< and =). Together all 3 cases (>, <, =) are covered!',
          'Both alone are false, same endpoints (A & D) → Either I or II follows!',
        ],
        answer: 'Either I or II follows',
      },
    ],
    shortcut: 'Read endpoints directly on screen without rewriting the whole chain unless there are 3+ semicolon fragments.',
    commonTrap: 'Calling V ≤ T true when strict V < T is proven, or forgetting Either–Or when P ≥ S splits into P > S and P = S.',
    whenToSkip: 'Never skip Inequalities — fastest, cleanest marks in the entire exam.',
    remember: '> beats ≥ beats =.  Proven ≥ kills strict >.  Proven < kills ≤.',
  },
  {
    id: 'r-blood-relations',
    subject: 'reasoning',
    unit: 'Core Logic',
    order: 3,
    title: 'Blood Relations & Coded Family Chains',
    tagline: 'Track Generation Levels + Gender (+/−) to destroy long coded chains',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Prelims gives 3 quick Blood Relation marks; SBI PO Mains upgrades them into dense 7-symbol coded chains asking "how many definite males?" or "which expression means X is grandmother of Y?". Without a clean symbol method, one missed gender ruins all 3 marks.',
    simpleIdea:
      'Never trace "father’s wife’s brother’s daughter" inside your head! Draw a tiny vertical family map using just two tags on every letter:\n• Gender: (+) for male, (−) for female, (?) if unknown.\n• Generation: +2 (grandparents), +1 (parents/aunts/uncles), 0 (self/siblings/cousins/spouse), −1 (children/nieces/nephews), −2 (grandchildren).\n\nUse double line (══) for married couples and single line (──) for siblings so you never mix a spouse with a brother or sister!',
    rules: [
      { heading: '1. 2-Second Gender Elimination Filter', detail: 'Asked "X is Grandmother of Y"? X MUST be female (−). Immediately cross out any option where X is followed by a male symbol (brother/father/son/husband)!' },
      { heading: '2. Generation Gap Filter', detail: 'Grandparent → +2; Parent/Uncle/Aunt → +1; Sibling/Spouse/Cousin → 0; Child/Nephew/Niece → −1; Grandchild → −2. Eliminate wrong-level options BEFORE drawing!' },
      { heading: '3. Hidden Spouse Deduction (Mains Favourite!)', detail: 'If "S is father (+) of T" AND "T is daughter of V", then V MUST be T’s MOTHER (−) and married to S! That locks V’s gender even when no symbol appears AFTER V!' },
      { heading: '4. Never Assume Gender From Names', detail: 'Words like "Kiran", "Sonu", or trailing letters at the end of a chain have UNKNOWN gender unless a parent/spouse/sibling symbol proves it.' },
      { heading: '5. Paternal vs Maternal & In-Laws', detail: 'Father’s side = Paternal (Uncle/Aunt/Grandparents). Mother’s side = Maternal. Spouse’s sibling OR sibling’s spouse = Brother-in-law / Sister-in-law.' },
      { heading: '6. Pointing-to-a-Photo Shortcut', detail: 'Start from "MY" and replace "My father’s only son" with "I / myself" (check speaker’s gender carefully — if the speaker is female, "my father’s only son" is her BROTHER!).' },
    ],
    workedExample: {
      label: 'Example 1 · Count Definite Males (SBI PO Mains)',
      problem: 'Code: ¥=mother, &=husband, €=sister, $=father, %=daughter. Definite MALE members in: "P ¥ Q & R € S $ T % V"?',
      steps: [
        'P ¥ Q → P(−) mother of Q.',
        'Q & R → Q(+) husband of R(−) (locks both Q male AND R female!).',
        'R € S → R(−) sister of S (S gender not yet known).',
        'S $ T → S(+) father of T (locks S male!).',
        'T % V → T(−) daughter of V. Because S is already T’s father(+), V MUST be T’s mother(−)!',
        'Count definite males (+): only Q and S → 2 males!',
      ],
      answer: '2 males',
    },
    extraExamples: [
      {
        label: 'Example 2 · Gender + Generation Filter for Grandmother',
        problem: 'Code: ¥=mother, #=brother, $=father, €=sister. Which means "X is grandmother of Y"?  (1) X # Z ¥ K $ L # Y   (2) Y # L $ K ¥ X € Z   (3) K # X ¥ Z # L $ Y',
        steps: [
          'Need X to be FEMALE (−) AND generation +2 above Y.',
          'Reject (1): "X # Z" makes X male (brother)!',
          'Reject (2): "Y # L $ K ¥ X" puts X TWO generations BELOW Y (−2)!',
          'Verify (3): X(−) mother of Z & L (+1), L(+) father of Y (+1) → total +2 and female ✓!',
        ],
        answer: '(3) K # X ¥ Z # L $ Y',
      },
    ],
    shortcut: 'Watch the word "of" and direction of the question: "How is A related to B?" asks what B calls A (always double-check you didn’t report B’s relation to A!).',
    commonTrap: 'Assuming "my father’s only son" means a female speaker herself (it means her brother!), or missing the hidden spouse gender lock on the final letter V.',
    whenToSkip: 'Always grab 3-symbol Prelims & Mains coded blood chains — only skip a sprawling 10-person family-plus-floor mega puzzle on Round 1.',
    remember: 'Write (+ / −) and Gen (+2, +1, 0, −1, −2) on every letter. Hidden parent = spouse!',
  },
  {
    id: 'r-direction-sense',
    subject: 'reasoning',
    unit: 'Core Logic',
    order: 4,
    title: 'Direction Sense, Coded Grids & Shadows',
    tagline: 'Instant (x, y) coordinates, coded offsets, South-facing turn flips & triplets',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Direction Sense yields 3 effortless marks in both Prelims and SBI PO Mains! Using (x, y) coordinates instead of crooked hand drawings eliminates scale errors ("did 6m go past 5m?") completely.',
    simpleIdea:
      'Put your starting anchor at (0, 0) on an imaginary graph sheet:\n• East = +x, West = −x\n• North = +y, South = −y\n\nEvery step just adds or subtracts from x or y! Opposite steps wipe each other out automatically (+5 East and −5 West = 0), and shortest distance is literally √(Δx² + Δy²) — almost always a clean 3-4-5, 6-8-10, or 5-12-13 triangle!',
    rules: [
      { heading: '1. Coded Offset Decoding (SBI PO Mains!)', detail: 'Read brackets carefully! If "A*B(18) = 8m N" (subtract 10m) or "A*nB = (n+3)m N", decode EVERY distance offset FIRST before adding to (x, y)!' },
      { heading: '2. Right / Left Turn Compass (Watch South!)', detail: 'Facing North: Left=West, Right=East.   Facing East: Left=North, Right=South.   Facing SOUTH: Left=EAST, Right=WEST (opposite of North!).   Facing West: Left=South, Right=North.' },
      { heading: '3. Opposite Cancellations', detail: 'Same line N+N adds. Opposite N & S cancels. E & W cancels! Saves sketching entirely.' },
      { heading: '4. "A with respect to B" Direction Formula', detail: 'Always stand AT the point right after "with respect to" (B) and look toward A! Compute (x_A − x_B, y_A − y_B): (+,+) NE | (−,+) NW | (+,−) SE | (−,−) SW.' },
      { heading: '5. Pythagoras Shortest-Distance Triplets', detail: '(3,4,5), (6,8,10), (5,12,13), (8,15,17), (7,24,25). Also watch √(Δx² + Δy²) when numbers don’t form integers.' },
      { heading: '6. Sunrise & Sunset Shadows', detail: 'Morning (Sunrise = Sun in East) → ALL shadows fall straight WEST!  Evening (Sunset = Sun in West) → ALL shadows fall straight EAST!  12 Noon → no shadow.' },
    ],
    workedExample: {
      label: 'Example 1 · Coded Offset Grid (SBI PO Mains)',
      problem: 'Code (subtract 10m): *=North, %=South, &=East, @=West. Given: M*N(16), O@P(32), N&O(36). Direction of M wrt P?',
      steps: [
        'Anchor P = (0, 0).',
        'O @ P (32m) → 32 − 10 = 22m West → O = (−22, 0).',
        'N & O (36m) → 36 − 10 = 26m East → N = (−22 + 26, 0) = (+4, 0).',
        'M * N (16m) → 16 − 10 = 6m North → M = (+4, +6).',
        'M − P = (+4 East, +6 North) → Northeast!',
      ],
      answer: 'Northeast',
    },
    extraExamples: [
      {
        label: 'Example 2 · Coded Turns + Start wrt End Trap',
        problem: 'Facing North at A: turn RIGHT 5 km to B, turn RIGHT 6 km to C, turn LEFT 8 km to D. Direction of START A wrt END D?',
        steps: [
          'A = (0, 0) facing North → turn Right (East) 5 → B = (5, 0).',
          'Facing East → turn Right (South) 6 → C = (5, −6).',
          'Facing South → turn LEFT (EAST, NOT West!) 8 → D = (13, −6).',
          'Stand AT D looking back at A: A − D = (−13 West, +6 North) → North-West!',
        ],
        answer: 'North-West',
      },
    ],
    shortcut: 'Watch for 1-step inverse statements in coded MCQs ("U % V" = V is N of U ≡ "V $ U" = U is S of V) — verify options against direct pairs before plotting 10 points!',
    commonTrap: 'Answering D wrt A (South-East) instead of A wrt D (North-West), or turning Left while facing South and going West instead of East.',
    whenToSkip: 'Always attempt Direction Sense in Round 1/2 — very high ROI and rarely ambiguous.',
    remember: 'East=+x, North=+y.  Facing South: Left = East.  Subtract coded offset FIRST.',
  },
  {
    id: 'r-coding-alphabet',
    subject: 'reasoning',
    unit: 'Coding & Order',
    order: 5,
    title: 'Coding–Decoding, Alphabet & Digit Ops',
    tagline: 'EJOTY, Sum-27 opposites, letter-pair counting & Chinese coding',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'alphabet-codes',
    whyItMatters:
      'Alphabet rank knowledge shows up everywhere — Coding–Decoding, Letter-Pair counting ("TRANSMISSION"), Odd-One-Out, Analogy, and Alphanumeric Series. If you still count A, B, C, D on your fingers, you lose 15 seconds on every single question.',
    simpleIdea:
      'Stop thinking of A–Z as letters — think of them as numbers 1 to 26! Memorizing just 5 anchor spots (E=5, J=10, O=15, T=20, Y=25) means you are never more than 2 steps away from ANY letter in the alphabet.\n\nAnd every letter has a secret twin from the reverse end (Z=1, Y=2, …, A=26): Forward Rank + Reverse Rank ALWAYS equals 27! So L (12) is opposite O (15) because 12 + 15 = 27.',
    rules: [
      { heading: '1. Fast Anchor Series', detail: 'EJOTY = 5, 10, 15, 20, 25.   CFILORUX (×3 table!) = 3, 6, 9, 12, 15, 18, 21, 24.' },
      { heading: '2. Complete Opposite Pairs (Sum = 27)', detail: 'A↔Z (AZad) | B↔Y (BoY) | C↔X (CruX) | D↔W (DeW) | E↔V (EVen) | F↔U (FUll) | G↔T (GT road) | H↔S (High School) | I↔R (Indian Railway) | J↔Q (Jungle Queen) | K↔P (Kanpur) | L↔O (LOve) | M↔N (MaN).' },
      { heading: '3. Letter-Pair Counting (e.g. TRANSMISSION)', detail: 'Convert EVERY letter into its rank number first! Count pairs moving BOTH forward (left→right) AND backward (right→left) — unless told "forward only" — where |rank₂ − rank₁| equals |pos₂ − pos₁|.' },
      { heading: '4. Substitution / Chinese Coding', detail: 'Never decode word-by-word! Pick two sentences sharing only ONE common word (or code) — instantly locks that pair. Eliminate locked words to finish the rest fast.' },
      { heading: '5. Conditional Symbol–Letter–Digit Coding (Mains)', detail: 'Read ALL 3–4 rules carefully (e.g. "If 1st element is vowel & last is odd digit, swap their codes") before picking any option — Mains hides the twist on the final condition!' },
      { heading: '6. Digit Operations', detail: 'Distinguish "ascending order" vs "descending", "odd digits +1 / even digits −1", and "2nd highest vs 2nd lowest" cleanly.' },
    ],
    workedExample: {
      label: 'Example 1 · Shift Rule + Reverse Rank',
      problem: 'If CLOUD is coded as FORXG, decode the shift rule and find the reverse rank of L.',
      steps: [
        'Write forward ranks: C(3), L(12), O(15), U(21), D(4).',
        'Compare target: F(6), O(15), R(18), X(24), G(7) → every single letter shifts +3!',
        'Reverse rank of L (12) = 27 − 12 = 15 (opposite letter O!).',
      ],
      answer: 'Shift +3 each; Reverse rank of L = 15 (O)',
    },
    extraExamples: [
      {
        label: 'Example 2 · Letter-Pair Counting With Numbers',
        problem: 'Count valid letter pairs (forward & backward) in "POCKET".',
        steps: [
          'Convert to numbers: P(16) O(15) C(3) K(11) E(5) T(20).',
          'Forward: start at 16 (17,18,19,20,21 → hits 20 at T! ✓). Check 15,3,11,5 → no other hit.',
          'Backward: 20, 5(6,7,8,9), 11(12,13,14), 3, 15(16 at P! ✓).',
          'Total pairs = 2: (P–T forward) and (O–P backward)!',
        ],
        answer: '2 pairs (P–T and O–P)',
      },
    ],
    shortcut: 'Wrap-around rule for alphabet shifts: past Z(26) wraps back to A(1) (subtract 26); below A(1) wraps back to Z(26) (add 26)!',
    commonTrap: 'Subtracting from 26 instead of 27 for reverse ranks, or forgetting backward letter pairs when "both forward and backward" is implied!',
    whenToSkip: 'Drill A–Z ranks in Cards until instant (<2s). Skip ugly unknown Mains matrix-code puzzles only if zero patterns appear after 40s.',
    remember: 'Opposite sum = 27.  EJOTY = 5-10-15-20-25.  Count pairs BOTH directions!',
  },
  {
    id: 'r-words-ranking',
    subject: 'reasoning',
    unit: 'Coding & Order',
    order: 6,
    title: 'Word Formation & Order / Ranking',
    tagline: 'Fixed-order checks, 9-letter extreme anchors & overlap ranking formulas',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'SBI PO Prelims and Mains feature 1–2 guaranteed Word Formation & Height/Rank questions per paper — easy solo marks if you watch out for "without jumbling" and option Y ("more than one word").',
    simpleIdea:
      'In Word Formation, always read whether jumbling is allowed! Sometimes 5 tricky lists simply test reading the exact letters in order (no rearranging!). When rearranging IS allowed, lock fixed extreme ends first (like L = slot 9) and notice vowel spacing.\n\nIn Ranking, imagine standing in a queue: counting from the front includes YOU, and counting from the back includes YOU again — so subtract 1 to avoid counting yourself twice!',
    rules: [
      { heading: '1. Without Jumbling vs Anagram', detail: 'Check "WITHOUT rearranging" first (e.g. UNIVERSITY [4,5,6,10] = VERY directly!). For anagrams, count vowels & double letters first (_ _ O _ _ O _ for PROCTOR!).' },
      { heading: '2. Extreme-End Anchor Method (Mains Word Puzzles)', detail: 'In a 9-letter puzzle, lock fixed slot clues first (L = 9 → T = 5 → D = 2 or 8), place adjacent blocks (E–N, C–A), and test BOTH cases to find the unique real English word!' },
      { heading: '3. Watch Options X (None) and Y (Multiple!)', detail: 'Never rush after finding ONE 4-letter word — quickly test common anagram twins (RATE/TEAR/TARE, MEAL/MALE/LAME, PALE/LEAP/PEAL, LIVE/EVIL/VILE) so you don’t miss "Y"!' },
      { heading: '4. Single-Line Ranking Formula', detail: 'Total = Left + Right − 1.   So Right = Total − Left + 1.' },
      { heading: '5. Between Two People (Max vs Min Overlap)', detail: 'Max (no overlap): Total − (L + R).   Min (overlap, possible only if L + R > Total): (L + R) − Total − 2! (Also check Total = L + R − 2 if adjacent overlap.)' },
      { heading: '6. Height / Weight Slot Chains', detail: 'Draw N empty slots in descending order (>). "Shorter than only 2" locks directly into slot 3 from left! "Not the tallest" puts a cross above slot 1.' },
    ],
    workedExample: {
      label: 'Example 1 · 9-Letter Extreme-End Anchor (SBI PO Mains)',
      problem: '2 letters sit between D & T. L is at pos 9 (4th right of T). I is imm left of D. E–N pair; 2nd I right of N (not adjacent). C–A pair. 4th letter from left?',
      steps: [
        'Lock right anchor: L = 9, 4th right of T → T = 5.',
        '2 letters between D & T → D = 2 OR D = 8.',
        'Test D = 8 (I = 7): leaves {1,2,3,4,6} → gives CAENTIIDL or ENCATIIDL (neither is a real English word!).',
        'Test D = 2 (I = 1): E–N at (3, 4), 2nd I at 6 (right of N, not adjacent!), C–A at (7, 8) → IDENTICAL!',
        '4th letter from left = N!',
      ],
      answer: 'N (IDENTICAL)',
    },
    extraExamples: [
      {
        label: 'Example 2 · Overlap Minimum Between Two Students',
        problem: 'In a row of 30 students, Aman is 20th from left and Bina is 18th from right. Find (a) min students between them (overlap).',
        steps: [
          'Check L + R = 20 + 18 = 38 > 30 → overlap IS possible!',
          'Apply Min formula: (L + R) − Total − 2 = 38 − 30 − 2 = 6 students between them!',
        ],
        answer: '6 students',
      },
    ],
    shortcut: 'Always write the word’s numbered letters (1=U, 2=N, 3=I…) straight on paper before picking indexes — zero miscounts!',
    commonTrap: 'Miscounting a letter index by 1 (e.g. swapping positions 4 and 5 of PRIORITY: 4=O, 5=R!), or forgetting "−2" in overlap between-count.',
    whenToSkip: 'Skip a Word Formation puzzle if your vocabulary feels uncertain between X (none) and a rare word — remember negative marking penalizes guessing!',
    remember: 'Total = L + R − 1.  Overlap gap = (L + R) − Total − 2.  Check X & Y carefully!',
  },
];
