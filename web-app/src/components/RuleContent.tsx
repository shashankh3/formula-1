import React, { useMemo } from 'react';
import {
  cleanRuleHeading,
  normalizeReadableText,
  parseRuleDetailBlocks,
  type RuleDetailBlock,
} from '../../../shared/readableText';
import { MathText } from './MathText';

export { cleanRuleHeading, normalizeReadableText, parseRuleDetailBlocks };
export type { RuleDetailBlock };

interface ParsedRuleDetail {
  lead?: string;
  chips: string[];
  notes: string[];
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
                <MathText text={chip} highlightLead />
              </span>
            ))}
          </div>
        ) : (
          <p key={i} className={i === 0 ? 'rule-lead' : 'rule-para'}>
            <MathText text={blk.text ?? ''} highlightLead />
          </p>
        )
      )}
    </div>
  );
}
