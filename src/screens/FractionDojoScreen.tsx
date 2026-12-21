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
              REFERENCE DECK
            </Text>
          </Pressable>
          <Pressable
            onPress={() => handleSelectMode('blitz')}
            style={[styles.tab, mode === 'blitz' && styles.tabOn]}
          >
            <Text style={[styles.tabText, mode === 'blitz' && styles.tabTextOn]}>
              MATCH MADNESS ⚡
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
                <Text style={styles.levelIcon}>{lvl.icon}</Text>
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
          { paddingBottom: 72 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.dojoHeader}>
          <View style={styles.titleRow}>
            <Text style={styles.h1}>{currentLevel.title}</Text>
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
            { paddingBottom: 72 + insets.bottom },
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
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  switch: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    borderRadius: Radii.pill,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    alignItems: 'center',
  },
  tabOn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  tabText: {
    color: '#777777',
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 0.5,
  },
  tabTextOn: {
    color: '#1CB0F6',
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
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderBottomWidth: 4,
    borderBottomColor: '#CECECE',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    gap: 6,
  },
  levelPillSelected: {
    backgroundColor: '#DDF4FF',
    borderColor: '#84D8FF',
    borderBottomColor: '#1CB0F6',
  },
  levelIcon: {
    fontSize: 13,
  },
  levelPillText: {
    color: '#777777',
    fontWeight: '900',
    fontSize: 12,
  },
  levelPillTextSelected: {
    color: '#1899D6',
  },
  scrollPane: {
    flex: 1,
  },
  hiddenPane: {
    display: 'none',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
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
    color: '#4B4B4B',
    fontSize: 20,
    fontWeight: '900',
    flex: 1,
  },
  countBadge: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  countBadgeText: {
    color: '#777777',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 0.5,
  },
  sub: {
    color: '#777777',
    fontWeight: '600',
    lineHeight: 18,
    fontSize: 13,
  },
  primeFilterContainer: {
    marginTop: 12,
    gap: 6,
  },
  filterTitle: {
    color: '#AFAFAF',
    fontWeight: '900',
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
    backgroundColor: '#F7F7F7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
  },
  primePillActive: {
    backgroundColor: '#DDF4FF',
    borderColor: '#1CB0F6',
  },
  primePillText: {
    color: '#777777',
    fontWeight: '800',
    fontSize: 11,
  },
  primePillTextActive: {
    color: '#1899D6',
    fontWeight: '900',
  },
  weakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFBEB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: '#FDE68A',
  },
  weakPillActive: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
  },
  weakPillText: {
    color: '#92400E',
    fontWeight: '800',
    fontSize: 11,
  },
  weakPillTextActive: {
    color: '#B45309',
    fontWeight: '900',
  },
  emptyWeakBox: {
    marginTop: 16,
    padding: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
  },
  emptyWeakText: {
    color: '#777777',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 14,
  },
});
