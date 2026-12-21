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

/**
 * Breaks dense pipe-separated lookup lines (`5% → 10.25% | 8% → 16.64% | ...`)
 * and crowded multi-sentence paragraphs into comfortable visual blocks.
 */
export function parseRuleDetail(raw: string): ParsedRuleDetail {
  const text = normalizeReadableText(raw).trim();

  // Case 1: Contains 2+ pipe separators -> turn the pipe list into clean chip pills
  const pipeCount = (text.match(/\|/g) ?? []).length;
  if (pipeCount >= 2) {
    // Check if there is a short intro sentence ending with ": " before the pipes
    const firstPipe = text.indexOf('|');
    const introEnd = text.lastIndexOf(':', firstPipe);
    const sentenceEnd = Math.max(
      text.lastIndexOf('. ', firstPipe),
      text.lastIndexOf('! ', firstPipe)
    );

    let lead: string | undefined;
    let body = text;

    if (sentenceEnd > 8 && sentenceEnd < firstPipe) {
      const candidateLead = text.slice(0, sentenceEnd + 1).trim();
      const afterSentence = text.slice(sentenceEnd + 2).trim();
      const nextColon = afterSentence.indexOf(':');
      if (nextColon > 0 && nextColon < afterSentence.indexOf('|')) {
        lead = `${candidateLead} ${afterSentence.slice(0, nextColon + 1).trim()}`;
        body = afterSentence.slice(nextColon + 1).trim();
      } else {
        lead = candidateLead;
        body = afterSentence;
      }
    } else if (introEnd > 0 && introEnd < firstPipe && introEnd < 72) {
      lead = text.slice(0, introEnd + 1).trim();
      body = text.slice(introEnd + 1).trim();
    }

    // Separate trailing sentence after the last pipe item if present
    const rawParts = body.split('|').map((s) => s.trim()).filter(Boolean);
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

    return { lead, chips: rawParts, notes };
  }

  // Case 2: Split multi-sentence text on double spaces or clean sentence boundaries
  const parts = text
    .split(/\s{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 2) {
    return { lead: parts[0], chips: [], notes: parts.slice(1) };
  }

  // Softly separate an inline "Warning:" or parenthetical formula note onto its own line
  const sentences = text.match(/[^.!?]+(?:[.!?]+|$)/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
  // Re-join accidental decimal splits like "10. 25"
  const merged: string[] = [];
  for (const s of sentences) {
    if (merged.length > 0 && /\d\.$/.test(merged[merged.length - 1]) && /^\d/.test(s)) {
      merged[merged.length - 1] = `${merged[merged.length - 1]}${s}`;
    } else {
      merged.push(s);
    }
  }

  if (merged.length >= 3) {
    return { lead: merged[0], chips: [], notes: merged.slice(1) };
  }

  return { lead: text, chips: [], notes: [] };
}

export function RuleDetailBody({ detail }: { detail: string }) {
  const parsed = useMemo(() => parseRuleDetail(detail), [detail]);

  return (
    <div className="rule-detail-body">
      {parsed.lead ? (
        <p className="rule-lead">
          <MathText text={parsed.lead} />
        </p>
      ) : null}

      {parsed.chips.length > 0 ? (
        <div className="rule-chip-grid">
          {parsed.chips.map((chip, i) => (
            <span key={i} className="rule-ref-chip tabular">
              <MathText text={chip} />
            </span>
          ))}
        </div>
      ) : null}

      {parsed.notes.length > 0 ? (
        <div className="rule-notes">
          {parsed.notes.map((n, i) => (
            <p key={i}>
              <MathText text={n} />
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
