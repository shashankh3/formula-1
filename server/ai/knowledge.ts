import { QUANT_CONCEPTS } from '../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../shared/conceptsReasoning';
import { GA_CAPSULE_OVERVIEWS } from '../../shared/gaCapsuleOverviews';
import {
  ALL_GA_CAPSULES,
  GA_ACRONYM_FACTS,
  GA_NUMBER_FACTS,
  GA_PIB_MONTHS,
  GA_REPORT_MATRIX,
} from '../../shared/gaData';
import { LIVE_MPC_SNAPSHOT } from '../../shared/gaEngine';

interface KnowledgeDoc {
  id: string;
  section: 'ga' | 'quant' | 'reasoning';
  title: string;
  searchText: string;
  snippet: string;
}

const STOP_WORDS = new Set([
  'the', 'is', 'are', 'was', 'were', 'a', 'an', 'of', 'to', 'in', 'on', 'for', 'and', 'or',
  'with', 'by', 'from', 'at', 'as', 'it', 'this', 'that', 'these', 'those', 'be', 'can', 'will',
  'what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'tell', 'me', 'about',
  'explain', 'give', 'show', 'make', 'simple', 'easy', 'very', 'please', 'help', 'understand',
  'like', 'beginner', 'short', 'quick', 'rule', 'trick', 'method', 'question', 'answer', 'does',
  'do', 'did', 'have', 'has', 'had', 'not', 'no', 'more', 'most', 'some', 'any', 'all', 'our',
  'my', 'your', 'you', 'i', 'we', 'they', 'their', 'there', 'here', 'just', 'also', 'into', 'out',
  'up', 'down', 'between', 'under', 'over', 'per', 'vs', 'difference',
]);

let cachedDocs: KnowledgeDoc[] | null = null;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9₹%./+-]+/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
}

function buildDocs(): KnowledgeDoc[] {
  if (cachedDocs) return cachedDocs;
  const docs: KnowledgeDoc[] = [];

  // 1. Live MPC snapshot (always high-priority anchor for policy rate queries)
  const mpcMetrics = LIVE_MPC_SNAPSHOT.metrics
    .map((m) => `${m.label}: ${m.value} (${m.delta})`)
    .join(' | ');
  docs.push({
    id: 'live-mpc-snapshot',
    section: 'ga',
    title: `${LIVE_MPC_SNAPSHOT.meeting} (${LIVE_MPC_SNAPSHOT.date})`,
    searchText: `rbi mpc repo rate sdf msf bank rate crr slr gdp cpi inflation stance governor sanjay malhotra dec 2026 monetary policy ${mpcMetrics}`.toLowerCase(),
    snippet: `[GA · Live Policy] ${LIVE_MPC_SNAPSHOT.meeting} (${LIVE_MPC_SNAPSHOT.date}, ${LIVE_MPC_SNAPSHOT.sourceUrl}): ${mpcMetrics}. Stance: ${LIVE_MPC_SNAPSHOT.stance}. Governor: ${LIVE_MPC_SNAPSHOT.governor}. Next MPC: ${LIVE_MPC_SNAPSHOT.nextMeeting}.`,
  });

  // 2. All 69 GA capsules + plain-English overviews
  for (const cap of ALL_GA_CAPSULES) {
    const overview = GA_CAPSULE_OVERVIEWS[cap.id] ?? '';
    const facts = cap.keyFacts.slice(0, 6).join(' • ');
    const traps = cap.examTraps?.slice(0, 2).join(' ') ?? '';
    const pairs = cap.recallPairs?.slice(0, 5).map((p) => `${p.label}: ${p.value}`).join(' | ') ?? '';
    const raw = [cap.title, cap.tagline, cap.monthBucket, cap.pillar, overview, facts, pairs, traps, cap.memoryHook].join(' ');
    docs.push({
      id: `ga-cap:${cap.id}`,
      section: 'ga',
      title: cap.title,
      searchText: raw.toLowerCase(),
      snippet: `[GA · ${cap.monthBucket} · ${cap.sourceLabel}, verified ${cap.verifiedAsOf}] ${cap.title}: ${overview ? overview + ' ' : ''}${facts}${pairs ? ` | Key Numbers: ${pairs}` : ''}${traps ? ` | Trap: ${traps}` : ''} | Memory Hook: ${cap.memoryHook}`.slice(0, 1200),
    });
  }

  // 3. Monthly PIB releases
  for (const m of GA_PIB_MONTHS) {
    for (const item of m.items) {
      const pts = item.keyPoints.slice(0, 4).join(' • ');
      const raw = [m.month, item.title, item.ministry, item.category, item.headline, pts, item.examAngle, item.trap ?? ''].join(' ');
      docs.push({
        id: `ga-pib:${item.id}`,
        section: 'ga',
        title: `${item.title} (${m.month})`,
        searchText: raw.toLowerCase(),
        snippet: `[GA PIB · ${item.dateLabel} · ${item.ministry}] ${item.title}: ${item.headline} ${pts} | Exam angle: ${item.examAngle}${item.trap ? ` | Trap: ${item.trap}` : ''}`.slice(0, 900),
      });
    }
  }

  // 4. Rapid-sheet facts (Numbers, Acronyms, Reports Matrix)
  for (const nf of GA_NUMBER_FACTS) {
    const raw = `${nf.category} ${nf.item} ${nf.value} ${nf.note}`;
    docs.push({
      id: `ga-nf:${nf.id}`,
      section: 'ga',
      title: nf.item,
      searchText: raw.toLowerCase(),
      snippet: `[GA Fact · ${nf.category}] ${nf.item}: ${nf.value} — ${nf.note} (verified ${nf.verifiedAsOf}).`,
    });
  }
  for (const ac of GA_ACRONYM_FACTS) {
    const raw = `${ac.acronym} ${ac.fullForm} ${ac.category} ${ac.oneLineContext}`;
    docs.push({
      id: `ga-ac:${ac.id}`,
      section: 'ga',
      title: ac.acronym,
      searchText: raw.toLowerCase(),
      snippet: `[GA Acronym] ${ac.acronym} = ${ac.fullForm} (${ac.oneLineContext}).`,
    });
  }
  for (const rm of GA_REPORT_MATRIX) {
    const raw = `${rm.report} ${rm.publisher} ${rm.frequency} ${rm.indiaStat} ${rm.benchmark} ${rm.year}`;
    docs.push({
      id: `ga-rm:${rm.id}`,
      section: 'ga',
      title: rm.report,
      searchText: raw.toLowerCase(),
      snippet: `[GA Report] ${rm.report} — Publisher: ${rm.publisher} (${rm.frequency}, ${rm.year}). Key Stat: ${rm.indiaStat}. Note: ${rm.benchmark}.`,
    });
  }

  // 5. All 36 Quant & Reasoning concept chapters
  for (const ch of [...QUANT_CONCEPTS, ...REASONING_CONCEPTS]) {
    const rules = ch.rules.slice(0, 5).map((r) => `${r.heading}: ${r.detail}`).join(' • ');
    const raw = [ch.subject, ch.unit, ch.title, ch.tagline, ch.simpleIdea, rules, ch.shortcut, ch.commonTrap, ch.remember].join(' ');
    docs.push({
      id: `ch:${ch.id}`,
      section: ch.subject === 'reasoning' ? 'reasoning' : 'quant',
      title: ch.title,
      searchText: raw.toLowerCase(),
      snippet: `[${ch.subject === 'reasoning' ? 'Reasoning' : 'Quant'} Ch. ${ch.order} · ${ch.unit}] ${ch.title}: ${ch.simpleIdea} | Rules: ${rules} | Shortcut: ${ch.shortcut} | Common Trap: ${ch.commonTrap} | Remember: ${ch.remember}`.slice(0, 1100),
    });
  }

  cachedDocs = docs;
  return docs;
}

export function retrieveKnowledgeContext(query: string, maxItems = 4): string[] {
  const tokens = Array.from(new Set(tokenize(query)));
  if (tokens.length === 0) return [];

  const qLower = query.toLowerCase();
  const docs = buildDocs();
  const scored: { doc: KnowledgeDoc; score: number }[] = [];

  const wantsRateOrMpc = /\b(repo|sdf|msf|crr|slr|mpc|bank rate|inflation|cpi|policy rate|monetary policy|sanjay malhotra)\b/.test(qLower);

  for (const doc of docs) {
    let score = 0;
    const titleLower = doc.title.toLowerCase();
    for (const tok of tokens) {
      if (tok.length < 2) continue;
      if (titleLower.includes(tok)) score += 6;
      if (doc.searchText.includes(tok)) score += tok.length >= 5 ? 3 : 2;
    }
    if (doc.id === 'live-mpc-snapshot' && wantsRateOrMpc) score += 12;
    if (doc.id.startsWith('ga-cap:') && score > 0) score += 2;
    if (doc.id.startsWith('ch:') && score > 0) score += 1.5;
    if (score >= 4) scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score);

  const picked: string[] = [];
  const usedTitles = new Set<string>();
  for (const entry of scored) {
    if (picked.length >= maxItems) break;
    if (usedTitles.has(entry.doc.title)) continue;
    usedTitles.add(entry.doc.title);
    picked.push(entry.doc.snippet);
  }
  return picked;
}
