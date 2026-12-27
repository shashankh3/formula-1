import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  SkipForward,
  Sparkles,
  XCircle,
  Zap,
  RefreshCw,
} from 'lucide-react';
import { EXAM_TRACK_MAP } from '../../../shared/examCatalog';
import { ALL_EXAM_LEVELS } from '../../../shared/questionEngine';
import type {
  AiQuestionContext,
  AiTutorExplanationDTO,
  ExamFocus,
  QuestSessionDTO,
} from '../../../shared/types';
import { loadLargeText, requestAiExplanation, saveLargeText } from '../api';
import { ExamQuestionCard } from '../components/ExamQuestionCard';
import { MathText } from '../components/MathText';

interface Props {
  examFocus: ExamFocus;
  session: QuestSessionDTO | null;
  loading: boolean;
  error: string | null;
  onRefreshDaily: () => void;
  onStartDrill: (
    mode: 'weakness_drill' | 'topic_drill',
    topicId: string | null,
    count: number,
    excludeSubtopics?: string[]
  ) => void;
  onSubmitAnswer: (
    session: QuestSessionDTO,
    questionKey: string,
    chosenOption: string,
    responseTimeMs: number,
    comboBefore: number
  ) => void;
  onAskTutor: (ctx: AiQuestionContext) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function TestView({
  examFocus,
  session,
  loading,
  error,
  onRefreshDaily,
  onStartDrill,
  onSubmitAnswer,
  onAskTutor,
}: Props) {
  const track = EXAM_TRACK_MAP[examFocus];
  const [qIdx, setQIdx] = useState(0);
  const [largeText, setLargeText] = useState(() => loadLargeText());
  const [elapsedMs, setElapsedMs] = useState(0);
  const [combo, setCombo] = useState(0);
  const [aiExplainMap, setAiExplainMap] = useState<Record<string, AiTutorExplanationDTO>>({});
  const [aiLoadingKey, setAiLoadingKey] = useState<string | null>(null);
  const [aiErr, setAiErr] = useState<string | null>(null);
  const [topicPicker, setTopicPicker] = useState(ALL_EXAM_LEVELS[0].id);

  const startedAtRef = useRef<number>(Date.now());
  const lastSessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!session) return;
    if (session.id !== lastSessionIdRef.current) {
      lastSessionIdRef.current = session.id;
      const firstUnanswered = session.questions.findIndex((q) => !session.attempts[q.questionKey]);
      setQIdx(firstUnanswered >= 0 ? firstUnanswered : 0);
      setCombo(0);
      setAiErr(null);
    }
  }, [session]);

  const q = session?.questions[qIdx] ?? null;
  const attempt = q && session ? session.attempts[q.questionKey] : undefined;

  useEffect(() => {
    startedAtRef.current = Date.now();
    setElapsedMs(0);
    setAiErr(null);
    if (!q || attempt) return;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - startedAtRef.current);
    }, 100);
    return () => window.clearInterval(id);
  }, [q?.questionKey, !!attempt]);

  const handleToggleLarge = () => {
    setLargeText((prev) => {
      const next = !prev;
      saveLargeText(next);
      return next;
    });
  };

  const choose = useCallback(
    (opt: string) => {
      if (!session || !q || attempt) return;
      const spent = Math.max(250, Date.now() - startedAtRef.current);
      const isSkip = opt === '__SKIP__';
      const isRight = !isSkip && opt === q.correctOption;
      setCombo((c) => (isRight ? c + 1 : 0));
      onSubmitAnswer(session, q.questionKey, opt, spent, combo);
    },
    [session, q, attempt, combo, onSubmitAnswer]
  );

  // Keyboard shortcuts for desktop speed: 1-4 answer, S skip, ArrowLeft/ArrowRight or Enter next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!session || !q) return;
      if (!attempt && ['1', '2', '3', '4'].includes(e.key)) {
        const opt = q.options[Number(e.key) - 1];
        if (opt) choose(opt);
      } else if (!attempt && (e.key === 's' || e.key === 'S')) {
        choose('__SKIP__');
      } else if (e.key === 'ArrowRight' && qIdx < session.questions.length - 1) {
        setQIdx((p) => p + 1);
      } else if (e.key === 'ArrowLeft' && qIdx > 0) {
        setQIdx((p) => p - 1);
      } else if (e.key === 'Enter' && attempt && qIdx < session.questions.length - 1) {
        setQIdx((p) => p + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, q, attempt, qIdx, choose]);

  const buildAiCtx = (): AiQuestionContext | null => {
    if (!q) return null;
    return {
      questionKey: q.questionKey,
      topicId: q.topicId,
      subtopic: q.subtopic,
      trapTag: q.trapTag,
      prompt: q.prompt,
      options: q.options,
      correctOption: q.correctOption,
      chosenOption: attempt?.chosenOption,
      baseExplanation: q.explanation,
      isSkipped: attempt?.chosenOption === '__SKIP__',
      responseTimeMs: attempt?.responseTimeMs,
      targetMs: q.targetMs,
    };
  };

  const handleDeepExplain = async () => {
    const ctx = buildAiCtx();
    if (!ctx || aiLoadingKey) return;
    setAiLoadingKey(ctx.questionKey);
    setAiErr(null);
    try {
      const res = await requestAiExplanation(ctx);
      setAiExplainMap((prev) => ({ ...prev, [ctx.questionKey]: res.explanation }));
    } catch (e: unknown) {
      setAiErr(e instanceof Error ? e.message : 'AI explanation unavailable right now.');
    } finally {
      setAiLoadingKey(null);
    }
  };

  const stats = useMemo(() => {
    if (!session) return { answered: 0, correct: 0, skipped: 0 };
    const vals = Object.values(session.attempts);
    return {
      answered: vals.length,
      correct: vals.filter((a) => a.isCorrect).length,
      skipped: vals.filter((a) => a.chosenOption === '__SKIP__').length,
    };
  }, [session]);

  if (loading && !session) {
    return (
      <div className="state-box">
        <Loader2 size={24} className="spin" />
        <p>Preparing today’s adaptive CBT session…</p>
      </div>
    );
  }

  if (error && !session) {
    return (
      <div className="state-box">
        <p className="err-txt">{error}</p>
        <button type="button" className="btn-primary-dark" onClick={onRefreshDaily}>
          <RefreshCw size={15} /> Retry
        </button>
      </div>
    );
  }

  if (!session || !q) return null;

  const isSkipped = attempt?.chosenOption === '__SKIP__';
  const displaySec = attempt ? (attempt.responseTimeMs / 1000).toFixed(1) : (elapsedMs / 1000).toFixed(1);
  const targetSec = Math.round(q.targetMs / 1000);
  const isOverPace = (attempt ? attempt.responseTimeMs : elapsedMs) > q.targetMs;
  const aiDeep = aiExplainMap[q.questionKey];

  return (
    <div className="cbt-layout">
      {/* Main Wide Question Stage */}
      <div className="cbt-main">
        <div className="cbt-toolbar">
          <div className="cbt-mode-info">
            <span className="tag-pill tag-dark">
              {session.mode === 'daily'
                ? 'Daily Test'
                : session.mode === 'weakness_drill'
                ? 'Weakness Rescue'
                : 'Topic Drill'}
            </span>
            <span className="cbt-shortcuts-hint">Keys: 1–4 pick · S skip · Enter next</span>
          </div>
          <div className={`cbt-clock tabular ${isOverPace ? 'is-slow' : ''}`}>
            <Clock size={15} /> {displaySec}s <span className="clock-target">/ {targetSec}s target</span>
          </div>
        </div>

        <ExamQuestionCard
          questionNumber={qIdx + 1}
          prompt={q.prompt}
          hint={q.hint}
          topicLabel={q.topicLabel}
          subtopic={q.subtopic}
          sourceLabel={q.sourceLabel}
          skillLabel={q.skillType}
          penaltyLabel={track.penaltyLabel}
          largeText={largeText}
          onToggleLargeText={handleToggleLarge}
        />

        {/* Options Grid */}
        <div className="cbt-opts-wrap">
          <div className="cbt-sec-lbl">Choose the correct option</div>
          <div className="cbt-opts-grid">
            {q.options.map((opt, idx) => {
              const isPicked = attempt?.chosenOption === opt;
              const isRight = opt === q.correctOption;
              const stateCls = attempt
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
                  disabled={!!attempt}
                  className={`web-opt ${stateCls}`}
                  onClick={() => choose(opt)}
                >
                  <span className="web-opt-key">{LETTERS[idx] ?? '•'}</span>
                  <span className="web-opt-txt">
                    <MathText text={opt} />
                  </span>
                  {attempt && isRight ? <CheckCircle2 size={18} className="opt-icon-ok" /> : null}
                  {attempt && isPicked && !isRight ? <XCircle size={18} className="opt-icon-bad" /> : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation & Action Bar */}
        <div className="cbt-action-bar">
          <button
            type="button"
            className="btn-ghost"
            disabled={qIdx === 0}
            onClick={() => setQIdx((p) => Math.max(0, p - 1))}
          >
            <ArrowLeft size={16} /> Previous
          </button>

          <div className="cbt-mid-actions">
            {!attempt ? (
              <button type="button" className="btn-skip" onClick={() => choose('__SKIP__')}>
                <SkipForward size={15} /> Smart Skip (0 marks)
              </button>
            ) : (
              <button type="button" className="btn-ghost" onClick={handleDeepExplain} disabled={!!aiLoadingKey}>
                {aiLoadingKey ? <Loader2 size={15} className="spin" /> : <Sparkles size={15} />}
                Deep AI Explain
              </button>
            )}
          </div>

          {qIdx < session.questions.length - 1 ? (
            <button type="button" className="btn-primary-dark" onClick={() => setQIdx((p) => p + 1)}>
              Next Question <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="btn-accent"
              onClick={() => onStartDrill('weakness_drill', null, 5)}
            >
              <Zap size={15} /> Start 5-Q Rescue
            </button>
          )}
        </div>

        {/* Post-Attempt Feedback & Worked Explanation */}
        {attempt ? (
          <div className={`explain-card ${attempt.isCorrect ? 'is-ok' : isSkipped ? 'is-skip' : 'is-bad'}`}>
            <div className="explain-head">
              <strong>
                {attempt.isCorrect
                  ? 'Correct solve'
                  : isSkipped
                  ? `Smart skip saved ${track.penaltyLabel} negative`
                  : `Incorrect — correct answer is ${q.correctOption}`}
              </strong>
              <span className="tabular">{displaySec}s · +{attempt.xpAwarded} XP</span>
            </div>

            {q.richExplanation ? (
              <div className="rich-explain">
                <p className="rich-idea">{q.richExplanation.simpleIdea}</p>
                {q.richExplanation.steps.length > 0 ? (
                  <ol className="rich-steps">
                    {q.richExplanation.steps.map((s, i) => (
                      <li key={i}>
                        <MathText text={s} />
                      </li>
                    ))}
                  </ol>
                ) : null}
                {q.richExplanation.shortcut ? (
                  <div className="rich-pill shortcut">
                    <strong>Shortcut:</strong> <MathText text={q.richExplanation.shortcut} />
                  </div>
                ) : null}
                {q.richExplanation.commonMistake ? (
                  <div className="rich-pill trap">
                    <strong>Trap:</strong> <MathText text={q.richExplanation.commonMistake} />
                  </div>
                ) : null}
              </div>
            ) : (
              <p>
                <MathText text={q.explanation} />
              </p>
            )}

            {aiErr ? <div className="ai-err">{aiErr}</div> : null}

            {aiDeep ? (
              <div className="ai-deep-box">
                <div className="ai-deep-head">
                  <Sparkles size={15} /> {aiDeep.headline}
                </div>
                <p>{aiDeep.coreConcept}</p>
                <ol>
                  {aiDeep.examShortcutSteps.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ol>
                <p className="ai-hook">
                  <strong>Memory hook:</strong> {aiDeep.memoryHook}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Right Sticky Exam Palette & Mode Controls */}
      <aside className="cbt-side">
        <div className="surface-card side-panel">
          <div className="palette-head">
            <h3>Question Palette</h3>
            <span className="tabular">
              {stats.answered}/{session.totalQuestions}
            </span>
          </div>

          <div className="palette-grid">
            {session.questions.map((item, i) => {
              const rec = session.attempts[item.questionKey];
              const cls = rec
                ? rec.isCorrect
                  ? 'is-ok'
                  : rec.chosenOption === '__SKIP__'
                  ? 'is-skip'
                  : 'is-bad'
                : '';
              return (
                <button
                  key={item.questionKey}
                  type="button"
                  className={`palette-num ${i === qIdx ? 'is-current' : ''} ${cls}`}
                  onClick={() => setQIdx(i)}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="palette-legend">
            <span><i className="dot-ok" /> Right ({stats.correct})</span>
            <span><i className="dot-bad" /> Wrong ({stats.answered - stats.correct - stats.skipped})</span>
            <span><i className="dot-skip" /> Skip ({stats.skipped})</span>
          </div>

          <button
            type="button"
            className="btn-cobalt-full"
            onClick={() => {
              const ctx = buildAiCtx();
              if (ctx) onAskTutor(ctx);
            }}
          >
            <Sparkles size={15} /> Ask AI Tutor about Q.{qIdx + 1}
          </button>
        </div>

        <div className="surface-card side-panel">
          <h3>Launch Drill</h3>
          <div className="drill-switch-stack">
            <button type="button" className="btn-ghost-full" onClick={onRefreshDaily}>
              Today’s Daily Test
            </button>
            <button
              type="button"
              className="btn-ghost-full"
              onClick={() => onStartDrill('weakness_drill', null, 5)}
            >
              <Zap size={14} /> 5-Q Weakness Rescue
            </button>
            <button
              type="button"
              className="btn-ghost-full"
              onClick={() => onStartDrill('topic_drill', 'mains-ds-qty', 5, ['Mains Reas.'])}
              title="Excludes Mains Reasoning questions (coded blood, input-output, critical reasoning)"
            >
              Pure-Quant DS &amp; Q1/Q2 (no Reas.)
            </button>
            <div className="topic-drill-row">
              <select
                value={topicPicker}
                onChange={(e) => setTopicPicker(e.target.value)}
                aria-label="Choose topic to drill"
              >
                {ALL_EXAM_LEVELS.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    {lvl.shortLabel}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn-xs-dark"
                onClick={() =>
                  onStartDrill(
                    'topic_drill',
                    topicPicker,
                    5,
                    topicPicker === 'mains-ds-qty' ? ['Mains Reas.'] : undefined
                  )
                }
              >
                Go
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
