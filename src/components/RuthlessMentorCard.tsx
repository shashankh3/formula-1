import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AlertTriangle, ArrowRight, Flame, ShieldAlert, Target, Zap } from 'lucide-react-native';
import { MentorReport, MentorSeverity } from '../../shared/ruthlessMentor';
import { Colors } from '../theme/colors';

interface Props {
  report: MentorReport;
  onAction: (topicId: string | null, count: number) => void;
  compact?: boolean;
}

function palette(sev: MentorSeverity) {
  switch (sev) {
    case 'bleeding':
    case 'red_alert':
      return {
        bg: '#FEF2F2',
        border: '#FCA5A5',
        accent: '#B91C1C',
        badgeBg: '#B91C1C',
        badgeFg: '#FFFFFF',
        orderBg: '#FFFFFF',
      };
    case 'below_cutoff':
      return {
        bg: '#FFFBEB',
        border: '#FCD34D',
        accent: '#92400E',
        badgeBg: '#B45309',
        badgeFg: '#FFFFFF',
        orderBg: '#FFFFFF',
      };
    case 'baseline':
      return {
        bg: '#F8FAFC',
        border: '#CBD5E1',
        accent: Colors.navyDeep,
        badgeBg: Colors.navyDeep,
        badgeFg: '#F5B700',
        orderBg: '#FFFFFF',
      };
    default:
      return {
        bg: '#EFF6FF',
        border: '#93C5FD',
        accent: Colors.navyMid,
        badgeBg: Colors.navyDeep,
        badgeFg: '#6EE7B7',
        orderBg: '#FFFFFF',
      };
  }
}

function RuthlessMentorCard({ report, onAction, compact = false }: Props) {
  const p = palette(report.severity);

  if (compact) {
    return (
      <Pressable
        onPress={() => onAction(report.primaryAction.topicId, report.primaryAction.count)}
        style={({ pressed }) => [
          styles.compactCard,
          { backgroundColor: p.bg, borderColor: p.border },
          pressed && { opacity: 0.9 },
        ]}
      >
        <View style={[styles.compactBadge, { backgroundColor: p.badgeBg }]}>
          <Text style={[styles.compactBadgeTxt, { color: p.badgeFg }]}>{report.badge}</Text>
        </View>
        <Text style={styles.compactHeadline}>{report.headline}</Text>
        <Text style={styles.compactTruth} numberOfLines={2}>
          {report.brutalTruth}
        </Text>
        <View style={styles.compactFooter}>
          <Text style={[styles.compactCta, { color: p.accent }]}>
            {report.primaryAction.label}
          </Text>
          <ArrowRight size={14} color={p.accent} strokeWidth={2.5} />
        </View>
      </Pressable>
    );
  }

  return (
    <View style={[styles.card, { backgroundColor: p.bg, borderColor: p.border }]}>
      <View style={styles.topRow}>
        <View style={styles.titleRow}>
          {report.severity === 'red_alert' || report.severity === 'bleeding' ? (
            <ShieldAlert size={16} color={p.accent} strokeWidth={2.6} />
          ) : report.severity === 'push_harder' ? (
            <Flame size={16} color={p.accent} strokeWidth={2.5} />
          ) : (
            <AlertTriangle size={16} color={p.accent} strokeWidth={2.5} />
          )}
          <Text style={[styles.kicker, { color: p.accent }]}>RUTHLESS MENTOR AUDIT</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: p.badgeBg }]}>
          <Text style={[styles.badgeTxt, { color: p.badgeFg }]}>{report.badge}</Text>
        </View>
      </View>

      <Text style={styles.headline}>{report.headline}</Text>
      <Text style={styles.truth}>{report.brutalTruth}</Text>

      {report.leaks.length > 0 ? (
        <View style={styles.leaksWrap}>
          {report.leaks.map((lk, idx) => (
            <View key={`${lk.title}-${idx}`} style={styles.leakRow}>
              <View style={styles.leakTop}>
                <Text style={styles.leakTitle}>{lk.title}</Text>
                <Text style={[styles.leakMetric, { color: p.accent }]}>{lk.metric}</Text>
              </View>
              <Text style={styles.leakDetail}>{lk.detail}</Text>
            </View>
          ))}
        </View>
      ) : null}

      <View style={[styles.ordersBox, { backgroundColor: p.orderBg }]}>
        <Text style={styles.ordersHeading}>NON-NEGOTIABLE ORDERS TODAY</Text>
        {report.dailyOrders.map((order, idx) => (
          <View key={idx} style={styles.orderRow}>
            <View style={[styles.orderNum, { backgroundColor: p.badgeBg }]}>
              <Text style={[styles.orderNumTxt, { color: p.badgeFg }]}>{idx + 1}</Text>
            </View>
            <Text style={styles.orderTxt}>{order}</Text>
          </View>
        ))}
      </View>

      <View style={styles.milestoneRow}>
        <Target size={13} color={Colors.navyMid} strokeWidth={2.4} />
        <Text style={styles.milestoneTxt}>Next bar: {report.nextMilestone}</Text>
      </View>

      <Pressable
        onPress={() => onAction(report.primaryAction.topicId, report.primaryAction.count)}
        style={({ pressed }) => [
          styles.ctaBtn,
          { backgroundColor: p.badgeBg },
          pressed && { opacity: 0.9 },
        ]}
      >
        <Zap size={14} color={p.badgeFg} fill={p.badgeFg} />
        <Text style={[styles.ctaTxt, { color: p.badgeFg }]}>
          {report.primaryAction.label}
        </Text>
        <ArrowRight size={14} color={p.badgeFg} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}

export default React.memo(RuthlessMentorCard);

const styles = StyleSheet.create({
  compactCard: {
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 14,
    gap: 7,
  },
  compactBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  compactBadgeTxt: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  compactHeadline: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 21,
  },
  compactTruth: {
    color: '#334155',
    fontSize: 12.5,
    fontWeight: '500',
    lineHeight: 18,
  },
  compactFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  compactCta: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  card: {
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    gap: 11,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  kicker: {
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeTxt: {
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  headline: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 23,
  },
  truth: {
    color: '#334155',
    fontSize: 13.5,
    fontWeight: '500',
    lineHeight: 20,
  },
  leaksWrap: {
    gap: 8,
  },
  leakRow: {
    backgroundColor: 'rgba(255,255,255,0.82)',
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    borderRadius: 10,
    padding: 10,
    gap: 3,
  },
  leakTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  leakTitle: {
    color: '#0F172A',
    fontSize: 12.5,
    fontWeight: '800',
    flex: 1,
  },
  leakMetric: {
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  leakDetail: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 17,
  },
  ordersBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(15,23,42,0.08)',
    padding: 12,
    gap: 8,
  },
  ordersHeading: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  orderNum: {
    width: 19,
    height: 19,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  orderNumTxt: {
    fontSize: 10.5,
    fontWeight: '900',
  },
  orderTxt: {
    flex: 1,
    color: '#0F172A',
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  milestoneTxt: {
    flex: 1,
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '700',
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 12,
    borderRadius: 12,
  },
  ctaTxt: {
    fontSize: 13.5,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
});
