import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Clock, Trophy, Zap } from 'lucide-react-native';
import { DojoLevelData } from '../data/dojoLevelsData';
import { useGameActions } from '../context/GameContext';
import { Colors, Radii } from '../theme/colors';
import Tactile3DButton from './Tactile3DButton';

interface Props {
  level: DojoLevelData;
  record: number;
  isActive: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sampleBatch(pairs: { left: string; right: string }[]) {
  const batch = shuffle(pairs).slice(0, 5);
  return {
    pairs: batch,
    rightOrder: shuffle(batch.map((p) => p.right)),
  };
}

function MatchMadnessView({ level, record, isActive }: Props) {
  const { addXP, setLevelBest } = useGameActions();
  const isFormulaLevel = level.cardLayout === 'formula2';

  const initial = useMemo(() => sampleBatch(level.blitzPairs), [level]);
  const [activePairs, setActivePairs] = useState(initial.pairs);
  const [rightOrder, setRightOrder] = useState(initial.rightOrder);
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [selRight, setSelRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [combo, setCombo] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);

  const scoreRef = useRef(score);
  scoreRef.current = score;
  const batchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const comboScale = useRef(new Animated.Value(1)).current;

  const clearBatchTimer = useCallback(() => {
    if (batchTimerRef.current) {
      clearTimeout(batchTimerRef.current);
      batchTimerRef.current = null;
    }
  }, []);

  // Reset board cleanly whenever level changes
  useEffect(() => {
    clearBatchTimer();
    const next = sampleBatch(level.blitzPairs);
    setActivePairs(next.pairs);
    setRightOrder(next.rightOrder);
    setMatched([]);
    setSelLeft(null);
    setSelRight(null);
    setRunning(false);
    setSeconds(60);
    setScore(0);
    setCombo(0);
  }, [level, clearBatchTimer]);

  useEffect(() => {
    return () => clearBatchTimer();
  }, [clearBatchTimer]);

  // Countdown tick runs only while active and running
  useEffect(() => {
    if (!running || !isActive) return;
    if (seconds <= 0) {
      setRunning(false);
      setLevelBest(level.id, scoreRef.current);
      return;
    }
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [running, isActive, seconds, level.id, setLevelBest]);

  const blitzLeft = useMemo(() => activePairs.map((p) => p.left), [activePairs]);
  const blitzRightMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of activePairs) map[p.left] = p.right;
    return map;
  }, [activePairs]);

  const reverseRightToLeft = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of activePairs) map[p.right] = p.left;
    return map;
  }, [activePairs]);

  const matchedSet = useMemo(() => new Set(matched), [matched]);
  const remainingCount = blitzLeft.length - matched.length;

  const startBlitz = useCallback(() => {
    clearBatchTimer();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    const next = sampleBatch(level.blitzPairs);
    setActivePairs(next.pairs);
    setRightOrder(next.rightOrder);
    setMatched([]);
    setSelLeft(null);
    setSelRight(null);
    setCombo(0);
    setScore(0);
    setSeconds(60);
    setRunning(true);
  }, [clearBatchTimer, level.blitzPairs]);

  const tryMatch = useCallback(
    (left: string | null, right: string | null) => {
      if (!left || !right) return;
      if (blitzRightMap[left] === right) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        addXP(10 + combo * 5);
        setCombo((c) => c + 1);
        Animated.sequence([
          Animated.spring(comboScale, { toValue: 1.25, speed: 30, bounciness: 10, useNativeDriver: true }),
          Animated.spring(comboScale, { toValue: 1, speed: 24, bounciness: 6, useNativeDriver: true }),
        ]).start();

        setScore((s) => s + 1);
        const updated = [...matched, left];
        setMatched(updated);

        if (updated.length >= blitzLeft.length) {
          clearBatchTimer();
          batchTimerRef.current = setTimeout(() => {
            const next = sampleBatch(level.blitzPairs);
            setMatched([]);
            setActivePairs(next.pairs);
            setRightOrder(next.rightOrder);
          }, 320);
        }
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
        setCombo(0);
      }
      setSelLeft(null);
      setSelRight(null);
    },
    [addXP, blitzLeft.length, blitzRightMap, clearBatchTimer, combo, comboScale, level.blitzPairs, matched]
  );

  const onLeft = useCallback(
    (item: string) => {
      if (!running || matchedSet.has(item)) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      if (selLeft === item) {
        setSelLeft(null);
        return;
      }
      setSelLeft(item);
      if (selRight) tryMatch(item, selRight);
    },
    [matchedSet, running, selLeft, selRight, tryMatch]
  );

  const onRight = useCallback(
    (item: string) => {
      if (!running) return;
      const leftFor = reverseRightToLeft[item];
      if (leftFor && matchedSet.has(leftFor)) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      if (selRight === item) {
        setSelRight(null);
        return;
      }
      setSelRight(item);
      if (selLeft) tryMatch(selLeft, item);
    },
    [matchedSet, reverseRightToLeft, running, selLeft, selRight, tryMatch]
  );

  return (
    <View>
      <View style={styles.blitzHead}>
        <View style={{ flex: 1 }}>
          <Text style={styles.h1}>Match Madness ⚡</Text>
          <Text style={styles.sub}>
            {level.shortLabel} • Record: {Math.max(record, score)} pairs
          </Text>
        </View>

        <View style={[styles.clock, seconds <= 10 && styles.clockUrgent]}>
          <Clock size={16} color="#FFFFFF" strokeWidth={3} />
          <Text style={styles.clockText}>{seconds}s</Text>
        </View>
      </View>

      <Animated.View style={[styles.comboPill, { transform: [{ scale: comboScale }] }]}>
        <Zap size={16} color={Colors.orangeFace} fill={Colors.orangeFace} />
        <Text style={styles.comboText}>
          Combo x{combo} {combo >= 3 ? '• STREAK BOOST!' : ''}
        </Text>
      </Animated.View>

      {!running && seconds === 60 && score === 0 ? (
        <View style={styles.preBlitzBox}>
          <Text style={styles.preBlitzTitle}>60-Second {level.shortLabel} Challenge</Text>
          <Text style={styles.howto}>
            Tap an item on the left, then tap its matching value on the right. Build high combos to earn massive bonus XP!
          </Text>
          <Tactile3DButton
            title={`START ${level.shortLabel.toUpperCase()} MATCH (+15 XP)`}
            onPress={startBlitz}
            faceColor={Colors.greenFace}
            lipColor={Colors.greenLip}
          />
        </View>
      ) : null}

      {!running && seconds <= 0 ? (
        <View style={styles.over}>
          <Trophy size={42} color={Colors.goldFace} />
          <Text style={styles.overTitle}>TIME UP! {score} PAIRS MATCHED</Text>
          <Text style={styles.overSub}>
            Personal Best: {Math.max(record, score)} pairs • Daily practice builds instant exam calculation reflexes.
          </Text>
          <Tactile3DButton
            title="PLAY AGAIN"
            onPress={startBlitz}
            faceColor={Colors.greenFace}
            lipColor={Colors.greenLip}
          />
        </View>
      ) : null}

      {(running || score > 0) && seconds > 0 ? (
        <View style={styles.matchGrid}>
          <View style={styles.col}>
            {blitzLeft.map((f) => {
              const done = matchedSet.has(f);
              const sel = selLeft === f;
              return (
                <Pressable
                  key={f}
                  onPress={() => onLeft(f)}
                  disabled={done || !running}
                  style={({ pressed }) => [
                    styles.matchCard,
                    isFormulaLevel && styles.matchCardFormula,
                    done && styles.done,
                    sel && styles.sel,
                    pressed && !done && styles.pressedCard,
                  ]}
                >
                  <Text
                    style={[
                      styles.matchText,
                      isFormulaLevel && styles.matchTextFormula,
                      done && styles.doneText,
                      sel && styles.selText,
                    ]}
                    numberOfLines={isFormulaLevel ? 2 : 1}
                    adjustsFontSizeToFit
                  >
                    {done ? '✓' : f}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.col}>
            {rightOrder.map((p) => {
              const leftFor = reverseRightToLeft[p];
              const done = leftFor ? matchedSet.has(leftFor) : false;
              const sel = selRight === p;
              return (
                <Pressable
                  key={p}
                  onPress={() => onRight(p)}
                  disabled={done || !running}
                  style={({ pressed }) => [
                    styles.matchCard,
                    isFormulaLevel && styles.matchCardFormula,
                    done && styles.done,
                    sel && styles.sel,
                    pressed && !done && styles.pressedCard,
                  ]}
                >
                  <Text
                    style={[
                      styles.matchText,
                      isFormulaLevel && styles.matchTextFormula,
                      done && styles.doneText,
                      sel && styles.selText,
                    ]}
                    numberOfLines={isFormulaLevel ? 2 : 1}
                    adjustsFontSizeToFit
                  >
                    {done ? '✓' : p}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}

      {remainingCount > 0 && running ? (
        <Text style={styles.remain}>{remainingCount} pairs remaining…</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  blitzHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    gap: 12,
  },
  h1: {
    color: '#4B4B4B',
    fontSize: 20,
    fontWeight: '900',
  },
  sub: {
    color: '#777777',
    fontWeight: '600',
    lineHeight: 18,
    fontSize: 13,
  },
  clock: {
    backgroundColor: Colors.redFace,
    borderBottomWidth: 4,
    borderBottomColor: Colors.redLip,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  clockUrgent: {
    backgroundColor: '#D61818',
  },
  clockText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
  comboPill: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0DB',
    borderWidth: 2,
    borderColor: '#FFD699',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  comboText: {
    color: Colors.orangeLip,
    fontWeight: '900',
    fontSize: 12,
  },
  preBlitzBox: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderBottomWidth: 4,
    borderBottomColor: '#CECECE',
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  preBlitzTitle: {
    color: '#4B4B4B',
    fontSize: 18,
    fontWeight: '900',
  },
  howto: {
    color: '#777777',
    fontWeight: '600',
    lineHeight: 20,
    fontSize: 13,
  },
  over: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderBottomWidth: 4,
    borderBottomColor: '#CECECE',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  overTitle: {
    color: '#4B4B4B',
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  overSub: {
    color: '#777777',
    fontWeight: '600',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  matchGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  col: {
    flex: 1,
    gap: 10,
  },
  matchCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderBottomWidth: 4,
    borderBottomColor: '#CECECE',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchCardFormula: {
    paddingVertical: 14,
    paddingHorizontal: 10,
    minHeight: 62,
  },
  pressedCard: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  done: {
    backgroundColor: '#D7FFB8',
    borderColor: '#58CC02',
    borderBottomColor: '#58A700',
  },
  doneText: {
    color: '#58A700',
    fontWeight: '900',
  },
  sel: {
    backgroundColor: '#DDF4FF',
    borderColor: '#1CB0F6',
    borderBottomColor: '#1899D6',
  },
  selText: {
    color: '#1899D6',
  },
  matchText: {
    color: '#4B4B4B',
    fontWeight: '900',
    fontSize: 17,
    textAlign: 'center',
  },
  matchTextFormula: {
    fontSize: 13.5,
    lineHeight: 17,
  },
  remain: {
    color: '#777777',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 12,
  },
});

export default React.memo(MatchMadnessView);
