import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  XCircle,
  BookOpen,
} from 'lucide-react';
import {
  countWords,
  ENGLISH_PASSAGES,
  OBJECTIVE_ENGLISH_CHAPTERS,
  OBJECTIVE_ENGLISH_QUESTIONS,
  OBJECTIVE_ENGLISH_RULES,
  PAPER2_BLUEPRINT,
  PAPER2_ESSAY_BLUEPRINTS,
  PAPER2_EXAM_DAY_RULES,
  PAPER2_META,
  PAPER2_MODEL_ESSAYS,
  PAPER2_MODEL_PRECIS,
  PAPER2_PRACTICE_PROMPTS,
  PAPER2_SELF_RUBRIC,
  PRECIS_GOLDEN_RULES,
} from '../../../shared/englishData';
import { hasEmbeddedSegmentTag, seededShuffleItems, shuffleMcqOptions } from '../../../shared/optionShuffle';

type EnglishTab = 'blueprint' | 'essays' | 'precis' | 'practice';
type PadMode = 'essay' | 'precis';
type QuizMode = 'full' | 'mock20';

interface PracticeTarget {
  mode: PadMode;
  label: string;
  minWords: number;
  maxWords: number;
  referencePassage?: string;
}

const DRAFT_STORAGE_KEY = 'qf_paper2_drafts_v1';
const RUBRIC_STORAGE_KEY = 'qf_paper2_rubric_v1';

interface DraftStore {
  essay: string;
  precisTitle: string;
  precisBody: string;
}

function loadRubric(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(RUBRIC_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v === true) out[k] = true;
    }
    return out;
  } catch {
    return {};
  }
}

function loadDrafts(): DraftStore {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return { essay: '', precisTitle: '', precisBody: '' };
    const parsed = JSON.parse(raw) as Partial<DraftStore>;
    return {
      essay: typeof parsed.essay === 'string' ? parsed.essay : '',
      precisTitle: typeof parsed.precisTitle === 'string' ? parsed.precisTitle : '',
      precisBody: typeof parsed.precisBody === 'string' ? parsed.precisBody : '',
    };
  } catch {
    return { essay: '', precisTitle: '', precisBody: '' };
  }
}

function formatClock(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function EnglishView() {
  const [tab, setTab] = useState<EnglishTab>('blueprint');
  const [activeEssayIdx, setActiveEssayIdx] = useState(0);
  const [activePrecisIdx, setActivePrecisIdx] = useState(0);

  // Timed Writing Pad state
  const [padMode, setPadMode] = useState<PadMode>('essay');
  const [practiceTarget, setPracticeTarget] = useState<PracticeTarget>({
    mode: 'essay',
    label: 'Free Timed Short Essay',
    minWords: 210,
    maxWords: 240,
  });
  const [drafts, setDrafts] = useState<DraftStore>(() => loadDrafts());
  const [rubricChecks, setRubricChecks] = useState<Record<string, boolean>>(() => loadRubric());
  const [padDurationSec, setPadDurationSec] = useState(14 * 60);
  const [secondsLeft, setSecondsLeft] = useState(14 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showRefPassage, setShowRefPassage] = useState(true);
  const saveTimerRef = useRef<number | null>(null);

  // Paper I Objective English Quiz state
  const [quizMode, setQuizMode] = useState<QuizMode>('full');
  const [quizRound, setQuizRound] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSecLeft, setQuizSecLeft] = useState(15 * 60);
  const [quizTimerRunning, setQuizTimerRunning] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(RUBRIC_STORAGE_KEY, JSON.stringify(rubricChecks));
    } catch {
      // ignore quota errors
    }
  }, [rubricChecks]);

  useEffect(() => {
    if (!quizTimerRunning) return;
    const id = window.setInterval(() => {
      setQuizSecLeft((prev) => {
        if (prev <= 1) {
          setQuizTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [quizTimerRunning]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts));
      } catch {
        // ignore quota errors
      }
    }, 250);
    return () => {
      if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
    };
  }, [drafts]);

  const essayStats = useMemo(
    () =>
      PAPER2_MODEL_ESSAYS.map((e) => ({
        words: countWords(e.paragraphs.join(' ')),
        paras: e.paragraphs.length,
      })),
    []
  );

  const precisStats = useMemo(
    () =>
      PAPER2_MODEL_PRECIS.map((p) => {
        const origWords = countWords(p.originalPassage);
        const bodyWords = countWords(p.precisBody);
        const ratio = origWords > 0 ? ((bodyWords / origWords) * 100).toFixed(1) : '0.0';
        const targetThird = Math.round(origWords / 3);
        return { origWords, bodyWords, ratio, targetThird };
      }),
    []
  );

  const activeEssay = PAPER2_MODEL_ESSAYS[activeEssayIdx] ?? PAPER2_MODEL_ESSAYS[0];
  const activeEssayStat = essayStats[activeEssayIdx] ?? essayStats[0];

  const activePrecis = PAPER2_MODEL_PRECIS[activePrecisIdx] ?? PAPER2_MODEL_PRECIS[0];
  const activePrecisStat = precisStats[activePrecisIdx] ?? precisStats[0];

  const currentBodyText = padMode === 'essay' ? drafts.essay : drafts.precisBody;
  const currentWords = countWords(currentBodyText);
  const wordBand =
    currentWords === 0
      ? 'idle'
      : currentWords < practiceTarget.minWords
      ? 'under'
      : currentWords > practiceTarget.maxWords
      ? 'over'
      : 'ok';

  const activeQuizItems = useMemo(() => {
    const base =
      quizMode === 'mock20'
        ? seededShuffleItems(OBJECTIVE_ENGLISH_QUESTIONS, `eng-mock20:r${quizRound}`).slice(0, 20)
        : OBJECTIVE_ENGLISH_QUESTIONS;
    return base.map((q) => ({
      ...q,
      shuffledOptions: shuffleMcqOptions(q.options, `eng-opts:${q.questionKey}:r${quizRound}`),
    }));
  }, [quizMode, quizRound]);

  const quizCorrectCount = activeQuizItems.filter(
    (q) => quizAnswers[q.questionKey] === q.correctOption
  ).length;
  const quizAnsweredCount = activeQuizItems.filter((q) => Boolean(quizAnswers[q.questionKey])).length;
  const rubricScore = PAPER2_SELF_RUBRIC.filter((r) => rubricChecks[r.id]).length;

  const launchPractice = (target: PracticeTarget, durationSec = 14 * 60) => {
    setPadMode(target.mode);
    setPracticeTarget(target);
    setPadDurationSec(durationSec);
    setSecondsLeft(durationSec);
    setTimerRunning(false);
    setShowRefPassage(true);
    setTab('practice');
  };

  return (
    <div className="page-stack">
      {/* Hero Banner */}
      <section className="eng-hero">
        <div className="eng-hero-copy">
          <div className="eng-hero-kicker">
            <PenLine size={14} /> PAPER I OBJECTIVE + PAPER II DESCRIPTIVE
          </div>
          <h1>{PAPER2_META.title}</h1>
          <p>{PAPER2_META.subtitle}</p>
          <p className="eng-hero-note">{PAPER2_META.meritNote}</p>
        </div>
        <div className="eng-hero-stats">
          <div className="eng-stat-box">
            <strong className="tabular">30</strong>
            <span>Paper II Marks</span>
          </div>
          <div className="eng-stat-box">
            <strong className="tabular">45m</strong>
            <span>Total Time</span>
          </div>
          <div className="eng-stat-box">
            <strong className="tabular">{PAPER2_MODEL_ESSAYS.length} + {PAPER2_MODEL_PRECIS.length}</strong>
            <span>Essays + Précis</span>
          </div>
          <div className="eng-stat-box">
            <strong className="tabular">{OBJECTIVE_ENGLISH_CHAPTERS.length} + {OBJECTIVE_ENGLISH_QUESTIONS.length}</strong>
            <span>Chaps + MCQs</span>
          </div>
        </div>
      </section>

      {/* Section Tabs */}
      <div className="eng-tabs" role="tablist" aria-label="English and Paper II sections">
        {(
          [
            { id: 'blueprint', label: 'Blueprint & Rules' },
            { id: 'essays', label: `Model Essays (${PAPER2_MODEL_ESSAYS.length})` },
            { id: 'precis', label: `Model Précis (${PAPER2_MODEL_PRECIS.length})` },
            { id: 'practice', label: 'Practice & Paper I' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`eng-tab ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: BLUEPRINT & RULES */}
      {tab === 'blueprint' ? (
        <div className="page-stack">
          <section className="surface-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-cobalt">45-MINUTE EXECUTION PLAN</span>
                <h2>Timing Blueprint &amp; Scoring Formula</h2>
                <p className="card-sub">{PAPER2_META.essayTargetNote}</p>
              </div>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() =>
                  launchPractice({
                    mode: 'essay',
                    label: 'Timed Short Essay (14 min)',
                    minWords: 210,
                    maxWords: 240,
                  })
                }
              >
                <Play size={14} fill="currentColor" /> Open Writing Pad
              </button>
            </div>
            <div className="eng-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Time Window</th>
                    <th>Task</th>
                    <th>Marks</th>
                    <th>Target Structure</th>
                    <th>What Separates 8.5/10 from 5/10</th>
                  </tr>
                </thead>
                <tbody>
                  {PAPER2_BLUEPRINT.map((row) => (
                    <tr key={row.window}>
                      <td className="td-bold tabular">{row.window}</td>
                      <td className="td-bold">{row.task}</td>
                      <td className="tabular">{row.marks}</td>
                      <td>{row.targetStructure}</td>
                      <td>{row.differentiator}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="eng-two-col">
            <section className="surface-card">
              <div className="card-head">
                <div>
                  <span className="tag-pill tag-chalk">STRICT ⅓ COMPRESSION</span>
                  <h2>5 Précis Golden Rules</h2>
                </div>
                <Scissors size={18} className="muted-icon" />
              </div>
              <ol className="eng-rule-list">
                {PRECIS_GOLDEN_RULES.map((r, i) => (
                  <li key={r.id}>
                    <span className="ord-idx tabular">0{i + 1}</span>
                    <div>
                      <strong>{r.title}</strong>
                      <p>{r.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="surface-card">
              <div className="card-head">
                <div>
                  <span className="tag-pill tag-chalk">PROTECT EASY MARKS</span>
                  <h2>6 Exam-Day Rules</h2>
                </div>
                <Sparkles size={18} className="muted-icon" />
              </div>
              <ol className="eng-rule-list">
                {PAPER2_EXAM_DAY_RULES.map((r, i) => (
                  <li key={r.id}>
                    <span className="ord-idx tabular">0{i + 1}</span>
                    <div>
                      <strong>{r.title}</strong>
                      <p>{r.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className="surface-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-cobalt">2026–27 PROBABLE PROMPTS</span>
                <h2>5 High-Probability Essay Blueprints</h2>
                <p className="card-sub">Verified official anchors + ready 4-paragraph structures for RBI Grade A Paper II.</p>
              </div>
            </div>
            <div className="eng-bp-grid">
              {PAPER2_ESSAY_BLUEPRINTS.map((bp) => (
                <article key={bp.id} className="eng-bp-card">
                  <div className="eng-bp-head">
                    <span className="tag-pill tag-chalk">{bp.themeTag}</span>
                    <span className="mono-chip tabular">#{bp.order}</span>
                  </div>
                  <h3>{bp.title}</h3>
                  <div className="eng-chip-row">
                    {bp.dataAnchors.map((a) => (
                      <span key={a} className="eng-anchor-chip">
                        {a}
                      </span>
                    ))}
                  </div>
                  <ol className="eng-bp-steps">
                    {bp.structure.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    className="btn-xs-dark"
                    onClick={() =>
                      launchPractice({
                        mode: 'essay',
                        label: bp.title,
                        minWords: 210,
                        maxWords: 240,
                      })
                    }
                  >
                    Draft this essay (14m) →
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className="surface-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-chalk">TIMED DRILL BANK</span>
                <h2>{PAPER2_PRACTICE_PROMPTS.length} High-Probability RBI Grade A Paper II Prompts</h2>
                <p className="card-sub">Every prompt ships with verified data cues through 27 Dec 2026.</p>
              </div>
              <button
                type="button"
                className="btn-xs-dark"
                onClick={() =>
                  launchPractice(
                    {
                      mode: 'essay',
                      label: 'Full Paper II Mock (2 Essays + 1 Précis)',
                      minWords: 480,
                      maxWords: 580,
                    },
                    45 * 60
                  )
                }
              >
                <Clock size={13} /> Launch 45m Full Mock
              </button>
            </div>
            <div className="eng-prompts-grid">
              {PAPER2_PRACTICE_PROMPTS.map((pp) => (
                <article key={pp.id} className="eng-prompt-card">
                  <div className="eng-bp-head">
                    <span className="ord-idx tabular">{String(pp.order).padStart(2, '0')}</span>
                    <button
                      type="button"
                      className="btn-xs-line"
                      onClick={() =>
                        launchPractice({
                          mode: 'essay',
                          label: pp.title,
                          minWords: 210,
                          maxWords: 240,
                        })
                      }
                    >
                      Draft 14m →
                    </button>
                  </div>
                  <h3>{pp.title}</h3>
                  <p className="eng-prompt-cues">
                    <strong>Data Cues:</strong> {pp.dataCues}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      ) : null}

      {/* TAB 2: MODEL ESSAYS */}
      {tab === 'essays' ? (
        <div className="page-stack">
          <div className="eng-sub-pills">
            {PAPER2_MODEL_ESSAYS.map((e, i) => (
              <button
                key={e.id}
                type="button"
                className={`eng-sub-pill ${i === activeEssayIdx ? 'is-active' : ''}`}
                onClick={() => setActiveEssayIdx(i)}
              >
                Essay {e.order}: {e.themeTag}
              </button>
            ))}
          </div>

          <div className="eng-essay-split">
            <article className="surface-card eng-prose-card">
              <div className="eng-prose-meta">
                <span className="tag-pill tag-cobalt">{activeEssay.themeTag}</span>
                <span className="mono-chip tabular">
                  {activeEssayStat.words} words · {activeEssayStat.paras} paragraphs
                </span>
                <span className="mono-chip tabular">Target: {activeEssay.targetWordRange}</span>
              </div>
              <h2 className="eng-prose-title">{activeEssay.title}</h2>
              <div className="eng-prose-body">
                {activeEssay.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="eng-card-actions">
                <button
                  type="button"
                  className="btn-primary-dark"
                  onClick={() =>
                    launchPractice({
                      mode: 'essay',
                      label: activeEssay.title,
                      minWords: 210,
                      maxWords: 240,
                    })
                  }
                >
                  <PenLine size={15} /> Practice this prompt (14m)
                </button>
              </div>
            </article>

            <aside className="surface-card eng-notes-card">
              <span className="tag-pill tag-chalk">EXAMINER BREAKDOWN</span>
              <h3>Why this scores 8.5–9/10</h3>
              <div className="eng-note-list">
                {activeEssay.whyItScoresHigh.map((n) => (
                  <div key={n.label} className="eng-note-item">
                    <strong>{n.label}</strong>
                    <p>{n.text}</p>
                  </div>
                ))}
              </div>
              <div className="eng-anchors-block">
                <span className="eng-sub-label">Verified Data Anchors Used</span>
                <div className="eng-chip-row">
                  {activeEssay.dataAnchors.map((a) => (
                    <span key={a} className="eng-anchor-chip">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      ) : null}

      {/* TAB 3: MODEL PRÉCIS */}
      {tab === 'precis' ? (
        <div className="page-stack">
          <div className="eng-sub-pills">
            {PAPER2_MODEL_PRECIS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className={`eng-sub-pill ${i === activePrecisIdx ? 'is-active' : ''}`}
                onClick={() => setActivePrecisIdx(i)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="eng-precis-banner">
            <span className="mono-chip tabular">Original: {activePrecisStat.origWords} words</span>
            <span className="eng-arrow">→</span>
            <span className="mono-chip eng-chip-ok tabular">
              Précis: {activePrecisStat.bodyWords} words ({activePrecisStat.ratio}%)
            </span>
            <span className="mono-chip tabular">
              Ideal ⅓ target: {activePrecisStat.targetThird - 5}–{activePrecisStat.targetThird + 5} words
            </span>
          </div>

          <div className="eng-two-col">
            <section className="surface-card eng-prose-card">
              <div className="card-head">
                <div>
                  <span className="tag-pill tag-chalk">ORIGINAL PASSAGE</span>
                  <h3>{activePrecis.label}</h3>
                </div>
                <span className="mono-chip tabular">{activePrecisStat.origWords}w</span>
              </div>
              <p className="eng-orig-text">{activePrecis.originalPassage}</p>
            </section>

            <section className="surface-card eng-prose-card eng-precis-out">
              <div className="card-head">
                <div>
                  <span className="tag-pill tag-cobalt">MODEL PRÉCIS (9/10 STANDARD)</span>
                  <h3 className="eng-precis-title">{activePrecis.precisTitle}</h3>
                </div>
                <span className="mono-chip eng-chip-ok tabular">{activePrecisStat.bodyWords}w</span>
              </div>
              <p className="eng-prose-single">{activePrecis.precisBody}</p>
              <div className="eng-card-actions">
                <button
                  type="button"
                  className="btn-primary-dark"
                  onClick={() =>
                    launchPractice({
                      mode: 'precis',
                      label: `Précis: ${activePrecis.label}`,
                      minWords: Math.max(20, activePrecisStat.targetThird - 5),
                      maxWords: activePrecisStat.targetThird + 5,
                      referencePassage: activePrecis.originalPassage,
                    })
                  }
                >
                  <Scissors size={15} /> Practice compressing this passage
                </button>
              </div>
            </section>
          </div>

          {(activePrecis.whatWasCut || activePrecis.whatWasPreserved || activePrecis.rulesObeyed) ? (
            <div className="eng-three-col">
              {activePrecis.whatWasCut ? (
                <div className="surface-card eng-mini-note">
                  <strong>What Was Cut</strong>
                  <p>{activePrecis.whatWasCut}</p>
                </div>
              ) : null}
              {activePrecis.whatWasPreserved ? (
                <div className="surface-card eng-mini-note">
                  <strong>What Was Preserved</strong>
                  <p>{activePrecis.whatWasPreserved}</p>
                </div>
              ) : null}
              {activePrecis.rulesObeyed ? (
                <div className="surface-card eng-mini-note">
                  <strong>Rules Obeyed</strong>
                  <p>{activePrecis.rulesObeyed}</p>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* TAB 4: PRACTICE PAD + PAPER I GRAMMAR & QUIZ */}
      {tab === 'practice' ? (
        <div className="page-stack">
          {/* Timed Writing Pad */}
          <section className="surface-card eng-pad-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-cobalt">TIMED PAPER II WRITING PAD</span>
                <h2>{practiceTarget.label}</h2>
                <p className="card-sub">
                  Drafts auto-save in your browser. Target {practiceTarget.minWords}–{practiceTarget.maxWords} words.
                </p>
              </div>
              <div className="eng-pad-modes">
                <button
                  type="button"
                  className={`eng-sub-pill ${padMode === 'essay' ? 'is-active' : ''}`}
                  onClick={() => {
                    setPadMode('essay');
                    setPracticeTarget({
                      mode: 'essay',
                      label: 'Free Timed Short Essay',
                      minWords: 210,
                      maxWords: 240,
                    });
                    setSecondsLeft(14 * 60);
                    setTimerRunning(false);
                  }}
                >
                  Short Essay (210–240w)
                </button>
                <button
                  type="button"
                  className={`eng-sub-pill ${padMode === 'precis' ? 'is-active' : ''}`}
                  onClick={() => {
                    const p = PAPER2_MODEL_PRECIS[0];
                    const t = Math.round(countWords(p.originalPassage) / 3);
                    setPadMode('precis');
                    setPracticeTarget({
                      mode: 'precis',
                      label: `Précis: ${p.label}`,
                      minWords: t - 5,
                      maxWords: t + 5,
                      referencePassage: p.originalPassage,
                    });
                    setSecondsLeft(14 * 60);
                    setTimerRunning(false);
                    setShowRefPassage(true);
                  }}
                >
                  Précis (⅓ ±5w)
                </button>
              </div>
            </div>

            <div className="eng-timer-bar">
              <div className="eng-timer-readout tabular">
                <Clock size={16} />
                <span>{formatClock(secondsLeft)}</span>
              </div>
              <div className="eng-timer-btns">
                <button
                  type="button"
                  className="btn-xs-dark"
                  onClick={() => setTimerRunning((v) => !v)}
                >
                  {timerRunning ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
                  {timerRunning ? 'Pause' : `Start ${Math.round(padDurationSec / 60)}m`}
                </button>
                <button
                  type="button"
                  className="btn-xs-line"
                  onClick={() => {
                    setTimerRunning(false);
                    setPadDurationSec(14 * 60);
                    setSecondsLeft(14 * 60);
                  }}
                >
                  14m Task
                </button>
                <button
                  type="button"
                  className="btn-xs-line"
                  onClick={() => {
                    setTimerRunning(false);
                    setPadDurationSec(45 * 60);
                    setSecondsLeft(45 * 60);
                  }}
                >
                  45m Full Paper II
                </button>
                <button
                  type="button"
                  className="btn-xs-line"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(padDurationSec);
                  }}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
              <div className={`eng-wc-pill is-${wordBand} tabular`}>
                {currentWords} / {practiceTarget.minWords}–{practiceTarget.maxWords} words
                {wordBand === 'ok'
                  ? ' · In range'
                  : wordBand === 'under'
                  ? ' · Add more'
                  : wordBand === 'over'
                  ? ' · Trim words'
                  : ''}
              </div>
            </div>

            {padMode === 'precis' && practiceTarget.referencePassage ? (
              <div className="eng-ref-box">
                <div className="eng-ref-head">
                  <strong>
                    Source Passage ({countWords(practiceTarget.referencePassage)} words)
                  </strong>
                  <button
                    type="button"
                    className="btn-xs-line"
                    onClick={() => setShowRefPassage((v) => !v)}
                  >
                    {showRefPassage ? 'Hide' : 'Show'}
                  </button>
                </div>
                {showRefPassage ? <p>{practiceTarget.referencePassage}</p> : null}
              </div>
            ) : null}

            {padMode === 'precis' ? (
              <input
                type="text"
                className="eng-title-input"
                placeholder="Précis Title (4–7 crisp words)…"
                value={drafts.precisTitle}
                onChange={(e) => setDrafts((d) => ({ ...d, precisTitle: e.target.value }))}
              />
            ) : null}

            <textarea
              className="eng-textarea"
              rows={padMode === 'essay' ? 10 : 6}
              placeholder={
                padMode === 'essay'
                  ? 'Write 4 tight paragraphs: Hook & Context → Data/Reality → Policy/Challenges → Way Forward. Formal third-person prose, zero bullets…'
                  : 'Write ONE cohesive paragraph in your own words (~⅓ length). Zero outside facts, zero bullets…'
              }
              value={currentBodyText}
              onChange={(e) =>
                setDrafts((d) =>
                  padMode === 'essay'
                    ? { ...d, essay: e.target.value }
                    : { ...d, precisBody: e.target.value }
                )
              }
            />

            <div className="eng-pad-foot">
              <span className="card-sub">
                {padMode === 'precis'
                  ? 'Check: single paragraph, 4–7 word title, third-person voice, zero outside stats.'
                  : 'Check: 4 clean paragraphs, verified numbers only, last 3 min reserved for proofreading.'}
              </span>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  setDrafts((d) =>
                    padMode === 'essay'
                      ? { ...d, essay: '' }
                      : { ...d, precisTitle: '', precisBody: '' }
                  )
                }
              >
                <RotateCcw size={14} /> Clear Draft
              </button>
            </div>

            {/* 10-Point Self-Scoring Rubric */}
            <div className="eng-rubric-box">
              <div className="eng-rubric-head">
                <div>
                  <span className="tag-pill tag-chalk">EXAMINER SELF-CHECK</span>
                  <h3>10-Point Self-Scoring Rubric</h3>
                </div>
                <div className="eng-quiz-head-right">
                  <span className="mono-chip eng-chip-ok tabular">{rubricScore} / 10</span>
                  {rubricScore > 0 ? (
                    <button
                      type="button"
                      className="btn-xs-line"
                      onClick={() => setRubricChecks({})}
                    >
                      Clear
                    </button>
                  ) : null}
                </div>
              </div>
              <div className="eng-rubric-grid">
                {PAPER2_SELF_RUBRIC.map((item) => {
                  const checked = Boolean(rubricChecks[item.id]);
                  return (
                    <label key={item.id} className={`eng-rubric-item ${checked ? 'is-checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setRubricChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                      />
                      <span>
                        <strong>{item.order}.</strong> {item.criterion}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Paper I 4 Mastery Chapters (15 Golden Grammar Rules + RC/PJ/Cloze) */}
          <section className="surface-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-cobalt">PAPER I · MASTERY PLAYBOOK</span>
                <h2>4 Objective English Mastery Chapters (15 Grammar Rules + RC / PJ / Cloze)</h2>
              </div>
              <BookOpen size={18} className="muted-icon" />
            </div>
            <div className="eng-chapters-grid">
              {OBJECTIVE_ENGLISH_CHAPTERS.map((ch) => (
                <article key={ch.id} className="eng-chapter-card">
                  <div className="eng-bp-head">
                    <span className="tag-pill tag-chalk">{ch.tag}</span>
                    <span className="mono-chip tabular">Chapter {ch.order}/4</span>
                  </div>
                  <h3>{ch.title}</h3>
                  <ul className="eng-chapter-list">
                    {ch.points.map((pt, pi) => (
                      <li key={pi}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Paper I Classic 10 High-Yield Quick Cards */}
          <section className="surface-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-chalk">QUICK TRAP FLASHCARDS</span>
                <h2>10 Rapid Grammar &amp; Redundancy Killers</h2>
              </div>
            </div>
            <div className="eng-rules-grid">
              {OBJECTIVE_ENGLISH_RULES.map((r) => (
                <article key={r.id} className="eng-grammar-card">
                  <div className="eng-grammar-head">
                    <span className="ord-idx tabular">{String(r.order).padStart(2, '0')}</span>
                    <h3>{r.title}</h3>
                  </div>
                  <p className="eng-grammar-rule">{r.rule}</p>
                  <div className="eng-grammar-ex">
                    <span>Example:</span> {r.example}
                  </div>
                  <div className="eng-grammar-trap">
                    <span>Trap:</span> {r.trap}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Paper I Interactive Drill (35 Full Bank / 20Q-15m Timed Mock with Option Shuffling) */}
          <section className="surface-card">
            <div className="card-head">
              <div>
                <span className="tag-pill tag-cobalt">SHUFFLED OPTIONS · RC + CLOZE + PJ + GRAMMAR</span>
                <h2>
                  {quizMode === 'mock20'
                    ? 'Timed 20Q / 15-Min Objective English Mock'
                    : `Full ${OBJECTIVE_ENGLISH_QUESTIONS.length}-Question Objective English Bank`}
                </h2>
              </div>
              <div className="eng-quiz-head-right">
                <button
                  type="button"
                  className={`eng-sub-pill ${quizMode === 'full' ? 'is-active' : ''}`}
                  onClick={() => {
                    setQuizMode('full');
                    setQuizTimerRunning(false);
                    setQuizAnswers({});
                    setQuizRound((r) => r + 1);
                  }}
                >
                  All {OBJECTIVE_ENGLISH_QUESTIONS.length} Qs
                </button>
                <button
                  type="button"
                  className={`eng-sub-pill ${quizMode === 'mock20' ? 'is-active' : ''}`}
                  onClick={() => {
                    setQuizMode('mock20');
                    setQuizSecLeft(15 * 60);
                    setQuizTimerRunning(true);
                    setQuizAnswers({});
                    setQuizRound((r) => r + 1);
                  }}
                >
                  20Q / 15m Mock
                </button>
                {quizMode === 'mock20' ? (
                  <span className="mono-chip eng-chip-ok tabular">
                    <Clock size={12} /> {formatClock(quizSecLeft)}
                  </span>
                ) : null}
                <span className="mono-chip tabular">
                  Score: {quizCorrectCount} / {quizAnsweredCount}
                </span>
                <button
                  type="button"
                  className="btn-xs-line"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizRound((r) => r + 1);
                    if (quizMode === 'mock20') {
                      setQuizSecLeft(15 * 60);
                      setQuizTimerRunning(true);
                    }
                  }}
                >
                  <RotateCcw size={13} /> Reshuffle
                </button>
              </div>
            </div>

            {quizMode === 'full' ? (
              <div className="eng-passages-stack">
                {Object.values(ENGLISH_PASSAGES).map((psg) => (
                  <details key={psg.id} open className="eng-passage-box">
                    <summary>{psg.title}</summary>
                    {psg.text.split(/\n+/).map((para, pi) => (
                      <p key={pi}>{para}</p>
                    ))}
                  </details>
                ))}
              </div>
            ) : null}

            <div className="eng-quiz-list">
              {activeQuizItems.map((q, qIdx) => {
                const picked = quizAnswers[q.questionKey];
                const isRight = picked === q.correctOption;
                const linkedPassage = q.passageId && quizMode === 'mock20' ? ENGLISH_PASSAGES[q.passageId] : null;
                return (
                  <article key={q.questionKey} className="eng-quiz-item">
                    <div className="eng-quiz-meta">
                      <span className="ord-idx tabular">Q{qIdx + 1}</span>
                      <span className="tag-pill tag-chalk">{q.subtopic}</span>
                    </div>
                    {linkedPassage ? (
                      <details className="eng-passage-box is-inline">
                        <summary>View Passage: {linkedPassage.title}</summary>
                        {linkedPassage.text.split(/\n+/).map((para, pi) => (
                          <p key={pi}>{para}</p>
                        ))}
                      </details>
                    ) : null}
                    <p className="eng-quiz-prompt">{q.prompt}</p>
                    <div className="eng-quiz-opts">
                      {q.shuffledOptions.map((opt, oi) => {
                        const segTagged = hasEmbeddedSegmentTag(opt);
                        const letter = segTagged ? '•' : (['A', 'B', 'C', 'D'][oi] ?? '•');
                        const active = picked === opt;
                        const rightOpt = opt === q.correctOption;
                        const cls = picked
                          ? rightOpt
                            ? 'is-correct'
                            : active
                            ? 'is-wrong'
                            : 'is-dim'
                          : '';
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(picked)}
                            className={`web-opt ${cls}`}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.questionKey]: opt }))
                            }
                          >
                            <span className="web-opt-key">{letter}</span>
                            <span className="web-opt-txt">{opt}</span>
                            {picked && rightOpt ? (
                              <CheckCircle2 size={17} className="opt-icon-ok" />
                            ) : null}
                            {picked && active && !rightOpt ? (
                              <XCircle size={17} className="opt-icon-bad" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                    {picked ? (
                      <div className={`explain-card ${isRight ? 'is-ok' : 'is-bad'}`}>
                        <strong>{isRight ? 'Correct' : 'Check rule'}</strong>
                        <p>{q.explanation}</p>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
