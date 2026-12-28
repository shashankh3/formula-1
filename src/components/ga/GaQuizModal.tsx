import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Flag,
  Grid2x2,
  SkipForward,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react-native';
import {
  GaSessionConfig,
  scoreGaSession,
} from '../../../shared/gaEngine';
import {
  GaLang,
  getGaPillarMap,
  getGaUi,
  getMonthLabel,
  getQuestionFormatLabel,
  getSourceKindLabel,
} from '../../../shared/gaHindi';
import { expandGaAbbreviations } from '../../../shared/gaAbbreviations';
import { GaQuestion } from '../../../shared/gaTypes';
import { AiQuestionContext } from '../../../shared/types';
import { Colors, Radii } from '../../theme/colors';
import AiCoachModal from '../AiCoachModal';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function formatTag(format: GaQuestion['format'], lang: GaLang): string {
  return getQuestionFormatLabel(format, lang);
}

interface Props {
  session: GaSessionConfig | null;
  bookmarkedIds: Set<string>;
  lang?: GaLang;
  onChangeLang?: (lang: GaLang) => void;
  onToggleBookmarkQuestion: (id: string) => void;
  onComplete: (params: {
    session: GaSessionConfig;
    answersById: Record<string, number | null>;
    elapsedById: Record<string, number>;
    totalTimeSec: number;
  }) => void;
  onAskTutor: (ctx: AiQuestionContext) => void;
  onClose: () => void;
}

export default function GaQuizModal({
  session,
  bookmarkedIds,
  lang = 'en',
  onChangeLang,
  onToggleBookmarkQuestion,
  onComplete,
  onAskTutor,
  onClose,
}: Props) {
  const isHi = lang === 'hi';
  const ui = getGaUi(lang);
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [remainingSec, setRemainingSec] = useState<number | null>(null);
  const [elapsedTotal, setElapsedTotal] = useState(0);
  const [tutorCtx, setTutorCtx] = useState<AiQuestionContext | null>(null);

  const qStartRef = useRef<number>(Date.now());
  const elapsedByIdRef = useRef<Record<string, number>>({});
  const completedRef = useRef(false);
  const questionLockedRef = useRef<Set<string>>(new Set());

  const isMockStrict = session?.mode === 'full-mock';

  useEffect(() => {
    if (!session) return;
    setIndex(0);
    setAnswers({});
    setMarked(new Set());
    setPaletteOpen(false);
    setSubmitted(false);
    setRemainingSec(session.timeLimitSec);
    setElapsedTotal(0);
    setTutorCtx(null);
    qStartRef.current = Date.now();
    elapsedByIdRef.current = {};
    completedRef.current = false;
    questionLockedRef.current = new Set();
  }, [session?.id]);

  // Timer tick
  useEffect(() => {
    if (!session || submitted) return;
    const id = setInterval(() => {
      setElapsedTotal((t) => t + 1);
      setRemainingSec((prev) => {
        if (prev === null) return null;
        return prev <= 1 ? 0 : prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [session?.id, submitted]);

  // Auto-submit on clock expiry
  useEffect(() => {
    if (session && !submitted && remainingSec === 0) {
      finalizeSession();
    }
  }, [remainingSec, submitted, session]);

  const recordQuestionTime = (qId?: string) => {
    if (!qId) return;
    if (questionLockedRef.current.has(qId)) {
      qStartRef.current = Date.now();
      return;
    }
    const delta = Math.max(0, Date.now() - qStartRef.current);
    elapsedByIdRef.current[qId] = (elapsedByIdRef.current[qId] ?? 0) + delta;
    qStartRef.current = Date.now();
  };

  const finalizeSession = () => {
    if (!session || completedRef.current) return;
    completedRef.current = true;
    const activeQ = session.questions[index];
    recordQuestionTime(activeQ?.id);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setPaletteOpen(false);
    setSubmitted(true);
    onComplete({
      session,
      answersById: answers,
      elapsedById: elapsedByIdRef.current,
      totalTimeSec: elapsedTotal,
    });
  };

  const summary = useMemo(() => {
    if (!session || !submitted) return null;
    return scoreGaSession(session.questions, answers, lang);
  }, [session, submitted, answers, lang]);

  if (!session) return null;
  const q = session.questions[index];
  if (!q) return null;

  const meta = getGaPillarMap(lang)[q.pillar];
  const chosen = answers[q.id];
  const hasChosen = chosen !== undefined && chosen !== null;
  const revealFeedback = submitted || (!isMockStrict && hasChosen);
  const isBookmarked = bookmarkedIds.has(q.id);
  const isMarked = marked.has(q.id);
  const answeredCount = session.questions.filter(
    (item) => answers[item.id] !== undefined && answers[item.id] !== null
  ).length;

  const goTo = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= session.questions.length) return;
    recordQuestionTime(q.id);
    setIndex(nextIdx);
    setPaletteOpen(false);
  };

  const pickOption = (optIdx: number) => {
    if (submitted) return;
    if (!isMockStrict && hasChosen) return;
    Haptics.impactAsync(
      !isMockStrict
        ? optIdx === q.correctIndex
          ? Haptics.ImpactFeedbackStyle.Light
          : Haptics.ImpactFeedbackStyle.Medium
        : Haptics.ImpactFeedbackStyle.Light
    ).catch(() => {});
    recordQuestionTime(q.id);
    if (!isMockStrict) questionLockedRef.current.add(q.id);
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  };

  const toggleMark = () => {
    Haptics.selectionAsync().catch(() => {});
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(q.id)) next.delete(q.id);
      else next.add(q.id);
      return next;
    });
  };

  const triggerAskTutor = () => {
    const passageBlock = q.caseletPassage
      ? `${q.caseletTitle ? `[${q.caseletTitle}] ` : ''}${q.caseletPassage}\n\n`
      : '';
    const stmtBlock = q.statements ? '\n' + q.statements.join('\n') : '';
    const matchBlock = q.matchPairs
      ? '\n' + q.matchPairs.map((p) => `${p.left} — ${p.right}`).join('\n')
      : '';
    // Render AiCoachModal directly inside this Modal so iOS UIKit never drops a sibling presentation.
    setTutorCtx({
      questionKey: `ga:${q.id}`,
      topicId: `ga-${q.pillar}`,
      subtopic: `RBI Grade A GA · ${meta.shortLabel}`,
      prompt: `${passageBlock}${q.prompt}${stmtBlock}${matchBlock}`,
      options: q.options,
      correctOption: q.options[q.correctIndex],
      chosenOption: hasChosen ? q.options[chosen] : undefined,
      isSkipped: !hasChosen,
      baseExplanation: `${q.explanation}${q.trapNote ? ` Trap: ${q.trapNote}` : ''} [Source: ${q.sourceLabel}, ${q.verifiedAsOf}]`,
    });
  };

  const qSeen = new Set<string>();
  const exQ = (t: string) => (isHi ? t : expandGaAbbreviations(t, { seen: qSeen }));

  return (
    <Modal visible animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <View style={styles.root}>
        {/* Top Bar */}
        <View style={[styles.topBar, { paddingTop: Math.max(insets.top + 8, 12) }]}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              onClose();
            }}
            style={styles.topIconBtn}
          >
            <X size={20} color="#FFFFFF" strokeWidth={2.3} />
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.topTitle} numberOfLines={1}>
              {submitted ? `${session.title} · ${ui.labels.reviewSuffix}` : session.title}
            </Text>
            <Text style={styles.topSub}>
              {isHi
                ? `प्रश्न ${index + 1}/${session.questions.length} · ${answeredCount} ${ui.labels.answeredWord} · ${ui.labels.negThird}`
                : `Q${index + 1}/${session.questions.length} · ${answeredCount} answered · −⅓ neg`}
            </Text>
          </View>

          {onChangeLang ? (
            <Pressable
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                onChangeLang(isHi ? 'en' : 'hi');
              }}
              style={[styles.topIconBtn, { paddingHorizontal: 9, width: 'auto', backgroundColor: isHi ? Colors.reserveGoldBright : 'rgba(255,255,255,0.14)' }]}
            >
              <Text style={{ fontSize: 11, fontWeight: '900', color: isHi ? Colors.navyDeep : '#FFFFFF' }}>
                {isHi ? 'हिंदी' : 'EN'}
              </Text>
            </Pressable>
          ) : null}

          {!submitted && remainingSec !== null ? (
            <View style={[styles.timerPill, remainingSec <= 120 && styles.timerPillUrgent]}>
              <Clock size={12} color={remainingSec <= 120 ? '#FECACA' : Colors.reserveGoldBright} />
              <Text style={styles.timerTxt}>{formatClock(remainingSec)}</Text>
            </View>
          ) : null}

          <Pressable
            onPress={() => setPaletteOpen(true)}
            style={styles.topIconBtn}
          >
            <Grid2x2 size={18} color="#FFFFFF" strokeWidth={2.2} />
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.round(((index + 1) / session.questions.length) * 100)}%` },
            ]}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={{ padding: 16, paddingBottom: 112 + insets.bottom, gap: 13 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Summary Banner after Submit */}
          {submitted && summary ? (
            <View style={styles.scoreCard}>
              <View style={styles.scoreHead}>
                <View style={styles.trophyWrap}>
                  <Trophy size={20} color={Colors.navyDeep} strokeWidth={2.3} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.scoreTitle}>
                    {ui.labels.netScore}: {summary.netMarks} / {summary.total}
                  </Text>
                  <Text style={styles.scoreSub}>
                    {ui.stats.accuracy} {summary.accuracyPct}% · {isHi ? 'समय' : 'Time'} {formatClock(elapsedTotal)}
                  </Text>
                </View>
              </View>

              <View style={styles.scoreMetrics}>
                <View style={[styles.scoreChip, { backgroundColor: Colors.emeraldLight }]}>
                  <Text style={[styles.scoreChipVal, { color: '#065F46' }]}>+{summary.correct}</Text>
                  <Text style={styles.scoreChipLbl}>{ui.labels.right}</Text>
                </View>
                <View style={[styles.scoreChip, { backgroundColor: Colors.crimsonLight }]}>
                  <Text style={[styles.scoreChipVal, { color: '#991B1B' }]}>
                    −{summary.negativeMarks.toFixed(2)}
                  </Text>
                  <Text style={styles.scoreChipLbl}>{summary.wrong} {ui.labels.wrong}</Text>
                </View>
                <View style={[styles.scoreChip, { backgroundColor: '#F1F5F9' }]}>
                  <Text style={[styles.scoreChipVal, { color: Colors.slateMuted }]}>{summary.skipped}</Text>
                  <Text style={styles.scoreChipLbl}>{ui.labels.skipped}</Text>
                </View>
              </View>

              {summary.pillarBreakdown.length > 0 ? (
                <View style={styles.pillarBreak}>
                  <Text style={styles.pillarBreakTitle}>{ui.labels.sectionWiseNet}</Text>
                  {summary.pillarBreakdown.map((pb) => (
                    <View key={pb.pillarId} style={styles.pbRow}>
                      <Text style={styles.pbLabel}>{pb.label}</Text>
                      <Text style={styles.pbCounts}>
                        {pb.correct}✓ {pb.wrong}✗ {pb.skipped}—
                      </Text>
                      <Text
                        style={[
                          styles.pbNet,
                          pb.netMarks < 0 ? { color: Colors.crimson } : { color: Colors.navyDeep },
                        ]}
                      >
                        {pb.netMarks}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          ) : null}

          {/* Question Metadata Strip */}
          <View style={styles.metaRow}>
            <View style={[styles.tagPill, { backgroundColor: meta.softBg, borderColor: meta.border }]}>
              <Text style={[styles.tagPillTxt, { color: meta.color }]}>{meta.shortLabel}</Text>
            </View>
            <View style={styles.tagPillNeutral}>
              <Text style={styles.tagPillNeutralTxt}>{formatTag(q.format, lang)}</Text>
            </View>
            {q.negativeStem ? (
              <View style={styles.notPill}>
                <AlertTriangle size={11} color="#991B1B" strokeWidth={2.5} />
                <Text style={styles.notPillTxt}>{ui.labels.negativeStem}</Text>
              </View>
            ) : null}
            <View style={{ flex: 1 }} />
            <Pressable onPress={toggleMark} style={[styles.miniAction, isMarked && styles.miniActionMark]}>
              <Flag
                size={14}
                color={isMarked ? '#92400E' : Colors.slateDim}
                fill={isMarked ? '#F5B700' : 'none'}
              />
            </Pressable>
            <Pressable
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                onToggleBookmarkQuestion(q.id);
              }}
              style={[styles.miniAction, isBookmarked && styles.miniActionSave]}
            >
              <Bookmark
                size={14}
                color={isBookmarked ? Colors.navyDeep : Colors.slateDim}
                fill={isBookmarked ? Colors.navyDeep : 'none'}
              />
            </Pressable>
          </View>

          {/* Question Sheet */}
          <View style={styles.questionCard}>
            {q.caseletPassage ? (
              <View style={styles.caseletBox}>
                <Text style={styles.caseletTitle}>
                  {q.caseletTitle ?? ui.labels.caseletPassage}
                </Text>
                <Text style={styles.caseletBody}>{exQ(q.caseletPassage)}</Text>
              </View>
            ) : null}
            <Text style={styles.prompt}>
              {q.format === 'acronym' ? q.prompt : exQ(q.prompt)}
            </Text>

            {q.statements && q.statements.length > 0 ? (
              <View style={styles.statementBox}>
                {q.statements.map((st, sIdx) => (
                  <Text key={sIdx} style={styles.statementTxt}>
                    {q.format === 'acronym' ? st : exQ(st)}
                  </Text>
                ))}
              </View>
            ) : null}

            {q.matchPairs && q.matchPairs.length > 0 ? (
              <View style={styles.matchTable}>
                <View style={styles.matchHeader}>
                  <Text style={styles.matchHeaderTxt}>
                    {q.matchListTitle?.[0] ?? ui.labels.list1}
                  </Text>
                  <Text style={styles.matchHeaderTxt}>
                    {q.matchListTitle?.[1] ?? ui.labels.list2}
                  </Text>
                </View>
                {q.matchPairs.map((pair, pIdx) => (
                  <View key={pIdx} style={[styles.matchRow, pIdx % 2 === 1 && styles.matchRowAlt]}>
                    <Text style={styles.matchCell}>{pair.left}</Text>
                    <Text style={styles.matchCell}>{pair.right}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            <Text style={styles.srcNote}>
              {getSourceKindLabel(q.sourceKind, lang)} · {getMonthLabel(q.monthBucket, lang)} · {ui.labels.verifiedLabel} {q.verifiedAsOf}
            </Text>
          </View>

          {/* Options (A-E) */}
          <View style={{ gap: 9 }}>
            {q.options.map((opt, oIdx) => {
              const isSelected = chosen === oIdx;
              const isCorrectOpt = oIdx === q.correctIndex;
              const cardStyles: StyleProp<ViewStyle>[] = [styles.optCard];
              const badgeStyles: StyleProp<ViewStyle>[] = [styles.optLetter];
              let letterColor: string = Colors.navyDeep;

              if (revealFeedback) {
                if (isCorrectOpt) {
                  cardStyles.push(styles.optCorrect);
                  badgeStyles.push(styles.optLetterCorrect);
                  letterColor = '#FFFFFF';
                } else if (isSelected && !isCorrectOpt) {
                  cardStyles.push(styles.optWrong);
                  badgeStyles.push(styles.optLetterWrong);
                  letterColor = '#FFFFFF';
                }
              } else if (isSelected) {
                cardStyles.push(styles.optSelected);
                badgeStyles.push(styles.optLetterSelected);
                letterColor = '#FFFFFF';
              }

              return (
                <Pressable
                  key={oIdx}
                  onPress={() => pickOption(oIdx)}
                  style={({ pressed }) => [cardStyles, pressed && !revealFeedback && { opacity: 0.9 }]}
                >
                  <View style={badgeStyles}>
                    <Text style={[styles.optLetterTxt, { color: letterColor }]}>
                      {OPTION_LETTERS[oIdx] ?? oIdx + 1}
                    </Text>
                  </View>
                  <Text style={styles.optTxt}>{opt}</Text>
                  {revealFeedback && isCorrectOpt ? (
                    <CheckCircle2 size={18} color={Colors.emerald} strokeWidth={2.5} />
                  ) : revealFeedback && isSelected && !isCorrectOpt ? (
                    <XCircle size={18} color={Colors.crimson} strokeWidth={2.5} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {/* Rationale Box */}
          {revealFeedback ? (
            <View style={styles.rationaleCard}>
              <View style={styles.ratHead}>
                <Text style={styles.ratTitle}>
                  {hasChosen
                    ? chosen === q.correctIndex
                      ? ui.labels.correctBadge
                      : ui.labels.incorrectBadge
                    : ui.labels.skippedBadge}
                </Text>
                <Text style={styles.ratSrc}>{q.sourceLabel}</Text>
              </View>
              <Text style={styles.ratBody}>{exQ(q.explanation)}</Text>
              {q.trapNote ? (
                <View style={styles.trapBox}>
                  <AlertTriangle size={13} color="#92400E" strokeWidth={2.4} />
                  <Text style={styles.trapBoxTxt}>{exQ(q.trapNote)}</Text>
                </View>
              ) : null}
              <Pressable onPress={triggerAskTutor} style={styles.aiBtn}>
                <Sparkles size={14} color={Colors.reserveGoldBright} />
                <Text style={styles.aiBtnTxt}>{ui.labels.askTutorDeep}</Text>
              </Pressable>
            </View>
          ) : null}
        </ScrollView>

        {/* Bottom Dock */}
        <View style={[styles.dock, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <Pressable
            disabled={index === 0}
            onPress={() => goTo(index - 1)}
            style={[styles.dockIconBtn, index === 0 && { opacity: 0.35 }]}
          >
            <ArrowLeft size={18} color={Colors.navyDeep} strokeWidth={2.4} />
          </Pressable>

          {!submitted && hasChosen && isMockStrict ? (
            <Pressable
              onPress={() => setAnswers((prev) => ({ ...prev, [q.id]: null }))}
              style={styles.clearBtn}
            >
              <Text style={styles.clearBtnTxt}>{ui.actions.clear}</Text>
            </Pressable>
          ) : null}

          {!submitted && index === session.questions.length - 1 ? (
            <Pressable onPress={finalizeSession} style={styles.submitBtn}>
              <CheckCircle2 size={16} color={Colors.navyDeep} strokeWidth={2.5} />
              <Text style={styles.submitBtnTxt}>{ui.actions.submitTest}</Text>
            </Pressable>
          ) : index < session.questions.length - 1 ? (
            <Pressable
              onPress={() => goTo(index + 1)}
              style={hasChosen || submitted ? styles.nextBtn : styles.skipBtn}
            >
              {hasChosen || submitted ? (
                <>
                  <Text style={styles.nextBtnTxt}>{ui.actions.nextQuestion}</Text>
                  <ArrowRight size={16} color="#FFFFFF" strokeWidth={2.4} />
                </>
              ) : (
                <>
                  <SkipForward size={15} color={Colors.navyDeep} strokeWidth={2.4} />
                  <Text style={styles.skipBtnTxt}>{ui.actions.skipZero}</Text>
                </>
              )}
            </Pressable>
          ) : (
            <Pressable onPress={onClose} style={styles.nextBtn}>
              <Text style={styles.nextBtnTxt}>{ui.actions.done}</Text>
            </Pressable>
          )}

          {!submitted && index < session.questions.length - 1 ? (
            <Pressable onPress={finalizeSession} style={styles.finishChip}>
              <Text style={styles.finishChipTxt}>{ui.actions.finish}</Text>
            </Pressable>
          ) : null}
        </View>

        {/* IBPS/RBI CBT Question Palette Drawer */}
        <Modal visible={paletteOpen} transparent animationType="fade" onRequestClose={() => setPaletteOpen(false)}>
          <View style={styles.paletteOverlay}>
            <Pressable style={{ flex: 1 }} onPress={() => setPaletteOpen(false)} />
            <View style={[styles.paletteSheet, { paddingBottom: Math.max(insets.bottom + 12, 20) }]}>
              <View style={styles.paletteHead}>
                <Text style={styles.paletteTitle}>{ui.labels.questionPalette} ({answeredCount}/{session.questions.length})</Text>
                <Pressable onPress={() => setPaletteOpen(false)}>
                  <X size={20} color={Colors.navyDeep} />
                </Pressable>
              </View>
              <View style={styles.legendRow}>
                <Text style={styles.legendItem}>■ {ui.labels.legendAnswered}</Text>
                <Text style={styles.legendItem}>■ {ui.labels.legendMarked}</Text>
                <Text style={styles.legendItem}>■ {ui.labels.legendSkipped}</Text>
              </View>
              <ScrollView contentContainerStyle={styles.paletteGrid}>
                {session.questions.map((item, i) => {
                  const ans = answers[item.id];
                  const isAns = ans !== undefined && ans !== null;
                  const isM = marked.has(item.id);
                  const isCurr = i === index;
                  const isOk = submitted && isAns && ans === item.correctIndex;
                  const isBad = submitted && isAns && ans !== item.correctIndex;

                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => goTo(i)}
                      style={[
                        styles.pCell,
                        isAns && !submitted && styles.pCellAns,
                        isM && !submitted && styles.pCellMark,
                        isOk && styles.pCellAns,
                        isBad && styles.pCellBad,
                        isCurr && styles.pCellCurr,
                      ]}
                    >
                      <Text
                        style={[
                          styles.pCellTxt,
                          (isAns || isBad) && !isM && { color: '#FFFFFF' },
                        ]}
                      >
                        {i + 1}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </View>
        </Modal>

        <AiCoachModal
          visible={tutorCtx !== null}
          onClose={() => setTutorCtx(null)}
          questionContext={tutorCtx}
        />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  topIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  topSub: {
    color: '#CBD5E1',
    fontSize: 11,
    fontVariant: ['tabular-nums'],
    marginTop: 1,
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  timerPillUrgent: {
    backgroundColor: '#991B1B',
  },
  timerTxt: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
    height: 3,
    backgroundColor: '#CBD5E1',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.reserveGoldBright,
  },
  scroll: {
    flex: 1,
  },
  scoreCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1.5,
    borderColor: Colors.reserveGoldBorder,
    padding: 14,
    gap: 12,
  },
  scoreHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  trophyWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.reserveGoldBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.navyDeep,
    fontVariant: ['tabular-nums'],
  },
  scoreSub: {
    fontSize: 12,
    color: Colors.slateMuted,
  },
  scoreMetrics: {
    flexDirection: 'row',
    gap: 8,
  },
  scoreChip: {
    flex: 1,
    borderRadius: 11,
    paddingVertical: 9,
    alignItems: 'center',
  },
  scoreChipVal: {
    fontSize: 16,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  scoreChipLbl: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  pillarBreak: {
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
    paddingTop: 10,
    gap: 5,
  },
  pillarBreakTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.slateDim,
    marginBottom: 2,
  },
  pbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pbLabel: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.slateText,
  },
  pbCounts: {
    fontSize: 11.5,
    color: Colors.slateDim,
    fontVariant: ['tabular-nums'],
  },
  pbNet: {
    width: 44,
    textAlign: 'right',
    fontSize: 12.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  tagPillTxt: {
    fontSize: 10.5,
    fontWeight: '800',
  },
  tagPillNeutral: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  tagPillNeutralTxt: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.slateMuted,
  },
  notPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
  },
  notPillTxt: {
    fontSize: 10,
    fontWeight: '900',
    color: '#991B1B',
  },
  miniAction: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniActionMark: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
  },
  miniActionSave: {
    backgroundColor: Colors.navyTint,
    borderColor: Colors.navyBorder,
  },
  questionCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 15,
    gap: 11,
  },
  prompt: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.slateText,
    lineHeight: 22.5,
  },
  caseletBox: {
    backgroundColor: '#FFFCF0',
    borderRadius: 11,
    borderLeftWidth: 3.5,
    borderLeftColor: '#B45309',
    borderWidth: 1,
    borderColor: '#F2D070',
    padding: 11,
    gap: 5,
  },
  caseletTitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#92400E',
    letterSpacing: 0.5,
  },
  caseletBody: {
    fontSize: 13,
    color: Colors.slateText,
    lineHeight: 19.5,
  },
  statementBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 11,
    borderLeftWidth: 3.5,
    borderLeftColor: Colors.navyMid,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 11,
    gap: 8,
  },
  statementTxt: {
    fontSize: 13.5,
    color: Colors.slateText,
    lineHeight: 20,
  },
  matchTable: {
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    overflow: 'hidden',
  },
  matchHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.navyTint,
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  matchHeaderTxt: {
    flex: 1,
    fontSize: 11,
    fontWeight: '800',
    color: Colors.navyDeep,
    textTransform: 'uppercase',
  },
  matchRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 8,
  },
  matchRowAlt: {
    backgroundColor: '#F8FAFC',
  },
  matchCell: {
    flex: 1,
    fontSize: 12.5,
    color: Colors.slateText,
    lineHeight: 17.5,
  },
  srcNote: {
    fontSize: 10.5,
    color: Colors.slateDim,
    fontWeight: '600',
  },
  optCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: Colors.slateSurface,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: Colors.slateBorder,
    padding: 12,
  },
  optSelected: {
    borderColor: Colors.navyDeep,
    backgroundColor: Colors.navyTint,
  },
  optCorrect: {
    borderColor: Colors.emerald,
    backgroundColor: Colors.emeraldLight,
  },
  optWrong: {
    borderColor: Colors.crimson,
    backgroundColor: Colors.crimsonLight,
  },
  optLetter: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: Colors.slateCanvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optLetterSelected: {
    backgroundColor: Colors.navyDeep,
  },
  optLetterCorrect: {
    backgroundColor: Colors.emerald,
  },
  optLetterWrong: {
    backgroundColor: Colors.crimson,
  },
  optLetterTxt: {
    fontSize: 12.5,
    fontWeight: '900',
  },
  optTxt: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.slateText,
    lineHeight: 19,
  },
  rationaleCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    padding: 14,
    gap: 9,
  },
  ratHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ratTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  ratSrc: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.slateDim,
  },
  ratBody: {
    fontSize: 13.5,
    color: Colors.slateText,
    lineHeight: 20,
  },
  trapBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 9,
    padding: 9,
  },
  trapBoxTxt: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
    lineHeight: 17,
  },
  aiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.navyDeep,
    borderRadius: 10,
    paddingVertical: 10,
  },
  aiBtnTxt: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  dock: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingTop: 10,
    backgroundColor: Colors.slateSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
  },
  dockIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtn: {
    paddingHorizontal: 12,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnTxt: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.slateMuted,
  },
  skipBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    backgroundColor: Colors.navyTint,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  skipBtnTxt: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  nextBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.navyDeep,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  nextBtnTxt: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  submitBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.reserveGoldBright,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  submitBtnTxt: {
    fontSize: 13.5,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  finishChip: {
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishChipTxt: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#92400E',
  },
  paletteOverlay: {
    flex: 1,
    backgroundColor: 'rgba(11, 37, 69, 0.48)',
    justifyContent: 'flex-end',
  },
  paletteSheet: {
    maxHeight: '72%',
    backgroundColor: Colors.slateSurface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 16,
    gap: 12,
  },
  paletteHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paletteTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: Colors.navyDeep,
  },
  legendRow: {
    flexDirection: 'row',
    gap: 12,
  },
  legendItem: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.slateDim,
  },
  paletteGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 12,
  },
  pCell: {
    width: 44,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pCellAns: {
    backgroundColor: Colors.emerald,
    borderColor: Colors.emerald,
  },
  pCellMark: {
    backgroundColor: Colors.reserveGoldBright,
    borderColor: Colors.reserveGold,
  },
  pCellBad: {
    backgroundColor: Colors.crimson,
    borderColor: Colors.crimson,
  },
  pCellCurr: {
    borderWidth: 2.5,
    borderColor: Colors.navyDeep,
  },
  pCellTxt: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.slateText,
    fontVariant: ['tabular-nums'],
  },
});
