import { ConceptLesson } from './conceptsTypes';

/**
 * Reasoning — Complete Deep Master Lessons, Part 2 (Chapters 7–12:
 * Seating & Puzzles, Input-Output & Reasoning DS, Critical Reasoning,
 * Alphanumeric/Analogy/Odd One Out, Clocks & Calendars, Non-Verbal/Dice/Cubes/Venn).
 */
export const REASONING_CONCEPTS_PART_2: ConceptLesson[] = [
  {
    id: 'r-seating-puzzles',
    subject: 'reasoning',
    unit: 'Coding & Order',
    order: 7,
    title: 'Seating Arrangement & Puzzles Strategy',
    tagline: 'CW/ACW flips, "who" vs "and" connectors & ruthless Mains triage',
    examTags: ['RBI', 'SBI Pre', 'SBI Mains', 'SSC'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Puzzles carry 50%+ of total Reasoning marks in Prelims and Mains — AND they are also the #1 trap that ruins an entire paper when a student sinks 12 minutes into ONE broken mega-puzzle instead of grabbing 10 easy standalone marks first.',
    simpleIdea:
      'Two habits separate toppers from stuck aspirants:\n1. Never erase! Draw TWO clean parallel templates side-by-side the moment a clue splits into 2 cases. When a later clue breaks Case 1, simply cross it out — Case 2 is already finished!\n2. Always convert relative wording into arrows FIRST — especially checking whether the person faces CENTER (inward) or OUTWARD, because outward reverses Left and Right!',
    rules: [
      { heading: '1. Circular Facing CENTER vs OUTWARD', detail: 'Picture sitting inside a clock face and looking toward the center pin: your left hand points along the clock’s spin (Clockwise, CW) and your right hand points backward (Anti-clockwise, ACW). Turn your chair outward to face the wall and both hands reverse: LEFT becomes ACW and RIGHT becomes CW.\n\nOn rough paper, draw the circle, mark tick slots, and put a tiny inward or outward arrow at EVERY seat before placing names. In SBI PO Pre/Mains mixed-facing puzzles, re-check the arrow on the person being referenced—not the person being placed—or every clue flips.' },
      { heading: '2. Opposite Seat Formula', detail: 'In a circle (or symmetric square/rectangle) with an EVEN number of seats N, the seat directly across the center is always N ÷ 2 seats away in either direction—left and right land on the exact same chair! For 8 seats, opposite = 4th left/right; for 6 seats, 3rd; for 10 seats, 5th.\n\nOn rough paper, draw opposite pairs joined by straight diameters so you spot them visually without counting every time. Trap: odd N (5, 7, 9 seats) has NO strictly opposite seat, and “diagonally opposite” in a square table refers strictly to the 4 corners, never side-center seats.' },
      { heading: '3. Sacred Grammar Connectors ("WHO" vs "AND")', detail: 'In English seating clues, relative pronouns (who, which, whose, whom) attach tightly to the NEAREST preceding person (B), while coordinating connectors (and, but, while, whereas) reach back to the FIRST subject of the sentence (A).\n\nRead “A sits 2nd left of B, who faces center” by replacing “who” with B on your scratchpad before plotting arrows; read “...and faces center” by replacing “and” with A. Classic SBI/RBI trap: ignoring a comma-plus-“who” clause flips the facing direction or link of the anchor person and ruins all 5 questions in one stroke.' },
      { heading: '4. Floor / Box / Scheduling Attack Order', detail: 'Random clue-hopping wastes time and spawns messy grids. Use a fixed 4-step funnel: first lock definite slots (“floor 4”, “topmost”, “Wednesday”); next place wide fixed-gap clues (“3 floors between A & B” means |A − B| = 4, leaving few pairs); third write negative clues (“×A”) beside forbidden slots; fourth, the moment a clue has 2 options, branch two clean parallel columns side-by-side.\n\nTrap: “2 floors between” means gap = 3, NOT 2; “immediately above” is +1, while “above” allows any higher floor.' },
      { heading: '5. Linear Parallel Dual-Row Shortcut', detail: 'Dual-row puzzles face one line North and the opposite line South so pairs face each other. Your body faces North, so the North row matches the page (Left = page left, Right = page right). The South row rotates 180°, mirroring hands (Left = page right, Right = page left).\n\nDraw two parallel lines with tiny ↑ arrows below and ↓ arrows above, marking L/R at each row’s ends. Trap: “diagonally opposite” links opposite extreme ends (leftmost North ↔ rightmost South), and “sits opposite” differs from “faces” if directions flip!' },
      { heading: '6. Ruthless Selection & Skip Cap', detail: 'Every question carries equal marks, so spending 9 minutes on one brutal Mains puzzle loses 10 easy standalone marks elsewhere. Triage protects your score: bank certainty first, complexity last.\n\nIn Prelims, aim ≤2.5 min per 5-Q puzzle; if no forced chain appears by 90s, flag and move on. In Mains, sweep Critical Reasoning, DS, Inequalities, Syllogisms, Coded Blood/Direction, and Input–Output first—touch 6-variable combo puzzles only with spare time. Trap: ego-fighting a broken diagram eats your whole clock.' },
    ],
    workedExample: {
      label: 'Example 1 · Connector + Opposite Seat Trap',
      problem: '8 people face center. A sits 2nd left of B, who sits 3rd right of C. Who sits opposite C if D is 4th left of C?',
      steps: [
        'For 8 people facing center, opposite seat = 8 ÷ 2 = 4 seats away.',
        'D is 4th left of C → D sits directly opposite C!',
        'Decode connector: "who" refers to B (nearest person), so B is 3rd right (ACW) of C — NOT A!',
        'Then A sits 2nd left (CW) of B = 1st right of C.',
      ],
      answer: 'D sits opposite C (A is 1st right of C)',
    },
    extraExamples: [
      {
        label: 'Example 2 · Floor Puzzle Fast Triage',
        problem: 'Floors 1 (bottom) to 6 (top): "2 floors between P and Q" and "P lives above Q on an even floor". List valid (P, Q) pairs.',
        steps: [
          'Two floors between means gap = 3 (P − Q = 3).',
          'Check even floors for P (2, 4, 6): P=2 gives Q=−1 (impossible). P=4 gives Q=1 ✓. P=6 gives Q=3 ✓.',
          'Draw both cases side-by-side immediately: Case 1 (P=4, Q=1) and Case 2 (P=6, Q=3)!',
        ],
        answer: '2 clean cases: (P=4, Q=1) or (P=6, Q=3)',
      },
    ],
    shortcut: 'Always write negative clues outside the slot as "×P" so you spot forced placements immediately as slots fill up!',
    commonTrap: 'Mixing up "who" (nearest noun B) with "and" (first noun A), or erasing one giant template repeatedly instead of sketching 2 parallel cases.',
    whenToSkip: 'HARD SKIP rule in Mains: skip giant blood-relation + variable + floor combo puzzles on Round 1 until standalone questions are finished.',
    remember: 'Center: Left=CW, Right=ACW.  "Who"=near; "And"=first.  Never erase — branch 2 cases!',
  },
  {
    id: 'r-input-output-ds',
    subject: 'reasoning',
    unit: 'Coding & Order',
    order: 8,
    title: 'Machine Input–Output & Reasoning DS',
    tagline: 'Crack final step first, use 1-letter initials & test Reasoning DS cleanly',
    examTags: ['RBI', 'SBI Mains'],
    practiceTopicId: 'mains-ds-qty',
    whyItMatters:
      'Machine Input–Output yields an entire cluster of 4 to 5 marks in SBI PO Mains and RBI Grade A from decoding ONE single rule! And Reasoning DS is pure high-ROI logic once you respect strict isolation.',
    simpleIdea:
      'Think of Machine Input–Output as watching a librarian sort messy books on a shelf. NEVER compare Step I → Step II → Step III blindly! Jump straight to the FINAL STEP first to see the finished shelf order (A→Z? Small→Big? Even→Odd? Vowels first?). Once you see the destination, Step I reveals the exact sorting speed in 5 seconds!\n\nIn Reasoning Data Sufficiency, test Statement I alone, wipe it completely from memory, test Statement II alone — and reject any statement that allows TWO possible answers!',
    rules: [
      { heading: '1. Final-Step-First Method', detail: 'Comparing Input → Step I → Step II blindly hides the big picture because early steps show only a fraction of the move. Jump straight to the FINAL line first: that completed output exposes the destination layout—alternating word/number or grouped ends—and the sorting criteria (A→Z, Z→A, vowel/consonant count, word length, ascending/descending, odd×2, even÷2, or digit sum).\n\nWrite the detected rule above your rough sheet in 5 words, then verify it on Step I → Step II. RBI/SBI Mains trap: sorting sometimes flips midway (vowels A→Z, consonants Z→A; even asc, odd desc).' },
      { heading: '2. Track Speed (1 vs 2 items per step)', detail: 'Once the final destination is clear, inspect Input → Step I and Step I → Step II to measure how many elements lock in per step. Classic machines place either 1 item per step (e.g. pulling the smallest word to the left end) OR 2 items per step (e.g. pushing a word to the left end AND a number to the right end simultaneously).\n\nMark locked items with a tick so you only scan remaining unsorted items. Trap: in 2-item-per-step machines, if BOTH targets are placed simultaneously it still counts as 1 step—and watch whether items push inward or lock at the outer edge!' },
      { heading: '3. Shifting vs Rearrangement', detail: 'In Rearrangement, pulled elements move to an end while other items keep their relative order and slide over. In Shifting / Box Mains machines, fixed slots swap or numbers/letters transform mathematically (digit sum, first×last, squaring odd digits, opposite ranks, or ±1 shifts).\n\nDraw boxes with arrows linking input to output when counts change or new numbers appear. Trap: when lengths shrink or numbers exceed originals, stop hunting for word-sorting—it is a digit/math operation.' },
      { heading: '4. Auto-Skip (Zero-Cost Step)', detail: 'An arrangement machine never wastes a step touching an item that is already standing in its exact final slot. Instead, it skips that slot for FREE and immediately pulls the next out-of-place target in the same step. Missing even one free auto-skip shifts every subsequent step count by +1 and ruins “which step is final?” or “position of X in Step IV” questions.\n\nOn rough paper, cross out each item you lock; before incrementing the step number, check if the very next target is already sitting at the front/back of the untouched queue—if yes, lock it with 0 steps added!' },
      { heading: '5. Reasoning DS Isolation Rule', detail: 'Data Sufficiency tests whether you can guarantee ONE unique answer—not whether you can guess a likely one. Work in strict sealed boxes: evaluate Statement I completely alone and write ✓/×; mentally erase every fact from I; evaluate Statement II completely alone and write ✓/×; combine I + II ONLY if both fail individually.\n\nFor “Who is X?” or “How many?”, two valid orders (e.g. R or S could both be 2nd) = NOT sufficient! For Yes/No questions, a definite “NO” IS sufficient! Trap: accidentally carrying a clue from Statement I while testing Statement II (memory bleeding).' },
    ],
    workedExample: {
      label: 'Example 1 · Decode Word–Number Machine',
      problem: 'Input: cat 42 apple 19 dog 64  →  Step I: apple cat 42 19 dog 64  →  Final: apple 19 cat 42 dog 64. Decode the rule.',
      steps: [
        'Jump straight to Final step: words = apple, cat, dog (A→Z); numbers = 19, 42, 64 (small→big).',
        'Check alternating layout: Word, Number, Word, Number, Word, Number!',
        'Compare Input → Step I: smallest word "apple" pulled straight to position 1 (1 item shifted per step).',
      ],
      answer: 'Alternating A→Z words & ascending numbers (1 shift/step)',
    },
    extraExamples: [
      {
        label: 'Example 2 · Reasoning DS Height Uniqueness (SBI PO Mains)',
        problem: '6 people (M, S, R, A, F, N). Who is 2nd tallest?  I. M taller than just 2; R taller than N & F but not tallest; S shorter than just 2.  II. N is 2nd shortest; M shorter than 3; S shorter than R & A.',
        steps: [
          'Test I alone (slots 1 tallest → 6 shortest): M = 4 (taller than 2), S = 3 (shorter than 2). Remaining {1,2,5,6}. R > N, F and R ≠ 1 → R MUST be 2 (cannot be 5/6 since both N & F sit below R!). Unique: 2nd tallest = R ✓!',
          'Wipe I! Test II alone: N=5, M=4, {R, A} sit above S → slots {1,2} can be (R, A) OR (A, R) — NOT unique!',
        ],
        answer: 'Only Statement I alone is sufficient',
      },
    ],
    shortcut: 'Write ONLY the first letter of each word (c, a, d) and keep numbers (42, 19, 64) — cuts scratchpad writing time by 70%!',
    commonTrap: 'Forgetting the free "already in place" auto-skip when counting total steps, or confusing "how many steps left" with "total steps".',
    whenToSkip: 'Always invest 40s inspecting the Final Step of Input-Output — if the digit-box math formula clicks, you unlock 4–5 fast marks!',
    remember: 'Read FINAL step first. Write 1-letter initials. Auto-placed items cost 0 steps!',
  },
  {
    id: 'r-critical-reasoning',
    subject: 'reasoning',
    unit: 'Critical Reasoning',
    order: 9,
    title: 'Critical Reasoning (Mains Scoring Goldmine)',
    tagline: 'Negation test, extreme-word killer, scope switches & overlap Either–Or',
    examTags: ['RBI', 'SBI Mains'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Critical Reasoning is literally the #1 high-ROI secret in SBI PO Mains (8–12 marks!) and RBI Grade A — zero rough work, zero diagrams, 30 seconds per question, while everyone else panics on 6-variable seating puzzles!',
    simpleIdea:
      'Most wrong CR options defeat themselves! Examiners write distractors using three dirty tricks:\n1. Extreme words ("all", "only", "never", "completely", "solely", "inevitably", "permanently ban"). Real passages almost never justify extremes!\n2. Outside facts not written anywhere in the paragraph ("early heatwave", "organic food is cheaper").\n3. Sneaky word swaps (Buying vs Eating, NEW vs EXISTING buildings, "to fight pollution" vs "actually decreased pollution").\n\nCross out those 3 traps first and the balanced, passage-faithful answer literally glows on screen!',
    rules: [
      { heading: '1. Implicit Assumptions (The Negation Test!)', detail: 'An assumption is the hidden pillar an author relies on for a statement or decision to make sense—it lives BEFORE the statement. Apply the Negation Test: flip the option to its opposite (“is NOT / does NOT”).\n\nRe-read the statement right after the negated line. If the statement sounds pointless or collapses, the option IS implicit; if it still makes fine sense, reject it. SBI/RBI trap: true-sounding real-world advice is NOT an assumption if the statement survives without it.' },
      { heading: '2. "In Spite Of" Signal Rule', detail: 'Contrast words like “in spite of”, “despite”, “even after”, and “yet” expose a broken expectation—the author is surprised that the normal cause-and-effect did not happen. Writing “In spite of X, Y did not occur” silently assumes that normally X DOES trigger Y (e.g. “In spite of repeated warnings, he sped” assumes warnings usually deter speeding).\n\nUnderline the contrast phrase first, then state the everyday expected outcome before checking options. Trap: examiners offer “warnings completely solve speeding” (too extreme!) or “penalties will rise next”—reject both.' },
      { heading: '3. Inferences & Conclusions (Balanced Wins)', detail: 'An inference is a restrained deduction strictly forced by given facts—never a bold prediction or outside view. Check every word against the text: stretching “some” to “all”, or adding “only”, “never”, “solely”, “permanently”, “completely”, or “inevitably”, kills the option immediately.\n\nPrefer measured, text-faithful phrasing (“may”, “can”, “partially”, “indicates”). SBI/RBI trap: a true real-world fact is STILL wrong if the passage never states or implies it—treat the passage as the entire universe.' },
      { heading: '4. Course of Action (3 Golden Criteria)', detail: 'A Course of Action is an administrative step meant to solve, reduce, or manage a stated problem—not to punish blindly or create a bigger mess. Every valid action passes 3 gates: (1) practical and realistic with normal resources, (2) legal and proportionate (never “ban all private cars” or “fire every worker”), and (3) directly targets the exact stated cause rather than a side issue.\n\nCheck each option separately: does it fix the problem without causing worse collateral harm? Trap: “wait and watch” does nothing, while extreme blanket bans almost always fail.' },
      { heading: '5. Cause & Effect Identification', detail: 'Chronology and logic separate a cause from an effect: the cause happens FIRST and creates the pressure/problem, while the effect follows as the symptom, reaction, or policy fix. When three statements appear in SBI PO Mains, look for the raw event (fraud jumped 5×, monsoon failed, inflation spiked)—that is usually the cause; committees, apps, subsidies, or price hikes are typically effects.\n\nWatch for the “common third cause” option when two events look related yet neither directly triggers the other (e.g. umbrella sales & metro delays both caused by heavy rain!).' },
      { heading: '6. Strong vs Weak Arguments', detail: 'Strong arguments are decisive, directly relevant to the core question, and backed by logic, fairness, data, or clear real-world impact—never emotion, popularity (“everyone says so”), or guesses. Weak arguments harp on minor side issues, assume unstated costs, or cite “Country X did it” without matching context.\n\nAsk: “If this were true, would a rational policymaker weigh it seriously?” Trap: sounding forceful does not make an argument strong—both “Yes” and “No” sides can hold strong points.' },
      { heading: '7. Classic Mains Logical Flaw & Scope Traps', detail: 'Paper-setters craft attractive wrong answers by swapping ONE quiet word so your brain reads past it at speed. Hunt deliberately for 4 classic swaps: Buyer vs User (parents buy cereal, kids eat it), Group vs Individual (“average rose” ≠ “everyone earned more”), Past/New vs Existing (“all NEW buildings” ≠ “existing buildings”), and Intent vs Result (“launched to cut pollution” ≠ “already cut pollution”).\n\nAlso watch “mixed response” killing “welcomed by all”. Circle nouns and timeframes in both the stem and the option—one mismatched scope word instantly disqualifies it.' },
      { heading: '8. Percentage Overlap Either–Or (Mains Logic)', detail: 'When two traits share 100% of a group, overlap spans min (A% + B% − 100%) to max min(A%, B%). For 80% earning >₹5k and 70% supervisors, overlap runs from 50% (80+70−100) to 70% (every supervisor inside the 80%).\n\nNotice: “Some supervisors earn >₹5k” is DEFINITELY TRUE (min 50% > 0)! What stays uncertain is whether overlap hits the ceiling (70% = ALL) or stays <100%. So “All supervisors earn >₹5k” and “Fewer than 100% do” form Either–Or! Trap: calling “Some” uncertain.' },
    ],
    workedExample: {
      label: 'Example 1 · Negation Test + Scope Flip (SBI PO Mains)',
      problem: 'State mandates rainwater harvesting in ALL NEW buildings to tackle falling groundwater. Check: I. Groundwater depletion concerns planners. II. Existing buildings face instant penalties.',
      steps: [
        'Test I (negate it): "If groundwater did NOT concern planners, would they mandate rainwater harvesting?" No — argument collapses → I is implicit ✓!',
        'Test II (watch scope word!): prompt says "all NEW buildings", while II says "EXISTING buildings face instant penalties" — direct scope contradiction → II is FALSE!',
      ],
      answer: 'Only I is implicit',
    },
    extraExamples: [
      {
        label: 'Example 2 · Cause & Effect Policy Response (SBI PO Mains)',
        problem: 'I. Committee widens UPI Lite wallets.  II. RBI proposes real-time fraud intelligence platform.  III. Digital payment fraud jumped 5× this year.',
        steps: [
          'Spot the core problem: III ("fraud jumped 5×")!',
          'Both I (safer small wallets) and II (real-time fraud platform) are policy reactions triggered by the fraud spike.',
          'Therefore III is the CAUSE; I and II are EFFECTS!',
        ],
        answer: 'III is the cause; I and II are effects',
      },
      {
        label: 'Example 3 · "CANNOT Be Inferred" Double-Check',
        problem: 'Delhi Zoo switched animals to a hydrating fruit/liquid diet for summer. CANNOT infer: (I) Animals rely on staff. (IV) Record early heatwave hit. (V) Wild animals unaffected by climate.',
        steps: [
          'I flows straight from doctors switching zoo animals’ diet.',
          'IV invents "record early heatwave" (NOT in text!). V makes a false claim about wild animals (NOT in text!).',
          'Asked CANNOT infer → pick IV and V!',
        ],
        answer: 'Both IV and V',
      },
    ],
    shortcut: 'Always underline negative prompt words ("CANNOT be inferred", "NOT true", "WEAKENS", "AGAINST") twice before clicking an option!',
    commonTrap: 'Picking a true-sounding real-world fact that isn’t supported by the paragraph, or confusing Course of Action with extreme bans.',
    whenToSkip: 'Never skip Critical Reasoning in Mains! Read calmly once, kill extremes, move on in 35–45 seconds.',
    remember: 'Kill extreme words (all, only, never, solely). Negate assumptions. Check scope words!',
  },
  {
    id: 'r-series-analogy-odd',
    subject: 'reasoning',
    unit: 'Extra & SSC',
    order: 10,
    title: 'Alphanumeric Series, Analogy & Odd One Out',
    tagline: 'Opposite add / same subtract rule, pattern ladders & block repeats',
    examTags: ['RBI', 'SBI Pre', 'SSC'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Alphanumeric strings bring 3 to 5 effortless marks in Prelims, while Analogy, Odd One Out, and Repeated Letter Series dominate SSC CGL & RBI Grade A quick logic rounds.',
    simpleIdea:
      'Never trace "4th to the LEFT of 12th from the RIGHT" by hopping back and forth with your pencil! Use the instant direction arithmetic:\n• Opposite sides (L + R or R + L) → ADD!\n• Same sides (L + L or R + R) → SUBTRACT!\nAnd always count from the reference side written LAST in the sentence!',
    rules: [
      { heading: '1. Alphanumeric Position Shortcut', detail: 'Hopping back and forth along a 25-character row wastes 20s and invites miscounts. Convert directions into arithmetic: moving toward the opposite side stretches distance from the anchor (ADD); moving toward the same side shrinks it (SUBTRACT). Always keep the side written LAST as your anchor.\n\nExample: “5th left of 12th from RIGHT” → opposite → 12 + 5 = 17th from RIGHT. “4th left of 9th from LEFT” → same → 9 − 4 = 5th from LEFT. Trap: check if symbols/vowels get deleted first!' },
      { heading: '2. "Immediately Preceded By" vs "Followed By"', detail: 'English word order traps sleepy readers here: “preceded by X” means X stands immediately to the LEFT (before) the target, while “followed by Y” means Y stands immediately to the RIGHT (after) the target. Draw a crisp 3-slot template [X] [Target] [Y] on your scratchpad before scanning the string left-to-right once.\n\nTick only the Target character—not X or Y—so overlapping chains never double-count or miss a hit. SBI/RBI trap: watch tiny modifiers like “NOT preceded by”, “either X OR Y”, or “immediately” vs general left/right.' },
      { heading: '3. Analogy Testing Order', detail: 'Number and letter analogies look chaotic only when you guess randomly. Run a fixed 5-step priority ladder from highest to lowest frequency: (1) Square / Cube ± k (or n² ± n, n³ ± n), (2) Multiply / Divide ± k, (3) Digit sum, product, or reversal, (4) Letter rank shift, skip pattern, or opposite-pair sum 27, (5) Real-world semantic relation (tool–worker, unit–quantity, disease–organ, state–capital).\n\nAlways verify your rule works in the EXACT same direction on the given pair before applying it. SSC trap: skipping squares/cubes to force an ugly addition pattern.' },
      { heading: '4. Odd One Out Discipline', detail: 'Never pick an answer because it “feels weird” or “looks bigger”. In Odd One Out, you must prove a single clean rule that unites EXACTLY 3 of the 4 (or 4 of the 5) options while leaving the odd one clearly broken. Check in order: prime vs composite, divisibility, square/cube property, digit sum, constant letter gap, vowel count, then category/meaning.\n\nTrap: watch out for 51, 57, 87, 91, and 119—they look prime at a glance, yet all are composite (3×17, 3×19, 3×29, 7×13, 7×17)! Always test divisibility by 3, 7, 11, and 13.' },
      { heading: '5. Continuous Letter Blanks (a _ b c _)', detail: 'Repeated letter series hide a clean cyclic pattern broken by missing letters. Count TOTAL characters INCLUDING every blank first—do not skip underscores! Factor that total into equal chunks: length 12 → try 3×4 or 4×3; length 15 → 3×5 or 5×3; length 16 → 4×4; length 18 → 3×6 or 6×3; length 20 → 4×5 or 5×4.\n\nDraw vertical slash bars between chunks on rough paper and compare matching positions across chunks to fill blanks instantly. SSC trap: if identical chunks fail, test a progressive pattern like a b / a a b / a a a b or cyclic shift (abc / bca / cab).' },
    ],
    workedExample: {
      label: 'Example 1 · Opposite-End Jump Without Recounting',
      problem: 'In a 22-character alphanumeric string, find the 5th element to the LEFT of the 9th element from the RIGHT end.',
      steps: [
        'Sides are LEFT and RIGHT (opposite!) → ADD: 9 + 5 = 14.',
        'Anchor to the LAST reference side ("from the RIGHT end").',
        'Count straight to the 14th element from the right!',
      ],
      answer: '14th from the right',
    },
    extraExamples: [
      {
        label: 'Example 2 · Preceded & Followed Pattern',
        problem: 'Count vowels immediately preceded by a consonant AND immediately followed by a digit in: B A 3 E 5 K O 9 I 2 M U 7',
        steps: [
          'Lock the template: [Consonant] [Vowel] [Digit].',
          'Scan cleanly: B-A-3 ✓ | K-O-9 ✓ | M-U-7 ✓. (E and I are preceded by digits, NOT consonants!)',
          'Total = 3!',
        ],
        answer: '3',
      },
    ],
    shortcut: 'Watch for sneaky words "NOT preceded by" or "either preceded by X OR followed by Y" — underline the exact filter before scanning!',
    commonTrap: 'Counting from the wrong end in "A from B", or mixing up "preceded" (before) with "followed" (after).',
    whenToSkip: 'Easy Round-1 marks (10–20s). Skip only if an obscure SSC word analogy uses unfamiliar vocabulary.',
    remember: 'Opposite = ADD.  Same = SUBTRACT.  Anchor to the LAST side named!',
  },
  {
    id: 'r-clocks-calendars',
    subject: 'reasoning',
    unit: 'Extra & SSC',
    order: 11,
    title: 'Clocks, Calendars & Odd Days',
    tagline: 'One angle formula and mod-7 odd days crack every clock & date problem',
    examTags: ['SSC', 'RBI'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Completes the full Reasoning syllabus for SSC CGL, state exams, and RBI/aptitude tests — and literally relies on just 2 tiny formulas you will never forget.',
    simpleIdea:
      'A clock is a 360° circle: the hour hand crawls 0.5°/min (30°/hr), while the minute hand races 6°/min — so the minute hand gains 5.5° every minute! That’s why the exact angle between them is just |30H − 5.5M|.\n\nA calendar is just dividing days by 7 ("odd days" = remainder after splitting into full weeks!). Today + 7 days = exact same weekday; today + 10 days = today + 3 days!',
    rules: [
      { heading: '1. Clock Angle Formula', detail: 'Every hour mark equals 30° (360° ÷ 12). The hour hand moves 0.5°/min (30°/hr) while the minute hand races 6°/min, opening or closing the gap by 5.5° every minute—giving the universal angle formula |30H − 5.5M|.\n\nMental shortcut for 5.5M: take 5×M and add half of M (e.g. 5.5 × 20 = 100 + 10 = 110). Treat 12 o’clock as H = 0. Crucial trap: if the raw result exceeds 180°, that is the outer reflex angle—subtract it from 360° for the smaller interior angle unless “reflex angle” is explicitly asked!' },
      { heading: '2. Hand Meetings & Special Angles', detail: 'Because the minute hand gains 5.5°/min, it laps the hour hand once every 720 ÷ 11 = 65⁵/₁₁ minutes—NOT every 60 minutes! That means over 12 hours, 0° (coincide) happens 11 times (22/day), NOT 12—the 11–12 and 12–1 chances merge at exactly 12:00. Likewise, 180° (opposite) occurs 11 times in 12 hrs (22/day, merging at 6:00).\n\nRight angles (90°) happen 22 times in 12 hrs (44/day), losing 1 between 2–4 (exact 3:00) and 1 between 8–10 (exact 9:00). SSC trap: answering 24 or 48 times/day!' },
      { heading: '3. Mirror Time Shortcut', detail: 'A vertical mirror left-to-right flips a clock across the 12–6 line, so the real time and mirror time always add up to 12 hours (11:60). Subtract H:M from 11:60 for hours 1–11 (e.g. 3:20 → 8:40; 11:25 → 0:35, read as 12:35), and subtract from 23:60 when H = 12 (12:40 → 11:20). Exact o’clock times work cleanly too (11:60 − 3:00 = 8:60 = 9:00).\n\nIf seconds appear, use 11:59:60 or 23:59:60. Trap: do NOT confuse Mirror (left↔right) with Water image (top↔bottom, approximate rule: subtract from 18:30 or 17:90).' },
      { heading: '4. Leap Year Century Rule', detail: 'Earth takes roughly 365.2422 days per orbit—slightly under 365.25—so adding a leap day every 4 years slowly over-corrects. The Gregorian calendar skips century years unless divisible by 400! So non-century years divide by 4 (2024 ✓, 2026 ×), while century years (1700, 1800, 1900, 2000, 2100) MUST divide by 400 (2000 ✓, 1900 ×, 2100 ×).\n\nMajor SSC/RBI trap: there are 24 leap years in years 1–100 (NOT 25, since 100 is not leap!) and 97 leap years in 400 years (24+24+24+25). Also watch Feb 29 boundary checks!' },
      { heading: '5. Calendar Odd Days (mod 7)', detail: 'Seven days repeat identically, so only the remainder after dividing by 7 (“odd days”) shifts the weekday! Ordinary year: 365 = 52×7 + 1 → 1 odd day. Leap year: 366 → 2 odd days. Centuries: 100 yrs = 76(1)+24(2) = 124 ≡ 5 | 200 yrs ≡ 3 | 300 yrs ≡ 1 | 400 yrs = (20+1) ≡ 0 odd days! Code: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.\n\nSplit any date into (completed 400-yr blocks) + (remaining century) + (completed yrs + leaps inside) + (current-year days) mod 7. Fun trap: a century can NEVER end on Tue, Thu, or Sat!' },
      { heading: '6. Month Odd-Day Quick List', detail: 'Memorizing month remainders mod 7 stops you from adding 31 + 28 + 31 + 30… under pressure: 31-day months (Jan, Mar, May, Jul, Aug, Oct, Dec) = 3 odd days; 30-day months (Apr, Jun, Sep, Nov) = 2 odd days; February = 0 (ordinary) or 1 (leap).\n\nUse the knuckle bump trick (bump = 31 = 3, valley = 30 = 2, except Feb). On rough paper, add just the tiny odd-day digits between the two dates, then reduce mod 7 at every step. Trap: when jumping between two dates in a leap year, count Feb = 1 ONLY if Feb 29 actually falls inside your interval!' },
    ],
    workedExample: {
      label: 'Example 1 · Smaller Angle Between Clock Hands',
      problem: 'Find the smaller angle between the hour and minute hands at 8:20.',
      steps: [
        'Plug H = 8, M = 20 into |30H − 5.5M|.',
        '30 × 8 = 240.   5.5 × 20 = 100 + 10 = 110.',
        'Angle = |240 − 110| = 130° (≤ 180°, already the smaller angle!).',
      ],
      answer: '130°',
    },
    extraExamples: [
      {
        label: 'Example 2 · Shift Forward by Days (Mod 7)',
        problem: 'If 15 August 2025 is a Friday, what weekday is 15 August 2026 (ordinary year) and 15 August 2028 (passes Feb 29, 2028)?',
        steps: [
          '2025→2026 (365 days = +1 odd day): Friday + 1 = Saturday.',
          '2026→2027 (+1): Sunday.',
          '2027→2028 (passes leap day Feb 29, 2028 → +2!): Sunday + 2 = Tuesday!',
        ],
        answer: '2026 = Saturday, 2028 = Tuesday',
      },
    ],
    shortcut: 'Exact overlap occurs roughly every 65⁵/₁₁ minutes — NOT every 60 minutes!',
    commonTrap: 'Calling 1900 or 2100 a leap year, or answering 24 times/day instead of 22 times/day for clock overlaps.',
    whenToSkip: 'Fast formula marks once memorized (<25s). Never guess mod-7 leap counts without double-checking whether Feb 29 actually sits inside the gap!',
    remember: 'Angle = |30H − 5.5M|.  Mirror = 11:60 − time.  Century leap ÷ 400.',
  },
  {
    id: 'r-nonverbal-cubes-venn',
    subject: 'reasoning',
    unit: 'Extra & SSC',
    order: 12,
    title: 'Non-Verbal: Dice, Cubes, Venn & Counting',
    tagline: 'Dice clockwise spin, painted cube cuts, counting figures & mirror/water',
    examTags: ['SSC', 'RBI'],
    practiceTopicId: 'bank-reasoning',
    whyItMatters:
      'Rounds out 100% of the Reasoning syllabus! SSC CGL and RBI aptitude frequently toss in 1–2 painted-cube, dice, counting-triangle, or Venn diagram questions that take 10 seconds with the right formula.',
    simpleIdea:
      'You do NOT need "3D imagination" to crush Dice or Painted Cubes! Every visual problem converts directly into a tiny mechanical rule: spin common dice faces clockwise to pair opposites, and memorize the 4 exact painted-cube cut formulas.',
    rules: [
      { heading: '1. Dice Opposite-Face Rules', detail: 'No 3D folding needed—two views of the same die lock its opposites mechanically. Case A (1 common face): start at the shared face in BOTH views and write the 3 visible faces in strict CLOCKWISE order on two lines; vertically aligned numbers are guaranteed opposites, and the missing 6th symbol opposes the common face!\n\nCase B (2 common faces): the two remaining uncommon faces MUST sit opposite each other. SSC trap: never read one view clockwise and the other anti-clockwise, and remember “cannot be determined” beats guessing when 2 views share 0 faces.' },
      { heading: '2. Standard vs General Dice', detail: 'Dice questions separate two families: in a Standard Dice (real casino/ludo die), opposite faces always sum to 7 (1↔6, 2↔5, 3↔4), so NO two adjacent visible faces can ever add up to 7. In a General (non-standard) Dice, at least one pair of adjacent faces sums to 7 (e.g. 3 and 4 touch).\n\nStep 1: check all 3 visible adjacent pairs first! If any pair sums to 7, it is DEFINITELY General—never apply “7 − x”. Trap: with only 1 view where no adjacent pair sums to 7, SSC treats it as Standard unless “General” is specified.' },
      { heading: '3. Painted Cube Cut Into n³ Cubes', detail: 'When a painted cube is cut evenly into n × n × n small cubes (for n ≥ 2), piece counts come purely from cube anatomy: 8 corners always get 3 faces painted; 12 edges minus corners give 12(n − 2) cubes with 2 faces; 6 flat faces minus borders give 6(n − 2)² cubes with 1 face; and the hidden core yields (n − 2)³ unpainted cubes.\n\nAlways sanity-check Sum = n³ and note minimum straight cuts = 3(n − 1). Traps: “at least 2 faces painted” = 2-face + 3-face (add the 8 corners!), and for n = 1 all 6 faces are painted on the lone cube.' },
      { heading: '4. Fast Figure Counting Formulas', detail: 'Counting lines one by one guarantees a missed triangle under exam panic—use clean combinatorics instead. A triangle split by apex lines into k base segments has k(k+1) ÷ 2 triangles (multiply by total horizontal floors!). In an m × n grid, total squares = m×n + (m−1)(n−1) + … down to 1 (for n×n: 1²+2²+…+n²), while total rectangles (including squares!) = [m(m+1)/2] × [n(n+1)/2].\n\nClassic SSC trap: reading “ONLY rectangles (excluding squares)”—you MUST subtract total squares from total rectangles!' },
      { heading: '5. Mirror vs Water Image', detail: 'Orientation separates these two flips completely. A vertical MIRROR placed on the left/right reverses LEFT ↔ RIGHT while TOP and BOTTOM stay unchanged (the letter farthest from the mirror stays farthest!). A horizontal WATER surface underneath flips TOP ↔ BOTTOM while LEFT and RIGHT stay fixed.\n\nCapital letters unchanged in Mirror: A, H, I, M, O, T, U, V, W, X, Y (M stays M!). Letters unchanged in Water: C, D, E, H, I, O, X (M flips to W!). Trap: verify option shapes near the mirror line first—one flipped flag kills 3 options in 2 seconds.' },
      { heading: '6. Logical Venn Diagrams', detail: 'Venn questions test pure set inclusion: full containment (all A inside B: Delhi ⊂ India ⊂ Asia → concentric circles), partial overlap (some A are B: Doctors, Women, Teachers → interlocking rings), or complete disjointness (zero overlap: Cats, Dogs, Fish → separate circles).\n\nIn numbered Venn puzzles, read every single modifier carefully: “Doctors who are ONLY teachers” excludes the third ring, whereas “Doctors who are teachers” INCLUDES the triple-overlap center too! Trap: never assume overlap exists just because it is rare (e.g. Women & Mothers → Mothers ⊂ Women!).' },
    ],
    workedExample: {
      label: 'Example 1 · Painted Cube Cut (Verify Sum = n³)',
      problem: 'A painted red cube is cut into 125 identical small cubes. Find how many have (a) 2 faces painted and (b) 0 faces painted.',
      steps: [
        'Find side cuts n = ∛125 = 5.',
        '(a) 2 faces painted (edges) = 12 × (5 − 2) = 12 × 3 = 36 cubes.',
        '(b) 0 faces painted (hidden inside) = (5 − 2)³ = 3³ = 27 cubes.',
        'Verify sum: 8 (3-face) + 36 (2-face) + 54 (1-face: 6×9) + 27 (0-face) = 125 ✓!',
      ],
      answer: '2-face = 36, 0-face = 27',
    },
    extraExamples: [
      {
        label: 'Example 2 · Two Dice Views (1 Common Face)',
        problem: 'View 1 shows (2, 3, 5) clockwise. View 2 shows (2, 6, 4) clockwise. Which face is opposite 3, and opposite 2?',
        steps: [
          'Only 1 common face: 2.',
          'List clockwise from 2 in View 1: 2 → 3 → 5.',
          'List clockwise from 2 in View 2: 2 → 6 → 4.',
          'Pair up directly: 3 ↔ 6, 5 ↔ 4, and leftover 2 ↔ 1!',
        ],
        answer: 'Opposite 3 = 6; opposite 2 = 1',
      },
    ],
    shortcut: 'For "how many cuts needed to make n³ cubes?", cuts = 3 × (n − 1)! (125 cubes → n=5 → 3 × 4 = 12 cuts!)',
    commonTrap: 'Mixing up mirror image (left↔right) with water image (top↔bottom), or forgetting that counting squares in a 3×3 grid is 14 (1+4+9), NOT 9!',
    whenToSkip: 'Fast formula marks once practiced (<20s). Only skip giant irregular overlapping polygon counting if risking miscounts.',
    remember: 'Cube: 8 corners, 12(n−2) edges, 6(n−2)² faces, (n−2)³ core.  Verify sum = n³!',
  },
];
