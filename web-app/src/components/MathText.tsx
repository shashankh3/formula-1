import React, { useMemo } from 'react';
import { splitMathRuns } from '../../../shared/examPromptParser';

interface Props {
  text: string;
  className?: string;
}

export function MathText({ text, className }: Props) {
  const runs = useMemo(() => splitMathRuns(text), [text]);
  if (!runs.some((r) => r.script)) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span className={className}>
      {runs.map((run, idx) =>
        run.script === 'sup' ? (
          <sup key={idx} className="math-sup">
            {run.text}
          </sup>
        ) : run.script === 'sub' ? (
          <sub key={idx} className="math-sub">
            {run.text}
          </sub>
        ) : (
          <React.Fragment key={idx}>{run.text}</React.Fragment>
        )
      )}
    </span>
  );
}
