import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Search,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { ASHISH_ARORA_TIPS } from '../../../shared/ashishAroraTips';
import { QUANT_CONCEPTS } from '../../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../../shared/conceptsReasoning';
import { loadReaderTheme, ReaderTheme, saveReaderTheme } from '../api';
import { MathText } from '../components/MathText';
import {
  cleanRuleHeading,
  normalizeReadableText,
  RuleDetailBody,
} from '../components/RuleContent';
import { QUANT_RULE_EXAMPLES } from '../../../shared/ruleExamplesQuant';
import { REASONING_RULE_EXAMPLES } from '../../../shared/ruleExamplesReasoning';
import type { RuleQuickExample } from '../../../shared/ruleExamplesTypes';

interface Props {
  initialChapterId?: string | null;
  readChapterIds: string[];
  onToggleRead: (id: string) => void;
  onPracticeTopic: (topicId: string) => void;
}

const ALL_CHAPTERS = [...QUANT_CONCEPTS, ...REASONING_CONCEPTS];
const ALL_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...QUANT_RULE_EXAMPLES,
  ...REASONING_RULE_EXAMPLES,
};

type ReaderScale = 'sm' | 'md' | 'lg';
const SCALE_KEY = 'quantflow_reader_scale_v1';

function loadReaderScale(): ReaderScale {
  try {
    const v = localStorage.getItem(SCALE_KEY);
    if (v === 'sm' || v === 'md' || v === 'lg') return v;
  } catch {
    // ignore
  }
  return 'md';
}

export function LibraryView({
  initialChapterId,
  readChapterIds,
  onToggleRead,
  onPracticeTopic,
}: Props) {
  const [mode, setMode] = useState<'chapters' | 'cheatsheet'>('chapters');
  const [subject, setSubject] = useState<'all' | 'quant' | 'reasoning'>('all');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(
    initialChapterId && ALL_CHAPTERS.some((c) => c.id === initialChapterId)
      ? initialChapterId
      : ALL_CHAPTERS[0].id
  );
  const [theme, setTheme] = useState<ReaderTheme>(() => loadReaderTheme());
  const [scale, setScale] = useState<ReaderScale>(() => loadReaderScale());
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialChapterId && ALL_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setMode('chapters');
      setSelectedId(initialChapterId);
    }
  }, [initialChapterId]);

  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedId, mode]);

  const readSet = useMemo(() => new Set(readChapterIds), [readChapterIds]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_CHAPTERS.filter((c) => {
      if (subject !== 'all' && c.subject !== subject) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.unit.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
      );
    });
  }, [subject, search]);

  const activeIdx = useMemo(() => {
    const idx = ALL_CHAPTERS.findIndex((c) => c.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [selectedId]);

  const active = ALL_CHAPTERS[activeIdx];
  const prevChapter = activeIdx > 0 ? ALL_CHAPTERS[activeIdx - 1] : null;
  const nextChapter = activeIdx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[activeIdx + 1] : null;

  const simpleParagraphs = useMemo(
    () =>
      normalizeReadableText(active.simpleIdea)
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    [active.simpleIdea]
  );

  const estReadMin = useMemo(() => {
    const ruleExWords = active.rules.reduce((sum, _r, i) => {
      const ex = ALL_RULE_EXAMPLES[`${active.id}:${i}`];
      if (!ex) return sum;
      return sum + [ex.title ?? '', ex.prompt, ...ex.steps, ex.answer, ex.takeaway ?? ''].join(' ').split(/\s+/).length;
    }, 0);
    const baseWords = [
      active.simpleIdea,
      active.whyItMatters ?? '',
      ...active.rules.map((r) => `${r.heading} ${r.detail}`),
      active.workedExample.problem,
      ...active.workedExample.steps,
      ...(active.extraExamples ?? []).flatMap((e) => [e.problem, ...e.steps]),
    ]
      .join(' ')
      .split(/\s+/).length;
    return Math.max(3, Math.round((baseWords + ruleExWords) / 185));
  }, [active]);

  const changeTheme = (next: ReaderTheme) => {
    setTheme(next);
    saveReaderTheme(next);
  };

  const changeScale = (next: ReaderScale) => {
    setScale(next);
    try {
      localStorage.setItem(SCALE_KEY, next);
    } catch {
      // ignore
    }
  };

  return (
    <div className="split-workspace library-workspace">
      <aside className="rail-pane lib-rail">
        <div className="lib-mode-row">
          <button
            type="button"
            className={mode === 'chapters' ? 'is-active' : ''}
            onClick={() => setMode('chapters')}
          >
            36 Chapters
          </button>
          <button
            type="button"
            className={mode === 'cheatsheet' ? 'is-active' : ''}
            onClick={() => setMode('cheatsheet')}
          >
            Cheat Sheet
          </button>
        </div>

        {mode === 'chapters' ? (
          <>
            <div className="lib-search">
              <Search size={15} />
              <input
                type="search"
                placeholder="Search chapters…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="lib-subj-row">
              {(['all', 'quant', 'reasoning'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  className={subject === s ? 'is-active' : ''}
                  onClick={() => setSubject(s)}
                >
                  {s === 'all' ? 'All' : s === 'quant' ? 'Quant' : 'Reas.'}
                </button>
              ))}
            </div>

            <div className="rail-list">
              {filtered.map((ch) => {
                const isRead = readSet.has(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`rail-item lib-item ${ch.id === active.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(ch.id)}
                  >
                    <div className="lib-item-main">
                      <span className="rail-item-title">{ch.title}</span>
                      <span className="rail-item-sub">
                        {ch.subject === 'quant' ? 'Quant' : 'Reas.'} · {ch.unit}
                      </span>
                    </div>
                    {isRead ? (
                      <span className="read-dot">
                        <Check size={12} />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="rail-info">
            <BookOpen size={20} />
            <p>Quick-scan speed calculation formulas, reciprocal tables &amp; exam habits.</p>
          </div>
        )}
      </aside>

      <div className="stage-pane lib-stage" ref={stageRef}>
        {mode === 'chapters' ? (
          <article className={`reader-sheet theme-${theme} scale-${scale}`}>
            {/* Sticky Editorial Topbar */}
            <div className="reader-top">
              <div className="reader-tags">
                <span className="tag-pill tag-cobalt">
                  Ch. {String(active.order).padStart(2, '0')} · {active.subject === 'quant' ? 'Quant' : 'Reasoning'}
                </span>
                <span className="tag-pill tag-chalk">{active.unit}</span>
                <span className="reader-meta-time">
                  <Clock size={13} /> {estReadMin} min read
                </span>
                <span className="reader-meta-time">
                  {active.rules.length} concepts + examples
                </span>
              </div>

              <div className="reader-controls">
                <div className="scale-switcher" aria-label="Text size">
                  {(['sm', 'md', 'lg'] as ReaderScale[]).map((s, idx) => (
                    <button
                      key={s}
                      type="button"
                      className={scale === s ? 'is-active' : ''}
                      onClick={() => changeScale(s)}
                      title={s === 'sm' ? 'Compact text' : s === 'md' ? 'Comfortable text' : 'Large text'}
                    >
                      {idx === 0 ? 'A−' : idx === 1 ? 'A' : 'A+'}
                    </button>
                  ))}
                </div>
                <div className="theme-switcher" aria-label="Reader theme">
                  {(['white', 'chalk', 'obsidian'] as ReaderTheme[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={theme === t ? 'is-active' : ''}
                      onClick={() => changeTheme(t)}
                    >
                      {t === 'white' ? 'Light' : t === 'chalk' ? 'Paper' : 'Dark'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Chapter Title */}
            <header className="reader-header">
              <h1>{active.title}</h1>
              <p className="reader-tagline">{active.tagline}</p>
              <div className="reader-exam-row">
                {active.examTags.map((tg) => (
                  <span key={tg} className="exam-chip">
                    {tg}
                  </span>
                ))}
              </div>
            </header>

            {/* Simple Idea — properly split into readable paragraphs */}
            <section className="reader-callout">
              <h3>
                <Lightbulb size={14} /> The Simple Idea
              </h3>
              <div className="callout-paras">
                {simpleParagraphs.map((para, idx) => (
                  <p key={idx}>
                    <MathText text={para} />
                  </p>
                ))}
              </div>
            </section>

            {/* Why It Matters (optional) */}
            {active.whyItMatters ? (
              <div className="reader-why">
                <strong>Why it matters:</strong>{' '}
                <span>
                  <MathText text={normalizeReadableText(active.whyItMatters)} />
                </span>
              </div>
            ) : null}

            {/* Core Rules — Single-Column Breathable Cards with Detailed Example Below Each */}
            <section className="reader-sec">
              <div className="reader-sec-head">
                <h2>Core Concepts &amp; Worked Examples</h2>
                <span>{active.rules.length} concepts</span>
              </div>

              <div className="rules-stack">
                {active.rules.map((r, i) => {
                  const quickEx = ALL_RULE_EXAMPLES[`${active.id}:${i}`];
                  return (
                    <div key={i} className="concept-block">
                      <div className="concept-main">
                        <div className="concept-title-row">
                          <span className="concept-num tabular">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <h4>{cleanRuleHeading(r.heading)}</h4>
                        </div>
                        <RuleDetailBody detail={r.detail} />
                      </div>

                      {quickEx ? (
                        <div className="concept-example">
                          <div className="concept-ex-head">
                            <span className="concept-ex-tag">Example</span>
                            {quickEx.title ? (
                              <span className="concept-ex-title">{quickEx.title}</span>
                            ) : null}
                          </div>
                          <div className="concept-ex-body">
                            <div className="concept-ex-prompt">
                              <MathText text={normalizeReadableText(quickEx.prompt)} />
                            </div>
                            {quickEx.steps.length > 0 ? (
                              <ol className="concept-ex-step-list">
                                {quickEx.steps.map((step, sIdx) => (
                                  <li key={sIdx}>
                                    <MathText text={normalizeReadableText(step)} />
                                  </li>
                                ))}
                              </ol>
                            ) : null}
                            <div className="concept-ex-ans">
                              <span className="concept-ex-ans-lbl">Answer</span>
                              <strong>
                                <MathText text={normalizeReadableText(quickEx.answer)} />
                              </strong>
                            </div>
                            {quickEx.takeaway ? (
                              <div className="concept-ex-takeaway">
                                <strong>Key check:</strong>{' '}
                                <span>
                                  <MathText text={normalizeReadableText(quickEx.takeaway)} />
                                </span>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Full Worked Examples */}
            <section className="reader-sec">
              <div className="reader-sec-head">
                <h2>Full Worked Walkthroughs</h2>
                <span>
                  {1 + (active.extraExamples?.length ?? 0)}{' '}
                  {active.extraExamples?.length ? 'examples' : 'example'}
                </span>
              </div>

              <div className="extra-ex-stack">
                <div className="example-box">
                  <div className="ex-lbl">
                    {active.workedExample.label ?? 'Main Worked Example'}
                  </div>
                  <div className="ex-prob">
                    <MathText text={normalizeReadableText(active.workedExample.problem)} />
                  </div>
                  <ol className="ex-steps">
                    {active.workedExample.steps.map((s, i) => (
                      <li key={i}>
                        <MathText text={normalizeReadableText(s)} />
                      </li>
                    ))}
                  </ol>
                  <div className="ex-ans">
                    <span>Final Answer</span>
                    <strong>{normalizeReadableText(active.workedExample.answer)}</strong>
                  </div>
                </div>

                {active.extraExamples?.map((ex, idx) => (
                  <div key={idx} className="example-box">
                    <div className="ex-lbl">{ex.label ?? `Solved Pattern ${idx + 2}`}</div>
                    <div className="ex-prob">
                      <MathText text={normalizeReadableText(ex.problem)} />
                    </div>
                    <ol className="ex-steps">
                      {ex.steps.map((s, i) => (
                        <li key={i}>
                          <MathText text={normalizeReadableText(s)} />
                        </li>
                      ))}
                    </ol>
                    <div className="ex-ans">
                      <span>Final Answer</span>
                      <strong>{normalizeReadableText(ex.answer)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Exam Shortcut + Common Trap */}
            <div className="reader-pair">
              <div className="reader-box box-shortcut">
                <h4>
                  <Sparkles size={15} /> Exam Shortcut
                </h4>
                <p>
                  <MathText text={normalizeReadableText(active.shortcut)} />
                </p>
              </div>
              <div className="reader-box box-trap">
                <h4>
                  <AlertTriangle size={15} /> Common Trap
                </h4>
                <p>
                  <MathText text={normalizeReadableText(active.commonTrap)} />
                </p>
              </div>
            </div>

            {active.whenToSkip ? (
              <div className="reader-skip">
                <strong>When to skip:</strong>{' '}
                <MathText text={normalizeReadableText(active.whenToSkip)} />
              </div>
            ) : null}

            <div className="reader-remember">
              <span className="rem-tag">Key Takeaway</span>
              <p>
                <MathText text={normalizeReadableText(active.remember)} />
              </p>
            </div>

            {/* Chapter Actions + Prev/Next Navigation */}
            <div className="reader-actions">
              <button
                type="button"
                className={readSet.has(active.id) ? 'btn-accent' : 'btn-ghost'}
                onClick={() => onToggleRead(active.id)}
              >
                <Check size={16} />
                {readSet.has(active.id) ? 'Completed' : 'Mark Chapter Read'}
              </button>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => onPracticeTopic(active.practiceTopicId)}
              >
                Drill {active.practiceTopicId} <ArrowRight size={15} />
              </button>
            </div>

            <nav className="reader-pager" aria-label="Chapter navigation">
              {prevChapter ? (
                <button
                  type="button"
                  className="pager-btn"
                  onClick={() => setSelectedId(prevChapter.id)}
                >
                  <span>
                    <ArrowLeft size={13} /> Previous
                  </span>
                  <strong>{prevChapter.title}</strong>
                </button>
              ) : (
                <div />
              )}
              {nextChapter ? (
                <button
                  type="button"
                  className="pager-btn is-next"
                  onClick={() => setSelectedId(nextChapter.id)}
                >
                  <span>
                    Next <ArrowRight size={13} />
                  </span>
                  <strong>{nextChapter.title}</strong>
                </button>
              ) : (
                <div />
              )}
            </nav>
          </article>
        ) : (
          <div className="surface-card">
            <div className="card-head">
              <div>
                <h1>Speed Maths Cheat Sheet</h1>
                <p className="card-sub">
                  Essential shortcuts, splits, and verification rules at a glance.
                </p>
              </div>
            </div>
            <div className="cheat-grid">
              {Object.entries(ASHISH_ARORA_TIPS).map(([chapterId, tip]) => {
                const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
                return (
                  <div key={chapterId} className="cheat-card">
                    <span className="cheat-cat">{ch?.title ?? ch?.unit ?? 'Method'}</span>
                    <h3>{tip.methodName}</h3>
                    <p>{normalizeReadableText(tip.coreTrick)}</p>
                    <ul className="cheat-habits">
                      {tip.speedHabits.map((h, i) => (
                        <li key={i}>{normalizeReadableText(h)}</li>
                      ))}
                    </ul>
                    <div className="cheat-ex">{normalizeReadableText(tip.dailyDrill)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
