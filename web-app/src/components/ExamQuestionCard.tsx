import React, { useMemo } from 'react';
import { parseExamPrompt } from '../../../shared/examPromptParser';
import { MathText } from './MathText';

interface Props {
  questionNumber: number;
  prompt: string;
  hint?: string;
  topicLabel: string;
  subtopic: string;
  sourceLabel?: string;
  skillLabel?: string;
  penaltyLabel?: string;
  largeText: boolean;
  onToggleLargeText: () => void;
}

function splitCodePair(token: string): { lhs: string; rhs: string } | null {
  const idx = token.indexOf('=');
  if (idx <= 0 || idx >= token.length - 1) return null;
  return { lhs: token.slice(0, idx).trim(), rhs: token.slice(idx + 1).trim() };
}

export function ExamQuestionCard({
  questionNumber,
  prompt,
  hint,
  topicLabel,
  subtopic,
  sourceLabel,
  skillLabel,
  penaltyLabel = '−¼',
  largeText,
  onToggleLargeText,
}: Props) {
  const parsed = useMemo(() => parseExamPrompt(prompt), [prompt]);

  const isPairs = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'pair');
  const isSeries = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'series');
  const isQuantities = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'quantity');
  const isEquations = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'equation');

  return (
    <div className={`cbt-sheet ${largeText ? 'is-large' : ''}`}>
      <div className="cbt-head">
        <div className="cbt-head-left">
          <span className="cbt-qbadge tabular">Q.{questionNumber}</span>
          <div>
            <div className="cbt-qtitle">Question {questionNumber}</div>
            {sourceLabel ? <div className="cbt-qsource">{sourceLabel}</div> : null}
          </div>
        </div>

        <div className="cbt-head-right">
          <div className="cbt-marks tabular">
            <span className="m-plus">+1</span>
            <span className="m-sep">/</span>
            <span className="m-minus">{penaltyLabel}</span>
          </div>
          <button
            type="button"
            className={`cbt-size-btn ${largeText ? 'is-on' : ''}`}
            onClick={onToggleLargeText}
            title="Toggle comfortable large font"
          >
            {largeText ? 'A−' : 'A+'}
          </button>
        </div>
      </div>

      <div className="cbt-body">
        {parsed.contextBoxes.map((box, idx) => (
          <div key={`${box.label}-${idx}`} className={`cbt-box tone-${box.tone}`}>
            <div className="cbt-micro">{box.label}</div>
            {box.codeTokens && box.codeTokens.length > 0 ? (
              <div className="cbt-code-wrap">
                {box.codeTokens.map((tok, i) => {
                  const pair = splitCodePair(tok);
                  return (
                    <span key={`${tok}-${i}`} className="cbt-code-chip">
                      {pair ? (
                        <>
                          <strong>{pair.lhs}</strong>
                          <span className="cbt-arrow">→</span>
                          <span>{pair.rhs}</span>
                        </>
                      ) : (
                        <span>{tok}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            ) : box.lines && box.lines.length >= 2 ? (
              <ul className="cbt-lines">
                {box.lines.map((line, lIdx) => (
                  <li key={lIdx}>
                    <MathText text={line} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="cbt-box-text">
                <MathText text={box.text} />
              </p>
            )}
          </div>
        ))}

        {parsed.equationStrip ? (
          <div className="cbt-eq-strip">
            <div className="cbt-micro">{parsed.equationStrip.label}</div>
            <div className="cbt-eq-strip-val tabular">
              <MathText text={parsed.equationStrip.text} />
            </div>
          </div>
        ) : null}

        {isEquations ? (
          <div className="cbt-items-block">
            {parsed.sectionHeading ? (
              <div className="cbt-sec-lbl">{parsed.sectionHeading}</div>
            ) : null}
            <div className="cbt-eq-table">
              {parsed.items.map((item, idx) => (
                <div key={`${item.badge}-${idx}`} className="cbt-eq-row">
                  <span className="cbt-eq-badge">{item.badge}</span>
                  <div className="cbt-eq-content">
                    <span className="cbt-eq-expr tabular">
                      <MathText text={item.text} />
                    </span>
                    {item.note ? (
                      <span className="cbt-eq-note">
                        <MathText text={item.note} />
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className={`cbt-stem ${parsed.isShortDirect ? 'is-short' : ''}`}>
          <MathText text={parsed.questionText} />
        </div>

        {parsed.items.length > 0 && !isEquations ? (
          <div className="cbt-items-block">
            {parsed.sectionHeading ? (
              <div className="cbt-sec-lbl">{parsed.sectionHeading}</div>
            ) : null}

            {isPairs ? (
              <div className="cbt-pairs-grid">
                {parsed.items.map((item, idx) => (
                  <div key={`${item.badge}-${idx}`} className="cbt-pair-card">
                    <span className="cbt-pair-badge">{item.badge}</span>
                    <span className="cbt-pair-val tabular">
                      <MathText text={item.text} />
                    </span>
                  </div>
                ))}
              </div>
            ) : isQuantities ? (
              <div className="cbt-qty-grid">
                {parsed.items.map((item, idx) => (
                  <div
                    key={`${item.badge}-${idx}`}
                    className={`cbt-qty-card ${idx === 1 ? 'is-q2' : 'is-q1'}`}
                  >
                    <div className="cbt-qty-head">{item.badge}</div>
                    <div className="cbt-qty-body">
                      <MathText text={item.text} />
                    </div>
                  </div>
                ))}
              </div>
            ) : isSeries ? (
              <div className="cbt-eq-table">
                {parsed.items.map((item, idx) => (
                  <div key={`${item.badge}-${idx}`} className="cbt-eq-row">
                    <span className="cbt-series-badge">{item.badge}</span>
                    <span className="cbt-eq-expr tabular">
                      <MathText text={item.text} />
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cbt-stmt-box">
                {parsed.items.map((item, idx) => (
                  <div key={`${item.badge}-${idx}`} className="cbt-stmt-row">
                    <span className="cbt-stmt-badge">{item.badge}</span>
                    <span className="cbt-stmt-text">
                      <MathText text={item.text} />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {hint ? <div className="cbt-hint">{hint}</div> : null}

        <div className="cbt-meta-foot">
          <span>
            {topicLabel} · {subtopic}
          </span>
          {skillLabel ? <span className="cbt-skill-pill">{skillLabel}</span> : null}
        </div>
      </div>
    </div>
  );
}
