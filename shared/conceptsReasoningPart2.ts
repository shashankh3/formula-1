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
      { heading: '1. Circular Facing CENTER vs OUTWARD', detail: 'Facing CENTER: LEFT = Clockwise (CW), RIGHT = Anti-clockwise (ACW).   Facing OUTWARD: LEFT = Anti-clockwise (ACW), RIGHT = Clockwise (CW). Draw a tiny arrow inside/outside each seat!' },
      { heading: '2. Opposite Seat Formula', detail: 'In a circle with EVEN N seats, the opposite seat sits exactly N ÷ 2 seats away in either direction (8-seat → 4th left or right; 6-seat → 3rd left or right).' },
      { heading: '3. Sacred Grammar Connectors ("WHO" vs "AND")', detail: '"A sits 2nd left of B, who faces center" → who / which / whose points to the NEAREST person (B)!  "A sits 2nd left of B and/but/while faces center" → and / but / while points to the FIRST person (A)! Getting this wrong kills all 5 marks!' },
      { heading: '4. Floor / Box / Scheduling Attack Order', detail: 'Step 1: Lock exact positions ("floor 4", "extreme end", "topmost").  Step 2: Place big fixed-gap clues ("3 floors between A & B").  Step 3: Write negative clues ("×A") beside forbidden slots.  Step 4: Split into 2 cases immediately instead of guessing.' },
      { heading: '5. Linear Parallel Dual-Row Shortcut', detail: 'Row facing North: Left = screen Left, Right = screen Right. Row facing South: exact mirror! Write a tiny arrow on every chair.' },
      { heading: '6. Ruthless Selection & Skip Cap', detail: 'Prelims: aim ≤2.5 min per 5-Q puzzle. If a case stalls at 90s, drop it and come back. Mains: NEVER open a 6-variable mega puzzle until EVERY Critical Reasoning, DS, Coded Blood/Direction, Inequality & Syllogism Q is banked!' },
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
      { heading: '1. Final-Step-First Method', detail: 'Read the final output line to spot BOTH categories (Words vs Numbers) and sort order (ascending/descending, vowel count, digit sum, odd×2 / even÷2).' },
      { heading: '2. Track Speed (1 vs 2 items per step)', detail: 'Compare Input → Step I → Step II: does 1 element lock per step, OR 1 word on the left AND 1 number on the right (2 per step)?' },
      { heading: '3. Shifting vs Rearrangement', detail: 'Rearrangement moves items into the sorted end while others slide naturally. Shifting swaps positions in place or runs math rules on digits (sum of digits, squares, mirror letters) — huge Mains favourite!' },
      { heading: '4. Auto-Skip (Zero-Cost Step)', detail: 'If the next target item is ALREADY sitting in its exact final slot, the machine skips it for FREE (no step spent!). Missing this causes 90% of off-by-one step-count errors.' },
      { heading: '5. Reasoning DS Isolation Rule', detail: 'Check I alone → forget I → check II alone → combine ONLY if both fail! For "Who is 2nd tallest?", two valid orders (e.g. R or S could be 2nd) = NOT sufficient!' },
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
      { heading: '1. Implicit Assumptions (The Negation Test!)', detail: 'An assumption is the hidden belief holding up the argument. Flip the option to its OPPOSITE ("NOT true"). If flipping it makes the statement collapse or sound absurd, it IS a valid implicit assumption!' },
      { heading: '2. "In Spite Of" Signal Rule', detail: '"In spite of bad food, employees didn’t complain" → signals surprise → assumes employees normally DO complain! It does NOT assume complaints fix food.' },
      { heading: '3. Inferences & Conclusions (Balanced Wins)', detail: 'Reject extreme claims ("all", "completely", "disappear", "solely"). Favour measured words ("partially", "may", "can", "opportunities and challenges"). Stick 100% inside the text!' },
      { heading: '4. Course of Action (3 Golden Criteria)', detail: 'Valid action must be: (a) practical & balanced (no banning social media / banning all private cars!), (b) legal/proportionate, and (c) directly target the EXACT stated cause(s).' },
      { heading: '5. Cause & Effect Identification', detail: 'Look for the core PROBLEM or event (e.g. "digital fraud spiked 5×") — that is almost always the CAUSE. Government committees, platforms, and policy responses are EFFECTS.' },
      { heading: '6. Strong vs Weak Arguments', detail: 'Strong arguments attack the core risk/fairness/fact mentioned (e.g. "AI hiring perpetuates bias and lacks transparency"). Weak arguments cite minor side issues or unstated cost guesses.' },
      { heading: '7. Classic Mains Logical Flaw & Scope Traps', detail: 'Watch Purchasing vs Consuming (parents buy ice cream, teens eat it!), NEW vs EXISTING buildings (rainwater mandate), and "Mixed response" killing "everyone welcomed it"!' },
      { heading: '8. Percentage Overlap Either–Or (Mains Logic)', detail: 'If 80% earn > ₹5k and 70% are supervisors: overlap ranges 50%–70%. Therefore "I. All (100%) supervisors earn > ₹5k" and "II. Less than 100% do" cover every case → Either I or II!' },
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
      { heading: '1. Alphanumeric Position Shortcut', detail: 'Example: "5th left of 12th from RIGHT" → opposite sides → 12 + 5 = 17th from RIGHT!  "4th left of 9th from LEFT" → same side → 9 − 4 = 5th from LEFT!' },
      { heading: '2. "Immediately Preceded By" vs "Followed By"', detail: 'Preceded by X = X sits BEFORE target (X → Target).  Followed by Y = Y sits AFTER target (Target → Y). Draw [X] [Target] [Y] once and scan!' },
      { heading: '3. Analogy Testing Order', detail: 'Test cleanly: (1) Square / Cube ± k, (2) Multiply ± k, (3) Digit sum / product, (4) Letter rank shift / opposite sum 27, (5) Real-world pair (tool–worker, unit–quantity, state–capital).' },
      { heading: '4. Odd One Out Discipline', detail: 'Find ONE exact shared rule uniting 3 items (prime check, divisibility, constant letter gap, vowel/consonant count) — never guess off vague "looks different".' },
      { heading: '5. Continuous Letter Blanks (a _ b c _)', detail: 'Count TOTAL length (including blanks!). Split evenly into repeating blocks: length 12 → 3×4 or 4×3; 16 → 4×4; 18 → 3×6 or 6×3; 20 → 4×5 or 5×4.' },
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
      { heading: '1. Clock Angle Formula', detail: 'Angle = |30H − 5.5M|.  Note: if result > 180°, subtract from 360° for the smaller interior angle! (Quick mental hack for 5.5M: do 5M + half of M!)' },
      { heading: '2. Hand Meetings & Special Angles', detail: '0° (coincide / overlap): 11 times in 12 hrs (22 times/day — misses 12:00 gap!).   180° (straight opposite): 11 times in 12 hrs (22 times/day).   90° (right angle): 22 times in 12 hrs (44 times/day)!' },
      { heading: '3. Mirror Time Shortcut', detail: 'Mirror image of clock time H:M → subtract from 11:60 (for 1–11 o’clock) or 23:60 (for 12 o’clock)! Example: mirror of 3:20 = 11:60 − 3:20 = 8:40.' },
      { heading: '4. Leap Year Century Rule', detail: 'Normal year: divisible by 4 = leap year (29 Feb).  Century year (1700, 1800, 1900, 2000, 2100): MUST be divisible by 400! (So 1900 is NOT leap; 2000 IS leap!)' },
      { heading: '5. Calendar Odd Days (mod 7)', detail: 'Ordinary year (365d) = 1 odd day.  Leap year (366d) = 2 odd days.  100 yrs = 5 odd days | 200 yrs = 3 | 300 yrs = 1 | 400 yrs = 0!  Weekday codes: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.' },
      { heading: '6. Month Odd-Day Quick List', detail: '31-day month = 3 odd days (Jan, Mar, May, Jul, Aug, Oct, Dec).  30-day = 2 (Apr, Jun, Sep, Nov).  Feb = 0 (ordinary) or 1 (leap).' },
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
      { heading: '1. Dice Opposite-Face Rules', detail: '1 common face between 2 views: spin CLOCKWISE from the common face in both views — matching positions are opposites! (Leftover number opposes the common face.)   2 common faces: the 2 remaining uncommon faces are AUTOMATIC opposites!' },
      { heading: '2. Standard vs General Dice', detail: 'In a Standard Dice, opposite faces sum to 7 (1↔6, 2↔5, 3↔4), so adjacent visible faces NEVER sum to 7.' },
      { heading: '3. Painted Cube Cut Into n³ Cubes', detail: '3 faces painted (corners) = ALWAYS 8.   2 faces painted (edges) = 12(n − 2).   1 face painted (center faces) = 6(n − 2)².   0 faces painted (hidden core) = (n − 2)³.   Always verify sum = n³!' },
      { heading: '4. Fast Figure Counting Formulas', detail: 'Triangle split into k base parts from apex: k(k+1) ÷ 2 triangles (× horizontal floors).   Square n×n grid: total squares = 1² + 2² + … + n².   Total rectangles (incl. squares) in m×n grid: [m(m+1)/2] × [n(n+1)/2]!' },
      { heading: '5. Mirror vs Water Image', detail: 'Vertical MIRROR flips LEFT ↔ RIGHT (top & bottom stay fixed).   Horizontal WATER flips TOP ↔ BOTTOM (left & right stay fixed).' },
      { heading: '6. Logical Venn Diagrams', detail: 'Check subset (All A are B: Delhi ⊂ India ⊂ Asia), partial overlap (Doctors, Women, Teachers), or disjoint (Cats, Dogs, Fish). Read carefully for "ONLY A" vs "A and B"!' },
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
