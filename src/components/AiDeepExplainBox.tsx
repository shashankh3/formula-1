import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AlertTriangle, Bookmark, Clock, MessageSquare, Sparkles } from 'lucide-react-native';
import { AiQuestionContext, AiTutorExplanationDTO } from '../../shared/types';
import { requestAiExplanation } from '../services/neonBackend';
import { Colors, Radii } from '../theme/colors';

const memoryCache = new Map<string, AiTutorExplanationDTO>();

interface Props {
  question: AiQuestionContext;
  onAskDoubt?: (question: AiQuestionContext) => void;
  compact?: boolean;
}

export default function AiDeepExplainBox({ question, onAskDoubt, compact = false }: Props) {
  const outcomeTag = question.isSkipped
    ? 'skipped'
    : question.chosenOption && question.chosenOption.trim() !== question.correctOption.trim()
    ? `wrong:${question.chosenOption.trim()}`
    : question.chosenOption
    ? 'solved'
    : 'review';
  const cacheKey = `${question.questionKey}|${question.correctOption}|${outcomeTag}`;

  const [data, setData] = useState<AiTutorExplanationDTO | null>(
    () => memoryCache.get(cacheKey) ?? null
  );
  const [expanded, setExpanded] = useState<boolean>(Boolean(memoryCache.has(cacheKey)) && !compact);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLoad = async () => {
    if (loading) return;
    if (data) {
      setExpanded((e) => !e);
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setLoading(true);
    setErrorMsg(null);
    setExpanded(true);
    try {
      const res = await requestAiExplanation(question);
      memoryCache.set(cacheKey, res.explanation);
      setData(res.explanation);
    } catch (err: any) {
      const msg = err?.message || 'Could not load deep breakdown right now.';
      setErrorMsg(
        msg.toLowerCase().includes('not configured')
          ? 'Deep breakdown unavailable right now. Please try again shortly.'
          : msg
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.btnRow}>
        <Pressable
          onPress={handleLoad}
          style={({ pressed }) => [
            styles.aiBtn,
            compact && styles.aiBtnCompact,
            pressed && { opacity: 0.88 },
          ]}
        >
          {loading ? (
            <ActivityIndicator size="small" color={Colors.reserveGoldBright} />
          ) : (
            <Sparkles size={compact ? 12 : 14} color={Colors.reserveGoldBright} strokeWidth={2.5} />
          )}
          <Text style={[styles.aiBtnTxt, compact && { fontSize: 12.5 }]}>
            {loading
              ? 'Preparing simple breakdown…'
              : data
              ? expanded
                ? 'Hide AI explanation'
                : 'Show AI explanation'
              : 'Ask AI for deeper help'}
          </Text>
        </Pressable>

        {onAskDoubt ? (
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              onAskDoubt(question);
            }}
            style={({ pressed }) => [styles.doubtBtn, pressed && { opacity: 0.85 }]}
          >
            <MessageSquare size={14} color={Colors.navyDeep} strokeWidth={2.2} />
            <Text style={styles.doubtBtnTxt}>Ask doubt</Text>
          </Pressable>
        ) : null}
      </View>

      {expanded && errorMsg ? (
        <View style={styles.errBox}>
          <Text style={styles.errTxt}>{errorMsg}</Text>
        </View>
      ) : null}

      {expanded && data ? (
        <View style={styles.card}>
          <View style={styles.cardHead}>
            <Text style={styles.cardTitle}>{data.headline}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeTxt}>{data.cached ? 'SAVED BREAKDOWN' : 'MENTOR BREAKDOWN'}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>CORE RULE</Text>
            <Text style={styles.body}>{data.coreConcept}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>SIMPLE INTUITION</Text>
            <Text style={styles.body}>{data.intuition}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>FASTEST EXAM STEPS</Text>
            <View style={{ gap: 5 }}>
              {data.examShortcutSteps.map((step, i) => (
                <View key={i} style={styles.stepRow}>
                  <View style={styles.stepNum}>
                    <Text style={styles.stepNumTxt}>{i + 1}</Text>
                  </View>
                  <Text style={styles.stepTxt}>{step}</Text>
                </View>
              ))}
            </View>
            <View style={styles.ansPill}>
              <Text style={styles.ansPillTxt}>{data.answerVerification}</Text>
            </View>
          </View>

          {data.alternativeMethod ? (
            <View style={styles.altBox}>
              <Text style={styles.altLabel}>CROSS-CHECK / ALT TRICK</Text>
              <Text style={styles.altTxt}>{data.alternativeMethod}</Text>
            </View>
          ) : null}

          <View style={styles.trapBox}>
            <AlertTriangle size={13} color="#991B1B" strokeWidth={2.5} />
            <Text style={styles.trapTxt}>{data.traditionalTrapCheck}</Text>
          </View>

          <View style={styles.hookBox}>
            <Bookmark size={12} color={Colors.navyDeep} strokeWidth={2.5} />
            <Text style={styles.hookTxt}>
              <Text style={{ fontWeight: '900' }}>Hook: </Text>
              {data.memoryHook}
            </Text>
          </View>

          <View style={styles.metaRow}>
            <Clock size={11} color={Colors.slateDim} />
            <Text style={styles.metaTxt}>{data.timeBudgetTip}</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  aiBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: Colors.navyDeep,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  aiBtnCompact: {
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  aiBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 13,
    fontWeight: '700',
  },
  doubtBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  doubtBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 13,
    fontWeight: '700',
  },
  errBox: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 10,
    padding: 9,
  },
  errTxt: {
    color: '#92400E',
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    borderRadius: 14,
    padding: 13,
    gap: 9,
  },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '900',
    flex: 1,
  },
  badge: {
    backgroundColor: Colors.navyTint,
    borderRadius: Radii.pill,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeTxt: {
    color: Colors.navyMid,
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  section: {
    gap: 4,
  },
  label: {
    color: Colors.slateDim,
    fontSize: 12,
    fontWeight: '700',
  },
  body: {
    color: Colors.slateText,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
  },
  stepNum: {
    width: 19,
    height: 19,
    borderRadius: 99,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumTxt: {
    color: Colors.navyDeep,
    fontSize: 10,
    fontWeight: '900',
  },
  stepTxt: {
    flex: 1,
    color: Colors.slateText,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
  },
  ansPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.emeraldLight,
    borderWidth: 1,
    borderColor: Colors.emeraldBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 4,
  },
  ansPillTxt: {
    color: '#065F46',
    fontSize: 11.5,
    fontWeight: '900',
  },
  altBox: {
    backgroundColor: Colors.slateCanvas,
    borderRadius: 10,
    padding: 9,
    gap: 2,
  },
  altLabel: {
    color: Colors.navyMid,
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  altTxt: {
    color: Colors.slateMuted,
    fontSize: 11.8,
    fontWeight: '700',
    lineHeight: 16,
  },
  trapBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    borderRadius: 10,
    padding: 9,
  },
  trapTxt: {
    flex: 1,
    color: '#991B1B',
    fontSize: 11.8,
    fontWeight: '700',
    lineHeight: 16.5,
  },
  hookBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: Colors.reserveGoldLight,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  hookTxt: {
    flex: 1,
    color: Colors.navyDeep,
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaTxt: {
    flex: 1,
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15,
  },
});
