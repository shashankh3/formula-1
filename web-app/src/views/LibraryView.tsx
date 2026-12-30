import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  Lightbulb,
  MessageSquare,
  PenLine,
  Search,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import { ASHISH_ARORA_TIPS } from '../../../shared/ashishAroraTips';
import { CONCEPT_MASTERY_GUIDES } from '../../../shared/conceptMasteryGuide';
import { QUANT_CONCEPTS } from '../../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../../shared/conceptsReasoning';
import {
  DUAL_MASTER_TOOLKIT,
  TOOLKIT_CATEGORIES,
  type ToolkitCategory,
} from '../../../shared/dualMasterToolkit';
import { NAVNEET_TIWARI_TIPS } from '../../../shared/navneetTiwariTips';
import { QUANT_RULE_EXAMPLES } from '../../../shared/ruleExamplesQuant';
import { REASONING_RULE_EXAMPLES } from '../../../shared/ruleExamplesReasoning';
import type { RuleQuickExample } from '../../../shared/ruleExamplesTypes';
import type {
  AiQuestionContext,
  AnalyticsResponseDTO,
  ConceptSyncDTO,
} from '../../../shared/types';
import { loadReaderTheme, ReaderTheme, saveReaderTheme } from '../api';
import { ConceptChapterCheckWeb } from '../components/ConceptChapterCheckWeb';
import { ConceptDiagramWeb } from '../components/ConceptDiagramWeb';
import {
  ConceptInteractiveLab,
  WEB_LAB_CHAPTER_IDS,
} from '../components/ConceptInteractiveLab';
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
  conceptSync: ConceptSyncDTO;
  analytics?: AnalyticsResponseDTO | null;
  onToggleRead: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onToggleStarRule: (ruleKey: string) => void;
  onChangeNote: (id: string, text: string) => void;
  onScrollProgress: (id: string, pct: number) => void;
  onQuizMastered: (id: string) => void;
  onOpenChapterTrack: (id: string) => void;
  onPracticeTopic: (topicId: string) => void;
  onAskTutor: (ctx: AiQuestionContext) => void;
}

const ALL_CHAPTERS = [...QUANT_CONCEPTS, ...REASONING_CONCEPTS];
const ALL_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...QUANT_RULE_EXAMPLES,
  ...REASONING_RULE_EXAMPLES,
};

function makeRuleKey(chapterId: string, idx: number): string {
  return `${chapterId}:${idx}`;
}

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
  conceptSync,
  analytics,
  onToggleRead,
  onToggleBookmark,
  onToggleStarRule,
  onChangeNote,
  onScrollProgress,
  onQuizMastered,
  onOpenChapterTrack,
  onPracticeTopic,
  onAskTutor,
}: Props) {
  const [mode, setMode] = useState<'chapters' | 'toolkit' | 'cheatsheet'>('chapters');
  const [cheatTab, setCheatTab] = useState<'methods' | 'starred'>('methods');
  const [toolkitCat, setToolkitCat] = useState<'All' | ToolkitCategory>('All');
  const [toolkitMaster, setToolkitMaster] = useState<'all' | 'ashish' | 'kaushik' | 'navneet' | 'logic'>('all');
  const [subject, setSubject] = useState<'all' | 'quant' | 'reasoning'>('all');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'saved' | 'unread' | 'done' | 'lab' | 'weak'>('all');
  const [search, setSearch] = useState('');
  const [openChapterId, setOpenChapterId] = useState<string | null>(
    initialChapterId && ALL_CHAPTERS.some((c) => c.id === initialChapterId)
      ? initialChapterId
      : null
  );
  const [theme, setTheme] = useState<ReaderTheme>(() => loadReaderTheme());
  const [scale, setScale] = useReaderScale();
  const [recallMode, setRecallMode] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState<Record<number, number>>({});
  const [scrollPct, setScrollPct] = useState(0);
  const [draftNote, setDraftNote] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const maxPctRef = useRef(0);
  const lastSentPctRef = useRef(-1);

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
  const bookmarkSet = useMemo(
    () => new Set(conceptSync.bookmarkedIds),
    [conceptSync.bookmarkedIds]
  );
  const starredSet = useMemo(
    () => new Set(conceptSync.starredRuleKeys),
    [conceptSync.starredRuleKeys]
  );
  const masteredSet = useMemo(
    () => new Set(conceptSync.masteredQuizIds),
    [conceptSync.masteredQuizIds]
  );

  const topicStatsMap = useMemo(() => {
    const m = new Map<string, { accuracyPct: number; attempts: number; band: string }>();
    for (const t of analytics?.topics ?? []) {
      m.set(t.topicId, {
        accuracyPct: t.accuracyPct,
        attempts: t.attempts,
        band: t.band,
      });
    }
    return m;
  }, [analytics?.topics]);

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
      if (statusFilter === 'saved' && !bookmarkSet.has(c.id)) return false;
      if (statusFilter === 'unread' && readSet.has(c.id)) return false;
      if (statusFilter === 'done' && !readSet.has(c.id)) return false;
      if (statusFilter === 'lab' && !WEB_LAB_CHAPTER_IDS.has(c.id)) return false;
      if (statusFilter === 'weak') {
        const st = topicStatsMap.get(c.practiceTopicId);
        if (!st || (st.band !== 'critical' && st.band !== 'needs_drill')) return false;
      }
      if (!q) return true;
      const g = CONCEPT_MASTERY_GUIDES[c.id];
      const tip = ASHISH_ARORA_TIPS[c.id];
      const nvTip = NAVNEET_TIWARI_TIPS[c.id];
      const note = conceptSync.notes[c.id] ?? '';
      return (
        c.title.toLowerCase().includes(q) ||
        c.unit.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.simpleIdea.toLowerCase().includes(q) ||
        note.toLowerCase().includes(q) ||
        (g?.intuitiveHook.toLowerCase().includes(q) ?? false) ||
        (g?.companionMethod.methodName.toLowerCase().includes(q) ?? false) ||
        (tip?.methodName.toLowerCase().includes(q) ?? false) ||
        (nvTip?.methodName.toLowerCase().includes(q) ?? false) ||
        (nvTip?.coreTrick.toLowerCase().includes(q) ?? false) ||
        c.rules.some(
          (r) => r.heading.toLowerCase().includes(q) || r.detail.toLowerCase().includes(q)
        )
      );
    });
  }, [subject, effectiveUnit, statusFilter, search, readSet, bookmarkSet, topicStatsMap, conceptSync.notes]);

  const active = useMemo(
    () => (openChapterId ? ALL_CHAPTERS.find((c) => c.id === openChapterId) ?? null : null),
    [openChapterId]
  );

  const activeGuide = active ? CONCEPT_MASTERY_GUIDES[active.id] : undefined;
  const activeTip = active ? ASHISH_ARORA_TIPS[active.id] : undefined;
  const activeNavneetTip = active ? NAVNEET_TIWARI_TIPS[active.id] : undefined;

  useEffect(() => {
    if (!active) return;
    setRecallMode(false);
    setRevealedSteps({});
    setDraftNote(conceptSync.notes[active.id] ?? '');
    setNoteSaved(false);
    setScrollPct(0);
    maxPctRef.current = 0;
    lastSentPctRef.current = -1;
    onOpenChapterTrack(active.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.id]);

  // Track scroll progress inside the workspace scroll container
  useEffect(() => {
    if (!active || mode !== 'chapters') return;
    let scroller: HTMLElement | null = topRef.current?.parentElement ?? null;
    while (scroller && !/(auto|scroll)/.test(window.getComputedStyle(scroller).overflowY)) {
      scroller = scroller.parentElement;
    }
    const target: HTMLElement | Window = scroller ?? window;
    const onScroll = () => {
      let pct = 0;
      if (target instanceof Window) {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        pct = Math.round((window.scrollY / max) * 100);
      } else {
        const max = Math.max(1, target.scrollHeight - target.clientHeight);
        pct = Math.round((target.scrollTop / max) * 100);
      }
      const clamped = Math.max(0, Math.min(100, pct));
      setScrollPct(clamped);
      if (clamped > maxPctRef.current) {
        maxPctRef.current = clamped;
        if (clamped - lastSentPctRef.current >= 8 || clamped >= 95) {
          lastSentPctRef.current = clamped;
          onScrollProgress(active.id, clamped);
        }
      }
    };
    target.addEventListener('scroll', onScroll, { passive: true });
    return () => target.removeEventListener('scroll', onScroll);
  }, [active, mode, onScrollProgress]);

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
    setMode('chapters');
    setOpenChapterId(id);
    scrollToTop();
  };

  const closeChapter = () => {
    setOpenChapterId(null);
    scrollToTop();
  };

  const jumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const readDoneCount = useMemo(
    () => ALL_CHAPTERS.filter((c) => readSet.has(c.id)).length,
    [readSet]
  );
  const masteredCount = useMemo(
    () => ALL_CHAPTERS.filter((c) => masteredSet.has(c.id)).length,
    [masteredSet]
  );

  const lastLesson = useMemo(
    () =>
      conceptSync.lastLessonId
        ? ALL_CHAPTERS.find((c) => c.id === conceptSync.lastLessonId) ?? null
        : null,
    [conceptSync.lastLessonId]
  );

  const cheatTips = useMemo(() => {
    const q = search.trim().toLowerCase();
    return Object.entries(ASHISH_ARORA_TIPS).filter(([chapterId, tip]) => {
      const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
      if (subject !== 'all' && ch && ch.subject !== subject) return false;
      if (!q) return true;
      const g = CONCEPT_MASTERY_GUIDES[chapterId];
      const nv = NAVNEET_TIWARI_TIPS[chapterId];
      return (
        tip.methodName.toLowerCase().includes(q) ||
        tip.coreTrick.toLowerCase().includes(q) ||
        (g?.companionMethod.methodName.toLowerCase().includes(q) ?? false) ||
        (nv?.methodName.toLowerCase().includes(q) ?? false) ||
        (nv?.coreTrick.toLowerCase().includes(q) ?? false) ||
        (ch?.title.toLowerCase().includes(q) ?? false) ||
        (ch?.unit.toLowerCase().includes(q) ?? false)
      );
    });
  }, [search, subject]);

  const starredRules = useMemo(() => {
    const q = search.trim().toLowerCase();
    const out: {
      key: string;
      chapter: (typeof ALL_CHAPTERS)[number];
      ruleIdx: number;
      heading: string;
      detail: string;
      quickEx?: RuleQuickExample;
    }[] = [];
    for (const ch of ALL_CHAPTERS) {
      if (subject !== 'all' && ch.subject !== subject) continue;
      ch.rules.forEach((rule, idx) => {
        const key = makeRuleKey(ch.id, idx);
        if (!starredSet.has(key)) return;
        if (
          q &&
          !ch.title.toLowerCase().includes(q) &&
          !rule.heading.toLowerCase().includes(q) &&
          !rule.detail.toLowerCase().includes(q)
        ) {
          return;
        }
        out.push({
          key,
          chapter: ch,
          ruleIdx: idx,
          heading: rule.heading,
          detail: rule.detail,
          quickEx: ALL_RULE_EXAMPLES[key],
        });
      });
    }
    return out;
  }, [starredSet, subject, search]);

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DUAL_MASTER_TOOLKIT.filter((t) => {
      if (toolkitCat !== 'All' && t.category !== toolkitCat) return false;
      if (toolkitMaster === 'ashish' && t.master !== 'ashish' && t.master !== 'both') return false;
      if (toolkitMaster === 'kaushik' && t.master !== 'kaushik' && t.master !== 'both') return false;
      if (toolkitMaster === 'navneet' && t.master !== 'navneet') return false;
      if (toolkitMaster === 'logic' && t.master !== 'logic') return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.oneLineFormula.toLowerCase().includes(q) ||
        t.examplePrompt.toLowerCase().includes(q) ||
        t.masterLabel.toLowerCase().includes(q)
      );
    });
  }, [toolkitCat, toolkitMaster, search]);

  const scaleVars = {
    '--lib-zoom': READER_SCALE_META[scale].zoom,
  } as React.CSSProperties;

  // Focused Full-Width Chapter Reader
  if (mode === 'chapters' && active) {
    const isBookmarked = bookmarkSet.has(active.id);
    const isMastered = masteredSet.has(active.id);
    const allExamples = [active.workedExample, ...(active.extraExamples ?? [])];
    const hasLab = WEB_LAB_CHAPTER_IDS.has(active.id);

    const askChapterAi = () => {
      const topRules = active.rules
        .slice(0, 4)
        .map((r) => `${r.heading}: ${r.detail}`)
        .join(' | ')
        .slice(0, 560);
      onAskTutor({
        questionKey: `concept:${active.id}`,
        topicId: active.practiceTopicId,
        subtopic: active.unit,
        prompt: `Chapter: ${active.title}. ${active.tagline}. Explain this super simply and help solve exam doubts using Ashish Arora, Kaushik Mohanty & Speed Tricks shortcuts.`,
        options: [],
        correctOption: active.remember,
        baseExplanation: `${active.shortcut} | Common trap: ${active.commonTrap} | Key rules: ${topRules}`.slice(
          0,
          590
        ),
      });
    };

    const jumpItems: { id: string; label: string }[] = [
      { id: 'sec-idea', label: 'Simple Idea' },
      ...(activeGuide ? [{ id: 'sec-compare', label: 'Slow vs Fast' }] : []),
      ...(activeTip || activeGuide || activeNavneetTip ? [{ id: 'sec-methods', label: 'Topper Methods' }] : []),
      { id: 'sec-visual', label: 'Diagram' },
      ...(hasLab ? [{ id: 'sec-lab', label: 'Live Lab' }] : []),
      { id: 'sec-rules', label: 'Concepts' },
      { id: 'sec-examples', label: 'Walkthroughs' },
      { id: 'sec-traps', label: 'Traps' },
      { id: 'sec-quiz', label: '3-Q Check' },
      { id: 'sec-notes', label: 'Notes' },
    ];

    return (
      <div className="lib-wrap" ref={topRef} style={scaleVars}>
        <div className={`lib-reader-dock theme-${theme}`}>
          <div className="lib-dock-left">
            <button type="button" className="btn btn-ghost btn-sm" onClick={closeChapter}>
              <ArrowLeft size={15} /> Chapters
            </button>
            <span className="lib-dock-meta tabular">
              Ch. {String(active.order).padStart(2, '0')} · {active.subject === 'quant' ? 'Quant' : 'Reasoning'} · {scrollPct}%
            </span>
          </div>

          <div className="reader-controls">
            <button
              type="button"
              className={`lib-icon-pill ${isBookmarked ? 'is-saved' : ''}`}
              onClick={() => onToggleBookmark(active.id)}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
            >
              <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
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

          <div className="lib-progress-line" aria-hidden="true">
            <span style={{ width: `${scrollPct}%` }} />
          </div>

          <nav className="lib-jump-strip" aria-label="Jump to section">
            {jumpItems.map((j) => (
              <button key={j.id} type="button" onClick={() => jumpToSection(j.id)}>
                {j.label}
              </button>
            ))}
          </nav>
        </div>

        <article className={`reader-sheet theme-${theme} scale-${scale}`}>
          <div className="reader-top">
            <div className="reader-tags">
              <span className="tag-pill tag-cobalt">
                Ch. {String(active.order).padStart(2, '0')} · {active.subject === 'quant' ? 'Quant' : 'Reasoning'}
              </span>
              <span className="tag-pill tag-chalk">{active.unit}</span>
              <span className="reader-meta-time tabular">
                <Clock size={13} /> {estReadMin} min read
              </span>
              {isMastered ? (
                <span className="lib-master-chip">
                  <Award size={13} /> 3/3 Mastered
                </span>
              ) : null}
            </div>
            <div className="reader-exam-row">
              {active.examTags.map((tg) => (
                <span key={tg} className="exam-chip">
                  {tg}
                </span>
              ))}
            </div>
          </div>

          <header className="reader-header">
            <h1>{active.title}</h1>
            <p className="reader-tagline">{active.tagline}</p>
          </header>

          {/* 1. Zero-Jargon Hook + Simple Idea */}
          <section id="sec-idea" className="reader-sec">
            {activeGuide ? (
              <div className="lib-hook-card">
                <div className="lib-hook-title">
                  <Lightbulb size={16} />
                  <h3>Think Like This (10-Second Picture)</h3>
                </div>
                <p>
                  <MathText text={normalizeReadableText(activeGuide.intuitiveHook)} />
                </p>
              </div>
            ) : null}

            <div className="reader-callout">
              <h3>
                <BookOpen size={14} /> The Simple Idea
              </h3>
              <div className="callout-paras">
                {simpleParagraphs.map((para, idx) => (
                  <p key={idx}>
                    <MathText text={para} />
                  </p>
                ))}
              </div>
            </div>

            {active.whyItMatters ? (
              <div className="reader-why">
                <strong>Why it matters in the exam:</strong>{' '}
                <span>
                  <MathText text={normalizeReadableText(active.whyItMatters)} />
                </span>
              </div>
            ) : null}
          </section>

          {/* 2. Slow Textbook Way vs Topper Shortcut Way */}
          {activeGuide ? (
            <section id="sec-compare" className="reader-sec">
              <div className="reader-sec-head">
                <h2>Textbook Way vs Topper Way</h2>
                <span className="tabular">
                  {activeGuide.comparison.normalSec} → {activeGuide.comparison.smartSec}
                </span>
              </div>

              <div className="cmp-problem">
                <MathText text={normalizeReadableText(activeGuide.comparison.samplePrompt)} />
              </div>

              <div className="cmp-grid">
                <div className="cmp-panel is-slow">
                  <div className="cmp-panel-head">
                    <strong>{activeGuide.comparison.normalLabel ?? 'Usual Textbook Way'}</strong>
                    <span className="cmp-time tabular">{activeGuide.comparison.normalSec}</span>
                  </div>
                  <ol>
                    {activeGuide.comparison.normalWay.map((step, i) => (
                      <li key={i}>
                        <MathText text={normalizeReadableText(step)} highlightLead />
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="cmp-panel is-fast">
                  <div className="cmp-panel-head">
                    <strong>{activeGuide.comparison.smartLabel ?? 'Smart Way (Step-by-Step)'}</strong>
                    <span className="cmp-time is-fast tabular">{activeGuide.comparison.smartSec}</span>
                  </div>
                  <ol>
                    {activeGuide.comparison.smartWay.map((step, i) => (
                      <li key={i}>
                        <MathText text={normalizeReadableText(step)} highlightLead />
                      </li>
                    ))}
                  </ol>
                  <div className="cmp-ans">
                    Answer: <strong><MathText text={normalizeReadableText(activeGuide.comparison.answer)} /></strong>
                  </div>
                </div>
              </div>

              <p className="cmp-why">
                <strong>Why this works:</strong>{' '}
                <MathText text={normalizeReadableText(activeGuide.comparison.whyFaster)} />
              </p>
            </section>
          ) : null}

          {/* 3. Topper Spotlight: Ashish Arora + Kaushik Mohanty + Speed Tricks (or Reasoning Zero-Error Logic) */}
          {activeTip || activeGuide || activeNavneetTip ? (
            <section id="sec-methods" className="reader-sec">
              <div className="reader-sec-head">
                <h2>
                  {active.subject === 'quant'
                    ? 'Ashish Arora, Kaushik Mohanty & Speed Tricks'
                    : 'Speed Trick & Zero-Error Logic'}
                </h2>
                <span>Exam-tested habits</span>
              </div>

              <div className="dual-grid">
                {activeTip ? (
                  <div className="dual-card is-ashish">
                    <div className="dual-head">
                      <Zap size={15} />
                      <span>Ashish Arora Style</span>
                    </div>
                    <h3>{activeTip.methodName}</h3>
                    <p>
                      <MathText text={normalizeReadableText(activeTip.coreTrick)} />
                    </p>
                    <ul>
                      {activeTip.speedHabits.map((h, i) => (
                        <li key={i}>
                          <MathText text={normalizeReadableText(h)} />
                        </li>
                      ))}
                    </ul>
                    <div className="dual-foot">
                      <strong>Daily habit:</strong> {normalizeReadableText(activeTip.dailyDrill)}
                    </div>
                  </div>
                ) : null}

                {activeGuide ? (
                  <div className={`dual-card ${active.subject === 'quant' ? 'is-kaushik' : 'is-logic'}`}>
                    <div className="dual-head">
                      <Compass size={15} />
                      <span>{activeGuide.companionMethod.badge}</span>
                    </div>
                    <h3>{activeGuide.companionMethod.methodName}</h3>
                    <p>
                      <MathText text={normalizeReadableText(activeGuide.companionMethod.coreTrick)} />
                    </p>
                    <ul>
                      {activeGuide.companionMethod.quickSteps.map((s, i) => (
                        <li key={i}>
                          <MathText text={normalizeReadableText(s)} />
                        </li>
                      ))}
                    </ul>
                    <div className="dual-foot">
                      <strong>Best when:</strong>{' '}
                      <MathText text={normalizeReadableText(activeGuide.companionMethod.whenToUse)} />
                    </div>
                  </div>
                ) : null}

                {activeNavneetTip ? (
                  <div className="dual-card is-navneet">
                    <div className="dual-head">
                      <Sparkles size={15} />
                      <span>Speed Tricks</span>
                    </div>
                    <h3>{activeNavneetTip.methodName}</h3>
                    <p>
                      <MathText text={normalizeReadableText(activeNavneetTip.coreTrick)} />
                    </p>
                    <ul>
                      {activeNavneetTip.speedHabits.map((h, i) => (
                        <li key={i}>
                          <MathText text={normalizeReadableText(h)} />
                        </li>
                      ))}
                    </ul>
                    {activeNavneetTip.breakdowns?.length ? (
                      <div className="nv-bd-section">
                        <div className="nv-bd-kicker">Why it works · Step-by-step</div>
                        <div className="nv-bd-list">
                          {activeNavneetTip.breakdowns.map((bd, i) => (
                            <div key={i} className="nv-bd-card">
                              <div className="nv-bd-head">
                                <strong>
                                  <MathText text={normalizeReadableText(bd.title)} />
                                </strong>
                                <span className="nv-bd-result">
                                  <MathText text={normalizeReadableText(bd.result)} />
                                </span>
                              </div>
                              <div className="nv-bd-ex">
                                <span className="nv-bd-ex-lbl">Example:</span>{' '}
                                <MathText text={normalizeReadableText(bd.example)} />
                              </div>
                              <ol className="nv-bd-steps">
                                {bd.steps.map((st, sIdx) => (
                                  <li key={sIdx}>
                                    <MathText text={normalizeReadableText(st)} highlightLead />
                                  </li>
                                ))}
                              </ol>
                              <div className="nv-bd-why">
                                <strong>Why:</strong>{' '}
                                <MathText text={normalizeReadableText(bd.why)} />
                              </div>
                              {bd.watchOut ? (
                                <div className="nv-bd-watch">
                                  <strong>Watch out:</strong>{' '}
                                  <MathText text={normalizeReadableText(bd.watchOut)} />
                                </div>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    <div className="dual-foot">
                      <strong>Speed drill:</strong>{' '}
                      {normalizeReadableText(activeNavneetTip.dailyDrill)}
                    </div>
                  </div>
                ) : null}
              </div>

              {activeGuide ? (
                <div className="bp-strip" aria-label="4-step solving blueprint">
                  {activeGuide.mentalBlueprint.map((st, idx) => (
                    <div key={idx} className="bp-step">
                      <span className="bp-num tabular">{idx + 1}</span>
                      <div>
                        <strong>{st.label}</strong>
                        <span>{st.hint}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}

          {/* 3B. Bespoke Visual Memory Diagram */}
          <div id="sec-visual">
            <ConceptDiagramWeb chapterId={active.id} title={active.title} />
          </div>

          {/* 4. Interactive Formula Lab */}
          {hasLab ? (
            <div id="sec-lab">
              <ConceptInteractiveLab chapterId={active.id} />
            </div>
          ) : null}

          {/* 5. Core Concepts + Starrable + Immediate Worked Example */}
          <section id="sec-rules" className="reader-sec">
            <div className="reader-sec-head">
              <h2>Core Concepts &amp; Worked Examples</h2>
              <span>{active.rules.length} concepts · tap ☆ to save</span>
            </div>

            <div className="rules-stack">
              {active.rules.map((r, i) => {
                const ruleKey = makeRuleKey(active.id, i);
                const isStarred = starredSet.has(ruleKey);
                const quickEx = ALL_RULE_EXAMPLES[ruleKey];
                return (
                  <div key={i} className="concept-block">
                    <div className="concept-main">
                      <div className="concept-title-row">
                        <span className="concept-num tabular">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h4 style={{ flex: 1 }}>{cleanRuleHeading(r.heading)}</h4>
                        <button
                          type="button"
                          className={`rule-star-btn ${isStarred ? 'is-on' : ''}`}
                          onClick={() => onToggleStarRule(ruleKey)}
                          aria-label={isStarred ? 'Remove from starred formulas' : 'Star formula to cheat sheet'}
                          title={isStarred ? 'Saved in Starred' : 'Save to Starred Formulas'}
                        >
                          <Star size={16} fill={isStarred ? 'currentColor' : 'none'} />
                        </button>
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
                                  <MathText text={normalizeReadableText(step)} highlightLead />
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

          {/* 6. Full Worked Walkthroughs + Recall Mode */}
          <section id="sec-examples" className="reader-sec">
            <div className="reader-sec-head">
              <h2>Full Worked Walkthroughs</h2>
              <button
                type="button"
                className={`recall-btn ${recallMode ? 'is-on' : ''}`}
                onClick={() => {
                  setRevealedSteps({});
                  setRecallMode((v) => !v);
                }}
              >
                {recallMode ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{recallMode ? 'Recall Mode ON' : 'Hide Steps'}</span>
              </button>
            </div>

            <div className="extra-ex-stack">
              {allExamples.map((ex, idx) => {
                const shown = recallMode ? revealedSteps[idx] ?? 0 : ex.steps.length + 1;
                const stepsVisible = Math.min(shown, ex.steps.length);
                const ansVisible = !recallMode || shown > ex.steps.length;
                return (
                  <div key={idx} className="example-box">
                    <div className="ex-lbl">{ex.label ?? `Solved Pattern ${idx + 1}`}</div>
                    <div className="ex-prob">
                      <MathText text={normalizeReadableText(ex.problem)} />
                    </div>
                    {stepsVisible > 0 ? (
                      <ol className="ex-steps">
                        {ex.steps.slice(0, stepsVisible).map((s, i) => (
                          <li key={i}>
                            <MathText text={normalizeReadableText(s)} highlightLead />
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {ansVisible ? (
                      <div className="ex-ans">
                        <span>Final Answer</span>
                        <strong>{normalizeReadableText(ex.answer)}</strong>
                      </div>
                    ) : null}
                    {recallMode ? (
                      <div className="recall-actions">
                        {!ansVisible ? (
                          <>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() =>
                                setRevealedSteps((prev) => ({
                                  ...prev,
                                  [idx]: Math.min(ex.steps.length + 1, (prev[idx] ?? 0) + 1),
                                }))
                              }
                            >
                              {stepsVisible < ex.steps.length
                                ? `Reveal Step ${stepsVisible + 1}`
                                : 'Reveal Answer'}
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() =>
                                setRevealedSteps((prev) => ({
                                  ...prev,
                                  [idx]: ex.steps.length + 1,
                                }))
                              }
                            >
                              Show All
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => setRevealedSteps((prev) => ({ ...prev, [idx]: 0 }))}
                          >
                            Hide Again
                          </button>
                        )}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 7. Exam Shortcut + Common Trap + When to Skip */}
          <section id="sec-traps" className="reader-sec">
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
          </section>

          {/* 8. Inline 3-Q Quick Chapter Check */}
          <div id="sec-quiz">
            <ConceptChapterCheckWeb
              lesson={active}
              alreadyMastered={isMastered}
              onMastered={onQuizMastered}
            />
          </div>

          {/* 9. Personal Notes (Synced Across Devices!) */}
          <section id="sec-notes" className="lib-note-card">
            <div className="lib-note-head">
              <h3>
                <PenLine size={15} /> My Chapter Notes
              </h3>
              {noteSaved ? <span className="lib-note-saved">Synced automatically</span> : null}
            </div>
            <textarea
              className="lib-note-input"
              rows={3}
              value={draftNote}
              placeholder="Write your own mnemonic, trap reminder, or quick trick for this chapter…"
              onChange={(e) => {
                const val = e.target.value;
                setDraftNote(val);
                onChangeNote(active.id, val);
                setNoteSaved(true);
              }}
            />
          </section>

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
            <button type="button" className="btn-ghost" onClick={askChapterAi}>
              <MessageSquare size={15} /> Ask AI Tutor
            </button>
            <button
              type="button"
              className="btn-primary-dark"
              onClick={() => onPracticeTopic(active.practiceTopicId)}
            >
              Drill 5 Questions <ArrowRight size={15} />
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

  // Browse Hub: 36 Chapters · Topper Methods Toolkit · Cheat Sheet & Starred
  return (
    <div className="lib-wrap" ref={topRef} style={scaleVars}>
      {/* Compact Header & Controls */}
      <div className="lib-top-bar">
        <div className="lib-top-left">
          <div className="lib-mode-row lib-mode-inline lib-mode-3">
            <button
              type="button"
              className={mode === 'chapters' ? 'is-active' : ''}
              onClick={() => setMode('chapters')}
            >
              36 Chapters
            </button>
            <button
              type="button"
              className={mode === 'toolkit' ? 'is-active' : ''}
              onClick={() => {
                setOpenChapterId(null);
                setMode('toolkit');
              }}
            >
              Topper Methods
            </button>
            <button
              type="button"
              className={mode === 'cheatsheet' ? 'is-active' : ''}
              onClick={() => {
                setOpenChapterId(null);
                setMode('cheatsheet');
              }}
            >
              Cheat Sheet ({conceptSync.starredRuleKeys.length}★)
            </button>
          </div>
          <span className="lib-progress-pill tabular">
            <CheckCircle2 size={13} /> {readDoneCount}/{ALL_CHAPTERS.length} read · {masteredCount} aced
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

      {/* Continue Reading Banner */}
      {mode === 'chapters' && lastLesson && !search.trim() && statusFilter === 'all' && effectiveUnit === 'all' ? (
        <button
          type="button"
          className="lib-continue-card"
          onClick={() => openChapter(lastLesson.id)}
        >
          <div className="lib-continue-info">
            <span className="lib-continue-label">
              Continue Ch. {String(lastLesson.order).padStart(2, '0')} ·{' '}
              {lastLesson.subject === 'quant' ? 'Quant' : 'Reasoning'}
            </span>
            <strong>{lastLesson.title}</strong>
            <div className="lib-continue-track">
              <span
                style={{
                  width: `${Math.max(
                    6,
                    readSet.has(lastLesson.id)
                      ? 100
                      : conceptSync.scrollPctByLesson[lastLesson.id] ?? 0
                  )}%`,
                }}
              />
            </div>
          </div>
          <span className="lib-continue-go">
            {readSet.has(lastLesson.id)
              ? 'Review'
              : `${conceptSync.scrollPctByLesson[lastLesson.id] ?? 0}%`}{' '}
            <ArrowRight size={15} />
          </span>
        </button>
      ) : null}

      {/* Compact Filter Toolbar */}
      <div className="lib-filter-bar">
        <div className="lib-search lib-search-flex">
          <Search size={15} />
          <input
            type="search"
            placeholder={
              mode === 'chapters'
                ? 'Search chapters, analogies, shortcuts, formulas, or your notes…'
                : mode === 'toolkit'
                ? 'Search JSM, Behrupiya, 37, Dal Badlu, Highway, Zoom, AB Rule…'
                : 'Search speed shortcuts or starred rules…'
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

        {mode !== 'toolkit' ? (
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
        ) : (
          <div className="lib-subj-row lib-subj-inline lib-master-switch">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'ashish', label: 'Ashish' },
                { id: 'kaushik', label: 'Kaushik' },
                { id: 'navneet', label: 'Tricks' },
                { id: 'logic', label: 'Logic' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                className={toolkitMaster === m.id ? 'is-active' : ''}
                onClick={() => setToolkitMaster(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === 'chapters' ? (
        <>
          <div className="ga-chip-strip">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'saved', label: `Saved (${conceptSync.bookmarkedIds.length})` },
                { id: 'lab', label: 'Live Labs' },
                { id: 'weak', label: 'Weak Areas' },
                { id: 'unread', label: 'Unread' },
                { id: 'done', label: 'Done' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                className={`ga-filter-chip ${statusFilter === st.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(st.id)}
              >
                {st.label}
              </button>
            ))}
            <span className="ga-count-hint tabular">{filtered.length} shown</span>
          </div>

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
          </div>

          {filtered.length > 0 ? (
            <div className="lib-card-grid">
              {filtered.map((ch) => {
                const isRead = readSet.has(ch.id);
                const isSaved = bookmarkSet.has(ch.id);
                const isMastered = masteredSet.has(ch.id);
                const hasLab = WEB_LAB_CHAPTER_IDS.has(ch.id);
                const hasNote = Boolean(conceptSync.notes[ch.id]);
                const pct = conceptSync.scrollPctByLesson[ch.id] ?? 0;
                const isQuant = ch.subject === 'quant';
                const stats = topicStatsMap.get(ch.practiceTopicId);
                return (
                  <div
                    key={ch.id}
                    className={`lib-chapter-card ${isRead ? 'is-read' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => openChapter(ch.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openChapter(ch.id);
                      }
                    }}
                  >
                    <span
                      className={`lib-card-stripe ${isQuant ? 'is-quant' : 'is-reas'}`}
                    />
                    <div className="lib-card-body">
                      <div className="lib-card-top">
                        <span className={`lib-card-eyebrow ${isQuant ? 'is-quant' : 'is-reas'}`}>
                          Ch. {String(ch.order).padStart(2, '0')} · {isQuant ? 'Quant' : 'Reasoning'} · {ch.unit}
                        </span>
                        <div className="lib-card-icons">
                          <button
                            type="button"
                            className={`lib-card-bm ${isSaved ? 'is-on' : ''}`}
                            aria-label={isSaved ? 'Remove bookmark' : 'Bookmark chapter'}
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleBookmark(ch.id);
                            }}
                          >
                            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                          {isRead ? <CheckCircle2 size={15} className="read-ok" /> : null}
                        </div>
                      </div>
                      <h3>{ch.title}</h3>
                      <p>{ch.tagline}</p>
                      <div className="lib-card-foot">
                        <span className="lib-card-meta tabular">
                          {ch.rules.length} rules{hasLab ? ' · Lab' : ''}
                          {hasNote ? ' · Note' : ''}
                          {!isRead && pct > 0 ? ` · ${pct}%` : ''}
                        </span>
                        <span className="lib-card-tags">
                          {isMastered ? (
                            <span className="lib-mini-tag is-ok">3/3</span>
                          ) : stats && stats.attempts > 0 && (stats.band === 'critical' || stats.band === 'needs_drill') ? (
                            <span className="lib-mini-tag is-warn">{stats.accuracyPct}%</span>
                          ) : null}
                          {ch.examTags.slice(0, 2).map((tg) => (
                            <span key={tg} className="lib-mini-tag">
                              {tg}
                            </span>
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="ga-box">
              <p style={{ margin: 0 }}>No chapters match that search or filter.</p>
            </div>
          )}
        </>
      ) : mode === 'toolkit' ? (
        <div className="surface-card lib-toolkit-wrap">
          <div className="card-head">
            <div>
              <h1>Topper Shortcut Toolkit</h1>
              <p className="card-sub">
                {DUAL_MASTER_TOOLKIT.length} high-ROI speed weapons inspired by Ashish Arora (Studified), Kaushik Mohanty (Career Definer), Speed Tricks, and zero-error Reasoning logic.
              </p>
            </div>
            <Zap size={20} className="dim-ico" />
          </div>

          <div className="ga-chip-strip">
            {TOOLKIT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ga-filter-chip ${toolkitCat === cat ? 'active' : ''}`}
                onClick={() => setToolkitCat(cat)}
              >
                {cat}
              </button>
            ))}
            <span className="ga-count-hint tabular">{filteredTools.length} methods</span>
          </div>

          <div className="tk-grid">
            {filteredTools.map((tool) => (
              <article key={tool.id} className={`tk-card is-${tool.master}`}>
                <div className="tk-top">
                  <span className={`tk-badge is-${tool.master}`}>{tool.masterLabel}</span>
                  <span className="tk-saved tabular">{tool.timeSaved}</span>
                </div>
                <h3>{tool.title}</h3>
                <div className="tk-formula tabular">
                  <MathText text={normalizeReadableText(tool.oneLineFormula)} />
                </div>
                <p className="tk-when">
                  <strong>Use when:</strong> {tool.useWhen}
                </p>
                <div className="tk-ex">
                  <div className="tk-ex-q">
                    <MathText text={normalizeReadableText(tool.examplePrompt)} />
                  </div>
                  <ol>
                    {tool.steps.map((s, idx) => (
                      <li key={idx}>
                        <MathText text={normalizeReadableText(s)} />
                      </li>
                    ))}
                  </ol>
                  <div className="tk-ex-ans">
                    Answer: <strong>{tool.answer}</strong>
                  </div>
                </div>
                <p className="tk-trap">
                  <AlertTriangle size={13} /> <span>{tool.avoidTrap}</span>
                </p>
                <button
                  type="button"
                  className="tk-link"
                  onClick={() => openChapter(tool.chapterId)}
                >
                  Open full chapter <ArrowRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="surface-card lib-cheat-card">
          <div className="card-head">
            <div>
              <h1>Speed Maths Cheat Sheet &amp; Starred Rules</h1>
              <p className="card-sub">
                Switch between all 36 chapter summaries (Ashish Arora, Kaushik Mohanty &amp; Speed Tricks) and the rules you starred across web &amp; mobile.
              </p>
            </div>
            <div className="ga-status-switch" role="group" aria-label="Cheat sheet view">
              <button
                type="button"
                className={cheatTab === 'methods' ? 'active' : ''}
                onClick={() => setCheatTab('methods')}
              >
                All 36 Methods
              </button>
              <button
                type="button"
                className={cheatTab === 'starred' ? 'active' : ''}
                onClick={() => setCheatTab('starred')}
              >
                Starred ({conceptSync.starredRuleKeys.length})
              </button>
            </div>
          </div>

          {cheatTab === 'methods' ? (
            <div className="cheat-grid">
              {cheatTips.map(([chapterId, tip]) => {
                const ch = ALL_CHAPTERS.find((c) => c.id === chapterId);
                const g = CONCEPT_MASTERY_GUIDES[chapterId];
                const nv = NAVNEET_TIWARI_TIPS[chapterId];
                return (
                  <div key={chapterId} className="cheat-card">
                    <span className="cheat-cat">{ch?.title ?? ch?.unit ?? 'Method'}</span>
                    <h3>{tip.methodName}</h3>
                    <p>{normalizeReadableText(tip.coreTrick)}</p>
                    {g ? (
                      <div className="cheat-companion">
                        <strong>{g.companionMethod.badge}:</strong> {g.companionMethod.methodName}
                      </div>
                    ) : null}
                    {nv ? (
                      <div className="cheat-navneet">
                        <strong>Speed Tricks:</strong> {nv.methodName}
                      </div>
                    ) : null}
                    <ul className="cheat-habits">
                      {tip.speedHabits.map((h, i) => (
                        <li key={i}>{normalizeReadableText(h)}</li>
                      ))}
                    </ul>
                    <div className="cheat-ex">{normalizeReadableText(tip.dailyDrill)}</div>
                    {ch ? (
                      <button
                        type="button"
                        className="tk-link"
                        style={{ marginTop: 6 }}
                        onClick={() => openChapter(ch.id)}
                      >
                        Read chapter <ArrowRight size={13} />
                      </button>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : starredRules.length > 0 ? (
            <div className="cheat-grid">
              {starredRules.map((item) => (
                <div key={item.key} className="cheat-card">
                  <div className="tk-top">
                    <span className="cheat-cat">
                      Ch. {item.chapter.order} · {item.chapter.title}
                    </span>
                    <button
                      type="button"
                      className="rule-star-btn is-on"
                      onClick={() => onToggleStarRule(item.key)}
                      title="Remove star"
                    >
                      <Star size={15} fill="currentColor" />
                    </button>
                  </div>
                  <h3>{cleanRuleHeading(item.heading)}</h3>
                  <RuleDetailBody detail={item.detail} />
                  {item.quickEx ? (
                    <div className="cheat-ex">
                      <strong>Ex:</strong> {normalizeReadableText(item.quickEx.prompt)} →{' '}
                      <strong>{normalizeReadableText(item.quickEx.answer)}</strong>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    className="tk-link"
                    style={{ marginTop: 6 }}
                    onClick={() => openChapter(item.chapter.id)}
                  >
                    Open chapter <ArrowRight size={13} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="ga-box">
              <p style={{ margin: 0 }}>
                No starred rules yet. Open any chapter and tap the star icon next to a formula to build your exam-eve revision deck (synced with mobile!).
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
