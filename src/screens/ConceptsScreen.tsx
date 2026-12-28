import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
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
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Check,
  FlaskConical,
  PenLine,
  Search,
  Star,
  X,
} from 'lucide-react-native';
import { ASHISH_ARORA_TIPS } from '../../shared/ashishAroraTips';
import { NAVNEET_TIWARI_TIPS } from '../../shared/navneetTiwariTips';
import { CONCEPT_MASTERY_GUIDES } from '../../shared/conceptMasteryGuide';
import { QUANT_CONCEPTS } from '../../shared/conceptsQuant';
import { REASONING_CONCEPTS } from '../../shared/conceptsReasoning';
import { ConceptLesson, ConceptSubject } from '../../shared/conceptsTypes';
import { AiQuestionContext } from '../../shared/types';
import ConceptQuickSheet from '../components/concepts/ConceptQuickSheet';
import ConceptReaderModal from '../components/concepts/ConceptReaderModal';
import EnglishPaper2Modal from '../components/english/EnglishPaper2Modal';
import { CHAPTER_LAB_MAP, estimateReadMin } from '../components/concepts/conceptThemes';
import { useDailyCoach } from '../context/DailyCoachContext';
import { useHabit, useHabitActions } from '../context/HabitContext';
import { Colors, Radii } from '../theme/colors';
import {
  ConceptStudyState,
  DEFAULT_STUDY_STATE,
  loadConceptStudyState,
  ReaderThemeId,
  saveConceptStudyState,
} from '../utils/conceptStorage';

type HubMode = 'chapters' | 'cheatsheet';
type SubjectFilter = 'quant' | 'reasoning' | 'all';
type SmartFilter = 'all' | 'saved' | 'unread' | 'weak' | 'lab';

type ChapterListItem =
  | { type: 'header'; key: string; unit: string; count: number }
  | { type: 'lesson'; key: string; lesson: ConceptLesson };

const PAPER_BG = '#FAF7F2';
const PAPER_SURFACE = '#FFFFFF';
const PAPER_BORDER = '#E8E1D6';
const PAPER_INK = '#1F242B';
const PAPER_MUTED = '#5A6472';

function ConceptsScreen() {
  const insets = useSafeAreaInsets();
  const { analytics, conceptSync, emitSyncOps, startDrill, openSensei } = useDailyCoach();
  const { missions } = useHabit();
  const { recordChapterRead, recordQuizMastered } = useHabitActions();
  const readMission = missions.find((m) => m.id === 'read_concept');

  const [study, setStudy] = useState<ConceptStudyState>(DEFAULT_STUDY_STATE);
  const studyRef = React.useRef<ConceptStudyState>(DEFAULT_STUDY_STATE);
  studyRef.current = study;
  const conceptSyncRef = React.useRef(conceptSync);
  conceptSyncRef.current = conceptSync;
  const noteTimersRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const scrollTimersRef = React.useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const [hubMode, setHubMode] = useState<HubMode>('chapters');
  const [subject, setSubject] = useState<SubjectFilter>('quant');
  const [smartFilter, setSmartFilter] = useState<SmartFilter>('all');
  const [unitFilter, setUnitFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [activeLesson, setActiveLesson] = useState<ConceptLesson | null>(null);
  const [englishOpen, setEnglishOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    loadConceptStudyState().then((loaded) => {
      if (alive && !conceptSyncRef.current) {
        studyRef.current = loaded;
        setStudy(loaded);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  // Apply fresh cloud state whenever pulled from server (e.g., chapter marked read on website)
  useEffect(() => {
    if (!conceptSync) return;
    setStudy((prev) => {
      const next: ConceptStudyState = {
        ...prev,
        readIds: conceptSync.readIds,
        bookmarkedIds: conceptSync.bookmarkedIds,
        starredRuleKeys: conceptSync.starredRuleKeys,
        notes: conceptSync.notes,
        scrollPctByLesson: conceptSync.scrollPctByLesson,
        masteredQuizIds: conceptSync.masteredQuizIds,
        lastLessonId: conceptSync.lastLessonId ?? prev.lastLessonId,
      };
      studyRef.current = next;
      return next;
    });
  }, [conceptSync]);

  useEffect(() => {
    return () => {
      Object.values(noteTimersRef.current).forEach((t) => clearTimeout(t));
      Object.values(scrollTimersRef.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  const updateStudy = useCallback(
    (updater: (prev: ConceptStudyState) => ConceptStudyState, immediate = false) => {
      const next = updater(studyRef.current);
      studyRef.current = next;
      saveConceptStudyState(next, immediate);
      setStudy(next);
    },
    []
  );

  const allLessons = useMemo(() => [...QUANT_CONCEPTS, ...REASONING_CONCEPTS], []);
  const lessonById = useMemo(() => {
    const m = new Map<string, ConceptLesson>();
    for (const l of allLessons) m.set(l.id, l);
    return m;
  }, [allLessons]);

  const readSet = useMemo(() => new Set(study.readIds), [study.readIds]);
  const bookmarkSet = useMemo(() => new Set(study.bookmarkedIds), [study.bookmarkedIds]);
  const starredRuleSet = useMemo(() => new Set(study.starredRuleKeys), [study.starredRuleKeys]);
  const quizMasteredSet = useMemo(() => new Set(study.masteredQuizIds), [study.masteredQuizIds]);

  const topicMap = useMemo(() => {
    const m = new Map<
      string,
      { masteryScore: number; accuracyPct: number; attempts: number; band: string }
    >();
    for (const t of analytics?.topics ?? []) {
      m.set(t.topicId, {
        masteryScore: t.masteryScore,
        accuracyPct: t.accuracyPct,
        attempts: t.attempts,
        band: t.band,
      });
    }
    return m;
  }, [analytics?.topics]);

  const subjectLessons = useMemo(() => {
    if (subject === 'quant') return QUANT_CONCEPTS;
    if (subject === 'reasoning') return REASONING_CONCEPTS;
    return allLessons;
  }, [subject, allLessons]);

  const units = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = ['All'];
    for (const l of subjectLessons) {
      if (!seen.has(l.unit)) {
        seen.add(l.unit);
        out.push(l.unit);
      }
    }
    return out;
  }, [subjectLessons]);

  const filteredLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subjectLessons.filter((l) => {
      if (unitFilter !== 'All' && l.unit !== unitFilter) return false;
      if (smartFilter === 'saved' && !bookmarkSet.has(l.id)) return false;
      if (smartFilter === 'unread' && readSet.has(l.id)) return false;
      if (smartFilter === 'lab' && !CHAPTER_LAB_MAP[l.id]) return false;
      if (smartFilter === 'weak') {
        const st = topicMap.get(l.practiceTopicId);
        if (!st || (st.band !== 'critical' && st.band !== 'needs_drill')) return false;
      }
      if (!q) return true;
      const tip = ASHISH_ARORA_TIPS[l.id];
      const nvTip = NAVNEET_TIWARI_TIPS[l.id];
      const guide = CONCEPT_MASTERY_GUIDES[l.id];
      const note = study.notes[l.id] ?? '';
      return (
        l.title.toLowerCase().includes(q) ||
        l.tagline.toLowerCase().includes(q) ||
        l.unit.toLowerCase().includes(q) ||
        l.simpleIdea.toLowerCase().includes(q) ||
        l.shortcut.toLowerCase().includes(q) ||
        l.commonTrap.toLowerCase().includes(q) ||
        note.toLowerCase().includes(q) ||
        (guide?.intuitiveHook.toLowerCase().includes(q) ?? false) ||
        (guide?.companionMethod.methodName.toLowerCase().includes(q) ?? false) ||
        (guide?.companionMethod.coreTrick.toLowerCase().includes(q) ?? false) ||
        (tip?.methodName.toLowerCase().includes(q) ?? false) ||
        (tip?.coreTrick.toLowerCase().includes(q) ?? false) ||
        (nvTip?.methodName.toLowerCase().includes(q) ?? false) ||
        (nvTip?.coreTrick.toLowerCase().includes(q) ?? false) ||
        l.rules.some(
          (r) => r.heading.toLowerCase().includes(q) || r.detail.toLowerCase().includes(q)
        )
      );
    });
  }, [subjectLessons, unitFilter, smartFilter, search, bookmarkSet, readSet, topicMap, study.notes]);

  const listItems = useMemo<ChapterListItem[]>(() => {
    const items: ChapterListItem[] = [];
    const groups: { unit: string; lessons: ConceptLesson[] }[] = [];
    for (const l of filteredLessons) {
      const gKey = subject === 'all' ? `${l.subject === 'quant' ? 'Quant' : 'Reasoning'} · ${l.unit}` : l.unit;
      let g = groups.find((x) => x.unit === gKey);
      if (!g) {
        g = { unit: gKey, lessons: [] };
        groups.push(g);
      }
      g.lessons.push(l);
    }
    for (const g of groups) {
      items.push({ type: 'header', key: `hdr:${g.unit}`, unit: g.unit, count: g.lessons.length });
      for (const l of g.lessons) {
        items.push({ type: 'lesson', key: l.id, lesson: l });
      }
    }
    return items;
  }, [filteredLessons, subject]);

  const toggleRead = useCallback(
    (id: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      const prev = studyRef.current;
      const alreadyRead = prev.readIds.includes(id);
      const nextReadIds = alreadyRead
        ? prev.readIds.filter((x) => x !== id)
        : [...prev.readIds, id];
      updateStudy(
        (cur) => ({
          ...cur,
          readIds: cur.readIds.includes(id)
            ? cur.readIds.filter((x) => x !== id)
            : [...cur.readIds, id],
        }),
        true
      );
      if (!alreadyRead) {
        recordChapterRead(nextReadIds.length);
      }
      emitSyncOps([{ scope: 'concept_read', id, value: !alreadyRead }]);
    },
    [recordChapterRead, updateStudy, emitSyncOps]
  );

  const toggleBookmark = useCallback(
    (id: string) => {
      const nextVal = !studyRef.current.bookmarkedIds.includes(id);
      updateStudy(
        (prev) => ({
          ...prev,
          bookmarkedIds: prev.bookmarkedIds.includes(id)
            ? prev.bookmarkedIds.filter((x) => x !== id)
            : [...prev.bookmarkedIds, id],
        }),
        true
      );
      emitSyncOps([{ scope: 'concept_bookmark', id, value: nextVal }]);
    },
    [updateStudy, emitSyncOps]
  );

  const toggleStarRule = useCallback(
    (ruleKey: string) => {
      const nextVal = !studyRef.current.starredRuleKeys.includes(ruleKey);
      updateStudy(
        (prev) => ({
          ...prev,
          starredRuleKeys: prev.starredRuleKeys.includes(ruleKey)
            ? prev.starredRuleKeys.filter((x) => x !== ruleKey)
            : [...prev.starredRuleKeys, ruleKey],
        }),
        true
      );
      emitSyncOps([{ scope: 'concept_star_rule', id: ruleKey, value: nextVal }]);
    },
    [updateStudy, emitSyncOps]
  );

  const handleChangeNote = useCallback(
    (lessonId: string, text: string) => {
      updateStudy((prev) => {
        const nextNotes = { ...prev.notes };
        if (text.trim().length > 0) nextNotes[lessonId] = text;
        else delete nextNotes[lessonId];
        return { ...prev, notes: nextNotes };
      });
      if (noteTimersRef.current[lessonId]) clearTimeout(noteTimersRef.current[lessonId]);
      noteTimersRef.current[lessonId] = setTimeout(() => {
        delete noteTimersRef.current[lessonId];
        emitSyncOps([{ scope: 'concept_note', id: lessonId, text }]);
      }, 650);
    },
    [updateStudy, emitSyncOps]
  );

  const handleCycleTheme = useCallback(
    (next: ReaderThemeId) => {
      updateStudy((prev) => ({ ...prev, readerTheme: next }), true);
    },
    [updateStudy]
  );

  const handleChangeFontIdx = useCallback(
    (next: number) => {
      updateStudy((prev) => ({ ...prev, fontIdx: next }), true);
    },
    [updateStudy]
  );

  const handleToggleRecallMode = useCallback(() => {
    updateStudy((prev) => ({ ...prev, recallMode: !prev.recallMode }), true);
  }, [updateStudy]);

  const handleScrollProgress = useCallback(
    (lessonId: string, pct: number) => {
      const curPct = studyRef.current.scrollPctByLesson[lessonId] ?? 0;
      if (pct <= curPct) return;
      updateStudy((prev) => {
        const prevPct = prev.scrollPctByLesson[lessonId] ?? 0;
        if (pct <= prevPct) return prev;
        return {
          ...prev,
          scrollPctByLesson: {
            ...prev.scrollPctByLesson,
            [lessonId]: pct,
          },
        };
      });
      if (scrollTimersRef.current[lessonId]) clearTimeout(scrollTimersRef.current[lessonId]);
      scrollTimersRef.current[lessonId] = setTimeout(() => {
        delete scrollTimersRef.current[lessonId];
        emitSyncOps([{ scope: 'concept_scroll', id: lessonId, pct }]);
      }, 1500);
    },
    [updateStudy, emitSyncOps]
  );

  const handleQuizMastered = useCallback(
    (lessonId: string) => {
      const prev = studyRef.current;
      if (prev.masteredQuizIds.includes(lessonId)) return;
      const nextMasteredCount = prev.masteredQuizIds.length + 1;
      updateStudy(
        (cur) =>
          cur.masteredQuizIds.includes(lessonId)
            ? cur
            : {
                ...cur,
                masteredQuizIds: [...cur.masteredQuizIds, lessonId],
                readIds: cur.readIds.includes(lessonId) ? cur.readIds : [...cur.readIds, lessonId],
              },
        true
      );
      recordQuizMastered(nextMasteredCount);
      emitSyncOps([
        { scope: 'concept_quiz_mastered', id: lessonId, value: true },
        { scope: 'concept_read', id: lessonId, value: true },
      ]);
    },
    [recordQuizMastered, updateStudy, emitSyncOps]
  );

  const openLesson = useCallback(
    (lesson: ConceptLesson) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      setActiveLesson(lesson);
      updateStudy((prev) => ({ ...prev, lastLessonId: lesson.id }));
      emitSyncOps([{ scope: 'concept_last_lesson', id: lesson.id }]);
    },
    [updateStudy, emitSyncOps]
  );

  const closeReader = useCallback(() => {
    setActiveLesson(null);
  }, []);

  const handlePractice = useCallback(
    (topicId: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      setActiveLesson(null);
      startDrill('topic_drill', topicId, 5);
    },
    [startDrill]
  );

  const handleAskTutor = useCallback(
    (ctx: AiQuestionContext) => {
      setActiveLesson(null);
      openSensei(ctx);
    },
    [openSensei]
  );

  const switchSubject = (next: SubjectFilter) => {
    if (next === subject) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSubject(next);
    setUnitFilter('All');
  };

  const lastLesson = study.lastLessonId ? lessonById.get(study.lastLessonId) : undefined;
  const lastPct = lastLesson ? study.scrollPctByLesson[lastLesson.id] ?? 0 : 0;

  const activeSubjectList = useMemo(
    () =>
      activeLesson
        ? activeLesson.subject === 'quant'
          ? QUANT_CONCEPTS
          : REASONING_CONCEPTS
        : [],
    [activeLesson]
  );
  const activeIdx = activeLesson
    ? activeSubjectList.findIndex((x) => x.id === activeLesson.id)
    : -1;
  const prevLesson = activeIdx > 0 ? activeSubjectList[activeIdx - 1] : null;
  const nextLesson =
    activeIdx >= 0 && activeIdx < activeSubjectList.length - 1
      ? activeSubjectList[activeIdx + 1]
      : null;

  const readCountTotal = study.readIds.filter((id) => lessonById.has(id)).length;
  const quizMasteredTotal = study.masteredQuizIds.filter((id) => lessonById.has(id)).length;
  const readPct = Math.round((readCountTotal / Math.max(1, allLessons.length)) * 100);

  const renderListHeader = useMemo(() => {
    return (
      <View style={styles.listHeaderStack}>
        {/* English & Paper II Quick Launcher */}
        {!search.trim() && smartFilter === 'all' && unitFilter === 'All' ? (
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              setEnglishOpen(true);
            }}
            style={({ pressed }) => [styles.continueCard, pressed && { opacity: 0.92 }]}
          >
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={styles.continueKicker}>
                RBI GRADE A · PAPER I &amp; PAPER II DESCRIPTIVE
              </Text>
              <Text style={styles.continueTitle} numberOfLines={1}>
                English, Model Essays &amp; Précis Studio
              </Text>
              <Text style={{ color: 'rgba(255,255,255,0.84)', fontSize: 12.5, fontWeight: '600' }} numberOfLines={1}>
                5 Essays · 4 Précis · 12 Prompts · 14m/45m Pad · 35 MCQs
              </Text>
            </View>
            <View style={styles.continueArrow}>
              <PenLine size={16} color={Colors.navyDeep} strokeWidth={2.5} />
            </View>
          </Pressable>
        ) : null}

        {/* Continue Reading Card */}
        {lastLesson && !search.trim() && smartFilter === 'all' && unitFilter === 'All' ? (
          <Pressable
            onPress={() => openLesson(lastLesson)}
            style={({ pressed }) => [styles.continueCard, pressed && { opacity: 0.92 }]}
          >
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.continueKicker}>
                CONTINUE READING · {lastLesson.subject === 'quant' ? 'QUANT' : 'REASONING'} CH. {lastLesson.order}
              </Text>
              <Text style={styles.continueTitle} numberOfLines={1}>
                {lastLesson.title}
              </Text>
              <View style={styles.continueBarRow}>
                <View style={styles.continueTrack}>
                  <View style={[styles.continueFill, { width: `${Math.max(6, lastPct)}%` }]} />
                </View>
                <Text style={styles.continuePct}>
                  {readSet.has(lastLesson.id) ? 'Read' : `${lastPct}%`}
                </Text>
              </View>
            </View>
            <View style={styles.continueArrow}>
              <ArrowRight size={16} color={Colors.navyDeep} strokeWidth={2.5} />
            </View>
          </Pressable>
        ) : null}

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Search size={16} color={PAPER_MUTED} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search chapters, formulas, tricks, or your notes…"
            placeholderTextColor="#64748B"
            style={styles.searchInput}
          />
          {search.length > 0 ? (
            <Pressable onPress={() => setSearch('')} hitSlop={8}>
              <X size={16} color={PAPER_MUTED} />
            </Pressable>
          ) : null}
        </View>

        {/* Smart Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {(
            [
              { id: 'all', label: 'All Chapters' },
              { id: 'saved', label: `Saved (${study.bookmarkedIds.length})` },
              { id: 'unread', label: 'Unread' },
              { id: 'weak', label: 'Weak Areas' },
              { id: 'lab', label: 'Interactive Labs' },
            ] as const
          ).map((f) => {
            const active = smartFilter === f.id;
            return (
              <Pressable
                key={f.id}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  setSmartFilter(f.id);
                }}
                style={[styles.smartPill, active && styles.smartPillActive]}
              >
                <Text style={[styles.smartTxt, active && styles.smartTxtActive]}>{f.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Unit Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.unitRow}
        >
          {units.map((u) => {
            const active = unitFilter === u;
            return (
              <Pressable
                key={u}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  setUnitFilter(u);
                }}
                style={[styles.unitPill, active && styles.unitPillActive]}
              >
                <Text style={[styles.unitTxt, active && styles.unitTxtActive]}>{u}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    );
  }, [
    lastLesson,
    lastPct,
    readSet,
    search,
    smartFilter,
    unitFilter,
    units,
    study.bookmarkedIds.length,
    openLesson,
  ]);

  const renderItem = useCallback(
    ({ item }: { item: ChapterListItem }) => {
      if (item.type === 'header') {
        return (
          <View style={styles.groupHeaderRow}>
            <Text style={styles.groupTitle}>{item.unit}</Text>
            <Text style={styles.groupCount}>{item.count}</Text>
          </View>
        );
      }

      const lesson = item.lesson;
      const stats = topicMap.get(lesson.practiceTopicId);
      const isRead = readSet.has(lesson.id);
      const isBookmarked = bookmarkSet.has(lesson.id);
      const isMastered = quizMasteredSet.has(lesson.id);
      const hasLab = Boolean(CHAPTER_LAB_MAP[lesson.id]);
      const hasNote = Boolean(study.notes[lesson.id]);
      const pct = study.scrollPctByLesson[lesson.id] ?? 0;

      const badge =
        !stats || stats.attempts === 0
          ? { label: 'New', bg: '#F3EFE8', fg: '#5A6472' }
          : stats.band === 'critical'
          ? { label: `Weak ${stats.accuracyPct}%`, bg: '#FDF3F2', fg: '#B91C1C' }
          : stats.band === 'needs_drill'
          ? { label: `${stats.accuracyPct}%`, bg: '#FFF8E8', fg: '#92400E' }
          : { label: `Strong ${stats.accuracyPct}%`, bg: '#F1F9F5', fg: '#14532D' };

      return (
        <Pressable
          onPress={() => openLesson(lesson)}
          style={({ pressed }) => [styles.lessonCard, pressed && styles.lessonPressed]}
        >
          <View style={styles.lessonRow}>
            <View style={[styles.orderNum, isRead && styles.orderNumRead]}>
              {isRead ? (
                <Check size={14} color="#FFFFFF" strokeWidth={3} />
              ) : (
                <Text style={styles.orderNumTxt}>{lesson.order}</Text>
              )}
            </View>

            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.lessonTopLine}>
                <Text style={styles.lessonTitle} numberOfLines={2}>
                  {lesson.title}
                </Text>
                <Pressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    toggleBookmark(lesson.id);
                  }}
                  hitSlop={10}
                  accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
                >
                  <Bookmark
                    size={16}
                    color={isBookmarked ? '#B45309' : '#CBD5E1'}
                    fill={isBookmarked ? '#F5B700' : 'transparent'}
                    strokeWidth={2.2}
                  />
                </Pressable>
              </View>

              <Text style={styles.lessonTagline} numberOfLines={2}>
                {lesson.tagline}
              </Text>

              <View style={styles.metaRow}>
                <View style={styles.metaChips}>
                  <Text style={styles.depthHint}>
                    {estimateReadMin(lesson)}m · {lesson.rules.length} rules
                  </Text>
                  {hasLab ? (
                    <View style={styles.labTag}>
                      <FlaskConical size={10} color="#1D4F8A" strokeWidth={2.4} />
                      <Text style={styles.labTagTxt}>Lab</Text>
                    </View>
                  ) : null}
                  {isMastered ? (
                    <View style={styles.masterTag}>
                      <Award size={10} color="#14532D" strokeWidth={2.4} />
                      <Text style={styles.masterTagTxt}>3/3</Text>
                    </View>
                  ) : null}
                  {hasNote ? (
                    <View style={styles.noteTag}>
                      <PenLine size={9.5} color="#78350F" strokeWidth={2.4} />
                      <Text style={styles.noteTagTxt}>Note</Text>
                    </View>
                  ) : null}
                </View>

                <View style={[styles.statusPill, { backgroundColor: badge.bg }]}>
                  <Text style={[styles.statusPillTxt, { color: badge.fg }]}>{badge.label}</Text>
                </View>
              </View>
            </View>
          </View>

          {!isRead && pct > 0 ? (
            <View style={styles.cardProgressTrack}>
              <View style={[styles.cardProgressFill, { width: `${pct}%` }]} />
            </View>
          ) : null}
        </Pressable>
      );
    },
    [
      topicMap,
      readSet,
      bookmarkSet,
      quizMasteredSet,
      study.notes,
      study.scrollPctByLesson,
      openLesson,
      toggleBookmark,
    ]
  );

  return (
    <View style={styles.root}>
      {/* Calm Navy Top Header */}
      <View style={[styles.header, { paddingTop: Math.max(insets.top + 10, 18) }]}>
        <View style={styles.headerInner}>
          <View style={styles.headerRow}>
            <View style={styles.headerIcon}>
              <BookOpen size={18} color={Colors.reserveGoldBright} strokeWidth={2.4} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.h1}>Concepts Handbook</Text>
              <Text style={styles.sub}>
                Ashish & Kaushik tricks, slow-vs-fast comparisons, live labs & quizzes
              </Text>
            </View>
            <View style={styles.readCountBadge}>
              <Text style={styles.readCountTxt}>
                {readCountTotal}/{allLessons.length}
              </Text>
            </View>
          </View>

          {/* Compact Mastery Stats Row */}
          <View style={styles.statsStrip}>
            <View style={styles.readProgressTrack}>
              <View style={[styles.readProgressFill, { width: `${readPct}%` }]} />
            </View>
            <View style={styles.miniStats}>
              <View style={styles.miniStatItem}>
                <Award size={11} color="#86EFAC" strokeWidth={2.4} />
                <Text style={styles.miniStatTxt}>{quizMasteredTotal} aced</Text>
              </View>
              <View style={styles.miniStatItem}>
                <Star size={11} color={Colors.reserveGoldBright} fill={Colors.reserveGoldBright} />
                <Text style={styles.miniStatTxt}>{study.starredRuleKeys.length} rules</Text>
              </View>
            </View>
          </View>

          {readMission && readMission.current < readMission.target ? (
            <View style={styles.missionNudge}>
              <Text style={styles.missionNudgeTxt}>
                Daily Quest: Finish 1 chapter to earn +30 XP & unlock +{readMission.rewardXp} bonus XP
              </Text>
            </View>
          ) : null}

          {/* Hub Mode Switch: Chapters vs Formula Cheat Sheet */}
          <View style={styles.hubSwitchRow}>
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                setHubMode('chapters');
              }}
              style={[styles.hubBtn, hubMode === 'chapters' && styles.hubBtnActive]}
            >
              <Text style={[styles.hubTxt, hubMode === 'chapters' && styles.hubTxtActive]}>
                Chapters
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                setHubMode('cheatsheet');
              }}
              style={[styles.hubBtn, hubMode === 'cheatsheet' && styles.hubBtnActive]}
            >
              <Text style={[styles.hubTxt, hubMode === 'cheatsheet' && styles.hubTxtActive]}>
                Cheat Sheet & Starred
              </Text>
            </Pressable>
          </View>

          {/* Subject Switcher */}
          <View style={styles.subjectBar}>
            {(
              [
                { id: 'quant', label: `Quant (${QUANT_CONCEPTS.length})` },
                { id: 'reasoning', label: `Reasoning (${REASONING_CONCEPTS.length})` },
                { id: 'all', label: `All (${allLessons.length})` },
              ] as const
            ).map((item) => {
              const active = subject === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => switchSubject(item.id)}
                  style={[styles.subjectBtn, active && styles.subjectBtnActive]}
                >
                  <Text style={[styles.subjectTxt, active && styles.subjectTxtActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      {hubMode === 'cheatsheet' ? (
        <ConceptQuickSheet
          lessons={allLessons}
          subject={subject as 'all' | ConceptSubject}
          starredRuleSet={starredRuleSet}
          onToggleStarRule={toggleStarRule}
          onOpenLesson={openLesson}
          bottomInset={insets.bottom}
        />
      ) : (
        <FlatList
          data={listItems}
          keyExtractor={(item) => item.key}
          renderItem={renderItem}
          ListHeaderComponent={renderListHeader}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTxt}>
                No chapters match this filter. Try clearing the search or choosing “All Chapters”.
              </Text>
            </View>
          }
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingTop: 14,
            paddingBottom: 92 + insets.bottom,
            gap: 10,
          }}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={7}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}

      <ConceptReaderModal
        lesson={activeLesson}
        prevLesson={prevLesson}
        nextLesson={nextLesson}
        topicStats={activeLesson ? topicMap.get(activeLesson.practiceTopicId) : undefined}
        isRead={activeLesson ? readSet.has(activeLesson.id) : false}
        isBookmarked={activeLesson ? bookmarkSet.has(activeLesson.id) : false}
        isQuizMastered={activeLesson ? quizMasteredSet.has(activeLesson.id) : false}
        starredRuleSet={starredRuleSet}
        noteText={activeLesson ? study.notes[activeLesson.id] ?? '' : ''}
        readerTheme={study.readerTheme}
        fontIdx={study.fontIdx}
        recallMode={study.recallMode}
        onClose={closeReader}
        onOpenLesson={openLesson}
        onToggleRead={toggleRead}
        onToggleBookmark={toggleBookmark}
        onToggleStarRule={toggleStarRule}
        onChangeNote={handleChangeNote}
        onCycleTheme={handleCycleTheme}
        onChangeFontIdx={handleChangeFontIdx}
        onToggleRecallMode={handleToggleRecallMode}
        onScrollProgress={handleScrollProgress}
        onQuizMastered={handleQuizMastered}
        onPractice={handlePractice}
        onAskTutor={handleAskTutor}
      />
      <EnglishPaper2Modal visible={englishOpen} onClose={() => setEnglishOpen(false)} />
    </View>
  );
}

export default React.memo(ConceptsScreen);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: PAPER_BG,
  },
  header: {
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  headerInner: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  headerIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  sub: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 1,
  },
  readCountBadge: {
    backgroundColor: 'rgba(245,183,0,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.45)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 99,
  },
  readCountTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  readProgressTrack: {
    flex: 1,
    height: 5,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.14)',
    overflow: 'hidden',
  },
  readProgressFill: {
    height: '100%',
    borderRadius: 99,
    backgroundColor: Colors.reserveGoldBright,
  },
  miniStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  miniStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  miniStatTxt: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  missionNudge: {
    backgroundColor: 'rgba(245,183,0,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.38)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  missionNudgeTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 11.5,
    fontWeight: '700',
  },
  hubSwitchRow: {
    flexDirection: 'row',
    gap: 7,
  },
  hubBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
  },
  hubBtnActive: {
    backgroundColor: Colors.reserveGoldBright,
    borderColor: Colors.reserveGoldBright,
  },
  hubTxt: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 12.5,
    fontWeight: '700',
  },
  hubTxtActive: {
    color: Colors.navyDeep,
    fontWeight: '800',
  },
  subjectBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    padding: 3,
    gap: 4,
  },
  subjectBtn: {
    flex: 1,
    paddingVertical: 6.5,
    borderRadius: 8,
    alignItems: 'center',
  },
  subjectBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  subjectTxt: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '700',
  },
  subjectTxtActive: {
    color: Colors.navyDeep,
    fontWeight: '800',
  },
  listHeaderStack: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    gap: 11,
    marginBottom: 4,
  },
  continueCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.navyDeep,
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 13,
  },
  continueKicker: {
    color: Colors.reserveGoldBright,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  continueTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  continueBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  continueTrack: {
    flex: 1,
    height: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
  },
  continueFill: {
    height: '100%',
    borderRadius: 99,
    backgroundColor: Colors.reserveGoldBright,
  },
  continuePct: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  continueArrow: {
    width: 32,
    height: 32,
    borderRadius: 99,
    backgroundColor: Colors.reserveGoldBright,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: PAPER_SURFACE,
    borderWidth: 1,
    borderColor: PAPER_BORDER,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    color: PAPER_INK,
    fontSize: 14,
    fontWeight: '500',
  },
  filterRow: {
    gap: 7,
    paddingVertical: 1,
  },
  smartPill: {
    backgroundColor: '#F3EFE8',
    borderWidth: 1,
    borderColor: '#E2D8C8',
    borderRadius: Radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  smartPillActive: {
    backgroundColor: '#1D4F8A',
    borderColor: '#1D4F8A',
  },
  smartTxt: {
    color: '#3F4B5B',
    fontSize: 12,
    fontWeight: '700',
  },
  smartTxtActive: {
    color: '#FFFFFF',
  },
  unitRow: {
    gap: 7,
    paddingVertical: 1,
  },
  unitPill: {
    backgroundColor: PAPER_SURFACE,
    borderWidth: 1,
    borderColor: PAPER_BORDER,
    borderRadius: Radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 5.5,
  },
  unitPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  unitTxt: {
    color: PAPER_MUTED,
    fontSize: 12,
    fontWeight: '700',
  },
  unitTxtActive: {
    color: '#FFFFFF',
  },
  groupHeaderRow: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    paddingHorizontal: 2,
  },
  groupTitle: {
    color: PAPER_MUTED,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  groupCount: {
    color: '#525B6B',
    fontSize: 12,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  lessonCard: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    backgroundColor: PAPER_SURFACE,
    borderWidth: 1,
    borderColor: PAPER_BORDER,
    borderRadius: 14,
    overflow: 'hidden',
  },
  lessonPressed: {
    backgroundColor: '#F3EFE8',
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  orderNum: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: '#F2ECE1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  orderNumRead: {
    backgroundColor: Colors.emerald,
  },
  orderNumTxt: {
    color: Colors.navyDeep,
    fontSize: 13,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  lessonTopLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  lessonTitle: {
    flex: 1,
    color: PAPER_INK,
    fontSize: 15.5,
    fontWeight: '700',
    lineHeight: 21.5,
  },
  lessonTagline: {
    color: '#424C5A',
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 19.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 4,
  },
  metaChips: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
  },
  depthHint: {
    color: '#525B6B',
    fontSize: 12,
    fontWeight: '600',
  },
  labTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#EBF3FC',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  labTagTxt: {
    color: '#1D4F8A',
    fontSize: 11,
    fontWeight: '800',
  },
  masterTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#ECFDF5',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  masterTagTxt: {
    color: '#14532D',
    fontSize: 11,
    fontWeight: '800',
  },
  noteTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2.5,
    backgroundColor: '#FEF3C7',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  noteTagTxt: {
    color: '#78350F',
    fontSize: 11,
    fontWeight: '800',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  statusPillTxt: {
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  cardProgressTrack: {
    height: 3,
    backgroundColor: '#EFE9DE',
    width: '100%',
  },
  cardProgressFill: {
    height: '100%',
    backgroundColor: Colors.reserveGoldBright,
  },
  emptyBox: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    marginTop: 18,
    backgroundColor: PAPER_SURFACE,
    borderWidth: 1,
    borderColor: PAPER_BORDER,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  emptyTxt: {
    color: PAPER_MUTED,
    fontSize: 13.5,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
  },
});
