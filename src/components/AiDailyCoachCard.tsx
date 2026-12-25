import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { ArrowRight, MessageSquare, ShieldAlert, Sparkles, Zap } from 'lucide-react-native';
import { AiDailyCoachDTO } from '../../shared/types';
import { requestAiDailyCoach } from '../services/neonBackend';
import { Colors, Radii } from '../theme/colors';

interface Props {
  onStartDrill: (topicId: string | null) => void;
  onOpenChat: () => void;
}

export default function AiDailyCoachCard({ onStartDrill, onOpenChat }: Props) {
  const [coach, setCoach] = useState<AiDailyCoachDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await requestAiDailyCoach();
      setCoach(res.coach);
    } catch (err: any) {
      const msg = err?.message || 'Could not reach AI Daily Coach.';
      setErrorMsg(
        msg.toLowerCase().includes('not configured')
          ? 'Mentor briefing unavailable right now. Please try again shortly.'
          : msg
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.headRow}>
        <View style={styles.iconWrap}>
          <Sparkles size={15} color={Colors.reserveGoldBright} strokeWidth={2.5} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Personal AI Study Plan</Text>
          <Text style={styles.sub}>Simple daily plan from your Quant, Reasoning &amp; GA stats</Text>
        </View>
      </View>

      {coach ? (
        <View style={styles.body}>
          <Text style={styles.verdict}>{coach.readinessVerdict}</Text>

          <View style={styles.leakBox}>
            <ShieldAlert size={13} color={Colors.crimson} strokeWidth={2.5} />
            <Text style={styles.leakTxt}>{coach.biggestLeak}</Text>
          </View>

          <View style={styles.missionBlock}>
            <Text style={styles.microLbl}>TODAY’S 3-STEP MISSION</Text>
            {coach.todayMission.map((m, i) => (
              <View key={i} style={styles.mRow}>
                <View style={styles.mNum}>
                  <Text style={styles.mNumTxt}>{i + 1}</Text>
                </View>
                <Text style={styles.mTxt}>{m}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.skipTip}>Skip rule: {coach.skipStrategyTip}</Text>
          <Text style={styles.encourage}>{coach.encouragement}</Text>

          <View style={styles.actions}>
            <Pressable
              onPress={() => onStartDrill(coach.recommendedTopicId)}
              style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9 }]}
            >
              <Zap size={13} color={Colors.navyDeep} fill={Colors.navyDeep} />
              <Text style={styles.primaryBtnTxt}>{coach.recommendedActionLabel.toUpperCase()}</Text>
            </Pressable>
            <Pressable onPress={handleGenerate} style={styles.ghostBtn}>
              <Text style={styles.ghostBtnTxt}>REFRESH</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <View style={styles.actions}>
          <Pressable
            onPress={handleGenerate}
            disabled={loading}
            style={({ pressed }) => [styles.genBtn, pressed && { opacity: 0.9 }]}
          >
            {loading ? (
              <ActivityIndicator size="small" color={Colors.reserveGoldBright} />
            ) : (
              <Sparkles size={14} color={Colors.reserveGoldBright} />
            )}
            <Text style={styles.genBtnTxt}>
              {loading ? 'ANALYZING YOUR STATS…' : 'GET TODAY’S AI PLAN'}
            </Text>
            {!loading ? <ArrowRight size={13} color={Colors.reserveGoldBright} /> : null}
          </Pressable>

          <Pressable onPress={onOpenChat} style={styles.chatBtn}>
            <MessageSquare size={14} color={Colors.navyDeep} strokeWidth={2.4} />
            <Text style={styles.chatBtnTxt}>CHAT</Text>
          </Pressable>
        </View>
      )}

      {errorMsg ? (
        <View style={styles.errBox}>
          <Text style={styles.errTxt}>{errorMsg}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    borderRadius: Radii.lg,
    padding: 14,
    gap: 11,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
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
    fontSize: 11,
    fontWeight: '700',
  },
  body: {
    gap: 9,
  },
  verdict: {
    color: Colors.slateText,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 19,
  },
  leakBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    borderRadius: 11,
    padding: 9,
  },
  leakTxt: {
    flex: 1,
    color: '#991B1B',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
  },
  missionBlock: {
    gap: 6,
  },
  microLbl: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  mRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
  },
  mNum: {
    width: 19,
    height: 19,
    borderRadius: 99,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  mNumTxt: {
    color: Colors.navyDeep,
    fontSize: 10,
    fontWeight: '900',
  },
  mTxt: {
    flex: 1,
    color: Colors.slateText,
    fontSize: 12.2,
    fontWeight: '700',
    lineHeight: 17.5,
  },
  skipTip: {
    color: '#92400E',
    backgroundColor: Colors.reserveGoldLight,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 6,
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  encourage: {
    color: Colors.emerald,
    fontSize: 12,
    fontWeight: '800',
    lineHeight: 17,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  genBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.navyDeep,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
  },
  genBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 11.5,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  chatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  chatBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 11.5,
    fontWeight: '900',
  },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.reserveGoldBright,
    borderRadius: 11,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  primaryBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  ghostBtn: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: 11,
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  ghostBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 10.5,
    fontWeight: '900',
  },
  errBox: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 10,
    padding: 9,
  },
  errTxt: {
    color: '#92400E',
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
});
