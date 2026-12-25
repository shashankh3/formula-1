import { ConceptLesson } from '../../../shared/conceptsTypes';
import { getFullQuestionCatalog } from '../../../shared/questionEngine';
import { QuestionSpec } from '../../../shared/types';
import { ReaderThemeId } from '../../utils/conceptStorage';
import { TouchLabKind } from '../FormulaTouchLab';
import { LabMode } from '../InteractiveDILab';

export interface ReaderPalette {
  id: ReaderThemeId;
  label: string;
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  divider: string;
  ink: string;
  muted: string;
  subtle: string;
  chipBg: string;
  chipBorder: string;
  amberBg: string;
  amberBorder: string;
  amberAccent: string;
  amberInk: string;
  sageBg: string;
  sageBorder: string;
  sageInk: string;
  roseBg: string;
  roseBorder: string;
  roseInk: string;
  blueBg: string;
  blueBorder: string;
  blueAccent: string;
  rememberBg: string;
  rememberInk: string;
  barBg: string;
  accentText: string;
  isDark: boolean;
}

export const READER_THEMES: Record<ReaderThemeId, ReaderPalette> = {
  paper: {
    id: 'paper',
    label: 'Paper',
    bg: '#FAF7F2',
    surface: '#FFFFFF',
    surfaceAlt: '#F4EFE6',
    border: '#E8E1D6',
    divider: '#EFE9DE',
    ink: '#1F242B',
    muted: '#5A6472',
    subtle: '#7B8494',
    chipBg: '#EFE9DE',
    chipBorder: '#E0D7C7',
    amberBg: '#FFF8E8',
    amberBorder: '#F1D48A',
    amberAccent: '#B45309',
    amberInk: '#451A03',
    sageBg: '#F1F9F5',
    sageBorder: '#CBE8DA',
    sageInk: '#14532D',
    roseBg: '#FDF3F2',
    roseBorder: '#F4CECC',
    roseInk: '#7F1D1D',
    blueBg: '#F1F5FA',
    blueBorder: '#D8E3F0',
    blueAccent: '#1D4F8A',
    rememberBg: '#0B2545',
    rememberInk: '#FFFFFF',
    barBg: '#FAF7F2',
    accentText: '#0B2545',
    isDark: false,
  },
  light: {
    id: 'light',
    label: 'Clean',
    bg: '#F4F7FB',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF2F8',
    border: '#DCE3EE',
    divider: '#E8EDF5',
    ink: '#0F172A',
    muted: '#475569',
    subtle: '#64748B',
    chipBg: '#EBF1F8',
    chipBorder: '#D6E0EE',
    amberBg: '#FFFBEB',
    amberBorder: '#FDE68A',
    amberAccent: '#B45309',
    amberInk: '#451A03',
    sageBg: '#ECFDF5',
    sageBorder: '#A7F3D0',
    sageInk: '#065F46',
    roseBg: '#FEF2F2',
    roseBorder: '#FECACA',
    roseInk: '#991B1B',
    blueBg: '#EFF6FF',
    blueBorder: '#BFDBFE',
    blueAccent: '#1E40AF',
    rememberBg: '#0B2545',
    rememberInk: '#FFFFFF',
    barBg: '#FFFFFF',
    accentText: '#0B2545',
    isDark: false,
  },
  night: {
    id: 'night',
    label: 'Night',
    bg: '#0E1522',
    surface: '#162032',
    surfaceAlt: '#1D2A42',
    border: '#27354E',
    divider: '#222F47',
    ink: '#EDF2F7',
    muted: '#9FB0C8',
    subtle: '#7B8FA9',
    chipBg: '#1D2B44',
    chipBorder: '#2D3F5F',
    amberBg: '#2A2112',
    amberBorder: '#6B4D17',
    amberAccent: '#F5B700',
    amberInk: '#FDE68A',
    sageBg: '#102A22',
    sageBorder: '#1E5B45',
    sageInk: '#86EFAC',
    roseBg: '#2D161A',
    roseBorder: '#6E2730',
    roseInk: '#FCA5A5',
    blueBg: '#14243D',
    blueBorder: '#24416E',
    blueAccent: '#7CB3FF',
    rememberBg: '#1A2D4C',
    rememberInk: '#FFFFFF',
    barBg: '#121B2B',
    accentText: '#F5C451',
    isDark: true,
  },
};

export type ChapterLabConfig =
  | { type: 'touch'; kind: TouchLabKind; label: string }
  | { type: 'di'; lab: LabMode; label: string };

export const CHAPTER_LAB_MAP: Record<string, ChapterLabConfig> = {
  'q-boats-streams': { type: 'touch', kind: 'boats', label: 'Boat & Stream Lab' },
  'q-si-ci': { type: 'touch', kind: 'si-ci', label: 'SI vs CI Tree Lab' },
  'q-profit-loss': { type: 'touch', kind: 'profit-loss', label: 'CP → MP → SP Lab' },
  'q-data-interpretation': { type: 'di', lab: 'pie', label: 'Pie Angle Converter' },
  'q-quadratic': { type: 'di', lab: 'quadratic', label: 'Quadratic Sign Lab' },
  'q-mixtures-alligation': { type: 'di', lab: 'alligation', label: 'Alligation Criss-Cross Lab' },
  'r-nonverbal-cubes-venn': { type: 'di', lab: 'venn', label: '3-Set Venn Lab' },
  'r-seating-puzzles': { type: 'di', lab: 'seating', label: 'Circular Seating Lab' },
  'r-syllogism': { type: 'di', lab: 'syllog', label: 'Syllogism Venn Lab' },
};

const CHAPTER_DIAGRAM_META: Record<
  string,
  { topicId?: string; subtopic?: string; trapTag?: string | null; prompt?: string }
> = {
  'q-vbodmas-digitalsum': { topicId: 'rbi-approx', trapTag: 'approx_rounding_trap', subtopic: 'VBODMAS' },
  'q-approximation': { topicId: 'rbi-approx', trapTag: 'approx_rounding_trap', subtopic: 'Approximation' },
  'q-pct-fractions': { topicId: 'pct-to-fractions', trapTag: 'gt_100_split_trap', subtopic: 'Fractions' },
  'q-squares-cubes-roots': { topicId: 'squares-21-50', subtopic: 'Squares & Roots' },
  'q-hcf-lcm-primes': { topicId: 'prime-tables-50', subtopic: 'Prime Tables' },
  'q-number-series': { topicId: 'number-series', trapTag: 'series_wrong_term_trap', subtopic: 'Number Series' },
  'q-quadratic': { topicId: 'quadratic', trapTag: 'quadratic_cnd_trap', subtopic: 'Quadratic' },
  'q-data-sufficiency': { topicId: 'mains-ds-qty', trapTag: 'ds_non_unique_trap', subtopic: 'Data Suff.' },
  'q-quantity-compare': { topicId: 'mains-ds-qty', trapTag: 'qty_compare_sign_trap', subtopic: 'Qty I vs II' },
  'q-ratio-crossmult': { topicId: 'data-interpretation', trapTag: 'cross_mult_trap', prompt: 'cross-mult income ratio' },
  'q-averages-deviation': { topicId: 'data-interpretation', trapTag: 'deviation_avg_trap', prompt: 'deviation average' },
  'q-profit-loss': { topicId: 'profit-loss', trapTag: 'equal_cp_vs_sp_trap', subtopic: 'Profit & Loss' },
  'q-si-ci': { topicId: 'si-ci', trapTag: 'diff_2y_vs_3y_ratio', subtopic: 'SI & CI' },
  'q-ab-successive': { topicId: 'fractions', trapTag: 'pct_more_vs_of_trap', subtopic: 'Successive %' },
  'q-time-work-pipes': { topicId: 'bank-arithmetic', subtopic: 'Work & Pipes', prompt: 'Time and work days LCM' },
  'q-tsd-trains': { topicId: 'bank-arithmetic', trapTag: 'train_ms_kmh_trap', prompt: 'train km/h m/s' },
  'q-boats-streams': { topicId: 'boats-streams', trapTag: 'roundtrip_2b_vs_2s_trap', subtopic: 'Boats' },
  'q-ages-partnership': { topicId: 'bank-arithmetic', prompt: 'age gap partnership ratio' },
  'q-mixtures-alligation': { topicId: 'bank-arithmetic', trapTag: 'alligation_trap', prompt: 'mixture milk alligation' },
  'q-pnc-probability': { topicId: 'bank-arithmetic', prompt: 'probability coins dice' },
  'q-data-interpretation': { topicId: 'data-interpretation', trapTag: 'pie_deg_pct_trap', subtopic: 'Pie Chart' },
  'r-syllogism': { topicId: 'bank-reasoning', trapTag: 'syllogism_only_few_trap', subtopic: 'Syllogism' },
  'r-inequality': { topicId: 'bank-reasoning', trapTag: 'inequality_either_or_trap', subtopic: 'Inequality' },
  'r-blood-relations': { topicId: 'bank-reasoning', subtopic: 'Blood Relations', prompt: 'blood relation father of sister of' },
  'r-coding-alphabet': { topicId: 'alphabet-codes', trapTag: 'reverse_rank_27_slip', subtopic: 'Coding' },
  'r-seating-puzzles': { topicId: 'bank-reasoning', subtopic: 'Seating', prompt: 'circular seating sits opposite to' },
  'r-input-output-ds': { topicId: 'mains-ds-qty', trapTag: 'input_output_shift_trap', subtopic: 'Input-Output' },
  'r-critical-reasoning': { topicId: 'mains-ds-qty', trapTag: 'critical_assumption_trap', subtopic: 'Critical Reasoning' },
};

export function getDiagramPropsForLesson(lesson: ConceptLesson) {
  const override = CHAPTER_DIAGRAM_META[lesson.id];
  return {
    topicId: override?.topicId ?? lesson.practiceTopicId,
    trapTag: override?.trapTag ?? null,
    subtopic: override?.subtopic ?? lesson.unit,
    prompt: override?.prompt ?? lesson.title,
  };
}

const CHAPTER_QUIZ_KEYWORDS: Record<string, string[]> = {
  'q-vbodmas-digitalsum': ['bodmas', 'simplify', 'vbodmas', 'digital', ' of '],
  'q-approximation': ['approx', '≈', 'round'],
  'q-pct-fractions': ['%', 'fraction', 'percent'],
  'q-squares-cubes-roots': ['²', '√', 'cube', '∛', 'square'],
  'q-number-system': ['divisib', 'prime', 'factor', 'integer', 'remainder', 'digit'],
  'q-hcf-lcm-primes': ['hcf', 'lcm', '×', 'table', 'prime'],
  'q-number-series': ['series', 'wrong', 'missing'],
  'q-quadratic': ['x²', 'quadratic', 'root', 'compare x'],
  'q-data-sufficiency': ['ds:', 'sufficient', 'statement i'],
  'q-quantity-compare': ['quantity i', 'q1:', 'compare'],
  'q-ratio-crossmult': ['ratio', 'income', 'saving', 'cross'],
  'q-averages-deviation': ['average', 'avg', 'deviation', 'weight'],
  'q-profit-loss': ['profit', 'loss', 'discount', 'cp', 'sp', 'markup', 'dealer'],
  'q-si-ci': ['interest', ' si ', ' ci ', 'simple interest', 'compound', 'annum', 'principal'],
  'q-ab-successive': ['%', 'successive', 'increase', 'decrease', 'reduction'],
  'q-time-work-pipes': ['work', 'days', 'pipe', 'cistern', 'efficient', 'tap'],
  'q-tsd-trains': ['train', 'km/h', 'm/s', 'speed', 'platform', 'distance'],
  'q-boats-streams': ['boat', 'stream', 'upstream', 'downstream'],
  'q-ages-partnership': ['age', 'partner', 'invest', 'capital'],
  'q-mixtures-alligation': ['mix', 'milk', 'water', 'vessel', 'alligation', 'replace'],
  'q-pnc-probability': ['probab', 'coin', 'dice', 'ball', 'arrange', 'ways'],
  'q-data-interpretation': ['pie', 'table di', 'bar graph', 'caselet', 'chart', '°', 'degree'],
  'q-mensuration': ['area', 'volume', 'circle', 'cylinder', 'cone', 'sphere', 'rect', 'perimeter'],
  'q-geometry-trig-apgp': ['angle', 'triangle', 'sin', 'cos', ' gp ', ' ap ', 'arithmetic progression', 'geometric progression'],
  'r-syllogism': ['syllog', 'only a few', 'conclusions', 'some ', 'all '],
  'r-inequality': ['≥', '≤', '>', 'either', 'inequal', 'conclusion'],
  'r-blood-relations': ['father', 'mother', 'sister', 'brother', 'uncle', 'blood', 'wife'],
  'r-direction-sense': ['north', 'south', 'east', 'west', 'direction', 'shadow'],
  'r-coding-alphabet': ['alphabet', 'letter', 'reverse', 'code', 'position'],
  'r-words-ranking': ['rank', 'alphabetical', 'row', 'left end', 'right end'],
  'r-seating-puzzles': ['sit', 'seat', 'floor', 'box', 'opposite', 'clockwise', 'facing'],
  'r-input-output-ds': ['input', 'output', 'step', 'ds:', 'sufficient'],
  'r-critical-reasoning': ['assumption', 'inference', 'argument', 'cause', 'effect'],
  'r-series-analogy-odd': ['series', 'analogy', 'odd one', 'alphanumeric'],
  'r-clocks-calendars': ['clock', 'angle', 'calendar', 'monday', 'sunday'],
  'r-nonverbal-cubes-venn': ['cube', 'dice', 'venn', 'count', 'triangle'],
};

function shuffleWithSeed<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed | 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pickChapterCheckQuestions(
  lesson: ConceptLesson,
  count = 3,
  seed = 1
): Omit<QuestionSpec, 'selectionReason'>[] {
  const catalog = getFullQuestionCatalog();
  const keywords = CHAPTER_QUIZ_KEYWORDS[lesson.id] ?? [];

  const topicPool = catalog.filter((q) => q.topicId === lesson.practiceTopicId);
  const scoreQ = (q: Omit<QuestionSpec, 'selectionReason'>) => {
    const blob = `${q.prompt} ${q.subtopic} ${q.questionKey}`.toLowerCase();
    let score = q.topicId === lesson.practiceTopicId ? 4 : 0;
    if (!q.questionKey.startsWith('card:')) score += 3;
    if (q.richExplanation) score += 2;
    for (const kw of keywords) {
      if (blob.includes(kw)) score += 3;
    }
    return score;
  };

  // Score full catalog with topic + keyword affinity so every chapter gets its exact best questions
  const scored = catalog
    .map((q) => ({ q, s: scoreQ(q) }))
    .filter((x) => x.s >= 5)
    .sort((a, b) => b.s - a.s);

  const fallbackPool = scored.length >= count ? scored.slice(0, Math.max(count * 5, 18)).map((x) => x.q) : topicPool.length > 0 ? topicPool : catalog;
  const unique: Omit<QuestionSpec, 'selectionReason'>[] = [];
  const seen = new Set<string>();
  for (const q of shuffleWithSeed(fallbackPool, seed * 7919 + lesson.order * 131 + lesson.id.length * 37)) {
    if (seen.has(q.questionKey)) continue;
    seen.add(q.questionKey);
    unique.push(q);
    if (unique.length >= count) break;
  }
  return unique;
}

const readMinCache = new Map<string, number>();

export function estimateReadMin(lesson: ConceptLesson): number {
  const cached = readMinCache.get(lesson.id);
  if (cached !== undefined) return cached;
  const blob = [
    lesson.simpleIdea,
    lesson.whyItMatters ?? '',
    ...lesson.rules.map((r) => `${r.heading} ${r.detail}`),
    lesson.workedExample.problem,
    ...lesson.workedExample.steps,
    ...(lesson.extraExamples ?? []).flatMap((e) => [e.problem, ...e.steps]),
    lesson.shortcut,
    lesson.commonTrap,
    lesson.whenToSkip ?? '',
  ].join(' ');
  const words = blob.trim().split(/\s+/).length;
  const mins = Math.max(2, Math.round(words / 180));
  readMinCache.set(lesson.id, mins);
  return mins;
}

export type RuleDetailSegment = { mode: 'chips' | 'lines' | 'text'; parts: string[] };

export function splitRuleDetail(raw: string): RuleDetailSegment {
  if (raw.includes(' | ')) {
    const parts = raw
      .split(/\s+\|\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      const allShort = parts.every((p) => p.length <= 26);
      return { mode: allShort ? 'chips' : 'lines', parts };
    }
  }
  const sentences = raw
    .split(/(?<=\.)\s{2,}(?=[A-Z0-9"'])/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (sentences.length >= 2) {
    return { mode: 'lines', parts: sentences };
  }
  return { mode: 'text', parts: [raw] };
}

export function splitRuleBlocks(raw: string): RuleDetailSegment[] {
  const paragraphs = raw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length <= 1) {
    return [splitRuleDetail(raw.trim())];
  }

  return paragraphs.map((p) => {
    if (p.includes(' | ')) {
      const colonIdx = p.indexOf(':');
      const firstPipe = p.indexOf(' | ');
      if (colonIdx > 0 && colonIdx < firstPipe && colonIdx < 90) {
        const lead = p.slice(0, colonIdx + 1).trim();
        const rest = p.slice(colonIdx + 1).trim();
        const parts = rest
          .split(/\s+\|\s+/)
          .map((s) => s.trim())
          .filter(Boolean);
        return parts.length >= 2
          ? { mode: 'lines', parts: [lead, ...parts] }
          : { mode: 'text', parts: [p] };
      }
      return splitRuleDetail(p);
    }
    return splitRuleDetail(p);
  });
}
