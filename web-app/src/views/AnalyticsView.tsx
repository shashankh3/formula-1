import React, { useState } from 'react';
import {
  BookOpen,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Link2,
  Newspaper,
  Play,
  RefreshCw,
  ShieldAlert,
  Target,
  Zap,
} from 'lucide-react';
import { EXAM_TRACKS } from '../../../shared/examCatalog';
import type { GaMockRecord, GaPillarId } from '../../../shared/gaTypes';
import type {
  AnalyticsResponseDTO,
  ExamFocus,
  GaSectionAnalyticsDTO,
  PlayerProfileDTO,
  SectionAnalyticsDTO,
  SectionId,
} from '../../../shared/types';

type AnalyticsTab = 'all' | SectionId;

interface Props {
  analytics: AnalyticsResponseDTO | null;
  player: PlayerProfileDTO | null;
  examFocus: ExamFocus;
  lastSyncedAt?: string | null;
  onRefresh: () => void;
  onPracticeTopic: (topicId: string) => void;
  onStartWeaknessDrill: () => void;
  onStartGaDrill: (mode: GaMockRecord['mode'], pillarId?: GaPillarId) => void;
  onUpdateProfile: (patch: {
    displayName?: string;
    dailyGoal?: 5 | 10 | 15;
    examFocus?: ExamFocus;
  }) => Promise<void>;
  onLinkSyncCode: (code: string) => Promise<void>;
}

function formatSyncedTime(iso?: string | null): string {
  if (!iso) return 'Syncing…';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return 'Synced';
  return `Synced ${dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}

export function AnalyticsView({
  analytics,
  player,
  examFocus,
  lastSyncedAt,
  onRefresh,
  onPracticeTopic,
  onStartWeaknessDrill,
  onStartGaDrill,
  onUpdateProfile,
  onLinkSyncCode,
}: Props) {
  const [activeSection, setActiveSection] = useState<AnalyticsTab>('all');
  const [copied, setCopied] = useState(false);
  const [displayName, setDisplayName] = useState(player?.displayName ?? '');
  const [syncInput, setSyncInput] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const ov = analytics?.overview;
  const quantSec: SectionAnalyticsDTO | undefined = analytics?.sections?.quant;
  const reasSec: SectionAnalyticsDTO | undefined = analytics?.sections?.reasoning;
  const gaSec: GaSectionAnalyticsDTO | undefined = analytics?.sections?.ga;

  const copyCode = async () => {
    if (!player?.syncCode) return;
    try {
      await navigator.clipboard.writeText(player.syncCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSaveName = async () => {
    if (!displayName.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      await onUpdateProfile({ displayName: displayName.trim() });
      setStatusMsg('Profile updated across all synced devices.');
    } catch (e: unknown) {
      setStatusMsg(e instanceof Error ? e.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!syncInput.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      await onLinkSyncCode(syncInput.trim());
      setSyncInput('');
      setStatusMsg('Account linked! Read marks, GA, Quant & Reasoning analytics merged.');
    } catch (err: unknown) {
      setStatusMsg(err instanceof Error ? err.message : 'Sync code not found.');
    } finally {
      setSaving(false);
    }
  };

  const renderQrSection = (sec: SectionAnalyticsDTO) => (
    <>
      <div className="kpi-grid">
        <div className="kpi-card is-dark">
          <span>{sec.shortLabel} Mastery</span>
          <strong className="tabular">{sec.readinessScore}%</strong>
          <small>
            NESR {sec.nesrScore} · {sec.testedTopicsCount}/{sec.totalTopicsCount} topics
          </small>
        </div>
        <div className="kpi-card">
          <span>Net Marks</span>
          <strong className="tabular">
            {sec.netMarks >= 0 ? `+${sec.netMarks.toFixed(2)}` : sec.netMarks.toFixed(2)}
          </strong>
          <small>Lost to neg: {sec.marksLostToNegatives.toFixed(2)}</small>
        </div>
        <div className="kpi-card">
          <span>Accuracy</span>
          <strong className="tabular">{sec.overallAccuracyPct}%</strong>
          <small>
            {sec.totalCorrect} right / {sec.attemptedCount} tried ({sec.skippedCount} skipped)
          </small>
        </div>
        <div className="kpi-card">
          <span>Pace &amp; Chapters</span>
          <strong className="tabular">
            {sec.attemptedCount > 0 ? `${(sec.avgResponseMs / 1000).toFixed(1)}s` : '—'}
          </strong>
          <small>
            {sec.chaptersReadCount}/{sec.chaptersTotalCount} chapters read
          </small>
        </div>
      </div>

      {sec.actionPlan.length > 0 ? (
        <section className="surface-card">
          <h2>Next {sec.shortLabel} Moves</h2>
          <div className="an-action-grid">
            {sec.actionPlan.map((act) => (
              <div key={act.id} className="an-action-card">
                <span className={`band-pill band-${act.priority === 'high' ? 'critical' : 'needs_drill'}`}>
                  {act.priority}
                </span>
                <strong>{act.title}</strong>
                <p>{act.detail}</p>
                <button
                  type="button"
                  className="btn-xs-dark"
                  onClick={() => onPracticeTopic(act.topicId)}
                >
                  <Play size={12} fill="currentColor" /> {act.actionLabel}
                </button>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div className="ov-split-row">
        <section className="surface-card">
          <div className="card-head">
            <h2>
              <ShieldAlert size={18} /> {sec.shortLabel} Trap Signatures
            </h2>
          </div>
          {sec.trapPatterns.length > 0 ? (
            <div className="trap-list">
              {sec.trapPatterns.map((t) => (
                <div key={t.trapTag} className="trap-item">
                  <div>
                    <strong>{t.title}</strong>
                    <p>{t.description}</p>
                  </div>
                  <span className="trap-count tabular">{t.errorCount}×</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted-p">No recurring {sec.shortLabel.toLowerCase()} traps flagged yet.</p>
          )}
        </section>

        <section className="surface-card">
          <h2>{sec.shortLabel} Error Ledger ({sec.blackLedger.length})</h2>
          {sec.blackLedger.length > 0 ? (
            <div className="trap-list">
              {sec.blackLedger.slice(0, 6).map((item) => (
                <div key={item.cardKey} className="trap-item">
                  <div>
                    <strong>{item.label}</strong>
                    <p>
                      {item.topicLabel} · {item.reasonText}
                    </p>
                  </div>
                  <span className="band-pill band-critical">{item.category}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted-p">Zero pending errors in {sec.shortLabel}. Clean sheet!</p>
          )}
        </section>
      </div>

      <section className="surface-card">
        <h2>{sec.label} Topic Mastery</h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Attempts</th>
                <th>Accuracy</th>
                <th>Avg Pace</th>
                <th>Band</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {sec.topics.map((t) => (
                <tr key={t.topicId}>
                  <td className="td-bold">{t.title}</td>
                  <td className="tabular">{t.attempts}</td>
                  <td className="tabular">{t.attempts > 0 ? `${t.accuracyPct}%` : '—'}</td>
                  <td className="tabular">
                    {t.attempts > 0 ? `${(t.avgResponseMs / 1000).toFixed(1)}s` : '—'}
                  </td>
                  <td>
                    <span className={`band-pill band-${t.band}`}>{t.band.replace('_', ' ')}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-xs-line"
                      onClick={() => onPracticeTopic(t.topicId)}
                    >
                      Practice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {sec.dailyHistory.length > 0 ? (
        <section className="surface-card">
          <h2>Recent {sec.shortLabel} Activity</h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Questions</th>
                  <th>Right</th>
                  <th>Accuracy</th>
                  <th>Avg Pace</th>
                </tr>
              </thead>
              <tbody>
                {sec.dailyHistory.map((h) => (
                  <tr key={`${sec.id}-${h.questDate}`}>
                    <td className="td-bold tabular">{h.questDate}</td>
                    <td className="tabular">{h.totalQuestions}</td>
                    <td className="tabular">{h.correctCount}</td>
                    <td className="tabular">{h.accuracyPct}%</td>
                    <td className="tabular">
                      {h.avgResponseMs > 0 ? `${(h.avgResponseMs / 1000).toFixed(1)}s` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </>
  );

  const renderGaSection = (ga: GaSectionAnalyticsDTO) => (
    <>
      <div className="kpi-grid">
        <div className="kpi-card is-dark">
          <span>GA Readiness</span>
          <strong className="tabular">{ga.readinessPct}%</strong>
          <small>
            {ga.gaStreak}d GA streak · {ga.mocksCompleted} runs
          </small>
        </div>
        <div className="kpi-card">
          <span>Capsules Read</span>
          <strong className="tabular">
            {ga.capsulesRead}/{ga.capsulesTotal}
          </strong>
          <small>
            {ga.bookmarkedCapsulesCount} saved · {ga.notesCount} notes
          </small>
        </div>
        <div className="kpi-card">
          <span>Net Marks (−⅓)</span>
          <strong className="tabular">
            {ga.netMarks >= 0 ? `+${ga.netMarks.toFixed(2)}` : ga.netMarks.toFixed(2)}
          </strong>
          <small>Lost to neg: {ga.marksLostToNegatives.toFixed(2)}</small>
        </div>
        <div className="kpi-card">
          <span>Accuracy &amp; SRS</span>
          <strong className="tabular">{ga.accuracyPct}%</strong>
          <small>
            {ga.correctCount}/{ga.questionsAttempted} Qs · {ga.dueSrsCount} SRS due
          </small>
        </div>
      </div>

      <section className="surface-card">
        <div className="card-head">
          <h2>GA Action Plan</h2>
          <div className="foot-btns">
            <button
              type="button"
              className="btn-xs-line"
              onClick={() => onStartGaDrill('srs')}
            >
              <CalendarClock size={13} /> Due SRS ({ga.dueSrsCount})
            </button>
            <button
              type="button"
              className="btn-xs-dark"
              onClick={() => onStartGaDrill('full-mock')}
            >
              <Play size={12} fill="currentColor" /> Full 50Q Mock
            </button>
          </div>
        </div>
        <div className="an-action-grid">
          {ga.actionPlan.map((act) => (
            <div key={act.id} className="an-action-card">
              <span className={`band-pill band-${act.priority === 'high' ? 'critical' : 'needs_drill'}`}>
                {act.priority}
              </span>
              <strong>{act.title}</strong>
              <p>{act.detail}</p>
              <button
                type="button"
                className="btn-xs-dark"
                onClick={() => {
                  if (act.topicId === 'ga:srs') onStartGaDrill('srs');
                  else onStartGaDrill('pillar', act.topicId.replace(/^ga:/, '') as GaPillarId);
                }}
              >
                <Play size={12} fill="currentColor" /> {act.actionLabel}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card">
        <h2>8-Pillar GA Mastery (Synced from Phone &amp; Web)</h2>
        <div className="an-ga-pillar-grid">
          {ga.pillars.map((p) => (
            <div key={p.pillarId} className="an-ga-pillar-card">
              <div className="an-ga-pillar-top">
                <span className="an-dot" style={{ background: p.color }} />
                <strong>{p.shortLabel}</strong>
                <span className="an-weight">{p.weightPctLabel}</span>
              </div>
              <div className="an-ga-pillar-nums tabular">
                <strong>{p.readinessPct}% ready</strong>
                <span>
                  {p.capsulesRead}/{p.capsulesTotal} notes · {p.questionsAttempted}/{p.questionsTotal} Qs
                </span>
              </div>
              <div className="pillar-track">
                <div
                  className="pillar-fill"
                  style={{ width: `${Math.max(2, p.readinessPct)}%`, background: p.color }}
                />
              </div>
              <div className="an-ga-pillar-foot tabular">
                <span>
                  {p.accuracyPct}% acc · Net {p.netMarks}
                </span>
                <button
                  type="button"
                  className="btn-xs-line"
                  onClick={() => onStartGaDrill('pillar', p.pillarId)}
                >
                  Drill
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="ov-split-row">
        <section className="surface-card">
          <h2>Performance by Question Format</h2>
          {ga.formats.length > 0 ? (
            <div className="pillar-list">
              {ga.formats.map((f) => (
                <div key={f.format} className="pillar-row">
                  <div className="pillar-lbls tabular">
                    <strong>{f.label}</strong>
                    <span>
                      {f.accuracyPct}% ({f.correct}/{f.attempted})
                    </span>
                  </div>
                  <div className="pillar-track">
                    <div
                      className={`pillar-fill ${f.accuracyPct >= 70 ? 'is-ok' : ''}`}
                      style={{ width: `${Math.max(2, f.accuracyPct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted-p">Attempt a GA Sprint or 50Q Mock to see format accuracy breakdown.</p>
          )}
        </section>

        <section className="surface-card">
          <h2>Recent GA Mocks &amp; Sprints</h2>
          {ga.recentMocks.length > 0 ? (
            <div className="trap-list">
              {ga.recentMocks.slice(0, 6).map((m) => (
                <div key={m.id} className="trap-item">
                  <div>
                    <strong>{m.title}</strong>
                    <p>
                      {m.date} · {m.correct}✓ {m.wrong}✗ {m.skipped}— · {m.accuracyPct}% acc
                    </p>
                  </div>
                  <span className="trap-count tabular">
                    {m.netMarks}/{m.total}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted-p">No GA mocks or sprints completed yet.</p>
          )}
        </section>
      </div>
    </>
  );

  return (
    <div className="page-stack">
      <div className="stage-head">
        <div>
          <h1>Analytics &amp; Error Vault</h1>
          <p>
            Unified cross-device analytics for Quant, Reasoning &amp; General Awareness — synced live
            with your mobile app.
          </p>
        </div>
        <div className="foot-btns">
          <span className="an-sync-pill">
            <CheckCircle2 size={13} /> {formatSyncedTime(lastSyncedAt)}
          </span>
          <button type="button" className="btn-ghost" onClick={onRefresh}>
            <RefreshCw size={15} /> Sync Now
          </button>
          <button
            type="button"
            className="btn-primary-dark"
            onClick={() =>
              activeSection === 'ga' ? onStartGaDrill('sprint') : onStartWeaknessDrill()
            }
          >
            <Zap size={15} /> {activeSection === 'ga' ? 'GA Sprint' : 'Rescue Drill'}
          </button>
        </div>
      </div>

      {/* Section Switcher: All | Quant | Reasoning | GA */}
      <div className="an-section-tabs" role="tablist" aria-label="Analytics sections">
        {(
          [
            { id: 'all', label: 'All Sections', icon: Target },
            { id: 'quant', label: 'Quant', icon: Zap },
            { id: 'reasoning', label: 'Reasoning', icon: BookOpen },
            { id: 'ga', label: 'General Awareness', icon: Newspaper },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeSection === tab.id}
              className={`an-sec-tab ${activeSection === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveSection(tab.id)}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeSection === 'quant' && quantSec ? renderQrSection(quantSec) : null}
      {activeSection === 'reasoning' && reasSec ? renderQrSection(reasSec) : null}
      {activeSection === 'ga' && gaSec ? renderGaSection(gaSec) : null}

      {activeSection === 'all' ? (
        <>
          {/* 3-Section Side-by-Side Health Cards */}
          <div className="an-overview-sections">
            <button
              type="button"
              className="an-sec-card"
              onClick={() => setActiveSection('quant')}
            >
              <div className="an-sec-card-head">
                <span className="an-sec-tag tag-quant">QUANT</span>
                <span className="tabular an-sec-big">{quantSec?.readinessScore ?? 0}%</span>
              </div>
              <div className="an-sec-stats tabular">
                <span>{quantSec?.overallAccuracyPct ?? 0}% accuracy</span>
                <span>{quantSec?.totalAttempts ?? 0} Qs</span>
                <span>
                  {quantSec?.chaptersReadCount ?? 0}/{quantSec?.chaptersTotalCount ?? 0} ch read
                </span>
              </div>
              <div className="pillar-track">
                <div
                  className="pillar-fill"
                  style={{ width: `${Math.max(2, quantSec?.readinessScore ?? 0)}%` }}
                />
              </div>
              <span className="an-sec-link">Open Quant analytics →</span>
            </button>

            <button
              type="button"
              className="an-sec-card"
              onClick={() => setActiveSection('reasoning')}
            >
              <div className="an-sec-card-head">
                <span className="an-sec-tag tag-reas">REASONING</span>
                <span className="tabular an-sec-big">{reasSec?.readinessScore ?? 0}%</span>
              </div>
              <div className="an-sec-stats tabular">
                <span>{reasSec?.overallAccuracyPct ?? 0}% accuracy</span>
                <span>{reasSec?.totalAttempts ?? 0} Qs</span>
                <span>
                  {reasSec?.chaptersReadCount ?? 0}/{reasSec?.chaptersTotalCount ?? 0} ch read
                </span>
              </div>
              <div className="pillar-track">
                <div
                  className="pillar-fill is-reas"
                  style={{ width: `${Math.max(2, reasSec?.readinessScore ?? 0)}%` }}
                />
              </div>
              <span className="an-sec-link">Open Reasoning analytics →</span>
            </button>

            <button
              type="button"
              className="an-sec-card"
              onClick={() => setActiveSection('ga')}
            >
              <div className="an-sec-card-head">
                <span className="an-sec-tag tag-ga">GA</span>
                <span className="tabular an-sec-big">{gaSec?.readinessPct ?? 0}%</span>
              </div>
              <div className="an-sec-stats tabular">
                <span>{gaSec?.accuracyPct ?? 0}% accuracy</span>
                <span>
                  {gaSec?.capsulesRead ?? 0}/{gaSec?.capsulesTotal ?? 0} notes
                </span>
                <span>{gaSec?.dueSrsCount ?? 0} SRS due</span>
              </div>
              <div className="pillar-track">
                <div
                  className="pillar-fill is-ok"
                  style={{ width: `${Math.max(2, gaSec?.readinessPct ?? 0)}%` }}
                />
              </div>
              <span className="an-sec-link">Open GA analytics →</span>
            </button>
          </div>

          {/* KPI Strip */}
          <div className="kpi-grid">
            <div className="kpi-card is-dark">
              <span>Quant &amp; Reas. Readiness</span>
              <strong className="tabular">{ov?.readinessScore ?? 0}%</strong>
              <small>ELO {ov?.eloRating ?? player?.eloRating ?? 1200}</small>
            </div>
            <div className="kpi-card">
              <span>Net Marks</span>
              <strong className="tabular">{(ov?.netMarks ?? 0).toFixed(2)}</strong>
              <small>Lost to neg: {(ov?.marksLostToNegatives ?? 0).toFixed(2)}</small>
            </div>
            <div className="kpi-card">
              <span>Overall Accuracy</span>
              <strong className="tabular">{ov?.overallAccuracyPct ?? 0}%</strong>
              <small>
                {ov?.totalCorrect ?? 0} right / {ov?.attemptedCount ?? 0} tried
              </small>
            </div>
            <div className="kpi-card">
              <span>Avg Response Pace</span>
              <strong className="tabular">{((ov?.avgResponseMs ?? 0) / 1000).toFixed(1)}s</strong>
              <small>{ov?.daysPracticed ?? 0} active days</small>
            </div>
          </div>

          {/* Skill Pillars + 35-Day Heatmap */}
          <div className="ov-split-row">
            <section className="surface-card">
              <h2>Skill Pillars vs Target</h2>
              <div className="pillar-list">
                {(analytics?.pillars ?? []).map((p) => (
                  <div key={p.id} className="pillar-row">
                    <div className="pillar-lbls tabular">
                      <strong>{p.label}</strong>
                      <span>
                        {p.score}% / {p.targetScore}%
                      </span>
                    </div>
                    <div className="pillar-track">
                      <div
                        className={`pillar-fill ${p.score >= p.targetScore ? 'is-ok' : ''}`}
                        style={{ width: `${Math.min(100, Math.max(2, p.score))}%` }}
                      />
                      <div className="pillar-target" style={{ left: `${p.targetScore}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="surface-card">
              <h2>Activity Heatmap</h2>
              <p className="card-sub">Every day you answered questions across web or mobile.</p>
              <div className="heatmap-grid">
                {(analytics?.heatmap ?? []).map((day) => (
                  <div
                    key={day.date}
                    className={`hm-cell lv-${day.level}`}
                    title={`${day.date}: ${day.attempts} attempts (${day.accuracyPct}% accuracy)`}
                  />
                ))}
              </div>
              <div className="hm-legend">
                <span>Less</span>
                <i className="hm-cell lv-0" />
                <i className="hm-cell lv-1" />
                <i className="hm-cell lv-2" />
                <i className="hm-cell lv-3" />
                <i className="hm-cell lv-4" />
                <span>More</span>
              </div>
            </section>
          </div>

          {/* Error Vault & Named Trap Signatures */}
          <div className="ov-split-row">
            <section className="surface-card">
              <div className="card-head">
                <h2>
                  <ShieldAlert size={18} /> Trap Signatures
                </h2>
              </div>
              {analytics?.trapPatterns && analytics.trapPatterns.length > 0 ? (
                <div className="trap-list">
                  {analytics.trapPatterns.slice(0, 6).map((t) => (
                    <div key={t.trapTag} className="trap-item">
                      <div>
                        <strong>{t.title}</strong>
                        <p>{t.description}</p>
                      </div>
                      <span className="trap-count tabular">{t.errorCount}×</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="muted-p">
                  Finish a few Daily Tests to expose repeated trap patterns here.
                </p>
              )}
            </section>

            <section className="surface-card">
              <h2>Account &amp; Sync Code</h2>
              <p className="card-sub">
                Both devices MUST show the same Sync Code below to stay synced for reads, notes,
                GA, Quant &amp; Reasoning.
              </p>

              <div className="sync-code-box">
                <span className="mono">{player?.syncCode ?? 'Loading…'}</span>
                <button type="button" className="btn-xs-dark" onClick={copyCode}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="settings-stack">
                <label>
                  <span>Display name</span>
                  <div className="inline-input-row">
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Aspirant"
                    />
                    <button
                      type="button"
                      className="btn-xs-dark"
                      disabled={saving}
                      onClick={handleSaveName}
                    >
                      Save
                    </button>
                  </div>
                </label>

                <div>
                  <span className="lbl-text">Daily test size</span>
                  <div className="goal-row">
                    {([5, 10, 15] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`pill-filter ${player?.dailyGoal === n ? 'is-active' : ''}`}
                        onClick={() => onUpdateProfile({ dailyGoal: n })}
                      >
                        {n} Qs
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="lbl-text">Exam focus</span>
                  <div className="goal-row">
                    {EXAM_TRACKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className={`pill-filter ${examFocus === t.id ? 'is-active' : ''}`}
                        onClick={() => onUpdateProfile({ examFocus: t.id })}
                      >
                        {t.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleLink}>
                  <span className="lbl-text">Link another device’s Sync Code</span>
                  <div className="inline-input-row">
                    <input
                      type="text"
                      value={syncInput}
                      onChange={(e) => setSyncInput(e.target.value)}
                      placeholder="e.g. QF-E4ZP-LS4P-G463"
                    />
                    <button type="submit" className="btn-xs-line" disabled={saving}>
                      <Link2 size={14} /> Link
                    </button>
                  </div>
                </form>

                {statusMsg ? <div className="status-note">{statusMsg}</div> : null}
              </div>
            </section>
          </div>

          {/* Topic Mastery Data Table */}
          <section className="surface-card">
            <h2>Topic Mastery Matrix</h2>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Topic</th>
                    <th>Attempts</th>
                    <th>Accuracy</th>
                    <th>Avg Pace</th>
                    <th>Band</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {(analytics?.topics ?? []).map((t) => (
                    <tr key={t.topicId}>
                      <td className="td-bold">{t.title}</td>
                      <td className="tabular">{t.attempts}</td>
                      <td className="tabular">{t.attempts > 0 ? `${t.accuracyPct}%` : '—'}</td>
                      <td className="tabular">
                        {t.attempts > 0 ? `${(t.avgResponseMs / 1000).toFixed(1)}s` : '—'}
                      </td>
                      <td>
                        <span className={`band-pill band-${t.band}`}>
                          {t.band.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-xs-line"
                          onClick={() => onPracticeTopic(t.topicId)}
                        >
                          Practice
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
