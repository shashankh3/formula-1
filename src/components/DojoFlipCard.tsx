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
                  {item.category ? (
                    <View style={styles.catTag}>
                      <Text style={styles.catTagText}>{item.category}</Text>
                    </View>
                  ) : null}
                  <Text style={styles.flipHintInline}>↻ Tap to flip</Text>
                </View>
                <Text style={styles.formulaFront}>{item.front}</Text>
              </View>
            ) : (
              <>
                <Text
                  style={styles.compactFront}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.62}
                >
                  {item.front}
                </Text>
                <Text style={styles.flipHint}>↻ FLIP</Text>
              </>
            )
          ) : isFormulaLayout ? (
            <View style={styles.formulaFace}>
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
            <>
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
            </>
          )}
        </Animated.View>
      </Pressable>

      <Pressable
        onPress={onPinPress}
        hitSlop={10}
        style={[styles.pinBtn, isFormulaLayout && styles.pinBtnFormula]}
      >
        <Text style={[styles.pinGlyph, isPinned && styles.pinGlyphActive]}>
          {isPinned ? '★' : '☆'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  cardCompactWrap: {
    width: '31%',
  },
  cardFormulaWrap: {
    width: '100%',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  cardInner: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderBottomWidth: 4,
    borderBottomColor: '#CECECE',
    borderRadius: 16,
    padding: 8,
    minHeight: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInnerFormula: {
    minHeight: 88,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  cardFlipped: {
    backgroundColor: '#D7FFB8',
    borderColor: '#88E23B',
    borderBottomColor: '#58A700',
  },
  pinBtn: {
    position: 'absolute',
    top: 4,
    right: 6,
    zIndex: 5,
  },
  pinBtnFormula: {
    top: 10,
    right: 12,
  },
  pinGlyph: {
    fontSize: 15,
    color: '#CFCFCF',
    fontWeight: '700',
    lineHeight: 18,
  },
  pinGlyphActive: {
    color: Colors.goldLip,
  },
  formulaFace: {
    gap: 6,
    paddingRight: 26,
  },
  formulaTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catTag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catTagText: {
    color: '#4B5563',
    fontSize: 11,
    fontWeight: '700',
  },
  flipHintInline: {
    color: '#9CA3AF',
    fontSize: 11,
    fontWeight: '600',
  },
  compactFront: {
    color: '#4B4B4B',
    fontWeight: '900',
    fontSize: 20,
    textAlign: 'center',
  },
  formulaFront: {
    color: '#374151',
    fontWeight: '800',
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'left',
  },
  flipHint: {
    color: '#AFAFAF',
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 6,
  },
  compactPrimary: {
    color: '#58A700',
    fontWeight: '900',
    fontSize: 18,
    textAlign: 'center',
  },
  formulaPrimary: {
    color: '#2E7D32',
    fontWeight: '900',
    fontSize: 16.5,
    lineHeight: 22,
    textAlign: 'left',
  },
  compactSecondary: {
    color: '#4B4B4B',
    fontWeight: '800',
    fontSize: 11,
    marginTop: 2,
    textAlign: 'center',
  },
  formulaSecondary: {
    color: '#374151',
    fontWeight: '700',
    fontSize: 12.5,
    lineHeight: 17,
    textAlign: 'left',
  },
  formulaDetail: {
    color: '#4B5563',
    fontWeight: '600',
    fontSize: 11.5,
    lineHeight: 16,
    textAlign: 'left',
  },
  compactDetail: {
    color: '#777777',
    fontWeight: '700',
    fontSize: 9,
    marginTop: 3,
    textAlign: 'center',
    lineHeight: 12,
  },
  trapBadge: {
    marginTop: 2,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  trapBadgeText: {
    color: '#92400E',
    fontWeight: '800',
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'left',
  },
});

export default React.memo(DojoFlipCard);
