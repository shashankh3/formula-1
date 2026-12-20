import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Award, Target, TrendingUp, Zap } from 'lucide-react-native';
import { AnalyticsResponseDTO } from '../../shared/types';
import { Colors, Radii } from '../theme/colors';

interface Props {
  benchmark: AnalyticsResponseDTO['topperBenchmark'];
  overview: AnalyticsResponseDTO['overview'];
  onCloseGap: (topicId: string) => void;
}

function TopperBenchmarkCard({ benchmark, overview, onCloseGap }: Props) {
  const penaltyTxt = overview.negativePenalty <= 0.26 ? '−¼' : '−⅓';

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headRow}>
        <View style={styles.headIcon}>
          <Award size={16} color={Colors.reserveGoldBright} strokeWidth={2.5} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>You vs {benchmark.trackLabel}</Text>
          <Text style={styles.sub} numberOfLines={2}>
            {benchmark.referenceNote}
          </Text>
        </View>
        <View
          style={[
            styles.pctPill,
            benchmark.isCalibrating ? styles.pctPillCal : styles.pctPillLive,
          ]}
        >
          <Text
            style={[
              styles.pctPillTxt,
              { color: benchmark.isCalibrating ? '#92400E' : Colors.navyDeep },
            ]}
          >
            {benchmark.percentileLabel}
          </Text>
        </View>
      </View>

      {/* Executive Verdict */}
      <View style={styles.verdictBox}>
        <Text style={styles.verdictTag}>EXECUTIVE DIAGNOSTIC VERDICT</Text>
        <Text style={styles.verdictTxt}>{benchmark.executiveVerdict}</Text>
      </View>

      {/* Marks Leakage Audit */}
      <View style={styles.leakGrid}>
        <View style={[styles.leakCell, { backgroundColor: Colors.emeraldLight, borderColor: Colors.emeraldBorder }]}>
          <Text style={[styles.leakVal, { color: '#065F46' }]}>+{overview.totalCorrect}</Text>
          <Text style={styles.leakLbl}>RIGHT (+1)</Text>
        </View>
        <View style={[styles.leakCell, { backgroundColor: Colors.crimsonLight, borderColor: Colors.crimsonBorder }]}>
          <Text style={[styles.leakVal, { color: Colors.crimson }]}>−{overview.marksLostToNegatives}</Text>
          <Text style={styles.leakLbl}>WRONG ({overview.totalWrong}×{penaltyTxt})</Text>
        </View>
        <View style={[styles.leakCell, { backgroundColor: Colors.reserveGoldLight, borderColor: Colors.reserveGoldBorder }]}>
          <Text style={[styles.leakVal, { color: '#92400E' }]}>{overview.skippedCount}</Text>
          <Text style={styles.leakLbl}>SMART SKIPS (0)</Text>
        </View>
        <View style={[styles.leakCell, { backgroundColor: Colors.navyTint, borderColor: '#C7D6EA' }]}>
          <Text style={[styles.leakVal, { color: Colors.navyDeep }]}>
            {overview.netMarks >= 0 ? `+${overview.netMarks}` : overview.netMarks}
          </Text>
          <Text style={styles.leakLbl}>NET SCORE</Text>
        </View>
      </View>

      {/* Head-to-Head KPI Table */}
      <View style={styles.table}>
        <View style={styles.tHeader}>
          <Text style={[styles.tHeadTxt, { flex: 1.45 }]}>METRIC</Text>
          <Text style={[styles.tHeadTxt, { flex: 0.72, textAlign: 'right' }]}>YOU</Text>
          <Text style={[styles.tHeadTxt, { flex: 0.78, textAlign: 'right' }]}>TOPPER</Text>
          <Text style={[styles.tHeadTxt, { flex: 0.75, textAlign: 'right' }]}>DELTA</Text>
        </View>
        {benchmark.metrics.map((m, idx) => {
          const fg =
            m.status === 'ahead'
              ? Colors.emerald
              : m.status === 'close'
              ? '#92400E'
              : Colors.crimson;
          return (
            <View key={m.id} style={[styles.tRow, idx > 0 && styles.tRowBorder]}>
              <View style={{ flex: 1.45 }}>
                <Text style={styles.mLabel}>{m.label}</Text>
                {m.note ? <Text style={styles.mNote}>{m.note}</Text> : null}
              </View>
              <Text style={[styles.mValYou, { flex: 0.72 }]}>{m.youDisplay}</Text>
              <Text style={[styles.mValTop, { flex: 0.78 }]}>{m.topperDisplay}</Text>
              <Text style={[styles.mValDelta, { flex: 0.75, color: fg }]}>{m.deltaDisplay}</Text>
            </View>
          );
        })}
      </View>

      {/* 6-Pillar Dual-Bar Topper Gap Chart */}
      <View style={styles.pillarSection}>
        <View style={styles.pillarHead}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Target size={13} color={Colors.navyDeep} strokeWidth={2.6} />
            <Text style={styles.pillarHeadTxt}>6-PILLAR GAP (SORTED BY EXAM MARKS ROI)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: Colors.navyDeep }]} />
            <Text style={styles.legendTxt}>You</Text>
            <View style={[styles.dot, { backgroundColor: Colors.reserveGold }]} />
            <Text style={styles.legendTxt}>Topper</Text>
          </View>
        </View>

        <View style={{ gap: 9 }}>
          {benchmark.pillarDeltas.map((p) => {
            const gapColor =
              p.attempts === 0
                ? Colors.slateDim
                : p.gap >= 0
                ? Colors.emerald
                : p.gap >= -12
                ? '#92400E'
                : Colors.crimson;
            return (
              <View key={p.pillarId} style={styles.barItem}>
                <View style={styles.barTop}>
                  <Text style={styles.barName}>
                    {p.label}{' '}
                    <Text style={styles.barWt}>({p.examWeightLabel})</Text>
                  </Text>
                  <Text style={[styles.barGap, { color: gapColor }]}>
                    {p.attempts === 0
                      ? `Untested • ~${p.estMarksRecoverable}m ROI`
                      : `${p.yourScore} vs ${p.topperScore} (${p.gap >= 0 ? '+' : ''}${p.gap})`}
                  </Text>
                </View>
                <View style={styles.dualTrack}>
                  <View
                    style={[
                      styles.topperMarker,
                      { left: `${Math.min(98, Math.max(2, p.topperScore))}%` },
                    ]}
                  />
                  <View
                    style={[
                      styles.youBar,
                      {
                        width: `${p.attempts > 0 ? Math.max(4, Math.min(100, p.yourScore)) : 0}%`,
                        backgroundColor:
                          p.attempts === 0
                            ? '#CBD5E1'
                            : p.gap >= 0
                            ? Colors.emerald
                            : Colors.navyDeep,
                      },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* Highest-ROI Action CTA */}
      {benchmark.biggestGapPillar ? (
        <Pressable
          onPress={() => onCloseGap(benchmark.biggestGapPillar!.topicId)}
          style={({ pressed }) => [styles.ctaBtn, pressed && { opacity: 0.9 }]}
        >
          <Zap size={14} color={Colors.navyDeep} fill={Colors.navyDeep} />
          <Text style={styles.ctaTxt}>
            CLOSE {benchmark.biggestGapPillar.label.toUpperCase()} GAP (~{benchmark.biggestGapPillar.estMarksRecoverable}m ROI)
          </Text>
          <TrendingUp size={14} color={Colors.navyDeep} strokeWidth={2.6} />
        </Pressable>
      ) : null}
    </View>
  );
}

export default React.memo(TopperBenchmarkCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 20,
    padding: 15,
    gap: 12,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  headIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: Colors.navyDeep,
    fontSize: 14,
    fontWeight: '900',
  },
  sub: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '600',
    lineHeight: 14,
    marginTop: 2,
  },
  pctPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  pctPillCal: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
  },
  pctPillLive: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emeraldBorder,
  },
  pctPillTxt: {
    fontSize: 9.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  verdictBox: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 3,
  },
  verdictTag: {
    color: Colors.reserveGoldBright,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  verdictTxt: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  leakGrid: {
    flexDirection: 'row',
    gap: 6,
  },
  leakCell: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 11,
    paddingVertical: 7,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  leakVal: {
    fontSize: 13.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  leakLbl: {
    color: Colors.slateDim,
    fontSize: 8,
    fontWeight: '800',
    marginTop: 1,
    textAlign: 'center',
  },
  table: {
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tHeader: {
    flexDirection: 'row',
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slateBorder,
  },
  tHeadTxt: {
    color: Colors.slateDim,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  tRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },
  tRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#E5ECF4',
  },
  mLabel: {
    color: Colors.slateText,
    fontSize: 11.5,
    fontWeight: '800',
  },
  mNote: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '600',
  },
  mValYou: {
    color: Colors.navyDeep,
    fontSize: 11.5,
    fontWeight: '900',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  mValTop: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  mValDelta: {
    fontSize: 11,
    fontWeight: '900',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  pillarSection: {
    gap: 8,
  },
  pillarHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    flexWrap: 'wrap',
  },
  pillarHeadTxt: {
    color: Colors.navyDeep,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  legendTxt: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '700',
    marginRight: 4,
  },
  barItem: {
    gap: 4,
  },
  barTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
  },
  barName: {
    color: Colors.slateText,
    fontSize: 11.5,
    fontWeight: '800',
    flexShrink: 1,
  },
  barWt: {
    color: Colors.slateDim,
    fontSize: 10,
    fontWeight: '600',
  },
  barGap: {
    fontSize: 10.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  dualTrack: {
    height: 9,
    borderRadius: Radii.pill,
    backgroundColor: '#E2E8F0',
    position: 'relative',
    justifyContent: 'center',
  },
  youBar: {
    height: '100%',
    borderRadius: Radii.pill,
  },
  topperMarker: {
    position: 'absolute',
    width: 3,
    height: 15,
    borderRadius: 2,
    backgroundColor: Colors.reserveGold,
    zIndex: 2,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.reserveGoldBright,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  ctaTxt: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
});
