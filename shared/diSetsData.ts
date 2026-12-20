import { DojoCardItem } from '../src/data/dojoLevelsData';

export interface DISetQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctOption: string;
  targetMs: number;
  explanation: string;
  trapNote?: string;
}

export interface MultiQuestionDISet {
  id: string;
  title: string;
  examTag: string;
  kind: 'pie_chart' | 'table' | 'seating';
  description: string;
  targetTotalSec: number;
  negativePenalty: number; // e.g. 0.333 for RBI, 0.25 for SBI PO
  // Visual payload for sticky collapsible header
  pieSlices?: { label: string; angle: number; pct: number; color: string }[];
  pieTotalLabel?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
  tableNote?: string;
  seatingLabels?: string[]; // 6 or 8 seats clockwise starting top
  seatingClues?: string[];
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
