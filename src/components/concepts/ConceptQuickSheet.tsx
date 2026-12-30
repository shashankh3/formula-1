import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AlertTriangle, ArrowRight, Search, Star, X, Zap } from 'lucide-react-native';
import { ASHISH_ARORA_TIPS } from '../../../shared/ashishAroraTips';
import { ConceptLesson, ConceptSubject } from '../../../shared/conceptsTypes';
import { DUAL_MASTER_TOOLKIT, DualMasterTool } from '../../../shared/dualMasterToolkit';
import { NAVNEET_TIWARI_TIPS } from '../../../shared/navneetTiwariTips';
import { QUANT_RULE_EXAMPLES } from '../../../shared/ruleExamplesQuant';
import { REASONING_RULE_EXAMPLES } from '../../../shared/ruleExamplesReasoning';
import { RuleQuickExample } from '../../../shared/ruleExamplesTypes';
import { Colors, Radii } from '../../theme/colors';
import { makeRuleKey } from '../../utils/conceptStorage';
import { cleanRuleHeading } from '../../../shared/readableText';
import RichMathText from './RichMathText';
import { splitRuleBlocks } from './conceptThemes';

const ALL_RULE_EXAMPLES: Record<string, RuleQuickExample> = {
  ...QUANT_RULE_EXAMPLES,
  ...REASONING_RULE_EXAMPLES,
};

type SheetMode = 'toolkit' | 'formulas' | 'starred' | 'traps';

interface SheetRow {
  key: string;
  kind: 'rule' | 'shortcut_trap' | 'tool';
  lesson?: ConceptLesson;
  tool?: DualMasterTool;
  ruleIndex?: number;
  heading: string;
  detail: string;
  extra?: string;
  tipMethod?: string;
}

interface Props {
  lessons: ConceptLesson[];
  subject: 'all' | ConceptSubject;
  starredRuleSet: Set<string>;
  onToggleStarRule: (ruleKey: string) => void;
  onOpenLesson: (lesson: ConceptLesson) => void;
  bottomInset: number;
}

function ConceptQuickSheet({
  lessons,
  subject,
  starredRuleSet,
  onToggleStarRule,
  onOpenLesson,
  bottomInset,
}: Props) {
  const [mode, setMode] = useState<SheetMode>('toolkit');
  const [query, setQuery] = useState('');

  const lessonById = useMemo(() => {
    const m = new Map<string, ConceptLesson>();
    for (const l of lessons) m.set(l.id, l);
    return m;
  }, [lessons]);

  const rows = useMemo<SheetRow[]>(() => {
    const q = query.trim().toLowerCase();
    const scoped =
      subject === 'all' ? lessons : lessons.filter((l) => l.subject === subject);
    const out: SheetRow[] = [];

    if (mode === 'toolkit') {
      for (const t of DUAL_MASTER_TOOLKIT) {
        if (subject === 'quant' && t.category === 'Reasoning') continue;
        if (subject === 'reasoning' && t.category !== 'Reasoning') continue;
        const match =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.oneLineFormula.toLowerCase().includes(q) ||
          t.masterLabel.toLowerCase().includes(q) ||
          t.examplePrompt.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q);
        if (match) {
          out.push({
            key: t.id,
            kind: 'tool',
            tool: t,
            lesson: lessonById.get(t.chapterId),
            heading: t.title,
            detail: t.oneLineFormula,
          });
        }
      }
      return out;
    }

    for (const lesson of scoped) {
      const tip = ASHISH_ARORA_TIPS[lesson.id];
      const nvTip = NAVNEET_TIWARI_TIPS[lesson.id];
      if (mode === 'traps') {
        const match =
          !q ||
          lesson.title.toLowerCase().includes(q) ||
          lesson.shortcut.toLowerCase().includes(q) ||
          lesson.commonTrap.toLowerCase().includes(q) ||
          lesson.remember.toLowerCase().includes(q) ||
          (tip?.coreTrick.toLowerCase().includes(q) ?? false) ||
          (nvTip?.methodName.toLowerCase().includes(q) ?? false) ||
          (nvTip?.coreTrick.toLowerCase().includes(q) ?? false);
        if (match) {
          out.push({
            key: `trap:${lesson.id}`,
            kind: 'shortcut_trap',
            lesson,
            heading: lesson.shortcut,
            detail: lesson.commonTrap,
            extra: lesson.remember,
            tipMethod: tip?.methodName,
          });
        }
        continue;
      }

      lesson.rules.forEach((rule, idx) => {
        const ruleKey = makeRuleKey(lesson.id, idx);
        if (mode === 'starred' && !starredRuleSet.has(ruleKey)) return;
        const match =
          !q ||
          lesson.title.toLowerCase().includes(q) ||
          lesson.unit.toLowerCase().includes(q) ||
          rule.heading.toLowerCase().includes(q) ||
          rule.detail.toLowerCase().includes(q);
        if (match) {
          out.push({
            key: ruleKey,
            kind: 'rule',
            lesson,
            ruleIndex: idx,
            heading: rule.heading,
            detail: rule.detail,
          });
        }
      });
    }

    return out;
  }, [lessons, lessonById, subject, mode, query, starredRuleSet]);

  const starredTotal = starredRuleSet.size;

  return (
    <View style={styles.root}>
      <View style={styles.topControls}>
        <View style={styles.searchBox}>
          <Search size={15} color="#5A6472" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search any formula, shortcut, or trap…"
            placeholderTextColor="#64748B"
            style={styles.searchInput}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <X size={15} color="#5A6472" />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.modeRow}>
          {(
            [
              { id: 'toolkit', label: 'Topper Tricks' },
              { id: 'formulas', label: 'Formulas' },
              { id: 'starred', label: `Starred (${starredTotal})` },
              { id: 'traps', label: 'Traps' },
            ] as const
          ).map((m) => {
            const active = mode === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                  setMode(m.id);
                }}
                style={[styles.modePill, active && styles.modePillActive]}
              >
                <Text style={[styles.modeTxt, active && styles.modeTxtActive]}>
                  {m.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <FlatList
        data={rows}
        keyExtractor={(item) => item.key}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 4,
          paddingBottom: 92 + bottomInset,
          gap: 10,
        }}
        initialNumToRender={10}
        maxToRenderPerBatch={12}
        windowSize={7}
        removeClippedSubviews
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>
              {mode === 'starred' ? 'No starred formulas yet' : 'No matches found'}
            </Text>
            <Text style={styles.emptySub}>
              {mode === 'starred'
                ? 'Tap ☆ on any rule inside a chapter or here to build your exam-eve formula deck.'
                : 'Try a shorter keyword like "ratio", "LCM", "only a few", or "25".'}
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          if (item.kind === 'tool' && item.tool) {
            const t = item.tool;
            const badgeBg =
              t.master === 'ashish'
                ? '#FEF3C7'
                : t.master === 'kaushik'
                ? '#E0E7FF'
                : t.master === 'navneet'
                ? '#CFFAFE'
                : t.master === 'logic'
                ? '#EDE9FE'
                : '#DCFCE7';
            const badgeFg =
              t.master === 'ashish'
                ? '#92400E'
                : t.master === 'kaushik'
                ? '#3730A3'
                : t.master === 'navneet'
                ? '#155E75'
                : t.master === 'logic'
                ? '#5B21B6'
                : '#166534';
            return (
              <View style={styles.card}>
                <View style={styles.ruleTopRow}>
                  <View style={[styles.toolBadge, { backgroundColor: badgeBg }]}>
                    <Text style={[styles.toolBadgeTxt, { color: badgeFg }]}>
                      {t.masterLabel}
                    </Text>
                  </View>
                  <Text style={styles.toolSavedTxt}>{t.timeSaved}</Text>
                </View>
                <Text style={styles.ruleHeading}>{t.title}</Text>
                <View style={styles.toolFormulaBox}>
                  <Text style={styles.toolFormulaTxt}>{t.oneLineFormula}</Text>
                </View>
                <Text style={styles.ruleDetail}>
                  <Text style={{ fontWeight: '700' }}>Use when: </Text>
                  {t.useWhen}
                </Text>
                <View style={styles.quickExBox}>
                  <RichMathText
                    text={t.examplePrompt}
                    baseSize={14}
                    style={styles.quickExPrompt}
                  />
                  <View style={styles.quickExStepList}>
                    {t.steps.map((s, sIdx) => (
                      <View key={sIdx} style={styles.quickExStepRow}>
                        <View style={styles.quickExStepNum}>
                          <Text style={styles.quickExStepNumTxt}>{sIdx + 1}</Text>
                        </View>
                        <RichMathText
                          text={s}
                          baseSize={13.8}
                          highlightLead
                          leadColor="#14532D"
                          style={styles.quickExStep}
                        />
                      </View>
                    ))}
                  </View>
                  <View style={styles.quickExAnsBox}>
                    <RichMathText
                      text={`Answer: ${t.answer}`}
                      baseSize={13.8}
                      highlightLead
                      leadColor="#14532D"
                      style={styles.quickExAns}
                    />
                  </View>
                </View>
                <View style={styles.trapBand}>
                  <AlertTriangle size={12} color="#991B1B" style={{ marginTop: 2 }} />
                  <Text style={styles.trapTxt}>{t.avoidTrap}</Text>
                </View>
                {item.lesson ? (
                  <Pressable
                    onPress={() => onOpenLesson(item.lesson!)}
                    style={styles.openChBtn}
                  >
                    <Text style={styles.openChTxt}>Open Ch. {item.lesson.order}: {item.lesson.title}</Text>
                    <ArrowRight size={13} color={Colors.navyMid} />
                  </Pressable>
                ) : null}
              </View>
            );
          }

          if (item.kind === 'shortcut_trap' && item.lesson) {
            const lesson = item.lesson;
            return (
              <View style={styles.card}>
                <Pressable
                  onPress={() => onOpenLesson(lesson)}
                  style={styles.cardChapterRow}
                >
                  <Text style={styles.chapterChipTxt} numberOfLines={1}>
                    {lesson.subject === 'quant' ? 'Quant' : 'Reasoning'} · Ch. {lesson.order} · {lesson.title}
                  </Text>
                  <ArrowRight size={13} color={Colors.navyMid} />
                </Pressable>
                {item.tipMethod ? (
                  <Text style={styles.methodKicker}>Method: {item.tipMethod}</Text>
                ) : null}
                <View style={styles.shortcutBand}>
                  <Zap size={13} color="#14532D" fill="#14532D" style={{ marginTop: 2 }} />
                  <Text style={styles.shortcutTxt}>{item.heading}</Text>
                </View>
                <View style={styles.trapBand}>
                  <AlertTriangle size={13} color="#991B1B" style={{ marginTop: 2 }} />
                  <Text style={styles.trapTxt}>{item.detail}</Text>
                </View>
                {item.extra ? (
                  <Text style={styles.rememberTxt}>Remember: {item.extra}</Text>
                ) : null}
              </View>
            );
          }

          if (!item.lesson) return null;
          const lesson = item.lesson;
          const isStarred = starredRuleSet.has(item.key);
          const blocks = splitRuleBlocks(item.detail);
          const quickEx = ALL_RULE_EXAMPLES[item.key];
          return (
            <View style={styles.card}>
              <View style={styles.ruleTopRow}>
                <Pressable
                  onPress={() => onOpenLesson(lesson)}
                  style={styles.chapterPill}
                >
                  <Text style={styles.chapterPillTxt} numberOfLines={1}>
                    Ch. {lesson.order} · {lesson.title}
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    onToggleStarRule(item.key);
                  }}
                  hitSlop={10}
                  accessibilityLabel={isStarred ? 'Unstar formula' : 'Star formula'}
                >
                  <Star
                    size={17}
                    color={isStarred ? '#D97706' : '#CBD5E1'}
                    fill={isStarred ? '#F5B700' : 'transparent'}
                  />
                </Pressable>
              </View>
              <Text style={styles.ruleHeading}>{cleanRuleHeading(item.heading)}</Text>
              <View style={{ gap: 8 }}>
                {blocks.map((blk, bIdx) =>
                  blk.mode === 'chips' ? (
                    <View key={bIdx} style={styles.chipWrap}>
                      {blk.parts.map((p, i) => (
                        <View key={i} style={styles.chip}>
                          <RichMathText text={p} baseSize={13.5} style={styles.chipTxt} />
                        </View>
                      ))}
                    </View>
                  ) : (
                    <RichMathText
                      key={bIdx}
                      text={blk.parts[0]}
                      baseSize={14.5}
                      highlightLead
                      leadColor={Colors.navyDeep}
                      style={styles.ruleDetail}
                    />
                  )
                )}
              </View>
              {quickEx ? (
                <View style={styles.quickExBox}>
                  <Text style={styles.quickExKicker}>
                    EXAMPLE{quickEx.title ? ` · ${quickEx.title.toUpperCase()}` : ''}
                  </Text>
                  <RichMathText
                    text={quickEx.prompt}
                    baseSize={14}
                    style={styles.quickExPrompt}
                  />
                  <View style={styles.quickExStepList}>
                    {quickEx.steps.map((s, sIdx) => (
                      <View key={sIdx} style={styles.quickExStepRow}>
                        <View style={styles.quickExStepNum}>
                          <Text style={styles.quickExStepNumTxt}>{sIdx + 1}</Text>
                        </View>
                        <RichMathText
                          text={s}
                          baseSize={13.8}
                          highlightLead
                          leadColor="#14532D"
                          style={styles.quickExStep}
                        />
                      </View>
                    ))}
                  </View>
                  <View style={styles.quickExAnsBox}>
                    <RichMathText
                      text={`Answer: ${quickEx.answer}`}
                      baseSize={13.8}
                      highlightLead
                      leadColor="#14532D"
                      style={styles.quickExAns}
                    />
                  </View>
                  {quickEx.takeaway ? (
                    <RichMathText
                      text={`Key check: ${quickEx.takeaway}`}
                      baseSize={13.2}
                      highlightLead
                      leadColor="#1A1F26"
                      style={styles.quickExTakeaway}
                    />
                  ) : null}
                </View>
              ) : null}
            </View>
          );
        }}
      />
    </View>
  );
}

export default React.memo(ConceptQuickSheet);

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  topControls: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    gap: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E1D6',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    color: '#1F242B',
    fontSize: 14,
    fontWeight: '500',
  },
  modeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  toolBadge: {
    borderRadius: Radii.pill,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  toolBadgeTxt: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  toolSavedTxt: {
    color: '#14532D',
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  toolFormulaBox: {
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E2D8C8',
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  toolFormulaTxt: {
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '700',
    lineHeight: 20,
    fontVariant: ['tabular-nums'],
  },
  openChBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingTop: 7,
    borderTopWidth: 1,
    borderTopColor: '#EFE9DE',
  },
  openChTxt: {
    flex: 1,
    color: Colors.navyMid,
    fontSize: 13,
    fontWeight: '800',
  },
  modePill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E1D6',
    borderRadius: Radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6.5,
  },
  modePillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  modeTxt: {
    color: '#424C5A',
    fontSize: 12.5,
    fontWeight: '700',
  },
  modeTxtActive: {
    color: '#FFFFFF',
  },
  card: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E1D6',
    borderRadius: 14,
    padding: 15,
    gap: 9,
  },
  ruleTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  chapterPill: {
    flex: 1,
    alignSelf: 'flex-start',
    backgroundColor: '#F3EFE8',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
  },
  chapterPillTxt: {
    color: '#334155',
    fontSize: 11.5,
    fontWeight: '700',
  },
  ruleHeading: {
    color: Colors.navyDeep,
    fontSize: 15.5,
    fontWeight: '800',
    lineHeight: 21.5,
  },
  ruleDetail: {
    color: '#1A1F26',
    fontSize: 14.5,
    fontWeight: '400',
    lineHeight: 22,
    fontVariant: ['tabular-nums'],
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E2D8C8',
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 4.5,
  },
  chipTxt: {
    color: '#1A1F26',
    fontSize: 13.5,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  cardChapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingBottom: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#EFE9DE',
  },
  chapterChipTxt: {
    flex: 1,
    color: Colors.navyDeep,
    fontSize: 13.5,
    fontWeight: '800',
  },
  methodKicker: {
    color: '#9A3412',
    fontSize: 12,
    fontWeight: '700',
  },
  shortcutBand: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: '#F1F9F5',
    borderRadius: 9,
    padding: 10,
  },
  shortcutTxt: {
    flex: 1,
    color: '#14532D',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20.5,
  },
  trapBand: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: '#FDF3F2',
    borderRadius: 9,
    padding: 10,
  },
  trapTxt: {
    flex: 1,
    color: '#7F1D1D',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20.5,
  },
  rememberTxt: {
    color: '#334155',
    fontSize: 13.5,
    fontWeight: '700',
    lineHeight: 19.5,
  },
  emptyBox: {
    marginTop: 28,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E1D6',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    color: '#1A1F26',
    fontSize: 15.5,
    fontWeight: '800',
  },
  emptySub: {
    color: '#424C5A',
    fontSize: 13.5,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
  },
  quickExBox: {
    marginTop: 4,
    backgroundColor: '#F1F9F5',
    borderWidth: 1,
    borderColor: '#CBE8DA',
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },
  quickExKicker: {
    color: '#14532D',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  quickExPrompt: {
    color: '#1A1F26',
    fontSize: 14.2,
    fontWeight: '700',
    lineHeight: 21,
  },
  quickExStepList: {
    gap: 8,
  },
  quickExStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  quickExStepNum: {
    width: 21,
    height: 21,
    borderRadius: 99,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBE8DA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  quickExStepNumTxt: {
    color: '#14532D',
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  quickExStep: {
    flex: 1,
    color: '#1F2937',
    fontSize: 13.8,
    fontWeight: '400',
    lineHeight: 20.5,
  },
  quickExAnsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBE8DA',
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  quickExAns: {
    color: '#14532D',
    fontSize: 13.8,
    fontWeight: '700',
  },
  quickExTakeaway: {
    color: '#334155',
    fontSize: 13.2,
    fontWeight: '400',
    lineHeight: 19.5,
  },
});
