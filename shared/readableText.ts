/**
 * Shared readable-text helpers used by BOTH the mobile reader (iOS/Android)
 * and the web Library reader so formatting, paragraph pacing, bold step
 * lead-ins, and fraction-to-decimal display match everywhere.
 */

export function normalizeReadableText(input: string): string {
  return input
    .replace(/144⁴\/₉%/g, '144.44%')
    .replace(/266⅔%/g, '266.67%')
    .replace(/116⅔%/g, '116.67%')
    .replace(/16⅔%/g, '16.67%')
    .replace(/83⅓%/g, '83.33%')
    .replace(/66⅔%/g, '66.67%')
    .replace(/33⅓%/g, '33.33%')
    .replace(/14²\/₇%/g, '14.29%')
    .replace(/11¹\/₉%/g, '11.11%')
    .replace(/9¹\/₁₁%/g, '9.09%')
    .replace(/8⅓%/g, '8.33%')
    .replace(/7⁹\/₁₃%/g, '7.69%')
    .replace(/7¹\/₇%/g, '7.14%')
    .replace(/6⅔%/g, '6.67%')
    .replace(/16⅔/g, '16.67%')
    .replace(/83⅓/g, '83.33%')
    .replace(/14²\/₇/g, '14.29%')
    .replace(/33⅓%/g, '33.33%');
}

export function cleanRuleHeading(heading: string): string {
  return heading.replace(/^\d+\.\s*/, '').trim();
}

export interface StepLeadSplit {
  lead?: string;
  body: string;
}

const KNOWN_SINGLE_WORD_LEADS = new Set([
  'why',
  'trap',
  'result',
  'example',
  'examples',
  'note',
  'check',
  'test',
  'step',
  'rule',
  'answer',
  'tip',
  'case',
  'goal',
  'fix',
  'flip',
  'formula',
  'use',
  'decision',
  'conclusion',
  'verify',
  'compare',
  'combine',
  'multiply',
  'subtract',
  'divide',
  'shortcut',
  'remember',
  'procedure',
  'method',
  'trick',
  'watch',
  'warning',
  'hint',
  'sanity',
  'bonus',
  'contrast',
  'setup',
  'ratio',
  'split',
  'swap',
]);

/**
 * Splits a readable lead-in label (e.g. "Test B = 4 (ends in 84): 84 ÷ 4 = 21…")
 * so steps and bullets scan effortlessly at a glance without touching ratios ("5 : 3"),
 * clock times ("8:20"), or long narrative sentences.
 */
export function splitStepLead(text: string): StepLeadSplit {
  const trimmed = text.trim();
  if (!trimmed) return { body: '' };

  let depth = 0;
  let colonIdx = -1;
  const maxScan = Math.min(trimmed.length - 1, 62);
  for (let i = 0; i < maxScan; i++) {
    const ch = trimmed[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    else if (ch === ':' && depth === 0) {
      const prev = trimmed[i - 1] ?? '';
      const next = trimmed[i + 1] ?? '';
      // Skip times (8:20) and spaced ratio colons (A : B)
      if (prev === ' ' || /\d/.test(prev) && /\d/.test(next)) continue;
      if (next !== ' ') continue;
      // Do not split past a completed sentence boundary
      if (trimmed.slice(0, i).includes('. ') || trimmed.slice(0, i).includes('! ')) break;
      colonIdx = i;
      break;
    }
  }

  if (colonIdx < 2) return { body: trimmed };

  const lead = trimmed.slice(0, colonIdx).trim();
  const body = trimmed.slice(colonIdx + 1).trim();
  if (lead.length < 3 || lead.length > 60 || body.length < 4) {
    return { body: trimmed };
  }

  const words = lead.split(/\s+/);
  const firstWord = words[0].replace(/[^A-Za-z]/g, '').toLowerCase();
  const looksLikeLead =
    words.length >= 2 ||
    KNOWN_SINGLE_WORD_LEADS.has(firstWord) ||
    /^[÷×+\-−0-9]/.test(lead);

  if (!looksLikeLead) return { body: trimmed };
  return { lead, body };
}

export interface StatusRun {
  kind: 'text' | 'ok' | 'no';
  text: string;
}

export function splitStatusTokens(text: string): StatusRun[] {
  if (!text.includes('✓') && !text.includes('✗')) {
    return [{ kind: 'text', text }];
  }
  const out: StatusRun[] = [];
  let buf = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '✓' || ch === '✗') {
      if (buf) {
        out.push({ kind: 'text', text: buf });
        buf = '';
      }
      out.push({ kind: ch === '✓' ? 'ok' : 'no', text: ch });
    } else {
      buf += ch;
    }
  }
  if (buf) out.push({ kind: 'text', text: buf });
  return out;
}

function splitSentencesRespectingParens(text: string): string[] {
  const out: string[] = [];
  let buf = '';
  let depth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;

    buf += ch;

    const isEndPunct = ch === '.' || ch === '!' || ch === '?';
    const nextChar = text[i + 1];
    const prevChar = text[i - 1];
    const isDecimal = ch === '.' && /\d/.test(prevChar ?? '') && /\d/.test(nextChar ?? '');
    const isAbbrev =
      ch === '.' &&
      /\b(?:e\.g|i\.e|vs|etc|Dr|Mr|Ms|Rs|No|Ch|Sec|Fig|approx)$/i.test(buf.trim());

    if (
      depth === 0 &&
      isEndPunct &&
      !isDecimal &&
      !isAbbrev &&
      (nextChar === ' ' || nextChar === undefined)
    ) {
      const piece = buf.trim();
      if (piece) out.push(piece);
      buf = '';
      while (text[i + 1] === ' ') i++;
    }
  }

  const tail = buf.trim();
  if (tail) out.push(tail);
  return out;
}

export interface RuleDetailBlock {
  kind: 'text' | 'chips';
  text?: string;
  chips?: string[];
}

function parseSinglePipeBlock(segment: string): RuleDetailBlock[] {
  const spacedPipeRe = /\s+\|\s+/;
  const firstMatch = spacedPipeRe.exec(segment);
  const firstPipe = firstMatch ? firstMatch.index : -1;
  if (firstPipe < 0) return [{ kind: 'text', text: segment }];

  const introEnd = segment.lastIndexOf(':', firstPipe);
  const sentenceEnd = Math.max(
    segment.lastIndexOf('. ', firstPipe),
    segment.lastIndexOf('! ', firstPipe)
  );

  let lead: string | undefined;
  let body = segment;

  if (sentenceEnd > 8 && sentenceEnd < firstPipe) {
    const candidateLead = segment.slice(0, sentenceEnd + 1).trim();
    const afterSentence = segment.slice(sentenceEnd + 2).trim();
    const afterPipeMatch = spacedPipeRe.exec(afterSentence);
    const nextColon = afterSentence.indexOf(':');
    if (nextColon > 0 && afterPipeMatch && nextColon < afterPipeMatch.index) {
      lead = `${candidateLead} ${afterSentence.slice(0, nextColon + 1).trim()}`;
      body = afterSentence.slice(nextColon + 1).trim();
    } else {
      lead = candidateLead;
      body = afterSentence;
    }
  } else if (
    introEnd > 4 &&
    introEnd < firstPipe &&
    introEnd < 90 &&
    !/^[÷×+\-−]?\d+$/.test(segment.slice(0, introEnd).trim())
  ) {
    lead = segment.slice(0, introEnd + 1).trim();
    body = segment.slice(introEnd + 1).trim();
  }

  const rawParts = body
    .split(/\s+\|\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const notes: string[] = [];
  if (rawParts.length > 0) {
    const last = rawParts[rawParts.length - 1];
    const trailingMatch = last.match(/^([^.!?]+(?:\.\d+[^.!?]*)?[.!?])\s+(.+)$/);
    if (trailingMatch && trailingMatch[2].length > 18) {
      rawParts[rawParts.length - 1] = trailingMatch[1].replace(/\.$/, '').trim();
      notes.push(trailingMatch[2].trim());
    } else {
      rawParts[rawParts.length - 1] = last.replace(/\.$/, '').trim();
    }
  }

  const out: RuleDetailBlock[] = [];
  if (lead) out.push({ kind: 'text', text: lead });
  if (rawParts.length > 0) out.push({ kind: 'chips', chips: rawParts });
  for (const n of notes) out.push({ kind: 'text', text: n });
  return out;
}

/**
 * Breaks multi-paragraph explanations and spaced pipe-separated lookup lines
 * (`5% → 10.25% | 8% → 16.64% | ...`) into comfortable, scannable visual blocks.
 * Never splits absolute-value bars like `|A − B|` or tight digit splits like `22|09`.
 */
export function parseRuleDetailBlocks(raw: string): RuleDetailBlock[] {
  const normalized = normalizeReadableText(raw).trim();
  const paragraphs = normalized
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const blocks: RuleDetailBlock[] = [];
  for (const para of paragraphs) {
    if (para.includes(' | ')) {
      blocks.push(...parseSinglePipeBlock(para));
      continue;
    }

    const doubleSpaceParts = para
      .split(/\s{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (doubleSpaceParts.length >= 2) {
      for (const p of doubleSpaceParts) blocks.push({ kind: 'text', text: p });
      continue;
    }

    // Break dense paragraphs gently into comfortable 1–2 sentence reading chunks
    const sentences = splitSentencesRespectingParens(para);
    if (sentences.length >= 3 && para.length > 220) {
      for (let i = 0; i < sentences.length; i += 2) {
        blocks.push({ kind: 'text', text: sentences.slice(i, i + 2).join(' ') });
      }
    } else if (sentences.length >= 2 && paragraphs.length === 1) {
      for (const s of sentences) blocks.push({ kind: 'text', text: s });
    } else {
      blocks.push({ kind: 'text', text: para });
    }
  }

  return blocks;
}
