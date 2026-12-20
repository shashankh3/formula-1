import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Clock, ShieldCheck, X } from 'lucide-react-native';
import { TRIAGE_ITEMS, TriageDecision } from '../../shared/diSetsData';
import { useGameActions } from '../context/GameContext';
import { Colors, Radii } from '../theme/colors';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const DECISIONS: { id: TriageDecision; label: string; sub: string; bg: string; fg: string; border: string }[] = [
  {
    id: 'attempt_now',
    label: 'ATTEMPT NOW (SITTER)',
    sub: 'Clear fast in Round 1',
    bg: Colors.emeraldLight,
    fg: '#065F46',
    border: Colors.emerald,
  },
  {
    id: 'round_2',
    label: 'ROUND 2 (MODERATE)',
    sub: 'Park & solve after sitters',
    bg: Colors.reserveGoldLight,
    fg: '#92400E',
    border: Colors.reserveGold,
  },
  {
    id: 'hard_skip',
    label: 'HARD SKIP (TRAP)',
    sub: 'Save clock & −⅓ penalty',
    bg: Colors.crimsonLight,
    fg: '#991B1B',
    border: Colors.crimson,
  },
];

export default function TriageDrillModal({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { addXP } = useGameActions();

  const [idx, setIdx] = useState(0);
  const [secLeft, setSecLeft] = useState(12);
  const [choice, setChoice] = useState<TriageDecision | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setIdx(0);
    setSecLeft(12);
    setChoice(null);
    setScore(0);
    setDone(false);
  }, [visible]);

  useEffect(() => {
    if (!visible || done || choice !== null) return;
    if (secLeft <= 0) {
      setChoice('hard_skip');
      return;
    }
    const id = setTimeout(() => setSecLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [visible, done, choice, secLeft]);

  const item = TRIAGE_ITEMS[idx];

  const handlePick = (dec: TriageDecision) => {
    if (choice !== null) return;
    setChoice(dec);
    if (dec === item.correct) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setScore((s) => s + 1);
      addXP(15);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
  };

  const handleNext = () => {
    if (idx < TRIAGE_ITEMS.length - 1) {
      setIdx((i) => i + 1);
      setChoice(null);
      setSecLeft(12);
    } else {
      setDone(true);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.root, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        <View style={styles.topBar}>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <X size={20} color="#FFFFFF" />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.topTitle}>First-12-Seconds Scan Triage</Text>
            <Text style={styles.topSub}>Do not solve — classify exam ROI under clock</Text>
          </View>
          <View style={styles.timer}>
            <Clock size={12} color={Colors.reserveGoldBright} />
            <Text style={styles.timerTxt}>{secLeft}s</Text>
          </View>
        </View>

        <View style={styles.body}>
          {done ? (
            <View style={styles.doneCard}>
              <ShieldCheck size={42} color={Colors.emerald} />
              <Text style={styles.doneTitle}>
                Temperament Score: {score} / {TRIAGE_ITEMS.length}
              </Text>
              <Text style={styles.doneSub}>
                Skipping ego-traps saves ~8–12 minutes per RBI Grade A paper — worth more than memorizing 50 extra tricks.
              </Text>
              <Pressable onPress={onClose} style={styles.primaryBtn}>
                <Text style={styles.primaryBtnTxt}>BACK TO HQ</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <View style={styles.card}>
                <Text style={styles.topicTag}>
                  CARD {idx + 1} / {TRIAGE_ITEMS.length} • {item.topic.toUpperCase()}
                </Text>
                <Text style={styles.prompt}>{item.prompt}</Text>
              </View>

              <View style={{ gap: 10 }}>
                {DECISIONS.map((d) => {
                  const isCorrect = choice !== null && d.id === item.correct;
                  const isWrong = choice === d.id && d.id !== item.correct;
                  return (
                    <Pressable
                      key={d.id}
                      disabled={choice !== null}
                      onPress={() => handlePick(d.id)}
                      style={[
                        styles.decBtn,
                        { backgroundColor: d.bg, borderColor: isCorrect ? Colors.emerald : isWrong ? Colors.crimson : d.border },
                        choice !== null && !isCorrect && !isWrong && { opacity: 0.45 },
                      ]}
                    >
                      <Text style={[styles.decLabel, { color: d.fg }]}>{d.label}</Text>
                      <Text style={styles.decSub}>{d.sub}</Text>
                    </Pressable>
                  );
                })}
              </View>

              {choice !== null ? (
                <View style={styles.expCard}>
                  <Text style={[styles.expHead, { color: choice === item.correct ? Colors.emerald : Colors.crimson }]}>
                    {choice === item.correct ? 'Sharp Sniper Call (+15 XP)' : `Optimal Call: ${item.correct.replace('_', ' ').toUpperCase()}`}
                  </Text>
                  <Text style={styles.expBody}>{item.reason}</Text>
                  <Pressable onPress={handleNext} style={styles.primaryBtn}>
                    <Text style={styles.primaryBtnTxt}>
                      {idx < TRIAGE_ITEMS.length - 1 ? 'NEXT SCAN →' : 'FINISH TRIAGE'}
                    </Text>
                  </Pressable>
                </View>
              ) : null}
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '900',
  },
  topSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 11,
    fontWeight: '700',
  },
  timer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(245,183,0,0.2)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  timerTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  body: {
    flex: 1,
    padding: 16,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 18,
    padding: 18,
    gap: 8,
  },
  topicTag: {
    color: Colors.navyMid,
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  prompt: {
    color: Colors.slateText,
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 24,
  },
  decBtn: {
    borderWidth: 1.8,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 14,
    gap: 2,
  },
  decLabel: {
    fontSize: 13.5,
    fontWeight: '900',
  },
  decSub: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '600',
  },
  expCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },
  expHead: {
    fontSize: 13.5,
    fontWeight: '900',
  },
  expBody: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  primaryBtn: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 12,
    fontWeight: '900',
  },
  doneCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  doneTitle: {
    color: Colors.navyDeep,
    fontSize: 19,
    fontWeight: '900',
  },
  doneSub: {
    color: Colors.slateMuted,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 19,
  },
});
