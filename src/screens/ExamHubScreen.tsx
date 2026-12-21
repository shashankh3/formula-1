import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  Flame,
  GitCompareArrows,
  Layers,
  PieChart,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sigma,
  Sparkles,
  Table2,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react-native';
import {
  MULTI_Q_DI_SETS,
  MultiQuestionDISet,
} from '../../shared/diSetsData';
import { BANK_RBI_LEVELS, EXAM_TRACK_MAP, EXAM_TRACKS } from '../../shared/examCatalog';
import {
  STUDIFIED_CHECKLIST_STEPS,
  STUDIFIED_METHOD_FILTERS,
  STUDIFIED_PLAYBOOK_CARDS,
} from '../../shared/studifiedPlaybook';
import { buildRuthlessMentorReport } from '../../shared/ruthlessMentor';
import { ExamFocus } from '../../shared/types';
import ConceptVisualDiagram from '../components/ConceptVisualDiagram';
import DailyMomentumCard from '../components/DailyMomentumCard';
import DISetRunnerModal from '../components/DISetRunnerModal';
import RuthlessMentorCard from '../components/RuthlessMentorCard';
import SimpleExplanationCard from '../components/SimpleExplanationCard';
import DojoFlipCard from '../components/DojoFlipCard';
import InteractiveDILab from '../components/InteractiveDILab';
import TriageDrillModal from '../components/TriageDrillModal';
import { ReadinessGauge } from '../components/WeaknessCharts';
import { useDailyCoach } from '../context/DailyCoachContext';
import { useGame, useGameActions, useGameMeta } from '../context/GameContext';
import { Colors, Radii } from '../theme/colors';

function packIcon(id: string, color: string) {
  switch (id) {
    case 'mains-ds-qty':
      return <GitCompareArrows size={14} color={color} strokeWidth={2.5} />;
    case 'data-interpretation':
      return <PieChart size={14} color={color} strokeWidth={2.5} />;
    case 'rbi-approx':
      return <Zap size={14} color={color} strokeWidth={2.5} />;
    case 'number-series':
      return <TrendingUp size={14} color={color} strokeWidth={2.5} />;
    case 'quadratic':
      return <Sigma size={14} color={color} strokeWidth={2.5} />;
    case 'bank-arithmetic':
      return <BarChart3 size={14} color={color} strokeWidth={2.5} />;
    default:
      return <ShieldAlert size={14} color={color} strokeWidth={2.5} />;
  }
}

function ExamHubScreen() {
  const insets = useSafeAreaInsets();
  const {
    examFocus,
    player,
    dailySession,
    analytics,
    openDailyQuest,
    startDrill,
    setActiveTab,
    updateProfile,
    openSensei,
  } = useDailyCoach();
  const { pinnedCardIds } = useGameMeta();
  const { xp } = useGame();
  const { togglePinCard } = useGameActions();

  const [selectedPackId, setSelectedPackId] = useState<string>(BANK_RBI_LEVELS[0].id);
  const [subFilter, setSubFilter] = useState<string>('All');
  const [switchingExam, setSwitchingExam] = useState(false);
  const [activeDISet, setActiveDISet] = useState<MultiQuestionDISet | null>(null);
  const [triageOpen, setTriageOpen] = useState(false);
  const [studifiedFilter, setStudifiedFilter] = useState<string>('All');
  const [hqTab, setHqTab] = useState<'practice' | 'learn' | 'labs'>('practice');

  const displayStudifiedCards = useMemo(() => {
    if (studifiedFilter === 'All') return STUDIFIED_PLAYBOOK_CARDS;
    return STUDIFIED_PLAYBOOK_CARDS.filter((c) => c.category === studifiedFilter);
  }, [studifiedFilter]);

  const pinnedSet = useMemo(() => new Set(pinnedCardIds), [pinnedCardIds]);
  const track = EXAM_TRACK_MAP[examFocus];
  const activePack = useMemo(
    () => BANK_RBI_LEVELS.find((l) => l.id === selectedPackId) ?? BANK_RBI_LEVELS[0],
    [selectedPackId]
  );

  const displayCards = useMemo(() => {
    if (!activePack.subFilters || subFilter === 'All') return activePack.cards;
    return activePack.cards.filter((c) => c.category === subFilter);
  }, [activePack, subFilter]);

  const handleSelectExam = async (next: ExamFocus) => {
    if (next === examFocus || switchingExam) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setSwitchingExam(true);
    try {
      await updateProfile({ examFocus: next });
    } catch {
      // keep optimistic selection
    } finally {
      setSwitchingExam(false);
    }
  };

  const dailyDone = dailySession?.status === 'completed';
  const dailyAnswered = dailySession?.answeredCount ?? 0;
  const dailyTotal = dailySession?.totalQuestions ?? player?.dailyGoal ?? 10;
  const dailyPct = dailyTotal > 0 ? Math.min(100, Math.round((dailyAnswered / dailyTotal) * 100)) : 0;
  const readiness = analytics?.overview.readinessScore ?? 0;
  const mentorReport = useMemo(
    () => buildRuthlessMentorReport(analytics, examFocus),
    [analytics, examFocus]
  );

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 112 + insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {/* Studio Chalk Top Brand Bar (matches website topbar) */}
        <View style={[styles.topHeader, { paddingTop: Math.max(insets.top + 10, 18) }]}>
          <View style={styles.brandLeft}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkGlyph}>A</Text>
              <View style={styles.brandMarkDot} />
            </View>
            <View>
              <Text style={styles.brandTitle}>QuantFlow</Text>
              <Text style={styles.brandSub}>STUDIO</Text>
            </View>
          </View>

          <View style={styles.topChips}>
            <View style={styles.streakChip}>
              <Flame size={13} color="#EA580C" fill="#F97316" />
              <Text style={styles.streakChipText}>{player?.currentStreak ?? 0}d</Text>
            </View>
            <View style={styles.xpChip}>
              <Text style={styles.xpChipText}>{xp} XP</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Matte Obsidian Hero Bento Card (matches website /app Overview hero) */}
          <View style={styles.obsidianHero}>
            <View style={styles.heroTopRow}>
              <View style={styles.heroTrackSeg}>
                {EXAM_TRACKS.map((ex) => {
                  const active = examFocus === ex.id;
                  const shortTag =
                    ex.id === 'rbi-grade-a' ? 'RBI A' : ex.id === 'sbi-po-pre' ? 'SBI P' : 'SBI M';
                  return (
                    <Pressable
                      key={ex.id}
                      onPress={() => handleSelectExam(ex.id)}
                      style={[styles.heroTrackBtn, active && styles.heroTrackBtnActive]}
                    >
                      <Text style={[styles.heroTrackTxt, active && styles.heroTrackTxtActive]}>
                        {shortTag}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.penaltyChip}>
                <Text style={styles.penaltyChipTxt}>{track.penaltyLabel} negative</Text>
              </View>
            </View>

            <View style={styles.heroMainCopy}>
              <Text style={styles.heroHeading}>{track.label} Studio</Text>
              <Text style={styles.heroCopy}>{track.gamePlanNote}</Text>
            </View>

            <View style={styles.heroReadinessRow}>
              <View style={styles.readinessBox}>
                <Text style={styles.readinessNum}>{readiness}</Text>
                <View>
                  <Text style={styles.readinessLbl}>Readiness</Text>
                  <Text style={styles.readinessTarget}>Target {track.cutoffPct}%</Text>
                </View>
              </View>
              <ReadinessGauge
                score={readiness}
                cutoffPct={track.cutoffPct}
                size={84}
                darkSurface
              />
            </View>

            <View style={styles.heroProgressWrap}>
              <View style={styles.heroProgressMeta}>
                <Text style={styles.heroProgressLbl}>Today’s adaptive test</Text>
                <Text style={styles.heroProgressVal}>
                  {dailyAnswered} / {dailyTotal} answered ({dailyPct}%)
                </Text>
              </View>
              <View style={styles.heroProgressTrack}>
                <View style={[styles.heroProgressFill, { width: `${Math.max(3, dailyPct)}%` }]} />
              </View>
            </View>

            <View style={styles.heroBtnRow}>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
                  openDailyQuest();
                }}
                style={({ pressed }) => [styles.primaryCta, pressed && { opacity: 0.9 }]}
              >
                <Play size={14} color={Colors.obsidian} fill={Colors.obsidian} />
                <Text style={styles.primaryCtaText}>
                  {dailyDone
                    ? 'Review Test'
                    : dailyAnswered > 0
                    ? `Resume ${dailyAnswered}/${dailyTotal}`
                    : `Start Daily ${dailyTotal}-Q Test`}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  startDrill('weakness_drill', null, 5);
                }}
                style={({ pressed }) => [styles.ghostCta, pressed && { opacity: 0.85 }]}
              >
                <Zap size={13} color="#FFFFFF" strokeWidth={2.2} />
                <Text style={styles.ghostCtaText}>5-Q Drill</Text>
              </Pressable>
            </View>
          </View>

          {/* Daily Habit Cockpit: Rank, Streak Shields, 7-Day Flame Strip & 3 Claimable Missions */}
          <DailyMomentumCard
            onGoConcepts={() => setActiveTab('concepts')}
            onGoDaily={openDailyQuest}
            onStartQuickDrill={() => startDrill('weakness_drill', null, 5)}
          />

          {/* Ruthless Mentor Daily Order */}
          <RuthlessMentorCard
            report={mentorReport}
            compact
            onAction={(topicId, count) => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
              if (topicId) startDrill('topic_drill', topicId, count);
              else openDailyQuest();
            }}
          />

          {/* Sleek 3-Segment Section Switcher */}
          <View style={styles.section}>
          <View style={styles.segmentBar}>
            {(
              [
                { id: 'practice', label: 'Practice' },
                { id: 'learn', label: 'Learn Simple' },
                { id: 'labs', label: 'Interactive' },
              ] as const
            ).map((seg) => {
              const active = hqTab === seg.id;
              return (
                <Pressable
                  key={seg.id}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    setHqTab(seg.id);
                  }}
                  style={[styles.segmentBtn, active && styles.segmentBtnActive]}
                >
                  <Text style={[styles.segmentTxt, active && styles.segmentTxtActive]}>
                    {seg.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          </View>

          {hqTab === 'practice' ? (
            <>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  startDrill('weakness_drill', null, 10);
                }}
                style={({ pressed }) => [styles.senseiStrip, pressed && { opacity: 0.9 }]}
              >
                <View style={[styles.senseiStripIcon, { backgroundColor: Colors.emerald }]}>
                  <Zap size={15} color="#FFFFFF" fill="#FFFFFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.senseiStripTitle}>Take a New Random Test (10 Qs)</Text>
                  <Text style={styles.senseiStripSub}>
                    Shuffles 510+ official SBI PO Pre/Mains, RBI & recurring questions
                  </Text>
                </View>
                <ArrowRight size={15} color={Colors.navyDeep} strokeWidth={2.4} />
              </Pressable>

              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  openSensei(null);
                }}
                style={({ pressed }) => [styles.senseiStrip, pressed && { opacity: 0.9 }]}
              >
                <View style={styles.senseiStripIcon}>
                  <Sparkles size={15} color={Colors.reserveGoldBright} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.senseiStripTitle}>Ask AI Tutor</Text>
                  <Text style={styles.senseiStripSub}>
                    Simple step-by-step doubts & custom {track.shortLabel} tips
                  </Text>
                </View>
                <ArrowRight size={15} color={Colors.navyDeep} strokeWidth={2.4} />
              </Pressable>

              {/* Daily Quant Checklist (Ashish Arora / Studified Order) */}
              <View style={styles.section}>
            <View style={styles.sectionHeadRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Zap size={15} color={Colors.reserveGold} strokeWidth={2.5} />
                <Text style={styles.sectionHeading}>Studified Quant Checklist</Text>
              </View>
              <Text style={styles.metaHint}>Tap any step → 5 Qs</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.diSetRow}
            >
              {STUDIFIED_CHECKLIST_STEPS.map((st) => (
                <Pressable
                  key={st.step}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    startDrill('topic_drill', st.topicId, 5);
                  }}
                  style={({ pressed }) => [styles.checklistCard, pressed && { opacity: 0.9 }]}
                >
                  <View style={styles.checklistStepBadge}>
                    <Text style={styles.checklistStepTxt}>STEP {st.step}</Text>
                  </View>
                  <Text style={styles.checklistTitle}>{st.label}</Text>
                  <Text style={styles.checklistTarget}>{st.targetText}</Text>
                  <Text style={styles.checklistTip} numberOfLines={2}>{st.tip}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Split-Pane Multi-Q DI Sets & Temperament Drills */}
          <View style={styles.section}>
            <View style={styles.sectionHeadRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Layers size={15} color={Colors.navyDeep} strokeWidth={2.5} />
                <Text style={styles.sectionHeading}>DI & Puzzle Endurance Sets</Text>
              </View>
              <Text style={styles.metaHint}>Sticky header • −⅓ / −¼</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.diSetRow}
            >
              {MULTI_Q_DI_SETS.map((setItem) => {
                const penaltyTxt = setItem.negativePenalty > 0.3 ? '−⅓' : '−¼';
                return (
                  <Pressable
                    key={setItem.id}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                      setActiveDISet(setItem);
                    }}
                    style={({ pressed }) => [styles.diSetCard, pressed && { opacity: 0.92 }]}
                  >
                    <View style={styles.diSetTopRow}>
                      <View style={styles.diKindIcon}>
                        {setItem.kind === 'pie_chart' ? (
                          <PieChart size={14} color={Colors.navyDeep} strokeWidth={2.4} />
                        ) : setItem.kind === 'table' ? (
                          <Table2 size={14} color={Colors.navyDeep} strokeWidth={2.4} />
                        ) : (
                          <Users size={14} color={Colors.navyDeep} strokeWidth={2.4} />
                        )}
                      </View>
                      <View style={styles.diExamBadge}>
                        <Text style={styles.diExamBadgeTxt}>{setItem.examTag}</Text>
                      </View>
                    </View>
                    <Text style={styles.diSetTitle} numberOfLines={2}>
                      {setItem.title}
                    </Text>
                    <Text style={styles.diSetDesc} numberOfLines={2}>
                      {setItem.description}
                    </Text>
                    <View style={styles.diSetFooter}>
                      <Text style={styles.diSetMeta}>
                        {setItem.questions.length} Qs • {Math.round(setItem.targetTotalSec / 60)}m • {penaltyTxt}
                      </Text>
                      <View style={styles.diLaunchPill}>
                        <Text style={styles.diLaunchTxt}>Open</Text>
                        <ArrowRight size={11} color={Colors.reserveGoldBright} strokeWidth={2.4} />
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.microDrillRow}>
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  setTriageOpen(true);
                }}
                style={({ pressed }) => [styles.microDrillCard, pressed && { opacity: 0.9 }]}
              >
                <View style={[styles.microIconWrap, { backgroundColor: Colors.emeraldLight }]}>
                  <ShieldCheck size={16} color={Colors.emerald} strokeWidth={2.5} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.microTitle}>12s Scan Triage</Text>
                  <Text style={styles.microSub}>Sitter vs Trap</Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  startDrill('weakness_drill', null, 10);
                }}
                style={({ pressed }) => [styles.microDrillCard, pressed && { opacity: 0.9 }]}
              >
                <View style={[styles.microIconWrap, { backgroundColor: Colors.reserveGoldLight }]}>
                  <Clock size={16} color={Colors.reserveGold} strokeWidth={2.5} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.microTitle}>10-Q Mini-Sprint</Text>
                  <Text style={styles.microSub}>Sectional pressure</Text>
                </View>
              </Pressable>
            </View>
          </View>
            </>
          ) : null}

          {hqTab === 'labs' ? (
            <View style={styles.section}>
              <View style={styles.labIntroCard}>
                <Text style={styles.labIntroTitle}>See the Rule — Don’t Just Memorize It</Text>
                <Text style={styles.labIntroSub}>
                  Tap angles, signs, prices, Venn regions, or seats below to watch answers update instantly.
                </Text>
              </View>
              <InteractiveDILab />
            </View>
          ) : null}

          {hqTab === 'learn' ? (
            <>
              {/* RBI Grade A & SBI PO Quant & Reasoning Vault */}
              <View style={styles.section}>
            <View style={styles.sectionHeadRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <BookOpen size={15} color={Colors.navyDeep} strokeWidth={2.5} />
                <Text style={styles.sectionHeading}>Quant & Reasoning Formula Vault</Text>
              </View>
              <Pressable onPress={() => setActiveTab('concepts')}>
                <Text style={styles.linkText}>Full Syllabus →</Text>
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.packRow}
            >
              {BANK_RBI_LEVELS.map((lvl) => {
                const selected = lvl.id === activePack.id;
                return (
                  <Pressable
                    key={lvl.id}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                      setSelectedPackId(lvl.id);
                      setSubFilter('All');
                    }}
                    style={[styles.packPill, selected && styles.packPillActive]}
                  >
                    {packIcon(lvl.id, selected ? Colors.reserveGoldBright : Colors.navyMid)}
                    <Text style={[styles.packPillText, selected && styles.packPillTextActive]}>
                      {lvl.shortLabel}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.packMetaCard}>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.packTitle}>{activePack.title}</Text>
                <Text style={styles.packDesc}>{activePack.description}</Text>
              </View>
              <Pressable
                onPress={() => startDrill('topic_drill', activePack.id, 5)}
                style={styles.drillBtn}
              >
                <Zap size={13} color={Colors.navyDeep} fill={Colors.navyDeep} />
                <Text style={styles.drillBtnText}>Practice 5</Text>
              </Pressable>
            </View>

            <SimpleExplanationCard
              topicId={activePack.id}
              rawExplanation={activePack.description}
              mode="guide"
            />
            <ConceptVisualDiagram topicId={activePack.id} />

            {activePack.subFilters ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.subRow}
              >
                {activePack.subFilters.map((sf) => {
                  const active = sf === subFilter;
                  return (
                    <Pressable
                      key={sf}
                      onPress={() => setSubFilter(sf)}
                      style={[styles.subPill, active && styles.subPillActive]}
                    >
                      <Text style={[styles.subPillText, active && styles.subPillTextActive]}>
                        {sf}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            ) : null}

            <View style={styles.cardList}>
              {displayCards.map((card) => (
                <DojoFlipCard
                  key={`${activePack.id}-${card.id}`}
                  item={card}
                  isFormulaLayout
                  isPinned={pinnedSet.has(card.id)}
                  onTogglePin={togglePinCard}
                />
              ))}
            </View>
          </View>

          {/* Ashish Arora (Studified) & Kaushik Mohanty Method Playbook */}
          <View style={styles.section}>
            <View style={styles.sectionHeadRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Sparkles size={15} color={Colors.navyDeep} strokeWidth={2.5} />
                <Text style={styles.sectionHeading}>Studified & Career Definer Playbook</Text>
              </View>
              <Text style={styles.metaHint}>{displayStudifiedCards.length} methods</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.subRow}
            >
              {STUDIFIED_METHOD_FILTERS.map((cat) => {
                const active = cat === studifiedFilter;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setStudifiedFilter(cat)}
                    style={[styles.subPill, active && styles.subPillActive]}
                  >
                    <Text style={[styles.subPillText, active && styles.subPillTextActive]}>
                      {cat}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.cardList}>
              {displayStudifiedCards.map((card) => (
                <DojoFlipCard
                  key={card.id}
                  item={card}
                  isFormulaLayout
                  isPinned={pinnedSet.has(card.id)}
                  onTogglePin={togglePinCard}
                />
              ))}
            </View>
          </View>
            </>
          ) : null}
        </View>
      </ScrollView>

      <DISetRunnerModal diSet={activeDISet} onClose={() => setActiveDISet(null)} />
      <TriageDrillModal visible={triageOpen} onClose={() => setTriageOpen(false)} />
    </View>
  );
}

export default React.memo(ExamHubScreen);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.chalk,
  },
  scroll: {
    flex: 1,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 6,
    backgroundColor: Colors.chalk,
  },
  brandLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.cobalt,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  brandMarkGlyph: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  brandMarkDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 5,
    height: 5,
    borderRadius: 99,
    backgroundColor: Colors.lime,
  },
  brandTitle: {
    color: Colors.obsidian,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  brandSub: {
    color: Colors.cobalt,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginTop: -1,
  },
  topChips: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  streakChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF0E5',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  streakChipText: {
    color: '#C2410C',
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  xpChip: {
    backgroundColor: Colors.obsidian,
    paddingHorizontal: 11,
    paddingVertical: 5.5,
    borderRadius: Radii.pill,
  },
  xpChipText: {
    color: Colors.lime,
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  obsidianHero: {
    backgroundColor: Colors.obsidian,
    borderRadius: 24,
    padding: 18,
    gap: 14,
    borderWidth: 1,
    borderColor: Colors.obsidianLine,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
  },
  heroTrackSeg: {
    flexDirection: 'row',
    backgroundColor: '#1E1E24',
    padding: 3,
    borderRadius: Radii.pill,
    gap: 2,
  },
  heroTrackBtn: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  heroTrackBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  heroTrackTxt: {
    color: '#A1A1AA',
    fontSize: 11.5,
    fontWeight: '800',
  },
  heroTrackTxtActive: {
    color: Colors.obsidian,
    fontWeight: '900',
  },
  penaltyChip: {
    backgroundColor: 'rgba(200,241,53,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(200,241,53,0.28)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  penaltyChipTxt: {
    color: Colors.lime,
    fontSize: 11,
    fontWeight: '800',
  },
  heroMainCopy: {
    gap: 5,
  },
  heroHeading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: -0.6,
  },
  heroCopy: {
    color: '#B4B4BC',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 19,
  },
  heroReadinessRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  readinessBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#1A1A1F',
    borderWidth: 1,
    borderColor: '#2A2A32',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  readinessNum: {
    color: Colors.lime,
    fontSize: 30,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  readinessLbl: {
    color: '#A1A1AA',
    fontSize: 11.5,
    fontWeight: '600',
  },
  readinessTarget: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  heroProgressWrap: {
    gap: 6,
  },
  heroProgressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroProgressLbl: {
    color: '#A1A1AA',
    fontSize: 12,
    fontWeight: '600',
  },
  heroProgressVal: {
    color: '#E4E4E7',
    fontSize: 11.5,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  heroProgressTrack: {
    height: 6,
    borderRadius: 99,
    backgroundColor: '#27272E',
    overflow: 'hidden',
  },
  heroProgressFill: {
    height: '100%',
    borderRadius: 99,
    backgroundColor: Colors.lime,
  },
  heroBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flexWrap: 'wrap',
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.lime,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: Radii.pill,
  },
  primaryCtaText: {
    color: Colors.obsidian,
    fontSize: 13.5,
    fontWeight: '900',
  },
  ghostCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1E1E24',
    borderWidth: 1,
    borderColor: '#32323B',
    paddingHorizontal: 14,
    paddingVertical: 10.5,
    borderRadius: Radii.pill,
  },
  ghostCtaText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  body: {
    padding: 16,
    gap: 16,
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    color: Colors.slateDim,
    fontSize: 12.5,
    fontWeight: '700',
  },
  examRow: {
    gap: 8,
  },
  examPill: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  examPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  examPillText: {
    color: Colors.slateMuted,
    fontSize: 12,
    fontWeight: '800',
  },
  examPillTextActive: {
    color: Colors.reserveGoldBright,
    fontWeight: '900',
  },
  alertStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.crimsonLight,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
    borderRadius: Radii.md,
    padding: 12,
  },
  promoStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: Radii.md,
    padding: 12,
  },
  alertIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: Colors.crimson,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertTitle: {
    color: Colors.crimson,
    fontSize: 13,
    fontWeight: '900',
  },
  alertSub: {
    color: '#7F1D1D',
    fontSize: 11.5,
    fontWeight: '600',
    marginTop: 1,
  },
  sectionHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionHeading: {
    color: Colors.navyDeep,
    fontSize: 15,
    fontWeight: '900',
  },
  linkText: {
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '800',
  },
  packRow: {
    gap: 8,
  },
  packPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  packPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  packPillText: {
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '800',
  },
  packPillTextActive: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  packMetaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.md,
    padding: 13,
  },
  packTitle: {
    color: Colors.navyDeep,
    fontSize: 14.5,
    fontWeight: '900',
  },
  packDesc: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16,
  },
  drillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.reserveGoldBright,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
  },
  drillBtnText: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
  },
  subRow: {
    gap: 6,
  },
  subPill: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  subPillActive: {
    backgroundColor: Colors.navyTint,
    borderColor: Colors.navyMid,
  },
  subPillText: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  subPillTextActive: {
    color: Colors.navyDeep,
    fontWeight: '900',
  },
  cardList: {
    gap: 10,
  },
  metaHint: {
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '700',
  },
  diSetRow: {
    gap: 10,
    paddingRight: 6,
  },
  diSetCard: {
    width: 248,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 13,
    gap: 7,
    justifyContent: 'space-between',
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  diSetTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  diKindIcon: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diExamBadge: {
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  diExamBadgeTxt: {
    color: Colors.navyMid,
    fontSize: 9.5,
    fontWeight: '800',
  },
  diSetTitle: {
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '900',
    lineHeight: 18,
  },
  diSetDesc: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16,
  },
  diSetFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  diSetMeta: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  diLaunchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  diLaunchTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  microDrillRow: {
    flexDirection: 'row',
    gap: 10,
  },
  microDrillCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 11,
  },
  microIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  microTitle: {
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '900',
  },
  microSub: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '700',
    marginTop: 1,
  },
  checklistCard: {
    width: 176,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 15,
    padding: 12,
    gap: 4,
  },
  checklistStepBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.navyDeep,
    borderRadius: Radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  checklistStepTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  checklistTitle: {
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '900',
    marginTop: 2,
  },
  checklistTarget: {
    color: Colors.emerald,
    fontSize: 10.5,
    fontWeight: '800',
  },
  checklistTip: {
    color: Colors.slateMuted,
    fontSize: 10.5,
    fontWeight: '600',
    lineHeight: 14,
  },
  planBanner: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: '#C7D6EA',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
    gap: 2,
  },
  planBannerTag: {
    color: Colors.navyDeep,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  planBannerTxt: {
    color: Colors.navyMid,
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  segmentBar: {
    flexDirection: 'row',
    backgroundColor: Colors.chalkSoft,
    borderRadius: Radii.pill,
    padding: 4,
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.line,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: Radii.pill,
  },
  segmentBtnActive: {
    backgroundColor: Colors.obsidian,
  },
  segmentTxt: {
    color: Colors.inkMuted,
    fontSize: 12.5,
    fontWeight: '700',
  },
  segmentTxtActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  labIntroCard: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: '#C7D6EA',
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 10,
    gap: 2,
  },
  labIntroTitle: {
    color: Colors.navyDeep,
    fontSize: 13,
    fontWeight: '900',
  },
  labIntroSub: {
    color: Colors.navyMid,
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16,
  },
  senseiStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  senseiStripIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  senseiStripTitle: {
    color: Colors.navyDeep,
    fontSize: 13,
    fontWeight: '900',
  },
  senseiStripSub: {
    color: Colors.slateMuted,
    fontSize: 11.2,
    fontWeight: '600',
    marginTop: 1,
  },
});
