import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Search, ArrowRight, Sparkles } from 'lucide-react';
import { ASHISH_ARORA_TIPS } from '../../../shared/ashishAroraTips';
import { QUANT_CONCEPTS } from '../../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../../shared/conceptsReasoning';
import { loadReaderTheme, ReaderTheme, saveReaderTheme } from '../api';
import { MathText } from '../components/MathText';

interface Props {
  initialChapterId?: string | null;
  readChapterIds: string[];
  onToggleRead: (id: string) => void;
  onPracticeTopic: (topicId: string) => void;
}

const ALL_CHAPTERS = [...QUANT_CONCEPTS, ...REASONING_CONCEPTS];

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

  useEffect(() => {
    if (initialChapterId && ALL_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setMode('chapters');
      setSelectedId(initialChapterId);
    }
  }, [initialChapterId]);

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

  const active = useMemo(
    () => ALL_CHAPTERS.find((c) => c.id === selectedId) ?? ALL_CHAPTERS[0],
    [selectedId]
  );

  const changeTheme = (next: ReaderTheme) => {
    setTheme(next);
    saveReaderTheme(next);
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

      <div className="stage-pane">
        {mode === 'chapters' ? (
          <article className={`reader-sheet theme-${theme}`}>
            <div className="reader-top">
              <div className="reader-tags">
                <span className="tag-pill tag-cobalt">
                  {active.subject === 'quant' ? 'Quant' : 'Reasoning'}
                </span>
                <span className="tag-pill tag-chalk">{active.unit}</span>
                {active.examTags.map((tg) => (
                  <span key={tg} className="exam-chip">
                    {tg}
                  </span>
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

            <h1>{active.title}</h1>
            <p className="reader-tagline">{active.tagline}</p>

            <section className="reader-callout">
              <h3>Simple Idea</h3>
              <p>
                <MathText text={active.simpleIdea} />
              </p>
            </section>

            <section className="reader-sec">
              <h2>Core Rules</h2>
              <div className="rules-grid">
                {active.rules.map((r, i) => (
                  <div key={i} className="rule-card">
                    <h4>{r.heading}</h4>
                    <p>
                      <MathText text={r.detail} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="reader-sec">
              <h2>Worked Example</h2>
              <div className="example-box">
                <div className="ex-prob">
                  <MathText text={active.workedExample.problem} />
                </div>
                <ol className="ex-steps">
                  {active.workedExample.steps.map((s, i) => (
                    <li key={i}>
                      <MathText text={s} />
                    </li>
                  ))}
                </ol>
                <div className="ex-ans">
                  Answer: <strong>{active.workedExample.answer}</strong>
                </div>
              </div>
            </section>

            {active.extraExamples && active.extraExamples.length > 0 ? (
              <section className="reader-sec">
                <h2>More Solved Patterns</h2>
                <div className="extra-ex-stack">
                  {active.extraExamples.map((ex, idx) => (
                    <div key={idx} className="example-box">
                      {ex.label ? <div className="ex-lbl">{ex.label}</div> : null}
                      <div className="ex-prob">
                        <MathText text={ex.problem} />
                      </div>
                      <ol className="ex-steps">
                        {ex.steps.map((s, i) => (
                          <li key={i}>
                            <MathText text={s} />
                          </li>
                        ))}
                      </ol>
                      <div className="ex-ans">
                        Answer: <strong>{ex.answer}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            <div className="reader-pair">
              <div className="reader-box box-shortcut">
                <h4>
                  <Sparkles size={15} /> Exam Shortcut
                </h4>
                <p>
                  <MathText text={active.shortcut} />
                </p>
              </div>
              <div className="reader-box box-trap">
                <h4>Common Trap</h4>
                <p>
                  <MathText text={active.commonTrap} />
                </p>
              </div>
            </div>

            <div className="reader-remember">
              <strong>Remember:</strong> <MathText text={active.remember} />
            </div>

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
          </article>
        ) : (
          <div className="surface-card">
            <div className="card-head">
              <div>
                <h1>Speed Maths Cheat Sheet</h1>
                <p className="card-sub">Essential shortcuts, splits, and verification rules at a glance.</p>
              </div>
            </div>
            <div className="cheat-grid">
              {Object.entries(ASHISH_ARORA_TIPS).map(([chapterId, tip]) => {
                const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
                return (
                  <div key={chapterId} className="cheat-card">
                    <span className="cheat-cat">{ch?.title ?? ch?.unit ?? 'Method'}</span>
                    <h3>{tip.methodName}</h3>
                    <p>{tip.coreTrick}</p>
                    <ul className="cheat-habits">
                      {tip.speedHabits.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                    <div className="cheat-ex">{tip.dailyDrill}</div>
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
