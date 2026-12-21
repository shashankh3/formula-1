import React, { useState } from 'react';
import { Copy, Check, Link2, Zap, ShieldAlert, RefreshCw } from 'lucide-react';
import { EXAM_TRACKS } from '../../../shared/examCatalog';
import type { AnalyticsResponseDTO, ExamFocus, PlayerProfileDTO } from '../../../shared/types';

interface Props {
  analytics: AnalyticsResponseDTO | null;
  player: PlayerProfileDTO | null;
  examFocus: ExamFocus;
  onRefresh: () => void;
  onPracticeTopic: (topicId: string) => void;
  onStartWeaknessDrill: () => void;
  onUpdateProfile: (patch: { displayName?: string; dailyGoal?: 5 | 10 | 15; examFocus?: ExamFocus }) => Promise<void>;
  onLinkSyncCode: (code: string) => Promise<void>;
}

export function AnalyticsView({
  analytics,
  player,
  examFocus,
  onRefresh,
  onPracticeTopic,
  onStartWeaknessDrill,
  onUpdateProfile,
  onLinkSyncCode,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [displayName, setDisplayName] = useState(player?.displayName ?? '');
  const [syncInput, setSyncInput] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const ov = analytics?.overview;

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
      setStatusMsg('Profile updated.');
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
      setStatusMsg('Account linked! Reloaded your synced stats.');
    } catch (err: unknown) {
      setStatusMsg(err instanceof Error ? err.message : 'Sync code not found.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-stack">
      <div className="stage-head">
        <div>
          <h1>Analytics &amp; Error Vault</h1>
          <p>Live readiness, topic mastery bands, 30-day streak heatmap, and cross-device Sync Code.</p>
        </div>
        <div className="foot-btns">
          <button type="button" className="btn-ghost" onClick={onRefresh}>
            <RefreshCw size={15} /> Refresh
          </button>
          <button type="button" className="btn-primary-dark" onClick={onStartWeaknessDrill}>
            <Zap size={15} /> Rescue Drill
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="kpi-grid">
        <div className="kpi-card is-dark">
          <span>Readiness Score</span>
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

      {/* Skill Pillars + 30-Day Heatmap */}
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
            <p className="muted-p">Finish a few Daily Tests to expose repeated trap patterns here.</p>
          )}
        </section>

        <section className="surface-card">
          <h2>Account &amp; Sync Code</h2>
          <p className="card-sub">Use this code to link your web workspace with the Android/iOS Expo app.</p>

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
                <button type="button" className="btn-xs-dark" disabled={saving} onClick={handleSaveName}>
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
                  placeholder="Paste Sync Code…"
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
                  <td className="tabular">{t.attempts > 0 ? `${(t.avgResponseMs / 1000).toFixed(1)}s` : '—'}</td>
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
    </div>
  );
}
