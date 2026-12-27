import React, { useMemo } from 'react';
import { MathText } from './MathText';

/**
 * Normalizes mixed-fraction percentages in Library prose (web-only display)
 * to clean 2-decimal equivalents matching the user's fast-read deck style.
 */
export function normalizeReadableText(input: string): string {
  return input
    .replace(/144⁴\/₉%/g, '144.44%')
    .replace(/266⅔%/g, '266.66%')
    .replace(/116⅔%/g, '116.66%')
    .replace(/16⅔%/g, '16.66%')
    .replace(/83⅓%/g, '83.33%')
    .replace(/66⅔%/g, '66.66%')
    .replace(/33⅓%/g, '33.33%')
    .replace(/14²\/₇%/g, '14.28%')
    .replace(/11¹\/₉%/g, '11.11%')
    .replace(/9¹\/₁₁%/g, '9.09%')
    .replace(/8⅓%/g, '8.33%')
    .replace(/7⁹\/₁₃%/g, '7.69%')
    .replace(/7¹\/₇%/g, '7.14%')
    .replace(/6⅔%/g, '6.66%')
    .replace(/16⅔/g, '16.66%')
    .replace(/83⅓/g, '83.33%')
    .replace(/14²\/₇/g, '14.28%')
    .replace(/33⅓%/g, '33.33%');
}

export function cleanRuleHeading(heading: string): string {
  return heading.replace(/^\d+\.\s*/, '').trim();
}

interface ParsedRuleDetail {
  lead?: string;
  chips: string[];
  notes: string[];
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
    const isAbbrev = ch === '.' && /\b(?:e\.g|i\.e|vs|etc|Dr|Mr|Ms|Rs|No|Ch|Sec|Fig|approx)$/i.test(buf.trim());

    if (depth === 0 && isEndPunct && !isDecimal && !isAbbrev && (nextChar === ' ' || nextChar === undefined)) {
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
  } else if (introEnd > 0 && introEnd < firstPipe && introEnd < 90) {
    lead = segment.slice(0, introEnd + 1).trim();
    body = segment.slice(introEnd + 1).trim();
  }

  const rawParts = body.split(/\s+\|\s+/).map((s) => s.trim()).filter(Boolean);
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

    // Group sentences gently when a single paragraph has 3+ sentences
    const sentences = splitSentencesRespectingParens(para);
    if (sentences.length >= 3 && para.length > 260) {
      blocks.push({ kind: 'text', text: sentences.slice(0, 2).join(' ') });
      blocks.push({ kind: 'text', text: sentences.slice(2).join(' ') });
    } else if (sentences.length >= 2 && paragraphs.length === 1) {
      for (const s of sentences) blocks.push({ kind: 'text', text: s });
    } else {
      blocks.push({ kind: 'text', text: para });
    }
  }

  return blocks;
}

export function parseRuleDetail(raw: string): ParsedRuleDetail {
  const blocks = parseRuleDetailBlocks(raw);
  const chipBlock = blocks.find((b) => b.kind === 'chips');
  const textBlocks = blocks.filter((b) => b.kind === 'text').map((b) => b.text ?? '');
  return {
    lead: textBlocks[0],
    chips: chipBlock?.chips ?? [],
    notes: textBlocks.slice(1),
  };
}

export function RuleDetailBody({ detail }: { detail: string }) {
  const blocks = useMemo(() => parseRuleDetailBlocks(detail), [detail]);

  return (
    <div className="rule-detail-body">
      {blocks.map((blk, i) =>
        blk.kind === 'chips' && blk.chips ? (
          <div key={i} className="rule-chip-grid">
            {blk.chips.map((chip, cIdx) => (
              <span key={cIdx} className="rule-ref-chip tabular">
                <MathText text={chip} />
              </span>
            ))}
          </div>
        ) : (
          <p key={i} className={i === 0 ? 'rule-lead' : 'rule-para'}>
            <MathText text={blk.text ?? ''} />
          </p>
        )
      )}
    </div>
  );
}
