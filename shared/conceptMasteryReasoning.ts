import type { ConceptMasteryGuide } from './conceptMasteryTypes';

/**
 * Reasoning mastery enrichment (Chapters 25–36):
 * Intuitive everyday hooks, zero-error logic methods, crystal-clear
 * Slow-vs-Smart comparisons (zero skipped reasoning!), and 4-step blueprints.
 */
export const CONCEPT_MASTERY_REASONING: Record<string, ConceptMasteryGuide> = {
  'r-syllogism': {
    intuitiveHook:
      '"Only a few A are B" means TWO things: some A are B, AND some A are definitely NOT B. So all of A can never fit inside B — though all of B can still fit inside A.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Venn + No-Wall Sanity Cross-Check',
      coreTrick:
        'After sketching your simplest Venn circles, sanity-check any definite negative conclusion with the "No-wall" rule: if two circles connect ONLY through positive statements ("All" / "Some") with zero "No" wall, NO definite negative conclusion can ever survive!',
      whenToUse:
        'Double-checking tricky Banking "Only a few", "Only", and Reverse Syllogism options.',
      quickSteps: [
        'Draw "Only a few A are B" with BOTH an overlap AND a crossed dot inside A.',
        'Lock "Only A are B" with a sealed fence around B (all B are inside A; nothing else touches B).',
        'Possibility = 1 legal diagram works · Definite = ALL legal diagrams must hold.',
      ],
    },
    comparison: {
      samplePrompt: 'Prove "Some X cannot be Y". Check Option A (All X are Z; Some Z are Y) vs Option B (All X are Z; No Z is Y).',
      normalSec: '~55s',
      normalWay: [
        'Draws full Venn diagrams for Option A, B, C, and D one by one.',
        'Re-checks every possible overlap across all 4 options slowly.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Spot the negative target: "Some X cannot be Y" is a definite NEGATIVE statement — you need a "No" wall to prove it.',
        'Eliminate Option A immediately: Both sentences ("All", "Some") are positive — you could draw all circles overlapping together, so no negative conclusion is guaranteed!',
        'Verify Option B: X sits completely inside Z, and there is a hard "No" wall between Z and Y — so X cannot touch Y either (even more than needed: NO X is Y, which guarantees Some X cannot be Y!).',
      ],
      answer: 'Only Option B proves it (A ruled out in 1s)',
      whyFaster:
        'Checking for a "No" wall deletes all-positive wrong options before you even draw a circle!',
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
      'Read each symbol as a direction: ">" lets you go left to right, "<" goes right to left, and "=" works both ways. If even one sign flips against your path, there is no definite relation.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Quick Eye Scan & Corner Key',
      coreTrick:
        'Do not rewrite long statements. Follow the chain with your eyes from the first letter to the second, checking sign directions (> beats ≥ beats =). For coded sets, write a tiny 5-symbol key in the corner once and scan straight from the screen.',
      whenToUse:
        'All direct, semicolon-bridged, and coded Inequalities in Prelims & SBI PO Mains.',
      quickSteps: [
        'Move Start → End; walking right-to-left flips > to < and ≥ to ≤.',
        'Strongest same-direction sign wins (> beats ≥ beats =); any opposite flip breaks the chain.',
        'Strict beats inclusive: if V < T is proven true, Banking exams mark V ≤ T as FALSE.',
      ],
    },
    comparison: {
      samplePrompt: 'T ≥ I = H > U < P ≤ V < L ; H ≥ L.  Test: I. T > L   II. V ≤ T   III. I ≥ L',
      normalSec: '~42s',
      normalWay: [
        'Rewrites the whole broken chain on scratch paper.',
        'Gets stuck at "U < P" and overlooks the semicolon bridge "H ≥ L".',
        'Mistakenly marks V ≤ T true because V < T is true.',
      ],
      smartSec: '~9s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Jump via the semicolon bridge: Combine the left part with "H ≥ L" to get a clean chain: T ≥ I = H ≥ L.',
        'Test I (T > L): Every sign between T and L is ≥ or = (no strict >), so T could EQUAL L → I is FALSE.',
        'Test III (I ≥ L): Walking I = H ≥ L gives I ≥ L directly → III is TRUE!',
        'Test II (V ≤ T): Chain V < L ≤ H = I ≤ T has a strict "<", proving V < T strictly. Because V can NEVER equal T, inclusive "V ≤ T" is FALSE in Banking exams!',
      ],
      answer: 'Only III is true',
      whyFaster:
        'Spotting the semicolon bridge skips the entire broken middle segment U < P ≤ V!',
    },
    mentalBlueprint: [
      { label: 'Spot Bridges First', hint: 'Scan after ";" before calling broken' },
      { label: 'Priority Ladder', hint: '> beats ≥ beats = along aligned path' },
      { label: 'Strict Beats Inclusive', hint: 'Proven < kills ≤ · Proven ≥ kills >' },
      { label: 'Check Either–Or', hint: 'Same endpoints covering >, <, = cleanly' },
    ],
  },
  'r-blood-relations': {
    intuitiveHook:
      'Think of a family tree as levels: grandparents (+2), parents (+1), you/siblings/spouse (0), children (−1), grandchildren (−2). Mark everyone (+) male, (−) female, or (?) unknown — never guess gender from a name.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Gender + Floor Filter (Skip Drawing!)',
      coreTrick:
        'When an MCQ asks "which option makes X grandmother of Y?", don’t sketch 5 family trees! Filter first for X = female (−), then add vertical generation moves (+2 for grandmother). That deletes 3–4 wrong options in 5 seconds flat.',
      whenToUse:
        'All coded expression selection MCQs and long "count definite males" Mains chains.',
      quickSteps: [
        'Use clean tags: (+) male, (−) female, (?) unknown, ══ couple, ── sibling.',
        'Check BOTH parents of every child to catch a hidden spouse gender.',
        'Read the final ask carefully: "How is A related to B?" means "What does B call A?"',
      ],
    },
    comparison: {
      samplePrompt: 'Which means "X is grandmother of Y"?  (1) X # Z ¥ K $ L  (2) Y # L $ K ¥ X  (3) X ¥ Z $ Y  (#=brother, $=father, ¥=mother)',
      normalSec: '~70s',
      normalWay: [
        'Draws full vertical family tree for Option (1), then (2), then (3) slowly.',
      ],
      smartSec: '~8s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Set the 2 targets: "X is grandmother of Y" means (a) X MUST be female (−), and (b) X sits 2 levels (+2) above Y.',
        'Eliminate (1): "X # Z" says X is Z’s brother, so X is male (+) → OUT in 1 second!',
        'Eliminate (2): Reading left-to-right from Y, brother (0) + father (+1) + mother (+1) puts Y 2 levels ABOVE X (so X is −2, a grandchild!) → OUT!',
        'Verify (3): X is mother of Z (female, +1), Z is father of Y (+1). Total = female at +2 above Y → MATCH!',
      ],
      answer: 'Option (3): X ¥ Z $ Y',
      whyFaster:
        'Checking gender and level count removes impossible options instantly with zero drawing!',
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
      'Put the start at (0, 0) instead of guessing lengths by hand: subtract North − South for vertical distance and East − West for horizontal distance, then use Pythagoras for the straight-line distance.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'NESW Cancel & Shadow Rule',
      coreTrick:
        'List total meters moved N, S, E, W; cancel opposites (N − S and E − W) to leave just two tiny legs (x, y). Match classic triplets (3-4-5, 6-8-10, 5-12-13) immediately! For shadows: Morning sun = East (shadow West); Evening sun = West (shadow East).',
      whenToUse:
        'Long multi-turn distance walks, coded Mains direction offsets, and sunrise/sunset shadow puzzles.',
      quickSteps: [
        'Facing South flips Left ↔ Right (Left = EAST, Right = WEST).',
        'Cancel opposites into net (ΔE/W, ΔN/S) instead of drawing messy overlapping lines.',
        'Stand AT the point named after "with respect to" before reading the final direction.',
      ],
    },
    comparison: {
      samplePrompt: 'Walk 10 m North, then 6 m East, then 2 m South. Find the shortest distance and direction from start.',
      normalSec: '~40s',
      normalWay: [
        'Draws lines carefully on paper, connects start to end diagonally, guesses grid height.',
        'Re-measures sides before calculating √(64 + 36) = √100 = 10 m.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Cancel North vs South: Going 10 m North then 2 m South leaves net 10 − 2 = 8 m North.',
        'Check East vs West: 6 m East and 0 m West leaves net 6 m East.',
        'Straight-line distance (Pythagoras): √(6² + 8²) = √(36 + 64) = √100 = 10 m (it is simply 2× the famous 3-4-5 triangle!).',
        'Direction from start: Up (North) + Right (East) = North-East.',
      ],
      answer: '10 m North-East',
      whyFaster:
        'Cancelling opposite directions removes crooked hand sketches and drops straight into a 3-4-5 triangle!',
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
      'Treat A–Z as numbers 1 to 26: memorize EJOTY (5·10·15·20·25) to find any letter fast, and remember opposite letters (A↔Z, B↔Y, L↔O) always add up to 27.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Common-Word Intersect (Chinese Coding)',
      coreTrick:
        'In multi-line Chinese coding, NEVER decode line 1 from top to bottom! Scan for a word appearing in two lines with zero other shared words — its unique matching code jumps right out. For letter shifts, turn every letter to 1–26 numbers first.',
      whenToUse:
        'Forward/reverse ranks, letter-pair counts ("TRANSMISSION"), and conditional Mains coding.',
      quickSteps: [
        'Anchor forward ranks with EJOTY (5, 10, 15, 20, 25); mirror letter = 27 − forward rank.',
        'Count letter pairs BOTH forward & backward unless the question limits the direction.',
        'Re-check any conditional rule (vowel start + odd digit end) right before marking.',
      ],
    },
    comparison: {
      samplePrompt: 'If "CAT" is coded as "XZG", find the code for "DOG" using the same mirror rule.',
      normalSec: '~35s',
      normalWay: [
        'Writes out A–Z forward AND Z–A backward on rough paper for every single question.',
      ],
      smartSec: '~5s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Check why CAT → XZG (sum = 27 rule): C(3) + X(24) = 27, A(1) + Z(26) = 27, T(20) + G(7) = 27. Each letter swaps to its mirror partner!',
        'Find DOG numbers using EJOTY: D = 4 (just before E=5), O = 15, G = 7 (2 after E=5).',
        'Subtract each from 27: 27 − 4 = 23 (W, 2 before Y=25); 27 − 15 = 12 (L, 2 after J=10); 27 − 7 = 20 (T).',
      ],
      answer: 'WLT',
      whyFaster:
        'EJOTY + (27 − position) finds mirror letters in your head without writing 52 alphabet letters!',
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
      'If you are 7th from the left AND 5th from the right, you got counted twice — so subtract 1: 7 + 5 − 1 = 11 people total. For word puzzles, lock the most fixed end letter first.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Total vs Sum Overlap Check',
      coreTrick:
        'Test overlap in 1 second: if (L + R) ≤ Total, they stand normally apart (Between = Total − (L + R)). If (L + R) > Total + 1, they CROSS OVER each other (Between = (L + R) − Total − 2, subtracting A and B who were counted twice!). And if L + R = Total + 1, both clues point to the exact same person.',
      whenToUse:
        'Row/rank questions, minimum-total overlap traps, and Mains word-jumble/anagram checks.',
      quickSteps: [
        'Single person: Total = L + R − 1 (subtract yourself once for the double count).',
        'Two people crossing over: Between = (L + R) − Total − 2 (subtract both A and B).',
        'Word puzzles: number source letters 1, 2, 3… and check for a 2nd anagram (RATE/TEAR/TARE)!',
      ],
    },
    comparison: {
      samplePrompt: 'In a row of 20 people, A is 14th from left and B is 12th from right. How many sit BETWEEN them?',
      normalSec: '~38s',
      normalWay: [
        'Draws 20 little stick figures/ticks, counts 14 from the left, 12 from the right, and risks an off-by-1 error.',
      ],
      smartSec: '~4s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Spot the overlap: L + R = 14 + 12 = 26, which is bigger than 20 (the whole row!) — so A walked past B!',
        'See why we subtract Total: 26 − 20 = 6 extra counts come from the overlap zone (which holds A, B, AND everyone between them!).',
        'Subtract 2 (for A and B themselves): 6 − 2 = 4 people sitting strictly BETWEEN A and B! (Quick check: B is seat 9 from left, A is seat 14 → seats 10, 11, 12, 13 = 4 people ✓)',
      ],
      answer: '4 people',
      whyFaster:
        'No stick-figure drawing needed — just check how far L + R spills past Total, then drop A and B!',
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
      'Draw a circle as a straight numbered row (1 to N, wrapping N back to 1) so left and right are easy to read. When a clue allows 2 options, write Case 1 and Case 2 side-by-side instead of erasing.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Thread Method + 4-Step Funnel',
      coreTrick:
        'Attack puzzles in strict order: (1) Definite anchors first, (2) Wide fixed-gap clues next, (3) Mark forbidden slots as "×A" outside, (4) Branch 2 parallel lines the instant a clue splits. Remember: "who/which" hugs the NEAREST person; "and/but/while" jumps back to the FIRST!',
      whenToUse:
        'Circular/square/linear seating, floor/box puzzles, and Mains multi-variable scheduling.',
      quickSteps: [
        'Facing Center: Left = Clockwise (+1 →), Right = Anti-clockwise (← −1). Outward flips both!',
        '"2 floors between A and B" means their floor numbers differ by 3 (|A − B| = 3), never 2.',
        'Hard cap: 2.5 min per Prelims 5-Q puzzle; sweep standalone Qs first in Mains!',
      ],
    },
    comparison: {
      samplePrompt: '8 seats facing center: A is 2nd left of B, who is 3rd right of C. Where is A relative to C?',
      normalSec: '~55s',
      normalWay: [
        'Draws a messy circle, misreads "who" as referring to A, erases twice, loses track of clockwise/anti-clockwise.',
      ],
      smartSec: '~10s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Open the circle into a row: Write slots 1 – 2 – 3 – 4 – 5 – 6 – 7 – 8 (wrap-around: 8 connects right back to 1). Facing center, Left moves right (+1 →) and Right moves left (← −1).',
        'Lock "who" = B (the nearest name): Put C at slot 1. Move 3 steps to the RIGHT (wrapping backward: 1 → 8 → 7 → 6) → B sits at slot 6.',
        'Place A (2nd left of B): From slot 6, move 2 steps LEFT (+2: 6 → 7 → 8) → A sits at slot 8.',
        'Read A relative to C: Slot 8 is 1 step to the RIGHT (← −1) of C (slot 1)!',
      ],
      answer: 'A sits 1st right of C',
      whyFaster:
        'Straight-line numbered slots + knowing "who" points to B eliminates CW/ACW confusion and erasing.',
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
      'In Machine Input–Output, read the FINAL step first — it shows the finished sorting rule straight away. Then write only the first letter of each word (a, c, d) to trace steps quickly.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Final-Step Reverse Trace & Sealed DS',
      coreTrick:
        'Write only the FIRST letter of each word (c, a, d) beside numbers (42, 19, 64), and watch for FREE auto-placed items that cost 0 steps! In Reasoning DS, keep I and II in sealed boxes — two valid orderings always equal NOT sufficient.',
      whenToUse:
        'All SBI PO Mains & RBI Grade A Machine Input–Output and Reasoning Data Sufficiency sets.',
      quickSteps: [
        'Inspect the FINAL step first (A→Z? Even/Odd? Digit math?).',
        'Compare Input → Step I to count whether 1 or 2 items get placed per step.',
        'Watch auto-placement: an item already sitting in its final spot uses ZERO steps!',
      ],
    },
    comparison: {
      samplePrompt: 'Input: cat 42 apple 19 dog 64 → Step I: apple cat 42 19 dog 64 → Final: apple 19 cat 42 dog 64.',
      normalSec: '~70s',
      normalWay: [
        'Rewrites full words "apple", "cat", "dog" on every single step line, wasting 45 seconds just copying letters.',
      ],
      smartSec: '~12s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Jump straight to the FINAL step: "apple 19 cat 42 dog 64" alternates word (A→Z: apple, cat, dog) and number (smallest→largest: 19, 42, 64).',
        'Rewrite using 1-letter shorthand: Input becomes "c 42 a 19 d 64".',
        'Compare Input → Step I: Only "a" moved to the front ("a c 42 19 d 64") — so the machine shifts just 1 item per step!',
      ],
      answer: 'Alternating A→Z words & ascending numbers (1 shift/step)',
      whyFaster:
        'Reading the Final step first exposes the rule immediately, and 1-letter shorthand cuts writing by 70%!',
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
      'Only trust what is actually written in the passage! Wrong options usually sneak in extreme words ("all", "only", "never", "solely") or outside facts not stated anywhere in the text.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Negation Test & Exact-Word Check',
      coreTrick:
        'Test an Assumption by flipping it to its opposite — if the statement stops making sense, the assumption is valid. For Inferences and Causes, compare exact wording (NEW vs EXISTING, Buyer vs User, Intent vs Result, Mixed vs All) because wrong options quietly swap one word.',
      whenToUse:
        'SBI PO Mains (8–12 quick marks!) & RBI Grade A standalone Assumption / Inference / Cause sets.',
      quickSteps: [
        'Watch out for extreme words ("all", "only", "never", "completely", "solely").',
        'Flip an Assumption to its opposite: if the original statement falls apart, the assumption is VALID.',
        'Cause = the raw problem (e.g., fraud jumped 5×) · Effect = the reaction (policy / committee).',
      ],
    },
    comparison: {
      samplePrompt: 'State mandates rainwater harvesting in ALL NEW buildings. Implicit: I. Groundwater worries planners. II. Existing buildings penalized.',
      normalSec: '~55s',
      normalWay: [
        'Overthinks real-world city laws and wonders whether existing buildings might eventually get fined too.',
      ],
      smartSec: '~12s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Negation Test on I: Flip I to "Groundwater does NOT worry planners." If that were true, forcing rainwater harvesting makes no sense! So I IS implicit ✓.',
        'Exact-Word Check on II: The passage says "NEW buildings" only. Option II quietly swaps in "EXISTING buildings" and adds penalties (never mentioned!) → II is FALSE.',
      ],
      answer: 'Only I is implicit',
      whyFaster:
        'Flipping assumptions and checking for swapped scope words removes personal guesswork!',
    },
    mentalBlueprint: [
      { label: 'Drop Extreme Words', hint: 'Drop all, only, never, solely, completely' },
      { label: 'Negation Test', hint: 'Flip assumption; if stem dies → VALID' },
      { label: 'Check Scope Swaps', hint: 'NEW vs OLD · Buyer vs User · Intent vs Result' },
      { label: 'Re-Read Negatives', hint: 'Underline CANNOT / NOT / WEAKENS twice' },
    ],
  },
  'r-series-analogy-odd': {
    intuitiveHook:
      'For position questions like "5th left of 9th from the right": opposite sides (L + R) ADD (9 + 5 = 14); same sides (L + L or R + R) SUBTRACT. Always count from the side named LAST.',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Template Brackets & Chunk Factoring',
      coreTrick:
        'Before scanning a messy symbol string, write a tiny 3-slot bracket like [Consonant][Vowel][Digit] and tick only the center character once. For repeated letter blanks (a_bc_), count TOTAL slots including blanks and factor (12 → 3×4, 16 → 4×4, 20 → 4×5).',
      whenToUse:
        'Alphanumeric row sprints, Preceded/Followed counts, Analogy, Odd One Out & blank series.',
      quickSteps: [
        'Opposite sides (L + R) → ADD · Same sides (L + L / R + R) → SUBTRACT · Count from the LAST side named.',
        'Preceded by = immediately LEFT · Followed by = immediately RIGHT.',
        'Odd One Out: confirm ONE clean rule uniting ALL 3 other options (watch 51, 57, 87, 91 — not prime!).',
      ],
    },
    comparison: {
      samplePrompt: 'In a 22-character string, find the 5th character to the LEFT of the 9th from the RIGHT end.',
      normalSec: '~28s',
      normalWay: [
        'Counts 9 from the right with a finger, loses track of the spot, then slowly counts 5 to the left.',
      ],
      smartSec: '~3s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Spot the two directions: "LEFT" and "RIGHT" are opposite sides — so moving left goes even FURTHER from the right end!',
        'Add the steps: 9 + 5 = 14.',
        'Keep the LAST side named ("from the RIGHT end") → count straight to the 14th character from the right once!',
      ],
      answer: '14th from the right',
      whyFaster:
        'One mental addition replaces two slow finger counts across a long string.',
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
      'Two quick rules cover Clocks and Calendars: the minute hand gains 5.5° per minute (so angle = |30H − 5.5M|), and weekdays repeat every 7 days (so only the remainder after dividing by 7 matters).',
    companionMethod: {
      badge: 'Zero-Error Logic',
      methodName: 'Mental 5.5M Split & Knuckle Mod-7',
      coreTrick:
        'Where does 5.5M come from? Minute hand moves 6°/min while hour hand moves 0.5°/min — gap changes by 5.5°/min! Compute 5.5M fast as "5M + half of M" (e.g., 5.5 × 20 = 100 + 10 = 110). For calendars, replace every month with 3 (31d), 2 (30d), or 0/1 (Feb) and drop 7s continuously!',
      whenToUse:
        'Clock angles, mirror times (11:60 − time), leap-century checks & weekday jumps.',
      quickSteps: [
        'Angle = |30H − (5M + M/2)|; if over 180°, subtract from 360° for the smaller angle.',
        'Mirror time: subtract from 11:60 (or 23:60 when hour = 12).',
        'Century leap check: must divide by 400 (1900 ✗ · 2000 ✓); verify Feb 29 sits inside your date gap!',
      ],
    },
    comparison: {
      samplePrompt: 'What is the smaller angle between the clock hands at 8:20?',
      normalSec: '~38s',
      normalWay: [
        'Finds hour hand: 8 × 30° + (20/60) × 30° = 240° + 10° = 250°.',
        'Finds minute hand: 20 × 6° = 120°.',
        'Subtracts 250° − 120° = 130°.',
      ],
      smartSec: '~5s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Hour part (each hour mark = 360° ÷ 12 = 30°): 30 × 8 = 240°.',
        'Minute part (5.5 × M = 5M + half of M): 5 × 20 = 100, plus half of 20 = 10 → 110°.',
        'Subtract & check ≤ 180°: |240° − 110°| = 130° (already smaller than 180°!).',
      ],
      answer: '130°',
      whyFaster:
        'Splitting 5.5M into (5M + M/2) finishes the entire angle in one quick mental subtraction!',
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
        'For dice sharing 1 common number, write both clockwise lists stacked vertically — matching columns are guaranteed opposites! For painted cubes, remember peeling 1 outer layer off BOTH ends leaves (n − 2) inner cubes per edge: 3-face = 8 corners, 2-face = 12(n − 2) edges, 1-face = 6(n − 2)² faces, 0-face = (n − 2)³ hidden core.',
      whenToUse:
        'SSC CGL & state exams: dice opposites, painted cube cuts, counting squares & Venn wording.',
      quickSteps: [
        '1 common dice face → list both views clockwise from it; matching positions = opposites.',
        'Painted cubes → check 8 + 12(n−2) + 6(n−2)² + (n−2)³ = n³; total straight cuts = 3(n − 1).',
        'Square n×n grid = 1² + 2² + … + n² (3×3 has 14 squares, NOT 9!).',
      ],
    },
    comparison: {
      samplePrompt: 'A painted cube is cut into 64 equal small cubes. How many have (a) 2 faces painted, (b) 0 faces painted?',
      normalSec: '~65s',
      normalWay: [
        'Draws a 3D 4×4×4 cube, tries counting edge & hidden inside cubes by hand, and misses corners.',
      ],
      smartSec: '~6s',
      smartLabel: 'Smart Way (Step-by-Step)',
      smartWay: [
        'Find side size n: Since n³ = 64 (= 4 × 4 × 4), each side has n = 4 small cubes.',
        'Find the unpainted inner core (n − 2): Peeling 1 painted cube off BOTH ends of a row leaves 4 − 2 = 2 cubes inside.',
        '2-face painted (along the 12 edges): Each edge holds 2 middle cubes → 12 × 2 = 24.',
        '0-face painted (hidden inner cube): A 2 × 2 × 2 core → 2³ = 8.',
        'Sanity sum = 64: 8 (corners) + 24 (edges) + 24 (6 faces × 2²) + 8 (core) = 64 ✓!',
      ],
      answer: '2-face = 24,  0-face = 8',
      whyFaster:
        'Peeling off the outer layer + checking the sum equals 64 guarantees 100% accuracy without 3D sketching!',
    },
    mentalBlueprint: [
      { label: 'Spin Dice Clockwise', hint: 'Stack CW from common face → opposites' },
      { label: 'Mirror vs Water Flip', hint: 'Mirror = L↔R · Water = Top↔Bottom' },
      { label: '4 Cube Formulas', hint: 'Check sum equals n³ · Cuts = 3(n−1)' },
      { label: 'Venn "ONLY" Guard', hint: 'Separate "Only A" from "A and B"' },
    ],
  },
};
