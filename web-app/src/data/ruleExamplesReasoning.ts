import type { RuleQuickExample } from './ruleExamplesQuant';

/**
 * Instant, single-glance examples shown right below every Reasoning Core Rule
 * in the web Library reader (12 chapters, 75 rules).
 */
export const REASONING_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  // 25. r-syllogism (8)
  'r-syllogism:0': {
    prompt: '"All Cats are Dogs. No Dog is Bird." → Can any Cat be a Bird?',
    steps: 'Cat sits completely inside Dog, and Dog has a wall against Bird',
    answer: 'No (Definitely False)',
  },
  'r-syllogism:1': {
    prompt: '"Only a few Pens are Blue." Check: (I) All Pens being Blue is possible? (II) All Blue being Pens?',
    steps: 'Some Pens are NOT Blue blocks (I), nothing blocks Blue sitting inside Pens (II)',
    answer: 'I False,  II True',
  },
  'r-syllogism:2': {
    prompt: '"Only Mango is Fruit." Can some Fruit be Apple?',
    steps: 'Fruit belongs exclusively inside Mango — walled off from Apple',
    answer: 'No (Definitely False)',
  },
  'r-syllogism:3': {
    prompt: '"Some A are B. Some B are C." Check: (I) All A are C (def) vs (II) Some A being C (poss).',
    steps: 'A & C may not touch (I fails) · One valid overlap exists (II holds)',
    answer: 'I False,  II True',
  },
  'r-syllogism:4': {
    prompt: 'Unknown link A & C: (I) Some A are C   (II) No A is C',
    steps: 'Both false alone + same elements (A, C) + valid Some + No pair',
    answer: 'Either I or II follows',
  },
  'r-syllogism:5': {
    prompt: '"All A are B. All B are C." → Does "No A is C" ever follow?',
    steps: 'Purely positive statements can NEVER produce a negative conclusion',
    answer: 'Never (False)',
  },
  'r-syllogism:6': {
    prompt: 'Code "P @ Q" means "Only a few Q are P". Decode "A @ B".',
    steps: 'Flip the order first — second letter goes FIRST!',
    answer: 'Only a few B are A',
  },
  'r-syllogism:7': {
    prompt: 'Target conclusion: "Some X cannot be Y". First elimination step?',
    steps: 'Instantly delete any option with NO negative ("No" / "Some not" / "Only a few") statement',
    answer: 'All-positive options dropped',
  },

  // 26. r-inequality (7)
  'r-inequality:0': {
    prompt: 'A ≥ B > C = D. Relation between A and D?',
    steps: 'Signs along path: ≥, >, = → strict ">" outranks all others',
    answer: 'A > D',
  },
  'r-inequality:1': {
    prompt: 'P > Q ≤ R. Definite relation between P and R?',
    steps: 'Signs flip direction (> then ≤) → bridge is broken',
    answer: 'No definite relation',
  },
  'r-inequality:2': {
    prompt: 'Proven: P ≥ S. Conclusions: I. P > S   II. P = S',
    steps: 'Each is false alone, yet ≥ guarantees one of (> or =) holds',
    answer: 'Either I or II',
  },
  'r-inequality:3': {
    prompt: 'Broken path P & S. Conclusions: I. P > S   II. P ≤ S',
    steps: 'Together I and II cover all 3 signs: >, <, and =',
    answer: 'Either I or II',
  },
  'r-inequality:4': {
    prompt: 'A > B < C = D; C ≥ E. Check A vs E and D vs E.',
    steps: 'Ignore broken A–B–C link; use the semicolon bridge D = C ≥ E',
    answer: 'D ≥ E (True)',
  },
  'r-inequality:5': {
    prompt: 'Proven: V < T. Is conclusion "V ≤ T" True or False?',
    steps: 'Strict truth forbids equality → inclusive "≤" is NOT definite',
    answer: 'FALSE',
  },
  'r-inequality:6': {
    prompt: 'Legend: Ω = >,  β = ≤,  × = =. Decode "A Ω B × C".',
    steps: 'Swap symbols immediately from your scratchpad corner',
    answer: 'A > B = C  ⇒  A > C',
  },

  // 27. r-blood-relations (6)
  'r-blood-relations:0': {
    prompt: 'Check "X is Grandmother of Y" when option reads "X is brother of M…"',
    steps: 'Grandmother MUST be female (−) → brother (+) kills option instantly',
    answer: 'Eliminate option in 1s',
  },
  'r-blood-relations:1': {
    prompt: 'Find generation gap for "A is father of B, B is mother of C".',
    steps: 'A → B (+1) and B → C (+1) → total gap A to C = +2 (Grandparent)',
    answer: 'Gap +2 (Grandfather)',
  },
  'r-blood-relations:2': {
    prompt: '"S is father of T. T is daughter of V." Gender of V?',
    steps: 'Since S is the father, V MUST be T’s mother (−) and married to S',
    answer: 'V is Female (Mother)',
  },
  'r-blood-relations:3': {
    prompt: '"A is brother of B. B is sibling of C." What is C to A?',
    steps: 'C has no gender clue → could be brother OR sister',
    answer: 'Cannot be determined',
  },
  'r-blood-relations:4': {
    prompt: 'What is "my mother’s brother’s daughter" to me?',
    steps: 'Mother’s side = Maternal Uncle’s daughter',
    answer: 'Maternal Cousin',
  },
  'r-blood-relations:5': {
    prompt: 'A woman points to a man: "He is my father’s only son." Who is he?',
    steps: 'Speaker is female (−) → "father’s only son" ≠ speaker, it’s her brother!',
    answer: 'Her Brother',
  },

  // 28. r-direction-sense (6)
  'r-direction-sense:0': {
    prompt: 'Code: "A*B(18)" means "A is (n−10)m North of B". Plot it.',
    steps: 'Apply offset first: 18 − 10 = 8m → draw A 8m North of B',
    answer: 'A is 8m North of B',
  },
  'r-direction-sense:1': {
    prompt: 'Walk South, then turn LEFT. Which direction are you facing?',
    steps: 'Facing South flips left/right vs North → Left turns EAST',
    answer: 'Facing EAST',
  },
  'r-direction-sense:2': {
    prompt: 'Walk 10m N, 4m E, 6m S, 4m W. Net position?',
    steps: 'N/S: 10−6 = 4m N · E/W: 4−4 = 0m',
    answer: '4m North of start',
  },
  'r-direction-sense:3': {
    prompt: 'A = (5, 7), B = (2, 3). Direction of A with respect to B?',
    steps: '(x_A − x_B, y_A − y_B) = (+3, +4) → (+, +) quadrant',
    answer: 'North-East (5 units)',
  },
  'r-direction-sense:4': {
    prompt: '6 km East, then 8 km North. Straight-line distance?',
    steps: 'Classic triplet (6, 8, 10) → √(36 + 64) = 10',
    answer: '10 km',
  },
  'r-direction-sense:5': {
    prompt: 'At Sunrise, Ravi faces a friend whose shadow falls to Ravi’s RIGHT. Ravi faces?',
    steps: 'Sunrise shadow falls WEST → West is to Ravi’s right → Ravi faces NORTH',
    answer: 'North',
  },

  // 29. r-coding-alphabet (6)
  'r-coding-alphabet:0': {
    prompt: 'Find ranks of R and K without counting from A.',
    steps: 'R sits right after O(15) in CFILORUX → 18 · K sits right after J(10) → 11',
    answer: 'R = 18,  K = 11',
  },
  'r-coding-alphabet:1': {
    prompt: 'Opposite letter of G and of M?',
    steps: 'GT Road → G ↔ T (7+20=27) · MaN → M ↔ N (13+14=27)',
    answer: 'T  and  N',
  },
  'r-coding-alphabet:2': {
    prompt: 'Count alphabet pairs in "TABLE" (forward & backward).',
    steps: 'Ranks: T=20(1), A=1(2), B=2(3), L=12(4), E=5(5) → A–B (diff 1) & B–E (diff 3)',
    answer: '2 pairs (A–B,  B–E)',
  },
  'r-coding-alphabet:3': {
    prompt: '"red sky blue" = "la mo ti", "sky is high" = "ti nu pa". Code for "sky"?',
    steps: 'Only "sky" and "ti" appear in both sentences',
    answer: 'sky = ti',
  },
  'r-coding-alphabet:4': {
    prompt: 'Rule: "If 1st is vowel & last is odd digit, swap codes." Check "A 4 # 7".',
    steps: '1st = A (vowel ✓) & last = 7 (odd digit ✓) → swap their codes!',
    answer: 'Use code(7) ... code(A)',
  },
  'r-coding-alphabet:5': {
    prompt: 'Apply "odd +1, even −1" to 4729, then find 2nd highest digit.',
    steps: '4→3, 7→8, 2→1, 9→10(0) → digits {8, 3, 1, 0} → 2nd highest',
    answer: '3',
  },

  // 30. r-words-ranking (6)
  'r-words-ranking:0': {
    prompt: 'Letters 4, 5, 6, 10 of "UNIVERSITY" (without jumbling):',
    steps: '4=V, 5=E, 6=R, 10=Y → directly spells VERY',
    answer: 'VERY',
  },
  'r-words-ranking:1': {
    prompt: 'Clue: "9 letters; L is 9th; T is 4 places left of L."',
    steps: 'Lock fixed slots first: L = 9 → T = 9 − 4 = 5',
    answer: '_ _ _ _ T _ _ _ L',
  },
  'r-words-ranking:2': {
    prompt: 'Form a 4-letter word from E, A, L, M.',
    steps: 'Test anagram twins: MEAL, MALE, LAME → 3 valid words!',
    answer: 'Multiple words (pick Y)',
  },
  'r-words-ranking:3': {
    prompt: 'Ravi is 12th from left and 15th from right. Total students?',
    steps: 'Total = L + R − 1 = 12 + 15 − 1',
    answer: '26 students',
  },
  'r-words-ranking:4': {
    prompt: 'Total = 20, A is 14th from left, B is 12th from right. Min between?',
    steps: 'L + R = 26 > 20 (overlap!) → (26 − 20) − 2 = 4',
    answer: 'Min = 4 people',
  },
  'r-words-ranking:5': {
    prompt: '6 people: "R is shorter than only 2 people." Which slot?',
    steps: 'Draw _ > _ > _ > _ > _ > _ → exactly 2 people taller → slot 3',
    answer: 'Slot 3 (3rd tallest)',
  },

  // 31. r-seating-puzzles (6)
  'r-seating-puzzles:0': {
    prompt: 'At 6 o’clock seat facing CENTER, which way is LEFT?',
    steps: 'Facing center → LEFT moves Clockwise (toward 7 o’clock / screen left)',
    answer: 'Clockwise (toward 7)',
  },
  'r-seating-puzzles:1': {
    prompt: '8 people in a circle: seat #2 sits opposite which seat?',
    steps: 'N ÷ 2 = 4 seats away → 2 + 4 = seat #6',
    answer: 'Seat #6',
  },
  'r-seating-puzzles:2': {
    prompt: '"A is 2nd left of B, who faces center." Who faces center?',
    steps: '"who / which" always points to the NEAREST person (B)',
    answer: 'B faces center',
  },
  'r-seating-puzzles:3': {
    prompt: 'Clues: (i) X is on floor 4 (ii) 2 floors between X & Y (iii) Y ≠ 7.',
    steps: 'Lock X=4 → Y could be 7 or 1 → cross out 7 → Y = 1 instantly!',
    answer: 'X = 4,  Y = 1',
  },
  'r-seating-puzzles:4': {
    prompt: 'Two parallel rows: A faces South at top; B sits opposite A facing North.',
    steps: 'A’s left is screen RIGHT; B’s left is screen LEFT (mirror image!)',
    answer: 'Opposite left/right arrows',
  },
  'r-seating-puzzles:5': {
    prompt: 'In Prelims, a floor puzzle still has 3 dead branches at 95 seconds.',
    steps: 'Cut loss immediately — bank 1-liners & return only after easy marks',
    answer: 'Skip & revisit',
  },

  // 32. r-input-output-ds (5)
  'r-input-output-ds:0': {
    prompt: 'Final line: "ball 12 kite 24 tree 38". Spot the machine rule.',
    steps: 'Words A→Z interleaved with numbers ascending (odd/even positions)',
    answer: 'Word (A–Z) + Num (Low→High)',
  },
  'r-input-output-ds:1': {
    prompt: 'Input: "cat 42 ant 18" → Step I: "ant cat 42 18". Track speed?',
    steps: 'Only 1 word ("ant") moved in Step I → 1 element per step',
    answer: '1 item per step',
  },
  'r-input-output-ds:2': {
    prompt: '42 → 6,  37 → 10,  51 → 6 (Mains digit math)',
    steps: 'Digit sum rule: 4+2=6, 3+7=10, 5+1=6',
    answer: 'Sum of digits',
  },
  'r-input-output-ds:3': {
    prompt: 'Sort target is alphabetical; "apple" is already at index 1.',
    steps: 'Machine skips "apple" for FREE and places the 2nd word in Step I',
    answer: '0 steps spent on "apple"',
  },
  'r-input-output-ds:4': {
    prompt: '"Who is 2nd tallest?" Combined clues allow A > B > C or A > C > B.',
    steps: '2nd tallest could be B OR C → not unique',
    answer: 'Not sufficient',
  },

  // 33. r-critical-reasoning (8)
  'r-critical-reasoning:0': {
    prompt: '"Install CCTV to cut shoplifting." Test: "CCTV discourages shoplifters."',
    steps: 'Negate: "CCTV does NOT discourage shoplifters" → plan collapses!',
    answer: 'Valid implicit assumption',
  },
  'r-critical-reasoning:1': {
    prompt: '"In spite of delays, passengers did not protest." Valid assumption?',
    steps: '"In spite of" shows surprise → passengers normally protest delays',
    answer: 'Delays normally cause protests',
  },
  'r-critical-reasoning:2': {
    prompt: 'Passage: "AI aids doctors." Compare: (A) "Replaces all doctors" vs (B) "May help".',
    steps: 'Reject extreme "all" → favour balanced "may help"',
    answer: 'Option B',
  },
  'r-critical-reasoning:3': {
    prompt: 'Problem: "Rising traffic accidents." Action: (A) Ban all cars (B) Enforce speed cameras.',
    steps: 'A is impractical/extreme · B is legal, targeted, and practical',
    answer: 'Only Action B valid',
  },
  'r-critical-reasoning:4': {
    prompt: '(1) Digital fraud jumped 5×.  (2) RBI formed a fraud committee.',
    steps: 'Fraud surge triggered the committee → (1) caused (2)',
    answer: '(1) Cause,  (2) Effect',
  },
  'r-critical-reasoning:5': {
    prompt: '"Should firms ban AI hiring?" Arg: "Yes, biased training data hides unfairness."',
    steps: 'Directly attacks fairness & core risk mentioned in the question',
    answer: 'Strong argument',
  },
  'r-critical-reasoning:6': {
    prompt: 'Survey: "Most buyers of toys are adults." Conclusion: "Adults play with toys."',
    steps: 'Flaw: buyer (parent) ≠ consumer (child)!',
    answer: 'Scope trap (False)',
  },
  'r-critical-reasoning:7': {
    prompt: '80% earn >₹5k, 70% are supervisors. I: All supervisors >₹5k. II: <100% do.',
    steps: 'Overlap can be 50%–70% → either all 70% fit inside 80%, or not',
    answer: 'Either I or II',
  },

  // 34. r-series-analogy-odd (5)
  'r-series-analogy-odd:0': {
    prompt: 'In an alphanumeric row, find the "5th to the LEFT of 12th from RIGHT".',
    steps: 'Opposite sides → ADD: 12 + 5 = 17th from RIGHT',
    answer: '17th from RIGHT',
  },
  'r-series-analogy-odd:1': {
    prompt: 'Count digits "preceded by a symbol and followed by a vowel": e.g. # 4 E',
    steps: 'Match exact template [Symbol] [Digit] [Vowel] while scanning left→right',
    answer: 'Matches template # 4 E',
  },
  'r-series-analogy-odd:2': {
    prompt: '3 : 28 :: 5 : ?',
    steps: 'Step (1) Cube + 1: 3³ + 1 = 28 → 5³ + 1 = 125 + 1',
    answer: '126',
  },
  'r-series-analogy-odd:3': {
    prompt: 'Odd one out: 17, 29, 41, 51',
    steps: '17, 29, 41 are all prime · 51 = 3 × 17 (composite)',
    answer: '51',
  },
  'r-series-analogy-odd:4': {
    prompt: 'Fill: a _ b a _ b a _ b  (length 9)',
    steps: 'Split into 3 equal blocks of 3: [a_b] [a_b] [a_b] → insert c',
    answer: 'c, c, c  (acb acb acb)',
  },

  // 35. r-clocks-calendars (6)
  'r-clocks-calendars:0': {
    prompt: 'Angle between clock hands at 3:20?',
    steps: '|30(3) − 5.5(20)| = |90 − 110| = 20°',
    answer: '20°',
  },
  'r-clocks-calendars:1': {
    prompt: 'How many times are clock hands at 90° in 24 hours?',
    steps: '22 times in 12 hours × 2',
    answer: '44 times',
  },
  'r-clocks-calendars:2': {
    prompt: 'Mirror image time of 3:20?',
    steps: '11:60 − 3:20 = 8:40',
    answer: '8:40',
  },
  'r-clocks-calendars:3': {
    prompt: 'Which century year is a leap year: 1900 or 2000?',
    steps: '1900 ÷ 400 ≠ integer (No) · 2000 ÷ 400 = 5 (Yes)',
    answer: '2000 only',
  },
  'r-clocks-calendars:4': {
    prompt: 'If 1 Jan 2023 was Sunday, what day was 1 Jan 2024?',
    steps: '2023 is ordinary (365 days) = +1 odd day → Sunday + 1',
    answer: 'Monday',
  },
  'r-clocks-calendars:5': {
    prompt: 'Add odd days from March to May (3 full months):',
    steps: 'Mar (3) + Apr (2) + May (3) = 8 mod 7 = 1 odd day',
    answer: '1 odd day',
  },

  // 36. r-nonverbal-cubes-venn (6)
  'r-nonverbal-cubes-venn:0': {
    prompt: 'View 1: [2, 3, 5] CW · View 2: [2, 6, 4] CW. Opposite of 3?',
    steps: 'Common face is 2 → spin CW: 2→3→5 and 2→6→4 → 3 pairs with 6',
    answer: '6  (and 5↔4, 2↔1)',
  },
  'r-nonverbal-cubes-venn:1': {
    prompt: 'Standard die shows 2 on top. What is on the bottom?',
    steps: 'Standard die opposites always sum to 7 → 7 − 2',
    answer: '5',
  },
  'r-nonverbal-cubes-venn:2': {
    prompt: 'Painted cube cut into 4×4×4 (n = 4). How many 1-face painted cubes?',
    steps: '6(n − 2)² = 6 × 2² = 6 × 4',
    answer: '24 cubes',
  },
  'r-nonverbal-cubes-venn:3': {
    prompt: 'Triangle split into 4 base sections from apex. Total triangles?',
    steps: 'k(k+1) ÷ 2 = 4 × 5 ÷ 2',
    answer: '10 triangles',
  },
  'r-nonverbal-cubes-venn:4': {
    prompt: 'Does the letter "M" look identical in a Mirror vs Water image?',
    steps: 'Mirror flips L↔R (M stays M ✓) · Water flips T↔B (M becomes W)',
    answer: 'Same in Mirror only',
  },
  'r-nonverbal-cubes-venn:5': {
    prompt: 'Best Venn diagram for: Delhi, India, Asia',
    steps: 'Delhi sits completely inside India, which sits inside Asia',
    answer: '3 concentric circles',
  },
};
