import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { BarChart3, BookOpen, Landmark, Layers, Sparkles, Target } from 'lucide-react-native';
import { AppTab, useDailyCoach } from '../context/DailyCoachContext';
import { useHabit } from '../context/HabitContext';
import ConceptsScreen from '../screens/ConceptsScreen';
import DailyQuestScreen from '../screens/DailyQuestScreen';
import ExamHubScreen from '../screens/ExamHubScreen';
import FractionDojoScreen from '../screens/FractionDojoScreen';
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

      <View
        pointerEvents="box-none"
        style={[styles.tabDockWrap, { paddingBottom: Math.max(insets.bottom, 10) }]}
      >
        <View style={styles.tabBar}>
          <Pressable
            onPress={() => switchTab('hq')}
            style={[styles.tabItem, activeTab === 'hq' && styles.tabItemActive]}
          >
            <View style={styles.iconWrap}>
              <Landmark
                size={18}
                color={activeTab === 'hq' ? '#FFFFFF' : '#A1A1AA'}
                strokeWidth={activeTab === 'hq' ? 2.4 : 2}
              />
              {unclaimedCount > 0 ? (
                <View style={[styles.badge, { backgroundColor: Colors.lime }]}>
                  <Text style={[styles.badgeText, { color: Colors.obsidian }]}>{unclaimedCount}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.tabLabel, activeTab === 'hq' && styles.tabLabelActive]}>
              Studio
            </Text>
          </Pressable>

          <Pressable
            onPress={() => switchTab('dojo')}
            style={[styles.tabItem, activeTab === 'dojo' && styles.tabItemActive]}
          >
            <Layers
              size={18}
              color={activeTab === 'dojo' ? '#FFFFFF' : '#A1A1AA'}
              strokeWidth={activeTab === 'dojo' ? 2.4 : 2}
            />
            <Text style={[styles.tabLabel, activeTab === 'dojo' && styles.tabLabelActive]}>
              Decks
            </Text>
          </Pressable>

          <Pressable
            onPress={() => switchTab('concepts')}
            style={[styles.tabItem, activeTab === 'concepts' && styles.tabItemActive]}
          >
            <BookOpen
              size={18}
              color={activeTab === 'concepts' ? '#FFFFFF' : '#A1A1AA'}
              strokeWidth={activeTab === 'concepts' ? 2.4 : 2}
            />
            <Text style={[styles.tabLabel, activeTab === 'concepts' && styles.tabLabelActive]}>
              Library
            </Text>
          </Pressable>

          <Pressable
            onPress={() => switchTab('daily')}
            style={[styles.tabItem, activeTab === 'daily' && styles.tabItemActive]}
          >
            <View style={styles.iconWrap}>
              <Target
                size={18}
                color={activeTab === 'daily' ? '#FFFFFF' : '#A1A1AA'}
                strokeWidth={activeTab === 'daily' ? 2.4 : 2}
              />
              {dailyDone ? (
                <View style={[styles.badge, { backgroundColor: Colors.emerald }]}>
                  <Text style={styles.badgeText}>✓</Text>
                </View>
              ) : remainingDaily > 0 ? (
                <View style={[styles.badge, { backgroundColor: Colors.lime }]}>
                  <Text style={[styles.badgeText, { color: Colors.obsidian }]}>{remainingDaily}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.tabLabel, activeTab === 'daily' && styles.tabLabelActive]}>
              Test
            </Text>
          </Pressable>

          <Pressable
            onPress={() => switchTab('weakness')}
            style={[styles.tabItem, activeTab === 'weakness' && styles.tabItemActive]}
          >
            <View style={styles.iconWrap}>
              <BarChart3
                size={18}
                color={activeTab === 'weakness' ? '#FFFFFF' : '#A1A1AA'}
                strokeWidth={activeTab === 'weakness' ? 2.4 : 2}
              />
              {criticalWeakCount > 0 ? (
                <View style={[styles.badge, { backgroundColor: Colors.crimson }]}>
                  <Text style={styles.badgeText}>{criticalWeakCount}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.tabLabel, activeTab === 'weakness' && styles.tabLabelActive]}>
              Stats
            </Text>
          </Pressable>
        </View>
      </View>

      {activeTab !== 'daily' ? (
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            openSensei(null);
          }}
          style={({ pressed }) => [
            styles.senseiFab,
            { bottom: 78 + Math.max(insets.bottom, 10) },
            pressed && { opacity: 0.9, transform: [{ scale: 0.97 }] },
          ]}
        >
          <Sparkles size={14} color={Colors.lime} strokeWidth={2.2} />
          <Text style={styles.senseiFabTxt}>Ask AI Tutor</Text>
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
    backgroundColor: Colors.chalk,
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
  tabDockWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 14,
    paddingTop: 6,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.obsidian,
    borderWidth: 1,
    borderColor: Colors.obsidianLine,
    borderRadius: 22,
    padding: 6,
    gap: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 16,
    gap: 3,
    position: 'relative',
  },
  tabItemActive: {
    backgroundColor: Colors.cobalt,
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
    borderColor: Colors.obsidian,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  tabLabel: {
    color: '#A1A1AA',
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  senseiFab: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.obsidian,
    borderWidth: 1,
    borderColor: 'rgba(200,241,53,0.45)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.24,
    shadowRadius: 10,
    elevation: 7,
  },
  senseiFabTxt: {
    color: Colors.lime,
    fontSize: 12.5,
    fontWeight: '800',
  },
});
