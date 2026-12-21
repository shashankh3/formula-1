import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import {
  Award,
  BookOpen,
  Check,
  Crown,
  Flame,
  Gift,
  Moon,
  Shield,
  Target,
  Trophy,
  Zap,
} from 'lucide-react-native';
import { useGame } from '../context/GameContext';
import {
  BADGE_DEFS,
  BadgeDef,
  computeRankInfo,
  MissionProgress,
  useHabit,
  useHabitActions,
} from '../context/HabitContext';
import { Colors, Radii } from '../theme/colors';

function renderBadgeIcon(icon: BadgeDef['icon'], color: string, size = 14) {
  switch (icon) {
    case 'flame':
      return <Flame size={size} color={color} fill={color} />;
    case 'book':
      return <BookOpen size={size} color={color} strokeWidth={2.4} />;
    case 'zap':
      return <Zap size={size} color={color} fill={color} />;
    case 'target':
      return <Target size={size} color={color} strokeWidth={2.4} />;
    case 'shield':
      return <Shield size={size} color={color} strokeWidth={2.4} />;
    case 'moon':
      return <Moon size={size} color={color} strokeWidth={2.4} />;
    case 'crown':
      return <Crown size={size} color={color} strokeWidth={2.4} />;
    default:
      return <Award size={size} color={color} strokeWidth={2.4} />;
  }
}

interface Props {
  onGoConcepts: () => void;
  onGoDaily: () => void;
  onStartQuickDrill: () => void;
}

function DailyMomentumCard({ onGoConcepts, onGoDaily, onStartQuickDrill }: Props) {
  const { xp } = useGame();
  const {
    todayXp,
    dailyXpGoal,
    dailyGoalPct,
    dailyGoalHit,
    habitStreak,
    streakShields,
    missions,
    allMissionsDone,
    chestClaimed,
    chestBonusXp,
    weekStrip,
    unlockedBadgeIds,
    nextBadge,
  } = useHabit();
  const { claimMission, claimDailyChest } = useHabitActions();

  const rank = useMemo(() => computeRankInfo(xp), [xp]);
  const r = 24;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - dailyGoalPct / 100);

  const handleMissionPress = (m: MissionProgress) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (m.current >= m.target && !m.claimed) {
      claimMission(m.id);
      return;
    }
    if (m.claimed) return;
    if (m.actionKind === 'concepts') onGoConcepts();
    else if (m.actionKind === 'daily') onGoDaily();
    else onStartQuickDrill();
  };

  return (
    <View style={styles.card}>
      {/* Electric Cobalt Rank & Streak Tile (matches website right bento) */}
      <View style={styles.cobaltTop}>
        <View style={styles.topRow}>
          <View style={styles.ringWrap}>
            <Svg width={60} height={60}>
              <Circle
                cx={30}
                cy={30}
                r={r}
                stroke="rgba(255,255,255,0.22)"
                strokeWidth={6}
                fill="none"
              />
              <Circle
                cx={30}
                cy={30}
                r={r}
                stroke={dailyGoalHit ? '#86EFAC' : Colors.lime}
                strokeWidth={6}
                fill="none"
                strokeDasharray={`${circ} ${circ}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform="rotate(-90 30 30)"
              />
            </Svg>
            <View style={styles.ringCenter}>
              <Text style={styles.ringPct}>{dailyGoalPct}%</Text>
            </View>
          </View>

          <View style={{ flex: 1, gap: 4 }}>
            <View style={styles.rankTopLine}>
              <View style={styles.rankBadge}>
                <Trophy size={11} color="#FFFFFF" strokeWidth={2.5} />
                <Text style={styles.rankBadgeTxt}>{rank.current.title}</Text>
              </View>
              <View style={styles.shieldPill}>
                <Shield size={11} color={Colors.obsidian} strokeWidth={2.5} />
                <Text style={styles.shieldTxt}>{streakShields}</Text>
              </View>
            </View>

            <Text style={styles.goalLine}>
              {dailyGoalHit
                ? `Goal hit · ${todayXp} XP today`
                : `${todayXp} / ${dailyXpGoal} XP today · ${dailyXpGoal - todayXp} to go`}
            </Text>

            <View style={styles.rankBarTrack}>
              <View
                style={[
                  styles.rankBarFill,
                  { width: `${Math.max(4, rank.pct)}%`, backgroundColor: Colors.lime },
                ]}
              />
            </View>
            <Text style={styles.rankSub}>
              {rank.next
                ? `${rank.xpToNext} XP to ${rank.next.title}`
                : 'Max Officer Cadre Reached'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.cardBody}>

      {/* 7-Day Flame Habit Strip */}
      <View style={styles.weekRow}>
        <View style={styles.streakCallout}>
          <Flame size={14} color="#EA580C" fill="#F97316" />
          <Text style={styles.streakNum}>{habitStreak}d</Text>
        </View>
        <View style={styles.daysStrip}>
          {weekStrip.map((d) => (
            <View key={d.date} style={styles.dayCell}>
              <View
                style={[
                  styles.dayDot,
                  d.active && styles.dayDotActive,
                  d.isToday && !d.active && styles.dayDotToday,
                ]}
              >
                {d.active ? (
                  <Check size={10} color="#FFFFFF" strokeWidth={3} />
                ) : (
                  <View style={d.isToday ? styles.todayPulseCore : undefined} />
                )}
              </View>
              <Text style={[styles.dayLbl, d.isToday && styles.dayLblToday]}>{d.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Today's 3-Quest Mission Board */}
      <View style={styles.missionSection}>
        <View style={styles.missionHead}>
          <Text style={styles.missionHeadTxt}>TODAY’S 3 MISSIONS</Text>
          <Text style={styles.missionHeadSub}>Finish all 3 → +{chestBonusXp} XP Chest</Text>
        </View>

        {missions.map((m) => {
          const done = m.current >= m.target;
          const pct = Math.min(100, Math.round((m.current / Math.max(1, m.target)) * 100));
          return (
            <Pressable
              key={m.id}
              onPress={() => handleMissionPress(m)}
              style={({ pressed }) => [
                styles.missionRow,
                done && !m.claimed && styles.missionRowClaim,
                m.claimed && styles.missionRowDone,
                pressed && { opacity: 0.9 },
              ]}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <View style={styles.missionTitleLine}>
                  <Text style={styles.missionTitle}>{m.title}</Text>
                  <Text style={styles.missionRatio}>
                    {m.current}/{m.target}
                  </Text>
                </View>
                <View style={styles.missionTrack}>
                  <View
                    style={[
                      styles.missionFill,
                      {
                        width: `${pct}%`,
                        backgroundColor: m.claimed
                          ? Colors.emerald
                          : done
                          ? Colors.reserveGoldBright
                          : Colors.navyMid,
                      },
                    ]}
                  />
                </View>
              </View>

              <View
                style={[
                  styles.missionAction,
                  done && !m.claimed && styles.missionActionClaim,
                  m.claimed && styles.missionActionDone,
                ]}
              >
                {m.claimed ? (
                  <Check size={13} color="#065F46" strokeWidth={3} />
                ) : done ? (
                  <Text style={styles.missionClaimTxt}>+{m.rewardXp}</Text>
                ) : (
                  <Text style={styles.missionGoTxt}>GO</Text>
                )}
              </View>
            </Pressable>
          );
        })}

        {/* Daily Reserve Chest */}
        {!chestClaimed ? (
          <Pressable
            disabled={!allMissionsDone}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
              claimDailyChest();
            }}
            style={({ pressed }) => [
              styles.chestBtn,
              allMissionsDone ? styles.chestBtnReady : styles.chestBtnLocked,
              pressed && allMissionsDone && { opacity: 0.92 },
            ]}
          >
            <Gift
              size={15}
              color={allMissionsDone ? Colors.navyDeep : '#64748B'}
              strokeWidth={2.5}
            />
            <Text
              style={[
                styles.chestTxt,
                allMissionsDone ? styles.chestTxtReady : styles.chestTxtLocked,
              ]}
            >
              {allMissionsDone
                ? `OPEN DAILY CHEST (+${chestBonusXp} XP + Shield)`
                : 'Complete all 3 missions to unlock Daily Chest'}
            </Text>
          </Pressable>
        ) : (
          <View style={styles.chestOpenedBanner}>
            <Check size={14} color="#065F46" strokeWidth={3} />
            <Text style={styles.chestOpenedTxt}>
              Daily Chest claimed! Come back tomorrow to extend your streak.
            </Text>
          </View>
        )}
      </View>

      {/* Near-Completion Badge Nudge (Zeigarnik pull!) */}
      {nextBadge ? (
        <View style={styles.nextBadgeBox}>
          <View style={[styles.badgeIconWrap, { backgroundColor: `${nextBadge.badge.color}1A` }]}>
            {renderBadgeIcon(nextBadge.badge.icon, nextBadge.badge.color)}
          </View>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={styles.nextBadgeTitle}>
              Next Trophy: {nextBadge.badge.title} ({unlockedBadgeIds.length}/{BADGE_DEFS.length})
            </Text>
            <Text style={styles.nextBadgeSub}>
              {nextBadge.badge.desc} · {nextBadge.current}/{nextBadge.badge.target}
            </Text>
            <View style={styles.nextBadgeTrack}>
              <View
                style={[
                  styles.nextBadgeFill,
                  { width: `${Math.max(4, nextBadge.pct)}%`, backgroundColor: nextBadge.badge.color },
                ]}
              />
            </View>
          </View>
        </View>
      ) : null}
      </View>
    </View>
  );
}

export default React.memo(DailyMomentumCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 22,
    overflow: 'hidden',
  },
  cobaltTop: {
    backgroundColor: Colors.cobalt,
    padding: 16,
  },
  cardBody: {
    padding: 15,
    gap: 13,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ringWrap: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringPct: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  rankTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  rankBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  rankBadgeTxt: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  shieldPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.lime,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  shieldTxt: {
    color: Colors.obsidian,
    fontSize: 11,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  goalLine: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  rankBarTrack: {
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 99,
    overflow: 'hidden',
  },
  rankBarFill: {
    height: '100%',
    borderRadius: 99,
  },
  rankSub: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 11,
    fontWeight: '600',
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  streakCallout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingRight: 8,
    borderRightWidth: 1,
    borderRightColor: '#FED7AA',
  },
  streakNum: {
    color: '#9A3412',
    fontSize: 14,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  daysStrip: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCell: {
    alignItems: 'center',
    gap: 2,
  },
  dayDot: {
    width: 22,
    height: 22,
    borderRadius: 99,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FED7AA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDotActive: {
    backgroundColor: '#F97316',
    borderColor: '#EA580C',
  },
  dayDotToday: {
    borderColor: '#EA580C',
    borderWidth: 2,
  },
  todayPulseCore: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: '#FB923C',
  },
  dayLbl: {
    color: '#9A3412',
    fontSize: 9.5,
    fontWeight: '700',
  },
  dayLblToday: {
    fontWeight: '900',
  },
  missionSection: {
    gap: 8,
  },
  missionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  missionHeadTxt: {
    color: '#475569',
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  missionHeadSub: {
    color: '#B45309',
    fontSize: 10.5,
    fontWeight: '700',
  },
  missionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  missionRowClaim: {
    backgroundColor: '#FFFBEB',
    borderColor: '#F59E0B',
  },
  missionRowDone: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  missionTitleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  missionTitle: {
    color: '#0F172A',
    fontSize: 12.5,
    fontWeight: '700',
  },
  missionRatio: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  missionTrack: {
    height: 5,
    borderRadius: 99,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  missionFill: {
    height: '100%',
    borderRadius: 99,
  },
  missionAction: {
    minWidth: 44,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missionActionClaim: {
    backgroundColor: Colors.reserveGoldBright,
  },
  missionActionDone: {
    backgroundColor: '#DCFCE7',
  },
  missionGoTxt: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
  },
  missionClaimTxt: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  chestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    borderRadius: 11,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1.5,
  },
  chestBtnReady: {
    backgroundColor: Colors.reserveGoldBright,
    borderColor: '#D97706',
  },
  chestBtnLocked: {
    backgroundColor: '#F1F5F9',
    borderColor: '#E2E8F0',
  },
  chestTxt: {
    fontSize: 12,
    fontWeight: '800',
  },
  chestTxtReady: {
    color: Colors.navyDeep,
  },
  chestTxtLocked: {
    color: '#64748B',
  },
  chestOpenedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 11,
    paddingVertical: 9,
    paddingHorizontal: 10,
  },
  chestOpenedTxt: {
    color: '#065F46',
    fontSize: 11.5,
    fontWeight: '700',
  },
  nextBadgeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E8E1D6',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  badgeIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBadgeTitle: {
    color: '#1F242B',
    fontSize: 12,
    fontWeight: '800',
  },
  nextBadgeSub: {
    color: '#5A6472',
    fontSize: 11,
    fontWeight: '500',
  },
  nextBadgeTrack: {
    height: 4,
    backgroundColor: '#E8E1D6',
    borderRadius: 99,
    overflow: 'hidden',
    marginTop: 1,
  },
  nextBadgeFill: {
    height: '100%',
    borderRadius: 99,
  },
});
