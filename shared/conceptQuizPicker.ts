import type { ConceptLesson } from './conceptsTypes';
import { getFullQuestionCatalog } from './questionEngine';
import type { QuestionSpec } from './types';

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
  'q-geometry-trig-apgp': [
    'angle',
    'triangle',
    'sin',
    'cos',
    ' gp ',
    ' ap ',
    'arithmetic progression',
    'geometric progression',
  ],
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

/**
 * Picks deterministic, chapter-matched practice MCQs from the full question catalog.
 * Shared by both Mobile App (ConceptChapterCheck) and Website (ConceptChapterCheckWeb).
 */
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

  const scored = catalog
    .map((q) => ({ q, s: scoreQ(q) }))
    .filter((x) => x.s >= 5)
    .sort((a, b) => b.s - a.s);

  const fallbackPool =
    scored.length >= count
      ? scored.slice(0, Math.max(count * 5, 18)).map((x) => x.q)
      : topicPool.length > 0
      ? topicPool
      : catalog;

  const unique: Omit<QuestionSpec, 'selectionReason'>[] = [];
  const seen = new Set<string>();
  const seedVal = seed * 7919 + lesson.order * 131 + lesson.id.length * 37;
  for (const q of shuffleWithSeed(fallbackPool, seedVal)) {
    if (seen.has(q.questionKey)) continue;
    seen.add(q.questionKey);
    unique.push(q);
    if (unique.length >= count) break;
  }
  return unique;
}
