import type { ConceptMasteryGuide } from './conceptMasteryTypes';

/**
 * Reasoning mastery enrichment (Chapters 25–36):
 * Intuitive everyday hooks, zero-error logic methods, slow-vs-fast comparisons,
 * and 4-step decision blueprints for all 12 Reasoning chapters.
 */
export const CONCEPT_MASTERY_REASONING: Record<string, ConceptMasteryGuide> = {
  'r-syllogism': {
    intuitiveHook:
      'Picture Venn circles as fenced pastures. "Only a few A are B" means A has one foot INSIDE B and one foot permanently CHAINED outside B — so all of A can never squeeze into B, while B is still totally free to hop inside A!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: '100-50 Fast Sanity Cross-Check',
      coreTrick:
        'After sketching your simplest Venn circles, quickly sanity-check negative conclusions with the positive-chain rule: if two circles connect ONLY through "All" / "Some" with zero "No" wall, NO definite negative conclusion can ever survive!',
      whenToUse:
        'Double-checking tricky Banking "Only a few", "Only", and Reverse Syllogism options.',
      quickSteps: [
        'Draw "Only a few A are B" with BOTH an overlap AND a crossed dot inside A.',
        'Lock "Only A are B" by drawing a heavy sealed fence around B (All B are A; no C touches B).',
        'Possibility = 1 legal diagram works · Definite = ALL legal diagrams must hold.',
      ],
    },
    comparison: {
      samplePrompt: 'Reverse Syllogism: prove "Some X cannot be Y". Check A (All X are Z; Some Z are Y) vs B (All X are Z; No Z is Y).',
      normalSec: '~55s',
      normalWay: [
        'Draws full Venn diagrams for Option A, Option B, Option C, Option D one by one.',
        'Re-checks each possible overlap across all 4 options slowly.',
      ],
      smartSec: '~6s',
      smartWay: [
        'Target is a definite NEGATIVE ("cannot be") → delete Option A instantly (all positive!).',
        'Option B locks X inside Z, and No Z is Y → X inherits the wall → proves target!',
      ],
      answer: 'Only B proves it (A killed in 1s)',
      whyFaster: 'Negative-wall elimination deletes 2–3 wrong options before you lift your pen.',
    },
    mentalBlueprint: [
      { label: 'Decode Reversed Keys', hint: 'Underline P@Q = "Q … P" first' },
      { label: 'Mark Double Locks', hint: 'Only a few → overlap + outside dot' },
      { label: 'Check Either–Or', hint: 'Same terms, both false, no All+No!' },
      { label: 'Wall Rule Filter', hint: 'Positive statements ≠ definite negative' },
    ],
  },
  'r-inequality': {
    intuitiveHook:
      'Think of every inequality sign as a one-way turnstile gate: > lets you walk right, < blocks you going right, and = is an open doorway both ways. One single flipped gate crashes the entire road!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Open-Door Eye Scan & Corner Legend',
      coreTrick:
        'Never rewrite long statements on rough paper! Place your eyes on endpoint 1 and glide toward endpoint 2 checking gate direction. On coded Mains sets, jot a tiny 5-symbol key in the corner once and scan straight off the screen.',
      whenToUse:
        'All direct, semicolon-bridged, and coded Inequalities in Prelims & SBI PO Mains.',
      quickSteps: [
        'Walk from Start → End; walking backward flips > to < and ≥ to ≤.',
        'Strongest aligned gate wins (> beats ≥ beats =); any flip = broken bridge.',
        'Remember strict kills inclusive in Banking: proven V < T makes V ≤ T FALSE!',
      ],
    },
    comparison: {
      samplePrompt: 'T ≥ I = H > U < P ≤ V < L ; H ≥ L.  Test: I. T > L   II. V ≤ T   III. I ≥ L',
      normalSec: '~42s',
      normalWay: [
        'Rewrites the full broken chain into two lines on scratch paper.',
        'Stalls on U < P and misses the semicolon bridge H ≥ L.',
        'Mistakenly marks V ≤ T true because V < T is true.',
      ],
      smartSec: '~9s',
      smartWay: [
        'Jump straight across bridge H ≥ L → T ≥ I = H ≥ L.',
        'T ≥ L proven (kills strict I. T > L); III. I ≥ L is TRUE!',
        'V < L ≤ H = I ≤ T proves strict V < T → kills inclusive II. V ≤ T!',
      ],
      answer: 'Only III is true',
      whyFaster: 'Spotting the semicolon bridge bypasses the entire broken middle segment.',
    },
    mentalBlueprint: [
      { label: 'Spot Bridges First', hint: 'Scan after ";" before calling broken' },
      { label: 'Priority Ladder', hint: '> beats ≥ beats = along aligned path' },
      { label: 'Strict Kills Inclusive', hint: 'Proven < kills ≤ · Proven ≥ kills >' },
      { label: 'Check Either–Or', hint: 'Same endpoints covering >, <, = cleanly' },
    ],
  },
  'r-blood-relations': {
    intuitiveHook:
      'Think of a family tree like floors of an apartment building: grandparents on floor +2, parents on +1, you/siblings/spouse on 0, kids on −1, grandkids on −2. Tag every person (+) or (−) — never guess gender from a name!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Gender + Floor Filter (Skip Drawing!)',
      coreTrick:
        'When an MCQ asks "which option makes X grandmother of Y?", don’t sketch 5 family trees! Filter first for X = female (−), then add vertical floor moves (+2). That deletes 3–4 wrong options in 5 seconds flat.',
      whenToUse:
        'All coded expression selection MCQs and long "count definite males" Mains chains.',
      quickSteps: [
        'Draw (+) male, (−) female, (?) unknown, ══ couple, ── sibling.',
        'Scan BOTH parents of every child to catch hidden spouse genders (e.g. V).',
        'Double-check question ask: "How is A related to B?" = what B calls A.',
      ],
    },
    comparison: {
      samplePrompt: 'Which means "X is grandmother of Y"?  (1) X # Z ¥ K $ L  (2) Y # L $ K ¥ X  (3) X ¥ Z $ Y  (#=bro, $=father, ¥=mother)',
      normalSec: '~70s',
      normalWay: [
        'Draws full vertical family tree for Option (1), then (2), then (3) slowly.',
      ],
      smartSec: '~8s',
      smartWay: [
        'Need X = female (−) AND floor +2 above Y.',
        '(1) "X # Z" makes X male → OUT!  (2) X is floor −2 below Y → OUT!',
        'Verify (3): X(−) mother of Z(+) (+1), Z father of Y (+1) = +2 female ✓!',
      ],
      answer: 'Option (3): X ¥ Z $ Y',
      whyFaster: 'Gender and generation filters eliminate impossible trees instantly without sketching.',
    },
    mentalBlueprint: [
      { label: 'Tag Gender First', hint: '(+) male · (−) female · never assume names' },
      { label: 'Sum Floor Moves', hint: 'GP=+2 · Parent=+1 · Sib/Spouse=0 · Child=−1' },
      { label: 'Catch Hidden Spouse', hint: '2 parents + 1 child locks both genders' },
      { label: 'Check "A to B" Dir', hint: 'Answer what B calls A (not reversed!)' },
    ],
  },
  'r-direction-sense': {
    intuitiveHook:
      'Skip crooked pencil zig-zags! Drop the starting point at (0, 0) on an invisible compass grid: North/South fight each other vertically (N − S), East/West fight horizontally (E − W) — and the straight shortcut is always Pythagoras!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'NESW Cancel & Shadow Rule',
      coreTrick:
        'List total meters moved N, S, E, W; cancel opposites (N−S and E−W) to leave just two tiny legs (x, y). Match classic triplets (3-4-5, 6-8-10, 5-12-13) immediately! For shadows: Morning sun = East (shadow West); Evening sun = West (shadow East).',
      whenToUse:
        'Long multi-turn distance walks, coded Mains direction offsets, and sunrise/sunset shadow puzzles.',
      quickSteps: [
        'Facing South flips Left ↔ Right (Left = EAST, Right = WEST).',
        'Reduce all steps to net (ΔE/W, ΔN/S) instead of drawing messy overlapping lines.',
        'Stand AT the anchor after "with respect to" before reading the final direction.',
      ],
    },
    comparison: {
      samplePrompt: 'Walk 10m N, 6m E, 2m S, 0m W (plus coded shadow check). Shortest distance from start?',
      normalSec: '~40s',
      normalWay: [
        'Draws lines carefully on paper, connects start to end diagonally, guesses grid height.',
        'Computes √(64 + 36) = √100 = 10m after re-measuring sides.',
      ],
      smartSec: '~6s',
      smartWay: [
        'Cancel opposites: N − S = 10 − 2 = 8m North; E = 6m East.',
        'Spot triplet (6, 8) → instant hypotenuse = 10m (North-East)!',
      ],
      answer: '10m North-East',
      whyFaster: 'Cancelling N/S and E/W avoids crooked sketches and pops straight into a Pythagoras triplet.',
    },
    mentalBlueprint: [
      { label: 'Flip South L/R', hint: 'Facing South: Left = East · Right = West' },
      { label: 'Cancel Opposites', hint: 'Net Δy = N − S · Net Δx = E − W' },
      { label: 'Snap Triplets', hint: '(3,4)→5 · (6,8)→10 · (5,12)→13 · (8,15)→17' },
      { label: 'Anchor Reference', hint: 'Stand AT the point after "w.r.t."' },
    ],
  },
  'r-coding-alphabet': {
    intuitiveHook:
      'Think of the alphabet as a row of 26 locker numbers: EJOTY (5·10·15·20·25) gives you instant landmarks, and every letter’s mirror partner (A↔Z, B↔Y, L↔O) always adds up to exactly 27!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Common-Word Intersect (Chinese Coding)',
      coreTrick:
        'In multi-line Chinese coding, NEVER decode line 1 from top to bottom! Scan for a word appearing in two lines with zero other shared words — its unique matching code jumps right out. For letter shifts, turn every letter to 1–26 numbers first.',
      whenToUse:
        'Forward/reverse ranks, letter-pair counts ("TRANSMISSION"), and conditional Mains coding.',
      quickSteps: [
        'Anchor forward ranks with EJOTY; mirror rank = 27 − forward rank.',
        'Count letter pairs BOTH forward & backward unless the stem restricts direction.',
        'Check conditional rules (vowel start + odd digit end) right before selecting.',
      ],
    },
    comparison: {
      samplePrompt: 'Code for "CAT" → "XZG". Find code for "DOG" using mirror logic.',
      normalSec: '~35s',
      normalWay: [
        'Writes out A–Z forward AND Z–A backward on rough sheet every single question.',
      ],
      smartSec: '~5s',
      smartWay: [
        'Spot Sum-27 mirror: C(3)+X(24)=27, A(1)+Z(26)=27, T(20)+G(7)=27.',
        'DOG = (4, 15, 7) → subtract from 27: 27−4 = 23 (W), 27−15 = 12 (L), 27−7 = 20 (T) → WLT!',
      ],
      answer: 'WLT',
      whyFaster: 'EJOTY + Sum-27 finds mirror letters mentally without writing 52 alphabet letters.',
    },
    mentalBlueprint: [
      { label: 'EJOTY Landmarks', hint: 'E=5 · J=10 · O=15 · T=20 · Y=25' },
      { label: 'Mirror = 27 − r', hint: 'A↔Z · L↔O · M↔N · C↔X · D↔W' },
      { label: 'Pair Both Ways', hint: 'Count L→R and R→L unless told otherwise' },
      { label: 'Single-Word Cross', hint: 'Intersect lines sharing 1 exact word' },
    ],
  },
  'r-words-ranking': {
    intuitiveHook:
      'Think of Ranking like counting chairs in a cinema: if you are 7th from the left AND 5th from the right, you got counted TWICE — so subtract 1 (7 + 5 − 1 = 11 chairs!). For anagrams, anchor the extreme end first.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Total vs Sum Overlap Check',
      coreTrick:
        'Test overlap in 1 second: if (L + R) ≤ Total, people stand normally apart (Between = Total − (L + R)). If (L + R) > Total + 1, they CROSS OVER (Between = (L + R) − Total − 2). Note: (L + R) = Total + 1 means the same person! Never guess Overlap vs Simple!',
      whenToUse:
        'Row/rank questions, minimum-total overlap traps, and Mains word-jumble/anagram checks.',
      quickSteps: [
        'Single person: Total = L + R − 1 (always subtract the double count!).',
        'Two people overlapping: Mid = (L + R) − Total − 2 (subtract both themselves!).',
        'Word puzzles: number source letters 1, 2, 3… and pause 3s to check for a 2nd anagram!',
      ],
    },
    comparison: {
      samplePrompt: 'In a row of 20, A is 14th from left and B is 12th from right. How many sit BETWEEN them?',
      normalSec: '~38s',
      normalWay: [
        'Draws 20 little stick figures/ticks, counts 14 right, counts 12 left, risks off-by-1 error.',
      ],
      smartSec: '~4s',
      smartWay: [
        'Check L + R = 14 + 12 = 26 > 21 (Total + 1) → OVERLAP case!',
        'Between = (L + R) − Total − 2 = 26 − 20 − 2 = 4 people!',
      ],
      answer: '4 people',
      whyFaster: 'The L + R vs Total check handles overlap cleanly with zero stick-figure drawing.',
    },
    mentalBlueprint: [
      { label: 'Single Seat Formula', hint: 'Total = L + R − 1 (drop double count)' },
      { label: 'Compare L+R vs T', hint: '≤ T: simple · > T+1: overlap (−2!)' },
      { label: 'Number Word Letters', hint: 'Label 1,2,3… to avoid index swaps' },
      { label: 'Check Twin Anagrams', hint: 'Pause 3s: RATE/TEAR/TARE triggers Y!' },
    ],
  },
  'r-seating-puzzles': {
    intuitiveHook:
      'Think of a circular table like a rubber band — snip it open into a straight "Thread" line so left and right sit side-by-side cleanly! And the second a clue splits into two options, draw Case 1 & Case 2 side-by-side — never erase!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Thread Method + 4-Step Funnel',
      coreTrick:
        'Attack puzzles in strict order: (1) Definite anchors first, (2) Wide fixed-gap clues next, (3) Mark forbidden slots as "×A" outside, (4) Branch 2 parallel lines the instant a clue splits. Remember: "who/which" hugs the NEAREST person; "and/but/while" jumps back to the FIRST!',
      whenToUse:
        'Circular/square/linear seating, floor/box puzzles, and Mains multi-variable scheduling.',
      quickSteps: [
        'Facing Center: Left = CW, Right = ACW (Outward flips both!).',
        '"2 floors between" means gap = 3 (|A − B| = 3), never 2.',
        'Hard cap: 2.5 min per Prelims 5-Q puzzle; sweep standalone Qs first in Mains!',
      ],
    },
    comparison: {
      samplePrompt: '8 seats facing center: A is 2nd left of B, who is 3rd right of C. Where is A relative to C?',
      normalSec: '~55s',
      normalWay: [
        'Draws a messy circle, misreads "who" as referring to A, erases twice, loses track of CW/ACW.',
      ],
      smartSec: '~10s',
      smartWay: [
        'Snip into Thread 1..8 (Left = +1→, Right = ←−1). Put C at slot 1.',
        '"who" = B (nearest) → 3rd right of 1 wraps back (1 → 8 → 7 → 6) = slot 6.',
        'A is 2nd left of B (+2: 6 → 7 → 8) = slot 8, which is 1 step right of C (slot 1)!',
      ],
      answer: 'A sits 1st right of C',
      whyFaster: 'Straight-line slots + pronoun lock prevent CW/ACW confusion and erasing.',
    },
    mentalBlueprint: [
      { label: 'Tag Arrows First', hint: 'Center: L=CW, R=ACW · Out: flip both!' },
      { label: 'Lock Grammar Links', hint: '"Who"=nearest B · "And"=first A' },
      { label: 'Branch Parallel Cases', hint: 'Never erase — draw Case 1 | Case 2' },
      { label: 'Protect Your Clock', hint: 'Cap Prelims 2.5m · Mains Round 2!' },
    ],
  },
  'r-input-output-ds': {
    intuitiveHook:
      'Watching a librarian sort messy books step-by-step confuses everyone — jump straight to the finished shelf (FINAL step) first to see the rule immediately! Then use 1-letter initials so tracing takes a fraction of the ink.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Final-Step Reverse Trace & Sealed DS',
      coreTrick:
        'Write only the FIRST letter of each word (c, a, d) beside numbers (42, 19, 64), and watch for FREE auto-placed items that cost 0 steps! In Reasoning DS, keep I and II in sealed boxes — two valid orderings always equal NOT sufficient.',
      whenToUse:
        'All SBI PO Mains & RBI Grade A Machine Input–Output and Reasoning Data Sufficiency sets.',
      quickSteps: [
        'Inspect FINAL step first (A→Z? Even/Odd? Digit math?).',
        'Check Input → Step I to count 1 vs 2 elements locked per step.',
        'Watch auto-skip: an item already in its final slot spends ZERO steps!',
      ],
    },
    comparison: {
      samplePrompt: 'Input: cat 42 apple 19 dog 64 → Step I: apple cat 42 19 dog 64 → Final: apple 19 cat 42 dog 64.',
      normalSec: '~70s',
      normalWay: [
        'Writes full words "apple", "cat", "dog" on every single step line, wasting 45 seconds rewriting.',
      ],
      smartSec: '~12s',
      smartWay: [
        'Jump straight to Final → alternating A→Z words & ascending numbers!',
        'Use initials: c 42 a 19 d 64 → a pulls left first (1 item/step).',
      ],
      answer: 'Alternating A→Z words & asc. numbers (1 shift/step)',
      whyFaster: 'Reading Final first + 1-letter shorthand cuts writing time by 70%.',
    },
    mentalBlueprint: [
      { label: 'Read FINAL First', hint: 'Destination exposes the sorting rule' },
      { label: '1-Letter Shorthand', hint: 'Write a, c, d instead of full words' },
      { label: 'Watch Auto-Skips', hint: 'Already in place = 0 steps spent!' },
      { label: 'Sealed DS Boxes', hint: '2 valid orderings = NOT sufficient' },
    ],
  },
  'r-critical-reasoning': {
    intuitiveHook:
      'Think of Critical Reasoning like a strict courtroom lawyer: you are ONLY allowed to use words written in the paragraph! Extreme promises ("all", "only", "never", "solely") and outside trivia lose the case every single time.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Negation Test + Scope-Word Microscope',
      coreTrick:
        'Test Assumptions by flipping them to their exact opposite — if the author’s statement collapses, it IS implicit! For Inferences and Causes, circle scope words (NEW vs EXISTING, Buyer vs User, Intent vs Result, Mixed vs All) — distractors almost always swap one quiet word.',
      whenToUse:
        'SBI PO Mains (8–12 quick marks!) & RBI Grade A standalone Assumption / Inference / Cause sets.',
      quickSteps: [
        'Cross out extreme words ("all", "only", "never", "completely", "solely").',
        'Negate Assumption options to test if the stem falls apart.',
        'Cause = the raw problem (fraud jumped 5×) · Effect = policy/committee reaction.',
      ],
    },
    comparison: {
      samplePrompt: 'State mandates rainwater harvesting in ALL NEW buildings. Implicit: I. Groundwater worries planners. II. Existing buildings penalized.',
      normalSec: '~55s',
      normalWay: [
        'Overthinks real-world city laws and wonders whether existing buildings eventually get fined too.',
      ],
      smartSec: '~12s',
      smartWay: [
        'Negate I: "Groundwater does NOT worry planners" → mandate makes zero sense → I IMPLICIT ✓!',
        'Scope word check on II: stem says "NEW buildings", II swaps to "EXISTING" → FALSE!',
      ],
      answer: 'Only I is implicit',
      whyFaster: 'Negation + scope-word matching turns fuzzy reading into binary courtroom checks.',
    },
    mentalBlueprint: [
      { label: 'Kill Extreme Words', hint: 'Drop all, only, never, solely, completely' },
      { label: 'Negation Test', hint: 'Flip assumption; if stem dies → VALID' },
      { label: 'Check Scope Swaps', hint: 'NEW vs OLD · Buyer vs User · Intent vs Result' },
      { label: 'Re-Read Negatives', hint: 'Underline CANNOT / NOT / WEAKENS twice' },
    ],
  },
  'r-series-analogy-odd': {
    intuitiveHook:
      'Think of alphanumeric counting like two people walking toward each other or away: Opposite directions (L + R) ADD distance, Same directions (L + L or R + R) SUBTRACT — and you ALWAYS count from the side named LAST!',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Template Brackets & Chunk Factoring',
      coreTrick:
        'Before scanning a messy symbol string, write a tiny 3-slot bracket like [Consonant][Vowel][Digit] and tick only the center character once. For repeated letter blanks (a_bc_), count TOTAL slots including blanks and factor (12→3×4, 16→4×4, 20→4×5).',
      whenToUse:
        'Alphanumeric row sprints, Preceded/Followed counts, Analogy, Odd One Out & blank series.',
      quickSteps: [
        'Opposite (L+R) → ADD · Same (L+L / R+R) → SUBTRACT · anchor LAST side named.',
        'Preceded = immediately LEFT · Followed = immediately RIGHT.',
        'Odd One Out: confirm ONE clean rule uniting ALL 3 other options (watch 51, 57, 87, 91!).',
      ],
    },
    comparison: {
      samplePrompt: '22-char string: find 5th to the LEFT of 9th from the RIGHT end.',
      normalSec: '~28s',
      normalWay: [
        'Counts 9 from right with finger, loses place, then counts 5 left slowly.',
      ],
      smartSec: '~3s',
      smartWay: [
        'Opposite sides (L & R) → ADD: 9 + 5 = 14.',
        'Anchor to LAST side ("from RIGHT") → 14th from the right!',
      ],
      answer: '14th from the right',
      whyFaster: 'Adding once replaces two slow finger counts across a long string.',
    },
    mentalBlueprint: [
      { label: 'Opp ADD · Same SUB', hint: 'Anchor strictly to LAST side named' },
      { label: 'Draw 3-Slot Filter', hint: '[Before] [Target] [After] before scanning' },
      { label: 'Factor Blank Length', hint: '12→3×4 · 15→3×5 · 16→4×4 · 20→4×5' },
      { label: 'Trap Composites', hint: '51, 57, 87, 91, 119 are NOT prime!' },
    ],
  },
  'r-clocks-calendars': {
    intuitiveHook:
      'Clocks and Calendars run on just two tiny leftovers: the minute hand gains 5.5° every minute (so angle = |30H − 5.5M|), and calendars repeat every 7 days (so only the remainder mod 7 ever shifts a weekday!).',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Mental 5.5M Split & Knuckle Mod-7',
      coreTrick:
        'Compute 5.5M instantly as "5M + half of M" (e.g. 5.5 × 20 = 100 + 10 = 110). For calendars, skip adding 31+30+31 — replace every month immediately with 3 (31d), 2 (30d), or 0/1 (Feb) and drop 7s continuously!',
      whenToUse:
        'Clock angles, mirror times (11:60 − time), leap-century checks & weekday jumps.',
      quickSteps: [
        'Angle = |30H − (5M + M/2)|; if > 180°, subtract from 360° for smaller angle.',
        'Mirror time: subtract from 11:60 (or 23:60 for 12:XX).',
        'Century leap check: must divide by 400 (1900 ✗ · 2000 ✓); check if Feb 29 is inside range!',
      ],
    },
    comparison: {
      samplePrompt: 'Smaller angle between clock hands at 8:20?',
      normalSec: '~38s',
      normalWay: [
        'Computes hour hand 8×30 + (20/60)×30 = 250° and minute hand 20×6 = 120° separately.',
        'Subtracts 250 − 120 = 130°.',
      ],
      smartSec: '~5s',
      smartWay: [
        '30 × 8 = 240  |  5.5 × 20 = (5×20) + (20÷2) = 100 + 10 = 110.',
        '|240 − 110| = 130° (≤180° already!).',
      ],
      answer: '130°',
      whyFaster: 'Splitting 5.5M into 5M + M/2 finishes the entire angle in one mental subtraction.',
    },
    mentalBlueprint: [
      { label: '5.5M = 5M + M/2', hint: 'If angle > 180°, do 360° − angle' },
      { label: '11:60 Mirror Rule', hint: 'Use 23:60 when hour = 12' },
      { label: 'Century Leap Check', hint: '÷400 only (1900 is NOT leap!)' },
      { label: 'Drop 7s Continuously', hint: '31d=+3 · 30d=+2 · Feb=0 (or +1 leap)' },
    ],
  },
  'r-nonverbal-cubes-venn': {
    intuitiveHook:
      'Never try twisting painted cubes or dice around in your head! Spin two matching dice faces clockwise to pair opposites, and plug side count n into the 4 painted-cube cut formulas (sanity check: they MUST sum to n³!).',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Clockwise Spin & n³ Sanity Lock',
      coreTrick:
        'For dice sharing 1 common number, write both clockwise sequences stacked vertically — paired columns are guaranteed opposites! For painted cubes, lock 3-face = 8 (corners), 2-face = 12(n−2), 1-face = 6(n−2)², 0-face = (n−2)³.',
      whenToUse:
        'SSC CGL & state exams: dice opposites, painted cube cuts, counting squares & Venn wording.',
      quickSteps: [
        '1 common dice face → list both CW from it; matching positions = opposites.',
        'Painted cubes → verify 8 + 12(n−2) + 6(n−2)² + (n−2)³ = n³; cuts = 3(n−1).',
        'Square n×n grid = 1² + 2² + … + n² (3×3 = 14 squares, NOT 9!).',
      ],
    },
    comparison: {
      samplePrompt: 'A painted cube is cut into 64 equal small cubes. How many have (a) 2 faces painted, (b) 0 faces painted?',
      normalSec: '~65s',
      normalWay: [
        'Draws a 3D 4×4×4 cube, tries manually counting edge & hidden inner cubes, misses corners.',
      ],
      smartSec: '~6s',
      smartWay: [
        'n³ = 64 → n = 4 → (n − 2) = 2.',
        '2-face (edges) = 12 × 2 = 24  |  0-face (core) = 2³ = 8.',
        'Sanity sum: 8 (3-face) + 24 (2-face) + 24 (1-face) + 8 (0-face) = 64 ✓!',
      ],
      answer: '2-face = 24, 0-face = 8',
      whyFaster: 'Formula + n³ sanity sum guarantees 100% accuracy without drawing 3D boxes.',
    },
    mentalBlueprint: [
      { label: 'Spin Dice Clockwise', hint: 'Stack CW from common face → opposites' },
      { label: 'Mirror vs Water Flip', hint: 'Mirror = L↔R · Water = Top↔Bottom' },
      { label: '4 Cube Formulas', hint: 'Check sum equals n³ · Cuts = 3(n−1)' },
      { label: 'Venn "ONLY" Guard', hint: 'Separate "Only A" from "A and B"' },
    ],
  },
};
