import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Award, Flame, Shield, Sparkles, Zap } from 'lucide-react-native';
import { RewardToastItem, useHabit } from '../context/HabitContext';
import { Colors, Radii } from '../theme/colors';

const { width: SCREEN_W } = Dimensions.get('window');

const BURST_COLORS = ['#F5B700', '#10B981', '#3B82F6', '#F97316', '#FDE68A', '#34D399'];

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 68 + (i % 3) * 34;
  return {
    id: i,
    dx: Math.cos(angle) * dist,
    dy: Math.sin(angle) * dist - 42,
    size: 6 + (i % 3) * 2.5,
    color: BURST_COLORS[i % BURST_COLORS.length],
  };
});

function toneStyle(tone: RewardToastItem['tone']) {
  switch (tone) {
    case 'gold':
      return { bg: '#0B2545', border: '#F5B700', iconBg: '#F5B700', iconColor: '#0B2545' };
    case 'emerald':
      return { bg: '#065F46', border: '#34D399', iconBg: '#34D399', iconColor: '#064E3B' };
    case 'amber':
      return { bg: '#78350F', border: '#FBBF24', iconBg: '#FBBF24', iconColor: '#451A03' };
    case 'violet':
      return { bg: '#4C1D95', border: '#C4B5FD', iconBg: '#C4B5FD', iconColor: '#2E1065' };
    default:
      return { bg: '#133E73', border: '#93C5FD', iconBg: '#93C5FD', iconColor: '#0B2545' };
  }
}

function ToastIcon({ tone, color }: { tone: RewardToastItem['tone']; color: string }) {
  switch (tone) {
    case 'gold':
      return <Award size={15} color={color} strokeWidth={2.6} />;
    case 'emerald':
      return <Flame size={15} color={color} fill={color} />;
    case 'amber':
      return <Shield size={14} color={color} strokeWidth={2.6} />;
    case 'violet':
      return <Sparkles size={14} color={color} />;
    default:
      return <Zap size={14} color={color} fill={color} />;
  }
}

function MomentumToast() {
  const insets = useSafeAreaInsets();
  const { activeToast, celebrationKey } = useHabit();

  const slideY = useRef(new Animated.Value(-80)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const burstProg = useRef(new Animated.Value(0)).current;
  const burstVis = useRef(new Animated.Value(0)).current;
  const lastBurstRef = useRef(0);

  useEffect(() => {
    if (!activeToast) {
      Animated.parallel([
        Animated.timing(slideY, { toValue: -70, duration: 180, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start();
      return;
    }

    slideY.setValue(-64);
    opacity.setValue(0);
    Animated.parallel([
      Animated.spring(slideY, {
        toValue: 0,
        speed: 22,
        bounciness: 10,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
  }, [activeToast?.id, opacity, slideY]);

  useEffect(() => {
    if (celebrationKey <= 0 || celebrationKey === lastBurstRef.current) return;
    lastBurstRef.current = celebrationKey;
    burstProg.setValue(0);
    burstVis.setValue(1);
    Animated.sequence([
      Animated.timing(burstProg, { toValue: 1, duration: 680, useNativeDriver: true }),
      Animated.timing(burstVis, { toValue: 0, duration: 180, useNativeDriver: true }),
    ]).start();
  }, [celebrationKey, burstProg, burstVis]);

  const palette = activeToast ? toneStyle(activeToast.tone) : null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      {/* Confetti / Sparkle Burst */}
      {celebrationKey > 0 ? (
        <View style={[styles.burstOrigin, { top: Math.max(insets.top + 70, 96) }]}>
          {PARTICLES.map((p) => {
            const tx = burstProg.interpolate({ inputRange: [0, 1], outputRange: [0, p.dx] });
            const ty = burstProg.interpolate({ inputRange: [0, 1], outputRange: [0, p.dy] });
            const scale = burstProg.interpolate({
              inputRange: [0, 0.25, 1],
              outputRange: [0.3, 1.15, 0.2],
            });
            return (
              <Animated.View
                key={p.id}
                style={[
                  styles.particle,
                  {
                    width: p.size,
                    height: p.size,
                    borderRadius: p.size / 2,
                    backgroundColor: p.color,
                    opacity: burstVis,
                    transform: [{ translateX: tx }, { translateY: ty }, { scale }],
                  },
                ]}
              />
            );
          })}
        </View>
      ) : null}

      {/* Floating Reward Pill */}
      {activeToast && palette ? (
        <Animated.View
          style={[
            styles.toastWrap,
            {
              top: Math.max(insets.top + 10, 16),
              opacity,
              transform: [{ translateY: slideY }],
            },
          ]}
        >
          <View
            style={[
              styles.toastPill,
              { backgroundColor: palette.bg, borderColor: palette.border },
            ]}
          >
            <View style={[styles.iconCircle, { backgroundColor: palette.iconBg }]}>
              <ToastIcon tone={activeToast.tone} color={palette.iconColor} />
            </View>
            <View style={styles.textCol}>
              <Text style={styles.title} numberOfLines={1}>
                {activeToast.title}
              </Text>
              {activeToast.subtitle ? (
                <Text style={styles.subtitle} numberOfLines={1}>
                  {activeToast.subtitle}
                </Text>
              ) : null}
            </View>
          </View>
        </Animated.View>
      ) : null}
    </View>
  );
}

export default React.memo(MomentumToast);

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9000,
    alignItems: 'center',
  },
  toastWrap: {
    position: 'absolute',
    maxWidth: Math.min(360, SCREEN_W - 28),
    alignSelf: 'center',
  },
  toastPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderRadius: Radii.pill,
    paddingVertical: 8,
    paddingLeft: 9,
    paddingRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
    elevation: 9,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flexShrink: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.1,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 11,
    fontWeight: '600',
  },
  burstOrigin: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  particle: {
    position: 'absolute',
  },
});
