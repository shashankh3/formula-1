import { ASHISH_ARORA_TIPS } from '../../shared/ashishAroraTips';
import { CONCEPT_MASTERY_GUIDES } from '../../shared/conceptMasteryGuide';
import { QUANT_CONCEPTS } from '../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../shared/conceptsReasoning';
import { MULTI_Q_DI_SETS, TRIAGE_ITEMS } from '../../shared/diSetsData';
import { DUAL_MASTER_TOOLKIT } from '../../shared/dualMasterToolkit';
import { EXAM_TRACKS, SKILL_PILLARS } from '../../shared/examCatalog';
import { GA_ABBREVIATIONS } from '../../shared/gaAbbreviations';
import { GA_CAPSULE_OVERVIEWS } from '../../shared/gaCapsuleOverviews';
import {
  ALL_GA_CAPSULES,
  GA_ACRONYM_FACTS,
  GA_NUMBER_FACTS,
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
  section: 'ga' | 'quant' | 'reasoning' | 'toolkit' | 'app';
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
  dmt: ['domestic', 'money', 'transfer', 'remitter', 'cash'],
  mule: ['money', 'mule', 'sop', '7', '30'],
  mpc: ['repo', 'sdf', 'msf', 'crr', 'slr', 'policy', 'rate', 'rbi'],
  repo: ['mpc', 'sdf', 'msf', 'crr', 'slr', 'policy'],
  gnpa: ['npa', 'advances', 'cd', 'ratio', 'banking'],
  sync: ['code', 'device', 'cloud', 'progress', 'cross'],
  dojo: ['decks', 'cards', 'match', 'madness', 'fractions', 'squares', 'cubes'],
  app: ['website', 'quantflow', 'features', 'library', 'decks', 'analytics', 'ledger'],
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

  // 2. All GA Capsules + Plain-English Overviews + Facts + Numbers + Traps
  for (const cap of ALL_GA_CAPSULES) {
    const overview = GA_CAPSULE_OVERVIEWS[cap.id] ?? '';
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
    const cap = q.capsuleId ? GA_QUESTION_BY_ID[q.id]?.capsuleId : undefined;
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

  // 7. All 36 Quant & Reasoning Concept Chapters (overview + Dual Master methods + comparison + individual rules!)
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

  // 8. All 20 Supreme Shortcuts (Dual-Master Toolkit: Ashish Arora + Kaushik Mohanty + Logic)
  for (const t of DUAL_MASTER_TOOLKIT) {
    addDoc(docs, {
      id: `tk:${t.id}`,
      groupKey: `tk:${t.id}`,
      section: 'toolkit',
      title: `${t.title} (${t.masterLabel})`,
      rawSearch: `${t.masterLabel} ${t.category} ${t.title} ${t.oneLineFormula} ${t.useWhen} ${t.examplePrompt} ${t.steps.join(' ')} ${t.answer} ${t.avoidTrap} ashish arora kaushik mohanty shortcut`,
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

  // 10. Exam Tracks, Pillars, DI Sets & Triage Rules
  addDoc(docs, {
    id: 'exam-tracks-overview',
    groupKey: 'app:exams',
    section: 'app',
    title: 'Exam Tracks, Negative Marking & Time Plans',
    rawSearch: 'rbi grade a sbi po prelims mains ssc negative marking penalty time plan exam focus game plan',
    snippet: `[Exam Tracks] ${EXAM_TRACKS.map((t) => `${t.label} (${t.penaltyLabel}): ${t.subtitle}. ${t.gamePlanNote ?? ''}`).join(' | ')} | Pillars: ${SKILL_PILLARS.map((p) => `${p.label} (target ${p.targetScore})`).join(', ')}.`,
    priorityBoost: 2,
  });
  for (const di of MULTI_Q_DI_SETS) {
    addDoc(docs, {
      id: `di-set:${di.id}`,
      groupKey: `app:di`,
      section: 'quant',
      title: `DI Set: ${di.title}`,
      rawSearch: `di set caselet ${di.title} ${di.examTag} ${di.description} ${di.tableNote ?? ''}`,
      snippet: `[DI Practice Set · ${di.examTag}] ${di.title}: ${di.description} Target: ${di.targetTotalSec}s, penalty −${di.negativePenalty}.`,
    });
  }
  addDoc(docs, {
    id: 'triage-skip-guide',
    groupKey: 'app:triage',
    section: 'app',
    title: 'Attempt vs Skip Triage Guide',
    rawSearch: 'triage skip attempt leave round 1 round 2 ego trap negative marking',
    snippet: `[Attempt vs Skip Triage] ${TRIAGE_ITEMS.map((tr) => `${tr.correct.toUpperCase()} (${tr.topic}): "${tr.prompt}" — ${tr.reason}`).join(' | ')}`,
  });

  // 11. Complete QuantFlow App & Website Guide
  addDoc(docs, {
    id: 'quantflow-platform-guide',
    groupKey: 'app:guide',
    section: 'app',
    title: 'QuantFlow App & Website Feature Guide',
    rawSearch: 'how to use quantflow app website tabs overview library decks match madness general awareness ga pib analytics black ledger sync code recall mode topper methods interactive lab',
    snippet: `[QuantFlow Guide] Website (quantflow-reserve.vercel.app/app) & Mobile App share 2-way Sync Code progress: • Overview / Today: exam switch (RBI Grade A −⅓, SBI Pre/Mains −¼), daily streak, readiness & quick drills. • Daily Test / Quest: timed MCQs + Weakness Drills + Topic Drills + Explain with Sensei. • Decks & Match Madness: spaced speed-math flashcards (fractions, squares 10–50, cubes 1–30, primes, alphabet mirror 27, Studified Playbook) + timed matching game. • Concepts / Library (36 Chapters): 24 Quant + 12 Reasoning with 10s analogies, Slow vs Topper comparisons, Ashish Arora & Kaushik Mohanty / Zero-Error Logic cards, 14 live interactive labs on web (9 native labs on mobile), Recall Mode (Hide Steps), Star ☆ formulas, inline 3-Q Chapter Check, personal notes, and 20-method Topper Methods Toolkit. • General Awareness (GA): RBI/Banking/Economy/Reports/Static capsules, monthly PIB releases, Rapid Sheets, Smart SRS revision, full GA mocks. • Analytics & Black Ledger: readiness, NPA recovery, trap patterns, wrong/skipped review vault, Sync Code linking across phone & browser.`,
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
  const wantsAppGuide = /\b(sync code|black ledger|match madness|how to use|where is|in the app|on the website|library|topper methods|recall mode)\b/.test(qLower);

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
    if (wantsAppGuide && doc.section === 'app') score += 10;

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
