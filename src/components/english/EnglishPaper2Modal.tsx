import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  BookOpen,
  Check,
  Clock,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react-native';
import {
  countWords,
  ENGLISH_PASSAGES,
  OBJECTIVE_ENGLISH_CHAPTERS,
  OBJECTIVE_ENGLISH_QUESTIONS,
  OBJECTIVE_ENGLISH_RULES,
  PAPER2_BLUEPRINT,
  PAPER2_ESSAY_BLUEPRINTS,
  PAPER2_EXAM_DAY_RULES,
  PAPER2_META,
  PAPER2_MODEL_ESSAYS,
  PAPER2_MODEL_PRECIS,
  PAPER2_PRACTICE_PROMPTS,
  PAPER2_SELF_RUBRIC,
  PRECIS_GOLDEN_RULES,
} from '../../../shared/englishData';
import { seededShuffleItems, shuffleMcqOptions } from '../../../shared/optionShuffle';
import { Colors, Radii } from '../../theme/colors';

type TabId = 'blueprint' | 'essays' | 'precis' | 'practice';
type PadMode = 'essay' | 'precis';
type QuizMode = 'full' | 'mock20';

interface PracticeTarget {
  mode: PadMode;
  label: string;
  minWords: number;
  maxWords: number;
  referencePassage?: string;
}

interface DraftStore {
  essay: string;
  precisTitle: string;
  precisBody: string;
}

const DRAFT_STORAGE_KEY = 'qf_paper2_drafts_v1';
const RUBRIC_STORAGE_KEY = 'qf_paper2_rubric_v1';

function formatClock(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function EnglishPaper2Modal({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabId>('blueprint');
  const [essayIdx, setEssayIdx] = useState(0);
  const [precisIdx, setPrecisIdx] = useState(0);

  // Practice writing pad
  const [padMode, setPadMode] = useState<PadMode>('essay');
  const [practiceTarget, setPracticeTarget] = useState<PracticeTarget>({
    mode: 'essay',
    label: 'Free Timed Short Essay',
    minWords: 210,
    maxWords: 240,
  });
  const [drafts, setDrafts] = useState<DraftStore>({
    essay: '',
    precisTitle: '',
    precisBody: '',
  });
  const [hydrated, setHydrated] = useState(false);
  const [rubricChecks, setRubricChecks] = useState<Record<string, boolean>>({});
  const [padDurationSec, setPadDurationSec] = useState(14 * 60);
  const [secondsLeft, setSecondsLeft] = useState(14 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [showRef, setShowRef] = useState(true);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Paper I quiz
  const [quizMode, setQuizMode] = useState<QuizMode>('full');
  const [quizRound, setQuizRound] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSecLeft, setQuizSecLeft] = useState(15 * 60);
  const [quizTimerRunning, setQuizTimerRunning] = useState(false);

  useEffect(() => {
    if (!visible || hydrated) return;
    let alive = true;
    Promise.all([
      AsyncStorage.getItem(DRAFT_STORAGE_KEY),
      AsyncStorage.getItem(RUBRIC_STORAGE_KEY),
    ])
      .then(([raw, rubRaw]) => {
        if (!alive) return;
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<DraftStore>;
          setDrafts({
            essay: typeof parsed.essay === 'string' ? parsed.essay : '',
            precisTitle: typeof parsed.precisTitle === 'string' ? parsed.precisTitle : '',
            precisBody: typeof parsed.precisBody === 'string' ? parsed.precisBody : '',
          });
        }
        if (rubRaw) {
          const parsedR = JSON.parse(rubRaw) as Record<string, unknown>;
          const cleanR: Record<string, boolean> = {};
          for (const [k, v] of Object.entries(parsedR)) {
            if (v === true) cleanR[k] = true;
          }
          setRubricChecks(cleanR);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setHydrated(true);
      });
    return () => {
      alive = false;
    };
  }, [visible, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(RUBRIC_STORAGE_KEY, JSON.stringify(rubricChecks)).catch(() => {});
  }, [rubricChecks, hydrated]);

  useEffect(() => {
    if (!visible || !quizTimerRunning) return;
    const id = setInterval(() => {
      setQuizSecLeft((prev) => {
        if (prev <= 1) {
          setQuizTimerRunning(false);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [visible, quizTimerRunning]);

  useEffect(() => {
    if (!hydrated) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      AsyncStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts)).catch(() => {});
    }, 300);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [drafts, hydrated]);

  useEffect(() => {
    if (!visible || !timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [visible, timerRunning]);

  useEffect(() => {
    if (!visible) {
      setTimerRunning(false);
      setQuizTimerRunning(false);
    }
  }, [visible]);

  const essayStats = useMemo(
    () =>
      PAPER2_MODEL_ESSAYS.map((e) => ({
        words: countWords(e.paragraphs.join(' ')),
        paras: e.paragraphs.length,
      })),
    []
  );

  const precisStats = useMemo(
    () =>
      PAPER2_MODEL_PRECIS.map((p) => {
        const origWords = countWords(p.originalPassage);
        const bodyWords = countWords(p.precisBody);
        const ratio = origWords > 0 ? ((bodyWords / origWords) * 100).toFixed(1) : '0.0';
        const targetThird = Math.round(origWords / 3);
        return { origWords, bodyWords, ratio, targetThird };
      }),
    []
  );

  const activeEssay = PAPER2_MODEL_ESSAYS[essayIdx] ?? PAPER2_MODEL_ESSAYS[0];
  const activeEssayStat = essayStats[essayIdx] ?? essayStats[0];

  const activePrecis = PAPER2_MODEL_PRECIS[precisIdx] ?? PAPER2_MODEL_PRECIS[0];
  const activePrecisStat = precisStats[precisIdx] ?? precisStats[0];

  const currentBodyText = padMode === 'essay' ? drafts.essay : drafts.precisBody;
  const currentWords = countWords(currentBodyText);
  const wordBand =
    currentWords === 0
      ? 'idle'
      : currentWords < practiceTarget.minWords
      ? 'under'
      : currentWords > practiceTarget.maxWords
      ? 'over'
      : 'ok';

  const activeQuizItems = useMemo(() => {
    const base =
      quizMode === 'mock20'
        ? seededShuffleItems(OBJECTIVE_ENGLISH_QUESTIONS, `eng-mock20:r${quizRound}`).slice(0, 20)
        : OBJECTIVE_ENGLISH_QUESTIONS;
    return base.map((q) => ({
      ...q,
      shuffledOptions: shuffleMcqOptions(q.options, `eng-opts:${q.questionKey}:r${quizRound}`),
    }));
  }, [quizMode, quizRound]);

  const quizCorrect = activeQuizItems.filter(
    (q) => quizAnswers[q.questionKey] === q.correctOption
  ).length;
  const quizAnswered = activeQuizItems.filter((q) => Boolean(quizAnswers[q.questionKey])).length;
  const rubricScore = PAPER2_SELF_RUBRIC.filter((r) => rubricChecks[r.id]).length;

  const launchPractice = (target: PracticeTarget, durationSec = 14 * 60) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setPadMode(target.mode);
    setPracticeTarget(target);
    setPadDurationSec(durationSec);
    setSecondsLeft(durationSec);
    setTimerRunning(false);
    setShowRef(true);
    setTab('practice');
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <View style={[styles.root, { paddingTop: Math.max(insets.top, 12) }]}>
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={styles.kicker}>PAPER I OBJECTIVE + PAPER II DESCRIPTIVE</Text>
            <Text style={styles.title} numberOfLines={1}>
              RBI English &amp; Paper II
            </Text>
            <Text style={styles.sub}>
              30 marks · 45 min · {PAPER2_MODEL_ESSAYS.length} Essays · {PAPER2_MODEL_PRECIS.length} Précis · {OBJECTIVE_ENGLISH_QUESTIONS.length} MCQs
            </Text>
          </View>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [styles.closeBtn, pressed && { opacity: 0.8 }]}
            accessibilityLabel="Close English and Paper II"
          >
            <X size={20} color="#FFFFFF" strokeWidth={2.5} />
          </Pressable>
        </View>

        {/* Tab Bar */}
        <View style={styles.tabBar}>
          {(
            [
              { id: 'blueprint', label: 'Blueprint' },
              { id: 'essays', label: `Essays (${PAPER2_MODEL_ESSAYS.length})` },
              { id: 'precis', label: `Précis (${PAPER2_MODEL_PRECIS.length})` },
              { id: 'practice', label: 'Practice' },
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            return (
              <Pressable
                key={t.id}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  setTab(t.id);
                }}
                style={[styles.tabBtn, active && styles.tabBtnActive]}
              >
                <Text style={[styles.tabTxt, active && styles.tabTxtActive]}>{t.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[styles.scrollBody, { paddingBottom: 32 + insets.bottom }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* TAB 1: BLUEPRINT */}
          {tab === 'blueprint' ? (
            <>
              <View style={styles.heroCard}>
                <Text style={styles.heroTitle}>{PAPER2_META.meritNote}</Text>
                <Text style={styles.heroSub}>{PAPER2_META.essayTargetNote}</Text>
                <Pressable
                  onPress={() =>
                    launchPractice({
                      mode: 'essay',
                      label: 'Timed Short Essay (14 min)',
                      minWords: 210,
                      maxWords: 240,
                    })
                  }
                  style={({ pressed }) => [styles.goldBtn, pressed && { opacity: 0.9 }]}
                >
                  <Play size={14} color={Colors.navyDeep} fill={Colors.navyDeep} />
                  <Text style={styles.goldBtnTxt}>Open 14-Min Writing Pad</Text>
                </Pressable>
              </View>

              <View style={styles.card}>
                <Text style={styles.sectionKicker}>45-MINUTE EXECUTION PLAN</Text>
                <Text style={styles.cardTitle}>Timing Blueprint &amp; Scoring Formula</Text>
                {PAPER2_BLUEPRINT.map((row) => (
                  <View key={row.window} style={styles.bpRow}>
                    <View style={styles.bpTop}>
                      <Text style={styles.bpWindow}>{row.window}</Text>
                      <Text style={styles.bpTask}>{row.task}</Text>
                      <Text style={styles.bpMarks}>{row.marks}</Text>
                    </View>
                    <Text style={styles.bpBody}>
                      <Text style={styles.bold}>Structure: </Text>
                      {row.targetStructure}
                    </Text>
                    <Text style={styles.bpDiff}>{row.differentiator}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.card}>
                <View style={styles.cardHeadInline}>
                  <Scissors size={16} color={Colors.navyDeep} />
                  <Text style={styles.cardTitle}>5 Précis Golden Rules</Text>
                </View>
                {PRECIS_GOLDEN_RULES.map((r, i) => (
                  <View key={r.id} style={styles.ruleRow}>
                    <Text style={styles.ruleIdx}>0{i + 1}</Text>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={styles.ruleTitle}>{r.title}</Text>
                      <Text style={styles.ruleDetail}>{r.detail}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.card}>
                <View style={styles.cardHeadInline}>
                  <Sparkles size={16} color={Colors.reserveGold} />
                  <Text style={styles.cardTitle}>6 Exam-Day Rules</Text>
                </View>
                {PAPER2_EXAM_DAY_RULES.map((r, i) => (
                  <View key={r.id} style={styles.ruleRow}>
                    <Text style={styles.ruleIdx}>0{i + 1}</Text>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={styles.ruleTitle}>{r.title}</Text>
                      <Text style={styles.ruleDetail}>{r.detail}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.card}>
                <Text style={styles.sectionKicker}>2026–27 PROBABLE TOPICS</Text>
                <Text style={styles.cardTitle}>5 High-Probability Essay Blueprints</Text>
                {PAPER2_ESSAY_BLUEPRINTS.map((bp) => (
                  <View key={bp.id} style={styles.bpCard}>
                    <View style={styles.chipRow}>
                      <Text style={styles.themeChip}>{bp.themeTag}</Text>
                      <Text style={styles.monoSmall}>#{bp.order}</Text>
                    </View>
                    <Text style={styles.bpTitle}>{bp.title}</Text>
                    <View style={styles.anchorWrap}>
                      {bp.dataAnchors.map((a) => (
                        <Text key={a} style={styles.anchorChip}>
                          {a}
                        </Text>
                      ))}
                    </View>
                    {bp.structure.map((s, si) => (
                      <Text key={si} style={styles.stepTxt}>
                        {si + 1}. {s}
                      </Text>
                    ))}
                    <Pressable
                      onPress={() =>
                        launchPractice({
                          mode: 'essay',
                          label: bp.title,
                          minWords: 210,
                          maxWords: 240,
                        })
                      }
                      style={styles.miniActionBtn}
                    >
                      <Text style={styles.miniActionTxt}>Draft this essay (14m) →</Text>
                    </Pressable>
                  </View>
                ))}
              </View>

              <View style={styles.card}>
                <View style={styles.chipRow}>
                  <Text style={styles.sectionKicker}>TIMED DRILL BANK</Text>
                  <Pressable
                    onPress={() =>
                      launchPractice(
                        {
                          mode: 'essay',
                          label: 'Full Paper II Mock (2 Essays + 1 Précis)',
                          minWords: 480,
                          maxWords: 580,
                        },
                        45 * 60
                      )
                    }
                    style={styles.miniDarkBtn}
                  >
                    <Clock size={12} color={Colors.reserveGoldBright} />
                    <Text style={styles.miniDarkTxt}>45m Mock</Text>
                  </Pressable>
                </View>
                <Text style={styles.cardTitle}>{PAPER2_PRACTICE_PROMPTS.length} Probable Paper II Prompts</Text>
                {PAPER2_PRACTICE_PROMPTS.map((pp) => (
                  <View key={pp.id} style={styles.bpCard}>
                    <View style={styles.chipRow}>
                      <Text style={styles.ruleIdx}>{String(pp.order).padStart(2, '0')}</Text>
                      <Pressable
                        onPress={() =>
                          launchPractice({
                            mode: 'essay',
                            label: pp.title,
                            minWords: 210,
                            maxWords: 240,
                          })
                        }
                        style={styles.miniGhostBtn}
                      >
                        <Text style={styles.miniGhostTxt}>Draft 14m →</Text>
                      </Pressable>
                    </View>
                    <Text style={styles.bpTitle}>{pp.title}</Text>
                    <Text style={styles.bpDiff}>Data cues: {pp.dataCues}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}

          {/* TAB 2: MODEL ESSAYS */}
          {tab === 'essays' ? (
            <>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillRow}
              >
                {PAPER2_MODEL_ESSAYS.map((e, i) => (
                  <Pressable
                    key={e.id}
                    onPress={() => setEssayIdx(i)}
                    style={[styles.subPill, i === essayIdx && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillTxt, i === essayIdx && styles.subPillTxtActive]}>
                      Essay {e.order}: {e.themeTag}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              <View style={styles.card}>
                <View style={styles.chipRow}>
                  <Text style={styles.themeChip}>{activeEssay.themeTag}</Text>
                  <Text style={styles.monoSmall}>
                    {activeEssayStat.words}w · {activeEssayStat.paras} paras
                  </Text>
                </View>
                <Text style={styles.essayTitle}>{activeEssay.title}</Text>
                {activeEssay.paragraphs.map((p, idx) => (
                  <Text key={idx} style={styles.prosePara}>
                    {p}
                  </Text>
                ))}
                <Pressable
                  onPress={() =>
                    launchPractice({
                      mode: 'essay',
                      label: activeEssay.title,
                      minWords: 210,
                      maxWords: 240,
                    })
                  }
                  style={styles.darkBtn}
                >
                  <PenLine size={14} color={Colors.reserveGoldBright} />
                  <Text style={styles.darkBtnTxt}>Practice this prompt (14m)</Text>
                </Pressable>
              </View>

              <View style={styles.card}>
                <Text style={styles.sectionKicker}>EXAMINER BREAKDOWN</Text>
                <Text style={styles.cardTitle}>Why this scores 8.5–9/10</Text>
                {activeEssay.whyItScoresHigh.map((n) => (
                  <View key={n.label} style={styles.noteBox}>
                    <Text style={styles.ruleTitle}>{n.label}</Text>
                    <Text style={styles.ruleDetail}>{n.text}</Text>
                  </View>
                ))}
                <Text style={styles.anchorHeading}>Verified Data Anchors</Text>
                <View style={styles.anchorWrap}>
                  {activeEssay.dataAnchors.map((a) => (
                    <Text key={a} style={styles.anchorChip}>
                      {a}
                    </Text>
                  ))}
                </View>
              </View>
            </>
          ) : null}

          {/* TAB 3: MODEL PRÉCIS */}
          {tab === 'precis' ? (
            <>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillRow}
              >
                {PAPER2_MODEL_PRECIS.map((p, i) => (
                  <Pressable
                    key={p.id}
                    onPress={() => setPrecisIdx(i)}
                    style={[styles.subPill, i === precisIdx && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillTxt, i === precisIdx && styles.subPillTxtActive]}>
                      {p.label}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              <View style={styles.ratioBanner}>
                <Text style={styles.ratioTxt}>
                  {activePrecisStat.origWords}w → {activePrecisStat.bodyWords}w ({activePrecisStat.ratio}%)
                </Text>
                <Text style={styles.ratioSub}>
                  Target ⅓: {activePrecisStat.targetThird - 5}–{activePrecisStat.targetThird + 5} words
                </Text>
              </View>

              <View style={styles.card}>
                <View style={styles.chipRow}>
                  <Text style={styles.sectionKicker}>ORIGINAL PASSAGE</Text>
                  <Text style={styles.monoSmall}>{activePrecisStat.origWords}w</Text>
                </View>
                <Text style={styles.origPara}>{activePrecis.originalPassage}</Text>
              </View>

              <View style={[styles.card, styles.precisHighlight]}>
                <View style={styles.chipRow}>
                  <Text style={styles.themeChip}>MODEL PRÉCIS (9/10)</Text>
                  <Text style={styles.okSmall}>{activePrecisStat.bodyWords}w</Text>
                </View>
                <Text style={styles.essayTitle}>{activePrecis.precisTitle}</Text>
                <Text style={styles.prosePara}>{activePrecis.precisBody}</Text>
                <Pressable
                  onPress={() =>
                    launchPractice({
                      mode: 'precis',
                      label: `Précis: ${activePrecis.label}`,
                      minWords: Math.max(20, activePrecisStat.targetThird - 5),
                      maxWords: activePrecisStat.targetThird + 5,
                      referencePassage: activePrecis.originalPassage,
                    })
                  }
                  style={styles.darkBtn}
                >
                  <Scissors size={14} color={Colors.reserveGoldBright} />
                  <Text style={styles.darkBtnTxt}>Practice compressing this passage</Text>
                </Pressable>
              </View>

              {activePrecis.whatWasCut || activePrecis.whatWasPreserved || activePrecis.rulesObeyed ? (
                <View style={styles.card}>
                  {activePrecis.whatWasCut ? (
                    <View style={styles.noteBox}>
                      <Text style={styles.ruleTitle}>What Was Cut</Text>
                      <Text style={styles.ruleDetail}>{activePrecis.whatWasCut}</Text>
                    </View>
                  ) : null}
                  {activePrecis.whatWasPreserved ? (
                    <View style={styles.noteBox}>
                      <Text style={styles.ruleTitle}>What Was Preserved</Text>
                      <Text style={styles.ruleDetail}>{activePrecis.whatWasPreserved}</Text>
                    </View>
                  ) : null}
                  {activePrecis.rulesObeyed ? (
                    <View style={styles.noteBox}>
                      <Text style={styles.ruleTitle}>Rules Obeyed</Text>
                      <Text style={styles.ruleDetail}>{activePrecis.rulesObeyed}</Text>
                    </View>
                  ) : null}
                </View>
              ) : null}
            </>
          ) : null}

          {/* TAB 4: PRACTICE PAD + PAPER I GRAMMAR & QUIZ */}
          {tab === 'practice' ? (
            <>
              <View style={styles.card}>
                <Text style={styles.sectionKicker}>TIMED PAPER II WRITING PAD</Text>
                <Text style={styles.cardTitle}>{practiceTarget.label}</Text>
                <View style={styles.modeToggleRow}>
                  <Pressable
                    onPress={() => {
                      setPadMode('essay');
                      setPracticeTarget({
                        mode: 'essay',
                        label: 'Free Timed Short Essay',
                        minWords: 210,
                        maxWords: 240,
                      });
                      setSecondsLeft(14 * 60);
                      setTimerRunning(false);
                    }}
                    style={[styles.subPill, padMode === 'essay' && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillTxt, padMode === 'essay' && styles.subPillTxtActive]}>
                      Essay (210–240w)
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      const p = PAPER2_MODEL_PRECIS[0];
                      const t = Math.round(countWords(p.originalPassage) / 3);
                      setPadMode('precis');
                      setPracticeTarget({
                        mode: 'precis',
                        label: `Précis: ${p.label}`,
                        minWords: t - 5,
                        maxWords: t + 5,
                        referencePassage: p.originalPassage,
                      });
                      setSecondsLeft(14 * 60);
                      setTimerRunning(false);
                      setShowRef(true);
                    }}
                    style={[styles.subPill, padMode === 'precis' && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillTxt, padMode === 'precis' && styles.subPillTxtActive]}>
                      Précis (⅓ ±5w)
                    </Text>
                  </Pressable>
                </View>

                <View style={styles.timerRow}>
                  <View style={styles.timerBadge}>
                    <Clock size={14} color={Colors.reserveGoldBright} />
                    <Text style={styles.timerTxt}>{formatClock(secondsLeft)}</Text>
                  </View>
                  <Pressable
                    onPress={() => setTimerRunning((v) => !v)}
                    style={styles.miniDarkBtn}
                  >
                    {timerRunning ? (
                      <Pause size={13} color={Colors.reserveGoldBright} />
                    ) : (
                      <Play size={13} color={Colors.reserveGoldBright} fill={Colors.reserveGoldBright} />
                    )}
                    <Text style={styles.miniDarkTxt}>{timerRunning ? 'Pause' : `Start ${Math.round(padDurationSec / 60)}m`}</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      setTimerRunning(false);
                      setPadDurationSec(14 * 60);
                      setSecondsLeft(14 * 60);
                    }}
                    style={styles.miniGhostBtn}
                  >
                    <Text style={styles.miniGhostTxt}>14m</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      setTimerRunning(false);
                      setPadDurationSec(45 * 60);
                      setSecondsLeft(45 * 60);
                    }}
                    style={styles.miniGhostBtn}
                  >
                    <Text style={styles.miniGhostTxt}>45m</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      setTimerRunning(false);
                      setSecondsLeft(padDurationSec);
                    }}
                    style={styles.miniGhostBtn}
                  >
                    <RotateCcw size={13} color={Colors.navyDeep} />
                    <Text style={styles.miniGhostTxt}>Reset</Text>
                  </Pressable>
                </View>

                <View
                  style={[
                    styles.wcBanner,
                    wordBand === 'ok' && styles.wcOk,
                    wordBand === 'under' && styles.wcUnder,
                    wordBand === 'over' && styles.wcOver,
                  ]}
                >
                  <Text
                    style={[
                      styles.wcTxt,
                      wordBand === 'ok' && { color: Colors.emerald },
                      wordBand === 'under' && { color: '#92400E' },
                      wordBand === 'over' && { color: Colors.crimson },
                    ]}
                  >
                    {currentWords} / {practiceTarget.minWords}–{practiceTarget.maxWords} words
                    {wordBand === 'ok'
                      ? ' · In range'
                      : wordBand === 'under'
                      ? ' · Add more'
                      : wordBand === 'over'
                      ? ' · Trim words'
                      : ''}
                  </Text>
                </View>

                {padMode === 'precis' && practiceTarget.referencePassage ? (
                  <View style={styles.refBox}>
                    <Pressable onPress={() => setShowRef((v) => !v)} style={styles.chipRow}>
                      <Text style={styles.ruleTitle}>
                        Source ({countWords(practiceTarget.referencePassage)}w)
                      </Text>
                      <Text style={styles.linkTxt}>{showRef ? 'Hide' : 'Show'}</Text>
                    </Pressable>
                    {showRef ? <Text style={styles.ruleDetail}>{practiceTarget.referencePassage}</Text> : null}
                  </View>
                ) : null}

                {padMode === 'precis' ? (
                  <TextInput
                    value={drafts.precisTitle}
                    onChangeText={(txt) => setDrafts((d) => ({ ...d, precisTitle: txt }))}
                    placeholder="Précis Title (4–7 crisp words)…"
                    placeholderTextColor={Colors.slateDim}
                    style={styles.titleInput}
                  />
                ) : null}

                <TextInput
                  multiline
                  textAlignVertical="top"
                  value={currentBodyText}
                  onChangeText={(txt) =>
                    setDrafts((d) =>
                      padMode === 'essay' ? { ...d, essay: txt } : { ...d, precisBody: txt }
                    )
                  }
                  placeholder={
                    padMode === 'essay'
                      ? 'Write 4 tight paragraphs in formal third-person prose. Zero bullets…'
                      : 'Write ONE cohesive paragraph in your own words (~⅓ length)…'
                  }
                  placeholderTextColor={Colors.slateDim}
                  style={styles.draftInput}
                />

                <View style={styles.chipRow}>
                  <Text style={styles.monoSmall}>Auto-saved on device</Text>
                  <Pressable
                    onPress={() =>
                      setDrafts((d) =>
                        padMode === 'essay'
                          ? { ...d, essay: '' }
                          : { ...d, precisTitle: '', precisBody: '' }
                      )
                    }
                  >
                    <Text style={[styles.linkTxt, { color: Colors.crimson }]}>Clear Draft</Text>
                  </Pressable>
                </View>
              </View>

              {/* 10-Point Self-Scoring Rubric */}
              <View style={styles.card}>
                <View style={styles.chipRow}>
                  <Text style={styles.cardTitle}>10-Point Self-Scoring Rubric</Text>
                  <Text style={styles.rubricScorePill}>{rubricScore} / 10</Text>
                </View>
                {PAPER2_SELF_RUBRIC.map((item) => {
                  const checked = Boolean(rubricChecks[item.id]);
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => {
                        Haptics.selectionAsync().catch(() => {});
                        setRubricChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      }}
                      style={[styles.rubricRow, checked && styles.rubricRowChecked]}
                    >
                      <View style={[styles.rubricBox, checked && styles.rubricBoxChecked]}>
                        {checked ? <Check size={12} color="#FFFFFF" strokeWidth={3} /> : null}
                      </View>
                      <Text style={styles.ruleDetail}>
                        <Text style={styles.bold}>{item.order}. </Text>
                        {item.criterion}
                      </Text>
                    </Pressable>
                  );
                })}
                {rubricScore > 0 ? (
                  <Pressable onPress={() => setRubricChecks({})} style={styles.miniGhostBtn}>
                    <RotateCcw size={13} color={Colors.navyDeep} />
                    <Text style={styles.miniGhostTxt}>Clear Rubric</Text>
                  </Pressable>
                ) : null}
              </View>

              {/* 4 Objective English Mastery Chapters */}
              <View style={styles.card}>
                <View style={styles.cardHeadInline}>
                  <BookOpen size={16} color={Colors.navyDeep} />
                  <Text style={styles.cardTitle}>4 Mastery Chapters (15 Grammar Rules + RC/PJ/Cloze)</Text>
                </View>
                {OBJECTIVE_ENGLISH_CHAPTERS.map((ch) => (
                  <View key={ch.id} style={styles.grammarBox}>
                    <Text style={styles.sectionKicker}>
                      CHAPTER {ch.order}/4 · {ch.tag}
                    </Text>
                    <Text style={styles.ruleTitle}>{ch.title}</Text>
                    {ch.points.map((pt, pi) => (
                      <Text key={pi} style={styles.ruleDetail}>
                        • {pt}
                      </Text>
                    ))}
                  </View>
                ))}
              </View>

              {/* Paper I Classic Quick Grammar Rules */}
              <View style={styles.card}>
                <View style={styles.cardHeadInline}>
                  <BookOpen size={16} color={Colors.navyDeep} />
                  <Text style={styles.cardTitle}>10 Rapid Grammar &amp; Redundancy Killers</Text>
                </View>
                {OBJECTIVE_ENGLISH_RULES.map((r) => (
                  <View key={r.id} style={styles.grammarBox}>
                    <Text style={styles.ruleTitle}>
                      {String(r.order).padStart(2, '0')}. {r.title}
                    </Text>
                    <Text style={styles.ruleDetail}>{r.rule}</Text>
                    <Text style={styles.exTxt}>Ex: {r.example}</Text>
                    <Text style={styles.trapTxt}>Trap: {r.trap}</Text>
                  </View>
                ))}
              </View>

              {/* Paper I 35-Q Bank / 20Q-15m Timed Mock (Shuffled Options) */}
              <View style={styles.card}>
                <View style={styles.chipRow}>
                  <Text style={styles.cardTitle}>
                    {quizMode === 'mock20'
                      ? '20Q / 15m English Mock'
                      : `${OBJECTIVE_ENGLISH_QUESTIONS.length}-Q Objective English Bank`}
                  </Text>
                  <Text style={styles.monoSmall}>
                    {quizCorrect}/{quizAnswered} right
                  </Text>
                </View>
                <View style={styles.modeToggleRow}>
                  <Pressable
                    onPress={() => {
                      setQuizMode('full');
                      setQuizTimerRunning(false);
                      setQuizAnswers({});
                      setQuizRound((r) => r + 1);
                    }}
                    style={[styles.subPill, quizMode === 'full' && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillTxt, quizMode === 'full' && styles.subPillTxtActive]}>
                      All {OBJECTIVE_ENGLISH_QUESTIONS.length} Qs
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      setQuizMode('mock20');
                      setQuizSecLeft(15 * 60);
                      setQuizTimerRunning(true);
                      setQuizAnswers({});
                      setQuizRound((r) => r + 1);
                    }}
                    style={[styles.subPill, quizMode === 'mock20' && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillTxt, quizMode === 'mock20' && styles.subPillTxtActive]}>
                      20Q / 15m Mock
                    </Text>
                  </Pressable>
                </View>
                <View style={styles.chipRow}>
                  {quizMode === 'mock20' ? (
                    <View style={styles.timerBadge}>
                      <Clock size={12} color={Colors.reserveGoldBright} />
                      <Text style={styles.timerTxt}>{formatClock(quizSecLeft)}</Text>
                    </View>
                  ) : (
                    <Text style={styles.monoSmall}>Shuffled options</Text>
                  )}
                  <Pressable
                    onPress={() => {
                      setQuizAnswers({});
                      setQuizRound((r) => r + 1);
                      if (quizMode === 'mock20') {
                        setQuizSecLeft(15 * 60);
                        setQuizTimerRunning(true);
                      }
                    }}
                    style={styles.miniGhostBtn}
                  >
                    <RotateCcw size={13} color={Colors.navyDeep} />
                    <Text style={styles.miniGhostTxt}>Reshuffle</Text>
                  </Pressable>
                </View>

                {quizMode === 'full'
                  ? Object.values(ENGLISH_PASSAGES).map((psg) => (
                      <View key={psg.id} style={styles.refBox}>
                        <Text style={styles.ruleTitle}>{psg.title}</Text>
                        <Text style={styles.ruleDetail}>{psg.text}</Text>
                      </View>
                    ))
                  : null}

                {activeQuizItems.map((q, qi) => {
                  const picked = quizAnswers[q.questionKey];
                  const isRight = picked === q.correctOption;
                  const linkedPassage =
                    q.passageId && quizMode === 'mock20' ? ENGLISH_PASSAGES[q.passageId] : null;
                  return (
                    <View key={q.questionKey} style={styles.quizBox}>
                      <Text style={styles.quizMeta}>
                        Q{qi + 1} · {q.subtopic}
                      </Text>
                      {linkedPassage ? (
                        <View style={styles.refBox}>
                          <Text style={styles.ruleTitle}>{linkedPassage.title}</Text>
                          <Text style={styles.ruleDetail}>{linkedPassage.text}</Text>
                        </View>
                      ) : null}
                      <Text style={styles.quizPrompt}>{q.prompt}</Text>
                      <View style={{ gap: 6 }}>
                        {q.shuffledOptions.map((opt) => {
                          const chosen = picked === opt;
                          const rightOpt = opt === q.correctOption;
                          return (
                            <Pressable
                              key={opt}
                              disabled={Boolean(picked)}
                              onPress={() => {
                                Haptics.notificationAsync(
                                  opt === q.correctOption
                                    ? Haptics.NotificationFeedbackType.Success
                                    : Haptics.NotificationFeedbackType.Error
                                ).catch(() => {});
                                setQuizAnswers((prev) => ({ ...prev, [q.questionKey]: opt }));
                              }}
                              style={[
                                styles.optBtn,
                                picked && rightOpt && styles.optRight,
                                picked && chosen && !rightOpt && styles.optWrong,
                              ]}
                            >
                              <Text style={styles.optTxt}>{opt}</Text>
                              {picked && rightOpt ? <Check size={15} color={Colors.emerald} /> : null}
                              {picked && chosen && !rightOpt ? (
                                <XCircle size={15} color={Colors.crimson} />
                              ) : null}
                            </Pressable>
                          );
                        })}
                      </View>
                      {picked ? (
                        <View style={[styles.expBox, isRight ? styles.expOk : styles.expBad]}>
                          <Text style={styles.ruleDetail}>{q.explanation}</Text>
                        </View>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            </>
          ) : null}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: Colors.navyDeep,
  },
  kicker: {
    color: Colors.reserveGoldBright,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
  sub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 11.5,
    fontWeight: '600',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 12,
    paddingBottom: 10,
    gap: 6,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: Colors.reserveGoldBright,
  },
  tabTxt: {
    color: '#E2E8F0',
    fontSize: 11.5,
    fontWeight: '800',
  },
  tabTxtActive: {
    color: Colors.navyDeep,
    fontWeight: '900',
  },
  scrollBody: {
    padding: 16,
    gap: 12,
  },
  heroCard: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 18,
    padding: 16,
    gap: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
    lineHeight: 20,
  },
  heroSub: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    lineHeight: 17,
  },
  goldBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.reserveGoldBright,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 4,
  },
  goldBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '900',
  },
  card: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  precisHighlight: {
    borderColor: Colors.navyBorder,
    borderWidth: 1.5,
  },
  cardHeadInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionKicker: {
    color: Colors.navyMid,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  cardTitle: {
    color: Colors.navyDeep,
    fontSize: 15.5,
    fontWeight: '900',
  },
  bpRow: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 12,
    padding: 10,
    gap: 4,
  },
  bpTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bpWindow: {
    color: Colors.navyDeep,
    fontSize: 11.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  bpTask: {
    flex: 1,
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '800',
  },
  bpMarks: {
    color: Colors.emerald,
    fontSize: 10.5,
    fontWeight: '900',
  },
  bpBody: {
    color: Colors.slateText,
    fontSize: 11.5,
    lineHeight: 16,
  },
  bpDiff: {
    color: Colors.slateMuted,
    fontSize: 11,
    lineHeight: 15.5,
  },
  bold: {
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  ruleRow: {
    flexDirection: 'row',
    gap: 9,
    alignItems: 'flex-start',
  },
  ruleIdx: {
    color: Colors.navyDeep,
    backgroundColor: Colors.navyTint,
    fontSize: 10.5,
    fontWeight: '900',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    fontVariant: ['tabular-nums'],
  },
  ruleTitle: {
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '900',
  },
  ruleDetail: {
    color: Colors.slateMuted,
    fontSize: 12,
    lineHeight: 17,
  },
  bpCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  bpTitle: {
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '900',
    lineHeight: 19,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  themeChip: {
    color: Colors.navyDeep,
    backgroundColor: Colors.navyTint,
    fontSize: 10,
    fontWeight: '900',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
  },
  monoSmall: {
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  okSmall: {
    color: Colors.emerald,
    fontSize: 11.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  anchorWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  anchorChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    color: Colors.navyDeep,
    fontSize: 10.5,
    fontWeight: '700',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 7,
  },
  anchorHeading: {
    color: Colors.navyMid,
    fontSize: 11,
    fontWeight: '900',
    marginTop: 4,
  },
  stepTxt: {
    color: Colors.slateText,
    fontSize: 11.5,
    lineHeight: 16,
  },
  miniActionBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 2,
  },
  miniActionTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 11,
    fontWeight: '900',
  },
  pillRow: {
    gap: 8,
    paddingVertical: 2,
  },
  subPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  subPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  subPillTxt: {
    color: Colors.slateText,
    fontSize: 11.5,
    fontWeight: '800',
  },
  subPillTxtActive: {
    color: Colors.reserveGoldBright,
  },
  essayTitle: {
    color: Colors.navyDeep,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 22,
  },
  prosePara: {
    color: '#1E293B',
    fontSize: 13.5,
    lineHeight: 21,
  },
  origPara: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    lineHeight: 19,
  },
  noteBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    gap: 3,
  },
  darkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: Colors.navyDeep,
    borderRadius: 12,
    paddingVertical: 11,
    marginTop: 4,
  },
  darkBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 12,
    fontWeight: '900',
  },
  ratioBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.emeraldLight,
    borderWidth: 1,
    borderColor: Colors.emeraldBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  ratioTxt: {
    color: Colors.emerald,
    fontSize: 12.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  ratioSub: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  modeToggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
  },
  timerTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 14,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  miniDarkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  miniDarkTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 12,
    fontWeight: '900',
  },
  miniGhostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  miniGhostTxt: {
    color: Colors.navyDeep,
    fontSize: 11.5,
    fontWeight: '800',
  },
  wcBanner: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    backgroundColor: '#F1F5F9',
  },
  wcOk: {
    backgroundColor: Colors.emeraldLight,
  },
  wcUnder: {
    backgroundColor: Colors.reserveGoldLight,
  },
  wcOver: {
    backgroundColor: Colors.crimsonLight,
  },
  wcTxt: {
    color: Colors.slateText,
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  refBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    padding: 10,
    gap: 6,
  },
  linkTxt: {
    color: Colors.navyMid,
    fontSize: 11.5,
    fontWeight: '900',
  },
  titleInput: {
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  draftInput: {
    minHeight: 170,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 12,
    fontSize: 13.5,
    lineHeight: 20,
    color: '#0F172A',
  },
  grammarBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    padding: 10,
    gap: 3,
  },
  exTxt: {
    color: Colors.emerald,
    fontSize: 11.5,
    fontWeight: '700',
  },
  trapTxt: {
    color: '#92400E',
    fontSize: 11,
    fontWeight: '700',
  },
  quizBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 12,
    padding: 12,
    gap: 7,
  },
  quizMeta: {
    color: Colors.navyMid,
    fontSize: 10.5,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  quizPrompt: {
    color: Colors.navyDeep,
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 19,
  },
  optBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  optRight: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emerald,
  },
  optWrong: {
    backgroundColor: Colors.crimsonLight,
    borderColor: Colors.crimson,
  },
  optTxt: {
    flex: 1,
    color: Colors.slateText,
    fontSize: 12,
    fontWeight: '700',
  },
  expBox: {
    borderRadius: 9,
    padding: 8,
  },
  expOk: {
    backgroundColor: Colors.emeraldLight,
  },
  expBad: {
    backgroundColor: Colors.crimsonLight,
  },
  rubricScorePill: {
    color: Colors.emerald,
    backgroundColor: Colors.emeraldLight,
    fontSize: 12,
    fontWeight: '900',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    overflow: 'hidden',
  },
  rubricRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    padding: 9,
  },
  rubricRowChecked: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emerald,
  },
  rubricBox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: Colors.slateDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  rubricBoxChecked: {
    backgroundColor: Colors.emerald,
    borderColor: Colors.emerald,
  },
});
