import React, { useMemo } from 'react';
import { splitMathRuns } from '../../../shared/examPromptParser';
import { splitStatusTokens, splitStepLead } from '../../../shared/readableText';

interface Props {
  text: string;
  className?: string;
  highlightLead?: boolean;
}

function renderWithOverlines(text: string, keyPrefix: string): React.ReactNode {
  const statusRuns = splitStatusTokens(text);
  const out: React.ReactNode[] = [];

  statusRuns.forEach((sr, sIdx) => {
    const kBase = `${keyPrefix}-st-${sIdx}`;
    if (sr.kind === 'ok') {
      out.push(
        <span key={kBase} className="math-ok">
          {sr.text}
        </span>
      );
      return;
    }
    if (sr.kind === 'no') {
      out.push(
        <span key={kBase} className="math-no">
          {sr.text}
        </span>
      );
      return;
    }
    if (!sr.text.includes('\u0305')) {
      out.push(<React.Fragment key={kBase}>{sr.text}</React.Fragment>);
      return;
    }
    const re = /(?:[0-9A-Za-z]\u0305)+/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let n = 0;
    while ((m = re.exec(sr.text)) !== null) {
      if (m.index > last) out.push(sr.text.slice(last, m.index));
      const digits = m[0].replace(/\u0305/g, '');
      out.push(
        <span key={`${kBase}-ov-${n++}`} className="math-overline">
          {digits}
        </span>
      );
      last = m.index + m[0].length;
    }
    if (last < sr.text.length) out.push(sr.text.slice(last));
  });

  return out;
}

function renderRuns(text: string, keyPrefix: string): React.ReactNode {
  const runs = splitMathRuns(text);
  return runs.map((run, idx) =>
    run.script === 'sup' ? (
      <sup key={`${keyPrefix}-${idx}`} className="math-sup">
        {renderWithOverlines(run.text, `${keyPrefix}-s${idx}`)}
      </sup>
    ) : run.script === 'sub' ? (
      <sub key={`${keyPrefix}-${idx}`} className="math-sub">
        {renderWithOverlines(run.text, `${keyPrefix}-b${idx}`)}
      </sub>
    ) : (
      <React.Fragment key={`${keyPrefix}-${idx}`}>
        {renderWithOverlines(run.text, `${keyPrefix}-t${idx}`)}
      </React.Fragment>
    )
  );
}

export function MathText({ text, className, highlightLead = false }: Props) {
  const split = useMemo(
    () => (highlightLead ? splitStepLead(text) : { body: text }),
    [text, highlightLead]
  );

  if (
    !split.lead &&
    !text.includes('\u0305') &&
    !text.includes('✓') &&
    !text.includes('✗') &&
    !splitMathRuns(text).some((r) => r.script)
  ) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {split.lead ? (
        <>
          <strong className="math-lead">{renderRuns(split.lead, 'lead')}: </strong>
          {renderRuns(split.body, 'body')}
        </>
      ) : (
        renderRuns(split.body, 'full')
      )}
    </span>
  );
}
