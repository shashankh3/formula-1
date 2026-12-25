import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  AlertCircle,
  BarChart3,
  Check,
  Database,
  Flame,
  Info,
  Link2,
  RefreshCw,
  Settings,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Star,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react-native';
import { EXAM_TRACK_MAP, EXAM_TRACKS } from '../../shared/examCatalog';
import { getCardExplanationByKey } from '../../shared/questionEngine';
import { buildRuthlessMentorReport } from '../../shared/ruthlessMentor';
import { BlackLedgerItemDTO, ExamFocus, MasteryBand, SectionId } from '../../shared/types';
import AiDailyCoachCard from '../components/AiDailyCoachCard';
import ConceptVisualDiagram from '../components/ConceptVisualDiagram';
import RuthlessMentorCard from '../components/RuthlessMentorCard';
import {
  GaSectionAnalyticsPanel,
  QrSectionAnalyticsPanel,
} from '../components/SectionAnalyticsPanel';
import SimpleExplanationCard from '../components/SimpleExplanationCard';
import Tactile3DButton from '../components/Tactile3DButton';
import TopperBenchmarkCard from '../components/TopperBenchmarkCard';
import WeaknessCharts, { ReadinessGauge } from '../components/WeaknessCharts';
import { useDailyCoach } from '../context/DailyCoachContext';
import { Colors, Radii } from '../theme/colors';

function bandBadge(band: MasteryBand): { label: string; bg: string; fg: string; bar: string } {
  switch (band) {
    case 'critical':
      return { label: 'CRITICAL', bg: Colors.crimsonLight, fg: Colors.crimson, bar: Colors.crimson };
    case 'needs_drill':
      return { label: 'NEEDS DRILL', bg: Colors.reserveGoldLight, fg: '#92400E', bar: Colors.reserveGoldBright };
    case 'solid':
      return { label: 'SOLID', bg: Colors.navyTint, fg: Colors.navyMid, bar: Colors.navyMid };
    case 'mastered':
      return { label: 'MASTERED', bg: Colors.emeraldLight, fg: Colors.emerald, bar: Colors.emerald };
    default:
      return { label: 'UNTESTED', bg: '#F1F5F9', fg: Colors.slateDim, bar: '#CBD5E1' };
  }
}

type MetricKey = 'nesr' | 'net_marks' | 'throughput' | 'npa' | 'elo';

const LAB_TAB_DESCRIPTIONS: Record<'topper' | 'charts' | 'ledger', { title: string; body: string }> = {
  topper: {
    title: 'Mentor & Action Plan',
    body: 'Shows your honest cutoff gap, exact leaks bleeding marks, Head-to-Head target metrics, and your next non-negotiable drill.',
  },
  charts: {
    title: 'Visual Analytics & History',
    body: 'Tracks topic mastery bars, speed vs accuracy radar, question pacing heartbeat, and day-by-day test accuracy trend.',
  },
  ledger: {
    title: 'Error Vault & Weak Concepts',
    body: 'Logs every repeated trap, wrong answer, slow solve, and skip in one place so you can clear pending mistakes to 0%.',
  },
};

const METRIC_INFO: Record<
  MetricKey,
  { title: string; formula: string; meaning: string; target: string }
> = {
  nesr: {
    title: 'NESR — Net Exam Speed Readiness',
    formula: '(Net Marks ÷ Total Qs) × Throughput × 100',
    meaning:
      'One combined score (0–100) blending accuracy after negative marks AND your solving speed. High accuracy with slow speed — or fast speed with blind guesses — pulls NESR down.',
    target: 'Target: 80+ for SBI Pre, 75+ for RBI Gr-A, 70+ for SBI Mains.',
  },
  net_marks: {
    title: 'Net Marks (After Penalty)',
    formula: 'Right (+1) − Wrong × Penalty (Skipped = 0)',
    meaning:
      'Your true exam score after deducting negative marking (−⅓ per wrong in RBI Gr-A, −¼ in SBI PO Pre/Mains). Skipping an uncertain question costs 0, while guessing hurts net marks.',
    target: 'Goal: Keep marks lost to wrong answers as close to 0 as possible.',
  },
  throughput: {
    title: 'Throughput (Speed Efficiency)',
    formula: 'Target Time ÷ Actual Time Used (capped at 100%)',
    meaning:
      'Measures how well you keep pace with the exam clock. 100% means you solve at or faster than target speed; 60% means you are spending too much time per question and leaving later questions unattempted.',
    target: 'Goal: Hold 85%–100% without sacrificing accuracy.',
  },
  npa: {
    title: 'NPA % — Unresolved Error Debt',
    formula: 'Open Trap & Missed Items ÷ Tracked Cards × 100',
    meaning:
      'Borrowed from banking terms ("Non-Performing Assets"). It tracks the share of practiced questions still sitting unresolved in your Error Ledger. "clr" shows how many old mistakes you have fixed by answering them right later.',
    target: 'Goal: Drive NPA below 5% by clearing the Ledger tab.',
  },
  elo: {
    title: 'Elo Rating (Skill Consistency)',
    formula: 'Starts at 1200 · adjusts by question difficulty',
    meaning:
      'A personal chess-style rating tracking your own consistency over time. Answering harder Mains questions right boosts Elo more; missing easy questions lowers it more. It is just an internal progress meter — not an exam rank.',
    target: 'Benchmark: 1450+ means strong consistency across difficulty levels.',
  },
};

function WeaknessLabScreen() {
  const insets = useSafeAreaInsets();
  const {
    loading,
    analytics,
    player,
    examFocus,
    syncState,
    lastSyncedAt,
    pendingQueueCount,
    refreshAll,
    startDrill,
    openDailyQuest,
    openGaDrill,
    updateProfile,
    linkDeviceCode,
    openSensei,
  } = useDailyCoach();

  const [sectionTab, setSectionTab] = useState<'all' | SectionId>('all');
  const [nameInput, setNameInput] = useState(player?.displayName ?? 'Aspirant');
  const [syncCodeInput, setSyncCodeInput] = useState('');
  const [linking, setLinking] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [ledgerFilter, setLedgerFilter] = useState<'all' | BlackLedgerItemDTO['category']>('all');
  const [labTab, setLabTab] = useState<'topper' | 'charts' | 'ledger'>('topper');
  const [activeMetric, setActiveMetric] = useState<MetricKey | null>(null);
  const [showTabDesc, setShowTabDesc] = useState(false);

  const toggleMetric = (key: MetricKey) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setActiveMetric((prev) => (prev === key ? null : key));
  };

  const switchLabTab = (next: 'topper' | 'charts' | 'ledger') => {
    if (next === labTab) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setLabTab(next);
    setActiveMetric(null);
    setShowTabDesc(true);
  };

  const track = EXAM_TRACK_MAP[examFocus];
  const mentorReport = useMemo(
    () => buildRuthlessMentorReport(analytics, examFocus),
    [analytics, examFocus]
  );

  useEffect(() => {
    if (player?.displayName) setNameInput(player.displayName);
  }, [player?.displayName]);

  const handleExamFocusChange = async (next: ExamFocus) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSavingProfile(true);
    try {
      await updateProfile({ examFocus: next });
      setSavedNotice(`Exam focus switched to ${EXAM_TRACK_MAP[next].label}`);
      setTimeout(() => setSavedNotice(null), 2500);
    } catch (err: any) {
      Alert.alert('Update failed', err?.message || 'Could not update exam focus');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleGoalChange = async (goal: 5 | 10 | 15) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSavingProfile(true);
    try {
      await updateProfile({ dailyGoal: goal });
      setSavedNotice(`Daily goal set to ${goal} questions/day`);
      setTimeout(() => setSavedNotice(null), 2500);
    } catch (err: any) {
      Alert.alert('Update failed', err?.message || 'Could not update daily goal');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveName = async () => {
    const clean = nameInput.trim();
    if (!clean) return;
    setSavingProfile(true);
    try {
      await updateProfile({ displayName: clean });
      setSavedNotice('Preferences saved');
      setTimeout(() => setSavedNotice(null), 2500);
    } catch (err: any) {
      Alert.alert('Update failed', err?.message || 'Could not save name');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleShareSyncCode = async () => {
    if (!player?.syncCode) return;
    try {
      await Share.share({ message: player.syncCode });
    } catch {
      // ignore cancelled share
    }
  };

  const handleLinkSyncCode = async () => {
    const code = syncCodeInput.trim();
    if (code.length < 8) {
      Alert.alert('Invalid Sync Code', 'Enter the full code shown on your website (e.g. QF-XXXX-XXXX-XXXX).');
      return;
    }
    setLinking(true);
    try {
      await linkDeviceCode(code);
      setSyncCodeInput('');
      setSavedNotice('Synced! Website & app are now linked.');
      setTimeout(() => setSavedNotice(null), 3500);
    } catch (err: any) {
      Alert.alert('Link failed', err?.message || 'Sync Code not found.');
    } finally {
      setLinking(false);
    }
  };

  if (loading && !analytics) {
    return (
      <View style={[styles.centerWrap, { paddingTop: insets.top + 24 }]}>
        <ActivityIndicator size="large" color={Colors.navyDeep} />
        <Text style={styles.loadingText}>Analyzing your accuracy, speed & leaks…</Text>
      </View>
    );
  }

  const ov = analytics?.overview;
  const topics = analytics?.topics ?? [];
  const pillars = analytics?.pillars ?? [];
  const heatmap = analytics?.heatmap ?? [];
  const lastSessionPacing = analytics?.lastSessionPacing ?? [];
  const blackLedger = analytics?.blackLedger ?? [];
  const weakItems = analytics?.weakestItems ?? [];
  const trapPatterns = analytics?.trapPatterns ?? [];
  const dailyHistory = analytics?.dailyHistory ?? [];
  const actionPlan = analytics?.actionPlan ?? [];

  const filteredLedger =
    ledgerFilter === 'all'
      ? blackLedger
      : blackLedger.filter((item) => item.category === ledgerFilter);
  const penaltyTxt = ov && ov.negativePenalty <= 0.26 ? '−1/4' : '−1/3';
  const npaColor =
    !ov || ov.npaRatioPct < 5
      ? Colors.emerald
      : ov.npaRatioPct < 15
      ? '#92400E'
      : Colors.crimson;

  return (
    <View style={styles.root}>
      {/* Sovereign Navy Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top + 10, 18) }]}>
        <View style={styles.headerRow}>
          <Image
            source={require('../../assets/radar-reserve.jpg')}
            style={styles.headerBrandIcon}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.h1}>Your Progress</Text>
            <Text style={styles.sub}>
              {track.label} accuracy, speed & topics to review
            </Text>
          </View>
          <Pressable onPress={refreshAll} style={styles.refreshBtn} accessibilityLabel="Refresh analytics">
            <RefreshCw size={14} color={Colors.reserveGoldBright} strokeWidth={2.6} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 88 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Section Switcher: All | Quant | Reasoning | GA */}
        <View style={styles.segmentBar}>
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'quant', label: 'Quant' },
              { id: 'reasoning', label: 'Reasoning' },
              { id: 'ga', label: 'GA' },
            ] as const
          ).map((sec) => {
            const active = sectionTab === sec.id;
            return (
              <Pressable
                key={sec.id}
                onPress={() => {
                  Haptics.selectionAsync().catch(() => {});
                  setSectionTab(sec.id);
                }}
                style={[styles.segmentBtn, active && styles.segmentBtnActive]}
              >
                <Text style={[styles.segmentTxt, active && styles.segmentTxtActive]}>
                  {sec.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {sectionTab === 'quant' && analytics?.sections?.quant ? (
          <QrSectionAnalyticsPanel
            section={analytics.sections.quant}
            onDrillTopic={(topicId) => startDrill('topic_drill', topicId, 5)}
          />
        ) : null}

        {sectionTab === 'reasoning' && analytics?.sections?.reasoning ? (
          <QrSectionAnalyticsPanel
            section={analytics.sections.reasoning}
            onDrillTopic={(topicId) => startDrill('topic_drill', topicId, 5)}
          />
        ) : null}

        {sectionTab === 'ga' && analytics?.sections?.ga ? (
          <GaSectionAnalyticsPanel
            ga={analytics.sections.ga}
            onStartGaDrill={(mode, pillarId) => openGaDrill(mode, pillarId)}
          />
        ) : null}

        {sectionTab === 'all' ? (
          <>
            {/* 3 Tappable Section Health Cards (Quant, Reasoning, GA) */}
            {analytics?.sections ? (
              <View style={styles.secCardRow}>
                <Pressable
                  onPress={() => setSectionTab('quant')}
                  style={styles.secMiniCard}
                >
                  <Text style={styles.secMiniTag}>QUANT</Text>
                  <Text style={styles.secMiniScore}>{analytics.sections.quant.readinessScore}%</Text>
                  <Text style={styles.secMiniMeta}>
                    {analytics.sections.quant.overallAccuracyPct}% acc · {analytics.sections.quant.chaptersReadCount}/{analytics.sections.quant.chaptersTotalCount} ch
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setSectionTab('reasoning')}
                  style={styles.secMiniCard}
                >
                  <Text style={[styles.secMiniTag, { color: '#6D28D9' }]}>REASONING</Text>
                  <Text style={styles.secMiniScore}>{analytics.sections.reasoning.readinessScore}%</Text>
                  <Text style={styles.secMiniMeta}>
                    {analytics.sections.reasoning.overallAccuracyPct}% acc · {analytics.sections.reasoning.chaptersReadCount}/{analytics.sections.reasoning.chaptersTotalCount} ch
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setSectionTab('ga')}
                  style={styles.secMiniCard}
                >
                  <Text style={[styles.secMiniTag, { color: Colors.emerald }]}>GA</Text>
                  <Text style={styles.secMiniScore}>{analytics.sections.ga.readinessPct}%</Text>
                  <Text style={styles.secMiniMeta}>
                    {analytics.sections.ga.capsulesRead}/{analytics.sections.ga.capsulesTotal} notes · {analytics.sections.ga.dueSrsCount} due
                  </Text>
                </Pressable>
              </View>
            ) : null}

            {/* Overview Hero Card with Readiness Gauge */}
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <ReadinessGauge
              score={ov?.readinessScore ?? 0}
              cutoffPct={track.cutoffPct}
              size={116}
            />
            <View style={{ flex: 1, gap: 5 }}>
              <Text style={styles.heroLabel}>{track.label.toUpperCase()} READINESS</Text>
              <Text style={styles.heroDesc}>
                {ov && ov.totalAttempts > 0
                  ? `${ov.totalCorrect}/${ov.attemptedCount} right (${ov.overallAccuracyPct}% acc, ${ov.skippedCount} skipped) • ${(ov.avgResponseMs / 1000).toFixed(1)}s solve`
                  : 'Complete your first Daily Quest to unlock Topper Benchmark, radar & trap graphs.'}
              </Text>
              <View style={styles.miniBadgeRow}>
                <View style={styles.miniBadge}>
                  <Flame size={12} color={Colors.reserveGold} fill={Colors.reserveGoldBright} />
                  <Text style={styles.miniBadgeText}>
                    {player?.currentStreak ?? 0}d (Best {player?.bestStreak ?? 0}d)
                  </Text>
                </View>
                <View style={styles.miniBadge}>
                  <Database size={12} color={Colors.navyMid} />
                  <Text style={styles.miniBadgeText}>
                    {ov?.testedTopicsCount ?? 0}/{ov?.totalTopicsCount ?? 18} topics
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Tappable KPI Row (click any card to explain; click again to hide) */}
          {ov ? (
            <View style={{ gap: 8 }}>
              <View style={styles.kpiStrip}>
                <Pressable
                  onPress={() => toggleMetric('nesr')}
                  style={[styles.kpiBox, activeMetric === 'nesr' && styles.kpiBoxActive]}
                >
                  <Text style={styles.kpiVal}>{ov.nesrScore}</Text>
                  <Text style={styles.kpiLbl}>NESR ({penaltyTxt})</Text>
                </Pressable>
                <Pressable
                  onPress={() => toggleMetric('net_marks')}
                  style={[styles.kpiBox, activeMetric === 'net_marks' && styles.kpiBoxActive]}
                >
                  <Text style={styles.kpiVal}>
                    {ov.netMarks >= 0 ? `+${ov.netMarks}` : ov.netMarks}
                  </Text>
                  <Text style={styles.kpiLbl}>NET MARKS</Text>
                </Pressable>
                <Pressable
                  onPress={() => toggleMetric('throughput')}
                  style={[styles.kpiBox, activeMetric === 'throughput' && styles.kpiBoxActive]}
                >
                  <Text style={styles.kpiVal}>{ov.throughputPct}%</Text>
                  <Text style={styles.kpiLbl}>THROUGHPUT</Text>
                </Pressable>
                <Pressable
                  onPress={() => toggleMetric('npa')}
                  style={[styles.kpiBox, activeMetric === 'npa' && styles.kpiBoxActive]}
                >
                  <Text style={[styles.kpiVal, { color: npaColor }]}>{ov.npaRatioPct}%</Text>
                  <Text style={styles.kpiLbl}>NPA ({ov.npaRecovered})</Text>
                </Pressable>
                <Pressable
                  onPress={() => toggleMetric('elo')}
                  style={[styles.kpiBox, activeMetric === 'elo' && styles.kpiBoxActive]}
                >
                  <Text style={styles.kpiVal}>{ov.eloRating}</Text>
                  <Text style={styles.kpiLbl}>ELO</Text>
                </Pressable>
              </View>

              {activeMetric ? (
                <View style={styles.infoPopover}>
                  <View style={styles.infoPopHead}>
                    <Info size={13} color={Colors.navyMid} strokeWidth={2.5} />
                    <Text style={styles.infoPopTitle}>{METRIC_INFO[activeMetric].title}</Text>
                    <Pressable onPress={() => setActiveMetric(null)} hitSlop={8}>
                      <X size={14} color={Colors.slateDim} />
                    </Pressable>
                  </View>
                  <Text style={styles.infoPopFormula}>{METRIC_INFO[activeMetric].formula}</Text>
                  <Text style={styles.infoPopBody}>{METRIC_INFO[activeMetric].meaning}</Text>
                  <Text style={styles.infoPopTarget}>{METRIC_INFO[activeMetric].target}</Text>
                </View>
              ) : (
                <Text style={styles.kpiHint}>Tap any metric above to see what it means</Text>
              )}
            </View>
          ) : null}

          {ov?.sectionalRisk ? (
            <View style={styles.secRiskBanner}>
              <ShieldAlert size={14} color="#92400E" strokeWidth={2.5} />
              <Text style={styles.secRiskText}>
                Sectional Risk Gate active — one or more pillars trail the qualifying floor. Lift your weakest pillar to unlock full Readiness.
              </Text>
            </View>
          ) : null}

          {analytics?.todayStatus.status !== 'completed' ? (
            <Tactile3DButton
              title={
                analytics?.todayStatus.status === 'in_progress'
                  ? `RESUME DAILY QUEST (${analytics.todayStatus.answeredCount}/${analytics.todayStatus.totalQuestions})`
                  : 'START TODAY’S DAILY QUEST'
              }
              onPress={openDailyQuest}
              faceColor={Colors.navyDeep}
              lipColor="#071930"
              textColor={Colors.reserveGoldBright}
              small
            />
          ) : null}
        </View>

        {/* Clean 3-Segment Lab Switcher */}
        <View style={{ gap: 8 }}>
          <View style={styles.segmentBar}>
            {(
              [
                { id: 'topper', label: 'Topper & Plan' },
                { id: 'charts', label: 'Charts' },
                { id: 'ledger', label: `Ledger (${blackLedger.length})` },
              ] as const
            ).map((seg) => {
              const active = labTab === seg.id;
              return (
                <Pressable
                  key={seg.id}
                  onPress={() => switchLabTab(seg.id)}
                  style={[styles.segmentBtn, active && styles.segmentBtnActive]}
                >
                  <Text style={[styles.segmentTxt, active && styles.segmentTxtActive]}>
                    {seg.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {showTabDesc && !activeMetric ? (
            <View style={styles.tabDescBox}>
              <View style={styles.infoPopHead}>
                <Info size={13} color={Colors.navyMid} strokeWidth={2.5} />
                <Text style={styles.infoPopTitle}>{LAB_TAB_DESCRIPTIONS[labTab].title}</Text>
                <Pressable onPress={() => setShowTabDesc(false)} hitSlop={8}>
                  <X size={14} color={Colors.slateDim} />
                </Pressable>
              </View>
              <Text style={styles.infoPopBody}>{LAB_TAB_DESCRIPTIONS[labTab].body}</Text>
            </View>
          ) : null}
        </View>

        {labTab === 'topper' ? (
          <>
            {/* Ruthless Mentor Honest Audit */}
            <RuthlessMentorCard
              report={mentorReport}
              onAction={(topicId, count) => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
                if (topicId) startDrill('topic_drill', topicId, count);
                else openDailyQuest();
              }}
            />

            {/* Personal AI Mentor Briefing */}
            <AiDailyCoachCard
              onStartDrill={(topicId) =>
                startDrill(topicId ? 'topic_drill' : 'weakness_drill', topicId, 5)
              }
              onOpenChat={() => openSensei(null)}
            />

            {/* Executive You vs Topper Benchmark Comparison */}
            {analytics?.topperBenchmark && ov ? (
              <TopperBenchmarkCard
                benchmark={analytics.topperBenchmark}
                overview={ov}
                onCloseGap={(topicId) => startDrill('topic_drill', topicId, 5)}
              />
            ) : null}

            {/* Actionable Improvement Plan */}
            <View style={styles.section}>
              <View style={styles.sectionHead}>
                <TrendingUp size={15} color={Colors.navyDeep} strokeWidth={2.6} />
                <Text style={styles.sectionTitle}>WHAT TO IMPROVE NEXT</Text>
              </View>
              <View style={styles.stack}>
                {actionPlan.map((act) => (
                  <View key={act.id} style={styles.actionCard}>
                    <View style={styles.actionHead}>
                      <View
                        style={[
                          styles.prioPill,
                          act.priority === 'high'
                            ? { backgroundColor: Colors.crimsonLight }
                            : act.priority === 'medium'
                            ? { backgroundColor: Colors.reserveGoldLight }
                            : { backgroundColor: Colors.navyTint },
                        ]}
                      >
                        <Text
                          style={[
                            styles.prioText,
                            act.priority === 'high'
                              ? { color: Colors.crimson }
                              : act.priority === 'medium'
                              ? { color: '#92400E' }
                              : { color: Colors.navyMid },
                          ]}
                        >
                          {act.priority.toUpperCase()}
                        </Text>
                      </View>
                      <Text style={styles.actionTitle}>{act.title}</Text>
                    </View>
                    <Text style={styles.actionDetail}>{act.detail}</Text>
                    <Tactile3DButton
                      title={act.actionLabel}
                      onPress={() => startDrill('topic_drill', act.topicId, 5)}
                      faceColor={act.priority === 'high' ? Colors.crimson : Colors.navyMid}
                      lipColor={act.priority === 'high' ? '#B91C1C' : Colors.navyDeep}
                      small
                      icon={<Zap size={14} color="#FFFFFF" fill="#FFFFFF" />}
                    />
                  </View>
                ))}
              </View>
            </View>
          </>
        ) : null}

        {labTab === 'charts' ? (
          <>
            {/* Full SVG Analytics Suite (incl. Pacing Heartbeat) */}
            <WeaknessCharts
              topics={topics}
              dailyHistory={dailyHistory}
              pillars={pillars}
              heatmap={heatmap}
              lastSessionPacing={lastSessionPacing}
              cutoffPct={track.cutoffPct}
              examLabel={track.shortLabel}
              onDrillTopic={(topicId) => startDrill('topic_drill', topicId, 5)}
            />
          </>
        ) : null}

        {labTab === 'ledger' ? (
          <>

        {/* Recurring Trap Patterns */}
        {trapPatterns.length > 0 ? (
          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <ShieldAlert size={15} color={Colors.crimson} strokeWidth={2.6} />
              <Text style={styles.sectionTitle}>RECURRING EXAM TRAPS</Text>
            </View>
            <View style={styles.stack}>
              {trapPatterns.map((trap) => (
                <View key={trap.trapTag} style={styles.trapCard}>
                  <View style={styles.trapTopRow}>
                    <Text style={styles.trapTitle}>{trap.title}</Text>
                    <View style={styles.errCountPill}>
                      <Text style={styles.errCountText}>{trap.errorCount} misses</Text>
                    </View>
                  </View>
                  <Text style={styles.trapDesc}>{trap.description}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {/* Zero-NPA Black Ledger Error Vault */}
        <View style={styles.section}>
          <View style={styles.sectionHeadBetween}>
            <View style={styles.sectionHead}>
              <ShieldCheck size={15} color={Colors.navyDeep} strokeWidth={2.6} />
              <Text style={styles.sectionTitle}>
                THE BLACK LEDGER ({blackLedger.length})
              </Text>
            </View>
            {blackLedger.length > 0 ? (
              <Pressable
                onPress={() => startDrill('weakness_drill', null, 5)}
                style={styles.clearDebtBtn}
              >
                <Text style={styles.clearDebtTxt}>CLEAR DEBT (5 Qs)</Text>
              </Pressable>
            ) : null}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterPillRow}
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'trap', label: 'Trap' },
                { id: 'slow', label: 'Slow' },
                { id: 'missed', label: 'Missed' },
                { id: 'skipped', label: 'Skipped' },
              ] as const
            ).map((f) => {
              const count =
                f.id === 'all'
                  ? blackLedger.length
                  : blackLedger.filter((b) => b.category === f.id).length;
              const active = ledgerFilter === f.id;
              return (
                <Pressable
                  key={f.id}
                  onPress={() => setLedgerFilter(f.id)}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                >
                  <Text style={[styles.filterPillTxt, active && styles.filterPillTxtActive]}>
                    {f.label} ({count})
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {filteredLedger.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                Zero NPA debt in this bucket. Trap errors, slow rights, missed items, and skips auto-log here for 1-tap clearance.
              </Text>
            </View>
          ) : (
            <View style={styles.stack}>
              {filteredLedger.slice(0, 12).map((item) => {
                const cardInfo = getCardExplanationByKey(item.cardKey);
                const resolvedExplanation = cardInfo?.explanation ?? item.reasonText;
                const resolvedTrapTag =
                  item.lastTrapTag ?? cardInfo?.trapTag ?? null;
                const badgeStyle =
                  item.category === 'trap'
                    ? { bg: Colors.crimsonLight, fg: Colors.crimson, label: 'TRAP ERROR' }
                    : item.category === 'slow'
                    ? { bg: Colors.reserveGoldLight, fg: '#92400E', label: 'SLOW RIGHT' }
                    : item.category === 'skipped'
                    ? { bg: '#FFF7ED', fg: '#9A3412', label: 'SKIPPED' }
                    : { bg: Colors.crimsonLight, fg: '#991B1B', label: 'MISSED' };
                return (
                  <View key={item.cardKey} style={styles.ledgerCard}>
                    <View style={styles.weakTop}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.weakLabel}>{item.label}</Text>
                        <Text style={styles.weakMeta}>
                          {item.topicLabel} • {item.subtopic}
                        </Text>
                      </View>
                      <View style={[styles.ledgerCatPill, { backgroundColor: badgeStyle.bg }]}>
                        <Text style={[styles.ledgerCatTxt, { color: badgeStyle.fg }]}>
                          {badgeStyle.label}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.ledgerBottomRow}>
                      <Text style={[styles.weakReason, { flex: 1 }]}>{item.reasonText}</Text>
                      <Text style={styles.ledgerTimeTxt}>
                        {(item.avgResponseMs / 1000).toFixed(1)}s / {(item.targetMs / 1000).toFixed(0)}s
                      </Text>
                    </View>
                    <ConceptVisualDiagram
                      topicId={item.topicId}
                      trapTag={resolvedTrapTag}
                      subtopic={cardInfo?.subtopic ?? item.subtopic}
                      cardId={item.cardKey}
                      questionKey={item.cardKey}
                      prompt={cardInfo?.prompt}
                      variant={
                        item.category === 'skipped' || item.category === 'slow'
                          ? 'skipped'
                          : 'wrong'
                      }
                      compact
                      hideImage
                    />
                    <SimpleExplanationCard
                      topicId={item.topicId}
                      rawExplanation={resolvedExplanation}
                      correctOption={cardInfo?.correctOption}
                      trapTag={resolvedTrapTag}
                      subtopic={cardInfo?.subtopic ?? item.subtopic}
                      questionKey={item.cardKey}
                      cardId={item.cardKey}
                      prompt={cardInfo?.prompt}
                      mode={item.category === 'skipped' ? 'skipped' : 'wrong'}
                      compact
                    />
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* Weakest Specific Cards / Concepts */}
        <View style={styles.section}>
          <View style={styles.sectionHeadBetween}>
            <View style={styles.sectionHead}>
              <AlertCircle size={15} color={Colors.reserveGold} strokeWidth={2.6} />
              <Text style={styles.sectionTitle}>WEAKEST CONCEPTS & CARDS</Text>
            </View>
            {weakItems.length > 0 ? (
              <Pressable
                onPress={() => startDrill('weakness_drill', null, 5)}
                style={styles.drillMiniBtn}
              >
                <Text style={styles.drillMiniText}>RESCUE 5 Qs</Text>
              </Pressable>
            ) : null}
          </View>

          {weakItems.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                No weak items flagged yet. Misses, skips, slow recalls, or starred cards appear here automatically.
              </Text>
            </View>
          ) : (
            <View style={styles.stack}>
              {weakItems.map((item) => (
                <View key={item.cardKey} style={styles.weakCard}>
                  <View style={styles.weakTop}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.weakLabel}>{item.label}</Text>
                      <Text style={styles.weakMeta}>
                        {item.topicLabel} • {item.subtopic}
                      </Text>
                    </View>
                    <View style={styles.weakRight}>
                      {item.isPinned ? (
                        <Star size={14} color={Colors.reserveGold} fill={Colors.reserveGoldBright} />
                      ) : null}
                      <View style={styles.weakScoreBadge}>
                        <Text style={styles.weakScoreText}>
                          {item.attempts > 0 ? `${item.accuracyPct}%` : 'PINNED'}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Text style={styles.weakReason}>{item.reasonText}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* All 18 Topics Mastery Map */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <BarChart3 size={15} color={Colors.navyDeep} strokeWidth={2.6} />
            <Text style={styles.sectionTitle}>
              ALL {topics.length} TOPICS (QUANT & REASONING)
            </Text>
          </View>
          <View style={styles.stack}>
            {topics.map((t) => {
              const b = bandBadge(t.band);
              return (
                <View key={t.topicId} style={styles.topicCard}>
                  <View style={styles.topicTopRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.topicTitle}>{t.shortLabel}</Text>
                      <Text style={styles.topicStats}>
                        {t.attempts > 0
                          ? `${t.accuracyPct}% acc • ${(t.avgResponseMs / 1000).toFixed(1)}s avg • ${t.attempts} Qs`
                          : 'Not practiced yet'}
                        {t.pinnedCount > 0 ? ` • ${t.pinnedCount} starred` : ''}
                      </Text>
                    </View>
                    <View style={[styles.bandPill, { backgroundColor: b.bg }]}>
                      <Text style={[styles.bandText, { color: b.fg }]}>
                        {t.attempts > 0 ? `${t.masteryScore} • ${b.label}` : b.label}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          width: `${t.attempts > 0 ? Math.max(6, t.masteryScore) : 0}%`,
                          backgroundColor: b.bar,
                        },
                      ]}
                    />
                  </View>

                  {t.subtopics.length > 0 ? (
                    <View style={styles.subChipRow}>
                      {t.subtopics.map((st) => {
                        const sb = bandBadge(st.band);
                        return (
                          <View
                            key={st.subtopic}
                            style={[styles.subChip, { backgroundColor: sb.bg }]}
                          >
                            <Text style={[styles.subChipText, { color: sb.fg }]}>
                              {st.subtopic}: {st.accuracyPct}% ({st.attempts})
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  ) : null}

                  <Pressable
                    onPress={() => startDrill('topic_drill', t.topicId, 5)}
                    style={styles.topicDrillBtn}
                  >
                    <Text style={styles.topicDrillBtnText}>DRILL 5 QUESTIONS →</Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        </View>
          </>
        ) : null}

        {/* Daily History Trend (shown in Charts tab) */}
        {labTab === 'charts' && dailyHistory.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>RECENT DAILY & DRILL HISTORY</Text>
            <View style={styles.historyCard}>
              {dailyHistory.map((h, idx) => (
                <View
                  key={`${h.questDate}-${h.mode}-${idx}`}
                  style={[styles.histRow, idx > 0 && styles.histRowBorder]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.histDate}>
                      {h.questDate} •{' '}
                      {h.mode === 'daily'
                        ? 'Daily Quest'
                        : h.mode === 'weakness_drill'
                        ? 'Rescue Drill'
                        : 'Topic Drill'}
                    </Text>
                    <Text style={styles.histSub}>
                      {h.correctCount}/{h.totalQuestions} right •{' '}
                      {h.avgResponseMs ? `${(h.avgResponseMs / 1000).toFixed(1)}s avg` : '—'} • +
                      {h.xpEarned} XP
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.histAccBadge,
                      {
                        backgroundColor:
                          h.accuracyPct >= track.cutoffPct
                            ? Colors.emeraldLight
                            : h.accuracyPct >= 55
                            ? Colors.reserveGoldLight
                            : Colors.crimsonLight,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.histAccText,
                        {
                          color:
                            h.accuracyPct >= track.cutoffPct
                              ? Colors.emerald
                              : h.accuracyPct >= 55
                              ? '#92400E'
                              : Colors.crimson,
                        },
                      ]}
                    >
                      {h.accuracyPct}%
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {/* Personal Preferences (shown in Topper tab) */}
        {labTab === 'topper' ? (
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Settings size={15} color={Colors.navyDeep} strokeWidth={2.5} />
            <Text style={styles.sectionTitle}>EXAM PREFERENCES</Text>
          </View>

          <View style={styles.settingsCard}>
            {savedNotice ? (
              <View style={styles.noticePill}>
                <Check size={14} color={Colors.emerald} strokeWidth={3} />
                <Text style={styles.noticeText}>{savedNotice}</Text>
              </View>
            ) : null}

            <Text style={styles.fieldLabel}>TARGET EXAM FOCUS</Text>
            <View style={styles.examWrap}>
              {EXAM_TRACKS.map((ex) => {
                const active = examFocus === ex.id;
                return (
                  <Pressable
                    key={ex.id}
                    disabled={savingProfile}
                    onPress={() => handleExamFocusChange(ex.id)}
                    style={[styles.goalPillInline, active && styles.goalPillActive]}
                  >
                    <Text style={[styles.goalText, active && styles.goalTextActive]}>
                      {ex.shortLabel}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>DAILY QUESTION GOAL</Text>
            <View style={styles.goalRow}>
              {([5, 10, 15] as const).map((g) => {
                const active = (player?.dailyGoal ?? 10) === g;
                return (
                  <Pressable
                    key={g}
                    disabled={savingProfile}
                    onPress={() => handleGoalChange(g)}
                    style={[styles.goalPill, active && styles.goalPillActive]}
                  >
                    <Text style={[styles.goalText, active && styles.goalTextActive]}>
                      {g} Qs / day
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>YOUR NAME</Text>
            <View style={styles.inputRow}>
              <TextInput
                value={nameInput}
                onChangeText={setNameInput}
                placeholder="Your name"
                style={styles.input}
                maxLength={32}
              />
              <Pressable
                disabled={savingProfile}
                onPress={handleSaveName}
                style={styles.inlineBtn}
              >
                <Text style={styles.inlineBtnText}>SAVE</Text>
              </Pressable>
            </View>

            <Text style={styles.fieldLabel}>
              CROSS-DEVICE SYNC CODE ({syncState === 'synced' ? 'SYNCED' : syncState.toUpperCase()}
              {pendingQueueCount > 0 ? ` · ${pendingQueueCount} pending` : ''})
            </Text>
            <View style={styles.syncRow}>
              <View style={[styles.syncCodeBox, { flex: 1 }]}>
                <Text selectable style={styles.syncCodeText}>
                  {player?.syncCode ?? 'Loading…'}
                </Text>
              </View>
              <Pressable onPress={handleShareSyncCode} style={styles.inlineBtn}>
                <Share2 size={14} color={Colors.reserveGoldBright} />
              </Pressable>
            </View>
            <Text style={styles.syncHint}>
              {lastSyncedAt
                ? `Last synced ${new Date(lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Enter this code on the website (Analytics → Account & Sync Code) or paste the website’s code below.`
                : 'Enter this same Sync Code on both phone and website to sync reads, notes, GA, Quant & Reasoning.'}
            </Text>

            <View style={styles.inputRow}>
              <TextInput
                value={syncCodeInput}
                onChangeText={setSyncCodeInput}
                placeholder="Paste website Sync Code (QF-…)"
                autoCapitalize="characters"
                style={styles.input}
              />
              <Pressable
                disabled={linking}
                onPress={handleLinkSyncCode}
                style={[styles.inlineBtn, { flexDirection: 'row', gap: 5 }]}
              >
                <Link2 size={13} color={Colors.reserveGoldBright} />
                <Text style={styles.inlineBtnText}>{linking ? '…' : 'LINK'}</Text>
              </Pressable>
            </View>
          </View>
        </View>
        ) : null}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

export default React.memo(WeaknessLabScreen);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  centerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 14,
    backgroundColor: Colors.slateCanvas,
  },
  loadingText: {
    color: Colors.slateMuted,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    backgroundColor: Colors.navyDeep,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  headerBrandIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'rgba(245,183,0,0.45)',
  },
  h1: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  sub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 1,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  refreshText: {
    color: Colors.reserveGoldBright,
    fontSize: 10,
    fontWeight: '900',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 18,
  },
  heroCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 20,
    padding: 16,
    gap: 14,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroLabel: {
    color: Colors.navyMid,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  heroDesc: {
    color: Colors.slateText,
    fontSize: 12.5,
    fontWeight: '700',
    lineHeight: 17,
  },
  miniBadgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  miniBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  miniBadgeText: {
    color: Colors.navyDeep,
    fontSize: 10.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  section: {
    gap: 10,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionHeadBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitle: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  stack: {
    gap: 10,
  },
  actionCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 14,
    gap: 8,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  actionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  prioPill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  prioText: {
    fontSize: 9.5,
    fontWeight: '900',
  },
  actionTitle: {
    color: Colors.slateText,
    fontSize: 14.5,
    fontWeight: '900',
    flex: 1,
  },
  actionDetail: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  trapCard: {
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    borderRadius: 14,
    padding: 12,
    gap: 4,
  },
  trapTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  trapTitle: {
    color: '#991B1B',
    fontSize: 13.5,
    fontWeight: '900',
    flex: 1,
  },
  errCountPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  errCountText: {
    color: Colors.crimson,
    fontSize: 10.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  trapDesc: {
    color: '#7F1D1D',
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  drillMiniBtn: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  drillMiniText: {
    color: '#92400E',
    fontSize: 10.5,
    fontWeight: '900',
  },
  emptyBox: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 14,
  },
  emptyText: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  weakCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 12,
    gap: 4,
  },
  weakTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  weakLabel: {
    color: Colors.slateText,
    fontSize: 14,
    fontWeight: '900',
  },
  weakMeta: {
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '700',
  },
  weakRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  weakScoreBadge: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  weakScoreText: {
    color: '#92400E',
    fontSize: 11,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  weakReason: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '700',
  },
  topicCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 13,
    gap: 8,
  },
  topicTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topicTitle: {
    color: Colors.navyDeep,
    fontSize: 14,
    fontWeight: '900',
  },
  topicStats: {
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  bandPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  bandText: {
    fontSize: 10,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  barTrack: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  subChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  subChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  subChipText: {
    fontSize: 10.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  topicDrillBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 3,
  },
  topicDrillBtnText: {
    color: Colors.navyMid,
    fontSize: 11,
    fontWeight: '900',
  },
  historyCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    paddingHorizontal: 14,
  },
  histRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    gap: 10,
  },
  histRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
  },
  histDate: {
    color: Colors.slateText,
    fontSize: 13,
    fontWeight: '800',
  },
  histSub: {
    color: Colors.slateDim,
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  histAccBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  histAccText: {
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  settingsCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  noticePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.emeraldLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  noticeText: {
    color: Colors.emerald,
    fontSize: 12,
    fontWeight: '800',
  },
  fieldLabel: {
    color: Colors.slateDim,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.6,
    marginTop: 2,
  },
  examWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  goalRow: {
    flexDirection: 'row',
    gap: 8,
  },
  goalPill: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  goalPillInline: {
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 11,
    alignItems: 'center',
  },
  goalPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  goalText: {
    color: Colors.slateMuted,
    fontSize: 12,
    fontWeight: '800',
  },
  goalTextActive: {
    color: Colors.reserveGoldBright,
    fontWeight: '900',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.slateText,
  },
  inlineBtn: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inlineBtnText: {
    color: Colors.reserveGoldBright,
    fontSize: 11.5,
    fontWeight: '900',
  },
  syncCodeBox: {
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  syncCodeText: {
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cadreStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: Colors.navyDeep,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  cadreLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  cadreTitle: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '900',
  },
  cadreSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 10.5,
    fontWeight: '600',
    marginTop: 1,
    fontVariant: ['tabular-nums'],
  },
  eloPill: {
    backgroundColor: 'rgba(245,183,0,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.45)',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
    alignItems: 'center',
  },
  eloPillLabel: {
    color: Colors.reserveGoldBright,
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  eloPillVal: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  kpiBoxActive: {
    borderColor: Colors.navyMid,
    backgroundColor: Colors.navyTint,
  },
  kpiHint: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '600',
    textAlign: 'center',
  },
  infoPopover: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderLeftWidth: 3.5,
    borderLeftColor: Colors.navyMid,
    borderRadius: 10,
    padding: 11,
    gap: 4,
  },
  tabDescBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 10,
    gap: 3,
  },
  infoPopHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoPopTitle: {
    flex: 1,
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '800',
  },
  infoPopFormula: {
    color: Colors.navyMid,
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  infoPopBody: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 17.5,
  },
  infoPopTarget: {
    color: '#065F46',
    fontSize: 11.5,
    fontWeight: '700',
    marginTop: 1,
  },
  kpiStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  kpiBox: {
    minWidth: '30%',
    flexGrow: 1,
    flexBasis: '30%',
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 11,
    paddingVertical: 9,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  kpiVal: {
    color: Colors.navyDeep,
    fontSize: 15,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  kpiLbl: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '800',
    marginTop: 2,
    textAlign: 'center',
  },
  secRiskBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  secRiskText: {
    flex: 1,
    color: '#92400E',
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },
  clearDebtBtn: {
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  clearDebtTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  filterPillRow: {
    gap: 6,
  },
  filterPill: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  filterPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  filterPillTxt: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  filterPillTxtActive: {
    color: Colors.reserveGoldBright,
    fontWeight: '900',
  },
  ledgerCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  ledgerCatPill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  ledgerCatTxt: {
    fontSize: 9.5,
    fontWeight: '900',
  },
  ledgerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ledgerTimeTxt: {
    color: Colors.navyMid,
    fontSize: 10.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  segmentBar: {
    flexDirection: 'row',
    backgroundColor: '#E5ECF4',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 10,
  },
  segmentBtnActive: {
    backgroundColor: Colors.navyDeep,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentTxt: {
    color: Colors.navyMid,
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  segmentTxtActive: {
    color: Colors.reserveGoldBright,
    fontWeight: '900',
  },
  secCardRow: {
    flexDirection: 'row',
    gap: 8,
  },
  secMiniCard: {
    flex: 1,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 10,
    gap: 3,
  },
  secMiniTag: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
    color: Colors.navyMid,
  },
  secMiniScore: {
    fontSize: 19,
    fontWeight: '900',
    color: Colors.slateText,
    fontVariant: ['tabular-nums'],
  },
  secMiniMeta: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  syncHint: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.slateMuted,
    lineHeight: 16,
  },
});
