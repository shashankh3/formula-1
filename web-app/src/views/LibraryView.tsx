import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Search,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  Clock,
  Lightbulb,
  X,
} from 'lucide-react';
import { ASHISH_ARORA_TIPS } from '../../../shared/ashishAroraTips';
import { QUANT_CONCEPTS } from '../../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../../shared/conceptsReasoning';
import { QUANT_RULE_EXAMPLES } from '../../../shared/ruleExamplesQuant';
import { REASONING_RULE_EXAMPLES } from '../../../shared/ruleExamplesReasoning';
import type { RuleQuickExample } from '../../../shared/ruleExamplesTypes';
import { loadReaderTheme, ReaderTheme, saveReaderTheme } from '../api';
import {
  FontScaleControl,
  READER_SCALE_META,
  useReaderScale,
} from '../components/FontScaleControl';
import { MathText } from '../components/MathText';
import {
  cleanRuleHeading,
  normalizeReadableText,
  RuleDetailBody,
} from '../components/RuleContent';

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

function estimateChapterMin(chapterId: string): number {
  const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
  if (!ch) return 3;
  const ruleExWords = ch.rules.reduce((sum, _r, i) => {
    const ex = ALL_RULE_EXAMPLES[`${ch.id}:${i}`];
    if (!ex) return sum;
    return (
      sum +
      [ex.title ?? '', ex.prompt, ...ex.steps, ex.answer, ex.takeaway ?? '']
        .join(' ')
        .split(/\s+/).length
    );
  }, 0);
  const baseWords = [
    ch.simpleIdea,
    ch.whyItMatters ?? '',
    ...ch.rules.map((r) => `${r.heading} ${r.detail}`),
    ch.workedExample.problem,
    ...ch.workedExample.steps,
    ...(ch.extraExamples ?? []).flatMap((e) => [e.problem, ...e.steps]),
  ]
    .join(' ')
    .split(/\s+/).length;
  return Math.max(3, Math.round((baseWords + ruleExWords) / 185));
}

export function LibraryView({
  initialChapterId,
  readChapterIds,
  onToggleRead,
  onPracticeTopic,
}: Props) {
  const [mode, setMode] = useState<'chapters' | 'cheatsheet'>('chapters');
  const [subject, setSubject] = useState<'all' | 'quant' | 'reasoning'>('all');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'done'>('all');
  const [search, setSearch] = useState('');
  const [openChapterId, setOpenChapterId] = useState<string | null>(
    initialChapterId && ALL_CHAPTERS.some((c) => c.id === initialChapterId)
      ? initialChapterId
      : null
  );
  const [theme, setTheme] = useState<ReaderTheme>(() => loadReaderTheme());
  const [scale, setScale] = useReaderScale();
  const topRef = useRef<HTMLDivElement>(null);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    let el: HTMLElement | null = topRef.current?.parentElement ?? null;
    while (el) {
      if (el.scrollTop > 0) el.scrollTop = 0;
      el = el.parentElement;
    }
  }, []);

  useEffect(() => {
    if (initialChapterId && ALL_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setMode('chapters');
      setOpenChapterId(initialChapterId);
      scrollToTop();
    }
  }, [initialChapterId, scrollToTop]);

  const readSet = useMemo(() => new Set(readChapterIds), [readChapterIds]);

  const availableUnits = useMemo(() => {
    const list =
      subject === 'all' ? ALL_CHAPTERS : ALL_CHAPTERS.filter((c) => c.subject === subject);
    return Array.from(new Set(list.map((c) => c.unit)));
  }, [subject]);

  const effectiveUnit =
    unitFilter === 'all' || availableUnits.includes(unitFilter) ? unitFilter : 'all';

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_CHAPTERS.filter((c) => {
      if (subject !== 'all' && c.subject !== subject) return false;
      if (effectiveUnit !== 'all' && c.unit !== effectiveUnit) return false;
      if (statusFilter === 'unread' && readSet.has(c.id)) return false;
      if (statusFilter === 'done' && !readSet.has(c.id)) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.unit.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.rules.some(
          (r) => r.heading.toLowerCase().includes(q) || r.detail.toLowerCase().includes(q)
        )
      );
    });
  }, [subject, effectiveUnit, statusFilter, search, readSet]);

  const active = useMemo(
    () => (openChapterId ? ALL_CHAPTERS.find((c) => c.id === openChapterId) ?? null : null),
    [openChapterId]
  );

  const navList = useMemo(() => {
    if (!active) return filtered;
    return filtered.some((c) => c.id === active.id) ? filtered : ALL_CHAPTERS;
  }, [active, filtered]);

  const activeIdx = active ? navList.findIndex((c) => c.id === active.id) : -1;
  const prevChapter = activeIdx > 0 ? navList[activeIdx - 1] : null;
  const nextChapter =
    activeIdx >= 0 && activeIdx < navList.length - 1 ? navList[activeIdx + 1] : null;

  const simpleParagraphs = useMemo(
    () =>
      active
        ? normalizeReadableText(active.simpleIdea)
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean)
        : [],
    [active]
  );

  const estReadMin = useMemo(
    () => (active ? estimateChapterMin(active.id) : 3),
    [active]
  );

  const changeTheme = (next: ReaderTheme) => {
    setTheme(next);
    saveReaderTheme(next);
  };

  const openChapter = (id: string) => {
    setOpenChapterId(id);
    scrollToTop();
  };

  const closeChapter = () => {
    setOpenChapterId(null);
    scrollToTop();
  };

  const readDoneCount = useMemo(
    () => ALL_CHAPTERS.filter((c) => readSet.has(c.id)).length,
    [readSet]
  );

  const cheatTips = useMemo(() => {
    const q = search.trim().toLowerCase();
    return Object.entries(ASHISH_ARORA_TIPS).filter(([chapterId, tip]) => {
      const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
      if (subject !== 'all' && ch && ch.subject !== subject) return false;
      if (!q) return true;
      return (
        tip.methodName.toLowerCase().includes(q) ||
        tip.coreTrick.toLowerCase().includes(q) ||
        (ch?.title.toLowerCase().includes(q) ?? false) ||
        (ch?.unit.toLowerCase().includes(q) ?? false)
      );
    });
  }, [search, subject]);

  const scaleVars = {
    '--lib-zoom': READER_SCALE_META[scale].zoom,
  } as React.CSSProperties;

  // Focused Full-Width Chapter Reader (zero cramped sidebar scrolling rail!)
  if (mode === 'chapters' && active) {
    return (
      <div className="lib-wrap" ref={topRef} style={scaleVars}>
        <div className={`lib-reader-dock theme-${theme}`}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={closeChapter}>
            <ArrowLeft size={15} /> Back to Chapters
          </button>

          <span className="lib-dock-meta tabular">
            Ch. {String(active.order).padStart(2, '0')} · {active.subject === 'quant' ? 'Quant' : 'Reasoning'}
            {activeIdx >= 0 ? ` · ${activeIdx + 1}/${navList.length}` : ''}
          </span>

          <div className="reader-controls">
            <FontScaleControl scale={scale} onChange={setScale} />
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

        <article className={`reader-sheet theme-${theme} scale-${scale}`}>
          {/* Chapter Meta */}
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

          {/* Simple Idea */}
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

          {active.whyItMatters ? (
            <div className="reader-why">
              <strong>Why it matters:</strong>{' '}
              <span>
                <MathText text={normalizeReadableText(active.whyItMatters)} />
              </span>
            </div>
          ) : null}

          {/* Core Concepts + Detailed Worked Example Directly Below Each */}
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

          {/* Full Worked Walkthroughs */}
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

          {/* Chapter Actions */}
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
                onClick={() => openChapter(prevChapter.id)}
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
                onClick={() => openChapter(nextChapter.id)}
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
      </div>
    );
  }

  // Clean Browse Grid (Chapters or Cheat Sheet) — ZERO cramped sidebar scroll!
  return (
    <div className="lib-wrap" ref={topRef} style={scaleVars}>
      {/* Compact Header & Controls */}
      <div className="lib-top-bar">
        <div className="lib-top-left">
          <div className="lib-mode-row lib-mode-inline">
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
              onClick={() => {
                setOpenChapterId(null);
                setMode('cheatsheet');
              }}
            >
              Cheat Sheet
            </button>
          </div>
          <span className="lib-progress-pill tabular">
            <CheckCircle2 size={13} /> {readDoneCount}/{ALL_CHAPTERS.length} read
          </span>
        </div>

        <div className="reader-controls">
          <FontScaleControl scale={scale} onChange={setScale} />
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

      {/* Compact Filter Toolbar */}
      <div className="lib-filter-bar">
        <div className="lib-search lib-search-flex">
          <Search size={15} />
          <input
            type="search"
            placeholder={
              mode === 'chapters'
                ? 'Search chapters, concepts, formulas…'
                : 'Search speed shortcuts & methods…'
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search ? (
            <button type="button" className="lib-clear-btn" onClick={() => setSearch('')}>
              <X size={14} />
            </button>
          ) : null}
        </div>

        <div className="lib-subj-row lib-subj-inline">
          {(
            [
              { id: 'all', label: 'All (36)' },
              { id: 'quant', label: `Quant (${QUANT_CONCEPTS.length})` },
              { id: 'reasoning', label: `Reasoning (${REASONING_CONCEPTS.length})` },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              className={subject === s.id ? 'is-active' : ''}
              onClick={() => {
                setSubject(s.id);
                setUnitFilter('all');
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {mode === 'chapters' ? (
          <div className="ga-status-switch" role="group" aria-label="Filter by completion">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'unread', label: 'Unread' },
                { id: 'done', label: 'Done' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                className={statusFilter === st.id ? 'active' : ''}
                onClick={() => setStatusFilter(st.id)}
              >
                {st.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {mode === 'chapters' ? (
        <>
          <div className="ga-chip-strip">
            <button
              type="button"
              className={`ga-filter-chip ${effectiveUnit === 'all' ? 'active' : ''}`}
              onClick={() => setUnitFilter('all')}
            >
              All Units
            </button>
            {availableUnits.map((u) => (
              <button
                key={u}
                type="button"
                className={`ga-filter-chip ${effectiveUnit === u ? 'active' : ''}`}
                onClick={() => setUnitFilter(u)}
              >
                {u}
              </button>
            ))}
            <span className="ga-count-hint tabular">{filtered.length} shown</span>
          </div>

          {filtered.length > 0 ? (
            <div className="lib-card-grid">
              {filtered.map((ch) => {
                const isRead = readSet.has(ch.id);
                const isQuant = ch.subject === 'quant';
                return (
                  <button
                    key={ch.id}
                    type="button"
                    className={`lib-chapter-card ${isRead ? 'is-read' : ''}`}
                    onClick={() => openChapter(ch.id)}
                  >
                    <span
                      className={`lib-card-stripe ${isQuant ? 'is-quant' : 'is-reas'}`}
                    />
                    <div className="lib-card-body">
                      <div className="lib-card-top">
                        <span className={`lib-card-eyebrow ${isQuant ? 'is-quant' : 'is-reas'}`}>
                          Ch. {String(ch.order).padStart(2, '0')} · {isQuant ? 'Quant' : 'Reasoning'} · {ch.unit}
                        </span>
                        {isRead ? (
                          <CheckCircle2 size={15} className="read-ok" />
                        ) : null}
                      </div>
                      <h3>{ch.title}</h3>
                      <p>{ch.tagline}</p>
                      <div className="lib-card-foot">
                        <span className="lib-card-meta tabular">
                          {ch.rules.length} concepts + examples
                        </span>
                        <span className="lib-card-tags">
                          {ch.examTags.slice(0, 2).map((tg) => (
                            <span key={tg} className="lib-mini-tag">
                              {tg}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="ga-box">
              <p style={{ margin: 0 }}>No chapters match that search or filter.</p>
            </div>
          )}
        </>
      ) : (
        <div className="surface-card lib-cheat-card">
          <div className="card-head">
            <div>
              <h1>Speed Maths Cheat Sheet</h1>
              <p className="card-sub">
                Essential shortcuts, splits, and verification rules at a glance.
              </p>
            </div>
            <BookOpen size={20} className="dim-ico" />
          </div>
          <div className="cheat-grid">
            {cheatTips.map(([chapterId, tip]) => {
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
  );
}
