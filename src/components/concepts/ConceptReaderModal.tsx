import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppState,
  KeyboardAvoidingView,
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  Lightbulb,
  MessageSquare,
  Moon,
  PenLine,
  Sparkles,
  Star,
  Sun,
  Target,
  Zap,
} from 'lucide-react-native';
import { ASHISH_ARORA_TIPS } from '../../../shared/ashishAroraTips';
import { CONCEPT_MASTERY_GUIDES } from '../../../shared/conceptMasteryGuide';
import { ConceptLesson } from '../../../shared/conceptsTypes';
import { NAVNEET_TIWARI_TIPS } from '../../../shared/navneetTiwariTips';
import { QUANT_RULE_EXAMPLES } from '../../../shared/ruleExamplesQuant';
import { REASONING_RULE_EXAMPLES } from '../../../shared/ruleExamplesReasoning';
import { RuleQuickExample } from '../../../shared/ruleExamplesTypes';
import { AiQuestionContext } from '../../../shared/types';
import { Colors, Radii } from '../../theme/colors';
import { useHabitActions } from '../../context/HabitContext';
import { makeRuleKey, ReaderThemeId } from '../../utils/conceptStorage';
import ConceptThumb from '../ConceptThumb';
import ConceptVisualDiagram from '../ConceptVisualDiagram';
import FormulaTouchLab from '../FormulaTouchLab';
import InteractiveDILab from '../InteractiveDILab';
import ConceptChapterCheck from './ConceptChapterCheck';
import {
  CHAPTER_LAB_MAP,
  estimateReadMin,
  getDiagramPropsForLesson,
  READER_THEMES,
  splitRuleBlocks,
} from './conceptThemes';

const ALL_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...QUANT_RULE_EXAMPLES,
  ...REASONING_RULE_EXAMPLES,
};

const FONT_STEPS = [
  { label: 'S', body: 15, line: 24.5 },
  { label: 'M', body: 16.5, line: 27 },
  { label: 'L', body: 18.5, line: 30 },
] as const;

type SectionId = 'idea' | 'compare' | 'tricks' | 'visual' | 'lab' | 'rules' | 'examples' | 'traps' | 'quiz' | 'notes';

const THEME_ORDER: ReaderThemeId[] = ['paper', 'light', 'night'];

interface TopicStat {
  masteryScore: number;
  accuracyPct: number;
  attempts: number;
  band: string;
}

interface Props {
  lesson: ConceptLesson | null;
  prevLesson: ConceptLesson | null;
  nextLesson: ConceptLesson | null;
  topicStats?: TopicStat;
  isRead: boolean;
  isBookmarked: boolean;
  isQuizMastered: boolean;
  starredRuleSet: Set<string>;
  noteText: string;
  readerTheme: ReaderThemeId;
  fontIdx: number;
  recallMode: boolean;
  onClose: () => void;
  onOpenLesson: (lesson: ConceptLesson) => void;
  onToggleRead: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onToggleStarRule: (ruleKey: string) => void;
  onChangeNote: (lessonId: string, text: string) => void;
  onCycleTheme: (next: ReaderThemeId) => void;
  onChangeFontIdx: (next: number) => void;
  onToggleRecallMode: () => void;
  onScrollProgress: (lessonId: string, pct: number) => void;
  onQuizMastered: (lessonId: string) => void;
  onPractice: (topicId: string) => void;
  onAskTutor: (ctx: AiQuestionContext) => void;
}

const FocusTimerLine = React.memo(function FocusTimerLine({
  lessonId,
  scrollPct,
  readMins,
  mutedColor,
  onMinuteTick,
}: {
  lessonId: string;
  scrollPct: number;
  readMins: number;
  mutedColor: string;
  onMinuteTick: () => void;
}) {
  const [secs, setSecs] = useState(0);
  const secsRef = useRef(0);

  useEffect(() => {
    secsRef.current = 0;
    setSecs(0);
  }, [lessonId]);

  useEffect(() => {
    const id = setInterval(() => {
      if (AppState.currentState !== 'active') return;
      const next = secsRef.current + 1;
      secsRef.current = next;
      setSecs(next);
      if (next > 0 && next % 60 === 0) {
        onMinuteTick();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [lessonId, onMinuteTick]);

  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  return (
    <Text style={[styles.readerBarPct, { color: mutedColor }]}>
      {scrollPct > 0 ? `${scrollPct}% read` : `~${readMins}m`} · {mm}:{ss} flow
    </Text>
  );
});

function ConceptReaderModal({
  lesson,
  prevLesson,
  nextLesson,
  topicStats,
  isRead,
  isBookmarked,
  isQuizMastered,
  starredRuleSet,
  noteText,
  readerTheme,
  fontIdx,
  recallMode,
  onClose,
  onOpenLesson,
  onToggleRead,
  onToggleBookmark,
  onToggleStarRule,
  onChangeNote,
  onCycleTheme,
  onChangeFontIdx,
  onToggleRecallMode,
  onScrollProgress,
  onQuizMastered,
  onPractice,
  onAskTutor,
}: Props) {
  const insets = useSafeAreaInsets();
  const { recordStudyMinute } = useHabitActions();
  const scrollRef = useRef<ScrollView>(null);
  const sectionYRef = useRef<Partial<Record<SectionId, number>>>({});
  const maxPctRef = useRef(0);
  const lastReportedRef = useRef(-1);

  const [scrollPct, setScrollPct] = useState(0);
  const [revealedSteps, setRevealedSteps] = useState<Record<number, number>>({});
  const [methodTab, setMethodTab] = useState<'ashish' | 'companion' | 'navneet'>('ashish');
  const [draftNote, setDraftNote] = useState(noteText);
  const [noteSavedFlash, setNoteSavedFlash] = useState(false);

  const theme = READER_THEMES[readerTheme];
  const fs = FONT_STEPS[Math.max(0, Math.min(FONT_STEPS.length - 1, fontIdx))];

  useEffect(() => {
    setDraftNote(noteText);
  }, [lesson?.id, noteText]);

  useEffect(() => {
    sectionYRef.current = {};
    maxPctRef.current = 0;
    lastReportedRef.current = -1;
    setScrollPct(0);
    setRevealedSteps({});
    setMethodTab('ashish');
    setNoteSavedFlash(false);
    if (lesson) {
      const t = setTimeout(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: false });
      }, 20);
      return () => clearTimeout(t);
    }
  }, [lesson?.id]);

  const tip = lesson ? ASHISH_ARORA_TIPS[lesson.id] : undefined;
  const navneetTip = lesson ? NAVNEET_TIWARI_TIPS[lesson.id] : undefined;
  const guide = lesson ? CONCEPT_MASTERY_GUIDES[lesson.id] : undefined;
  const labConfig = lesson ? CHAPTER_LAB_MAP[lesson.id] : undefined;
  const diagramProps = useMemo(
    () => (lesson ? getDiagramPropsForLesson(lesson) : null),
    [lesson]
  );

  const jumpChips = useMemo<{ id: SectionId; label: string }[]>(() => {
    if (!lesson) return [];
    const list: { id: SectionId; label: string }[] = [{ id: 'idea', label: 'Idea' }];
    if (guide) list.push({ id: 'compare', label: 'Compare' });
    if (tip || guide || navneetTip) list.push({ id: 'tricks', label: 'Tricks' });
    list.push({ id: 'visual', label: 'Visual' });
    if (labConfig) list.push({ id: 'lab', label: 'Lab' });
    list.push({ id: 'rules', label: 'Rules' });
    list.push({ id: 'examples', label: 'Examples' });
    list.push({ id: 'traps', label: 'Traps' });
    list.push({ id: 'quiz', label: 'Quiz' });
    list.push({ id: 'notes', label: 'Notes' });
    return list;
  }, [lesson, tip, navneetTip, guide, labConfig]);

  const recordSectionY = useCallback((id: SectionId, y: number) => {
    sectionYRef.current[id] = y;
  }, []);

  const jumpTo = useCallback((id: SectionId) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const y = sectionYRef.current[id];
    if (typeof y === 'number') {
      scrollRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true });
    }
  }, []);

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (!lesson) return;
      const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
      const maxScroll = Math.max(1, contentSize.height - layoutMeasurement.height);
      const pct = Math.max(0, Math.min(100, Math.round((contentOffset.y / maxScroll) * 100)));
      setScrollPct(pct);
      if (pct > maxPctRef.current) {
        maxPctRef.current = pct;
        if (pct - lastReportedRef.current >= 5 || pct >= 95) {
          lastReportedRef.current = pct;
          onScrollProgress(lesson.id, pct);
        }
      }
    },
    [lesson, onScrollProgress]
  );

  const handleNextTheme = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const curIdx = THEME_ORDER.indexOf(readerTheme);
    const next = THEME_ORDER[(curIdx + 1) % THEME_ORDER.length];
    onCycleTheme(next);
  }, [readerTheme, onCycleTheme]);

  const handleNoteChange = useCallback(
    (text: string) => {
      setDraftNote(text);
      if (lesson) {
        onChangeNote(lesson.id, text);
        setNoteSavedFlash(true);
      }
    },
    [lesson, onChangeNote]
  );

  const handleAskChapterTutor = useCallback(() => {
    if (!lesson) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const topRules = lesson.rules
      .slice(0, 4)
      .map((r) => `${r.heading}: ${r.detail}`)
      .join(' | ')
      .slice(0, 560);
    onAskTutor({
      questionKey: `concept:${lesson.id}`,
      topicId: lesson.practiceTopicId,
      subtopic: lesson.unit,
      prompt: `Chapter: ${lesson.title}. ${lesson.tagline}. Help me understand this simply and solve exam doubts.`,
      options: [],
      correctOption: lesson.remember,
      baseExplanation: `${lesson.shortcut} | Common trap: ${lesson.commonTrap} | Key rules: ${topRules}`.slice(
        0,
        590
      ),
    });
  }, [lesson, onAskTutor]);

  if (!lesson || !diagramProps) {
    return null;
  }

  const examples = [lesson.workedExample, ...(lesson.extraExamples ?? [])];
  const readMins = estimateReadMin(lesson);

  return (
    <Modal visible={Boolean(lesson)} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={[styles.modalRoot, { backgroundColor: theme.bg }]}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top Toolbar */}
        <View
          style={[
            styles.readerBar,
            {
              backgroundColor: theme.barBg,
              borderBottomColor: theme.border,
              paddingTop: Math.max(insets.top + 8, 14),
            },
          ]}
        >
          <View style={styles.readerBarInner}>
            <Pressable
              onPress={onClose}
              style={[styles.readerIconBtn, { backgroundColor: theme.chipBg }]}
              accessibilityLabel="Back to chapters"
            >
              <ArrowLeft size={18} color={theme.ink} strokeWidth={2.4} />
            </Pressable>

            <View style={{ flex: 1 }}>
              <Text style={[styles.readerBarKicker, { color: theme.muted }]} numberOfLines={1}>
                {lesson.subject === 'quant' ? 'Quant' : 'Reasoning'} · {lesson.unit} · Ch. {lesson.order}
              </Text>
              <FocusTimerLine
                lessonId={lesson.id}
                scrollPct={scrollPct}
                readMins={readMins}
                mutedColor={theme.subtle}
                onMinuteTick={recordStudyMinute}
              />
            </View>

            <View style={styles.toolbarRight}>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  onToggleBookmark(lesson.id);
                }}
                style={[
                  styles.toolBtn,
                  {
                    backgroundColor: isBookmarked ? theme.amberBg : theme.surface,
                    borderColor: isBookmarked ? theme.amberAccent : theme.border,
                  },
                ]}
                accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
              >
                <Bookmark
                  size={15}
                  color={isBookmarked ? theme.amberAccent : theme.muted}
                  fill={isBookmarked ? theme.amberAccent : 'transparent'}
                  strokeWidth={2.3}
                />
              </Pressable>

              <Pressable
                onPress={handleNextTheme}
                style={[
                  styles.toolBtn,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
                accessibilityLabel={`Switch reading theme (current ${theme.label})`}
              >
                {readerTheme === 'night' ? (
                  <Moon size={15} color={theme.amberAccent} strokeWidth={2.3} />
                ) : readerTheme === 'light' ? (
                  <Sun size={15} color={theme.blueAccent} strokeWidth={2.3} />
                ) : (
                  <BookOpen size={15} color={theme.ink} strokeWidth={2.2} />
                )}
              </Pressable>

              <Pressable
                onPress={() => onChangeFontIdx(Math.max(0, fontIdx - 1))}
                disabled={fontIdx === 0}
                style={[
                  styles.fontBtn,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  fontIdx === 0 && { opacity: 0.35 },
                ]}
                accessibilityLabel="Smaller font"
              >
                <Text style={[styles.fontBtnTxt, { color: theme.ink }]}>A−</Text>
              </Pressable>

              <Pressable
                onPress={() => onChangeFontIdx(Math.min(FONT_STEPS.length - 1, fontIdx + 1))}
                disabled={fontIdx === FONT_STEPS.length - 1}
                style={[
                  styles.fontBtn,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                  fontIdx === FONT_STEPS.length - 1 && { opacity: 0.35 },
                ]}
                accessibilityLabel="Larger font"
              >
                <Text style={[styles.fontBtnTxt, { color: theme.ink }]}>A+</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Scroll Progress Line */}
        <View style={[styles.progressTrack, { backgroundColor: theme.divider }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${scrollPct}%`,
                backgroundColor: isRead ? Colors.emerald : Colors.reserveGoldBright,
              },
            ]}
          />
        </View>

        {/* Section Jump Strip */}
        <View
          style={[
            styles.jumpStripWrap,
            { backgroundColor: theme.barBg, borderBottomColor: theme.border },
          ]}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.jumpStrip}
          >
            {jumpChips.map((chip) => (
              <Pressable
                key={chip.id}
                onPress={() => jumpTo(chip.id)}
                style={[
                  styles.jumpChip,
                  { backgroundColor: theme.chipBg, borderColor: theme.chipBorder },
                ]}
              >
                <Text style={[styles.jumpChipTxt, { color: theme.accentText }]}>
                  {chip.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.modalScroll}
          contentContainerStyle={[
            styles.modalScrollContent,
            { paddingBottom: 112 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={32}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.readerColumn}>
            {/* Editorial Chapter Hero */}
            <View style={styles.chapterHero}>
              <View style={styles.heroTopRow}>
                <ConceptThumb
                  topicId={diagramProps.topicId}
                  trapTag={diagramProps.trapTag}
                  subtopic={diagramProps.subtopic}
                  prompt={diagramProps.prompt}
                  size={48}
                />
                <View style={{ flex: 1, gap: 5 }}>
                  <View style={styles.heroMetaRow}>
                    <Text style={[styles.readTimeTxt, { color: theme.muted }]}>
                      ~{readMins} min · {lesson.rules.length} rules · {examples.length} examples
                    </Text>
                    {isQuizMastered ? (
                      <View style={[styles.statusBadge, { backgroundColor: theme.sageBg }]}>
                        <Award size={11} color={theme.sageInk} strokeWidth={2.6} />
                        <Text style={[styles.statusBadgeTxt, { color: theme.sageInk }]}>
                          3/3 Mastered
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  <View style={styles.examTagsInline}>
                    {lesson.examTags.map((tg) => (
                      <View key={tg} style={[styles.heroTag, { backgroundColor: theme.chipBg }]}>
                        <Text style={[styles.heroTagTxt, { color: theme.muted }]}>{tg}</Text>
                      </View>
                    ))}
                    {topicStats && topicStats.attempts > 0 ? (
                      <View
                        style={[
                          styles.heroTag,
                          {
                            backgroundColor:
                              topicStats.band === 'critical'
                                ? theme.roseBg
                                : topicStats.band === 'needs_drill'
                                ? theme.amberBg
                                : theme.sageBg,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.heroTagTxt,
                            {
                              color:
                                topicStats.band === 'critical'
                                  ? theme.roseInk
                                  : topicStats.band === 'needs_drill'
                                  ? theme.amberAccent
                                  : theme.sageInk,
                            },
                          ]}
                        >
                          Your accuracy: {topicStats.accuracyPct}%
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              </View>

              <Text style={[styles.chapterTitle, { color: theme.ink }]}>{lesson.title}</Text>
              <Text style={[styles.chapterLead, { color: theme.muted }]}>{lesson.tagline}</Text>
            </View>

            <View style={[styles.hr, { backgroundColor: theme.border }]} />

            {/* 0. Why This Matters */}
            {lesson.whyItMatters ? (
              <View style={styles.plainSection}>
                <View style={styles.secHeadRow}>
                  <Target size={15} color={theme.blueAccent} strokeWidth={2.4} />
                  <Text style={[styles.secHeading, { color: theme.ink }]}>
                    Why this matters in the exam
                  </Text>
                </View>
                <Text
                  style={[styles.prose, { color: theme.ink, fontSize: fs.body, lineHeight: fs.line }]}
                >
                  {lesson.whyItMatters}
                </Text>
              </View>
            ) : null}

            {/* 1. Think Like This Hook + Understand It Simply */}
            <View
              onLayout={(e) => recordSectionY('idea', e.nativeEvent.layout.y)}
              style={{ gap: 12 }}
            >
              {guide ? (
                <View
                  style={[
                    styles.hookBox,
                    { backgroundColor: theme.surface, borderColor: theme.blueBorder },
                  ]}
                >
                  <View style={styles.secHeadRow}>
                    <Sparkles size={14} color={theme.blueAccent} strokeWidth={2.4} />
                    <Text style={[styles.secHeading, { color: theme.blueAccent }]}>
                      Think like this (10-second picture)
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.prose,
                      { color: theme.ink, fontSize: fs.body, lineHeight: fs.line },
                    ]}
                  >
                    {guide.intuitiveHook}
                  </Text>
                </View>
              ) : null}

              <View
                style={[
                  styles.ideaBookBlock,
                  { backgroundColor: theme.blueBg, borderLeftColor: theme.blueAccent },
                ]}
              >
                <View style={styles.secHeadRow}>
                  <Lightbulb size={15} color={theme.blueAccent} strokeWidth={2.4} />
                  <Text style={[styles.secHeading, { color: theme.blueAccent }]}>
                    Understand it simply
                  </Text>
                </View>
                <View style={{ gap: 13 }}>
                  {lesson.simpleIdea.split('\n\n').map((para, pIdx) => (
                    <Text
                      key={pIdx}
                      style={[
                        styles.prose,
                        { color: theme.ink, fontSize: fs.body, lineHeight: fs.line },
                      ]}
                    >
                      {para}
                    </Text>
                  ))}
                </View>
              </View>
            </View>

            {/* 1B. Textbook Way vs Topper Shortcut Way */}
            {guide ? (
              <View
                onLayout={(e) => recordSectionY('compare', e.nativeEvent.layout.y)}
                style={[
                  styles.cmpWrap,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <View style={styles.rulesHeadRow}>
                  <Text style={[styles.secHeadingLarge, { color: theme.ink }]}>
                    Slow vs topper way
                  </Text>
                  <View style={[styles.cmpSpeedBadge, { backgroundColor: theme.sageBg }]}>
                    <Text style={[styles.cmpSpeedTxt, { color: theme.sageInk }]}>
                      {guide.comparison.normalSec} → {guide.comparison.smartSec}
                    </Text>
                  </View>
                </View>

                <Text
                  style={[
                    styles.cmpPrompt,
                    { color: theme.ink, backgroundColor: theme.surfaceAlt, fontSize: fs.body - 0.2 },
                  ]}
                >
                  {guide.comparison.samplePrompt}
                </Text>

                <View
                  style={[
                    styles.cmpBox,
                    { backgroundColor: theme.roseBg, borderColor: theme.roseBorder },
                  ]}
                >
                  <View style={styles.rulesHeadRow}>
                    <Text style={[styles.cmpBoxTitle, { color: theme.roseInk }]}>
                      {guide.comparison.normalLabel ?? 'Usual Textbook Way'}
                    </Text>
                    <Text style={[styles.cmpBoxTime, { color: theme.roseInk }]}>
                      {guide.comparison.normalSec}
                    </Text>
                  </View>
                  {guide.comparison.normalWay.map((st, i) => (
                    <Text
                      key={i}
                      style={[
                        styles.prose,
                        { color: theme.roseInk, fontSize: fs.body - 0.5, lineHeight: fs.line - 1.5 },
                      ]}
                    >
                      {i + 1}. {st}
                    </Text>
                  ))}
                </View>

                <View
                  style={[
                    styles.cmpBox,
                    { backgroundColor: theme.sageBg, borderColor: theme.sageBorder },
                  ]}
                >
                  <View style={styles.rulesHeadRow}>
                    <Text style={[styles.cmpBoxTitle, { color: theme.sageInk }]}>
                      {guide.comparison.smartLabel ?? 'Topper Shortcut Way'}
                    </Text>
                    <Text style={[styles.cmpBoxTime, { color: theme.sageInk }]}>
                      {guide.comparison.smartSec}
                    </Text>
                  </View>
                  {guide.comparison.smartWay.map((st, i) => (
                    <Text
                      key={i}
                      style={[
                        styles.prose,
                        { color: theme.sageInk, fontSize: fs.body - 0.5, lineHeight: fs.line - 1.5 },
                      ]}
                    >
                      {i + 1}. {st}
                    </Text>
                  ))}
                  <Text style={[styles.cmpAns, { color: theme.sageInk }]}>
                    Answer: {guide.comparison.answer}
                  </Text>
                </View>

                <Text style={[styles.cmpWhy, { color: theme.muted }]}>
                  <Text style={{ fontWeight: '800', color: theme.ink }}>Why faster: </Text>
                  {guide.comparison.whyFaster}
                </Text>
              </View>
            ) : null}

            {/* 2. Topper Spotlight: Ashish Arora, Kaushik Mohanty & Speed Tricks (or Reasoning Zero-Error Logic) */}
            {tip || guide || navneetTip ? (
              <View
                onLayout={(e) => recordSectionY('tricks', e.nativeEvent.layout.y)}
                style={{ gap: 12 }}
              >
                {tip && guide ? (
                  <View
                    style={[
                      styles.dualToggle,
                      { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
                    ]}
                  >
                    <Pressable
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setMethodTab('ashish');
                      }}
                      style={[
                        styles.dualToggleBtn,
                        methodTab === 'ashish' && { backgroundColor: theme.amberAccent },
                      ]}
                    >
                      <Zap
                        size={12}
                        color={methodTab === 'ashish' ? (theme.isDark ? Colors.navyDeep : '#FFFFFF') : theme.muted}
                        fill={methodTab === 'ashish' ? (theme.isDark ? Colors.navyDeep : '#FFFFFF') : 'transparent'}
                      />
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.dualToggleTxt,
                          {
                            color:
                              methodTab === 'ashish'
                                ? theme.isDark
                                  ? Colors.navyDeep
                                  : '#FFFFFF'
                                : theme.muted,
                          },
                        ]}
                      >
                        {navneetTip ? 'Ashish' : 'Ashish Arora'}
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setMethodTab('companion');
                      }}
                      style={[
                        styles.dualToggleBtn,
                        methodTab === 'companion' && { backgroundColor: theme.blueAccent },
                      ]}
                    >
                      <Compass
                        size={12}
                        color={methodTab === 'companion' ? '#FFFFFF' : theme.muted}
                      />
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.dualToggleTxt,
                          { color: methodTab === 'companion' ? '#FFFFFF' : theme.muted },
                        ]}
                      >
                        {lesson.subject === 'quant' ? (navneetTip ? 'Kaushik' : 'Kaushik Mohanty') : 'Zero-Error Logic'}
                      </Text>
                    </Pressable>
                    {navneetTip ? (
                      <Pressable
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                          setMethodTab('navneet');
                        }}
                        style={[
                          styles.dualToggleBtn,
                          methodTab === 'navneet' && { backgroundColor: '#0E7490' },
                        ]}
                      >
                        <Sparkles
                          size={12}
                          color={methodTab === 'navneet' ? '#FFFFFF' : theme.muted}
                        />
                        <Text
                          numberOfLines={1}
                          style={[
                            styles.dualToggleTxt,
                            { color: methodTab === 'navneet' ? '#FFFFFF' : theme.muted },
                          ]}
                        >
                          Tricks
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>
                ) : null}

                {methodTab === 'navneet' && navneetTip ? (
                  <View
                    style={[
                      styles.ashishCard,
                      {
                        backgroundColor: theme.isDark ? 'rgba(6,182,212,0.14)' : '#ECFEFF',
                        borderColor: theme.isDark ? 'rgba(103,232,249,0.32)' : '#A5F3FC',
                        borderLeftColor: '#0E7490',
                      },
                    ]}
                  >
                    <View style={styles.ashishTopRow}>
                      <View style={[styles.ashishBadge, { backgroundColor: '#0E7490' }]}>
                        <Sparkles size={11} color="#FFFFFF" />
                        <Text style={styles.ashishBadgeTxt}>
                          SPEED TRICKS
                        </Text>
                      </View>
                    </View>
                    <Text style={[styles.ashishMethod, { color: theme.ink }]}>
                      {navneetTip.methodName}
                    </Text>
                    <Text
                      style={[
                        styles.prose,
                        { color: theme.ink, fontSize: fs.body - 0.3, lineHeight: fs.line - 0.5 },
                      ]}
                    >
                      {navneetTip.coreTrick}
                    </Text>
                    <View style={styles.ashishBullets}>
                      {navneetTip.speedHabits.map((h, i) => (
                        <View key={i} style={styles.ashishBulletRow}>
                          <View style={[styles.ashishDot, { backgroundColor: '#0E7490' }]} />
                          <Text
                            style={[
                              styles.ashishBulletTxt,
                              {
                                color: theme.isDark ? '#CFFAFE' : '#164E63',
                                fontSize: fs.body - 0.5,
                                lineHeight: fs.line - 1.5,
                              },
                            ]}
                          >
                            {h}
                          </Text>
                        </View>
                      ))}
                    </View>
                    {navneetTip.breakdowns?.length ? (
                      <View
                        style={[
                          styles.nvBdSection,
                          {
                            borderTopColor: theme.isDark
                              ? 'rgba(103,232,249,0.28)'
                              : 'rgba(14,116,144,0.26)',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.nvBdKicker,
                            { color: theme.isDark ? '#67E8F9' : '#0E7490' },
                          ]}
                        >
                          WHY IT WORKS · STEP-BY-STEP
                        </Text>
                        {navneetTip.breakdowns.map((bd, i) => (
                          <View
                            key={i}
                            style={[
                              styles.nvBdCard,
                              {
                                backgroundColor: theme.isDark
                                  ? 'rgba(8,47,73,0.46)'
                                  : 'rgba(255,255,255,0.88)',
                                borderColor: theme.isDark
                                  ? 'rgba(103,232,249,0.24)'
                                  : 'rgba(14,116,144,0.22)',
                              },
                            ]}
                          >
                            <View style={styles.nvBdHead}>
                              <Text
                                style={[
                                  styles.nvBdTitle,
                                  { color: theme.isDark ? '#ECFEFF' : '#0F3A4A' },
                                ]}
                              >
                                {bd.title}
                              </Text>
                              <View
                                style={[
                                  styles.nvBdResultPill,
                                  {
                                    backgroundColor: theme.isDark
                                      ? 'rgba(103,232,249,0.18)'
                                      : 'rgba(14,116,144,0.13)',
                                  },
                                ]}
                              >
                                <Text
                                  style={[
                                    styles.nvBdResultTxt,
                                    { color: theme.isDark ? '#A5F3FC' : '#0C5D73' },
                                  ]}
                                >
                                  {bd.result}
                                </Text>
                              </View>
                            </View>
                            <View
                              style={[
                                styles.nvBdExBox,
                                {
                                  backgroundColor: theme.isDark
                                    ? 'rgba(255,255,255,0.06)'
                                    : 'rgba(14,116,144,0.08)',
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.nvBdExTxt,
                                  { color: theme.isDark ? '#E0F7FA' : '#0F3A4A' },
                                ]}
                              >
                                <Text
                                  style={{
                                    fontWeight: '900',
                                    color: theme.isDark ? '#67E8F9' : '#0E7490',
                                  }}
                                >
                                  EXAMPLE:{' '}
                                </Text>
                                {bd.example}
                              </Text>
                            </View>
                            <View style={{ gap: 4 }}>
                              {bd.steps.map((st, sIdx) => (
                                <Text
                                  key={sIdx}
                                  style={[
                                    styles.nvBdStepTxt,
                                    {
                                      color: theme.isDark ? '#CFFAFE' : '#164E63',
                                      fontSize: fs.body - 1,
                                      lineHeight: fs.line - 2,
                                    },
                                  ]}
                                >
                                  {sIdx + 1}. {st}
                                </Text>
                              ))}
                            </View>
                            <View
                              style={[
                                styles.nvBdWhyBox,
                                {
                                  borderLeftColor: theme.isDark ? '#22D3EE' : '#0E7490',
                                  backgroundColor: theme.isDark
                                    ? 'rgba(6,182,212,0.16)'
                                    : '#ECFEFF',
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.nvBdWhyTxt,
                                  { color: theme.isDark ? '#ECFEFF' : '#0F3A4A' },
                                ]}
                              >
                                <Text style={{ fontWeight: '900' }}>Why: </Text>
                                {bd.why}
                              </Text>
                            </View>
                            {bd.watchOut ? (
                              <View
                                style={[
                                  styles.nvBdWatchBox,
                                  {
                                    backgroundColor: theme.isDark
                                      ? 'rgba(245,158,11,0.14)'
                                      : '#FFFBEB',
                                    borderColor: theme.isDark
                                      ? 'rgba(251,191,36,0.32)'
                                      : '#FDE68A',
                                  },
                                ]}
                              >
                                <Text
                                  style={[
                                    styles.nvBdWatchTxt,
                                    { color: theme.isDark ? '#FEF3C7' : '#78350F' },
                                  ]}
                                >
                                  <Text style={{ fontWeight: '900' }}>Watch out: </Text>
                                  {bd.watchOut}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                        ))}
                      </View>
                    ) : null}
                    <View
                      style={[
                        styles.ashishDrillStrip,
                        {
                          backgroundColor: theme.isDark
                            ? 'rgba(255,255,255,0.06)'
                            : 'rgba(255,255,255,0.78)',
                        },
                      ]}
                    >
                      <Text style={[styles.ashishDrillLbl, { color: theme.isDark ? '#67E8F9' : '#0E7490' }]}>
                        SPEED DRILL
                      </Text>
                      <Text style={[styles.ashishDrillTxt, { color: theme.ink }]}>
                        {navneetTip.dailyDrill}
                      </Text>
                    </View>
                  </View>
                ) : methodTab === 'companion' && guide ? (
                  <View
                    style={[
                      styles.ashishCard,
                      {
                        backgroundColor: theme.blueBg,
                        borderColor: theme.blueBorder,
                        borderLeftColor: theme.blueAccent,
                      },
                    ]}
                  >
                    <View style={styles.ashishTopRow}>
                      <View style={[styles.ashishBadge, { backgroundColor: theme.blueAccent }]}>
                        <Compass size={11} color="#FFFFFF" />
                        <Text style={styles.ashishBadgeTxt}>
                          {guide.companionMethod.badge.toUpperCase()}
                        </Text>
                      </View>
                    </View>
                    <Text style={[styles.ashishMethod, { color: theme.ink }]}>
                      {guide.companionMethod.methodName}
                    </Text>
                    <Text
                      style={[
                        styles.prose,
                        { color: theme.ink, fontSize: fs.body - 0.3, lineHeight: fs.line - 0.5 },
                      ]}
                    >
                      {guide.companionMethod.coreTrick}
                    </Text>
                    <View style={styles.ashishBullets}>
                      {guide.companionMethod.quickSteps.map((h, i) => (
                        <View key={i} style={styles.ashishBulletRow}>
                          <View style={[styles.ashishDot, { backgroundColor: theme.blueAccent }]} />
                          <Text
                            style={[
                              styles.ashishBulletTxt,
                              {
                                color: theme.ink,
                                fontSize: fs.body - 0.5,
                                lineHeight: fs.line - 1.5,
                              },
                            ]}
                          >
                            {h}
                          </Text>
                        </View>
                      ))}
                    </View>
                    <View
                      style={[
                        styles.ashishDrillStrip,
                        {
                          backgroundColor: theme.isDark
                            ? 'rgba(255,255,255,0.06)'
                            : 'rgba(255,255,255,0.78)',
                        },
                      ]}
                    >
                      <Text style={[styles.ashishDrillLbl, { color: theme.blueAccent }]}>
                        BEST WHEN
                      </Text>
                      <Text style={[styles.ashishDrillTxt, { color: theme.ink }]}>
                        {guide.companionMethod.whenToUse}
                      </Text>
                    </View>
                  </View>
                ) : tip ? (
                  <View
                    style={[
                      styles.ashishCard,
                      {
                        backgroundColor: theme.amberBg,
                        borderColor: theme.amberBorder,
                        borderLeftColor: theme.amberAccent,
                      },
                    ]}
                  >
                    <View style={styles.ashishTopRow}>
                      <View style={[styles.ashishBadge, { backgroundColor: theme.amberAccent }]}>
                        <Zap size={11} color="#FFFFFF" fill="#FFFFFF" />
                        <Text
                          style={[
                            styles.ashishBadgeTxt,
                            theme.isDark && { color: Colors.navyDeep },
                          ]}
                        >
                          ASHISH ARORA SIR STYLE
                        </Text>
                      </View>
                    </View>
                    <Text style={[styles.ashishMethod, { color: theme.amberInk }]}>
                      {tip.methodName}
                    </Text>
                    <Text
                      style={[
                        styles.prose,
                        { color: theme.ink, fontSize: fs.body - 0.3, lineHeight: fs.line - 0.5 },
                      ]}
                    >
                      {tip.coreTrick}
                    </Text>
                    <View style={styles.ashishBullets}>
                      {tip.speedHabits.map((h, i) => (
                        <View key={i} style={styles.ashishBulletRow}>
                          <View style={[styles.ashishDot, { backgroundColor: theme.amberAccent }]} />
                          <Text
                            style={[
                              styles.ashishBulletTxt,
                              {
                                color: theme.amberInk,
                                fontSize: fs.body - 0.5,
                                lineHeight: fs.line - 1.5,
                              },
                            ]}
                          >
                            {h}
                          </Text>
                        </View>
                      ))}
                    </View>
                    <View
                      style={[
                        styles.ashishDrillStrip,
                        {
                          backgroundColor: theme.isDark
                            ? 'rgba(255,255,255,0.06)'
                            : 'rgba(255,255,255,0.75)',
                        },
                      ]}
                    >
                      <Text style={[styles.ashishDrillLbl, { color: theme.amberAccent }]}>
                        DAILY HABIT
                      </Text>
                      <Text style={[styles.ashishDrillTxt, { color: theme.amberInk }]}>
                        {tip.dailyDrill}
                      </Text>
                    </View>
                  </View>
                ) : null}

                {guide ? (
                  <View style={styles.bpGrid}>
                    {guide.mentalBlueprint.map((bp, i) => (
                      <View
                        key={i}
                        style={[
                          styles.bpCard,
                          { backgroundColor: theme.surface, borderColor: theme.border },
                        ]}
                      >
                        <View style={[styles.bpNum, { backgroundColor: theme.blueAccent }]}>
                          <Text style={styles.bpNumTxt}>{i + 1}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.bpLabel, { color: theme.ink }]}>{bp.label}</Text>
                          <Text style={[styles.bpHint, { color: theme.muted }]}>{bp.hint}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ) : null}

            {/* 3. Visual Concept Blueprint */}
            <View
              onLayout={(e) => recordSectionY('visual', e.nativeEvent.layout.y)}
              style={styles.plainSection}
            >
              <Text style={[styles.secHeadingLarge, { color: theme.ink }]}>
                Visual diagram
              </Text>
              <View style={theme.isDark ? styles.lightDiagramFrame : undefined}>
                <ConceptVisualDiagram
                  topicId={diagramProps.topicId}
                  chapterId={lesson.id}
                  trapTag={diagramProps.trapTag}
                  subtopic={diagramProps.subtopic}
                  prompt={diagramProps.prompt}
                />
              </View>
            </View>

            {/* 4. Interactive Sandbox Lab (for matched chapters!) */}
            {labConfig ? (
              <View
                onLayout={(e) => recordSectionY('lab', e.nativeEvent.layout.y)}
                style={styles.plainSection}
              >
                <View style={styles.secHeadRow}>
                  <FlaskConical size={16} color={theme.blueAccent} strokeWidth={2.4} />
                  <Text style={[styles.secHeadingLarge, { color: theme.ink }]}>
                    Try it interactively
                  </Text>
                </View>
                <Text style={[styles.labSub, { color: theme.muted }]}>
                  Tap values below to see the formula react live before solving exam questions.
                </Text>
                <View style={theme.isDark ? styles.lightDiagramFrame : undefined}>
                  {labConfig.type === 'touch' ? (
                    <FormulaTouchLab key={lesson.id} kind={labConfig.kind} defaultOpen />
                  ) : (
                    <InteractiveDILab key={lesson.id} singleLab={labConfig.lab} />
                  )}
                </View>
              </View>
            ) : null}

            {/* 5. Key Rules & Formulas (Starrable!) */}
            <View
              onLayout={(e) => recordSectionY('rules', e.nativeEvent.layout.y)}
              style={styles.plainSection}
            >
              <View style={styles.rulesHeadRow}>
                <Text style={[styles.secHeadingLarge, { color: theme.ink }]}>
                  Core concepts & examples
                </Text>
                <Text style={[styles.starHint, { color: theme.subtle }]}>
                  Tap ☆ to save
                </Text>
              </View>
              <View style={styles.rulesList}>
                {lesson.rules.map((rule, idx) => {
                  const blocks = splitRuleBlocks(rule.detail);
                  const ruleKey = makeRuleKey(lesson.id, idx);
                  const isStarred = starredRuleSet.has(ruleKey);
                  const quickEx = ALL_RULE_EXAMPLES[ruleKey];
                  return (
                    <View
                      key={`${rule.heading}-${idx}`}
                      style={[
                        styles.ruleEntry,
                        {
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                        },
                      ]}
                    >
                      <View style={styles.ruleMainPad}>
                        <View style={styles.ruleTitleRow}>
                          <Text
                            style={[
                              styles.ruleHeading,
                              { color: theme.accentText, fontSize: fs.body, flex: 1 },
                            ]}
                          >
                            {rule.heading}
                          </Text>
                          <Pressable
                            onPress={() => {
                              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                              onToggleStarRule(ruleKey);
                            }}
                            hitSlop={10}
                            accessibilityLabel={
                              isStarred ? 'Remove rule from Cheat Sheet' : 'Star rule to Cheat Sheet'
                            }
                          >
                            <Star
                              size={17}
                              color={isStarred ? '#D97706' : theme.subtle}
                              fill={isStarred ? '#F5B700' : 'transparent'}
                            />
                          </Pressable>
                        </View>

                        <View style={{ gap: 8 }}>
                          {blocks.map((formatted, bIdx) =>
                            formatted.mode === 'chips' ? (
                              <View key={bIdx} style={styles.formulaChipWrap}>
                                {formatted.parts.map((part, pIdx) => (
                                  <View
                                    key={pIdx}
                                    style={[
                                      styles.formulaChip,
                                      { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
                                    ]}
                                  >
                                    <Text
                                      style={[
                                        styles.formulaChipTxt,
                                        { color: theme.ink, fontSize: Math.max(14, fs.body - 0.8) },
                                      ]}
                                    >
                                      {part}
                                    </Text>
                                  </View>
                                ))}
                              </View>
                            ) : formatted.mode === 'lines' ? (
                              <View key={bIdx} style={{ gap: 6, marginTop: 1 }}>
                                {formatted.parts.map((part, pIdx) => (
                                  <View key={pIdx} style={styles.ruleSubLine}>
                                    <View
                                      style={[styles.ruleSubDot, { backgroundColor: theme.blueAccent }]}
                                    />
                                    <Text
                                      style={[
                                        styles.prose,
                                        {
                                          color: theme.ink,
                                          fontSize: fs.body - 0.5,
                                          lineHeight: fs.line - 1.5,
                                          flex: 1,
                                        },
                                      ]}
                                    >
                                      {part}
                                    </Text>
                                  </View>
                                ))}
                              </View>
                            ) : (
                              <Text
                                key={bIdx}
                                style={[
                                  styles.prose,
                                  {
                                    color: theme.ink,
                                    fontSize: fs.body - 0.3,
                                    lineHeight: fs.line - 1,
                                  },
                                ]}
                              >
                                {formatted.parts[0]}
                              </Text>
                            )
                          )}
                        </View>
                      </View>

                      {quickEx ? (
                        <View
                          style={[
                            styles.ruleExWrap,
                            {
                              backgroundColor: theme.sageBg,
                              borderTopColor: theme.sageBorder,
                            },
                          ]}
                        >
                          <View style={styles.ruleExHeadRow}>
                            <View
                              style={[
                                styles.ruleExPill,
                                { borderColor: theme.sageBorder, backgroundColor: theme.surface },
                              ]}
                            >
                              <Text style={[styles.ruleExPillTxt, { color: theme.sageInk }]}>
                                EXAMPLE
                              </Text>
                            </View>
                            {quickEx.title ? (
                              <Text
                                style={[styles.ruleExTitle, { color: theme.sageInk }]}
                                numberOfLines={2}
                              >
                                {quickEx.title}
                              </Text>
                            ) : null}
                          </View>

                          <Text
                            style={[
                              styles.ruleExPrompt,
                              {
                                color: theme.ink,
                                fontSize: fs.body - 0.6,
                                lineHeight: fs.line - 2,
                              },
                            ]}
                          >
                            {quickEx.prompt}
                          </Text>

                          {quickEx.steps.length > 0 ? (
                            <View style={styles.ruleExStepList}>
                              {quickEx.steps.map((step, sIdx) => (
                                <View key={sIdx} style={styles.ruleExStepRow}>
                                  <View
                                    style={[
                                      styles.ruleExStepNum,
                                      { backgroundColor: theme.surface, borderColor: theme.sageBorder },
                                    ]}
                                  >
                                    <Text style={[styles.ruleExStepNumTxt, { color: theme.sageInk }]}>
                                      {sIdx + 1}
                                    </Text>
                                  </View>
                                  <Text
                                    style={[
                                      styles.prose,
                                      {
                                        color: theme.ink,
                                        flex: 1,
                                        fontSize: fs.body - 0.3,
                                        lineHeight: fs.line - 1.2,
                                      },
                                    ]}
                                  >
                                    {step}
                                  </Text>
                                </View>
                              ))}
                            </View>
                          ) : null}

                          <View
                            style={[
                              styles.ruleExAnsRow,
                              { backgroundColor: theme.surface, borderColor: theme.sageBorder },
                            ]}
                          >
                            <CheckCircle2 size={14} color={theme.sageInk} strokeWidth={2.5} />
                            <Text
                              style={[
                                styles.ruleExAnsTxt,
                                { color: theme.sageInk, fontSize: fs.body - 0.3 },
                              ]}
                            >
                              Answer: {quickEx.answer}
                            </Text>
                          </View>

                          {quickEx.takeaway ? (
                            <Text
                              style={[
                                styles.ruleExTakeaway,
                                {
                                  color: theme.muted,
                                  fontSize: Math.max(13.5, fs.body - 1),
                                  lineHeight: Math.max(20, fs.line - 2.5),
                                },
                              ]}
                            >
                              <Text style={{ fontWeight: '700', color: theme.ink }}>
                                Key check:{' '}
                              </Text>
                              {quickEx.takeaway}
                            </Text>
                          ) : null}
                        </View>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            </View>

            {/* 6. Solved Examples with Active Recall Mode */}
            <View
              onLayout={(e) => recordSectionY('examples', e.nativeEvent.layout.y)}
              style={{ gap: 14 }}
            >
              <View style={styles.rulesHeadRow}>
                <Text style={[styles.secHeadingLarge, { color: theme.ink }]}>
                  Solved examples
                </Text>
                <Pressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    setRevealedSteps({});
                    onToggleRecallMode();
                  }}
                  style={[
                    styles.recallToggle,
                    {
                      backgroundColor: recallMode ? theme.blueBg : theme.chipBg,
                      borderColor: recallMode ? theme.blueAccent : theme.chipBorder,
                    },
                  ]}
                >
                  {recallMode ? (
                    <EyeOff size={13} color={theme.blueAccent} strokeWidth={2.4} />
                  ) : (
                    <Eye size={13} color={theme.accentText} strokeWidth={2.4} />
                  )}
                  <Text
                    style={[
                      styles.recallToggleTxt,
                      { color: recallMode ? theme.blueAccent : theme.accentText },
                    ]}
                  >
                    {recallMode ? 'Recall Mode ON' : 'Hide Steps'}
                  </Text>
                </Pressable>
              </View>

              {examples.map((ex, exIdx) => {
                const shownCount = recallMode ? revealedSteps[exIdx] ?? 0 : ex.steps.length + 1;
                const stepsVisible = Math.min(shownCount, ex.steps.length);
                const answerVisible = !recallMode || shownCount > ex.steps.length;

                return (
                  <View
                    key={`ex-${exIdx}`}
                    style={[
                      styles.exampleCard,
                      { backgroundColor: theme.surface, borderColor: theme.border },
                    ]}
                  >
                    <View style={styles.secHeadRow}>
                      <Sparkles size={14} color={theme.blueAccent} strokeWidth={2.4} />
                      <Text style={[styles.exLabel, { color: theme.blueAccent }]}>
                        {ex.label ?? `Example ${exIdx + 1}`}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.exProblem,
                        {
                          color: theme.ink,
                          backgroundColor: theme.surfaceAlt,
                          fontSize: fs.body - 0.2,
                          lineHeight: fs.line - 1,
                        },
                      ]}
                    >
                      {ex.problem}
                    </Text>

                    {stepsVisible > 0 ? (
                      <View style={styles.exSteps}>
                        {ex.steps.slice(0, stepsVisible).map((st, idx) => (
                          <View key={idx} style={styles.exStepRow}>
                            <View style={[styles.exStepNum, { backgroundColor: theme.chipBg }]}>
                              <Text style={[styles.exStepNumTxt, { color: theme.accentText }]}>
                                {idx + 1}
                              </Text>
                            </View>
                            <Text
                              style={[
                                styles.prose,
                                {
                                  color: theme.ink,
                                  flex: 1,
                                  fontSize: fs.body - 0.5,
                                  lineHeight: fs.line - 1.5,
                                },
                              ]}
                            >
                              {st}
                            </Text>
                          </View>
                        ))}
                      </View>
                    ) : null}

                    {answerVisible ? (
                      <View
                        style={[
                          styles.exAnswerBox,
                          { backgroundColor: theme.sageBg, borderColor: theme.sageBorder },
                        ]}
                      >
                        <CheckCircle2 size={16} color={theme.sageInk} strokeWidth={2.5} />
                        <Text
                          style={[
                            styles.exAnswerTxt,
                            { color: theme.sageInk, fontSize: fs.body - 0.5 },
                          ]}
                        >
                          {ex.answer}
                        </Text>
                      </View>
                    ) : null}

                    {recallMode ? (
                      <View style={styles.revealBtnRow}>
                        {!answerVisible ? (
                          <>
                            <Pressable
                              onPress={() => {
                                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                                setRevealedSteps((prev) => ({
                                  ...prev,
                                  [exIdx]: Math.min(ex.steps.length + 1, (prev[exIdx] ?? 0) + 1),
                                }));
                              }}
                              style={[
                                styles.revealBtnPrimary,
                                { backgroundColor: theme.blueAccent },
                              ]}
                            >
                              <Text style={styles.revealBtnPrimaryTxt}>
                                {stepsVisible < ex.steps.length
                                  ? `Reveal step ${stepsVisible + 1}`
                                  : 'Reveal answer'}
                              </Text>
                            </Pressable>
                            <Pressable
                              onPress={() =>
                                setRevealedSteps((prev) => ({
                                  ...prev,
                                  [exIdx]: ex.steps.length + 1,
                                }))
                              }
                              style={[
                                styles.revealBtnGhost,
                                { borderColor: theme.border },
                              ]}
                            >
                              <Text style={[styles.revealBtnGhostTxt, { color: theme.muted }]}>
                                Show all
                              </Text>
                            </Pressable>
                          </>
                        ) : (
                          <Pressable
                            onPress={() => setRevealedSteps((prev) => ({ ...prev, [exIdx]: 0 }))}
                            style={[styles.revealBtnGhost, { borderColor: theme.border }]}
                          >
                            <Text style={[styles.revealBtnGhostTxt, { color: theme.muted }]}>
                              Hide steps again
                            </Text>
                          </Pressable>
                        )}
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>

            {/* 7. Shortcut, Trap & Skip Rules */}
            <View
              onLayout={(e) => recordSectionY('traps', e.nativeEvent.layout.y)}
              style={{ gap: 12 }}
            >
              <View
                style={[
                  styles.shortcutCard,
                  { backgroundColor: theme.sageBg, borderColor: theme.sageBorder },
                ]}
              >
                <View style={styles.secHeadRow}>
                  <Zap size={14} color={theme.sageInk} fill={theme.sageInk} />
                  <Text style={[styles.takeawayLbl, { color: theme.sageInk }]}>
                    Fast Exam Shortcut
                  </Text>
                </View>
                <Text
                  style={[
                    styles.takeawayTxt,
                    { color: theme.sageInk, fontSize: fs.body - 0.5, lineHeight: fs.line - 1.5 },
                  ]}
                >
                  {lesson.shortcut}
                </Text>
              </View>

              <View
                style={[
                  styles.trapCard,
                  { backgroundColor: theme.roseBg, borderColor: theme.roseBorder },
                ]}
              >
                <View style={styles.secHeadRow}>
                  <AlertTriangle size={14} color={theme.roseInk} strokeWidth={2.4} />
                  <Text style={[styles.takeawayLbl, { color: theme.roseInk }]}>
                    Watch Out — Common Mistake
                  </Text>
                </View>
                <Text
                  style={[
                    styles.takeawayTxt,
                    { color: theme.roseInk, fontSize: fs.body - 0.5, lineHeight: fs.line - 1.5 },
                  ]}
                >
                  {lesson.commonTrap}
                </Text>
              </View>

              {lesson.whenToSkip ? (
                <View
                  style={[
                    styles.skipCard,
                    { backgroundColor: theme.amberBg, borderColor: theme.amberBorder },
                  ]}
                >
                  <View style={styles.secHeadRow}>
                    <Clock size={14} color={theme.amberAccent} strokeWidth={2.4} />
                    <Text style={[styles.takeawayLbl, { color: theme.amberAccent }]}>
                      When to Skip (Save Your Clock)
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.takeawayTxt,
                      { color: theme.amberInk, fontSize: fs.body - 0.5, lineHeight: fs.line - 1.5 },
                    ]}
                  >
                    {lesson.whenToSkip}
                  </Text>
                </View>
              ) : null}

              <View style={[styles.rememberBox, { backgroundColor: theme.rememberBg }]}>
                <Text style={styles.rememberLabel}>One line to remember</Text>
                <Text
                  style={[
                    styles.rememberTxt,
                    { color: theme.rememberInk, fontSize: fs.body, lineHeight: fs.line - 1 },
                  ]}
                >
                  {lesson.remember}
                </Text>
              </View>
            </View>

            {/* 8. Inline 3-Question Chapter Check */}
            <View onLayout={(e) => recordSectionY('quiz', e.nativeEvent.layout.y)}>
              <ConceptChapterCheck
                lesson={lesson}
                theme={theme}
                alreadyMastered={isQuizMastered}
                onMastered={onQuizMastered}
              />
            </View>

            {/* 9. Personal Notes */}
            <View
              onLayout={(e) => recordSectionY('notes', e.nativeEvent.layout.y)}
              style={[
                styles.notesCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <View style={styles.rulesHeadRow}>
                <View style={styles.secHeadRow}>
                  <PenLine size={15} color={theme.blueAccent} strokeWidth={2.4} />
                  <Text style={[styles.secHeading, { color: theme.ink }]}>My Notes</Text>
                </View>
                {noteSavedFlash ? (
                  <Text style={[styles.savedTxt, { color: Colors.emerald }]}>Saved locally</Text>
                ) : null}
              </View>
              <TextInput
                value={draftNote}
                onChangeText={handleNoteChange}
                placeholder="Write your own mnemonic, trap reminder, or formula shortcut…"
                placeholderTextColor={theme.subtle}
                multiline
                textAlignVertical="top"
                style={[
                  styles.noteInput,
                  {
                    color: theme.ink,
                    backgroundColor: theme.surfaceAlt,
                    borderColor: theme.border,
                  },
                ]}
              />
            </View>

            {/* 10. Mark Read + Prev / Next */}
            <Pressable
              onPress={() => onToggleRead(lesson.id)}
              style={[
                styles.markReadBtn,
                {
                  backgroundColor: isRead ? Colors.emerald : theme.sageBg,
                  borderColor: isRead ? Colors.emerald : theme.sageBorder,
                },
              ]}
            >
              <CheckCircle2
                size={17}
                color={isRead ? '#FFFFFF' : theme.sageInk}
                strokeWidth={2.4}
              />
              <Text
                style={[styles.markReadTxt, { color: isRead ? '#FFFFFF' : theme.sageInk }]}
              >
                {isRead ? 'Marked as read' : 'Mark chapter as read'}
              </Text>
            </Pressable>

            <View style={styles.prevNextRow}>
              {prevLesson ? (
                <Pressable
                  onPress={() => onOpenLesson(prevLesson)}
                  style={[
                    styles.prevNextBtn,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                >
                  <ArrowLeft size={14} color={theme.muted} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.pnKicker, { color: theme.subtle }]}>Previous</Text>
                    <Text style={[styles.pnTitle, { color: theme.ink }]} numberOfLines={1}>
                      {prevLesson.title}
                    </Text>
                  </View>
                </Pressable>
              ) : (
                <View style={{ flex: 1 }} />
              )}
              {nextLesson ? (
                <Pressable
                  onPress={() => onOpenLesson(nextLesson)}
                  style={[
                    styles.prevNextBtn,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                >
                  <View style={{ flex: 1, alignItems: 'flex-end' }}>
                    <Text style={[styles.pnKicker, { color: theme.subtle }]}>Next chapter</Text>
                    <Text style={[styles.pnTitle, { color: theme.ink }]} numberOfLines={1}>
                      {nextLesson.title}
                    </Text>
                  </View>
                  <ArrowRight size={14} color={theme.muted} />
                </Pressable>
              ) : (
                <View style={{ flex: 1 }} />
              )}
            </View>
          </View>
        </ScrollView>

        {/* Bottom Action Footer: Ask AI Tutor + Practice 5 */}
        <View
          style={[
            styles.modalFooter,
            {
              backgroundColor: theme.barBg,
              borderTopColor: theme.border,
              paddingBottom: Math.max(insets.bottom + 8, 12),
            },
          ]}
        >
          <View style={styles.modalFooterInner}>
            <Pressable
              onPress={handleAskChapterTutor}
              style={({ pressed }) => [
                styles.tutorBtn,
                { backgroundColor: theme.chipBg, borderColor: theme.chipBorder },
                pressed && { opacity: 0.85 },
              ]}
            >
              <MessageSquare size={15} color={theme.accentText} strokeWidth={2.3} />
              <Text style={[styles.tutorBtnTxt, { color: theme.accentText }]}>Ask AI</Text>
            </Pressable>

            <Pressable
              onPress={() => onPractice(lesson.practiceTopicId)}
              style={({ pressed }) => [styles.practiceBtn, pressed && { opacity: 0.9 }]}
            >
              <Zap size={15} color={Colors.navyDeep} fill={Colors.navyDeep} />
              <Text style={styles.practiceBtnTxt}>Practice 5 Questions</Text>
              <ArrowRight size={15} color={Colors.navyDeep} strokeWidth={2.6} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export default React.memo(ConceptReaderModal);

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
  },
  readerBar: {
    borderBottomWidth: 1,
    paddingHorizontal: 12,
    paddingBottom: 9,
  },
  readerBarInner: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  readerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  readerBarKicker: {
    fontSize: 12,
    fontWeight: '700',
  },
  readerBarPct: {
    fontSize: 11.5,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  toolbarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  toolBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtnTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  progressTrack: {
    height: 3,
    width: '100%',
  },
  progressFill: {
    height: '100%',
  },
  jumpStripWrap: {
    borderBottomWidth: 1,
  },
  jumpStrip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
  },
  jumpChip: {
    borderWidth: 1,
    borderRadius: Radii.pill,
    paddingHorizontal: 11,
    paddingVertical: 4.5,
  },
  jumpChipTxt: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  modalScroll: {
    flex: 1,
  },
  modalScrollContent: {
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  readerColumn: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    gap: 22,
  },
  chapterHero: {
    gap: 10,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  readTimeTxt: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  statusBadgeTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  examTagsInline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  heroTag: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  heroTagTxt: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 31,
    letterSpacing: -0.25,
  },
  chapterLead: {
    fontSize: 15.5,
    fontWeight: '400',
    lineHeight: 23,
  },
  hr: {
    height: 1,
  },
  plainSection: {
    gap: 10,
  },
  secHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  secHeading: {
    fontSize: 14,
    fontWeight: '800',
  },
  secHeadingLarge: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.1,
  },
  prose: {
    fontWeight: '400',
    fontVariant: ['tabular-nums'],
  },
  ideaBookBlock: {
    borderLeftWidth: 3.5,
    borderRadius: 12,
    paddingHorizontal: 17,
    paddingVertical: 15,
    gap: 10,
  },
  ashishCard: {
    borderWidth: 1,
    borderLeftWidth: 4,
    borderRadius: 14,
    padding: 17,
    gap: 11,
  },
  ashishTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  ashishBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 6,
  },
  ashishBadgeTxt: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  ashishMethod: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 23,
  },
  ashishBullets: {
    gap: 7,
  },
  ashishBulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  ashishDot: {
    width: 5,
    height: 5,
    borderRadius: 99,
    marginTop: 10,
  },
  ashishBulletTxt: {
    flex: 1,
    fontWeight: '500',
  },
  ashishDrillStrip: {
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 2,
  },
  ashishDrillLbl: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  ashishDrillTxt: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19.5,
  },
  nvBdSection: {
    marginTop: 4,
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 10,
  },
  nvBdKicker: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  nvBdCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  nvBdHead: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  nvBdTitle: {
    flexShrink: 1,
    fontSize: 14.5,
    fontWeight: '800',
    lineHeight: 20,
  },
  nvBdResultPill: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  nvBdResultTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  nvBdExBox: {
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  nvBdExTxt: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.5,
  },
  nvBdStepTxt: {
    fontWeight: '500',
  },
  nvBdWhyBox: {
    borderLeftWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  nvBdWhyTxt: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18.5,
  },
  nvBdWatchBox: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6.5,
  },
  nvBdWatchTxt: {
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  labSub: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: -4,
  },
  lightDiagramFrame: {
    borderRadius: 18,
    overflow: 'hidden',
  },
  rulesHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  starHint: {
    fontSize: 12,
    fontWeight: '600',
  },
  rulesList: {
    gap: 14,
  },
  ruleEntry: {
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  ruleMainPad: {
    paddingHorizontal: 15,
    paddingVertical: 14,
    gap: 8,
  },
  ruleExWrap: {
    borderTopWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 13,
    gap: 9,
  },
  ruleExHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  ruleExPill: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  ruleExPillTxt: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  ruleExTitle: {
    fontSize: 13,
    fontWeight: '700',
    flexShrink: 1,
  },
  ruleExPrompt: {
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  ruleExStepList: {
    gap: 7,
  },
  ruleExStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  ruleExStepNum: {
    width: 20,
    height: 20,
    borderRadius: 99,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  ruleExStepNumTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  ruleExAnsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  ruleExAnsTxt: {
    fontWeight: '800',
    flex: 1,
    fontVariant: ['tabular-nums'],
  },
  ruleExTakeaway: {
    fontWeight: '500',
  },
  ruleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ruleHeading: {
    fontWeight: '800',
    lineHeight: 22,
  },
  formulaChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 2,
  },
  formulaChip: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  formulaChipTxt: {
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  ruleSubLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  ruleSubDot: {
    width: 4.5,
    height: 4.5,
    borderRadius: 99,
    marginTop: 10,
  },
  recallToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  recallToggleTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  exampleCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    gap: 12,
  },
  exLabel: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  exProblem: {
    fontWeight: '600',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontVariant: ['tabular-nums'],
  },
  exSteps: {
    gap: 10,
  },
  exStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  exStepNum: {
    width: 24,
    height: 24,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  exStepNumTxt: {
    fontSize: 12,
    fontWeight: '800',
  },
  exAnswerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  exAnswerTxt: {
    fontWeight: '800',
    flex: 1,
  },
  revealBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  revealBtnPrimary: {
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  revealBtnPrimaryTxt: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  revealBtnGhost: {
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  revealBtnGhostTxt: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  shortcutCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    gap: 6,
  },
  trapCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    gap: 6,
  },
  skipCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    gap: 6,
  },
  takeawayLbl: {
    fontSize: 13,
    fontWeight: '800',
  },
  takeawayTxt: {
    fontWeight: '500',
  },
  rememberBox: {
    borderRadius: 14,
    padding: 17,
    gap: 5,
  },
  rememberLabel: {
    color: Colors.reserveGoldBright,
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  rememberTxt: {
    fontWeight: '700',
  },
  notesCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 15,
    gap: 9,
  },
  savedTxt: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  noteInput: {
    minHeight: 88,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14.5,
    fontWeight: '500',
    lineHeight: 20,
  },
  markReadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 13,
  },
  markReadTxt: {
    fontSize: 14,
    fontWeight: '800',
  },
  prevNextRow: {
    flexDirection: 'row',
    gap: 10,
  },
  prevNextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  pnKicker: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  pnTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  modalFooter: {
    borderTopWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  modalFooterInner: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  tutorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  tutorBtnTxt: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  practiceBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: Colors.reserveGoldBright,
    borderRadius: 12,
    paddingVertical: 13,
  },
  practiceBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 14,
    fontWeight: '800',
  },
  hookBox: {
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 13,
    gap: 6,
  },
  cmpWrap: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 15,
    gap: 11,
  },
  cmpSpeedBadge: {
    borderRadius: Radii.pill,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  cmpSpeedTxt: {
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  cmpPrompt: {
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
    fontWeight: '700',
    lineHeight: 20,
  },
  cmpBox: {
    borderWidth: 1,
    borderRadius: 11,
    padding: 12,
    gap: 6,
  },
  cmpBoxTitle: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  cmpBoxTime: {
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  cmpAns: {
    fontSize: 14,
    fontWeight: '800',
    marginTop: 2,
  },
  cmpWhy: {
    fontSize: 13.5,
    lineHeight: 19.5,
  },
  dualToggle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  dualToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 9,
    paddingVertical: 8,
  },
  dualToggleTxt: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  bpGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  bpCard: {
    width: '48.5%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderWidth: 1,
    borderRadius: 11,
    padding: 10,
  },
  bpNum: {
    width: 20,
    height: 20,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  bpNumTxt: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  bpLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  bpHint: {
    fontSize: 12,
    lineHeight: 17.5,
    marginTop: 1,
  },
});
