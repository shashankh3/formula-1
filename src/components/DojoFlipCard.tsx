import React, { useCallback, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { DojoCardItem } from '../data/dojoLevelsData';
import { useGameActions } from '../context/GameContext';
import { useHabitActions } from '../context/HabitContext';
import { Colors } from '../theme/colors';

interface Props {
  item: DojoCardItem;
  isFormulaLayout: boolean;
  isPinned: boolean;
  onTogglePin: (id: string) => void;
}

/**
 * Memoized tactile 3D flip card using native-driver Animated rotation
 * so mounting 30+ cards during level switches has zero worklet lag.
 */
function DojoFlipCard({ item, isFormulaLayout, isPinned, onTogglePin }: Props) {
  const [flip, setFlip] = useState(false);
  const rot = useRef(new Animated.Value(0)).current;
  const { addXP } = useGameActions();
  const { recordFlashcardFlip } = useHabitActions();

  const rotateInterpolate = rot.interpolate({
    inputRange: [0, 90],
    outputRange: ['0deg', '90deg'],
  });

  const animatedStyle = {
    transform: [
      { perspective: 900 },
      isFormulaLayout ? { rotateX: rotateInterpolate } : { rotateY: rotateInterpolate },
    ],
  };

  const onCardPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    Animated.timing(rot, {
      toValue: 90,
      duration: 95,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (!finished) return;
      setFlip((prev) => {
        if (!prev) {
          addXP(5);
          recordFlashcardFlip();
        }
        return !prev;
      });
      Animated.timing(rot, {
        toValue: 0,
        duration: 115,
        useNativeDriver: true,
      }).start();
    });
  }, [addXP, recordFlashcardFlip, rot]);

  const onPinPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onTogglePin(item.id);
  }, [item.id, onTogglePin]);

  return (
    <View style={isFormulaLayout ? styles.cardFormulaWrap : styles.cardCompactWrap}>
      <Pressable
        onPress={onCardPress}
        style={({ pressed }) => [pressed && styles.pressed]}
      >
        <Animated.View
          style={[
            styles.cardInner,
            isFormulaLayout && styles.cardInnerFormula,
            animatedStyle,
            flip && styles.cardFlipped,
          ]}
        >
          {!flip ? (
            isFormulaLayout ? (
              <View style={styles.formulaFace}>
                <View style={styles.formulaTopRow}>
                  <Text style={styles.catKicker}>
                    {(item.category ?? 'FORMULA').toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.formulaFront}>{item.front}</Text>
                <Text style={styles.flipHintInline}>Tap to reveal →</Text>
              </View>
            ) : (
              <View style={styles.compactFace}>
                <Text style={styles.catKicker}>
                  {(item.category ?? 'RATIO').toUpperCase()}
                </Text>
                <View style={styles.compactBody}>
                  <Text
                    style={styles.compactFront}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.62}
                  >
                    {item.front}
                  </Text>
                  <Text style={styles.flipHint}>Tap to reveal →</Text>
                </View>
              </View>
            )
          ) : isFormulaLayout ? (
            <View style={styles.formulaFace}>
              <Text style={styles.catKickerLime}>
                {(item.category ?? 'ANSWER').toUpperCase()}
              </Text>
              <Text style={styles.formulaPrimary}>{item.primary}</Text>
              {item.secondary ? (
                <Text style={styles.formulaSecondary}>{item.secondary}</Text>
              ) : null}
              {item.detail ? (
                <Text style={styles.formulaDetail}>{item.detail}</Text>
              ) : null}
              {item.trap ? (
                <View style={styles.trapBadge}>
                  <Text style={styles.trapBadgeText}>{item.trap}</Text>
                </View>
              ) : null}
            </View>
          ) : (
            <View style={styles.compactFace}>
              <Text style={styles.catKickerLime}>
                {(item.category ?? 'ANSWER').toUpperCase()}
              </Text>
              <View style={styles.compactBody}>
                <Text style={styles.compactPrimary} numberOfLines={1} adjustsFontSizeToFit>
                  {item.primary}
                </Text>
                {item.secondary ? (
                  <Text style={styles.compactSecondary} numberOfLines={1} adjustsFontSizeToFit>
                    {item.secondary}
                  </Text>
                ) : null}
                {item.detail ? (
                  <Text style={styles.compactDetail} numberOfLines={2}>
                    {item.detail}
                  </Text>
                ) : null}
              </View>
            </View>
          )}
        </Animated.View>
      </Pressable>

      <Pressable
        onPress={onPinPress}
        hitSlop={10}
        style={[styles.pinBtn, isFormulaLayout && styles.pinBtnFormula]}
      >
        <Text
          style={[
            styles.pinGlyph,
            flip && styles.pinGlyphDark,
            isPinned && styles.pinGlyphActive,
          ]}
        >
          {isPinned ? '★' : '☆'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  cardCompactWrap: {
    width: '48.3%',
  },
  cardFormulaWrap: {
    width: '100%',
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },
  cardInner: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.line,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 14,
    minHeight: 138,
    alignItems: 'stretch',
    justifyContent: 'space-between',
  },
  cardInnerFormula: {
    minHeight: 108,
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  cardFlipped: {
    backgroundColor: Colors.obsidian,
    borderColor: Colors.obsidianLine,
  },
  pinBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 5,
  },
  pinBtnFormula: {
    top: 12,
    right: 14,
  },
  pinGlyph: {
    fontSize: 16,
    color: '#A1A1AA',
    fontWeight: '700',
    lineHeight: 19,
  },
  pinGlyphDark: {
    color: '#71717A',
  },
  pinGlyphActive: {
    color: Colors.lime,
  },
  compactFace: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 12,
  },
  compactBody: {
    gap: 3,
    marginTop: 'auto',
  },
  formulaFace: {
    gap: 6,
    paddingRight: 28,
  },
  formulaTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catKicker: {
    color: Colors.cobalt,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.9,
    paddingRight: 24,
  },
  catKickerLime: {
    color: Colors.lime,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.9,
    paddingRight: 24,
  },
  flipHintInline: {
    color: Colors.inkDim,
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
  },
  compactFront: {
    color: Colors.obsidian,
    fontWeight: '900',
    fontSize: 22,
    letterSpacing: -0.4,
    textAlign: 'left',
  },
  formulaFront: {
    color: Colors.obsidian,
    fontWeight: '800',
    fontSize: 15.5,
    lineHeight: 22,
    textAlign: 'left',
  },
  flipHint: {
    color: Colors.inkDim,
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 2,
  },
  compactPrimary: {
    color: Colors.lime,
    fontWeight: '900',
    fontSize: 24,
    letterSpacing: -0.5,
    textAlign: 'left',
    fontVariant: ['tabular-nums'],
  },
  formulaPrimary: {
    color: Colors.lime,
    fontWeight: '900',
    fontSize: 17.5,
    lineHeight: 23,
    textAlign: 'left',
  },
  compactSecondary: {
    color: '#F4F4F5',
    fontWeight: '700',
    fontSize: 12.5,
    marginTop: 2,
    textAlign: 'left',
    fontVariant: ['tabular-nums'],
  },
  formulaSecondary: {
    color: '#E4E4E7',
    fontWeight: '600',
    fontSize: 12.5,
    lineHeight: 18,
    textAlign: 'left',
  },
  formulaDetail: {
    color: '#A1A1AA',
    fontWeight: '500',
    fontSize: 11.5,
    lineHeight: 16,
    textAlign: 'left',
  },
  compactDetail: {
    color: '#D4D4D8',
    fontWeight: '600',
    fontSize: 11,
    marginTop: 2,
    textAlign: 'left',
    lineHeight: 15,
  },
  trapBadge: {
    marginTop: 4,
    backgroundColor: 'rgba(200,241,53,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(200,241,53,0.32)',
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  trapBadgeText: {
    color: Colors.lime,
    fontWeight: '700',
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'left',
  },
});

export default React.memo(DojoFlipCard);
