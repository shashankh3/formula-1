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
      {
        heading: '1. Four Standard Statements',
        detail:
          'Every syllogism builds on four Venn relationships. "All A are B" nests A wholly inside B (making "Some B are A" automatically true, though NOT "All B are A"). "Some A are B" creates a shared overlap. "No A is B" places a strict wall between the two circles, meaning zero overlap in either direction. "Some A are not B" marks at least one dot inside A outside B.\n\nOn rough paper, draw the simplest non-overlapping diagram first and mark every "No" wall with a crossed line (A ──×── B) so you never accidentally drag a circle past it during possibility checks.',
      },
      {
        heading: '2. "Only a Few A are B" (Double Rule!)',
        detail:
          '"Only a few A are B" is a Banking favourite because it carries TWO mandatory facts at once: (1) Some A are B, AND (2) Some A are permanently NOT B. Intuitively, A has both a linked piece inside B and a locked dot outside B.\n\nMark both an overlap AND a crossed dot inside A pointing away from B. Because of that outside dot, "All A being B is a possibility" and "No A is B" are BOTH strictly false! Yet B has no locked dot outside A, so "All B being A is a possibility" and "Some B are not A (possibility)" remain true.',
      },
      {
        heading: '3. "Only A are B" (Exclusive Ownership)',
        detail:
          '"Only A are B" does two things: it flips the order to "All B are A", AND it seals B exclusively inside A. Think of B as a private room accessible only through A; no third circle C can ever share even a dot with B.\n\nWhen drawing, place B inside A and draw a heavy ring around B. Then every definite claim like "Some B are C" and every possibility like "Some B being C is a possibility" becomes FALSE, while "No B is C" becomes definitely TRUE. SBI Pre trap: this lock guards B alone, so A itself stays free to overlap C!',
      },
      {
        heading: '4. Definite vs Possibility Rules',
        detail:
          'A definite conclusion must stay TRUE in EVERY valid Venn diagram you could possibly draw — if even one legal redraw breaks it, mark it false. A possibility conclusion is the exact opposite: it needs just ONE legal diagram that breaks zero rules.\n\nTwo quick checks on rough paper: first, if two circles have no "No" wall separating them (directly or through a container), positive possibility usually holds. Second, RBI and SBI trap: if a conclusion is ALREADY definitely true, attaching "is a possibility" makes it FALSE because possibility requires uncertainty.',
      },
      {
        heading: '5. Either–Or Complementary Pairs',
        detail:
          'Two conclusions form an Either–Or pair in Banking exams (IBPS/SBI/RBI) when three checks all pass: (1) BOTH are individually false, (2) BOTH share the exact same two elements, and (3) they form a complementary positive + negative pair: (Some + No) or same-order (All + Some Not).\n\nEdge cases to watch in SBI/IBPS/RBI: "All + No" is NEVER Either–Or because partial overlap makes both false at once! "(Some + Some Not)" is REJECTED as Either–Or in Banking answer keys (mark Neither). For "Some + No", element order may flip, while for "All + Some Not", keep the SAME order ("All A are B" with "Some A are not B") so they cannot both turn false.',
      },
      {
        heading: '6. Same-Element Restatements',
        detail:
          'First, watch pure positive chains ("All" and "Some" only): because they contain ZERO "No" walls, you can legally overlap every circle on top of one another. Therefore, purely positive statements can NEVER yield a definite negative conclusion ("No A is C" or "Some A are not C") — though a negative possibility can still hold if not blocked.\n\nSecond, watch word-for-word restatements ("Some A are B" repeated verbatim). While "All A are B" → "Some A are B" is a valid derived conversion, check exact exam wording carefully before treating a verbatim repeat as a new conclusion.',
      },
      {
        heading: '7. Reversed Coded Syllogisms (SBI PO Mains!)',
        detail:
          'Mains disguises syllogisms using symbols like @, #, $, % — and often flips the reading order! For example, "P @ Q = Only a few Q are P" forces you to read the SECOND letter (Q) before the FIRST letter (P). Mix-and-match legends where two symbols read forward and two read backward are a classic SBI PO Mains trap.\n\nProcedure: before drawing a single circle, write each decoded English statement cleanly on rough paper line by line, double-checking every arrow direction. Spending 15 seconds decoding prevents losing all 2 marks from one flipped link.',
      },
      {
        heading: '8. Reverse Syllogism Elimination Hack',
        detail:
          'In Reverse Syllogism, conclusions are given on top and you must pick which set of 4–5 statements proves them. Drawing every option wastes 3 minutes — eliminate first instead!\n\nThree fast filters: (1) if a target demands a definite negative ("No X is Y" / "All X can never be Y"), delete every option lacking "No", "Some not", or "Only a few"; (2) if a target needs a possibility between X and Y, delete options placing a "No" wall between X and Y (or sealing X inside a circle blocked from Y); (3) draw only the 1–2 surviving options to verify every conclusion.',
      },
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
      {
        heading: '1. Sign Priority Ladder',
        detail:
          'Picture the inequality chain as a staircase going down or up: Strict (> or <) outranks Inclusive (≥ or ≤), which outranks Equal (=). As long as every gate faces the same direction while walking from start to end, even a single strict step drops you strictly below (or above) — you can never regain equality afterward!\n\nOn paper, read straight from the first endpoint to the second: if walking right-to-left, mentally flip each sign (> reads as <, ≥ reads as ≤). Collect the strongest sign you hit: that single symbol is your definite truth.',
      },
      {
        heading: '2. Opposite Signs = Broken Bridge',
        detail:
          'If you walk from P to R and encounter gates pointing in opposite directions — such as > followed by <, or ≥ followed by < — the path breaks immediately. Why? Because Q could be hugely above both P and R, making P > R, P = R, or P < R all completely possible!\n\nAlso watch the Mains symbol ≠ ("not equal"): it means either > OR <, splitting the road into two branches with no single definite direction. Stop scanning that path once signs flip and jump straight to checking Either–Or or another semicolon bridge.',
      },
      {
        heading: '3. Either–Or Type 1 (Proven Inclusive ≥ or ≤)',
        detail:
          'Suppose the statement proves P ≥ S (or P ≤ S). Because equality (=) is still alive, you cannot guarantee P > S alone, and you cannot guarantee P = S alone — both individual conclusions are FALSE. Yet mathematically, one of those two exact states MUST hold, so together they form "Either I or II follows".\n\nWatch the sneaky element-swap trap: if I says "P > S" and II says "S = P", flip II to "P = S" before checking! They still form a valid Either–Or pair. Only fail Type 1 if the elements differ or a strict sign (P > S) was already proven.',
      },
      {
        heading: '4. Either–Or Type 2 (Broken Path)',
        detail:
          'When opposite signs break the path between P and S, NO relation is proven, so any one of the three symbols (>, <, =) could be true. For Either–Or to hold, three checks must pass: (1) same two endpoints, (2) both conclusions false alone, and (3) together they cover ALL THREE cases (>, <, =) without overlapping on =.\n\nClean pairs include (P > S and P ≤ S), (P < S and P ≥ S), or (P ≥ S and P < S). Classic trap: "P > S" with "P < S" drops equality (=) so Neither follows! Also reject "P ≥ S" with "P ≤ S" in strict Banking keys because both turn true when P = S.',
      },
      {
        heading: '5. Shortcut Bridges After Semicolon ";"',
        detail:
          'In SBI PO Prelims and Mains, statements are broken into fragments separated by commas or semicolons — often with a sneaky direct bridge tacked onto the end (like "; H ≥ L") after an intentionally broken middle chain.\n\nProcedure: start from the first endpoint, spot every copy of that letter across ALL fragments (especially after semicolons), and hop through the cleanest common bridge letter to reach the target endpoint. Never conclude "no relation" until you have checked whether a semicolon fragment bypasses the broken middle!',
      },
      {
        heading: '6. Sacred Strict-Kills-Inclusive Rule (SBI/IBPS/RBI)',
        detail:
          'This is the #1 Banking Reasoning rule that trips up math-minded beginners! Suppose your chain proves strict V < T (equality is impossible). In school algebra, V < T might look compatible with V ≤ T — but in SBI, IBPS, and RBI Reasoning, "V ≤ T" asserts that equality remains possible, so strict V < T KILLS V ≤ T and makes it DEFINITELY FALSE!\n\nThe mirror rule holds too: if the chain proves inclusive T ≥ L (equality IS possible), then strict "T > L" is FALSE. Remember: the proven sign must match the conclusion’s strictness unless ≥ splits cleanly into an Either–Or pair.',
      },
      {
        heading: '7. Coded Symbol Table Corner Hack',
        detail:
          'Mains replaces >, <, ≥, ≤, = with symbols like Ω, β, @, ?, × — often defined in negative English ("A @ B means A is neither smaller nor equal to B" ⇒ A > B!). Never decode inside your head for all 5 questions; one misremembered symbol wipes out the whole set.\n\nProcedure: jot a tiny 5-row legend in one scratchpad corner FIRST: not smaller = ≥, not greater = ≤, neither smaller nor equal = >, neither greater nor equal = <, neither smaller nor greater = =. Then read each question’s endpoints straight through your corner key without rewriting whole sentences.',
      },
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
      {
        heading: '1. 2-Second Gender Elimination Filter',
        detail:
          'When a Mains MCQ asks "Which expression proves X is the Grandmother of Y?", draw zero trees at first — check X’s required gender! Grandmother, mother, sister, aunt, daughter, and wife all force X to be female (−).\n\nScan the symbol attached to X in each option and cross out every option that locks X as male (+) (father, brother, son, husband) or leaves X dangling at the end with no gender clue! Watch reverse-coded legends carefully ("A + B means B is father of A" puts the male tag on B, NOT A). Eliminating 3 options in 5 seconds saves huge Mains time.',
      },
      {
        heading: '2. Generation Gap Filter',
        detail:
          'Treat family relationships like floors in a building relative to Y (floor 0): grandparent = +2, parent/uncle/aunt = +1, sibling/spouse/cousin/in-law = 0, child/niece/nephew = −1, grandchild = −2.\n\nWalk through the surviving options summing only the vertical moves from X to Y (ignore sideways siblings/spouses = 0). If you need X to be Grandfather (+2) and an option totals +1 or −2, reject it immediately without sketching a diagram! Also verify the final option isn’t maternal when the question specifically demands paternal.',
      },
      {
        heading: '3. Hidden Spouse Deduction (Mains Favourite!)',
        detail:
          'SBI PO Mains loves placing a trailing letter with NO symbol after it and asking "How many definite males?" Beginners mark the final letter’s gender unknown — and fall straight into the trap!\n\nWhenever the chain says "S is father (+) of T" AND "T is daughter of V", T cannot have two fathers! So V MUST be T’s mother (−) and married to S (draw S(+) ══ V(−)). Similarly, "P is mother (−) of Q" plus "Q is son of R" locks R as father (+). Always check both parents of every child before finalizing your male/female count.',
      },
      {
        heading: '4. Never Assume Gender From Names',
        detail:
          'In Reasoning exams, names like "Kiran", "Sonu", "Asha", or "Rohan" never legally prove gender — only a direct relationship word or symbol does! Even gender-neutral labels like "sibling", "child", "cousin", "parent", and "only child" keep gender marked as (?) until another clue locks it.\n\nTrap alert: "Ram has only one daughter, Sita" locks Sita as female (−), NOT that Ram has no sons! Only "only child" closes the door on other siblings. Leave (?) on every unproven letter and answer "Cannot be determined" if the question depends on that missing tag.',
      },
      {
        heading: '5. Paternal vs Maternal & In-Laws',
        detail:
          'Split every extended link by parent side: Father’s side = Paternal (grandfather, grandmother, uncle = father’s brother, aunt = father’s sister); Mother’s side = Maternal (uncle = mother’s brother, aunt = mother’s sister).\n\nFor marriage links, draw double lines (══): "Brother-in-law" covers your spouse’s brother, sister’s husband, and spouse’s sister’s husband. "Nephew/Niece" covers a sibling’s or spouse’s sibling’s child. Always check the question direction twice: "How is A related to B?" asks what B calls A!',
      },
      {
        heading: '6. Pointing-to-a-Photo Shortcut',
        detail:
          'Pointing questions sound tangled only because they are spoken backwards from the end. Start right at the word "MY" (the speaker), put a dot for the speaker with their exact gender tag (+ or −), and build outward one "’s" possessive at a time on paper.\n\nClassic SSC & Prelims trap: "My father’s only son" equals "myself" ONLY if the speaker is male (+); if a woman says it, "her father’s only son" is her BROTHER! Same mirror rule for "my mother’s only daughter" (self if female, sister if male). Always check the speaker’s gender before collapsing "only son/daughter".',
      },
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
      {
        heading: '1. Coded Offset Decoding (SBI PO Mains!)',
        detail:
          'Mains turns simple direction grids into coded puzzles like "A * B (18) means A is (n − 10)m North of B" or "A *n B means A is (n + 3)m North of B". Why? To trap rushed candidates who plot the raw number 18 instead of 8, or swap A and B when a symbol flips order ("B is North of A").\n\nProcedure: rewrite the 4 symbol meanings + exact offset formula in one corner, decode EVERY bracketed distance FIRST, anchor the point mentioned most often at (0, 0), and update exact (x, y) coordinates one link at a time.',
      },
      {
        heading: '2. Right / Left Turn Compass (Watch South!)',
        detail:
          'Think of a clock face: a RIGHT turn always rotates 90° CLOCKWISE, and a LEFT turn always rotates 90° ANTICLOCKWISE — even for diagonal starts like North-East (90° Right = South-East, 90° Left = North-West)!\n\nCompass check for the four cardinal facings: North (Left=West, Right=East) | East (Left=North, Right=South) | South (Left=EAST, Right=WEST) | West (Left=South, Right=North). SBI Pre & SSC love South-facing turns because rushing students treat South’s left as West instead of East!',
      },
      {
        heading: '3. Opposite Cancellations',
        detail:
          'Instead of sketching crooked zigzag arrows where 6m looks shorter than 5m, tally movements into two buckets: North/South (Δy) and East/West (Δx). Same-direction steps add (5N + 3N = 8N); opposite directions cancel (10N and 6S = 4N; 4E and 4W = 0).\n\nImportant distinction: cancellation gives your net DISPLACEMENT (shortest position relative to the start), NOT the total distance walked. If a question asks "total distance covered", add every single step unconditionally without cancelling opposite moves!',
      },
      {
        heading: '4. "A with respect to B" Direction Formula',
        detail:
          'Read the phrase right after "with respect to" (wrt) — that second point (B) is where you physically STAND, and you look toward the first point (A)! Compute (Δx, Δy) = (x_A − x_B, y_A − y_B) to lock the exact direction instantly.\n\nQuadrant check: (+, +) = North-East | (−, +) = North-West | (+, −) = South-East | (−, −) = South-West. If one delta hits 0, stay straight on the axis: (0, +) = North, (0, −) = South, (+, 0) = East, (−, 0) = West. Classic trap: flipping A wrt B into B wrt A yields the exact opposite quadrant!',
      },
      {
        heading: '5. Pythagoras Shortest-Distance Triplets',
        detail:
          'After finding net (Δx, Δy), the straight-line ("shortest" or "crow’s flight") distance is √(Δx² + Δy²). Memorizing five core Pythagorean triplets lets you read the answer in 1 second: (3, 4, 5) | (6, 8, 10) | (5, 12, 13) | (8, 15, 17) | (7, 24, 25).\n\nAlways check scaled multiples too: (9, 12) is 3 × (3, 4) so hypotenuse = 15; (10, 24) is 2 × (5, 12) so hypotenuse = 26! If Δx and Δy do not match a triplet, leave it cleanly in simplified square-root form (like √50 = 5√2) and match the exact option.',
      },
      {
        heading: '6. Sunrise & Sunset Shadows',
        detail:
          'The sun dictates EVERY shadow’s compass direction regardless of where anyone stands! At Sunrise (sun in East), ALL shadows fall straight WEST. At Sunset (sun in West), ALL shadows fall straight EAST. At 12 Noon (overhead), there is NO shadow.\n\nMatch that fixed shadow direction to the named person’s hand: at Sunrise (shadow West), West sits to your LEFT facing North, and to your RIGHT facing South! Trap: verify WHOSE hand the prompt names — in "A’s shadow falls to B’s right", check B’s facing!',
      },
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
      {
        heading: '1. Fast Anchor Series',
        detail:
          'Stop reciting A–Z on your fingers — treat every letter as its fixed number 1–26 using two tiny anchor chains: EJOTY (5, 10, 15, 20, 25) and CFILORUX (the ×3 table: 3, 6, 9, 12, 15, 18, 21, 24). Because no letter sits more than 1–2 steps from an anchor, you can read any rank in under 1 second.\n\nFor alphabet shifts that cross the ends, use wrap-around arithmetic: going past Z(26) loops back to A(1) (subtract 26, so 28 = B); dropping below A(1) loops back to Z(26) (add 26, so −1 = Y). Check every letter in the word, not just the first!',
      },
      {
        heading: '2. Complete Opposite Pairs (Sum = 27)',
        detail:
          'Every letter has a mirror twin counted from Z backward (Z=1, Y=2, …, A=26). Why does Forward + Reverse always equal 27? Because counting 1st from front (A=1) and 26th from back adds to 27 — there are 26 letters plus 1 overlap count.\n\nComplete pair table: A↔Z (AZad) | B↔Y (BoY) | C↔X (CruX) | D↔W (DeW) | E↔V (EVen) | F↔U (FUll) | G↔T (GT road) | H↔S (High School) | I↔R (Indian Railway) | J↔Q (Jungle Queen) | K↔P (Kanpur) | L↔O (LOve) | M↔N (MaN). Classic SSC & Banking trap: subtracting from 26 instead of 27!',
      },
      {
        heading: '3. Letter-Pair Counting (e.g. TRANSMISSION)',
        detail:
          'A pair of letters is valid when the number of letters between them in the word equals the gap in the A–Z alphabet — meaning |rank₂ − rank₁| equals |pos₂ − pos₁|.\n\nZero-mistake procedure: write every letter’s numeric rank directly beneath it FIRST. Moving left-to-right (forward), start at each rank r and count upward r+1, r+2, r+3 along the slots — every match is 1 pair! Then repeat right-to-left (backward) unless told "forward only". Trap: stop at 26 (never wrap Z→A unless told!), and keep track of duplicate letters like two S’s carefully.',
      },
      {
        heading: '4. Substitution / Chinese Coding',
        detail:
          'In 3-to-4-sentence coded phrases ("red sky blue = la mo ti"), NEVER waste time translating word-by-word! Scan two sentences that share ONLY ONE common word — the unique common code word locks that pair instantly. Cross both out across all sentences so remaining words become singletons.\n\nEdge case: if two words always travel together in the exact same sentences (e.g. both appear only in Line 2), their codes cannot be separated! Answer with the "either/or" pair (like "mo or la") when asked for one of them, or check "Cannot be determined".',
      },
      {
        heading: '5. Conditional Symbol–Letter–Digit Coding (Mains)',
        detail:
          'Mains gives a lookup table of letters/digits/symbols plus 3–4 conditional rules (e.g. "If 1st element is a vowel and last is an odd digit, swap their codes" or "If a symbol is flanked by consonants, code both as ★").\n\nProcedure: check EVERY condition against the ORIGINAL question string first — never assume only Rule 1 fires, and never treat a symbol as a vowel, consonant, odd, or even! Watch the subtle phrasing difference between "interchange their codes" (swap) vs "both are coded as the code of the first" (duplicate), and re-verify the last condition!',
      },
      {
        heading: '6. Digit Operations',
        detail:
          'Easy 1-liner Banking Prelims questions test reading discipline more than math: transform digits first (e.g. "add 1 to odd digits, subtract 1 from even digits"), then arrange in ascending or descending order, then pick a specific rank or compute a sum/difference.\n\nTop 3 speed traps: (1) confusing "ascending" (low→high) with "descending" (high→low); (2) counting "2nd from left" instead of "2nd from right"; (3) checking the prompt’s edge instruction for digit 9 (+1) or 0 (−1) — some exams treat 0 as even or specify "replace 10 with 0" rather than keeping two digits.',
      },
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
          'Forward (count up left→right): 16→17,18,19,20,21 (none); 15→16..19 (none); 3→4,5 hits E(5) ✓; 11→12,13 (none); 5→6 (none).',
          'Backward (count up right→left): 20→21..25 (none); 5→6..9 (none); 11→12..14 (none); 3→4,5 (none); 15→16 hits P(16) ✓.',
          'Total pairs = 2: (C–E forward) and (O–P backward)!',
        ],
        answer: '2 pairs (C–E and O–P)',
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
      {
        heading: '1. Without Jumbling vs Anagram',
        detail:
          'First read the exact instruction: does it forbid rearranging ("in the same order / without jumbling") or allow rearranging into any meaningful English word? Write the source word with numbers straight above each letter (1=U, 2=N, 3=I…) so you never slip off by 1 index on letters like PRIORITY (4=O, 5=R).\n\nWhen rearranging IS allowed, spot vowels (A, E, I, O, U) and duplicate letters first to build a skeleton — common endings like -TION, -ER, -ED, -LY, -AL collapse 6–8 loose letters fast without random guessing.',
      },
      {
        heading: '2. Extreme-End Anchor Method (Mains Word Puzzles)',
        detail:
          'SBI PO Mains builds 9-letter word puzzles combining fixed positions, gaps, and adjacent pairs (like "E–N together, C–A together"). Do NOT try shuffling all 9 letters at once — lock the most extreme fixed clue first (for example, L = slot 9, which immediately forces T = slot 5).\n\nOnce fixed anchors sit in numbered slots 1–9, only 1–2 slots remain possible for the gap clue (Case 1 vs Case 2). Test each mini-case with the adjacent pairs, reject any layout that forms gibberish, and confirm the unique real English word before answering!',
      },
      {
        heading: '3. Watch Options X (None) and Y (Multiple!)',
        detail:
          'Banking Word Formation questions almost always assign "X" if NO meaningful word can be formed and "Y" if MORE than one word can be formed. Stopping the moment you spot ONE word (like MEAL) is the #1 way students donate an easy mark!\n\nBefore marking a letter of the word, spend 8 extra seconds testing standard anagram families: rotate the first letter and flip the vowel/consonant pair (RATE / TEAR / TARE, MEAL / MALE / LAME, PALE / LEAP / PEAL, LIVE / EVIL / VILE). Also remember: proper nouns, slang, and rare archaic spellings do not count!',
      },
      {
        heading: '4. Single-Line Ranking Formula',
        detail:
          'Stand mentally in a single queue: counting from the Left end counts everyone ahead plus YOU, and counting from the Right end counts everyone behind plus YOU again. Because YOU got counted twice, subtract 1 to find the true length: Total = Left + Right − 1.\n\nRearrange cleanly to solve any missing value: Right = Total − Left + 1, and Left = Total − Right + 1. Watch "ahead of" vs "position": if 11 people sit ahead of Ravi, Ravi’s rank from the front is 12th (NOT 11th)! Always convert "between/before/after" counts into ranks first.',
      },
      {
        heading: '5. Between Two People (Max vs Min Overlap)',
        detail:
          'Given Total, A’s Left rank (L), and B’s Right rank (R), people between them obey two cases. Non-overlap (maximum gap): A stays left of B, so Between = Total − (L + R), valid when L + R ≤ Total. Overlap (minimum gap): A crosses past B, counting both A and B plus the gap twice, so Between = (L + R) − Total − 2!\n\nCrucial validity check for two distinct people: overlap is possible ONLY when L + R ≥ Total + 2 (if L + R = Total + 1, both land on the exact same seat; if L + R = Total + 2, they stand adjacent with 0 between them!).',
      },
      {
        heading: '6. Height / Weight Slot Chains',
        detail:
          'For ranking 5–7 people by height, weight, age, or marks, immediately draw N empty descending slots separated by > signs (_ > _ > _ > _ > _). Fixed phrasing drops directly into exact slots — read carefully!\n\n"R is shorter than ONLY 2 people" means exactly 2 sit taller, locking R into slot 3 from the left! Mirror trap: "S is taller than ONLY 2 people" locks S into the 3rd slot from the RIGHT (slot N − 2). Cross out banned candidates above a slot ("P is not the tallest" puts ×P above slot 1) until every remaining person snaps in cleanly.',
      },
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
