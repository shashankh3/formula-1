import React, { useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  FileText,
  Flame,
  Newspaper,
  PenLine,
  Play,
  Rows3,
  ShieldAlert,
  Sparkles,
  Terminal,
  Zap,
  PieChart,
  Table2,
  Users,
} from 'lucide-react';
import { BANK_RBI_LEVELS, EXAM_TRACK_MAP, EXAM_TRACKS } from '../../../shared/examCatalog';
import { MULTI_Q_DI_SETS, MultiQuestionDISet } from '../../../shared/diSetsData';
import { buildRuthlessMentorReport } from '../../../shared/ruthlessMentor';
import type { AnalyticsResponseDTO, ExamFocus, PlayerProfileDTO, QuestSessionDTO } from '../../../shared/types';

interface Props {
  examFocus: ExamFocus;
  player: PlayerProfileDTO | null;
  dailySession: QuestSessionDTO | null;
  analytics: AnalyticsResponseDTO | null;
  readChaptersCount: number;
  pinnedCount: number;
  onSelectExam: (focus: ExamFocus) => void;
  onOpenDaily: () => void;
  onOpenGa: () => void;
  onOpenEnglish: () => void;
  onStartDrill: (
    mode: 'weakness_drill' | 'topic_drill',
    topicId: string | null,
    count: number,
    excludeSubtopics?: string[]
  ) => void;
  onOpenDeck: (deckId: string) => void;
  onOpenLibrary: () => void;
  onOpenAnalytics: () => void;
  onOpenDISet: (diSet: MultiQuestionDISet) => void;
  onOpenTutor: () => void;
}

export function OverviewView({
  examFocus,
  player,
  dailySession,
  analytics,
  readChaptersCount,
  pinnedCount,
  onSelectExam,
  onOpenDaily,
  onOpenGa,
  onOpenEnglish,
  onStartDrill,
  onOpenDeck,
  onOpenLibrary,
  onOpenAnalytics,
  onOpenDISet,
  onOpenTutor,
}: Props) {
  const track = EXAM_TRACK_MAP[examFocus];
  const mentor = useMemo(
    () => buildRuthlessMentorReport(analytics, examFocus),
    [analytics, examFocus]
  );

  const readiness = analytics?.overview.readinessScore ?? 0;
  const dailyDone = dailySession?.status === 'completed';
  const dailyAnswered = dailySession?.answeredCount ?? 0;
  const dailyTotal = dailySession?.totalQuestions ?? player?.dailyGoal ?? 10;
  const pctDone = dailyTotal > 0 ? Math.round((dailyAnswered / dailyTotal) * 100) : 0;

  return (
    <div className="page-stack">
      {/* Row 1: Monumental Obsidian Focus Tile + Electric Cobalt Rank & Streak Tile */}
      <div className="ov-bento">
        <section className="ov-hero-tile">
          <div className="ov-hero-top">
            <div className="exam-seg" role="tablist" aria-label="Target exam track">
              {EXAM_TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={examFocus === t.id}
                  className={`exam-seg-btn ${examFocus === t.id ? 'is-active' : ''}`}
                  onClick={() => onSelectExam(t.id)}
                >
                  {t.shortLabel}
                </button>
              ))}
            </div>
            <span className="mono-pill-dark tabular">{track.penaltyLabel} negative</span>
          </div>

          <div className="ov-hero-mid">
            <div className="ov-hero-copy">
              <h1>{track.label} Studio</h1>
              <p>{track.gamePlanNote}</p>
            </div>
            <div className="ov-readiness-box">
              <div className="ov-big-num tabular">{readiness}</div>
              <div className="ov-big-meta">
                <span>Readiness</span>
                <strong className="tabular">Target {track.cutoffPct}%</strong>
              </div>
            </div>
          </div>

          <div className="ov-progress-row">
            <div className="ov-progress-labels tabular">
              <span>Today’s adaptive test</span>
              <span>
                {dailyAnswered} / {dailyTotal} answered ({pctDone}%)
              </span>
            </div>
            <div className="dark-meter">
              <div className="dark-meter-fill" style={{ width: `${Math.max(dailyDone ? 100 : 2, pctDone)}%` }} />
            </div>
          </div>

          <div className="ov-cta-row">
            <button type="button" className="btn-accent" onClick={onOpenDaily}>
              <Play size={16} fill="currentColor" />
              {dailyDone
                ? 'Review Today’s Test'
                : dailyAnswered > 0
                ? `Resume Test (${dailyAnswered}/${dailyTotal})`
                : `Start Daily ${dailyTotal}-Q Test`}
            </button>
            <button type="button" className="btn-dark-outline" onClick={onOpenGa}>
              <Newspaper size={16} /> RBI GA Desk (50Q)
            </button>
            <button type="button" className="btn-dark-outline" onClick={onOpenEnglish}>
              <PenLine size={16} /> English &amp; Paper II
            </button>
            <button
              type="button"
              className="btn-dark-outline"
              onClick={() => onStartDrill('weakness_drill', null, 5)}
            >
              <Zap size={16} /> 5-Q Weakness Drill
            </button>
            <button type="button" className="btn-dark-outline" onClick={onOpenTutor}>
              <Sparkles size={16} /> Ask AI Tutor
            </button>
          </div>
        </section>

        <section className="ov-cobalt-tile">
          <div className="ov-cobalt-top">
            <span className="ov-rank-pill">{analytics?.cadre.title ?? 'Trainee Clerk'}</span>
            <span className="ov-streak-chip tabular">
              <Flame size={15} fill="currentColor" /> {player?.currentStreak ?? 0}d
            </span>
          </div>

          <div className="ov-xp-big">
            <div className="tabular">{player?.totalXp ?? 0}</div>
            <span>Total XP · ELO {analytics?.overview.eloRating ?? player?.eloRating ?? 1200}</span>
          </div>

          <div className="ov-mini-stats">
            <div>
              <strong className="tabular">{readChaptersCount}/36</strong>
              <span>Chapters read</span>
            </div>
            <div>
              <strong className="tabular">{pinnedCount}</strong>
              <span>Starred cards</span>
            </div>
            <div>
              <strong className="tabular">{analytics?.overview.overallAccuracyPct ?? 0}%</strong>
              <span>Accuracy</span>
            </div>
            <div>
              <strong className="tabular">{player?.bestStreak ?? 0}d</strong>
              <span>Best streak</span>
            </div>
          </div>

          <button type="button" className="ov-cobalt-link" onClick={onOpenAnalytics}>
            Full diagnostics &amp; Sync Code <ArrowUpRight size={16} />
          </button>
        </section>
      </div>

      {/* Row 2: Mentor Orders + Interactive Multi-Question DI Sets */}
      <div className="ov-split-row">
        <section className="surface-card mentor-card">
          <div className="card-head">
            <div>
              <span className={`severity-tag sev-${mentor.severity}`}>{mentor.badge}</span>
              <h2>{mentor.headline}</h2>
            </div>
            <ShieldAlert size={20} className="muted-icon" />
          </div>
          <p className="mentor-truth">{mentor.brutalTruth}</p>
          <ul className="mentor-orders">
            {mentor.dailyOrders.map((ord, i) => (
              <li key={i}>
                <span className="ord-idx tabular">0{i + 1}</span>
                <span>{ord}</span>
              </li>
            ))}
          </ul>
          <div className="card-foot-actions">
            <button
              type="button"
              className="btn-primary-dark"
              onClick={() =>
                onStartDrill(
                  mentor.primaryAction.topicId ? 'topic_drill' : 'weakness_drill',
                  mentor.primaryAction.topicId,
                  mentor.primaryAction.count
                )
              }
            >
              {mentor.primaryAction.label} <ArrowRight size={15} />
            </button>
            <button type="button" className="btn-ghost" onClick={onOpenLibrary}>
              Open 36-Chapter Library
            </button>
          </div>
        </section>

        <section className="surface-card di-hub-card">
          <div className="card-head">
            <div>
              <span className="tag-pill tag-chalk">SPLIT-SCREEN CBT LAB</span>
              <h2>Multi-Question DI &amp; Puzzle Sets</h2>
            </div>
          </div>
          <div className="di-set-list">
            {MULTI_Q_DI_SETS.map((set) => {
              const Icon =
                set.kind === 'pie_chart' || set.kind === 'pie_table'
                  ? PieChart
                  : set.kind === 'table'
                  ? Table2
                  : set.kind === 'caselet' || set.kind === 'venn_caselet'
                  ? FileText
                  : set.kind === 'floor_puzzle' || set.kind === 'floor_flat' || set.kind === 'box_stack'
                  ? Building2
                  : set.kind === 'linear_row' || set.kind === 'parallel_row'
                  ? Rows3
                  : set.kind === 'input_output'
                  ? Terminal
                  : Users;
              return (
                <button
                  key={set.id}
                  type="button"
                  className="di-set-row"
                  onClick={() => onOpenDISet(set)}
                >
                  <span className="di-set-icon">
                    <Icon size={18} />
                  </span>
                  <div className="di-set-info">
                    <strong>{set.title}</strong>
                    <span>
                      {set.examTag} · {set.questions.length} linked Qs
                    </span>
                  </div>
                  <span className="di-set-go">
                    Run <ArrowRight size={14} />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Row 3: Priority Exam Topic Packs */}
      <section className="surface-card">
        <div className="card-head">
          <div>
            <h2>Priority Topic Packs</h2>
            <p className="card-sub">Drill flashcards or jump straight into targeted 5-question practice.</p>
          </div>
        </div>
        <div className="packs-grid">
          {BANK_RBI_LEVELS.map((pack) => (
            <div key={pack.id} className="pack-tile">
              <div className="pack-top">
                <span className="pack-code">{pack.icon}</span>
                <span className="pack-count tabular">{pack.cards.length} cards</span>
              </div>
              <h3>{pack.shortLabel}</h3>
              <p>{pack.weightHint}</p>
              <div className="pack-btns">
                <button type="button" className="btn-xs-dark" onClick={() => onOpenDeck(pack.id)}>
                  Cards
                </button>
                <button
                  type="button"
                  className="btn-xs-line"
                  onClick={() =>
                    onStartDrill(
                      'topic_drill',
                      pack.id,
                      5,
                      pack.id === 'mains-ds-qty' ? ['Mains Reas.'] : undefined
                    )
                  }
                >
                  5-Q Drill →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
