import React, { useMemo, useState } from 'react';
import { X, ArrowRight, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import type { MultiQuestionDISet } from '../../../shared/diSetsData';
import { MathText } from './MathText';

interface Props {
  diSet: MultiQuestionDISet;
  onClose: () => void;
}

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function slicePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const [x1, y1] = polar(cx, cy, r, startDeg);
  const [x2, y2] = polar(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export function DISetModal({ diSet, onClose }: Props) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeSlice, setActiveSlice] = useState(0);

  const q = diSet.questions[idx];
  const chosen = answers[q.id];
  const answeredCount = Object.keys(answers).length;
  const correctCount = diSet.questions.filter((item) => answers[item.id] === item.correctOption).length;

  const piePaths = useMemo(() => {
    if (!diSet.pieSlices) return [];
    let cur = 0;
    return diSet.pieSlices.map((s) => {
      const p = slicePath(120, 120, 96, cur, cur + s.angle);
      cur += s.angle;
      return { ...s, d: p };
    });
  }, [diSet.pieSlices]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={diSet.title}>
      <div className="di-modal">
        <div className="di-modal-head">
          <div>
            <span className="tag-pill tag-cobalt">{diSet.examTag}</span>
            <h2>{diSet.title}</h2>
          </div>
          <div className="di-modal-meta">
            <span className="mono-chip tabular">
              {correctCount} / {answeredCount} correct
            </span>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close DI runner">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="di-modal-split">
          {/* Sticky Visual Data Panel */}
          <div className="di-data-pane">
            <p className="di-data-desc">{diSet.description}</p>

            {diSet.kind === 'pie_chart' && diSet.pieSlices ? (
              <div className="di-pie-wrap">
                <svg viewBox="0 0 240 240" className="di-modal-svg">
                  {piePaths.map((s, i) => (
                    <path
                      key={s.label}
                      d={s.d}
                      fill={s.color}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      opacity={i === activeSlice ? 1 : 0.78}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setActiveSlice(i)}
                    />
                  ))}
                  <circle cx="120" cy="120" r="44" fill="#FFFFFF" />
                  <text x="120" y="116" textAnchor="middle" fill="#111113" fontSize="11" fontWeight="800">
                    {diSet.pieSlices[activeSlice]?.label}
                  </text>
                  <text x="120" y="133" textAnchor="middle" fill="#2547FF" fontSize="12" fontWeight="800">
                    {diSet.pieSlices[activeSlice]?.angle}° · {diSet.pieSlices[activeSlice]?.pct}%
                  </text>
                </svg>
                {diSet.pieTotalLabel ? <div className="di-total-lbl tabular">{diSet.pieTotalLabel}</div> : null}
                <div className="di-legend-list">
                  {diSet.pieSlices.map((s, i) => (
                    <button
                      type="button"
                      key={s.label}
                      className={`di-leg-btn ${i === activeSlice ? 'is-active' : ''}`}
                      onClick={() => setActiveSlice(i)}
                    >
                      <span className="swatch" style={{ background: s.color }} />
                      <span>{s.label}</span>
                      <strong className="tabular">
                        {s.angle}° ({s.pct}%)
                      </strong>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {diSet.kind === 'table' && diSet.tableHeaders && diSet.tableRows ? (
              <div className="di-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      {diSet.tableHeaders.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {diSet.tableRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={cIdx > 0 ? 'tabular' : 'td-bold'}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {diSet.tableNote ? <p className="di-table-note">{diSet.tableNote}</p> : null}
              </div>
            ) : null}

            {diSet.kind === 'seating' ? (
              <div className="di-seating-wrap">
                {diSet.seatingLabels ? (
                  <div className="di-seat-svg-wrap">
                    <svg viewBox="0 0 240 220" className="di-modal-svg" role="img" aria-label="Circular seating table diagram">
                      <circle cx="120" cy="110" r="72" fill="#f1f5f9" stroke="#0b2545" strokeWidth="2.5" strokeDasharray="5 4" />
                      <text x="120" y="106" textAnchor="middle" fill="#0b2545" fontSize="11" fontWeight="800">FACING</text>
                      <text x="120" y="121" textAnchor="middle" fill="#0b2545" fontSize="11" fontWeight="800">CENTER</text>
                      <text x="120" y="206" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">Left = Clockwise (CW)  ·  Right = Anti-clockwise (ACW)</text>
                      {diSet.seatingLabels.map((lbl, i, arr) => {
                        const deg = (i * 360) / arr.length;
                        const [sx, sy] = polar(120, 110, 72, deg);
                        return (
                          <g key={`${lbl}-${i}`}>
                            <circle cx={sx} cy={sy} r="18" fill={i === 0 ? '#2547ff' : '#0b2545'} stroke="#fff" strokeWidth="2.5" />
                            <text x={sx} y={sy + 4.5} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">
                              {lbl}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                ) : null}
                {diSet.seatingClues ? (
                  <ul className="seat-clues">
                    {diSet.seatingClues.map((clue, i) => (
                      <li key={i}>{clue}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            {diSet.kind === 'caselet' && diSet.caseletPassage ? (
              <div className="di-caselet-box">
                <div className="di-puzzle-kicker">READ &amp; EXTRACT MATRIX</div>
                {diSet.caseletPassage.split(/\n+/).map((para, i) => (
                  <p key={i} className="di-caselet-para">
                    {para}
                  </p>
                ))}
              </div>
            ) : null}

            {diSet.kind === 'floor_puzzle' ? (
              <div className="di-puzzle-wrap">
                <div className="di-puzzle-kicker">BLANK FLOOR STACK (TOP → BOTTOM)</div>
                <div className="di-floor-grid">
                  {[6, 5, 4, 3, 2, 1].map((fl) => (
                    <div key={fl} className="di-floor-row">
                      <span className="di-floor-num tabular">F{fl}</span>
                      <span className="di-floor-slot">{fl % 2 === 1 ? 'Odd floor' : 'Even floor'}</span>
                    </div>
                  ))}
                </div>
                {diSet.puzzleClues ? (
                  <ul className="seat-clues">
                    {diSet.puzzleClues.map((clue, i) => (
                      <li key={i}>{clue}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            {diSet.kind === 'linear_row' ? (
              <div className="di-puzzle-wrap">
                <div className="di-puzzle-kicker">NORTH-FACING ROW (↑ LEFT → RIGHT)</div>
                <div className="di-linear-strip">
                  {[1, 2, 3, 4, 5, 6, 7].map((pos) => (
                    <div key={pos} className="di-linear-slot">
                      <span className="di-linear-arrow">↑</span>
                      <strong className="tabular">{pos}</strong>
                    </div>
                  ))}
                </div>
                <div className="di-linear-ends">
                  <span>Left end (1)</span>
                  <span>Mid (4)</span>
                  <span>Right end (7)</span>
                </div>
                {diSet.puzzleClues ? (
                  <ul className="seat-clues">
                    {diSet.puzzleClues.map((clue, i) => (
                      <li key={i}>{clue}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            {diSet.kind === 'input_output' ? (
              <div className="di-puzzle-wrap">
                {diSet.ioIllustration ? (
                  <div className="di-io-box">
                    <div className="di-puzzle-kicker">ILLUSTRATION PATTERN</div>
                    {diSet.ioIllustration.map((row) => (
                      <div key={row.label} className="di-io-row">
                        <span className="di-io-lbl">{row.label}</span>
                        <code className="di-io-code">{row.text}</code>
                      </div>
                    ))}
                  </div>
                ) : null}
                {diSet.ioExamInput ? (
                  <div className="di-io-exam">
                    <div className="di-puzzle-kicker">EXAM INPUT TO SOLVE</div>
                    <code className="di-io-exam-code">{diSet.ioExamInput}</code>
                  </div>
                ) : null}
                {diSet.puzzleClues ? (
                  <ul className="seat-clues">
                    {diSet.puzzleClues.map((clue, i) => (
                      <li key={i}>{clue}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Right Question Runner */}
          <div className="di-q-pane">
            <div className="di-q-dots">
              {diSet.questions.map((item, i) => {
                const a = answers[item.id];
                const cls = a
                  ? a === item.correctOption
                    ? 'is-ok'
                    : 'is-bad'
                  : '';
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`palette-num ${i === idx ? 'is-current' : ''} ${cls}`}
                    onClick={() => setIdx(i)}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <div className="di-q-prompt">
              <MathText text={q.prompt} />
            </div>

            <div className="di-opt-list">
              {q.options.map((opt, i) => {
                const letter = ['A', 'B', 'C', 'D'][i] ?? '•';
                const isPicked = chosen === opt;
                const isRight = opt === q.correctOption;
                const cls = chosen
                  ? isRight
                    ? 'is-correct'
                    : isPicked
                    ? 'is-wrong'
                    : 'is-dim'
                  : '';
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={!!chosen}
                    className={`web-opt ${cls}`}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  >
                    <span className="web-opt-key">{letter}</span>
                    <span className="web-opt-txt">
                      <MathText text={opt} />
                    </span>
                    {chosen && isRight ? <CheckCircle2 size={18} className="opt-icon-ok" /> : null}
                    {chosen && isPicked && !isRight ? <XCircle size={18} className="opt-icon-bad" /> : null}
                  </button>
                );
              })}
            </div>

            {chosen ? (
              <div className={`explain-card ${chosen === q.correctOption ? 'is-ok' : 'is-bad'}`}>
                <strong>{chosen === q.correctOption ? 'Correct solve' : 'Review trap'}</strong>
                <p>
                  <MathText text={q.explanation} />
                </p>
                {q.trapNote ? <p className="explain-trap">Trap: {q.trapNote}</p> : null}
              </div>
            ) : null}

            <div className="di-q-foot">
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setAnswers({});
                  setIdx(0);
                }}
              >
                <RotateCcw size={15} /> Restart Set
              </button>
              {idx < diSet.questions.length - 1 ? (
                <button type="button" className="btn-primary-dark" onClick={() => setIdx((p) => p + 1)}>
                  Next Question <ArrowRight size={15} />
                </button>
              ) : (
                <button type="button" className="btn-accent" onClick={onClose}>
                  Finish Set
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
