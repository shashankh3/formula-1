import { ASHISH_ARORA_TIPS } from '../../shared/ashishAroraTips';
import { NAVNEET_TIWARI_TIPS } from '../../shared/navneetTiwariTips';
import { CONCEPT_MASTERY_GUIDES } from '../../shared/conceptMasteryGuide';
import { QUANT_CONCEPTS } from '../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../shared/conceptsReasoning';
import { MULTI_Q_DI_SETS, TRIAGE_ITEMS } from '../../shared/diSetsData';
import { DUAL_MASTER_TOOLKIT } from '../../shared/dualMasterToolkit';
import {
  ENGLISH_PASSAGES,
  OBJECTIVE_ENGLISH_CHAPTERS,
  OBJECTIVE_ENGLISH_QUESTIONS,
  OBJECTIVE_ENGLISH_RULES,
  PAPER2_BLUEPRINT,
  PAPER2_ESSAY_BLUEPRINTS,
  PAPER2_EXAM_DAY_RULES,
  PAPER2_MODEL_ESSAYS,
  PAPER2_MODEL_PRECIS,
  PAPER2_PRACTICE_PROMPTS,
  PAPER2_SELF_RUBRIC,
  PRECIS_GOLDEN_RULES,
} from '../../shared/englishData';
import {
  EXAM_TRACKS,
  BANK_RBI_LEVELS,
  BANK_RBI_APPLIED_QUESTIONS,
  SKILL_PILLARS,
} from '../../shared/examCatalog';
import { GA_ABBREVIATIONS } from '../../shared/gaAbbreviations';
import { GA_CAPSULE_OVERVIEWS } from '../../shared/gaCapsuleOverviews';
import {
  ALL_GA_CAPSULES,
  GA_ACRONYM_FACTS,
  GA_ELITE_CHEAT_SHEET,
  GA_NUMBER_FACTS,
  GA_ONELINER_FACTS,
  GA_PIB_MONTHS,
  GA_QUESTION_BY_ID,
  GA_REPORT_MATRIX,
  ALL_GA_QUESTIONS,
} from '../../shared/gaData';
import { LIVE_MPC_SNAPSHOT } from '../../shared/gaEngine';
import { QUANT_RULE_EXAMPLES } from '../../shared/ruleExamplesQuant';
import { REASONING_RULE_EXAMPLES } from '../../shared/ruleExamplesReasoning';
import type { RuleQuickExample } from '../../shared/ruleExamplesTypes';
import {
  STUDIFIED_CHECKLIST_STEPS,
  STUDIFIED_PLAYBOOK_CARDS,
} from '../../shared/studifiedPlaybook';

interface KnowledgeDoc {
  id: string;
  groupKey: string;
  section: 'ga' | 'quant' | 'reasoning' | 'english' | 'toolkit' | 'app';
  title: string;
  searchText: string;
  titleTokens: Set<string>;
  tokens: Set<string>;
  snippet: string;
  priorityBoost?: number;
}

const STOP_WORDS = new Set([
  'the', 'is', 'are', 'was', 'were', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'and', 'or',
  'with', 'by', 'from', 'at', 'as', 'it', 'this', 'that', 'these', 'those', 'be', 'can', 'will',
  'what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'tell', 'me', 'about',
  'explain', 'give', 'show', 'make', 'simple', 'easy', 'very', 'please', 'help', 'understand',
  'like', 'beginner', 'short', 'quick', 'rule', 'trick', 'method', 'question', 'answer', 'does',
  'do', 'did', 'have', 'has', 'had', 'not', 'no', 'more', 'most', 'some', 'any', 'all', 'our',
  'my', 'your', 'you', 'i', 'we', 'they', 'their', 'there', 'here', 'just', 'also', 'into', 'out',
  'up', 'down', 'between', 'under', 'over', 'per', 'vs', 'difference', 'use', 'using', 'used',
  'mean', 'means', 'word', 'words', 'way', 'best', 'teach', 'learn', 'chapter',
]);

const QUERY_SYNONYMS: Record<string, string[]> = {
  jsm: ['junior', 'satisfaction', 'weighted', 'average'],
  junior: ['jsm', 'satisfaction', 'average'],
  ci: ['compound', 'interest', 'pascal', '3:3:1', '2:1'],
  si: ['simple', 'interest'],
  pascal: ['3:3:1', '2:1', 'compound', 'interest'],
  pnl: ['profit', 'loss', 'markup', 'discount'],
  'p&l': ['profit', 'loss', 'markup', 'discount'],
  cp: ['cost', 'price', 'profit', 'loss', 'mp'],
  mp: ['marked', 'price', 'discount', 'cp'],
  sp: ['selling', 'price', 'profit', 'loss'],
  tsd: ['time', 'speed', 'distance', 'train', 'stoppage'],
  pnc: ['permutation', 'combination', 'probability'],
  'p&c': ['permutation', 'combination', 'probability'],
  di: ['data', 'interpretation', 'pie', 'table', 'caselet'],
  ds: ['data', 'sufficiency', 'unique'],
  bodmas: ['vbodmas', 'vinculum', 'digital', 'sum', 'simplification'],
  vbodmas: ['bodmas', 'vinculum', 'digital', 'sum', 'simplification'],
  approx: ['approximation', 'rounding'],
  quad: ['quadratic', 'roots', 'cnd'],
  ab: ['constant', 'product', 'successive'],
  syllog: ['syllogism', 'only', 'few', 'reverse', 'venn'],
  syllogism: ['only', 'few', 'reverse', 'venn'],
  ineq: ['inequality', 'either', 'bridge', 'strict'],
  seating: ['puzzle', 'circular', 'thread', 'clockwise'],
  puzzle: ['seating', 'floor', 'box', 'thread'],
  cr: ['critical', 'reasoning', 'assumption', 'inference', 'negation'],
  io: ['input', 'output', 'machine'],
  blood: ['relation', 'gender', 'generation', 'spouse'],
  kaushik: ['mohanty', 'career', 'definer', 'jsm', 'pascal', 'unitary'],
  mohanty: ['kaushik', 'career', 'definer'],
  ashish: ['arora', 'studified', 'checklist'],
  arora: ['ashish', 'studified', 'checklist'],
  behrupiya: ['ratio', 'imposter', 'karan', 'speed', 'trick'],
  sabka: ['maalik', 'di', 'ratio', 'speed', 'trick'],
  dal: ['badlu', 'percentage', 'swap', 'speed', 'trick'],
  badlu: ['dal', 'percentage', 'swap', 'speed', 'trick'],
  highway: ['average', 'leader', 'group', 'speed', 'trick'],
  slab: ['ci', 'si', 'compound', 'interest', 'speed', 'trick'],
  newton: ['quadratic', 'roots', 'plus', 'minus', 'speed', 'trick'],
  third: ['eye', 'seesaw', 'balance', 'average', 'alligation', 'speed', 'trick'],
  dmt: ['domestic', 'money', 'transfer', 'remitter', 'cash'],
  mule: ['money', 'mule', 'sop', '7', '30'],
  mpc: ['repo', 'sdf', 'msf', 'crr', 'slr', 'policy', 'rate', 'rbi'],
  repo: ['mpc', 'sdf', 'msf', 'crr', 'slr', 'policy'],
  gnpa: ['npa', 'advances', 'cd', 'ratio', 'banking'],
  sync: ['code', 'device', 'cloud', 'progress', 'cross'],
  dojo: ['decks', 'cards', 'match', 'madness', 'fractions', 'squares', 'cubes'],
  app: ['website', 'quantflow', 'features', 'library', 'decks', 'analytics', 'ledger'],
  // Finance & Banking Quant
  ear: ['effective', 'annual', 'rate', 'compounding', 'quarterly', 'nominal'],
  nim: ['net', 'interest', 'margin', 'nii', 'earning', 'assets'],
  nii: ['net', 'interest', 'income', 'nim', 'earned', 'expended'],
  fisher: ['real', 'nominal', 'inflation', 'exact', 'interest'],
  ytm: ['bond', 'yield', 'maturity', 'zero', 'coupon', 'price', 'inverse'],
  bond: ['ytm', 'zero', 'coupon', 'face', 'value', 'inverse', 'yield'],
  bep: ['break', 'even', 'fixed', 'cost', 'variable', 'contribution', 'units'],
  breakeven: ['break', 'even', 'fixed', 'cost', 'variable', 'contribution', 'units'],
  quick: ['acid', 'test', 'current', 'ratio', 'inventory', 'prepaid'],
  'acid-test': ['quick', 'ratio', 'inventory', 'prepaid', 'current'],
  multiplier: ['money', 'crr', 'deposit', 'credit', 'creation'],
  rule72: ['double', 'tripling', '114', 'compounding'],
  '72': ['double', '114', 'triple', 'compounding', 'rule'],
  '114': ['triple', '72', 'double', 'compounding', 'rule'],
  // RBI Statutes & Crossover GA
  eblr: ['external', 'benchmark', 'lending', 'rate', 'reset', 'transmission', 'repo'],
  mss: ['market', 'stabilisation', 'scheme', 'sterilise', 'forex', 'omo'],
  pca: ['prompt', 'corrective', 'action', 'crar', 'nnpa', 'leverage', 'roa'],
  deaf: ['unclaimed', 'udgam', '10', 'years', 'inoperative', 'deposit'],
  lcr: ['liquidity', 'coverage', 'ratio', 'hqla', '30', 'days', 'nsfr'],
  nsfr: ['net', 'stable', 'funding', 'ratio', '365', 'year', 'lcr'],
  bop: ['balance', 'payments', 'capital', 'current', 'account', 'fdi', 'ecb', 'remittances'],
  primary: ['deficit', 'fiscal', 'interest', 'payments', 'zero'],
  '44a': ['amalgamation', 'merger', 'voluntary', 'rbl', 'emirates', 'nbd'],
  '12(2)': ['voting', 'rights', '26%', 'cap', 'private', 'bank'],
  '22': ['sole', 'note', 'issue', 'banknotes', 'rbi', 'act'],
  // DI, Puzzles & I/O
  venn: ['three', 'circle', 'caselet', 'exactly', 'least', 'most', 'upi', 'cards', 'netbanking'],
  flat: ['floor', 'west', 'east', 'puzzle', 'residential'],
  parallel: ['dual', 'row', 'north', 'south', 'diagonal'],
  box: ['stack', 'vertical', 'files', 'puzzle', 'rbi'],
  mixed: ['circular', 'inside', 'outside', 'facing', 'seating'],
  // Objective English & Paper II Descriptive
  english: ['grammar', 'error', 'spotting', 'cloze', 'reading', 'comprehension', 'parajumble', 'connector', 'swap', 'filler'],
  rc: ['reading', 'comprehension', 'passage', 'tone', 'inference', 'eblr'],
  cloze: ['blank', 'filler', 'polarity', 'word', 'swap', 'mule'],
  parajumble: ['para', 'jumble', 'opener', 'mandatory', 'pair', 'connector'],
  precis: ['précis', 'summary', 'one-third', 'compression', 'title', 'paper'],
  précis: ['precis', 'summary', 'one-third', 'compression', 'title', 'paper'],
  essay: ['descriptive', 'paper', 'rubric', 'word', 'count', 'prompt', 'short'],
  descriptive: ['paper', 'essay', 'precis', 'précis', 'rubric', '45', '30'],
  rubric: ['self', 'scoring', 'checklist', '10-point', 'paper'],
  subjunctive: ['mandative', 'ensure', 'base', 'verb', 'recommend', 'insist'],
  inversion: ['scarcely', 'hardly', 'sooner', 'seldom', 'never', 'rarely'],
  pure: ['quant', 'mains', 'reas', 'exclude', 'filter'],
  cheat: ['rapid', 'sheet', '1-page', 'master', 'summary', 'revision'],
};

const ALL_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...QUANT_RULE_EXAMPLES,
  ...REASONING_RULE_EXAMPLES,
};

let cachedDocs: KnowledgeDoc[] | null = null;
let cachedIdf: Map<string, number> | null = null;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9₹%./:+-]+/g, ' ')
    .split(/\s+/)
    .map((tok) => tok.replace(/^[./:+-]+|[./:+-]+$/g, ''))
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
}

function expandTokens(rawTokens: string[]): { primary: Set<string>; expanded: Set<string> } {
  const primary = new Set(rawTokens);
  const expanded = new Set(rawTokens);
  for (const tok of rawTokens) {
    const syns = QUERY_SYNONYMS[tok];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return { primary, expanded };
}

function addDoc(
  docs: KnowledgeDoc[],
  input: Omit<KnowledgeDoc, 'tokens' | 'titleTokens' | 'searchText'> & { rawSearch: string }
): void {
  const searchText = input.rawSearch.toLowerCase();
  docs.push({
    id: input.id,
    groupKey: input.groupKey,
    section: input.section,
    title: input.title,
    searchText,
    titleTokens: new Set(tokenize(input.title)),
    tokens: new Set(tokenize(`${input.title} ${input.rawSearch}`)),
    snippet: input.snippet,
    priorityBoost: input.priorityBoost ?? 0,
  });
}

function buildIndex(): { docs: KnowledgeDoc[]; idf: Map<string, number> } {
  if (cachedDocs && cachedIdf) return { docs: cachedDocs, idf: cachedIdf };
  const docs: KnowledgeDoc[] = [];

  // 1. Live RBI MPC Snapshot (top policy anchor)
  const mpcMetrics = LIVE_MPC_SNAPSHOT.metrics
    .map((m) => `${m.label}: ${m.value} (${m.delta})`)
    .join(' | ');
  addDoc(docs, {
    id: 'live-mpc-snapshot',
    groupKey: 'ga:mpc',
    section: 'ga',
    title: `${LIVE_MPC_SNAPSHOT.meeting} (${LIVE_MPC_SNAPSHOT.date})`,
    rawSearch: `rbi mpc repo rate sdf msf bank rate crr slr gdp cpi inflation stance governor sanjay malhotra dec 2026 monetary policy ${mpcMetrics}`,
    snippet: `[GA · Live Policy] ${LIVE_MPC_SNAPSHOT.meeting} (${LIVE_MPC_SNAPSHOT.date}): ${mpcMetrics}. Stance: ${LIVE_MPC_SNAPSHOT.stance}. Governor: ${LIVE_MPC_SNAPSHOT.governor}. Next MPC: ${LIVE_MPC_SNAPSHOT.nextMeeting}.`,
    priorityBoost: 4,
  });

  // 1b. 1-Page Master Rapid Cheat Sheet (Verified as of 27 Dec 2026)
  for (const sec of GA_ELITE_CHEAT_SHEET.sections) {
    addDoc(docs, {
      id: `ga-cheat:${sec.id}`,
      groupKey: 'ga:cheatsheet',
      section: 'ga',
      title: `GA Cheat Sheet: ${sec.title}`,
      rawSearch: `rbi grade a rapid cheat sheet 1-page master ${sec.tag} ${sec.title} ${sec.bullets.join(' ')}`,
      snippet: `[GA 1-Page Cheat Sheet · ${sec.tag}, verified ${GA_ELITE_CHEAT_SHEET.verifiedAsOf}] ${sec.title}: ${sec.bullets.join(' ')}`.slice(0, 1200),
      priorityBoost: 3,
    });
  }

  // 2. All GA Capsules + Plain-English Overviews + Facts + Numbers + Traps
  for (const cap of ALL_GA_CAPSULES) {
    const overview = cap.overview ?? GA_CAPSULE_OVERVIEWS[cap.id] ?? '';
    const facts = cap.keyFacts.join(' • ');
    const traps = cap.examTraps?.join(' ') ?? '';
    const pairs = cap.recallPairs?.map((p) => `${p.label}: ${p.value}`).join(' | ') ?? '';
    addDoc(docs, {
      id: `ga-cap:${cap.id}`,
      groupKey: `ga:${cap.id}`,
      section: 'ga',
      title: cap.title,
      rawSearch: `${cap.title} ${cap.tagline} ${cap.monthBucket} ${cap.pillar} ${overview} ${facts} ${pairs} ${traps} ${cap.memoryHook}`,
      snippet: `[GA · ${cap.monthBucket} · ${cap.sourceLabel}, verified ${cap.verifiedAsOf}] ${cap.title}: ${overview ? overview + ' ' : ''}${facts}${pairs ? ` | Key Numbers: ${pairs}` : ''}${traps ? ` | Trap: ${traps}` : ''} | Hook: ${cap.memoryHook}`.slice(0, 1400),
      priorityBoost: 2,
    });
  }

  // 3. All Verified GA Practice Questions (exact MCQs + answers + explanations)
  for (const q of ALL_GA_QUESTIONS) {
    const ans = q.options[q.correctIndex] ?? '';
    const cap = q.capsuleId;
    addDoc(docs, {
      id: `ga-q:${q.id}`,
      groupKey: `ga:${cap ?? q.pillar}`,
      section: 'ga',
      title: `GA MCQ: ${q.prompt.slice(0, 72)}`,
      rawSearch: `${q.pillar} ${q.prompt} ${ans} ${q.explanation}`,
      snippet: `[GA Verified MCQ · ${q.pillar}] Q: ${q.prompt} | Correct: ${ans} | Why: ${q.explanation}`.slice(0, 820),
    });
  }

  // 4. Monthly PIB Releases
  for (const m of GA_PIB_MONTHS) {
    for (const item of m.items) {
      const pts = item.keyPoints.join(' • ');
      addDoc(docs, {
        id: `ga-pib:${item.id}`,
        groupKey: `pib:${m.month}`,
        section: 'ga',
        title: `${item.title} (${m.month})`,
        rawSearch: `${m.month} ${item.title} ${item.ministry} ${item.category} ${item.headline} ${pts} ${item.examAngle} ${item.trap ?? ''}`,
        snippet: `[GA PIB · ${item.dateLabel} · ${item.ministry}] ${item.title}: ${item.headline} ${pts} | Exam angle: ${item.examAngle}${item.trap ? ` | Trap: ${item.trap}` : ''}`.slice(0, 1050),
        priorityBoost: 1,
      });
    }
  }

  // 5. Rapid Sheets: Numbers, Acronyms & Reports Matrix
  for (const nf of GA_NUMBER_FACTS) {
    addDoc(docs, {
      id: `ga-nf:${nf.id}`,
      groupKey: `ga-nf:${nf.category}`,
      section: 'ga',
      title: nf.item,
      rawSearch: `${nf.category} ${nf.item} ${nf.value} ${nf.note}`,
      snippet: `[GA Fact · ${nf.category}] ${nf.item}: ${nf.value} — ${nf.note} (verified ${nf.verifiedAsOf}).`,
    });
  }
  for (const ac of GA_ACRONYM_FACTS) {
    addDoc(docs, {
      id: `ga-ac:${ac.id}`,
      groupKey: `ga-ac:${ac.category}`,
      section: 'ga',
      title: ac.acronym,
      rawSearch: `${ac.acronym} ${ac.fullForm} ${ac.category} ${ac.oneLineContext}`,
      snippet: `[GA Acronym] ${ac.acronym} = ${ac.fullForm} (${ac.oneLineContext}).`,
    });
  }
  for (const rm of GA_REPORT_MATRIX) {
    addDoc(docs, {
      id: `ga-rm:${rm.id}`,
      groupKey: `ga-rm:${rm.publisher}`,
      section: 'ga',
      title: rm.report,
      rawSearch: `${rm.report} ${rm.publisher} ${rm.frequency} ${rm.indiaStat} ${rm.benchmark} ${rm.year}`,
      snippet: `[GA Report] ${rm.report} — Publisher: ${rm.publisher} (${rm.frequency}, ${rm.year}). Key Stat: ${rm.indiaStat}. Note: ${rm.benchmark}.`,
    });
  }
  // 5b. Rapid One-Liners (110 facts grouped cleanly by category so zero truncation)
  const oneLinerChunk = 8;
  for (let i = 0; i < GA_ONELINER_FACTS.length; i += oneLinerChunk) {
    const slice = GA_ONELINER_FACTS.slice(i, i + oneLinerChunk);
    const catSet = Array.from(new Set(slice.map((x) => x.category))).join(', ');
    const text = slice.map((x) => `${x.prompt} → ${x.answer} (${x.monthTag})`).join(' | ');
    addDoc(docs, {
      id: `ga-ol:${i}`,
      groupKey: `ga-ol:${i}`,
      section: 'ga',
      title: `GA Rapid One-Liners: ${catSet}`,
      rawSearch: `one liner rapid fire ${catSet} ${text}`,
      snippet: `[GA Rapid One-Liners · ${catSet}] ${text}`.slice(0, 1400),
    });
  }

  // 6. All Official GA Abbreviations (indexed individually so lookups hit 100%)
  const abbrEntries = Object.entries(GA_ABBREVIATIONS);
  const chunkSize = 10;
  for (let i = 0; i < abbrEntries.length; i += chunkSize) {
    const slice = abbrEntries.slice(i, i + chunkSize);
    const label = slice.map(([k]) => k).join(', ');
    const text = slice.map(([k, v]) => `${k} = ${v}`).join(' | ');
    addDoc(docs, {
      id: `ga-abbr:${i}`,
      groupKey: `ga-abbr:${i}`,
      section: 'ga',
      title: `Abbreviations: ${label}`,
      rawSearch: `abbreviation full form stand for ${text}`,
      snippet: `[GA Full Forms] ${text}`,
    });
  }

  // 7. All 36 Quant & Reasoning Concept Chapters (overview + Tri-Master methods + comparison + individual rules!)
  for (const ch of [...QUANT_CONCEPTS, ...REASONING_CONCEPTS]) {
    const guide = CONCEPT_MASTERY_GUIDES[ch.id];
    const tip = ASHISH_ARORA_TIPS[ch.id];
    const section = ch.subject === 'reasoning' ? 'reasoning' : 'quant';
    const subjLabel = ch.subject === 'reasoning' ? 'Reasoning' : 'Quant';

    // 7A. Chapter Intuitive Overview + Blueprint
    const blueprint = guide
      ? guide.mentalBlueprint.map((b, i) => `${i + 1}. ${b.label} (${b.hint})`).join(' | ')
      : '';
    addDoc(docs, {
      id: `ch:${ch.id}`,
      groupKey: `ch:${ch.id}`,
      section,
      title: `${ch.title} (${subjLabel} Ch. ${ch.order})`,
      rawSearch: `${ch.subject} ${ch.unit} ${ch.title} ${ch.tagline} ${ch.simpleIdea} ${ch.whyItMatters ?? ''} ${guide?.intuitiveHook ?? ''} ${ch.shortcut} ${ch.commonTrap} ${ch.whenToSkip ?? ''} ${ch.remember} ${blueprint}`,
      snippet: `[${subjLabel} Ch. ${ch.order} · ${ch.unit}] ${ch.title}: ${guide?.intuitiveHook ? `10s Picture: ${guide.intuitiveHook} | ` : ''}${ch.simpleIdea.replace(/\n+/g, ' ')} | Blueprint: ${blueprint} | Shortcut: ${ch.shortcut} | Trap: ${ch.commonTrap}${ch.whenToSkip ? ` | When to Skip: ${ch.whenToSkip}` : ''} | Remember: ${ch.remember}`.slice(0, 1450),
      priorityBoost: 2,
    });

    // 7B. Ashish Arora + Kaushik Mohanty / Zero-Error Logic + Slow-vs-Topper Comparison
    if (tip || guide) {
      const cmp = guide?.comparison;
      const cmpText = cmp
        ? `Compare "${cmp.samplePrompt}": Slow (${cmp.normalSec}) = ${cmp.normalWay.join(' → ')} | Topper (${cmp.smartSec}) = ${cmp.smartWay.join(' → ')} | Ans: ${cmp.answer} | Why faster: ${cmp.whyFaster}`
        : '';
      addDoc(docs, {
        id: `ch-methods:${ch.id}`,
        groupKey: `ch:${ch.id}`,
        section,
        title: `${ch.title}: Ashish Arora & ${guide?.companionMethod.badge ?? 'Speed'} Methods`,
        rawSearch: `${ch.title} ashish arora studified kaushik mohanty career definer ${tip?.methodName ?? ''} ${tip?.coreTrick ?? ''} ${tip?.speedHabits.join(' ') ?? ''} ${guide?.companionMethod.badge ?? ''} ${guide?.companionMethod.methodName ?? ''} ${guide?.companionMethod.coreTrick ?? ''} ${guide?.companionMethod.quickSteps.join(' ') ?? ''} ${cmp?.samplePrompt ?? ''} ${cmp?.whyFaster ?? ''}`,
        snippet: `[${subjLabel} Shortcuts · ${ch.title}]${tip ? ` Ashish Arora Style (${tip.methodName}): ${tip.coreTrick} Habits: ${tip.speedHabits.join('; ')}.` : ''}${guide ? ` ${guide.companionMethod.badge} (${guide.companionMethod.methodName}): ${guide.companionMethod.coreTrick} Steps: ${guide.companionMethod.quickSteps.join(' → ')}.` : ''}${cmpText ? ` ${cmpText}` : ''}`.slice(0, 1550),
        priorityBoost: 2,
      });
    }

    // 7B-2. Dedicated Speed Tricks doc + individual "Why it works" breakdown docs so zero tricks truncate
    const nvTip = NAVNEET_TIWARI_TIPS[ch.id];
    if (nvTip) {
      addDoc(docs, {
        id: `ch-navneet:${ch.id}`,
        groupKey: `ch:${ch.id}`,
        section,
        title: `${ch.title}: Speed Tricks (${nvTip.methodName})`,
        rawSearch: `${ch.title} speed tricks mental math shortcut ${nvTip.methodName} ${nvTip.coreTrick} ${nvTip.speedHabits.join(' ')} ${nvTip.dailyDrill}`,
        snippet: `[${subjLabel} · Speed Tricks · ${ch.title}] ${nvTip.methodName}: ${nvTip.coreTrick} Tricks: ${nvTip.speedHabits.join('; ')}. Drill: ${nvTip.dailyDrill}`.slice(0, 1550),
        priorityBoost: 2,
      });
      nvTip.breakdowns?.forEach((bd, idx) => {
        addDoc(docs, {
          id: `ch-navneet-why:${ch.id}:${idx}`,
          groupKey: `ch:${ch.id}`,
          section,
          title: `${ch.title} — Why it works: ${bd.title}`,
          rawSearch: `${ch.title} speed trick why ${bd.title} ${bd.example} ${bd.steps.join(' ')} ${bd.why} ${bd.result} ${bd.watchOut ?? ''}`,
          snippet: `[${subjLabel} · Speed Tricks Why · ${ch.title}] ${bd.title} | Example: ${bd.example} | Steps: ${bd.steps.join(' → ')} | Why: ${bd.why} | Result: ${bd.result}${bd.watchOut ? ` | Watch out: ${bd.watchOut}` : ''}`.slice(0, 1550),
          priorityBoost: 2,
        });
      });
    }

    // 7C. Every Single Rule (all 235!) + Its Dedicated Worked Example (ZERO truncation!)
    ch.rules.forEach((rule, idx) => {
      const ex = ALL_RULE_EXAMPLES[`${ch.id}:${idx}`];
      const exText = ex
        ? ` | Example (${ex.title ?? 'Worked'}): ${ex.prompt} → Steps: ${ex.steps.join(' → ')} | Answer: ${ex.answer}${ex.takeaway ? ` | Check: ${ex.takeaway}` : ''}`
        : '';
      addDoc(docs, {
        id: `rule:${ch.id}:${idx}`,
        groupKey: `ch:${ch.id}`,
        section,
        title: `${ch.title} — ${rule.heading}`,
        rawSearch: `${ch.title} ${ch.unit} ${rule.heading} ${rule.detail} ${ex?.title ?? ''} ${ex?.prompt ?? ''} ${ex?.answer ?? ''} ${ex?.takeaway ?? ''}`,
        snippet: `[${subjLabel} Rule · ${ch.title}] ${rule.heading}: ${rule.detail.replace(/\n+/g, ' ')}${exText}`.slice(0, 1200),
      });
    });

    // 7D. Full Worked Examples from Chapter
    const allEx = [ch.workedExample, ...(ch.extraExamples ?? [])];
    allEx.forEach((ex, exIdx) => {
      addDoc(docs, {
        id: `ex:${ch.id}:${exIdx}`,
        groupKey: `ch:${ch.id}`,
        section,
        title: `${ch.title} — ${ex.label ?? `Worked Example ${exIdx + 1}`}`,
        rawSearch: `${ch.title} worked example ${ex.label ?? ''} ${ex.problem} ${ex.steps.join(' ')} ${ex.answer}`,
        snippet: `[${subjLabel} Example · ${ch.title}] ${ex.label ?? 'Example'}: ${ex.problem} → Steps: ${ex.steps.join(' → ')} | Final Answer: ${ex.answer}`.slice(0, 950),
      });
    });
  }

  // 8. All 38 Supreme Shortcuts (Toolkit: Ashish Arora + Kaushik Mohanty + Speed Tricks + Logic)
  for (const t of DUAL_MASTER_TOOLKIT) {
    addDoc(docs, {
      id: `tk:${t.id}`,
      groupKey: `tk:${t.id}`,
      section: 'toolkit',
      title: `${t.title} (${t.masterLabel})`,
      rawSearch: `${t.masterLabel} ${t.category} ${t.title} ${t.oneLineFormula} ${t.useWhen} ${t.examplePrompt} ${t.steps.join(' ')} ${t.answer} ${t.avoidTrap} ashish arora kaushik mohanty speed tricks mental math shortcut`,
      snippet: `[Topper Method · ${t.masterLabel} · ${t.timeSaved}] ${t.title}: Formula: ${t.oneLineFormula}. Use when: ${t.useWhen} Example: ${t.examplePrompt} → ${t.steps.join(' → ')} | Answer: ${t.answer} | Trap: ${t.avoidTrap}`.slice(0, 1050),
      priorityBoost: 3,
    });
  }

  // 9. Studified Checklist + Playbook Cards
  addDoc(docs, {
    id: 'studified-daily-checklist',
    groupKey: 'toolkit:checklist',
    section: 'toolkit',
    title: 'Daily Quant Checklist (6-Step Practice Routine)',
    rawSearch: 'daily quant checklist studified ashish arora kaushik mohanty routine order speed approx series quadratic di arithmetic ds',
    snippet: `[Daily Checklist] ${STUDIFIED_CHECKLIST_STEPS.map((s) => `${s.step}. ${s.label} (${s.targetText}): ${s.tip}`).join(' | ')}`,
    priorityBoost: 2,
  });
  for (const card of STUDIFIED_PLAYBOOK_CARDS) {
    addDoc(docs, {
      id: `st-card:${card.id}`,
      groupKey: 'toolkit:studified',
      section: 'toolkit',
      title: card.front,
      rawSearch: `${card.category} ${card.front} ${card.primary} ${card.secondary} ${card.detail} ${card.trap} ashish arora kaushik mohanty`,
      snippet: `[Speed Card · ${card.category}] ${card.front}: ${card.primary} (${card.secondary}). ${card.detail} Trap: ${card.trap}`,
    });
  }

  // 10. Exam Tracks, Pillars, Exam Catalog Decks (incl. RBI Finance & Banking Quant!), Applied MCQs, DI/Puzzle/I-O Sets & Triage
  addDoc(docs, {
    id: 'exam-tracks-overview',
    groupKey: 'app:exams',
    section: 'app',
    title: 'Exam Tracks, Negative Marking & Time Plans',
    rawSearch: 'rbi grade a sbi po prelims mains ssc negative marking penalty time plan exam focus game plan pure quant filter exclude mains reas',
    snippet: `[Exam Tracks] ${EXAM_TRACKS.map((t) => `${t.label} (${t.penaltyLabel}): ${t.subtitle}. ${t.gamePlanNote ?? ''}`).join(' | ')} | Pillars: ${SKILL_PILLARS.map((p) => `${p.label} (target ${p.targetScore})`).join(', ')}. Pure-Quant DS & Q1/Q2 drill excludes subtopic "Mains Reas." (coded blood, input-output, critical reasoning) so Quant timers stay pure.`,
    priorityBoost: 2,
  });

  // 10a. All Exam Catalog Cards & Applied MCQs (especially RBI Finance & Banking Quant, DS/Q1-Q2, DI, Quadratic, Series, Reasoning!)
  for (const lvl of BANK_RBI_LEVELS) {
    const isFinQuant = lvl.id === 'rbi-finance-quant';
    const section: KnowledgeDoc['section'] =
      lvl.id === 'bank-reasoning' ? 'reasoning' : 'quant';
    const blitzText = lvl.blitzPairs.map((b) => `${b.left} = ${b.right}`).join(' | ');
    addDoc(docs, {
      id: `deck:${lvl.id}`,
      groupKey: `deck:${lvl.id}`,
      section,
      title: `${lvl.title} (${lvl.badge})`,
      rawSearch: `${lvl.id} ${lvl.title} ${lvl.shortLabel} ${lvl.description} ${blitzText}`,
      snippet: `[Deck · ${lvl.shortLabel}] ${lvl.title}: ${lvl.description} Quick pairs: ${blitzText}`.slice(0, 1200),
      priorityBoost: isFinQuant ? 3 : 1,
    });
    for (const card of lvl.cards) {
      addDoc(docs, {
        id: `deck-card:${lvl.id}:${card.id}`,
        groupKey: `deck:${lvl.id}:${card.id}`,
        section,
        title: `${lvl.shortLabel}: ${card.front}`,
        rawSearch: `${lvl.id} ${lvl.shortLabel} ${card.category ?? ''} ${card.front} ${card.primary} ${card.secondary ?? ''} ${card.detail ?? ''} ${card.trap ?? ''}`,
        snippet: `[${lvl.shortLabel} Rule · ${card.category ?? 'Core'}] ${card.front}: ${card.primary}${card.secondary ? ` | Example: ${card.secondary}` : ''}${card.detail ? ` | ${card.detail}` : ''}${card.trap ? ` | ${card.trap}` : ''}`.slice(0, 1100),
        priorityBoost: isFinQuant ? 3 : 1,
      });
    }
  }
  for (const q of BANK_RBI_APPLIED_QUESTIONS) {
    const isFinQuant = q.topicId === 'rbi-finance-quant';
    const section: KnowledgeDoc['section'] =
      q.topicId === 'bank-reasoning' || q.subtopic === 'Mains Reas.' ? 'reasoning' : 'quant';
    addDoc(docs, {
      id: `app-q:${q.questionKey}`,
      groupKey: `app-q:${q.topicId}:${q.subtopic ?? 'core'}`,
      section,
      title: `${q.topicLabel} MCQ (${q.subtopic ?? 'Core'}): ${q.cardLabel}`,
      rawSearch: `${q.topicId} ${q.topicLabel} ${q.subtopic ?? ''} ${q.cardLabel} ${q.prompt} ${q.correctOption} ${q.explanation} ${q.trapTag ?? ''}`,
      snippet: `[Verified ${q.topicLabel} MCQ · ${q.subtopic ?? 'Core'}] Q: ${q.prompt} | Correct: ${q.correctOption} | Why: ${q.explanation}`.slice(0, 950),
      priorityBoost: isFinQuant ? 2 : 0,
    });
  }

  for (const di of MULTI_Q_DI_SETS) {
    const isReason =
      di.kind === 'seating' ||
      di.kind === 'circular_mixed' ||
      di.kind === 'floor_puzzle' ||
      di.kind === 'floor_flat' ||
      di.kind === 'linear_row' ||
      di.kind === 'parallel_row' ||
      di.kind === 'box_stack' ||
      di.kind === 'input_output';
    const section: KnowledgeDoc['section'] = isReason ? 'reasoning' : 'quant';
    const tableInfo = di.tableRows
      ? ` Table(${(di.tableHeaders ?? []).join('/')}): ${di.tableRows.map((r) => r.join(', ')).join(' ; ')}`
      : '';
    const pieInfo = di.pieSlices
      ? ` Pie(${di.pieTotalLabel ?? ''}): ${di.pieSlices.map((s) => `${s.label} ${s.angle}° (${s.pct}%)`).join(', ')}`
      : '';
    const pieRatioInfo = di.pieTableRows
      ? ` Ratios: ${di.pieTableRows.map((r) => r.join(' ')).join(' ; ')}`
      : '';
    const clueInfo = di.puzzleClues ? ` Clues: ${di.puzzleClues.join(' ')}` : '';
    const seatClueInfo = di.seatingClues ? ` Clues: ${di.seatingClues.join(' ')}` : '';
    const caseletInfo = di.caseletPassage ? ` Passage: ${di.caseletPassage.replace(/\n+/g, ' ')}` : '';
    const ioInfo = di.ioIllustration
      ? ` Illustration: ${di.ioIllustration.map((r) => `${r.label}: ${r.text}`).join(' | ')}${di.ioExamInput ? ` | Exam Input: ${di.ioExamInput}` : ''}`
      : '';
    const quickKey = di.questions
      .map((q, qi) => `Q${qi + 1}: ${q.correctOption}`)
      .join(' | ');
    addDoc(docs, {
      id: `di-set:${di.id}`,
      groupKey: `di:${di.id}`,
      section,
      title: `${isReason ? 'Puzzle/I-O Set' : 'DI Set'}: ${di.title}`,
      rawSearch: `di puzzle io set ${di.kind} ${di.title} ${di.examTag} ${di.description} ${di.tableNote ?? ''}${tableInfo}${pieInfo}${pieRatioInfo}${clueInfo}${seatClueInfo}${caseletInfo}${ioInfo}`,
      snippet: `[${isReason ? 'Reasoning Set' : 'DI Set'} · ${di.examTag}] ${di.title}: ${di.description}${tableInfo}${pieInfo}${pieRatioInfo}${caseletInfo}${clueInfo}${seatClueInfo}${ioInfo}${di.tableNote ? ` Note: ${di.tableNote}` : ''} | Verified Answers: ${quickKey}`.slice(0, 1750),
      priorityBoost: 5,
    });
    for (const q of di.questions) {
      addDoc(docs, {
        id: `di-q:${di.id}:${q.id}`,
        groupKey: `di:${di.id}`,
        section,
        title: `Set Q: ${q.prompt.slice(0, 72)}`,
        rawSearch: `${di.id} ${di.title} ${q.prompt} ${q.correctOption} ${q.explanation} ${q.trapNote ?? ''}`,
        snippet: `[${di.title} · Q] ${q.prompt} | Correct: ${q.correctOption} | Simple solve: ${q.explanation}${q.trapNote ? ` | Trap: ${q.trapNote}` : ''}`.slice(0, 900),
      });
    }
  }
  addDoc(docs, {
    id: 'triage-skip-guide',
    groupKey: 'app:triage',
    section: 'app',
    title: 'Attempt vs Skip Triage Guide',
    rawSearch: 'triage skip attempt leave round 1 round 2 ego trap negative marking',
    snippet: `[Attempt vs Skip Triage] ${TRIAGE_ITEMS.map((tr) => `${tr.correct.toUpperCase()} (${tr.topic}): "${tr.prompt}" — ${tr.reason}`).join(' | ')}`,
  });

  // 10b. RBI Grade A Paper I Objective English & Paper II Descriptive English
  addDoc(docs, {
    id: 'english:paper2-blueprint',
    groupKey: 'english:blueprint',
    section: 'english',
    title: 'RBI Grade A Paper II Descriptive English Blueprint & Rules',
    rawSearch: `rbi grade a paper 2 descriptive english essay precis 30 marks 45 minutes blueprint rules word limit proofreading ${PAPER2_BLUEPRINT.map((b) => `${b.task} ${b.window} ${b.targetStructure}`).join(' ')} ${PRECIS_GOLDEN_RULES.map((r) => `${r.title} ${r.detail}`).join(' ')} ${PAPER2_EXAM_DAY_RULES.map((r) => `${r.title} ${r.detail}`).join(' ')}`,
    snippet: `[Paper II Descriptive English · 30 Marks / 45 Min] Timing: ${PAPER2_BLUEPRINT.map((b) => `${b.window} ${b.task} (${b.marks})`).join(' | ')}. Précis Rules: ${PRECIS_GOLDEN_RULES.map((r) => r.title).join(', ')}. Exam-Day Rules: ${PAPER2_EXAM_DAY_RULES.map((r) => r.title).join('; ')}.`.slice(0, 1200),
    priorityBoost: 2,
  });
  for (const ch of OBJECTIVE_ENGLISH_CHAPTERS) {
    addDoc(docs, {
      id: `english:chapter:${ch.id}`,
      groupKey: `english:ch:${ch.id}`,
      section: 'english',
      title: `Objective English Chapter ${ch.order}: ${ch.title}`,
      rawSearch: `objective english chapter ${ch.tag} ${ch.title} ${ch.points.join(' ')}`,
      snippet: `[Paper I English Chapter ${ch.order} · ${ch.tag}] ${ch.title}: ${ch.points.join(' ')}`.slice(0, 1550),
      priorityBoost: 2,
    });
  }
  for (const psg of Object.values(ENGLISH_PASSAGES)) {
    addDoc(docs, {
      id: `english:passage:${psg.id}`,
      groupKey: `english:psg:${psg.id}`,
      section: 'english',
      title: psg.title,
      rawSearch: `english passage ${psg.kind} ${psg.title} ${psg.text}`,
      snippet: `[Paper I English ${psg.kind.toUpperCase()}] ${psg.title}: ${psg.text}`.slice(0, 1550),
    });
  }
  for (const r of OBJECTIVE_ENGLISH_RULES) {
    addDoc(docs, {
      id: `english:rule:${r.id}`,
      groupKey: `english:rule:${r.id}`,
      section: 'english',
      title: `English Grammar Rule ${r.order}: ${r.title}`,
      rawSearch: `objective english grammar rule error spotting ${r.title} ${r.rule} ${r.example} ${r.trap}`,
      snippet: `[Paper I English Rule ${r.order}] ${r.title}: ${r.rule} Example: ${r.example} Trap: ${r.trap}`,
    });
  }
  for (const q of OBJECTIVE_ENGLISH_QUESTIONS) {
    addDoc(docs, {
      id: `english:mcq:${q.questionKey}`,
      groupKey: `english:mcq:${q.subtopic}`,
      section: 'english',
      title: `English MCQ (${q.subtopic}): ${q.prompt.slice(0, 64)}`,
      rawSearch: `objective english mcq ${q.subtopic} ${q.prompt} ${q.correctOption} ${q.explanation}`,
      snippet: `[Paper I English MCQ · ${q.subtopic}] ${q.prompt} | Answer: ${q.correctOption} | Why: ${q.explanation}`.slice(0, 880),
    });
  }
  for (const essay of PAPER2_MODEL_ESSAYS) {
    addDoc(docs, {
      id: `english:essay:${essay.id}`,
      groupKey: `english:essay:${essay.id}`,
      section: 'english',
      title: `Model Short Essay ${essay.order}: ${essay.title}`,
      rawSearch: `paper 2 model essay descriptive ${essay.themeTag} ${essay.title} ${essay.dataAnchors.join(' ')} ${essay.paragraphs.join(' ')}`,
      snippet: `[Paper II Model Essay ${essay.order} · ${essay.themeTag}] ${essay.title} (${essay.targetWordRange}): Anchors: ${essay.dataAnchors.join(', ')}. ${essay.paragraphs.join(' ')}`.slice(0, 1500),
      priorityBoost: 2,
    });
  }
  for (const p of PAPER2_MODEL_PRECIS) {
    addDoc(docs, {
      id: `english:precis:${p.id}`,
      groupKey: `english:precis:${p.id}`,
      section: 'english',
      title: `Model Précis ${p.order}: ${p.precisTitle}`,
      rawSearch: `paper 2 model precis summary compression ${p.label} ${p.precisTitle} ${p.precisBody} ${p.whatWasPreserved ?? ''}`,
      snippet: `[Paper II ${p.label}] Title: ${p.precisTitle}. Summary: ${p.precisBody}${p.whatWasPreserved ? ` | Preserved: ${p.whatWasPreserved}` : ''}`.slice(0, 1200),
      priorityBoost: 2,
    });
  }
  for (const bp of PAPER2_ESSAY_BLUEPRINTS) {
    addDoc(docs, {
      id: `english:bp:${bp.id}`,
      groupKey: 'english:blueprints',
      section: 'english',
      title: `Essay Blueprint ${bp.order}: ${bp.title}`,
      rawSearch: `paper 2 essay blueprint topic 2026 2027 ${bp.themeTag} ${bp.title} ${bp.dataAnchors.join(' ')} ${bp.structure.join(' ')}`,
      snippet: `[Paper II Essay Blueprint · ${bp.themeTag}] ${bp.title}. Data anchors: ${bp.dataAnchors.join(' | ')}. Structure: ${bp.structure.join(' → ')}.`.slice(0, 1100),
    });
  }
  addDoc(docs, {
    id: 'english:paper2-rubric',
    groupKey: 'english:rubric',
    section: 'english',
    title: 'Paper II 10-Point Self-Scoring Rubric (Descriptive English)',
    rawSearch: `paper 2 descriptive rubric self scoring checklist 10 point ${PAPER2_SELF_RUBRIC.map((r) => r.criterion).join(' ')}`,
    snippet: `[Paper II 10-Point Self-Scoring Rubric] ${PAPER2_SELF_RUBRIC.map((r) => `${r.order}. ${r.criterion}`).join(' | ')}`,
    priorityBoost: 2,
  });
  for (const pp of PAPER2_PRACTICE_PROMPTS) {
    addDoc(docs, {
      id: `english:prompt:${pp.id}`,
      groupKey: `english:prompt:${pp.id}`,
      section: 'english',
      title: `Paper II Prompt ${pp.order}: ${pp.title}`,
      rawSearch: `paper 2 descriptive essay practice prompt ${pp.order} ${pp.title} ${pp.dataCues}`,
      snippet: `[Paper II Timed Practice Prompt #${pp.order}] ${pp.title} — Verified Data Cues: ${pp.dataCues}`,
    });
  }

  // 11. Complete QuantFlow App & Website Guide
  addDoc(docs, {
    id: 'quantflow-platform-guide',
    groupKey: 'app:guide',
    section: 'app',
    title: 'QuantFlow App & Website Feature Guide',
    rawSearch: 'how to use quantflow app website tabs overview library decks match madness general awareness ga pib english paper 2 essay precis analytics black ledger sync code recall mode topper methods topper toolkit 38 methods interactive lab',
    snippet: `[QuantFlow Guide] Website (quantflow-reserve.vercel.app/app) & Mobile App share 2-way Sync Code progress: • Overview / Today: exam switch (RBI Grade A −⅓, SBI Pre/Mains −¼), daily streak, readiness, ${MULTI_Q_DI_SETS.length} split-screen DI/Puzzle/I-O sets (Pie, Pie+Table, Missing-Data Tables, Venn & UPI Caselets, Circular Seating incl. Mixed Facing, Floor & Floor×Flat, Linear & Dual Parallel Rows, 7-Box+Files, 2 Machine I/O sets) with option shuffling. • Daily Test / Quest: timed MCQs + Pure-Quant DS & Q1/Q2 drill + Weakness Drills + Explain with Sensei. • Decks & Match Madness: spaced speed-math flashcards (incl. 8-card RBI Finance & Banking Quant pack, fractions, squares, cubes, primes, Studified Playbook) + timed matching game. • Concepts / Library (36 Chapters): 24 Quant + 12 Reasoning + ${DUAL_MASTER_TOOLKIT.length}-method Topper Toolkit (Ashish Arora, Kaushik Mohanty, Speed Tricks & Reasoning Logic). • English & Paper II: 4 Objective English Mastery Chapters (15 Golden Grammar Rules, RC, PJ, Cloze), ${OBJECTIVE_ENGLISH_QUESTIONS.length} shuffled MCQs + timed 20Q/15m mock; Paper II Descriptive (30 marks / 45 min) blueprint, 10-pt rubric, ${PAPER2_MODEL_ESSAYS.length} model essays, ${PAPER2_MODEL_PRECIS.length} model précis, ${PAPER2_PRACTICE_PROMPTS.length} timed prompts, 14m/45m writing pad. • General Awareness (GA): ${ALL_GA_QUESTIONS.length} MCQs, 1-Page Master Cheat Sheet, capsules, monthly PIB, Rapid Sheets, Smart SRS revision & full mocks. • Analytics & Black Ledger: readiness, NPA recovery, trap patterns, wrong/skipped vault & Sync Code.`,
    priorityBoost: 2,
  });

  // Compute IDF weights so specific terms (e.g. "vinculum", "jsm", "idpic") dominate generic words
  const df = new Map<string, number>();
  for (const doc of docs) {
    for (const tok of doc.tokens) {
      df.set(tok, (df.get(tok) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  const N = docs.length;
  for (const [tok, count] of df.entries()) {
    idf.set(tok, Math.log((N + 1) / (count + 1)) + 1);
  }

  cachedDocs = docs;
  cachedIdf = idf;
  return { docs, idf };
}

export function retrieveKnowledgeContext(query: string, maxItems = 7): string[] {
  const rawTokens = Array.from(new Set(tokenize(query)));
  if (rawTokens.length === 0) return [];

  const { primary, expanded } = expandTokens(rawTokens);
  const qLower = query.toLowerCase();
  const { docs, idf } = buildIndex();

  const wantsRateOrMpc = /\b(repo|sdf|msf|crr|slr|mpc|bank rate|inflation|cpi|policy rate|monetary policy|sanjay malhotra)\b/.test(qLower);
  const wantsKaushik = /\b(kaushik|mohanty|career definer|jsm|junior satisfaction|pascal|3:3:1|unitary|stoppage|constant substance)\b/.test(qLower);
  const wantsAshish = /\b(ashish|arora|studified|checklist|base split|digital sum|ab rule|cross mult)\b/.test(qLower);
  const wantsSpeedTricks = /\b(speed tricks?|behrupiya|karan arjun|ulta n|luka[- ]?chhupi|zameen kabza|mahabharat|sabka maalik|zoom approach|panda approach|just[- ]?double|dal[- ]?badlu|highway method|leader of a group|branch method|perimeter pitfall|slab approach|newton'?s? experiment|third eye|magic (?:number )?37|cube ratio|non[- ]?perfect|recurring bar)\b/.test(qLower);
  const wantsAppGuide = /\b(sync code|black ledger|match madness|how to use|where is|in the app|on the website|library|topper methods|topper toolkit|recall mode|pure[- ]quant|cheat sheet|1[- ]page)\b/.test(qLower);
  const wantsFinQuant = /\b(money multiplier|fisher|real rate|nominal|ear|effective annual|rule of 72|rule of 114|break[- ]?even|bep|quick ratio|acid[- ]test|nim|net interest margin|bond price|zero[- ]coupon|ytm)\b/.test(qLower);
  const wantsEnglish = /\b(grammar|error spotting|cloze|parajumble|para jumble|rc|reading comprehension|precis|précis|essay|paper ii|paper 2|rubric|subjunctive|inversion|word swap|connector|double filler)\b/.test(qLower);

  const scored: { doc: KnowledgeDoc; score: number }[] = [];

  for (const doc of docs) {
    let score = 0;
    for (const tok of expanded) {
      const weight = idf.get(tok) ?? 1;
      const isPrimary = primary.has(tok);
      if (doc.titleTokens.has(tok)) {
        score += (isPrimary ? 4.2 : 2.0) * weight;
      } else if (doc.tokens.has(tok)) {
        score += (isPrimary ? 2.1 : 1.0) * weight;
      }
    }

    if (score === 0) continue;

    // Exact phrase bonus for high-precision recall
    if (qLower.length >= 6 && doc.title.toLowerCase().includes(qLower.trim())) {
      score += 12;
    }

    // Intent boosts
    if (doc.id === 'live-mpc-snapshot' && wantsRateOrMpc) score += 18;
    if (
      wantsKaushik &&
      (doc.id.startsWith('tk:') || doc.id.startsWith('ch-methods:')) &&
      doc.searchText.includes('kaushik')
    ) {
      score += 6;
    }
    if (
      wantsAshish &&
      (doc.id.startsWith('tk:') ||
        doc.id.startsWith('ch-methods:') ||
        doc.id === 'studified-daily-checklist') &&
      doc.searchText.includes('ashish')
    ) {
      score += 5;
    }
    if (
      wantsSpeedTricks &&
      (doc.id.startsWith('tk:tk-nv-') || doc.id.startsWith('ch-navneet:'))
    ) {
      score += 6;
    }
    if (wantsAppGuide && (doc.section === 'app' || doc.id.startsWith('ga-cheat:'))) score += 10;
    if (wantsFinQuant && doc.groupKey.startsWith('deck:rbi-finance-quant')) score += 12;
    if (wantsEnglish && doc.section === 'english') score += 6;

    score += doc.priorityBoost ?? 0;

    if (score >= 4.5) {
      scored.push({ doc, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);

  const picked: string[] = [];
  const usedIds = new Set<string>();
  const groupCount = new Map<string, number>();

  for (const entry of scored) {
    if (picked.length >= maxItems) break;
    if (usedIds.has(entry.doc.id)) continue;
    const gc = groupCount.get(entry.doc.groupKey) ?? 0;
    // Allow at most 2 docs from the same chapter/topic so Sensei gets diverse, rich coverage
    if (gc >= 2 && scored.length > maxItems) continue;
    usedIds.add(entry.doc.id);
    groupCount.set(entry.doc.groupKey, gc + 1);
    picked.push(entry.doc.snippet);
  }
  return picked;
}
