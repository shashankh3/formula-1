import React, { useEffect, useMemo, useState } from 'react';
import { Award, Check, RefreshCw, XCircle } from 'lucide-react';
import { pickChapterCheckQuestions } from '../../../shared/conceptQuizPicker';
import type { ConceptLesson } from '../../../shared/conceptsTypes';
import { MathText } from './MathText';
import { normalizeReadableText } from './RuleContent';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface Props {
  lesson: ConceptLesson;
  alreadyMastered: boolean;
  onMastered: (lessonId: string) => void;
}

export function ConceptChapterCheckWeb({
  lesson,
  alreadyMastered,
  onMastered,
}: Props) {
  const [seed, setSeed] = useState(1);
  const [picks, setPicks] = useState<Record<string, string>>({});

  useEffect(() => {
    setPicks({});
    setSeed(1);
  }, [lesson.id]);

  const questions = useMemo(
    () => pickChapterCheckQuestions(lesson, 3, seed),
    [lesson, seed]
  );

  const answeredCount = questions.filter((q) => picks[q.questionKey] !== undefined).length;
  const correctCount = questions.filter(
    (q) => picks[q.questionKey] && picks[q.questionKey].trim() === q.correctOption.trim()
  ).length;
  const allDone = questions.length > 0 && answeredCount === questions.length;
  const aced = allDone && correctCount === questions.length;

  useEffect(() => {
    if (aced && !alreadyMastered) {
      onMastered(lesson.id);
    }
  }, [aced, alreadyMastered, lesson.id, onMastered]);

  if (questions.length === 0) return null;

  return (
    <section
      className={`cq-card ${aced || alreadyMastered ? 'is-mastered' : ''}`}
      aria-label="Quick chapter check quiz"
    >
      <div className="cq-head">
        <div>
          <h3>
            <Award size={16} /> Quick Chapter Check (3 Questions)
          </h3>
          <p>Test yourself immediately — score 3/3 to earn the synced Mastery badge.</p>
        </div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            setPicks({});
            setSeed((s) => s + 1);
          }}
        >
          <RefreshCw size={13} /> New 3
        </button>
      </div>

      {allDone ? (
        <div className={`cq-banner ${aced ? 'is-ok' : 'is-warn'}`}>
          {aced
            ? '3/3 Mastered! This chapter is locked in across web & mobile.'
            : `Score: ${correctCount}/${questions.length} · Read the quick explanations below and try 3 fresh questions.`}
        </div>
      ) : alreadyMastered ? (
        <div className="cq-banner is-ok">
          Previously mastered (3/3) — keep sharp with another round anytime.
        </div>
      ) : null}

      <div className="cq-list">
        {questions.map((q, qIdx) => {
          const chosen = picks[q.questionKey];
          const answered = chosen !== undefined;
          const isRight = answered && chosen.trim() === q.correctOption.trim();

          return (
            <div key={`${q.questionKey}-${seed}`} className="cq-item">
              <div className="cq-meta tabular">
                Question {qIdx + 1} · {q.subtopic}
                {q.sourceLabel ? ` · ${q.sourceLabel}` : ''}
              </div>
              <div className="cq-prompt">
                <MathText text={normalizeReadableText(q.prompt)} />
              </div>
              <div className="cq-opts">
                {q.options.map((opt, idx) => {
                  const picked = chosen === opt;
                  const rightOpt = answered && opt.trim() === q.correctOption.trim();
                  const wrongOpt = picked && !isRight;
                  return (
                    <button
                      key={`${q.questionKey}-${idx}-${opt}`}
                      type="button"
                      disabled={answered}
                      className={`cq-opt ${rightOpt ? 'is-right' : wrongOpt ? 'is-wrong' : ''}`}
                      onClick={() => {
                        if (picks[q.questionKey] !== undefined) return;
                        setPicks((prev) => ({ ...prev, [q.questionKey]: opt }));
                      }}
                    >
                      <span className="cq-opt-badge">
                        {rightOpt ? (
                          <Check size={12} strokeWidth={3} />
                        ) : wrongOpt ? (
                          <XCircle size={12} strokeWidth={2.5} />
                        ) : (
                          OPTION_LETTERS[idx] ?? idx + 1
                        )}
                      </span>
                      <span className="cq-opt-txt">
                        <MathText text={normalizeReadableText(opt)} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {answered ? (
                <div className={`cq-expl ${isRight ? 'is-ok' : 'is-bad'}`}>
                  <strong>{isRight ? 'Correct! ' : 'Not quite. '}</strong>
                  <span>
                    <MathText text={normalizeReadableText(q.explanation)} />
                  </span>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
