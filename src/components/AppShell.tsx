import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { BarChart3, BookOpen, Landmark, Layers, Newspaper, Sparkles, Target } from 'lucide-react-native';
import { AppTab, useDailyCoach } from '../context/DailyCoachContext';
import { useHabit } from '../context/HabitContext';
import ConceptsScreen from '../screens/ConceptsScreen';
import DailyQuestScreen from '../screens/DailyQuestScreen';
import ExamHubScreen from '../screens/ExamHubScreen';
import FractionDojoScreen from '../screens/FractionDojoScreen';
import GeneralAwarenessScreen from '../screens/GeneralAwarenessScreen';
import WeaknessLabScreen from '../screens/WeaknessLabScreen';
import { Colors, Radii } from '../theme/colors';
import AiCoachModal from './AiCoachModal';
import MomentumToast from './MomentumToast';

export default function AppShell() {
  const insets = useSafeAreaInsets();
  const {
    activeTab,
    setActiveTab,
    dailySession,
    analytics,
    senseiOpen,
    senseiQuestion,
    openSensei,
    closeSensei,
  } = useDailyCoach();
  const { unclaimedCount } = useHabit();

  const [visitedTabs, setVisitedTabs] = useState<Set<AppTab>>(() => new Set<AppTab>(['hq']));
  const [senseiMounted, setSenseiMounted] = useState(false);

  useEffect(() => {
    if (senseiOpen) setSenseiMounted(true);
  }, [senseiOpen]);

  useEffect(() => {
    setVisitedTabs((prev) => {
      if (prev.has(activeTab)) return prev;
      const next = new Set(prev);
      next.add(activeTab);
      return next;
    });
  }, [activeTab]);

  const shouldMountTab = (tab: AppTab) => tab === activeTab || visitedTabs.has(tab);

  const remainingDaily = dailySession
    ? Math.max(0, dailySession.totalQuestions - dailySession.answeredCount)
    : 0;
  const dailyDone = dailySession?.status === 'completed';

  const criticalWeakCount = useMemo(
    () =>
      analytics?.topics.filter((t) => t.band === 'critical' || t.band === 'needs_drill').length ?? 0,
    [analytics?.topics]
  );

  const switchTab = (next: AppTab) => {
    if (next === activeTab) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setActiveTab(next);
  };

  return (
    <View style={styles.root}>
      <View style={styles.panesWrap}>
        {shouldMountTab('hq') ? (
          <View style={[styles.pane, activeTab !== 'hq' && styles.hidden]}>
            <ExamHubScreen />
          </View>
        ) : null}
        {shouldMountTab('ga') ? (
          <View style={[styles.pane, activeTab !== 'ga' && styles.hidden]}>
            <GeneralAwarenessScreen />
          </View>
        ) : null}
        {shouldMountTab('dojo') ? (
          <View style={[styles.pane, activeTab !== 'dojo' && styles.hidden]}>
            <FractionDojoScreen />
          </View>
        ) : null}
        {shouldMountTab('concepts') ? (
          <View style={[styles.pane, activeTab !== 'concepts' && styles.hidden]}>
            <ConceptsScreen />
          </View>
        ) : null}
        {shouldMountTab('daily') ? (
          <View style={[styles.pane, activeTab !== 'daily' && styles.hidden]}>
            <DailyQuestScreen />
          </View>
        ) : null}
        {shouldMountTab('weakness') ? (
          <View style={[styles.pane, activeTab !== 'weakness' && styles.hidden]}>
            <WeaknessLabScreen />
          </View>
        ) : null}
      </View>

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        <Pressable
          onPress={() => switchTab('hq')}
          style={[styles.tabItem, activeTab === 'hq' && styles.tabItemActive]}
        >
          <View style={styles.iconWrap}>
            <Landmark
              size={18}
              color={activeTab === 'hq' ? Colors.navyDeep : Colors.slateDim}
              strokeWidth={activeTab === 'hq' ? 2.6 : 2.1}
            />
            {unclaimedCount > 0 ? (
              <View style={[styles.badge, { backgroundColor: Colors.reserveGold }]}>
                <Text style={styles.badgeText}>{unclaimedCount}</Text>
              </View>
            ) : null}
          </View>
          <Text style={[styles.tabLabel, activeTab === 'hq' && styles.tabLabelActive]} numberOfLines={1}>
            Home
          </Text>
          {activeTab === 'hq' ? <View style={styles.activeGoldBar} /> : null}
        </Pressable>

        <Pressable
          onPress={() => switchTab('ga')}
          style={[styles.tabItem, activeTab === 'ga' && styles.tabItemActive]}
        >
          <Newspaper
            size={18}
            color={activeTab === 'ga' ? Colors.navyDeep : Colors.slateDim}
            strokeWidth={activeTab === 'ga' ? 2.6 : 2.1}
          />
          <Text style={[styles.tabLabel, activeTab === 'ga' && styles.tabLabelActive]} numberOfLines={1}>
            GA
          </Text>
          {activeTab === 'ga' ? <View style={styles.activeGoldBar} /> : null}
        </Pressable>

        <Pressable
          onPress={() => switchTab('dojo')}
          style={[styles.tabItem, activeTab === 'dojo' && styles.tabItemActive]}
        >
          <Layers
            size={18}
            color={activeTab === 'dojo' ? Colors.navyDeep : Colors.slateDim}
            strokeWidth={activeTab === 'dojo' ? 2.6 : 2.1}
          />
          <Text style={[styles.tabLabel, activeTab === 'dojo' && styles.tabLabelActive]} numberOfLines={1}>
            Cards
          </Text>
          {activeTab === 'dojo' ? <View style={styles.activeGoldBar} /> : null}
        </Pressable>

        <Pressable
          onPress={() => switchTab('concepts')}
          style={[styles.tabItem, activeTab === 'concepts' && styles.tabItemActive]}
        >
          <BookOpen
            size={17}
            color={activeTab === 'concepts' ? Colors.navyDeep : Colors.slateDim}
            strokeWidth={activeTab === 'concepts' ? 2.6 : 2.1}
          />
          <Text style={[styles.tabLabel, activeTab === 'concepts' && styles.tabLabelActive]} numberOfLines={1}>
            Learn
          </Text>
          {activeTab === 'concepts' ? <View style={styles.activeGoldBar} /> : null}
        </Pressable>

        <Pressable
          onPress={() => switchTab('daily')}
          style={[styles.tabItem, activeTab === 'daily' && styles.tabItemActive]}
        >
          <View style={styles.iconWrap}>
            <Target
              size={18}
              color={activeTab === 'daily' ? Colors.navyDeep : Colors.slateDim}
              strokeWidth={activeTab === 'daily' ? 2.6 : 2.1}
            />
            {dailyDone ? (
              <View style={[styles.badge, { backgroundColor: Colors.emerald }]}>
                <Text style={styles.badgeText}>✓</Text>
              </View>
            ) : remainingDaily > 0 ? (
              <View style={[styles.badge, { backgroundColor: Colors.reserveGold }]}>
                <Text style={styles.badgeText}>{remainingDaily}</Text>
              </View>
            ) : null}
          </View>
          <Text style={[styles.tabLabel, activeTab === 'daily' && styles.tabLabelActive]} numberOfLines={1}>
            Test
          </Text>
          {activeTab === 'daily' ? <View style={styles.activeGoldBar} /> : null}
        </Pressable>

        <Pressable
          onPress={() => switchTab('weakness')}
          style={[styles.tabItem, activeTab === 'weakness' && styles.tabItemActive]}
        >
          <View style={styles.iconWrap}>
            <BarChart3
              size={18}
              color={activeTab === 'weakness' ? Colors.navyDeep : Colors.slateDim}
              strokeWidth={activeTab === 'weakness' ? 2.6 : 2.1}
            />
            {criticalWeakCount > 0 ? (
              <View style={[styles.badge, { backgroundColor: Colors.crimson }]}>
                <Text style={styles.badgeText}>{criticalWeakCount}</Text>
              </View>
            ) : null}
          </View>
          <Text style={[styles.tabLabel, activeTab === 'weakness' && styles.tabLabelActive]} numberOfLines={1}>
            Stats
          </Text>
          {activeTab === 'weakness' ? <View style={styles.activeGoldBar} /> : null}
        </Pressable>
      </View>

      {activeTab !== 'daily' ? (
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            openSensei(null);
          }}
          style={({ pressed }) => [
            styles.senseiFab,
            { bottom: 68 + Math.max(insets.bottom, 8) },
            pressed && { opacity: 0.9, transform: [{ scale: 0.97 }] },
          ]}
        >
          <Sparkles size={14} color={Colors.reserveGoldBright} strokeWidth={2.2} />
          <Text style={styles.senseiFabTxt}>Ask Tutor</Text>
        </Pressable>
      ) : null}

      {senseiMounted ? (
        <AiCoachModal
          visible={senseiOpen}
          onClose={closeSensei}
          questionContext={senseiQuestion}
        />
      ) : null}

      <MomentumToast />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  panesWrap: {
    flex: 1,
  },
  pane: {
    flex: 1,
  },
  hidden: {
    display: 'none',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.slateSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
    paddingTop: 7,
    paddingHorizontal: 4,
    gap: 2,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 6,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: Radii.sm,
    gap: 3,
    position: 'relative',
  },
  tabItemActive: {
    backgroundColor: Colors.navyTint,
  },
  activeGoldBar: {
    position: 'absolute',
    bottom: 0,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.reserveGoldBright,
  },
  iconWrap: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -11,
    minWidth: 17,
    height: 17,
    borderRadius: 99,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  tabLabel: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: Colors.navyDeep,
    fontWeight: '800',
  },
  senseiFab: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  senseiFabTxt: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },
});
