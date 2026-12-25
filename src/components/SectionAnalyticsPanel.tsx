import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  AlertCircle,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Flame,
  Play,
  ShieldAlert,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react-native';
import type { GaMockRecord, GaPillarId } from '../../shared/gaTypes';
import type {
  GaSectionAnalyticsDTO,
  MasteryBand,
  SectionAnalyticsDTO,
} from '../../shared/types';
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

export function QrSectionAnalyticsPanel({
  section,
  onDrillTopic,
}: {
  section: SectionAnalyticsDTO;
  onDrillTopic: (topicId: string) => void;
}) {
  const accent = section.id === 'reasoning' ? '#6D28D9' : Colors.navyDeep;
  return (
    <View style={styles.wrap}>
      <View style={styles.kpiCard}>
        <View style={styles.cardTitleRow}>
          <Text style={[styles.eyebrow, { color: accent }]}>{section.label.toUpperCase()}</Text>
          <Text style={styles.chapterChip}>
            {section.chaptersReadCount}/{section.chaptersTotalCount} ch read
          </Text>
        </View>
        <View style={styles.kpiGrid}>
          <View style={[styles.kpiCell, styles.kpiCellDark, { backgroundColor: accent }]}>
            <Text style={styles.kpiDarkVal}>{section.readinessScore}%</Text>
            <Text style={styles.kpiDarkLbl}>Mastery</Text>
          </View>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>{section.overallAccuracyPct}%</Text>
            <Text style={styles.kpiLbl}>Accuracy</Text>
          </View>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>
              {section.netMarks >= 0 ? `+${section.netMarks.toFixed(1)}` : section.netMarks.toFixed(1)}
            </Text>
            <Text style={styles.kpiLbl}>Net Marks</Text>
          </View>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>
              {section.attemptedCount > 0 ? `${(section.avgResponseMs / 1000).toFixed(1)}s` : '—'}
            </Text>
            <Text style={styles.kpiLbl}>Avg Pace</Text>
          </View>
        </View>
        <Text style={styles.subLine}>
          {section.totalCorrect} right · {section.totalWrong} wrong · {section.skippedCount} skipped ·
          NESR {section.nesrScore} · {section.testedTopicsCount}/{section.totalTopicsCount} topics
        </Text>
      </View>

      {section.actionPlan.length > 0 ? (
        <View style={styles.block}>
          <View style={styles.secHead}>
            <TrendingUp size={14} color={accent} strokeWidth={2.5} />
            <Text style={styles.secTitle}>NEXT {section.shortLabel.toUpperCase()} MOVES</Text>
          </View>
          {section.actionPlan.map((act) => (
            <View key={act.id} style={styles.actionCard}>
              <Text style={styles.actionTitle}>{act.title}</Text>
              <Text style={styles.actionDetail}>{act.detail}</Text>
              <Pressable
                onPress={() => onDrillTopic(act.topicId)}
                style={[styles.drillBtn, { backgroundColor: accent }]}
              >
                <Zap size={13} color={Colors.reserveGoldBright} fill={Colors.reserveGoldBright} />
                <Text style={styles.drillBtnTxt}>{act.actionLabel}</Text>
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}

      {section.trapPatterns.length > 0 ? (
        <View style={styles.block}>
          <View style={styles.secHead}>
            <ShieldAlert size={14} color={Colors.crimson} strokeWidth={2.5} />
            <Text style={styles.secTitle}>{section.shortLabel.toUpperCase()} TRAPS</Text>
          </View>
          {section.trapPatterns.map((t) => (
            <View key={t.trapTag} style={styles.trapCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.trapTitle}>{t.title}</Text>
                <View style={styles.countPill}>
                  <Text style={styles.countPillTxt}>{t.errorCount}×</Text>
                </View>
              </View>
              <Text style={styles.trapDesc}>{t.description}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={styles.block}>
        <View style={styles.secHead}>
          <BookOpen size={14} color={accent} strokeWidth={2.5} />
          <Text style={styles.secTitle}>{section.shortLabel.toUpperCase()} TOPICS</Text>
        </View>
        {section.topics.map((t) => {
          const b = bandBadge(t.band);
          return (
            <View key={`${section.id}-${t.topicId}`} style={styles.topicCard}>
              <View style={styles.rowBetween}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.topicTitle}>{t.shortLabel}</Text>
                  <Text style={styles.topicSub}>
                    {t.attempts > 0
                      ? `${t.accuracyPct}% acc · ${(t.avgResponseMs / 1000).toFixed(1)}s · ${t.attempts} Qs`
                      : 'Not practiced yet'}
                  </Text>
                </View>
                <View style={[styles.bandPill, { backgroundColor: b.bg }]}>
                  <Text style={[styles.bandTxt, { color: b.fg }]}>
                    {t.attempts > 0 ? `${t.masteryScore} · ${b.label}` : b.label}
                  </Text>
                </View>
              </View>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${t.attempts > 0 ? Math.max(5, t.masteryScore) : 0}%`, backgroundColor: b.bar },
                  ]}
                />
              </View>
              {t.subtopics.length > 0 ? (
                <View style={styles.chipRow}>
                  {t.subtopics.map((st) => {
                    const sb = bandBadge(st.band);
                    return (
                      <View key={st.subtopic} style={[styles.subChip, { backgroundColor: sb.bg }]}>
                        <Text style={[styles.subChipTxt, { color: sb.fg }]}>
                          {st.subtopic}: {st.accuracyPct}%
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ) : null}
              <Pressable onPress={() => onDrillTopic(t.topicId)} style={styles.topicDrillBtn}>
                <Text style={styles.topicDrillTxt}>DRILL 5 QUESTIONS →</Text>
              </Pressable>
            </View>
          );
        })}
      </View>

      {section.dailyHistory.length > 0 ? (
        <View style={styles.block}>
          <Text style={styles.secTitle}>RECENT {section.shortLabel.toUpperCase()} DAYS</Text>
          <View style={styles.listCard}>
            {section.dailyHistory.slice(0, 8).map((h, i) => (
              <View key={`${section.id}-${h.questDate}`} style={[styles.histRow, i > 0 && styles.histBorder]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.histDate}>{h.questDate}</Text>
                  <Text style={styles.histSub}>
                    {h.correctCount}/{h.totalQuestions} right · {(h.avgResponseMs / 1000).toFixed(1)}s avg
                  </Text>
                </View>
                <Text style={styles.histAcc}>{h.accuracyPct}%</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}

export function GaSectionAnalyticsPanel({
  ga,
  onStartGaDrill,
}: {
  ga: GaSectionAnalyticsDTO;
  onStartGaDrill: (mode: GaMockRecord['mode'], pillarId?: GaPillarId) => void;
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.kpiCard}>
        <View style={styles.cardTitleRow}>
          <Text style={[styles.eyebrow, { color: Colors.emerald }]}>GENERAL AWARENESS (SYNCED)</Text>
          <View style={styles.streakPill}>
            <Flame size={11} color={Colors.reserveGold} fill={Colors.reserveGoldBright} />
            <Text style={styles.streakPillTxt}>{ga.gaStreak}d GA</Text>
          </View>
        </View>
        <View style={styles.kpiGrid}>
          <View style={[styles.kpiCell, styles.kpiCellDark, { backgroundColor: Colors.emerald }]}>
            <Text style={styles.kpiDarkVal}>{ga.readinessPct}%</Text>
            <Text style={styles.kpiDarkLbl}>Ready</Text>
          </View>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>
              {ga.capsulesRead}/{ga.capsulesTotal}
            </Text>
            <Text style={styles.kpiLbl}>Notes Read</Text>
          </View>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>{ga.accuracyPct}%</Text>
            <Text style={styles.kpiLbl}>Accuracy</Text>
          </View>
          <View style={styles.kpiCell}>
            <Text style={styles.kpiVal}>
              {ga.netMarks >= 0 ? `+${ga.netMarks.toFixed(1)}` : ga.netMarks.toFixed(1)}
            </Text>
            <Text style={styles.kpiLbl}>Net (−⅓)</Text>
          </View>
        </View>
        <Text style={styles.subLine}>
          {ga.correctCount}/{ga.questionsAttempted} Qs tried · {ga.dueSrsCount} SRS due ·{' '}
          {ga.bookmarkedCapsulesCount} saved · {ga.notesCount} notes
        </Text>
        <View style={styles.gaCtaRow}>
          <Pressable
            onPress={() => onStartGaDrill('srs')}
            style={[styles.drillBtn, { flex: 1, backgroundColor: Colors.navyDeep }]}
          >
            <CalendarClock size={13} color={Colors.reserveGoldBright} />
            <Text style={styles.drillBtnTxt}>SRS ({ga.dueSrsCount})</Text>
          </Pressable>
          <Pressable
            onPress={() => onStartGaDrill('full-mock')}
            style={[styles.drillBtn, { flex: 1, backgroundColor: Colors.emerald }]}
          >
            <Play size={13} color="#FFFFFF" fill="#FFFFFF" />
            <Text style={[styles.drillBtnTxt, { color: '#FFFFFF' }]}>50Q Mock</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.block}>
        <View style={styles.secHead}>
          <CheckCircle2 size={14} color={Colors.emerald} strokeWidth={2.5} />
          <Text style={styles.secTitle}>8-PILLAR GA BREAKDOWN</Text>
        </View>
        <View style={styles.pillarGrid}>
          {ga.pillars.map((p) => (
            <Pressable
              key={p.pillarId}
              onPress={() => onStartGaDrill('pillar', p.pillarId)}
              style={styles.gaPillarCard}
            >
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 }}>
                  <View style={[styles.dot, { backgroundColor: p.color }]} />
                  <Text style={styles.gaPillarTitle} numberOfLines={1}>
                    {p.shortLabel}
                  </Text>
                </View>
                <Text style={styles.gaPillarPct}>{p.readinessPct}%</Text>
              </View>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${Math.max(4, p.readinessPct)}%`, backgroundColor: p.color },
                  ]}
                />
              </View>
              <Text style={styles.gaPillarMeta}>
                {p.capsulesRead}/{p.capsulesTotal} notes · {p.questionsAttempted}/{p.questionsTotal} Qs ·{' '}
                {p.accuracyPct}% acc
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {ga.formats.length > 0 ? (
        <View style={styles.block}>
          <View style={styles.secHead}>
            <AlertCircle size={14} color={Colors.navyDeep} strokeWidth={2.5} />
            <Text style={styles.secTitle}>ACCURACY BY QUESTION FORMAT</Text>
          </View>
          <View style={styles.listCard}>
            {ga.formats.map((f, idx) => (
              <View key={f.format} style={[styles.fmtRow, idx > 0 && styles.histBorder]}>
                <View style={styles.rowBetween}>
                  <Text style={styles.topicTitle}>{f.label}</Text>
                  <Text style={styles.topicSub}>
                    {f.accuracyPct}% ({f.correct}/{f.attempted})
                  </Text>
                </View>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${Math.max(4, f.accuracyPct)}%`,
                        backgroundColor: f.accuracyPct >= 70 ? Colors.emerald : Colors.reserveGoldBright,
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {ga.recentMocks.length > 0 ? (
        <View style={styles.block}>
          <View style={styles.secHead}>
            <Trophy size={14} color={Colors.reserveGold} strokeWidth={2.5} />
            <Text style={styles.secTitle}>RECENT GA RUNS</Text>
          </View>
          <View style={styles.listCard}>
            {ga.recentMocks.slice(0, 8).map((m, idx) => (
              <View key={m.id} style={[styles.histRow, idx > 0 && styles.histBorder]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.histDate}>{m.title}</Text>
                  <Text style={styles.histSub}>
                    {m.date} · {m.correct}✓ {m.wrong}✗ {m.skipped}— · {m.accuracyPct}% acc
                  </Text>
                </View>
                <Text style={styles.histAcc}>
                  {m.netMarks}/{m.total}
                </Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 14 },
  kpiCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 18,
    padding: 14,
    gap: 10,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  chapterChip: {
    fontSize: 10.5,
    fontWeight: '800',
    color: Colors.navyMid,
    backgroundColor: Colors.navyTint,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.reserveGoldLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  streakPillTxt: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#92400E',
  },
  kpiGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  kpiCell: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 5,
    alignItems: 'center',
    gap: 2,
  },
  kpiCellDark: {
    borderWidth: 0,
  },
  kpiVal: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.slateText,
    fontVariant: ['tabular-nums'],
  },
  kpiLbl: {
    fontSize: 9.5,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  kpiDarkVal: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
    fontVariant: ['tabular-nums'],
  },
  kpiDarkLbl: {
    fontSize: 9.5,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.82)',
  },
  subLine: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.slateMuted,
  },
  gaCtaRow: {
    flexDirection: 'row',
    gap: 8,
  },
  block: { gap: 8 },
  secHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  secTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
    color: Colors.navyDeep,
  },
  actionCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  actionTitle: { fontSize: 13.5, fontWeight: '900', color: Colors.slateText },
  actionDetail: { fontSize: 12, fontWeight: '600', color: Colors.slateMuted, lineHeight: 17 },
  drillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  drillBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 11.5,
    fontWeight: '900',
  },
  trapCard: {
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    borderRadius: 13,
    padding: 11,
    gap: 4,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  trapTitle: { fontSize: 13, fontWeight: '900', color: '#991B1B', flex: 1 },
  countPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  countPillTxt: { fontSize: 10.5, fontWeight: '900', color: Colors.crimson },
  trapDesc: { fontSize: 11.5, fontWeight: '600', color: '#7F1D1D', lineHeight: 16 },
  topicCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 12,
    gap: 7,
  },
  topicTitle: { fontSize: 13.5, fontWeight: '900', color: Colors.slateText },
  topicSub: { fontSize: 11.5, fontWeight: '600', color: Colors.slateMuted },
  bandPill: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: Radii.pill },
  bandTxt: { fontSize: 9.5, fontWeight: '900' },
  barTrack: {
    height: 7,
    backgroundColor: '#E5ECF4',
    borderRadius: 99,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 99 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  subChip: { paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  subChipTxt: { fontSize: 10, fontWeight: '800' },
  topicDrillBtn: { paddingTop: 2 },
  topicDrillTxt: { fontSize: 11, fontWeight: '900', color: Colors.navyMid },
  pillarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  gaPillarCard: {
    width: '48.5%',
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 13,
    padding: 10,
    gap: 6,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  gaPillarTitle: { fontSize: 12.5, fontWeight: '900', color: Colors.slateText, flex: 1 },
  gaPillarPct: { fontSize: 12.5, fontWeight: '900', color: Colors.navyDeep, fontVariant: ['tabular-nums'] },
  gaPillarMeta: { fontSize: 10.5, fontWeight: '600', color: Colors.slateMuted },
  listCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  fmtRow: { paddingVertical: 10, gap: 6 },
  histRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 8 },
  histBorder: { borderTopWidth: 1, borderTopColor: Colors.slateBorder },
  histDate: { fontSize: 12.5, fontWeight: '800', color: Colors.slateText },
  histSub: { fontSize: 11, fontWeight: '600', color: Colors.slateMuted, marginTop: 1 },
  histAcc: { fontSize: 13, fontWeight: '900', color: Colors.navyDeep, fontVariant: ['tabular-nums'] },
});
