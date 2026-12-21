import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Star } from 'lucide-react-native';
import { DOJO_LEVELS, DojoLevelData } from '../data/dojoLevelsData';
import { useGameActions, useGameMeta } from '../context/GameContext';
import { Colors, Radii } from '../theme/colors';
import FormulaTouchLab from '../components/FormulaTouchLab';
import DojoFlipCard from '../components/DojoFlipCard';
import MatchMadnessView from '../components/MatchMadnessView';

const PRIME_FILTERS = ['All', '13', '17', '19', '23', '29', '31', '37', '41', '43', '47'];

function FractionDojoScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'grid' | 'blitz'>('grid');
  const [blitzMounted, setBlitzMounted] = useState(false);
  const [selectedLevelId, setSelectedLevelId] = useState<string>('fractions');
  const [primeFilter, setPrimeFilter] = useState<string>('All');
  const [subFilter, setSubFilter] = useState<string>('All');
  const [weakOnly, setWeakOnly] = useState<boolean>(false);

  const gridScrollRef = useRef<ScrollView>(null);
  const { levelBests, dojoBest, pinnedCardIds } = useGameMeta();
  const { togglePinCard } = useGameActions();

  const pinnedSet = useMemo(() => new Set(pinnedCardIds), [pinnedCardIds]);

  const currentLevel: DojoLevelData = useMemo(() => {
    return DOJO_LEVELS.find((lvl) => lvl.id === selectedLevelId) || DOJO_LEVELS[0];
  }, [selectedLevelId]);

  const isFormulaLevel = currentLevel.cardLayout === 'formula2';
  const currentLevelRecord =
    levelBests[currentLevel.id] ?? (selectedLevelId === 'fractions' ? dojoBest : 0);

  const pinnedInLevelCount = useMemo(() => {
    let count = 0;
    for (const c of currentLevel.cards) {
      if (pinnedSet.has(c.id)) count++;
    }
    return count;
  }, [currentLevel, pinnedSet]);

  const displayCards = useMemo(() => {
    let cards = currentLevel.cards;
    if (currentLevel.id === 'prime-tables-50' && primeFilter !== 'All') {
      const p = parseInt(primeFilter, 10);
      cards = cards.filter((c) => c.primeBase === p);
    } else if (currentLevel.subFilters && subFilter !== 'All') {
      cards = cards.filter((c) => c.category === subFilter);
    }
    if (weakOnly) {
      cards = cards.filter((c) => pinnedSet.has(c.id));
    }
    return cards;
  }, [currentLevel, primeFilter, subFilter, weakOnly, pinnedSet]);

  const handleSelectMode = useCallback((nextMode: 'grid' | 'blitz') => {
    if (nextMode === 'blitz') setBlitzMounted(true);
    setMode(nextMode);
  }, []);

  const handleSelectLevel = useCallback((levelId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSelectedLevelId(levelId);
    setSubFilter('All');
    setPrimeFilter('All');
    setWeakOnly(false);
    gridScrollRef.current?.scrollTo({ y: 0, animated: false });
  }, []);

  return (
    <View style={styles.root}>
      {/* Fixed Header: Mode Switch + Level Pill Strip */}
      <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        <View style={styles.switch}>
          <Pressable
            onPress={() => handleSelectMode('grid')}
            style={[styles.tab, mode === 'grid' && styles.tabOn]}
          >
            <Text style={[styles.tabText, mode === 'grid' && styles.tabTextOn]}>
              FLASHCARDS
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleSelectMode('blitz')}
            style={[styles.tab, mode === 'blitz' && styles.tabOn]}
          >
            <Text style={[styles.tabText, mode === 'blitz' && styles.tabTextOn]}>
              MATCH MADNESS
            </Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.levelScroll}
        >
          {DOJO_LEVELS.map((lvl) => {
            const isSelected = selectedLevelId === lvl.id;
            return (
              <Pressable
                key={lvl.id}
                onPress={() => handleSelectLevel(lvl.id)}
                style={[styles.levelPill, isSelected && styles.levelPillSelected]}
              >
                <Text style={[styles.levelPillText, isSelected && styles.levelPillTextSelected]}>
                  {lvl.shortLabel}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Reference Deck Tab (kept mounted via display toggle for 0ms tab switches) */}
      <ScrollView
        ref={gridScrollRef}
        style={[styles.scrollPane, mode !== 'grid' && styles.hiddenPane]}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 112 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dojoHeader}>
          <View style={styles.titleRow}>
            <Text style={styles.h1}>
              {currentLevel.title.replace(/[\u{1F300}-\u{1FAFF}\u26A1\u26F5\u2600-\u27BF]/gu, '').trim()}
            </Text>
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{currentLevel.badge}</Text>
            </View>
          </View>
          <Text style={styles.sub}>{currentLevel.description}</Text>
        </View>

        {currentLevel.sandboxKind ? (
          <FormulaTouchLab key={currentLevel.id} kind={currentLevel.sandboxKind} />
        ) : null}

        {currentLevel.id === 'prime-tables-50' ? (
          <View style={styles.primeFilterContainer}>
            <Text style={styles.filterTitle}>SELECT PRIME TABLE:</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.primeScroll}
            >
              {PRIME_FILTERS.map((p) => {
                const isCur = primeFilter === p;
                return (
                  <Pressable
                    key={p}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                      setPrimeFilter(p);
                    }}
                    style={[styles.primePill, isCur && styles.primePillActive]}
                  >
                    <Text style={[styles.primePillText, isCur && styles.primePillTextActive]}>
                      {p === 'All' ? 'ALL PRIMES' : `${p} TABLE`}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        ) : null}

        {currentLevel.subFilters || pinnedInLevelCount > 0 || weakOnly ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.subFilterRow}
          >
            {currentLevel.subFilters?.map((cat) => {
              const isCur = subFilter === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    setSubFilter(cat);
                  }}
                  style={[styles.primePill, isCur && styles.primePillActive]}
                >
                  <Text style={[styles.primePillText, isCur && styles.primePillTextActive]}>
                    {cat.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}

            {pinnedInLevelCount > 0 || weakOnly ? (
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  setWeakOnly((w) => !w);
                }}
                style={[styles.weakPill, weakOnly && styles.weakPillActive]}
              >
                <Star
                  size={11}
                  color={weakOnly ? '#B45309' : '#9CA3AF'}
                  fill={weakOnly ? Colors.goldFace : 'transparent'}
                />
                <Text style={[styles.weakPillText, weakOnly && styles.weakPillTextActive]}>
                  WEAK ({pinnedInLevelCount})
                </Text>
              </Pressable>
            ) : null}
          </ScrollView>
        ) : null}

        {displayCards.length === 0 ? (
          <View style={styles.emptyWeakBox}>
            <Text style={styles.emptyWeakText}>
              No starred cards in this filter yet. Tap ☆ on any card you forget to pin it here!
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {displayCards.map((card) => (
              <DojoFlipCard
                key={`${currentLevel.id}-${card.id}`}
                item={card}
                isFormulaLayout={isFormulaLevel}
                isPinned={pinnedSet.has(card.id)}
                onTogglePin={togglePinCard}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Match Madness Tab */}
      {blitzMounted ? (
        <ScrollView
          style={[styles.scrollPane, mode !== 'blitz' && styles.hiddenPane]}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 112 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <MatchMadnessView
            level={currentLevel}
            record={currentLevelRecord}
            isActive={mode === 'blitz'}
          />
        </ScrollView>
      ) : null}
    </View>
  );
}

export default React.memo(FractionDojoScreen);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.chalk,
  },
  topBar: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: Colors.chalk,
    borderBottomWidth: 1,
    borderBottomColor: Colors.line,
  },
  switch: {
    flexDirection: 'row',
    backgroundColor: Colors.chalkSoft,
    borderRadius: Radii.pill,
    padding: 4,
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    alignItems: 'center',
  },
  tabOn: {
    backgroundColor: Colors.obsidian,
  },
  tabText: {
    color: Colors.inkMuted,
    fontWeight: '800',
    fontSize: 11.5,
    letterSpacing: 0.4,
  },
  tabTextOn: {
    color: Colors.lime,
  },
  levelScroll: {
    gap: 8,
    marginTop: 12,
    paddingVertical: 2,
  },
  levelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    gap: 6,
  },
  levelPillSelected: {
    backgroundColor: Colors.obsidian,
    borderColor: Colors.obsidian,
  },
  levelIcon: {
    fontSize: 13,
  },
  levelPillText: {
    color: Colors.inkMuted,
    fontWeight: '700',
    fontSize: 12.5,
  },
  levelPillTextSelected: {
    color: Colors.lime,
    fontWeight: '800',
  },
  scrollPane: {
    flex: 1,
  },
  hiddenPane: {
    display: 'none',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  dojoHeader: {
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  h1: {
    color: Colors.obsidian,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.4,
    flex: 1,
  },
  countBadge: {
    backgroundColor: Colors.obsidian,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  countBadgeText: {
    color: Colors.lime,
    fontWeight: '800',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  sub: {
    color: Colors.inkMuted,
    fontWeight: '500',
    lineHeight: 19,
    fontSize: 13,
  },
  primeFilterContainer: {
    marginTop: 12,
    gap: 6,
  },
  filterTitle: {
    color: Colors.inkDim,
    fontWeight: '800',
    fontSize: 10,
    letterSpacing: 0.8,
  },
  primeScroll: {
    gap: 6,
    paddingVertical: 2,
  },
  subFilterRow: {
    gap: 6,
    marginTop: 12,
    paddingVertical: 2,
  },
  primePill: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  primePillActive: {
    backgroundColor: Colors.cobalt,
    borderColor: Colors.cobalt,
  },
  primePillText: {
    color: Colors.inkMuted,
    fontWeight: '700',
    fontSize: 11,
  },
  primePillTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  weakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  weakPillActive: {
    backgroundColor: Colors.obsidian,
    borderColor: Colors.obsidian,
  },
  weakPillText: {
    color: Colors.inkMuted,
    fontWeight: '700',
    fontSize: 11,
  },
  weakPillTextActive: {
    color: Colors.lime,
    fontWeight: '800',
  },
  emptyWeakBox: {
    marginTop: 16,
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  emptyWeakText: {
    color: Colors.inkMuted,
    fontWeight: '600',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 11,
    marginTop: 16,
  },
});
