import { DojoCardItem } from '../src/data/dojoLevelsData';
import { RBI_ELITE_DI_AND_PUZZLE_SETS } from './rbiSetsElite';

export interface DISetQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctOption: string;
  targetMs: number;
  explanation: string;
  trapNote?: string;
}

export type DISetKind =
  | 'pie_chart'
  | 'pie_table'
  | 'table'
  | 'seating'
  | 'circular_mixed'
  | 'caselet'
  | 'venn_caselet'
  | 'floor_puzzle'
  | 'floor_flat'
  | 'linear_row'
  | 'parallel_row'
  | 'box_stack'
  | 'input_output';

export interface MultiQuestionDISet {
  id: string;
  title: string;
  examTag: string;
  kind: DISetKind;
  description: string;
  targetTotalSec: number;
  negativePenalty: number; // e.g. 0.333 for RBI, 0.25 for SBI PO
  // Visual payload for sticky collapsible header
  pieSlices?: { label: string; angle: number; pct: number; color: string }[];
  pieTotalLabel?: string;
  pieTableHeaders?: string[];
  pieTableRows?: string[][];
  tableHeaders?: string[];
  tableRows?: string[][];
  tableNote?: string;
  seatingLabels?: string[]; // 6 or 8 seats clockwise starting top
  seatingClues?: string[];
  seatCount?: number;
  vennLabels?: [string, string, string];
  floorCount?: number;
  rowLength?: number;
  boxCount?: number;
  caseletPassage?: string;
  puzzleClues?: string[];
  ioIllustration?: { label: string; text: string }[];
  ioExamInput?: string;
  questions: DISetQuestion[];
}

export const MULTI_Q_DI_SETS: MultiQuestionDISet[] = [
  {
    id: 'di-set-rbi-credit',
    title: 'RBI Sectoral Credit Mix (₹4,000 Cr)',
    examTag: 'RBI Grade A • Paper 1',
    kind: 'pie_chart',
    description: 'Sticky pie-chart set testing angle↔% conversion, reverse % comparison & ratio splits under −⅓ marking.',
    targetTotalSec: 180,
    negativePenalty: 1 / 3,
    pieTotalLabel: 'Total Credit = ₹4,000 Cr',
    pieSlices: [
      { label: 'MSME', angle: 108, pct: 30, color: '#133E73' },
      { label: 'Agri', angle: 72, pct: 20, color: '#0E9F6E' },
      { label: 'Housing', angle: 90, pct: 25, color: '#D49400' },
      { label: 'Infra', angle: 54, pct: 15, color: '#3B82F6' },
      { label: 'Edu', angle: 36, pct: 10, color: '#64748B' },
    ],
    questions: [
      {
        id: 'rc-q1',
        prompt: 'What is the total credit disbursed to MSME and Education combined?',
        options: ['₹1,600 Cr', '₹1,400 Cr', '₹1,800 Cr', '₹1,500 Cr'],
        correctOption: '₹1,600 Cr',
        targetMs: 25000,
        explanation: 'Add their shares first: MSME is 108° (30%) and Education is 36° (10%), so together they are 40%. Now find 40% of ₹4,000 Cr → 0.4 × 4,000 = ₹1,600 Cr.',
      },
      {
        id: 'rc-q2',
        prompt: 'Housing credit (90°) is what percent MORE than Agriculture credit (72°)?',
        options: ['25%', '20%', '5%', '18%'],
        correctOption: '25%',
        targetMs: 28000,
        explanation: 'Skip the ₹4,000 Cr total and compare the angles directly! Housing (90°) is 18° bigger than Agri (72°). Divide the gap (18) by Agri (72): 18 ÷ 72 = 1/4 = 25% more.',
        trapNote: '5% is percentage points (25% − 20%), NOT relative % more!',
      },
      {
        id: 'rc-q3',
        prompt: 'What is the ratio of Infrastructure (54°) to Housing (90°) credit?',
        options: ['3 : 5', '5 : 3', '2 : 5', '3 : 4'],
        correctOption: '3 : 5',
        targetMs: 20000,
        explanation: 'Compare their angles directly without converting to rupees: 54 : 90. Divide both numbers by 18 → 3 : 5.',
      },
      {
        id: 'rc-q4',
        prompt: 'If 20% of Agriculture credit (72°) becomes stressed (NPA), how much is stressed?',
        options: ['₹160 Cr', '₹200 Cr', '₹144 Cr', '₹180 Cr'],
        correctOption: '₹160 Cr',
        targetMs: 30000,
        explanation: 'First find Agri’s total credit: 72° = 20% of ₹4,000 Cr = ₹800 Cr. Now find the stressed 20%: 20% of ₹800 Cr = ₹160 Cr.',
      },
      {
        id: 'rc-q5',
        prompt: 'What is the average credit per sector across Housing, Infra, and Education?',
        options: ['₹666.7 Cr', '₹600 Cr', '₹750 Cr', '₹720 Cr'],
        correctOption: '₹666.7 Cr',
        targetMs: 35000,
        explanation: 'Add the three angles: 90° + 54° + 36° = 180°, which is exactly half of the pie (50% of ₹4,000 Cr = ₹2,000 Cr). Divide equally by 3 sectors: ₹2,000 ÷ 3 = ₹666.7 Cr.',
      },
    ],
  },
  {
    id: 'di-set-bank-table',
    title: 'Missing-Data Loans Table (Mains)',
    examTag: 'SBI PO Mains • −¼',
    kind: 'table',
    description: 'Deposits, Advances, Ratios & GNPA % across 4 branches. Practice Kaushik Sir’s ratio/cancel-base shortcuts.',
    targetTotalSec: 210,
    negativePenalty: 0.25,
    tableHeaders: ['Bank', 'Deposits (₹Cr)', 'Advances (₹Cr)', 'GNPA %'],
    tableRows: [
      ['Bank A', '2,000', '1,600', '5%'],
      ['Bank B', '2,500', '2,000', '4%'],
      ['Bank C', '1,500', '1,050', '8%'],
      ['Bank D', '3,000', '2,400', '2.5%'],
    ],
    tableNote: 'Credit-Deposit (CD) Ratio = (Advances ÷ Deposits) × 100. GNPA ₹ = GNPA% × Advances.',
    questions: [
      {
        id: 'bt-q1',
        prompt: 'Which bank has the LOWEST Credit-Deposit (CD) Ratio?',
        options: ['Bank C', 'Bank A', 'Bank B', 'Bank D'],
        correctOption: 'Bank C',
        targetMs: 30000,
        explanation: 'CD Ratio = Advances ÷ Deposits. Bank A (1600/2000), B (2000/2500), and D (2400/3000) all equal 80%. Bank C is only 1050 ÷ 1500 = 70% — the lowest!',
      },
      {
        id: 'bt-q2',
        prompt: 'What is the absolute Gross NPA (in ₹ Cr) of Bank B?',
        options: ['₹80 Cr', '₹100 Cr', '₹60 Cr', '₹90 Cr'],
        correctOption: '₹80 Cr',
        targetMs: 25000,
        explanation: 'GNPA % is always calculated on ADVANCES (loans given), not Deposits! Bank B’s Advances = ₹2,000 Cr. So 4% of ₹2,000 Cr = ₹80 Cr.',
        trapNote: '₹100 Cr mistakenly applies 4% to Deposits (₹2,500 Cr)!',
      },
      {
        id: 'bt-q3',
        prompt: 'What is the difference between GNPA amount of Bank A and Bank D?',
        options: ['₹20 Cr', '₹40 Cr', '₹25 Cr', '₹15 Cr'],
        correctOption: '₹20 Cr',
        targetMs: 32000,
        explanation: 'Find each bank’s GNPA on its Advances: Bank A = 5% of 1,600 = ₹80 Cr. Bank D = 2.5% of 2,400 = ₹60 Cr. Difference = ₹80 − ₹60 = ₹20 Cr.',
      },
      {
        id: 'bt-q4',
        prompt: 'Combined Advances of Bank A & B are what % of combined Deposits of Bank A & B?',
        options: ['80%', '75%', '82%', '78%'],
        correctOption: '80%',
        targetMs: 28000,
        explanation: 'Shortcut: Bank A and Bank B EACH have an 80% CD ratio! When two groups share the exact same percentage, combining them still gives 80% — no addition needed.',
      },
      {
        id: 'bt-q5',
        prompt: 'Total Gross NPA across Bank A, B, and C combined?',
        options: ['₹244 Cr', '₹260 Cr', '₹224 Cr', '₹284 Cr'],
        correctOption: '₹244 Cr',
        targetMs: 40000,
        explanation: 'Compute each bank’s GNPA on Advances: Bank A = 5% of 1,600 = ₹80 Cr, Bank B = 4% of 2,000 = ₹80 Cr, Bank C = 8% of 1,050 = ₹84 Cr. Add them: 80 + 80 + 84 = ₹244 Cr.',
      },
    ],
  },
  {
    id: 'di-set-seating-6',
    title: '6-Officer Circular Seating Puzzle',
    examTag: 'RBI Gr-A / SBI PO Pre',
    kind: 'seating',
    description: 'All 6 officers face the center. Use the circular table reference pinned above to solve all 5 positional Qs.',
    targetTotalSec: 150,
    negativePenalty: 1 / 3,
    seatingLabels: ['A', 'B', 'C', 'D', 'E', 'F'],
    seatingClues: [
      'Seats A→B→C→D→E→F are clockwise around the table.',
      'All 6 face CENTER (Left = Clockwise, Right = Anti-clockwise).',
      'Opposite pairs: A↔D, B↔E, C↔F.',
    ],
    questions: [
      {
        id: 'sp-q1',
        prompt: 'Who sits 2nd to the LEFT of A?',
        options: ['C', 'E', 'B', 'F'],
        correctOption: 'C',
        targetMs: 20000,
        explanation: 'When everyone faces the center, LEFT means moving clockwise around the table. Starting from A, 1st left is B, and 2nd left is C.',
        trapNote: 'E is 2nd to the RIGHT (anti-clockwise)!',
      },
      {
        id: 'sp-q2',
        prompt: 'Who sits immediately to the RIGHT of D?',
        options: ['C', 'E', 'B', 'F'],
        correctOption: 'C',
        targetMs: 20000,
        explanation: 'When everyone faces the center, RIGHT means moving anti-clockwise. Stepping 1 seat anti-clockwise from D lands directly on C.',
      },
      {
        id: 'sp-q3',
        prompt: 'Who sits directly OPPOSITE to B?',
        options: ['E', 'F', 'D', 'A'],
        correctOption: 'E',
        targetMs: 15000,
        explanation: 'In a 6-seat circle, the opposite person is always 3 seats away (6 ÷ 2 = 3). Count 3 seats from B: C (1), D (2), E (3) — so E is opposite B.',
      },
      {
        id: 'sp-q4',
        prompt: 'Counting anti-clockwise from F, who is 3rd from F?',
        options: ['C', 'D', 'B', 'A'],
        correctOption: 'C',
        targetMs: 22000,
        explanation: 'Move anti-clockwise (backward through the alphabet) from F: E is 1st, D is 2nd, and C is 3rd — which is also directly opposite to F.',
      },
      {
        id: 'sp-q5',
        prompt: 'Which officer sits directly between A and E (shorter side)?',
        options: ['F', 'B', 'C', 'D'],
        correctOption: 'F',
        targetMs: 18000,
        explanation: 'Look at the clockwise loop around the end: E → F → A. That places F directly between E and A on the shorter side.',
      },
    ],
  },
  {
    id: 'di-set-upi-caselet',
    title: 'Digital Payments Caselet (1,000 Cr Txns)',
    examTag: 'RBI Grade A • Paper 1',
    kind: 'caselet',
    description: 'Short 3-month UPI vs Non-UPI caselet testing quick ratios, % more, averages & shares under −⅓ marking.',
    targetTotalSec: 180,
    negativePenalty: 1 / 3,
    caseletPassage:
      'Across three months (October, November, December), a payment network processed 1,000 crore total transactions split across UPI and Non-UPI rails:\n• October: 300 crore total transactions, of which 80% were UPI.\n• November: 300 crore total transactions, of which 85% were UPI.\n• December: 400 crore total transactions, of which 90% were UPI.',
    questions: [
      {
        id: 'uc-q1',
        prompt: 'What is the ratio of Non-UPI transactions in October to Non-UPI transactions in December?',
        options: ['3 : 2', '2 : 3', '4 : 3', '5 : 3'],
        correctOption: '3 : 2',
        targetMs: 25000,
        explanation: 'Oct Non-UPI = 20% of 300 = 60 Cr. Dec Non-UPI = 10% of 400 = 40 Cr. Ratio = 60 : 40 = 3 : 2.',
      },
      {
        id: 'uc-q2',
        prompt: 'UPI transactions in December are what percent MORE than UPI transactions in October?',
        options: ['50%', '33.33%', '40%', '45%'],
        correctOption: '50%',
        targetMs: 28000,
        explanation: 'Dec UPI = 90% of 400 = 360 Cr. Oct UPI = 80% of 300 = 240 Cr. % More = (360 − 240) ÷ 240 × 100 = 50%.',
      },
      {
        id: 'uc-q3',
        prompt: 'What is the average number of UPI transactions per month across October, November, and December?',
        options: ['285 crore', '280 crore', '290 crore', '275 crore'],
        correctOption: '285 crore',
        targetMs: 32000,
        explanation: 'Total UPI = 240 + 255 + 360 = 855 Cr. Average = 855 ÷ 3 = 285 crore.',
      },
      {
        id: 'uc-q4',
        prompt: 'If 20% of November’s Non-UPI transactions were RTGS, how many crore RTGS transactions occurred in November?',
        options: ['9 crore', '12 crore', '8 crore', '15 crore'],
        correctOption: '9 crore',
        targetMs: 25000,
        explanation: 'Nov Non-UPI = 15% of 300 = 45 Cr. RTGS = 20% (1/5) of 45 = 9 crore.',
      },
      {
        id: 'uc-q5',
        prompt: 'Total Non-UPI transactions across all three months form what percentage of the 1,000 crore grand total?',
        options: ['14.5%', '15.0%', '14.0%', '13.5%'],
        correctOption: '14.5%',
        targetMs: 25000,
        explanation: 'Total Non-UPI = 60 + 45 + 40 = 145 Cr. Share = (145 ÷ 1,000) × 100 = 14.5%.',
      },
    ],
  },
  {
    id: 'di-set-branch-missing',
    title: 'Missing-Data Branch Credit Table',
    examTag: 'RBI Grade A • Paper 1',
    kind: 'table',
    description: 'Compute missing Advances from CD Ratios and Stressed Assets in ₹ Cr across 4 branches.',
    targetTotalSec: 180,
    negativePenalty: 1 / 3,
    tableHeaders: ['Branch', 'Deposits (₹ Cr)', 'CD Ratio', 'Advances', 'Stressed %'],
    tableRows: [
      ['Branch P', '500', '80%', '—', '5%'],
      ['Branch Q', '600', '75%', '—', '4%'],
      ['Branch R', '800', '70%', '—', '5%'],
      ['Branch S', '400', '85%', '—', '10%'],
    ],
    tableNote: 'Advances = CD Ratio × Deposits. Stressed Assets (₹ Cr) = Stressed % × Advances.',
    questions: [
      {
        id: 'bm-q1',
        prompt: 'What is the combined Advances (in ₹ Cr) of Branch Q and Branch R together?',
        options: ['₹1,010 Cr', '₹960 Cr', '₹1,050 Cr', '₹980 Cr'],
        correctOption: '₹1,010 Cr',
        targetMs: 28000,
        explanation: 'Q Advances = 75% of 600 = ₹450 Cr. R Advances = 70% of 800 = ₹560 Cr. Sum = ₹1,010 Cr.',
      },
      {
        id: 'bm-q2',
        prompt: 'Stressed Assets (in ₹ Cr) of Branch S form what percentage of the total Stressed Assets across all four branches?',
        options: ['34%', '28%', '30%', '36%'],
        correctOption: '34%',
        targetMs: 36000,
        explanation: 'Stressed ₹ Cr: P=20, Q=18, R=28, S=34. Total = ₹100 Cr. Branch S share = 34 ÷ 100 = 34%.',
      },
      {
        id: 'bm-q3',
        prompt: 'What is the ratio of Advances of Branch P to Advances of Branch S?',
        options: ['20 : 17', '17 : 20', '5 : 4', '10 : 9'],
        correctOption: '20 : 17',
        targetMs: 25000,
        explanation: 'P Advances = 80% of 500 = 400. S Advances = 85% of 400 = 340. Ratio 400 : 340 = 20 : 17.',
      },
      {
        id: 'bm-q4',
        prompt: 'What is the average Deposits (in ₹ Cr) per branch across all four branches?',
        options: ['₹575 Cr', '₹550 Cr', '₹600 Cr', '₹525 Cr'],
        correctOption: '₹575 Cr',
        targetMs: 22000,
        explanation: 'Total Deposits = 500 + 600 + 800 + 400 = ₹2,300 Cr. Average = 2,300 ÷ 4 = ₹575 Cr.',
      },
      {
        id: 'bm-q5',
        prompt: 'By how much (in ₹ Cr) do the Advances of Branch R exceed the Advances of Branch P?',
        options: ['₹160 Cr', '₹140 Cr', '₹180 Cr', '₹150 Cr'],
        correctOption: '₹160 Cr',
        targetMs: 25000,
        explanation: 'R Advances = ₹560 Cr; P Advances = ₹400 Cr. Difference = 560 − 400 = ₹160 Cr.',
      },
    ],
  },
  {
    id: 'pz-set-floor-6',
    title: '6-Floor Building Puzzle',
    examTag: 'RBI Grade A • Paper 1',
    kind: 'floor_puzzle',
    description: 'Place six officers (P–U) on Floors 1 to 6 using odd/even and gap clues.',
    targetTotalSec: 180,
    negativePenalty: 1 / 3,
    puzzleClues: [
      'Six officers (P, Q, R, S, T, U) live on Floors 1 (bottom) to 6 (top).',
      'P lives on an odd-numbered floor above floor 3.',
      'Exactly two floors are between P and U.',
      'R lives immediately below P.',
      'Q lives on an odd-numbered floor, but NOT on the bottom-most floor.',
      'T lives above S.',
    ],
    questions: [
      {
        id: 'fl-q1',
        prompt: 'Who lives on the topmost floor (Floor 6)?',
        options: ['T', 'P', 'R', 'Q'],
        correctOption: 'T',
        targetMs: 25000,
        explanation: 'P=5 (odd > 3) → U=2 (2 floors between) → R=4 (imm below P) → Q=3 (odd, not 1) → T=6, S=1 (T above S).',
      },
      {
        id: 'fl-q2',
        prompt: 'How many officers live between T and Q?',
        options: ['Two', 'One', 'Three', 'None'],
        correctOption: 'Two',
        targetMs: 18000,
        explanation: 'T is on Floor 6 and Q is on Floor 3; P (Floor 5) and R (Floor 4) live between them.',
      },
      {
        id: 'fl-q3',
        prompt: 'Who lives immediately below Q?',
        options: ['U', 'S', 'R', 'P'],
        correctOption: 'U',
        targetMs: 18000,
        explanation: 'Q is on Floor 3, so U on Floor 2 lives immediately below Q.',
      },
      {
        id: 'fl-q4',
        prompt: 'On which floor does S live?',
        options: ['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'],
        correctOption: 'Floor 1',
        targetMs: 18000,
        explanation: 'S occupies the bottom-most floor (Floor 1).',
      },
      {
        id: 'fl-q5',
        prompt: 'Four of the following are alike based on their floor parity (even/odd). Who is the odd one out?',
        options: ['P', 'T', 'R', 'U'],
        correctOption: 'P',
        targetMs: 22000,
        explanation: 'T(6), R(4), and U(2) live on EVEN floors, whereas P(5) lives on an ODD floor.',
      },
    ],
  },
  {
    id: 'pz-set-linear-7',
    title: '7-Analyst North-Facing Row',
    examTag: 'RBI Grade A • Paper 1',
    kind: 'linear_row',
    description: 'Arrange seven analysts (A–G) left-to-right in a straight north-facing row.',
    targetTotalSec: 180,
    negativePenalty: 1 / 3,
    puzzleClues: [
      'Seven analysts (A, B, C, D, E, F, G) face NORTH (Left = Pos 1, Right = Pos 7).',
      'C sits exactly in the middle of the row.',
      'B sits 2nd to the right of C.',
      'E sits immediately to the right of B.',
      'Exactly three persons sit between A and B.',
      'D sits immediately to the left of A.',
      'F sits to the left of G.',
    ],
    questions: [
      {
        id: 'ln-q1',
        prompt: 'Who sits at the extreme left end of the row?',
        options: ['D', 'A', 'F', 'E'],
        correctOption: 'D',
        targetMs: 25000,
        explanation: 'C=4 → B=6 → E=7 → A=2 (3 between A & B) → D=1 (imm left of A) → F=3, G=5. Extreme left = D.',
      },
      {
        id: 'ln-q2',
        prompt: 'Who sits 2nd to the left of G?',
        options: ['F', 'A', 'C', 'D'],
        correctOption: 'F',
        targetMs: 18000,
        explanation: 'G is at Pos 5. Moving 2 places left (5 − 2 = 3) lands on F.',
      },
      {
        id: 'ln-q3',
        prompt: 'How many persons sit between D and C?',
        options: ['Two', 'One', 'Three', 'Four'],
        correctOption: 'Two',
        targetMs: 18000,
        explanation: 'D is at Pos 1 and C is at Pos 4; A (Pos 2) and F (Pos 3) sit between them.',
      },
      {
        id: 'ln-q4',
        prompt: 'Who are the immediate neighbours of C?',
        options: ['F and G', 'A and G', 'F and B', 'A and F'],
        correctOption: 'F and G',
        targetMs: 18000,
        explanation: 'C (Pos 4) sits immediately between F (Pos 3) and G (Pos 5).',
      },
      {
        id: 'ln-q5',
        prompt: 'What is the position of B from the right end of the row?',
        options: ['2nd from right', '3rd from right', '4th from right', 'Extreme right'],
        correctOption: '2nd from right',
        targetMs: 18000,
        explanation: 'From the right end: E=1st, B=2nd.',
      },
    ],
  },
  {
    id: 'pz-set-io-1',
    title: 'Machine Input–Output Set (2-End Lock)',
    examTag: 'RBI Grade A • Paper 1',
    kind: 'input_output',
    description: 'Decode the 2-end lock rule (alphabetical word left + largest number right) with auto-place skipping.',
    targetTotalSec: 180,
    negativePenalty: 1 / 3,
    ioIllustration: [
      { label: 'Input', text: '42 kite 18 apple 65 dog' },
      { label: 'Step I', text: 'apple 42 kite 18 dog 65' },
      { label: 'Step II', text: 'apple dog kite 18 42 65  (Final Step)' },
    ],
    ioExamInput: '54 pen 21 bat 80 mat 33 ant',
    puzzleClues: [
      'Each step locks the alphabetically next word at the leftmost available slot AND the largest remaining number at the rightmost available slot.',
      'Auto-placed items already sitting in their target slot cost 0 steps.',
    ],
    questions: [
      {
        id: 'io-q1',
        prompt: 'How many total steps are required to complete the arrangement for the Exam Input?',
        options: ['Three', 'Four', 'Two', 'Five'],
        correctOption: 'Three',
        targetMs: 32000,
        explanation: 'Step I: ant 54 pen 21 bat mat 33 80. Step II: ant bat pen 21 mat 33 54 80. Step III: ant bat mat pen 21 33 54 80 (pen & 21 auto-placed) → 3 steps total.',
      },
      {
        id: 'io-q2',
        prompt: 'In Step II, which element sits 4th from the left end?',
        options: ['21', 'pen', 'mat', '33'],
        correctOption: '21',
        targetMs: 25000,
        explanation: 'Step II is "ant(1) bat(2) pen(3) 21(4) mat(5) 33(6) 54(7) 80(8)". 4th from left = 21.',
      },
      {
        id: 'io-q3',
        prompt: 'In Step I, how many elements sit strictly between "pen" and "33"?',
        options: ['Three', 'Two', 'Four', 'One'],
        correctOption: 'Three',
        targetMs: 25000,
        explanation: 'Step I is "ant(1) 54(2) pen(3) 21(4) bat(5) mat(6) 33(7) 80(8)". Between pos 3 and 7 sit 3 elements (21, bat, mat).',
      },
      {
        id: 'io-q4',
        prompt: 'In the Final Step, which element sits 3rd from the right end?',
        options: ['33', '54', '21', 'pen'],
        correctOption: '33',
        targetMs: 20000,
        explanation: 'Final Step is "ant bat mat pen 21 33 54 80". From right: 80(1), 54(2), 33(3).',
      },
      {
        id: 'io-q5',
        prompt: 'In Step II, what is the position of "mat" from the right end?',
        options: ['4th from right', '3rd from right', '5th from right', '2nd from right'],
        correctOption: '4th from right',
        targetMs: 22000,
        explanation: 'Step II is "ant bat pen 21 mat 33 54 80". From right: 80(1), 54(2), 33(3), mat(4).',
      },
    ],
  },
  ...RBI_ELITE_DI_AND_PUZZLE_SETS,
];

export type TriageDecision = 'attempt_now' | 'round_2' | 'hard_skip';

export interface TriageItem {
  id: string;
  topic: string;
  prompt: string;
  correct: TriageDecision;
  reason: string;
}

export const TRIAGE_ITEMS: TriageItem[] = [
  {
    id: 'tr-1',
    topic: 'Quadratic',
    prompt: 'Compare: x² + 7x − 18 = 0  vs  y² − 3y − 28 = 0',
    correct: 'attempt_now',
    reason: 'Both equations end in a negative number (c < 0), so each has one + and one − root. Answer is instant CND in 1 second — always grab these free marks!',
  },
  {
    id: 'tr-2',
    topic: 'Complex Caselet',
    prompt: '6-paragraph 3-variable Venn caselet with missing totals across 4 years for only 2 Qs.',
    correct: 'hard_skip',
    reason: 'Very low marks per minute: spending ~5 minutes just for 2 questions hurts your score. Solve 6–8 quick questions first!',
  },
  {
    id: 'tr-3',
    topic: 'Approximation',
    prompt: '√1599.8 × 24.9% of 480 = ?',
    correct: 'attempt_now',
    reason: 'Super easy sitter! Round to √1600 = 40 and 25% of 480 = 120 → 40 × 120 = 4,800 in 4 seconds.',
  },
  {
    id: 'tr-4',
    topic: 'Wrong Number Series',
    prompt: '14, 15, 32, 99, 404, 2005 (decimal check needed if unsure)',
    correct: 'round_2',
    reason: 'Follow the 30–40 second rule: if the pattern does not click quickly, save it for Round 2 after finishing all easy questions.',
  },
  {
    id: 'tr-5',
    topic: 'Data Sufficiency',
    prompt: 'DS: Is x > 2?  I. 3 < x < 7   II. x² > 4  (quick range check)',
    correct: 'attempt_now',
    reason: 'Pure logic with no heavy math — Statement I alone guarantees x > 2 (YES) in under 15 seconds!',
  },
  {
    id: 'tr-6',
    topic: 'Seating Puzzle',
    prompt: '8 persons, 2 concentric circles, variable salaries, 4 negative clues (1st pass).',
    correct: 'round_2',
    reason: 'Attempt in Round 2 with a 4-minute limit, after you finish quick marks from Syllogism and Inequality.',
  },
  {
    id: 'tr-7',
    topic: 'DI Pie Shortcut',
    prompt: '72° sector out of ₹2,500 Cr total pool?',
    correct: 'attempt_now',
    reason: 'Easy 3-second calculation: 72° is 1/5 (20%) of the circle, so 20% of ₹2,500 Cr = ₹500 Cr.',
  },
  {
    id: 'tr-8',
    topic: 'Profit & Loss Trap',
    prompt: 'Nested triple-discount + 3 faulty weight changes + partial resale of damaged goods (1 mark).',
    correct: 'hard_skip',
    reason: 'Classic time-waster trap! High chance of a silly mistake for just 1 mark under −⅓ or −¼ negative marking.',
  },
];
