import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Award, Check, RefreshCw, XCircle } from 'lucide-react-native';
import { ConceptLesson } from '../../../shared/conceptsTypes';
import { Colors, Radii } from '../../theme/colors';
import SimpleExplanationCard from '../SimpleExplanationCard';
import { pickChapterCheckQuestions, ReaderPalette } from './conceptThemes';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface Props {
  lesson: ConceptLesson;
  theme: ReaderPalette;
  alreadyMastered: boolean;
  onMastered: (lessonId: string) => void;
}

function ConceptChapterCheck({ lesson, theme, alreadyMastered, onMastered }: Props) {
  const [seed, setSeed] = useState(1);
  const [picks, setPicks] = useState<Record<string, string>>({});

  useEffect(() => {
    setPicks({});
    setSeed(1);
  }, [lesson.id]);

  const questions = useMemo(() => pickChapterCheckQuestions(lesson, 3, seed), [lesson, seed]);

  const answeredCount = questions.filter((q) => picks[q.questionKey] !== undefined).length;
  const correctCount = questions.filter(
    (q) => picks[q.questionKey] && picks[q.questionKey].trim() === q.correctOption.trim()
  ).length;
  const allDone = questions.length > 0 && answeredCount === questions.length;
  const aced = allDone && correctCount === questions.length;

  useEffect(() => {
    if (aced && !alreadyMastered) {
      onMastered(lesson.id);
    }
  }, [aced, alreadyMastered, lesson.id, onMastered]);

  const handlePick = (qKey: string, option: string, correctOption: string) => {
    if (picks[qKey] !== undefined) return;
    const ok = option.trim() === correctOption.trim();
    Haptics.notificationAsync(
      ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error
    ).catch(() => {});
    setPicks((prev) => ({ ...prev, [qKey]: option }));
  };

  const handleShuffle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setPicks({});
    setSeed((s) => s + 1);
  };

  if (questions.length === 0) return null;

  return (
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: theme.surface,
          borderColor: aced || alreadyMastered ? Colors.emerald : theme.border,
        },
      ]}
    >
      <View style={styles.headRow}>
        <View style={{ flex: 1, gap: 2 }}>
          <View style={styles.titleRow}>
            <Award
              size={16}
              color={aced || alreadyMastered ? Colors.emerald : theme.blueAccent}
              strokeWidth={2.4}
            />
            <Text style={[styles.title, { color: theme.ink }]}>
              Quick Chapter Check (3 Qs)
            </Text>
          </View>
          <Text style={[styles.sub, { color: theme.muted }]}>
            Instant offline recall — score 3/3 to earn the Mastery badge.
          </Text>
        </View>
        <Pressable
          onPress={handleShuffle}
          style={[
            styles.shuffleBtn,
            { backgroundColor: theme.chipBg, borderColor: theme.chipBorder },
          ]}
          accessibilityLabel="Load 3 new questions"
        >
          <RefreshCw size={12} color={theme.accentText} strokeWidth={2.4} />
          <Text style={[styles.shuffleTxt, { color: theme.accentText }]}>New 3</Text>
        </Pressable>
      </View>

      {allDone ? (
        <View
          style={[
            styles.scoreBanner,
            {
              backgroundColor: aced ? theme.sageBg : theme.amberBg,
              borderColor: aced ? theme.sageBorder : theme.amberBorder,
            },
          ]}
        >
          <Text
            style={[
              styles.scoreBannerTxt,
              { color: aced ? theme.sageInk : theme.amberInk },
            ]}
          >
            {aced
              ? `3/3 Mastered! This chapter is locked in.`
              : `Score: ${correctCount}/${questions.length} · Check the steps below and try 3 new questions.`}
          </Text>
        </View>
      ) : alreadyMastered ? (
        <View
          style={[
            styles.scoreBanner,
            { backgroundColor: theme.sageBg, borderColor: theme.sageBorder },
          ]}
        >
          <Text style={[styles.scoreBannerTxt, { color: theme.sageInk }]}>
            Previously mastered (3/3) — keep sharp with another round anytime.
          </Text>
        </View>
      ) : null}

      <View style={styles.qList}>
        {questions.map((q, qIdx) => {
          const chosen = picks[q.questionKey];
          const answered = chosen !== undefined;
          const isRight = answered && chosen.trim() === q.correctOption.trim();

          return (
            <View
              key={`${q.questionKey}-${seed}`}
              style={[
                styles.qCard,
                { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.qMeta, { color: theme.subtle }]}>
                Check {qIdx + 1} · {q.subtopic}
                {q.sourceLabel ? ` · ${q.sourceLabel}` : ''}
              </Text>
              <Text style={[styles.qPrompt, { color: theme.ink }]}>{q.prompt}</Text>

              <View style={styles.opts}>
                {q.options.map((opt, idx) => {
                  const picked = chosen === opt;
                  const rightOpt = answered && opt.trim() === q.correctOption.trim();
                  const wrongOpt = picked && !isRight;
                  return (
                    <Pressable
                      key={`${q.questionKey}-${idx}-${opt}`}
                      disabled={answered}
                      onPress={() => handlePick(q.questionKey, opt, q.correctOption)}
                      style={[
                        styles.optBtn,
                        {
                          backgroundColor: rightOpt
                            ? theme.sageBg
                            : wrongOpt
                            ? theme.roseBg
                            : theme.surface,
                          borderColor: rightOpt
                            ? theme.isDark
                              ? theme.sageInk
                              : Colors.emerald
                            : wrongOpt
                            ? theme.isDark
                              ? theme.roseInk
                              : Colors.crimson
                            : theme.border,
                        },
                        answered && !rightOpt && !wrongOpt && { opacity: 0.78 },
                      ]}
                    >
                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: rightOpt
                              ? Colors.emerald
                              : wrongOpt
                              ? Colors.crimson
                              : theme.chipBg,
                          },
                        ]}
                      >
                        {rightOpt ? (
                          <Check size={11} color="#FFFFFF" strokeWidth={3} />
                        ) : wrongOpt ? (
                          <XCircle size={11} color="#FFFFFF" strokeWidth={2.5} />
                        ) : (
                          <Text style={[styles.badgeTxt, { color: theme.accentText }]}>
                            {OPTION_LETTERS[idx] ?? String(idx + 1)}
                          </Text>
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optTxt,
                          {
                            color: rightOpt
                              ? theme.sageInk
                              : wrongOpt
                              ? theme.roseInk
                              : theme.ink,
                          },
                        ]}
                      >
                        {opt}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {answered ? (
                <SimpleExplanationCard
                  topicId={q.topicId}
                  rawExplanation={q.explanation}
                  correctOption={q.correctOption}
                  trapTag={q.trapTag}
                  subtopic={q.subtopic}
                  questionKey={q.questionKey}
                  cardId={q.cardId}
                  prompt={q.prompt}
                  richExplanation={q.richExplanation}
                  sourceLabel={q.sourceLabel}
                  mode={isRight ? 'solved' : 'wrong'}
                  compact
                />
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default React.memo(ConceptChapterCheck);

const styles = StyleSheet.create({
  wrap: {
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 16,
    gap: 13,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  sub: {
    fontSize: 13.5,
    fontWeight: '500',
    lineHeight: 19,
  },
  shuffleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: Radii.pill,
    paddingHorizontal: 11,
    paddingVertical: 6.5,
  },
  shuffleTxt: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  scoreBanner: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  scoreBannerTxt: {
    fontSize: 13.5,
    fontWeight: '700',
    lineHeight: 19,
  },
  qList: {
    gap: 12,
  },
  qCard: {
    borderWidth: 1,
    borderRadius: 13,
    padding: 14,
    gap: 10,
  },
  qMeta: {
    fontSize: 11.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  qPrompt: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 22,
    fontVariant: ['tabular-nums'],
  },
  opts: {
    gap: 8,
  },
  optBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.2,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  badge: {
    width: 24,
    height: 24,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  optTxt: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
    lineHeight: 20.5,
    fontVariant: ['tabular-nums'],
  },
});
