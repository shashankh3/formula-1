import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { getLocalCalendarDate } from '../services/neonBackend';
import { useGameActions } from './GameContext';

export interface RankTier {
  tier: number;
  title: string;
  shortTitle: string;
  minXp: number;
  color: string;
}

export const CADRE_RANKS: RankTier[] = [
  { tier: 1, title: 'Trainee Clerk', shortTitle: 'Trainee', minXp: 0, color: '#64748B' },
  { tier: 2, title: 'Probationary Officer', shortTitle: 'PO', minXp: 250, color: '#1E4E8C' },
  { tier: 3, title: 'Assistant Manager Gr-A', shortTitle: 'AM Gr-A', minXp: 700, color: '#0E9F6E' },
  { tier: 4, title: 'Manager Gr-B', shortTitle: 'Mgr Gr-B', minXp: 1500, color: '#D97706' },
  { tier: 5, title: 'AGM Reserve', shortTitle: 'AGM', minXp: 2800, color: '#7C3AED' },
  { tier: 6, title: 'Deputy Governor', shortTitle: 'Dep. Gov', minXp: 5000, color: '#B45309' },
  { tier: 7, title: 'MPC Fellow', shortTitle: 'MPC Fellow', minXp: 8500, color: '#0B2545' },
];

export function computeRankInfo(totalXp: number) {
  let current = CADRE_RANKS[0];
  let next: RankTier | null = CADRE_RANKS[1];
  for (let i = 0; i < CADRE_RANKS.length; i++) {
    if (totalXp >= CADRE_RANKS[i].minXp) {
      current = CADRE_RANKS[i];
      next = CADRE_RANKS[i + 1] ?? null;
    }
  }
  const span = next ? Math.max(1, next.minXp - current.minXp) : 1;
  const progressed = next ? Math.max(0, totalXp - current.minXp) : span;
  const pct = next ? Math.min(100, Math.round((progressed / span) * 100)) : 100;
  return {
    current,
    next,
    xpToNext: next ? Math.max(0, next.minXp - totalXp) : 0,
    pct,
  };
}

export type MissionId = 'read_concept' | 'sharp_correct' | 'daily_grind';

export interface MissionProgress {
  id: MissionId;
  title: string;
  subtitle: string;
  current: number;
  target: number;
  rewardXp: number;
  claimed: boolean;
  actionTab: 'concepts' | 'daily';
  actionKind: 'concepts' | 'daily' | 'drill';
}

export interface BadgeDef {
  id: string;
  title: string;
  desc: string;
  icon: 'flame' | 'book' | 'zap' | 'target' | 'shield' | 'award' | 'moon' | 'crown';
  color: string;
  target: number;
  progress: (s: HabitStats) => number;
}

export interface HabitStats {
  totalQuestions: number;
  totalCorrect: number;
  totalFast: number;
  totalSkips: number;
  bestCombo: number;
  chaptersReadCount: number;
  quizzesMasteredCount: number;
  totalStudyMinutes: number;
  totalChestsOpened: number;
  habitStreak: number;
  studiedLateOrEarly: boolean;
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'first_spark',
    title: 'First Spark',
    desc: 'Answer your first 5 questions',
    icon: 'zap',
    color: '#F59E0B',
    target: 5,
    progress: (s) => s.totalQuestions,
  },
  {
    id: 'streak_3',
    title: 'On Fire',
    desc: 'Hold a 3-day study streak',
    icon: 'flame',
    color: '#EA580C',
    target: 3,
    progress: (s) => s.habitStreak,
  },
  {
    id: 'streak_7',
    title: 'Unbreakable',
    desc: 'Hold a 7-day study streak',
    icon: 'crown',
    color: '#D97706',
    target: 7,
    progress: (s) => s.habitStreak,
  },
  {
    id: 'reader_3',
    title: 'Concept Explorer',
    desc: 'Finish reading 3 chapters',
    icon: 'book',
    color: '#1D4F8A',
    target: 3,
    progress: (s) => s.chaptersReadCount,
  },
  {
    id: 'reader_12',
    title: 'Handbook Scholar',
    desc: 'Finish reading 12 chapters',
    icon: 'book',
    color: '#0E9F6E',
    target: 12,
    progress: (s) => s.chaptersReadCount,
  },
  {
    id: 'reader_36',
    title: 'Syllabus Legend',
    desc: 'Complete all 36 chapters',
    icon: 'crown',
    color: '#0B2545',
    target: 36,
    progress: (s) => s.chaptersReadCount,
  },
  {
    id: 'quiz_master_3',
    title: 'Recall Sniper',
    desc: 'Ace 3 chapter 3/3 quizzes',
    icon: 'award',
    color: '#059669',
    target: 3,
    progress: (s) => s.quizzesMasteredCount,
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon',
    desc: 'Hit 10 answers under target pace',
    icon: 'zap',
    color: '#2563EB',
    target: 10,
    progress: (s) => s.totalFast,
  },
  {
    id: 'combo_5',
    title: 'Hot Hand 5×',
    desc: 'Reach a 5-answer combo streak',
    icon: 'flame',
    color: '#DC2626',
    target: 5,
    progress: (s) => s.bestCombo,
  },
  {
    id: 'sniper_skip',
    title: 'Zero-Ego Skipper',
    desc: 'Save marks with 5 smart skips',
    icon: 'shield',
    color: '#92400E',
    target: 5,
    progress: (s) => s.totalSkips,
  },
  {
    id: 'focus_30',
    title: 'Deep Focus',
    desc: 'Log 30 minutes studying concepts',
    icon: 'target',
    color: '#6D28D9',
    target: 30,
    progress: (s) => s.totalStudyMinutes,
  },
  {
    id: 'chest_3',
    title: 'Reserve Collector',
    desc: 'Claim 3 Daily Reserve Chests',
    icon: 'award',
    color: '#B45309',
    target: 3,
    progress: (s) => s.totalChestsOpened,
  },
  {
    id: 'grinder_50',
    title: 'Fifty Down',
    desc: 'Solve 50 total questions',
    icon: 'target',
    color: '#0F766E',
    target: 50,
    progress: (s) => s.totalQuestions,
  },
  {
    id: 'night_early',
    title: 'Dedicated Hours',
    desc: 'Study before 7 AM or after 10 PM',
    icon: 'moon',
    color: '#4338CA',
    target: 1,
    progress: (s) => (s.studiedLateOrEarly ? 1 : 0),
  },
];

export interface DayLog {
  xp: number;
  questions: number;
  correct: number;
  chaptersRead: number;
  studyMinutes: number;
  claimedMissions: MissionId[];
  chestClaimed: boolean;
}

export interface RewardToastItem {
  id: number;
  title: string;
  subtitle?: string;
  tone: 'gold' | 'emerald' | 'navy' | 'amber' | 'violet';
}

interface StoredHabitState {
  dailyXpGoal: number;
  habitStreak: number;
  bestHabitStreak: number;
  lastActiveDate: string | null;
  streakShields: number;
  days: Record<string, DayLog>;
  stats: HabitStats;
  unlockedBadgeIds: string[];
  lastSeenRankTier: number;
  bonusXpEarned: number;
}

const EMPTY_DAY: DayLog = {
  xp: 0,
  questions: 0,
  correct: 0,
  chaptersRead: 0,
  studyMinutes: 0,
  claimedMissions: [],
  chestClaimed: false,
};

const DEFAULT_STORED: StoredHabitState = {
  dailyXpGoal: 120,
  habitStreak: 0,
  bestHabitStreak: 0,
  lastActiveDate: null,
  streakShields: 1, // Start with 1 goodwill shield
  days: {},
  stats: {
    totalQuestions: 0,
    totalCorrect: 0,
    totalFast: 0,
    totalSkips: 0,
    bestCombo: 0,
    chaptersReadCount: 0,
    quizzesMasteredCount: 0,
    totalStudyMinutes: 0,
    totalChestsOpened: 0,
    habitStreak: 0,
    studiedLateOrEarly: false,
  },
  unlockedBadgeIds: [],
  lastSeenRankTier: 1,
  bonusXpEarned: 0,
};

const STORAGE_KEY = 'quantflow_habit_engine_v1';
const CHEST_BONUS_XP = 120;

function dateDaysAgo(dateStr: string, daysAgo: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - daysAgo);
  return dt.toISOString().slice(0, 10);
}

function diffCalendarDays(fromDate: string, toDate: string): number {
  const [y1, m1, d1] = fromDate.split('-').map(Number);
  const [y2, m2, d2] = toDate.split('-').map(Number);
  const a = Date.UTC(y1, m1 - 1, d1);
  const b = Date.UTC(y2, m2 - 1, d2);
  return Math.round((b - a) / 86400000);
}

function pruneOldDays(days: Record<string, DayLog>, today: string): Record<string, DayLog> {
  const cutoff = dateDaysAgo(today, 14);
  const next: Record<string, DayLog> = {};
  for (const [k, v] of Object.entries(days)) {
    if (k >= cutoff) next[k] = v;
  }
  return next;
}

function isDedicatedHour(): boolean {
  const h = new Date().getHours();
  return h < 7 || h >= 22;
}

function buildTodayMissions(day: DayLog): MissionProgress[] {
  return [
    {
      id: 'read_concept',
      title: 'Read 1 Concept Chapter',
      subtitle: 'Build deep intuition first',
      current: Math.min(1, day.chaptersRead),
      target: 1,
      rewardXp: 40,
      claimed: day.claimedMissions.includes('read_concept'),
      actionTab: 'concepts',
      actionKind: 'concepts',
    },
    {
      id: 'sharp_correct',
      title: 'Answer 5 Right',
      subtitle: 'Accuracy locks the rank climb',
      current: Math.min(5, day.correct),
      target: 5,
      rewardXp: 60,
      claimed: day.claimedMissions.includes('sharp_correct'),
      actionTab: 'daily',
      actionKind: 'daily',
    },
    {
      id: 'daily_grind',
      title: 'Attempt 10 Questions',
      subtitle: 'Tests, drills, or chapter checks',
      current: Math.min(10, day.questions),
      target: 10,
      rewardXp: 80,
      claimed: day.claimedMissions.includes('daily_grind'),
      actionTab: 'daily',
      actionKind: 'drill',
    },
  ];
}

export interface WeekDayPill {
  date: string;
  label: string;
  active: boolean;
  isToday: boolean;
  xp: number;
}

const WEEK_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export interface HabitContextValue {
  loaded: boolean;
  todayXp: number;
  dailyXpGoal: number;
  dailyGoalPct: number;
  dailyGoalHit: boolean;
  habitStreak: number;
  bestHabitStreak: number;
  streakShields: number;
  missions: MissionProgress[];
  allMissionsDone: boolean;
  allMissionsClaimed: boolean;
  chestClaimed: boolean;
  unclaimedCount: number;
  chestBonusXp: number;
  weekStrip: WeekDayPill[];
  unlockedBadgeIds: string[];
  nextBadge: { badge: BadgeDef; current: number; pct: number } | null;
  todayStudyMinutes: number;
  stats: HabitStats;
  bonusXpEarned: number;
  activeToast: RewardToastItem | null;
  celebrationKey: number;
}

export interface HabitActions {
  recordQuestionAttempt: (params: {
    isCorrect: boolean;
    isSkipped?: boolean;
    isFast?: boolean;
    xpEarned: number;
    comboAfter?: number;
  }) => void;
  recordChapterRead: (totalReadChapters: number) => void;
  recordQuizMastered: (totalMasteredQuizzes: number) => void;
  recordStudyMinute: () => void;
  recordFlashcardFlip: () => void;
  claimMission: (missionId: MissionId) => void;
  claimDailyChest: () => void;
  setDailyXpGoal: (goal: 80 | 120 | 200 | 300) => void;
  syncExternalStreak: (serverStreak: number) => void;
  dismissToast: () => void;
  pushToast: (item: Omit<RewardToastItem, 'id'>) => void;
}

const HabitStateContext = createContext<HabitContextValue | null>(null);
const HabitActionsContext = createContext<HabitActions | null>(null);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const { addXP, getSnapshot } = useGameActions();
  const [stored, setStored] = useState<StoredHabitState>(DEFAULT_STORED);
  const [loaded, setLoaded] = useState(false);
  const [activeToast, setActiveToast] = useState<RewardToastItem | null>(null);
  const [celebrationKey, setCelebrationKey] = useState(0);

  const storedRef = useRef<StoredHabitState>(DEFAULT_STORED);
  const dirtyRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastSeqRef = useRef(1);

  storedRef.current = stored;

  const flushPersist = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    if (!dirtyRef.current) return;
    dirtyRef.current = false;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(storedRef.current)).catch(() => {});
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setActiveToast(null);
  }, []);

  const pushToast = useCallback((item: Omit<RewardToastItem, 'id'>) => {
    const id = toastSeqRef.current++;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setActiveToast({ ...item, id });
    toastTimerRef.current = setTimeout(() => {
      toastTimerRef.current = null;
      setActiveToast((curr) => (curr && curr.id === id ? null : curr));
    }, 2400);
  }, []);

  const triggerCelebration = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setCelebrationKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!alive || !raw) return;
        const parsed = JSON.parse(raw) as Partial<StoredHabitState>;
        const merged: StoredHabitState = {
          dailyXpGoal:
            typeof parsed.dailyXpGoal === 'number' && parsed.dailyXpGoal >= 40
              ? parsed.dailyXpGoal
              : DEFAULT_STORED.dailyXpGoal,
          habitStreak: typeof parsed.habitStreak === 'number' ? parsed.habitStreak : 0,
          bestHabitStreak: typeof parsed.bestHabitStreak === 'number' ? parsed.bestHabitStreak : 0,
          lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
          streakShields:
            typeof parsed.streakShields === 'number'
              ? Math.max(0, Math.min(2, parsed.streakShields))
              : 1,
          days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
          stats: {
            ...DEFAULT_STORED.stats,
            ...(parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {}),
          },
          unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds) ? parsed.unlockedBadgeIds : [],
          lastSeenRankTier:
            typeof parsed.lastSeenRankTier === 'number' ? parsed.lastSeenRankTier : 1,
          bonusXpEarned: typeof parsed.bonusXpEarned === 'number' ? parsed.bonusXpEarned : 0,
        };
        storedRef.current = merged;
        setStored(merged);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    dirtyRef.current = true;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      dirtyRef.current = false;
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(storedRef.current)).catch(() => {});
    }, 350);
  }, [stored, loaded]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (s: AppStateStatus) => {
      if (s !== 'active') flushPersist();
    });
    return () => {
      sub.remove();
      flushPersist();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [flushPersist]);

  const mutateWithProgression = useCallback(
    (
      updater: (
        prev: StoredHabitState,
        today: string,
        day: DayLog
      ) => {
        next: StoredHabitState;
        toast?: Omit<RewardToastItem, 'id'>;
        celebrate?: boolean;
        pendingXpDelta?: number;
      }
    ) => {
      const today = getLocalCalendarDate();
      const prev = storedRef.current;
      const baseDay: DayLog = {
        ...EMPTY_DAY,
        ...(prev.days[today] ?? {}),
        claimedMissions: prev.days[today]?.claimedMissions
          ? [...prev.days[today].claimedMissions]
          : [],
      };

      const {
        next: rawNext,
        toast: requestedToast,
        celebrate,
        pendingXpDelta = 0,
      } = updater(prev, today, baseDay);

      // Update daily streak with fair Streak Shield auto-protection
      let habitStreak = rawNext.habitStreak;
      let streakShields = rawNext.streakShields;
      let shieldUsed = false;
      let lastActiveDate = rawNext.lastActiveDate;

      if (lastActiveDate !== today) {
        if (!lastActiveDate) {
          habitStreak = 1;
        } else {
          const gap = diffCalendarDays(lastActiveDate, today);
          if (gap === 1) {
            habitStreak = Math.max(1, habitStreak + 1);
          } else if (gap === 2 && streakShields > 0) {
            streakShields -= 1;
            habitStreak = Math.max(1, habitStreak + 1);
            shieldUsed = true;
          } else if (gap > 1) {
            habitStreak = 1;
          }
        }
        lastActiveDate = today;
      }

      const bestHabitStreak = Math.max(rawNext.bestHabitStreak, habitStreak);
      const nextStats: HabitStats = {
        ...rawNext.stats,
        habitStreak,
        studiedLateOrEarly: rawNext.stats.studiedLateOrEarly || isDedicatedHour(),
      };

      // Check new badge unlocks
      const unlockedSet = new Set(rawNext.unlockedBadgeIds);
      let newlyUnlocked: BadgeDef | null = null;
      for (const b of BADGE_DEFS) {
        if (!unlockedSet.has(b.id) && b.progress(nextStats) >= b.target) {
          unlockedSet.add(b.id);
          if (!newlyUnlocked) newlyUnlocked = b;
        }
      }

      // Check rank-up transition immediately (includes in-flight synchronous XP delta)
      const currentTotalXp = getSnapshot().xp + pendingXpDelta;
      const rankNow = computeRankInfo(currentTotalXp).current;
      const rankedUp = rankNow.tier > rawNext.lastSeenRankTier;

      const finalState: StoredHabitState = {
        ...rawNext,
        habitStreak,
        bestHabitStreak,
        streakShields,
        lastActiveDate,
        days: pruneOldDays(rawNext.days, today),
        stats: nextStats,
        unlockedBadgeIds: Array.from(unlockedSet),
        lastSeenRankTier: Math.max(rawNext.lastSeenRankTier, rankNow.tier),
      };

      storedRef.current = finalState;
      setStored(finalState);

      if (rankedUp) {
        pushToast({
          title: `Rank Up → ${rankNow.title}!`,
          subtitle: `Tier ${rankNow.tier} unlocked`,
          tone: 'gold',
        });
        triggerCelebration();
      } else if (shieldUsed) {
        pushToast({
          title: 'Streak Shield Saved You!',
          subtitle: `${habitStreak}-day streak protected`,
          tone: 'violet',
        });
      } else if (newlyUnlocked) {
        pushToast({
          title: `Badge Unlocked: ${newlyUnlocked.title}`,
          subtitle: newlyUnlocked.desc,
          tone: 'gold',
        });
        triggerCelebration();
      } else if (requestedToast) {
        pushToast(requestedToast);
        if (celebrate) triggerCelebration();
      }
    },
    [getSnapshot, pushToast, triggerCelebration]
  );

  const recordQuestionAttempt = useCallback<HabitActions['recordQuestionAttempt']>(
    ({ isCorrect, isSkipped, isFast, xpEarned, comboAfter = 0 }) => {
      mutateWithProgression((prev, today, day) => {
        const nextDay: DayLog = {
          ...day,
          xp: day.xp + Math.max(0, Math.round(xpEarned)),
          questions: day.questions + 1,
          correct: day.correct + (isCorrect ? 1 : 0),
        };
        const nextStats: HabitStats = {
          ...prev.stats,
          totalQuestions: prev.stats.totalQuestions + 1,
          totalCorrect: prev.stats.totalCorrect + (isCorrect ? 1 : 0),
          totalFast: prev.stats.totalFast + (isCorrect && isFast ? 1 : 0),
          totalSkips: prev.stats.totalSkips + (isSkipped ? 1 : 0),
          bestCombo: Math.max(prev.stats.bestCombo, comboAfter),
        };

        let toast: Omit<RewardToastItem, 'id'> | undefined;
        let celebrate = false;

        const prevMissions = buildTodayMissions(day);
        const nextMissions = buildTodayMissions(nextDay);
        const justFinishedMission = nextMissions.find(
          (m, idx) => m.current >= m.target && prevMissions[idx].current < m.target
        );

        if (justFinishedMission) {
          toast = {
            title: `Mission Complete!`,
            subtitle: `${justFinishedMission.title} · Claim +${justFinishedMission.rewardXp} XP`,
            tone: 'gold',
          };
          celebrate = true;
        } else if (isSkipped) {
          toast = {
            title: 'Smart Skip · 0 Negative',
            subtitle: 'Exam temperament saves marks',
            tone: 'amber',
          };
        } else if (isCorrect && (comboAfter === 3 || comboAfter === 5 || comboAfter === 8 || comboAfter === 10)) {
          toast = {
            title: comboAfter >= 5 ? `${comboAfter}× UNSTOPPABLE!` : `${comboAfter}× Hot Streak!`,
            subtitle: `Combo bonus active · +${xpEarned} XP`,
            tone: 'emerald',
          };
          celebrate = comboAfter >= 5;
        } else if (isCorrect && isFast) {
          toast = {
            title: `Reflex Hit! +${xpEarned} XP`,
            subtitle: 'Beat the exam clock',
            tone: 'emerald',
          };
        } else if (day.xp < prev.dailyXpGoal && nextDay.xp >= prev.dailyXpGoal) {
          toast = {
            title: 'Daily Goal Smashed!',
            subtitle: `${nextDay.xp}/${prev.dailyXpGoal} XP today`,
            tone: 'gold',
          };
          celebrate = true;
        }

        return {
          next: {
            ...prev,
            days: { ...prev.days, [today]: nextDay },
            stats: nextStats,
          },
          toast,
          celebrate,
          pendingXpDelta: Math.max(0, Math.round(xpEarned)),
        };
      });
    },
    [mutateWithProgression]
  );

  const recordChapterRead = useCallback<HabitActions['recordChapterRead']>(
    (totalReadChapters) => {
      addXP(30);
      mutateWithProgression((prev, today, day) => {
        const nextDay: DayLog = {
          ...day,
          xp: day.xp + 30,
          chaptersRead: day.chaptersRead + 1,
        };
        const nextStats: HabitStats = {
          ...prev.stats,
          chaptersReadCount: Math.max(prev.stats.chaptersReadCount + 1, totalReadChapters),
        };
        const justUnlockedReadMission = day.chaptersRead < 1 && nextDay.chaptersRead >= 1;
        return {
          next: {
            ...prev,
            days: { ...prev.days, [today]: nextDay },
            stats: nextStats,
          },
          toast: justUnlockedReadMission
            ? {
                title: '+30 XP · Read Mission Ready!',
                subtitle: 'Claim +40 Bonus XP on Home',
                tone: 'gold',
              }
            : {
                title: '+30 XP · Chapter Locked In',
                subtitle: 'Keep the concept momentum going',
                tone: 'navy',
              },
          celebrate: justUnlockedReadMission,
          pendingXpDelta: 30,
        };
      });
    },
    [addXP, mutateWithProgression]
  );

  const recordQuizMastered = useCallback<HabitActions['recordQuizMastered']>(
    (totalMasteredQuizzes) => {
      addXP(50);
      mutateWithProgression((prev, today, day) => {
        const nextDay: DayLog = {
          ...day,
          xp: day.xp + 50,
          questions: day.questions + 3,
          correct: day.correct + 3,
        };
        const nextStats: HabitStats = {
          ...prev.stats,
          quizzesMasteredCount: Math.max(prev.stats.quizzesMasteredCount + 1, totalMasteredQuizzes),
          totalQuestions: prev.stats.totalQuestions + 3,
          totalCorrect: prev.stats.totalCorrect + 3,
        };
        return {
          next: {
            ...prev,
            days: { ...prev.days, [today]: nextDay },
            stats: nextStats,
          },
          toast: {
            title: '+50 XP · 3/3 Mastery Check!',
            subtitle: 'Recall locked in cold',
            tone: 'emerald',
          },
          celebrate: true,
          pendingXpDelta: 50,
        };
      });
    },
    [addXP, mutateWithProgression]
  );

  const recordStudyMinute = useCallback<HabitActions['recordStudyMinute']>(() => {
    addXP(5);
    mutateWithProgression((prev, today, day) => {
      const nextDay: DayLog = {
        ...day,
        xp: day.xp + 5,
        studyMinutes: day.studyMinutes + 1,
      };
      const isFocusMilestone = nextDay.studyMinutes > 0 && nextDay.studyMinutes % 5 === 0;
      return {
        next: {
          ...prev,
          days: { ...prev.days, [today]: nextDay },
          stats: {
            ...prev.stats,
            totalStudyMinutes: prev.stats.totalStudyMinutes + 1,
          },
        },
        toast: isFocusMilestone
          ? {
              title: `${nextDay.studyMinutes}m Deep Flow!`,
              subtitle: 'Staying locked in builds real speed',
              tone: 'violet',
            }
          : undefined,
        pendingXpDelta: 5,
      };
    });
  }, [addXP, mutateWithProgression]);

  const recordFlashcardFlip = useCallback<HabitActions['recordFlashcardFlip']>(() => {
    mutateWithProgression((prev, today, day) => ({
      next: {
        ...prev,
        days: {
          ...prev.days,
          [today]: { ...day, xp: day.xp + 5 },
        },
      },
    }));
  }, [mutateWithProgression]);

  const claimMission = useCallback<HabitActions['claimMission']>(
    (missionId) => {
      const today = getLocalCalendarDate();
      const prev = storedRef.current;
      const day = prev.days[today] ?? EMPTY_DAY;
      const mission = buildTodayMissions(day).find((m) => m.id === missionId);
      if (!mission || mission.claimed || mission.current < mission.target) return;

      addXP(mission.rewardXp);
      mutateWithProgression((cur, curToday, curDay) => ({
        next: {
          ...cur,
          bonusXpEarned: cur.bonusXpEarned + mission.rewardXp,
          days: {
            ...cur.days,
            [curToday]: {
              ...curDay,
              xp: curDay.xp + mission.rewardXp,
              claimedMissions: Array.from(new Set([...curDay.claimedMissions, missionId])),
            },
          },
        },
        toast: {
          title: `+${mission.rewardXp} Bonus XP Claimed!`,
          subtitle: mission.title,
          tone: 'gold',
        },
        celebrate: true,
        pendingXpDelta: mission.rewardXp,
      }));
    },
    [addXP, mutateWithProgression]
  );

  const claimDailyChest = useCallback<HabitActions['claimDailyChest']>(() => {
    const today = getLocalCalendarDate();
    const prev = storedRef.current;
    const day = prev.days[today] ?? EMPTY_DAY;
    const missions = buildTodayMissions(day);
    const allDone = missions.every((m) => m.current >= m.target);
    if (!allDone || day.chestClaimed) return;

    addXP(CHEST_BONUS_XP);
    mutateWithProgression((cur, curToday, curDay) => {
      const nextShields = Math.min(2, cur.streakShields + 1);
      return {
        next: {
          ...cur,
          streakShields: nextShields,
          bonusXpEarned: cur.bonusXpEarned + CHEST_BONUS_XP,
          stats: {
            ...cur.stats,
            totalChestsOpened: cur.stats.totalChestsOpened + 1,
          },
          days: {
            ...cur.days,
            [curToday]: {
              ...curDay,
              xp: curDay.xp + CHEST_BONUS_XP,
              claimedMissions: ['read_concept', 'sharp_correct', 'daily_grind'],
              chestClaimed: true,
            },
          },
        },
        toast: {
          title: `Daily Chest: +${CHEST_BONUS_XP} XP!`,
          subtitle:
            nextShields > cur.streakShields
              ? 'Bonus: +1 Streak Shield earned!'
              : 'All 3 missions conquered today!',
          tone: 'gold',
        },
        celebrate: true,
        pendingXpDelta: CHEST_BONUS_XP,
      };
    });
  }, [addXP, mutateWithProgression]);

  const setDailyXpGoal = useCallback<HabitActions['setDailyXpGoal']>((goal) => {
    setStored((prev) => {
      const next = { ...prev, dailyXpGoal: goal };
      storedRef.current = next;
      return next;
    });
  }, []);

  const syncExternalStreak = useCallback<HabitActions['syncExternalStreak']>((serverStreak) => {
    if (!Number.isFinite(serverStreak) || serverStreak <= 0) return;
    setStored((prev) => {
      if (serverStreak <= prev.habitStreak) return prev;
      const next: StoredHabitState = {
        ...prev,
        habitStreak: serverStreak,
        bestHabitStreak: Math.max(prev.bestHabitStreak, serverStreak),
        stats: { ...prev.stats, habitStreak: serverStreak },
      };
      storedRef.current = next;
      return next;
    });
  }, []);

  const today = getLocalCalendarDate();
  const todayLog = stored.days[today] ?? EMPTY_DAY;
  const missions = useMemo(() => buildTodayMissions(todayLog), [todayLog]);
  const allMissionsDone = missions.every((m) => m.current >= m.target);
  const allMissionsClaimed = missions.every((m) => m.claimed);
  const unclaimedMissionsCount = missions.filter((m) => m.current >= m.target && !m.claimed).length;
  const unclaimedCount = unclaimedMissionsCount + (allMissionsDone && !todayLog.chestClaimed ? 1 : 0);

  const weekStrip = useMemo<WeekDayPill[]>(() => {
    const out: WeekDayPill[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = dateDaysAgo(today, i);
      const [y, m, d] = date.split('-').map(Number);
      const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      const log = stored.days[date];
      const xp = log?.xp ?? 0;
      out.push({
        date,
        label: WEEK_LETTERS[dow],
        active: xp > 0,
        isToday: i === 0,
        xp,
      });
    }
    return out;
  }, [stored.days, today]);

  const nextBadge = useMemo(() => {
    const unlocked = new Set(stored.unlockedBadgeIds);
    let best: { badge: BadgeDef; current: number; pct: number } | null = null;
    for (const badge of BADGE_DEFS) {
      if (unlocked.has(badge.id)) continue;
      const current = Math.min(badge.target, badge.progress(stored.stats));
      const pct = Math.round((current / Math.max(1, badge.target)) * 100);
      if (!best || pct > best.pct) {
        best = { badge, current, pct };
      }
    }
    return best;
  }, [stored.unlockedBadgeIds, stored.stats]);

  const stateValue = useMemo<HabitContextValue>(
    () => ({
      loaded,
      todayXp: todayLog.xp,
      dailyXpGoal: stored.dailyXpGoal,
      dailyGoalPct: Math.min(100, Math.round((todayLog.xp / Math.max(1, stored.dailyXpGoal)) * 100)),
      dailyGoalHit: todayLog.xp >= stored.dailyXpGoal,
      habitStreak: stored.habitStreak,
      bestHabitStreak: stored.bestHabitStreak,
      streakShields: stored.streakShields,
      missions,
      allMissionsDone,
      allMissionsClaimed,
      chestClaimed: todayLog.chestClaimed,
      unclaimedCount,
      chestBonusXp: CHEST_BONUS_XP,
      weekStrip,
      unlockedBadgeIds: stored.unlockedBadgeIds,
      nextBadge,
      todayStudyMinutes: todayLog.studyMinutes,
      stats: stored.stats,
      bonusXpEarned: stored.bonusXpEarned,
      activeToast,
      celebrationKey,
    }),
    [
      loaded,
      todayLog,
      stored.dailyXpGoal,
      stored.habitStreak,
      stored.bestHabitStreak,
      stored.streakShields,
      missions,
      allMissionsDone,
      allMissionsClaimed,
      unclaimedCount,
      weekStrip,
      stored.unlockedBadgeIds,
      nextBadge,
      stored.stats,
      stored.bonusXpEarned,
      activeToast,
      celebrationKey,
    ]
  );

  const actionsValue = useMemo<HabitActions>(
    () => ({
      recordQuestionAttempt,
      recordChapterRead,
      recordQuizMastered,
      recordStudyMinute,
      recordFlashcardFlip,
      claimMission,
      claimDailyChest,
      setDailyXpGoal,
      syncExternalStreak,
      dismissToast,
      pushToast,
    }),
    [
      recordQuestionAttempt,
      recordChapterRead,
      recordQuizMastered,
      recordStudyMinute,
      recordFlashcardFlip,
      claimMission,
      claimDailyChest,
      setDailyXpGoal,
      syncExternalStreak,
      dismissToast,
      pushToast,
    ]
  );

  return (
    <HabitActionsContext.Provider value={actionsValue}>
      <HabitStateContext.Provider value={stateValue}>{children}</HabitStateContext.Provider>
    </HabitActionsContext.Provider>
  );
}

export function useHabit(): HabitContextValue {
  const ctx = useContext(HabitStateContext);
  if (!ctx) throw new Error('useHabit must be used inside HabitProvider');
  return ctx;
}

export function useHabitActions(): HabitActions {
  const ctx = useContext(HabitActionsContext);
  if (!ctx) throw new Error('useHabitActions must be used inside HabitProvider');
  return ctx;
}
