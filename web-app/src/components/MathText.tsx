import React, { useMemo } from 'react';
import { splitMathRuns } from '../../../shared/examPromptParser';

interface Props {
  text: string;
  className?: string;
}

function renderWithOverlines(text: string, keyPrefix: string): React.ReactNode {
  if (!text.includes('\u0305')) return text;
  const parts: React.ReactNode[] = [];
  const re = /(?:[0-9A-Za-z]\u0305)+/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const digits = m[0].replace(/\u0305/g, '');
    parts.push(
      <span key={`${keyPrefix}-ov-${n++}`} className="math-overline">
        {digits}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function MathText({ text, className }: Props) {
  const runs = useMemo(() => splitMathRuns(text), [text]);
  const hasOverline = text.includes('\u0305');
  if (!hasOverline && !runs.some((r) => r.script)) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span className={className}>
      {runs.map((run, idx) =>
        run.script === 'sup' ? (
          <sup key={idx} className="math-sup">
            {renderWithOverlines(run.text, `s${idx}`)}
          </sup>
        ) : run.script === 'sub' ? (
          <sub key={idx} className="math-sub">
            {renderWithOverlines(run.text, `b${idx}`)}
          </sub>
        ) : (
          <React.Fragment key={idx}>{renderWithOverlines(run.text, `t${idx}`)}</React.Fragment>
        )
      )}
    </span>
  );
}
