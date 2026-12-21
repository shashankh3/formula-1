import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  AlertTriangle,
  Award,
  BarChart3,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  RefreshCw,
  SkipForward,
  XCircle,
  Zap,
} from 'lucide-react-native';
import { EXAM_TRACK_MAP } from '../../shared/examCatalog';
import { getCatalogQuestionByKey } from '../../shared/questionEngine';
import { buildSessionMentorVerdict } from '../../shared/ruthlessMentor';
import { AttemptSubmitResponse, QuestionSpec } from '../../shared/types';
import AiDeepExplainBox from '../components/AiDeepExplainBox';
import ConceptVisualDiagram from '../components/ConceptVisualDiagram';
import ExamQuestionSheet from '../components/ExamQuestionSheet';
import SimpleExplanationCard from '../components/SimpleExplanationCard';
import Tactile3DButton from '../components/Tactile3DButton';
import { useDailyCoach } from '../context/DailyCoachContext';
import { useHabitActions } from '../context/HabitContext';
import { Colors, Radii } from '../theme/colors';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function reasonBadgeInfo(reason?: QuestionSpec['selectionReason']) {
  switch (reason) {
    case 'weak_point':
      return { label: 'Focus area', bg: '#FEF2F2', fg: '#991B1B' };
    case 'starred':
      return { label: 'Starred', bg: '#FEF9C3', fg: '#854D0E' };
    case 'due_review':
      return { label: 'Review', bg: '#F3E8FF', fg: '#6B21A8' };
    case 'topic_focus':
      return { label: 'Topic practice', bg: '#EBF2FA', fg: '#133E73' };
    default:
      return { label: 'Daily mix', bg: '#F1F5F9', fg: '#475569' };
  }
}

function skillBadgeText(skill: QuestionSpec['skillType']): string {
  switch (skill) {
    case 'trap':
      return 'Common trap';
    case 'calculation':
      return 'Worked math';
    case 'reverse':
      return 'Reverse recall';
    case 'formula':
      return 'Key rule';
    default:
      return 'Quick recall';
  }
}

const QuestionClock = React.memo(function QuestionClock({
  questionKey,
  startRef,
  frozenMs,
}: {
  questionKey: string;
  startRef: React.MutableRefObject<number>;
  frozenMs: number | null;
}) {
  const [liveSec, setLiveSec] = useState(0);

  useEffect(() => {
    if (frozenMs !== null) return;
    setLiveSec(Math.floor(Math.max(0, Date.now() - startRef.current) / 1000));
    const id = setInterval(() => {
      setLiveSec(Math.floor(Math.max(0, Date.now() - startRef.current) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [questionKey, frozenMs, startRef]);

  const sec = frozenMs !== null ? Math.floor(frozenMs / 1000) : liveSec;
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');

  return (
    <View style={styles.clockPill}>
      <Clock size={12} color="#E2E8F0" />
      <Text style={styles.clockPillText}>
        {mm}:{ss}
      </Text>
    </View>
  );
});

function DailyQuestScreen() {
  const insets = useSafeAreaInsets();
  const {
    syncState,
    pendingQueueCount,
    loading,
    player,
    examFocus,
    dailySession,
    activeSession,
    openDailyQuest,
    startDrill,
    submitAnswer,
    setActiveTab,
    refreshAll,
    openSensei,
  } = useDailyCoach();
  const { recordQuestionAttempt, syncExternalStreak } = useHabitActions();

  useEffect(() => {
    if (player?.currentStreak) {
      syncExternalStreak(player.currentStreak);
    }
  }, [player?.currentStreak, syncExternalStreak]);

  const [combo, setCombo] = useState(0);
  const [deferredKeys, setDeferredKeys] = useState<string[]>([]);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [largeText, setLargeText] = useState(false);
  const [skipBanner, setSkipBanner] = useState<{
    prompt: string;
    answer: string;
  } | null>(null);
  const [feedback, setFeedback] = useState<{
    questionKey: string;
    chosenOption: string;
    response: AttemptSubmitResponse;
    responseTimeMs: number;
  } | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [showMoreHelp, setShowMoreHelp] = useState(false);
  const [showDiagram, setShowDiagram] = useState(false);
  const [timeLeak, setTimeLeak] = useState(false);

  const questionStartRef = useRef<number>(Date.now());
  const handledKeyRef = useRef<string | null>(null);
  const skipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const comboScale = useRef(new Animated.Value(1)).current;

  // Ordered unanswered queue: non-deferred first, then deferred (for Next/Later)
  const unansweredQueue = useMemo<QuestionSpec[]>(() => {
    if (!activeSession) return [];
    const unanswered = activeSession.questions.filter(
      (q) => !activeSession.attempts[q.questionKey]
    );
    const deferredSet = new Set(deferredKeys);
    const primary = unanswered.filter((q) => !deferredSet.has(q.questionKey));
    const deferred = deferredKeys
      .map((k) => unanswered.find((q) => q.questionKey === k))
      .filter((q): q is QuestionSpec => Boolean(q));
    return [...primary, ...deferred];
  }, [activeSession, deferredKeys]);

  // Determine the displayed question (feedback > explicit palette selection > next unanswered)
  const currentQuestion = useMemo<QuestionSpec | null>(() => {
    if (!activeSession) return null;
    if (feedback) {
      return activeSession.questions.find((q) => q.questionKey === feedback.questionKey) ?? null;
    }
    if (selectedKey) {
      const picked = activeSession.questions.find((q) => q.questionKey === selectedKey);
      if (picked) return picked;
    }
    return unansweredQueue[0] ?? null;
  }, [activeSession, feedback, selectedKey, unansweredQueue]);

  // If inspecting an already-answered question via palette, synthesize read-only feedback view
  const effectiveFeedback = useMemo(() => {
    if (feedback) return feedback;
    if (!activeSession || !currentQuestion) return null;
    const prev = activeSession.attempts[currentQuestion.questionKey];
    if (!prev) return null;
    const cat = getCatalogQuestionByKey(currentQuestion.questionKey);
    return {
      questionKey: currentQuestion.questionKey,
      chosenOption: prev.chosenOption,
      responseTimeMs: prev.responseTimeMs,
      response: {
        isCorrect: prev.isCorrect,
        correctOption: currentQuestion.correctOption,
        explanation: cat?.explanation ?? currentQuestion.explanation,
        xpAwarded: prev.xpAwarded ?? 0,
      } as AttemptSubmitResponse,
    };
  }, [feedback, activeSession, currentQuestion]);

  const currentQuestionIndex = useMemo(() => {
    if (!activeSession || !currentQuestion) return 0;
    const idx = activeSession.questions.findIndex(
      (q) => q.questionKey === currentQuestion.questionKey
    );
    return idx >= 0 ? idx : 0;
  }, [activeSession, currentQuestion]);

  // Reset question start timestamp & schedule a single timeout for the pacing warning
  useEffect(() => {
    if (!currentQuestion || effectiveFeedback) {
      setTimeLeak(false);
      return;
    }
    questionStartRef.current = Date.now();
    handledKeyRef.current = null;
    setTimeLeak(false);
    const delayMs = Math.max(1000, Math.round(currentQuestion.targetMs * 1.4));
    const id = setTimeout(() => {
      setTimeLeak(true);
    }, delayMs);
    return () => clearTimeout(id);
  }, [currentQuestion?.questionKey, currentQuestion?.targetMs, effectiveFeedback]);

  // Reset local combo/feedback/deferred queue when switching sessions
  useEffect(() => {
    setFeedback(null);
    setSelectedKey(null);
    setShowReview(false);
    setDeferredKeys([]);
    setSkipBanner(null);
    setTimeLeak(false);
    handledKeyRef.current = null;
    if (activeSession) {
      // Derive trailing combo from existing attempts
      let c = 0;
      for (const q of activeSession.questions) {
        const a = activeSession.attempts[q.questionKey];
        if (!a) break;
        c = a.isCorrect ? c + 1 : 0;
      }
      setCombo(c);
    } else {
      setCombo(0);
    }
  }, [activeSession?.id]);

  useEffect(() => {
    return () => {
      if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
    };
  }, []);

  const toggleLargeText = useCallback(() => {
    setLargeText((v) => !v);
  }, []);

  const handleSelectOption = (option: string) => {
    if (!activeSession || !currentQuestion || effectiveFeedback) return;
    const qKey = currentQuestion.questionKey;
    if (handledKeyRef.current === qKey) return;
    handledKeyRef.current = qKey;

    const responseTimeMs = Math.max(300, Date.now() - questionStartRef.current);
    setSkipBanner(null);

    const response = submitAnswer({
      questionKey: qKey,
      chosenOption: option,
      responseTimeMs,
      comboBefore: combo,
    });

    if (response.isCorrect) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setCombo((c) => c + 1);
      Animated.sequence([
        Animated.spring(comboScale, { toValue: 1.24, speed: 30, bounciness: 10, useNativeDriver: true }),
        Animated.spring(comboScale, { toValue: 1, speed: 24, bounciness: 6, useNativeDriver: true }),
      ]).start();
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setCombo(0);
    }

    recordQuestionAttempt({
      isCorrect: response.isCorrect,
      isFast: responseTimeMs <= currentQuestion.targetMs,
      xpEarned: response.xpAwarded,
      comboAfter: response.isCorrect ? combo + 1 : 0,
    });

    setDeferredKeys((prev) => (prev.includes(qKey) ? prev.filter((k) => k !== qKey) : prev));
    setFeedback({
      questionKey: qKey,
      chosenOption: option,
      response,
      responseTimeMs,
    });
    setShowMoreHelp(false);
    setShowDiagram(false);
  };

  const handleSkipQuestion = () => {
    if (!activeSession || !currentQuestion || effectiveFeedback) return;
    const qKey = currentQuestion.questionKey;
    if (handledKeyRef.current === qKey) return;
    handledKeyRef.current = qKey;

    const responseTimeMs = Math.max(300, Date.now() - questionStartRef.current);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setCombo(0);
    setDeferredKeys((prev) => (prev.includes(qKey) ? prev.filter((k) => k !== qKey) : prev));

    const response = submitAnswer({
      questionKey: qKey,
      chosenOption: '__SKIPPED__',
      responseTimeMs,
      comboBefore: 0,
    });

    recordQuestionAttempt({
      isCorrect: false,
      isSkipped: true,
      xpEarned: response.xpAwarded,
      comboAfter: 0,
    });

    setSkipBanner(null);
    setFeedback({
      questionKey: qKey,
      chosenOption: '__SKIPPED__',
      response,
      responseTimeMs,
    });
    setShowMoreHelp(false);
    setShowDiagram(false);
  };

  const handleNextOrDefer = () => {
    if (!currentQuestion) return;
    if (effectiveFeedback) {
      handleContinue();
      return;
    }
    if (unansweredQueue.length <= 1) {
      handleSkipQuestion();
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSkipBanner(null);
    setDeferredKeys((prev) => [
      ...prev.filter((k) => k !== currentQuestion.questionKey),
      currentQuestion.questionKey,
    ]);
    const nextUnanswered = unansweredQueue.find(
      (q) => q.questionKey !== currentQuestion.questionKey
    );
    setSelectedKey(nextUnanswered?.questionKey ?? null);
  };

  const handlePaletteSelect = (qKey: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setFeedback(null);
    setSelectedKey(qKey);
    setShowMoreHelp(false);
    setShowDiagram(false);
  };

  const handleContinue = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setFeedback(null);
    setSelectedKey(null);
  };

  const isCompleted = Boolean(activeSession && activeSession.status === 'completed' && !feedback && !selectedKey);

  const completedVerdict = useMemo(() => {
    if (!activeSession || !isCompleted) return null;
    return buildSessionMentorVerdict(
      activeSession.questions,
      activeSession.attempts,
      examFocus
    );
  }, [activeSession, isCompleted, examFocus]);

  const feedbackDetails = useMemo(() => {
    if (!currentQuestion || !effectiveFeedback) return null;
    const isSkippedFb = effectiveFeedback.chosenOption === '__SKIPPED__';
    const isOkFb = !isSkippedFb && effectiveFeedback.response.isCorrect;
    const catalogQ = getCatalogQuestionByKey(currentQuestion.questionKey);
    const matchedQ =
      catalogQ &&
      catalogQ.correctOption.trim() ===
        effectiveFeedback.response.correctOption.trim()
        ? catalogQ
        : undefined;
    return {
      isSkippedFb,
      isOkFb,
      matchedQ,
      resolvedExplanation: matchedQ?.explanation ?? effectiveFeedback.response.explanation,
      resolvedTrapTag: matchedQ ? matchedQ.trapTag : currentQuestion.trapTag,
      resolvedPrompt: matchedQ?.prompt ?? currentQuestion.prompt,
    };
  }, [currentQuestion, effectiveFeedback]);

  if (loading && !activeSession) {
    return (
      <View style={[styles.centerWrap, { paddingTop: insets.top + 24 }]}>
        <ActivityIndicator size="large" color={Colors.blueFace} />
        <Text style={styles.loadingText}>Preparing your daily test…</Text>
      </View>
    );
  }

  if (!activeSession) {
    return (
      <View style={[styles.centerWrap, { paddingTop: insets.top + 24 }]}>
        <Text style={styles.loadingText}>Could not initialize today’s quest.</Text>
        <Tactile3DButton title="RETRY" onPress={refreshAll} faceColor={Colors.blueFace} lipColor={Colors.blueLip} />
      </View>
    );
  }

  const answeredCount = activeSession.answeredCount;
  const totalQuestions = Math.max(1, activeSession.totalQuestions);
  const progressPct = Math.min(100, Math.round((answeredCount / totalQuestions) * 100));
  const examMeta = EXAM_TRACK_MAP[examFocus] ?? EXAM_TRACK_MAP['rbi-grade-a'];
  const penaltyLabel = examMeta?.penaltyLabel ?? '−¼';
  const modeTitle =
    activeSession.mode === 'daily'
      ? 'Daily Test'
      : activeSession.mode === 'topic_drill'
      ? `${activeSession.questions[0]?.topicLabel ?? activeSession.targetTopicId ?? 'Topic'} Practice`
      : 'Practice Test';
  const matchedSource = currentQuestion
    ? getCatalogQuestionByKey(currentQuestion.questionKey)?.sourceLabel ??
      currentQuestion.sourceLabel
    : undefined;

  return (
    <View style={styles.root}>
      {/* Calm CBT Exam Top Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        <View style={styles.headerInner}>
          <View style={styles.hudTopRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {modeTitle}
              </Text>
              <View style={styles.examTrackChip}>
                <Text style={styles.examTrackChipText}>{examMeta.shortLabel}</Text>
              </View>
            </View>

            <View style={styles.hudBadges}>
              {!isCompleted && currentQuestion ? (
                <QuestionClock
                  questionKey={currentQuestion.questionKey}
                  startRef={questionStartRef}
                  frozenMs={effectiveFeedback ? effectiveFeedback.responseTimeMs : null}
                />
              ) : null}

              <View style={styles.streakPill}>
                <Flame size={13} color={Colors.reserveGoldBright} fill={Colors.reserveGoldBright} />
                <Text style={styles.streakText}>{player?.currentStreak ?? 0}d</Text>
              </View>

              {combo >= 2 ? (
                <Animated.View style={[styles.comboBadge, { transform: [{ scale: comboScale }] }]}>
                  <Zap size={11} color="#6EE7B7" fill="#6EE7B7" />
                  <Text style={styles.comboBadgeText}>{combo}×</Text>
                </Animated.View>
              ) : null}

              {syncState !== 'synced' || pendingQueueCount > 0 ? (
                <Pressable onPress={refreshAll} style={styles.syncDotPill}>
                  <View
                    style={[
                      styles.syncDot,
                      syncState === 'offline' ? styles.syncDotAmber : styles.syncDotGray,
                    ]}
                  />
                  <Text style={styles.syncLabel}>
                    {pendingQueueCount > 0 ? `${pendingQueueCount}` : 'Off'}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          </View>

          {/* Authentic CBT Question Palette Strip */}
          {!isCompleted ? (
            <View style={styles.paletteBar}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.paletteScroll}
              >
                {activeSession.questions.map((q, idx) => {
                  const att = activeSession.attempts[q.questionKey];
                  const isCurr = currentQuestion?.questionKey === q.questionKey;
                  const isDeferred = !att && deferredKeys.includes(q.questionKey);
                  const isSkipped = att?.chosenOption === '__SKIPPED__';
                  return (
                    <Pressable
                      key={q.questionKey}
                      onPress={() => handlePaletteSelect(q.questionKey)}
                      accessibilityRole="button"
                      accessibilityLabel={`Question ${idx + 1}`}
                      style={({ pressed }) => [
                        styles.palTile,
                        att && att.isCorrect && styles.palOk,
                        att && !att.isCorrect && !isSkipped && styles.palWrong,
                        isSkipped && styles.palSkip,
                        isDeferred && styles.palReview,
                        isCurr && styles.palCurrent,
                        pressed && { opacity: 0.8 },
                      ]}
                    >
                      <Text
                        style={[
                          styles.palTileText,
                          (att || isDeferred || isCurr) && styles.palTileTextLight,
                        ]}
                      >
                        {idx + 1}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
              <Text style={styles.progressCount}>
                {answeredCount}/{totalQuestions}
              </Text>
            </View>
          ) : (
            <View style={styles.progressRow}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
              </View>
              <Text style={styles.progressCount}>
                {answeredCount}/{totalQuestions}
              </Text>
            </View>
          )}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 112 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.examColumn}>
        {isCompleted ? (
          <View style={styles.summaryStack}>
            <View style={styles.heroCard}>
              <Image
                source={require('../../assets/trophy-reserve.jpg')}
                style={styles.heroTrophyImg}
                resizeMode="contain"
              />
              <Text style={styles.heroTitle}>
                {activeSession.mode === 'daily' ? 'DAILY QUEST COMPLETE' : 'RESCUE DRILL COMPLETE'}
              </Text>
              <Text style={styles.heroScore}>
                {activeSession.correctCount} / {activeSession.totalQuestions} Correct (
                {Math.round((activeSession.correctCount / Math.max(1, activeSession.totalQuestions)) * 100)}%)
              </Text>

              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>+{activeSession.totalXpEarned}</Text>
                  <Text style={styles.statLabel}>XP EARNED</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>
                    {activeSession.avgResponseMs ? `${(activeSession.avgResponseMs / 1000).toFixed(1)}s` : '—'}
                  </Text>
                  <Text style={styles.statLabel}>AVG SPEED</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>x{activeSession.bestCombo}</Text>
                  <Text style={styles.statLabel}>BEST COMBO</Text>
                </View>
              </View>
            </View>

            {/* Ruthless Post-Test Mentor Verdict */}
            {completedVerdict ? (() => {
              const verdict = completedVerdict;
              const isAlert = verdict.severity === 'red_alert' || verdict.severity === 'bleeding';
              return (
                <View
                  style={[
                    styles.diagnosisCard,
                    isAlert && { backgroundColor: '#FEF2F2', borderColor: '#FCA5A5' },
                  ]}
                >
                  <View style={styles.diagHeader}>
                    <AlertTriangle
                      size={16}
                      color={isAlert ? '#B91C1C' : Colors.orangeLip}
                      strokeWidth={2.6}
                    />
                    <Text
                      style={[
                        styles.diagTitle,
                        isAlert && { color: '#991B1B' },
                      ]}
                    >
                      {verdict.badge} · {verdict.netMarks}/{activeSession.totalQuestions} NET
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.diagBody,
                      { fontWeight: '800', color: isAlert ? '#7F1D1D' : '#0F172A' },
                    ]}
                  >
                    {verdict.headline}
                  </Text>
                  <Text style={[styles.diagBody, isAlert && { color: '#7F1D1D' }]}>
                    {verdict.detail}
                  </Text>
                  <Text
                    style={[
                      styles.diagBody,
                      { fontWeight: '700', color: isAlert ? '#991B1B' : '#92400E' },
                    ]}
                  >
                    Next order: {verdict.nextOrder}
                  </Text>
                  {verdict.fixTopicId ? (
                    <Pressable
                      onPress={() => startDrill('topic_drill', verdict.fixTopicId, 5)}
                      style={{
                        alignSelf: 'flex-start',
                        backgroundColor: isAlert ? '#B91C1C' : Colors.navyDeep,
                        paddingHorizontal: 12,
                        paddingVertical: 7,
                        borderRadius: 8,
                        marginTop: 2,
                      }}
                    >
                      <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}>
                        Fix This Topic Now (5 Qs) →
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              );
            })() : null}

            {/* Action Buttons */}
            <View style={styles.actionStack}>
              <Tactile3DButton
                title="New Random Test (10 Questions)"
                onPress={() => startDrill('weakness_drill', null, 10)}
                faceColor={Colors.emerald}
                lipColor="#0B7A54"
                icon={<RefreshCw size={16} color="#FFFFFF" />}
              />
              <Tactile3DButton
                title="Practice Weak Topics (5 Questions)"
                onPress={() =>
                  startDrill(
                    'weakness_drill',
                    activeSession.weaknessSummary?.weakestTopicId ?? null,
                    5
                  )
                }
                faceColor={Colors.orangeFace}
                lipColor={Colors.orangeLip}
                icon={<Zap size={16} color="#FFFFFF" fill="#FFFFFF" />}
              />
              <Tactile3DButton
                title="See Progress & Charts"
                onPress={() => setActiveTab('weakness')}
                faceColor={Colors.navyMid}
                lipColor={Colors.navyDeep}
                icon={<BarChart3 size={16} color="#FFFFFF" />}
              />
              {activeSession.mode !== 'daily' && dailySession ? (
                <Tactile3DButton
                  title={
                    dailySession.status === 'completed'
                      ? 'Back to Today’s Daily Test'
                      : 'Resume Today’s Daily Test'
                  }
                  onPress={openDailyQuest}
                  faceColor={Colors.neutralFace}
                  lipColor={Colors.neutralLip}
                  textColor={Colors.text}
                />
              ) : null}
            </View>

            {/* Question-by-Question Review Toggle */}
            <Pressable
              onPress={() => setShowReview((r) => !r)}
              style={styles.reviewToggleBtn}
            >
              <Text style={styles.reviewToggleText}>
                {showReview
                  ? 'Hide question review'
                  : `Review all ${activeSession.questions.length} explanations`}
              </Text>
            </Pressable>

            {showReview ? (
              <View style={styles.reviewList}>
                {activeSession.questions.map((q, idx) => {
                  const att = activeSession.attempts[q.questionKey];
                  const isSlow = att ? att.responseTimeMs > q.targetMs * 1.25 : false;
                  const catalogQ = getCatalogQuestionByKey(q.questionKey);
                  const matchedQ =
                    catalogQ && catalogQ.correctOption.trim() === q.correctOption.trim()
                      ? catalogQ
                      : undefined;
                  const resolvedExplanation = matchedQ?.explanation ?? q.explanation;
                  const resolvedTrapTag = matchedQ ? matchedQ.trapTag : q.trapTag;
                  const resolvedPrompt = matchedQ?.prompt ?? q.prompt;
                  return (
                    <View
                      key={q.questionKey}
                      style={[
                        styles.reviewItem,
                        att?.isCorrect ? styles.reviewItemOk : styles.reviewItemWrong,
                      ]}
                    >
                      <View style={styles.reviewTop}>
                        <Text style={styles.reviewMeta}>
                          Q{idx + 1} • {q.topicLabel} ({q.subtopic})
                        </Text>
                        <Text style={[styles.reviewSpeed, isSlow && { color: Colors.orangeLip }]}>
                          {att ? `${(att.responseTimeMs / 1000).toFixed(1)}s` : '—'}
                          {isSlow ? ' (Slow)' : ''}
                        </Text>
                      </View>
                      <ExamQuestionSheet
                        questionNumber={idx + 1}
                        prompt={resolvedPrompt}
                        topicLabel={q.topicLabel}
                        subtopic={q.subtopic}
                        sourceLabel={matchedQ?.sourceLabel ?? q.sourceLabel}
                        penaltyLabel={penaltyLabel}
                        compact
                      />
                      {att ? (
                        <Text style={styles.reviewAns}>
                          {att.chosenOption === '__SKIPPED__' ? (
                            <>
                              <Text style={{ fontWeight: '900', color: Colors.orangeLip }}>
                                Skipped (Weak)
                              </Text>
                              {`  •  Correct: ${q.correctOption}`}
                            </>
                          ) : (
                            <>
                              Your pick:{' '}
                              <Text style={{ fontWeight: '900' }}>{att.chosenOption}</Text>
                              {!att.isCorrect ? `  •  Correct: ${q.correctOption}` : ' ✓'}
                            </>
                          )}
                        </Text>
                      ) : null}
                      <SimpleExplanationCard
                        topicId={q.topicId}
                        rawExplanation={resolvedExplanation}
                        correctOption={q.correctOption}
                        trapTag={resolvedTrapTag}
                        subtopic={q.subtopic}
                        questionKey={q.questionKey}
                        cardId={q.cardId}
                        prompt={resolvedPrompt}
                        richExplanation={matchedQ?.richExplanation ?? q.richExplanation}
                        sourceLabel={matchedQ?.sourceLabel ?? q.sourceLabel}
                        mode={
                          att?.chosenOption === '__SKIPPED__'
                            ? 'skipped'
                            : att?.isCorrect
                            ? 'solved'
                            : 'wrong'
                        }
                        compact={Boolean(att?.isCorrect)}
                      />
                      <AiDeepExplainBox
                        question={{
                          questionKey: q.questionKey,
                          topicId: q.topicId,
                          subtopic: q.subtopic,
                          trapTag: resolvedTrapTag,
                          prompt: resolvedPrompt,
                          options: q.options,
                          correctOption: q.correctOption,
                          chosenOption: att?.chosenOption,
                          baseExplanation: resolvedExplanation,
                          isSkipped: att?.chosenOption === '__SKIPPED__',
                          responseTimeMs: att?.responseTimeMs,
                          targetMs: q.targetMs,
                        }}
                        onAskDoubt={openSensei}
                        compact
                      />
                      <ConceptVisualDiagram
                        topicId={q.topicId}
                        trapTag={resolvedTrapTag}
                        subtopic={q.subtopic}
                        cardId={q.cardId}
                        questionKey={q.questionKey}
                        prompt={resolvedPrompt}
                        variant={
                          att?.chosenOption === '__SKIPPED__'
                            ? 'skipped'
                            : att?.isCorrect
                            ? 'solved'
                            : 'wrong'
                        }
                        compact={Boolean(att?.isCorrect)}
                      />
                    </View>
                  );
                })}
              </View>
            ) : null}
          </View>
        ) : currentQuestion ? (
          <View style={styles.questionContainer}>
            {skipBanner ? (
              <View style={styles.skipNoticeBanner}>
                <Text style={styles.skipNoticeText} numberOfLines={2}>
                  Skipped ({skipBanner.prompt}) • Answer: <Text style={{ fontWeight: '900' }}>{skipBanner.answer}</Text> (Added to Weak Points)
                </Text>
              </View>
            ) : null}

            {/* Quiet Status Legend Line */}
            <View style={styles.qMetaRow}>
              <Text style={styles.qReasonSub}>
                {reasonBadgeInfo(currentQuestion.selectionReason).label}
                {currentQuestion.targetMs
                  ? `  ·  Target pace ${(currentQuestion.targetMs / 1000).toFixed(0)}s`
                  : ''}
              </Text>
              <View style={styles.legendRow}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: Colors.emerald }]} />
                  <Text style={styles.legendTxt}>Done</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#7C3AED' }]} />
                  <Text style={styles.legendTxt}>Review</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#D97706' }]} />
                  <Text style={styles.legendTxt}>Skip</Text>
                </View>
              </View>
            </View>

            {/* Real-time Ruthless Pacing Ping when running late on a live question */}
            {!effectiveFeedback && timeLeak ? (
              <View style={styles.skipNoticeBanner}>
                <Text style={styles.skipNoticeText}>
                  Time leak: past {((currentQuestion.targetMs * 1.4) / 1000).toFixed(0)}s. In {examMeta.shortLabel} ({penaltyLabel}), skip if stuck instead of forcing a guess.
                </Text>
              </View>
            ) : null}

            {/* Authentic CBT Exam Question Sheet */}
            <ExamQuestionSheet
              questionNumber={currentQuestionIndex + 1}
              prompt={currentQuestion.prompt}
              hint={currentQuestion.hint}
              topicLabel={currentQuestion.topicLabel}
              subtopic={currentQuestion.subtopic}
              sourceLabel={matchedSource}
              skillLabel={skillBadgeText(currentQuestion.skillType)}
              penaltyLabel={penaltyLabel}
              largeText={largeText}
              onToggleTextSize={toggleLargeText}
            />

            {/* Calm CBT Radio-Button Options */}
            <View style={styles.optionsPanel}>
              <Text style={styles.optionsHeading}>CHOOSE THE CORRECT OPTION</Text>
              <View style={styles.optionsList}>
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = effectiveFeedback?.chosenOption === option;
                  const isCorrectOpt = effectiveFeedback
                    ? effectiveFeedback.response.correctOption.trim() === option.trim()
                    : false;
                  const isWrongPick = Boolean(
                    effectiveFeedback && isSelected && !effectiveFeedback.response.isCorrect
                  );

                  return (
                    <Pressable
                      key={`${currentQuestion.questionKey}-${idx}-${option}`}
                      disabled={Boolean(effectiveFeedback)}
                      onPress={() => handleSelectOption(option)}
                      style={({ pressed }) => [
                        styles.optionCard,
                        pressed && !effectiveFeedback && styles.optionPressed,
                        effectiveFeedback && isCorrectOpt && styles.optionCorrect,
                        isWrongPick && styles.optionWrong,
                        effectiveFeedback && !isCorrectOpt && !isWrongPick && styles.optionMuted,
                      ]}
                    >
                      <View
                        style={[
                          styles.radioOuter,
                          effectiveFeedback && isCorrectOpt && styles.radioOuterCorrect,
                          isWrongPick && styles.radioOuterWrong,
                        ]}
                      >
                        {effectiveFeedback && isCorrectOpt ? (
                          <Check size={13} color="#FFFFFF" strokeWidth={3} />
                        ) : isWrongPick ? (
                          <XCircle size={13} color="#FFFFFF" strokeWidth={2.5} />
                        ) : (
                          <Text style={styles.radioLetterText}>
                            {OPTION_LETTERS[idx] ?? String(idx + 1)}
                          </Text>
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optionLabel,
                          largeText && styles.optionLabelLarge,
                          effectiveFeedback && isCorrectOpt && { color: '#065F46' },
                          isWrongPick && { color: '#991B1B' },
                        ]}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* CBT Action Bar (Skip, Mark for Review, Next) */}
            {!effectiveFeedback ? (
              <View style={styles.navActionsRow}>
                <Pressable
                  onPress={handleSkipQuestion}
                  style={({ pressed }) => [
                    styles.skipActionBtn,
                    pressed && styles.navBtnPressed,
                  ]}
                >
                  <SkipForward size={14} color="#92400E" strokeWidth={2.2} />
                  <Text style={styles.skipActionText}>Skip</Text>
                </Pressable>

                <Pressable
                  onPress={handleNextOrDefer}
                  style={({ pressed }) => [
                    styles.reviewMarkBtn,
                    deferredKeys.includes(currentQuestion.questionKey) &&
                      styles.reviewMarkBtnActive,
                    pressed && styles.navBtnPressed,
                  ]}
                >
                  <Bookmark
                    size={14}
                    color="#6D28D9"
                    fill={
                      deferredKeys.includes(currentQuestion.questionKey)
                        ? '#6D28D9'
                        : 'transparent'
                    }
                    strokeWidth={2.2}
                  />
                  <Text style={styles.reviewMarkText}>
                    {unansweredQueue.length <= 1 ? 'Finish' : 'Mark & Next'}
                  </Text>
                </Pressable>
              </View>
            ) : null}

            {/* Instant Visual Feedback & Shortcut Box (Solved, Wrong, Skipped, or Palette Peek) */}
            {effectiveFeedback && feedbackDetails ? (() => {
              const {
                isSkippedFb,
                isOkFb,
                matchedQ,
                resolvedExplanation,
                resolvedTrapTag,
                resolvedPrompt,
              } = feedbackDetails;
              return (
                  <View
                    style={[
                      styles.feedbackBox,
                      isOkFb
                        ? styles.feedbackOk
                        : isSkippedFb
                        ? styles.feedbackSkipped
                        : styles.feedbackBad,
                    ]}
                  >
                    <View style={styles.feedbackTitleRow}>
                      {isOkFb ? (
                        <CheckCircle2 size={22} color={Colors.greenLip} strokeWidth={2.8} />
                      ) : isSkippedFb ? (
                        <SkipForward size={20} color="#92400E" strokeWidth={2.8} />
                      ) : (
                        <XCircle size={22} color={Colors.redLip} strokeWidth={2.8} />
                      )}
                      <Text
                        style={[
                          styles.feedbackTitle,
                          {
                            color: isOkFb
                              ? Colors.greenDark
                              : isSkippedFb
                              ? '#92400E'
                              : Colors.redDark,
                          },
                        ]}
                      >
                        {isOkFb
                          ? `Correct! +${effectiveFeedback.response.xpAwarded} XP`
                          : isSkippedFb
                          ? `Skipped · Answer is ${effectiveFeedback.response.correctOption}`
                          : `Not quite · Answer is ${effectiveFeedback.response.correctOption}`}
                      </Text>
                      {isOkFb && effectiveFeedback.responseTimeMs <= currentQuestion.targetMs ? (
                        <View style={styles.speedTag}>
                          <Text style={styles.speedTagText}>Fast!</Text>
                        </View>
                      ) : null}
                    </View>
                    <SimpleExplanationCard
                      topicId={currentQuestion.topicId}
                      rawExplanation={resolvedExplanation}
                      correctOption={effectiveFeedback.response.correctOption}
                      trapTag={resolvedTrapTag}
                      subtopic={currentQuestion.subtopic}
                      questionKey={currentQuestion.questionKey}
                      cardId={currentQuestion.cardId}
                      prompt={resolvedPrompt}
                      richExplanation={matchedQ?.richExplanation ?? currentQuestion.richExplanation}
                      sourceLabel={matchedQ?.sourceLabel ?? currentQuestion.sourceLabel}
                      mode={isOkFb ? 'solved' : isSkippedFb ? 'skipped' : 'wrong'}
                    />
                    <Tactile3DButton
                      title={
                        activeSession.answeredCount >= activeSession.totalQuestions
                          ? 'See Your Results'
                          : 'Next Question'
                      }
                      onPress={handleContinue}
                      faceColor={
                        isOkFb
                          ? Colors.emerald
                          : isSkippedFb
                          ? Colors.navyDeep
                          : Colors.navyMid
                      }
                      lipColor={
                        isOkFb
                          ? '#0B7A54'
                          : isSkippedFb
                          ? '#071930'
                          : Colors.navyDeep
                      }
                      textColor="#FFFFFF"
                    />
                    <View style={styles.moreHelpRow}>
                      <Pressable
                        onPress={() => setShowMoreHelp((v) => !v)}
                        style={styles.diagramToggleBtn}
                      >
                        <Text style={styles.diagramToggleTxt}>
                          {showMoreHelp ? 'Hide AI tutor' : 'Ask AI tutor'}
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => setShowDiagram((v) => !v)}
                        style={styles.diagramToggleBtn}
                      >
                        <Text style={styles.diagramToggleTxt}>
                          {showDiagram ? 'Hide diagram' : 'Visual diagram'}
                        </Text>
                      </Pressable>
                    </View>
                    {showMoreHelp ? (
                      <AiDeepExplainBox
                        question={{
                          questionKey: currentQuestion.questionKey,
                          topicId: currentQuestion.topicId,
                          subtopic: currentQuestion.subtopic,
                          trapTag: resolvedTrapTag,
                          prompt: resolvedPrompt,
                          options: currentQuestion.options,
                          correctOption: effectiveFeedback.response.correctOption,
                          chosenOption: effectiveFeedback.chosenOption,
                          baseExplanation: resolvedExplanation,
                          isSkipped: isSkippedFb,
                          responseTimeMs: effectiveFeedback.responseTimeMs,
                          targetMs: currentQuestion.targetMs,
                        }}
                        onAskDoubt={openSensei}
                      />
                    ) : null}
                    {showDiagram ? (
                      <ConceptVisualDiagram
                        topicId={currentQuestion.topicId}
                        trapTag={resolvedTrapTag}
                        subtopic={currentQuestion.subtopic}
                        cardId={currentQuestion.cardId}
                        questionKey={currentQuestion.questionKey}
                        prompt={resolvedPrompt}
                        variant={isOkFb ? 'solved' : isSkippedFb ? 'skipped' : 'wrong'}
                      />
                    ) : null}
                  </View>
                );
            })() : null}

            {/* Switch back if inside a drill */}
            {activeSession.mode !== 'daily' && dailySession ? (
              <Pressable onPress={openDailyQuest} style={styles.backToDailyLink}>
                <RefreshCw size={13} color={Colors.textSecondary} />
                <Text style={styles.backToDailyText}>Switch back to Today’s Daily Quest</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

export default React.memo(DailyQuestScreen);

function buildLocalSessionNote(
  questions: QuestionSpec[],
  attempts: Record<string, { isCorrect: boolean; responseTimeMs: number }>
): string {
  let wrong = 0;
  let slow = 0;
  for (const q of questions) {
    const a = attempts[q.questionKey];
    if (!a) continue;
    if (!a.isCorrect) wrong++;
    if (a.responseTimeMs > q.targetMs * 1.25) slow++;
  }
  if (wrong === 0 && slow === 0) {
    return 'Clean sweep! Every answer was accurate and within RBI/SBI reflex speed.';
  }
  return `${wrong} missed and ${slow} slower answers logged. Open Weakness Lab for full topic & trap analytics.`;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  centerWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
    backgroundColor: Colors.slateCanvas,
  },
  loadingText: {
    color: Colors.slateMuted,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  header: {
    paddingHorizontal: 14,
    paddingBottom: 11,
    backgroundColor: Colors.navyDeep,
    gap: 10,
  },
  headerInner: {
    width: '100%',
    maxWidth: 740,
    alignSelf: 'center',
    gap: 10,
  },
  titleBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  examTrackChip: {
    backgroundColor: 'rgba(255,255,255,0.13)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.4)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  examTrackChipText: {
    color: Colors.reserveGoldBright,
    fontSize: 10.5,
    fontWeight: '800',
  },
  clockPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
  },
  clockPillText: {
    color: '#F1F5F9',
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  paletteBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paletteScroll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 1,
  },
  palTile: {
    width: 30,
    height: 30,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  palOk: {
    backgroundColor: Colors.emerald,
    borderColor: '#34D399',
  },
  palWrong: {
    backgroundColor: Colors.crimson,
    borderColor: '#F87171',
  },
  palSkip: {
    backgroundColor: '#D97706',
    borderColor: '#FBBF24',
  },
  palReview: {
    backgroundColor: '#7C3AED',
    borderColor: '#C4B5FD',
  },
  palCurrent: {
    borderWidth: 2,
    borderColor: Colors.reserveGoldBright,
    transform: [{ scale: 1.06 }],
  },
  palTileText: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  palTileTextLight: {
    color: '#FFFFFF',
  },
  hudTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16.5,
    fontWeight: '800',
    flexShrink: 1,
  },
  moreHelpRow: {
    flexDirection: 'row',
    gap: 10,
  },
  titlePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.35)',
    flexShrink: 1,
  },
  titlePillText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 11,
  },
  brandIcon: {
    width: 18,
    height: 18,
    borderRadius: 5,
  },
  skipNoticeBanner: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  skipNoticeText: {
    color: '#78350F',
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  navActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 2,
  },
  skipActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FCD34D',
    borderRadius: 11,
    paddingVertical: 11,
    paddingHorizontal: 10,
  },
  skipActionText: {
    color: '#92400E',
    fontWeight: '700',
    fontSize: 13.5,
  },
  nextActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.navyTint,
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  nextActionText: {
    color: Colors.navyDeep,
    fontWeight: '700',
    fontSize: 13.5,
  },
  navBtnPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  hudBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(245,183,0,0.18)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.4)',
  },
  streakText: {
    color: Colors.reserveGoldBright,
    fontWeight: '900',
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  comboBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(16,185,129,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.4)',
  },
  comboBadgeText: {
    color: '#6EE7B7',
    fontWeight: '900',
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  syncDotPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  syncDot: {
    width: 7,
    height: 7,
    borderRadius: 99,
  },
  syncDotGreen: {
    backgroundColor: Colors.emeraldBright,
  },
  syncDotAmber: {
    backgroundColor: Colors.reserveGoldBright,
  },
  syncDotGray: {
    backgroundColor: '#94A3B8',
  },
  syncLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '800',
    fontSize: 10,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressTrack: {
    flex: 1,
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.reserveGoldBright,
    borderRadius: Radii.pill,
  },
  progressCount: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12.5,
    minWidth: 46,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  examColumn: {
    width: '100%',
    maxWidth: 740,
    alignSelf: 'center',
  },
  questionContainer: {
    gap: 12,
  },
  qMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 2,
  },
  qReasonSub: {
    color: '#64748B',
    fontSize: 11.5,
    fontWeight: '600',
    flex: 1,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 99,
  },
  legendTxt: {
    color: '#64748B',
    fontSize: 10.5,
    fontWeight: '700',
  },
  optionsPanel: {
    gap: 8,
  },
  optionsHeading: {
    color: '#64748B',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.6,
    paddingHorizontal: 2,
  },
  optionsList: {
    gap: 9,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    minHeight: 54,
  },
  optionPressed: {
    backgroundColor: '#EBF2FA',
    borderColor: Colors.navyMid,
  },
  optionCorrect: {
    backgroundColor: '#ECFDF5',
    borderColor: Colors.emerald,
    borderWidth: 1.5,
  },
  optionWrong: {
    backgroundColor: '#FEF2F2',
    borderColor: Colors.crimson,
    borderWidth: 1.5,
  },
  optionMuted: {
    opacity: 0.58,
  },
  radioOuter: {
    width: 26,
    height: 26,
    borderRadius: 99,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterCorrect: {
    backgroundColor: Colors.emerald,
    borderColor: Colors.emerald,
  },
  radioOuterWrong: {
    backgroundColor: Colors.crimson,
    borderColor: Colors.crimson,
  },
  radioLetterText: {
    color: '#334155',
    fontWeight: '800',
    fontSize: 12,
  },
  optionLabel: {
    flex: 1,
    color: '#0F172A',
    fontWeight: '600',
    fontSize: 15,
    lineHeight: 21.5,
    fontVariant: ['tabular-nums'],
  },
  optionLabelLarge: {
    fontSize: 16.5,
    lineHeight: 24,
  },
  reviewMarkBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#C4B5FD',
    borderRadius: 11,
    paddingVertical: 11,
    paddingHorizontal: 10,
  },
  reviewMarkBtnActive: {
    backgroundColor: '#EDE9FE',
    borderColor: '#7C3AED',
  },
  reviewMarkText: {
    color: '#5B21B6',
    fontWeight: '700',
    fontSize: 13.5,
  },
  feedbackBox: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 16,
    gap: 10,
  },
  feedbackOk: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emeraldBorder,
  },
  feedbackBad: {
    backgroundColor: Colors.crimsonLight,
    borderColor: Colors.crimsonBorder,
  },
  feedbackSkipped: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
  },
  feedbackTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  feedbackTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '900',
  },
  speedTag: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGold,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  speedTagText: {
    color: '#92400E',
    fontSize: 10,
    fontWeight: '900',
  },
  deltaPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  deltaPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  deltaPillPos: {
    backgroundColor: '#FFFFFF',
    borderColor: Colors.emeraldBorder,
  },
  deltaPillNeg: {
    backgroundColor: '#FFFFFF',
    borderColor: Colors.crimsonBorder,
  },
  deltaPillNpa: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGold,
  },
  deltaPillTxt: {
    fontSize: 10,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  diagramToggleBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: 'rgba(11, 37, 69, 0.05)',
  },
  diagramToggleTxt: {
    color: Colors.navyMid,
    fontSize: 13,
    fontWeight: '700',
  },
  feedbackExp: {
    color: Colors.slateText,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
  backToDailyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  backToDailyText: {
    color: Colors.slateDim,
    fontSize: 12,
    fontWeight: '800',
  },
  summaryStack: {
    gap: 14,
  },
  heroCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 22,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  heroTrophyImg: {
    width: 112,
    height: 112,
    marginBottom: 4,
  },
  heroTitle: {
    color: Colors.navyDeep,
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
  },
  heroScore: {
    color: Colors.emerald,
    fontSize: 15,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    width: '100%',
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statVal: {
    color: Colors.navyDeep,
    fontSize: 17,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '900',
    marginTop: 2,
  },
  diagnosisCard: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 18,
    padding: 16,
    gap: 8,
  },
  diagHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  diagTitle: {
    color: '#92400E',
    fontSize: 14,
    fontWeight: '900',
  },
  diagBody: {
    color: '#78350F',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
  trapWrap: {
    marginTop: 4,
    gap: 6,
  },
  trapWrapLabel: {
    color: '#92400E',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  trapChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  trapChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  trapChipText: {
    color: '#78350F',
    fontSize: 11,
    fontWeight: '800',
  },
  actionStack: {
    gap: 10,
  },
  reviewToggleBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  reviewToggleText: {
    color: Colors.navyMid,
    fontWeight: '700',
    fontSize: 13.5,
  },
  reviewList: {
    gap: 10,
  },
  reviewItem: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    gap: 5,
  },
  reviewItemOk: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emeraldBorder,
  },
  reviewItemWrong: {
    backgroundColor: Colors.crimsonLight,
    borderColor: Colors.crimsonBorder,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  reviewMeta: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '800',
    flex: 1,
  },
  reviewSpeed: {
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  reviewPrompt: {
    color: Colors.slateText,
    fontSize: 14,
    fontWeight: '800',
  },
  reviewAns: {
    color: Colors.slateMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  reviewExp: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16,
  },
});
