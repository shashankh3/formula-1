import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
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
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Landmark,
  Lightbulb,
  PenLine,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react-native';
import {
  recencyWindowLabel,
  resolveRecencyWindow,
} from '../../../shared/gaEngine';
import { expandGaAbbreviations } from '../../../shared/gaAbbreviations';
import {
  GaLang,
  getGaCapsuleOverview,
  getGaPillarMap,
  getGaUi,
  getMonthLabel,
  getPriorityLabel,
} from '../../../shared/gaHindi';
import { GaCapsule, GaPillarId } from '../../../shared/gaTypes';
import { Colors, Radii } from '../../theme/colors';
import GaCapsuleDiagram from './GaCapsuleDiagram';

interface Props {
  capsule: GaCapsule | null;
  prevCapsule: GaCapsule | null;
  nextCapsule: GaCapsule | null;
  isRead: boolean;
  isBookmarked: boolean;
  noteText: string;
  lang?: GaLang;
  onChangeLang?: (lang: GaLang) => void;
  onClose: () => void;
  onOpenCapsule: (c: GaCapsule) => void;
  onToggleRead: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onChangeNote: (id: string, text: string) => void;
  onPracticePillar: (pillarId: GaPillarId) => void;
}

export default function GaCapsuleReaderModal({
  capsule,
  prevCapsule,
  nextCapsule,
  isRead,
  isBookmarked,
  noteText,
  lang = 'en',
  onChangeLang,
  onClose,
  onOpenCapsule,
  onToggleRead,
  onToggleBookmark,
  onChangeNote,
  onPracticePillar,
}: Props) {
  const insets = useSafeAreaInsets();
  const [recallMode, setRecallMode] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Set<string>>(new Set());

  useEffect(() => {
    setRevealedKeys(new Set());
  }, [capsule?.id, recallMode]);

  if (!capsule) return null;
  const isHi = lang === 'hi';
  const ui = getGaUi(lang);
  const meta = getGaPillarMap(lang)[capsule.pillar];
  const capSeen = new Set<string>();
  const ex = (t: string) => (isHi ? t : expandGaAbbreviations(t, { seen: capSeen }));
  const overviewText = getGaCapsuleOverview(capsule.id, lang, capsule.overview);

  const toggleReveal = (key: string) => {
    Haptics.selectionAsync().catch(() => {});
    setRevealedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const renderRecallValue = (key: string, value: string) => {
    const hidden = recallMode && !revealedKeys.has(key);
    return (
      <Pressable
        onPress={() => (recallMode ? toggleReveal(key) : undefined)}
        style={[styles.recallValBox, hidden && styles.recallValHidden]}
      >
        <Text style={[styles.recallValText, hidden && styles.recallValHiddenText]}>
          {hidden ? ui.actions.tapToReveal : value}
        </Text>
      </Pressable>
    );
  };

  return (
    <Modal visible animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top Header */}
        <View style={[styles.header, { paddingTop: Math.max(insets.top + 8, 14) }]}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              onClose();
            }}
            style={styles.iconBtn}
          >
            <ArrowLeft size={20} color={Colors.navyDeep} strokeWidth={2.4} />
          </Pressable>

          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={styles.headerPillar} numberOfLines={1}>
              {meta.shortLabel} · {getMonthLabel(capsule.monthBucket, lang)}
            </Text>
            <Text style={styles.headerSource} numberOfLines={1}>
              {ui.labels.verifiedLabel} {capsule.verifiedAsOf} · {capsule.sourceLabel}
            </Text>
          </View>

          {onChangeLang ? (
            <Pressable
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                onChangeLang(isHi ? 'en' : 'hi');
              }}
              style={[styles.iconBtn, { paddingHorizontal: 8, width: 'auto' }, isHi && styles.iconBtnActive]}
            >
              <Text style={{ fontSize: 11, fontWeight: '900', color: isHi ? '#FFFFFF' : Colors.navyDeep }}>
                {isHi ? 'हिंदी' : 'EN'}
              </Text>
            </Pressable>
          ) : null}

          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              setRecallMode((v) => !v);
            }}
            style={[styles.iconBtn, recallMode && styles.iconBtnActive]}
          >
            {recallMode ? (
              <EyeOff size={18} color="#FFFFFF" strokeWidth={2.3} />
            ) : (
              <Eye size={18} color={Colors.navyDeep} strokeWidth={2.3} />
            )}
          </Pressable>

          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
              onToggleBookmark(capsule.id);
            }}
            style={[styles.iconBtn, isBookmarked && styles.iconBtnGold]}
          >
            <Bookmark
              size={18}
              color={isBookmarked ? Colors.reserveGold : Colors.navyDeep}
              fill={isBookmarked ? Colors.reserveGold : 'none'}
              strokeWidth={2.3}
            />
          </Pressable>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={{ padding: 16, paddingBottom: 110 + insets.bottom, gap: 14 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Title Card */}
          <View style={[styles.heroCard, { borderLeftColor: meta.color }]}>
            <View style={styles.badgeRow}>
              <View style={[styles.pillBadge, { backgroundColor: meta.softBg, borderColor: meta.border }]}>
                <Text style={[styles.pillBadgeTxt, { color: meta.color }]}>
                  {getPriorityLabel(capsule.priority, lang)}
                </Text>
              </View>
              <View
                style={[
                  styles.pillBadge,
                  {
                    backgroundColor:
                      capsule.sourceKind === 'current' ? Colors.reserveGoldLight : '#F1F5F9',
                    borderColor:
                      capsule.sourceKind === 'current' ? Colors.reserveGoldBorder : '#CBD5E1',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.pillBadgeTxt,
                    { color: capsule.sourceKind === 'current' ? '#92400E' : Colors.slateMuted },
                  ]}
                >
                  {recencyWindowLabel(resolveRecencyWindow(capsule), lang)}
                </Text>
              </View>
              {capsule.unitId ? (
                <View style={[styles.pillBadge, { backgroundColor: '#F1F5F9', borderColor: '#CBD5E1' }]}>
                  <Text style={[styles.pillBadgeTxt, { color: Colors.slateMuted }]}>
                    {ui.labels.unitPrefix} {capsule.unitId}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.title}>{ex(capsule.title)}</Text>
            <Text style={styles.tagline}>{ex(capsule.tagline)}</Text>
            {recallMode ? (
              <View style={styles.recallHint}>
                <EyeOff size={13} color={Colors.navyMid} />
                <Text style={styles.recallHintTxt}>{ui.labels.recallOnHint}</Text>
              </View>
            ) : null}
          </View>

          {/* About This Topic (Core Context) */}
          {overviewText ? (
            <View style={[styles.structuredCard, { backgroundColor: '#F0F9FF', borderColor: '#BAE6FD', borderLeftWidth: 4, borderLeftColor: '#0369A1' }]}>
              <View style={styles.sectionHead}>
                <BookOpen size={16} color="#0369A1" strokeWidth={2.3} />
                <Text style={[styles.sectionTitle, { color: '#0C4A6E' }]}>{ui.labels.aboutTopic}</Text>
              </View>
              <Text style={[styles.kvBody, { color: '#0F172A' }]}>{ex(overviewText)}</Text>
            </View>
          ) : null}

          <GaCapsuleDiagram capsuleId={capsule.id} lang={lang} />

          {/* RBI 3-Lens Card */}
          {capsule.rbiLens ? (
            <View style={styles.structuredCard}>
              <View style={styles.sectionHead}>
                <Landmark size={16} color={Colors.navyDeep} strokeWidth={2.3} />
                <Text style={styles.sectionTitle}>{ui.labels.rbi3Lens}</Text>
              </View>
              <View style={styles.lensRow}>
                <Text style={styles.lensLabel}>{ui.labels.whatChanged}</Text>
                <Text style={styles.lensBody}>{ex(capsule.rbiLens.whatChanged)}</Text>
              </View>
              <View style={styles.lensDivider} />
              <View style={styles.lensRow}>
                <Text style={styles.lensLabel}>{ui.labels.whyItMatters}</Text>
                <Text style={styles.lensBody}>{ex(capsule.rbiLens.whyItMatters)}</Text>
              </View>
              <View style={styles.lensDivider} />
              <View style={styles.lensRow}>
                <Text style={styles.lensLabel}>{ui.labels.whoIsAffected}</Text>
                <Text style={styles.lensBody}>{ex(capsule.rbiLens.whoIsAffected)}</Text>
              </View>
            </View>
          ) : null}

          {/* 5-Point Government Scheme Card */}
          {capsule.schemeCard ? (
            <View style={[styles.structuredCard, { borderColor: Colors.reserveGoldBorder }]}>
              <View style={styles.sectionHead}>
                <FileText size={16} color="#92400E" strokeWidth={2.3} />
                <Text style={[styles.sectionTitle, { color: '#78350F' }]}>
                  {ui.labels.schemeCard}
                </Text>
              </View>
              {[
                { k: 'launch', label: ui.labels.launchPeriod, val: capsule.schemeCard.launchYear },
                { k: 'ministry', label: ui.labels.ministry, val: capsule.schemeCard.ministry },
                { k: 'objective', label: ui.labels.objective, val: capsule.schemeCard.objective },
                { k: 'limit', label: ui.labels.limitTarget, val: capsule.schemeCard.limitOrTarget },
                ...(capsule.schemeCard.outlay
                  ? [{ k: 'outlay', label: ui.labels.outlay, val: capsule.schemeCard.outlay }]
                  : []),
                ...(capsule.schemeCard.tenure
                  ? [{ k: 'tenure', label: ui.labels.tenure, val: capsule.schemeCard.tenure }]
                  : []),
                ...(capsule.schemeCard.eligibility
                  ? [{ k: 'elig', label: ui.labels.eligibility, val: capsule.schemeCard.eligibility }]
                  : []),
                ...(capsule.schemeCard.subsidyOrRatio
                  ? [{ k: 'subsidy', label: ui.labels.subsidyRatio, val: capsule.schemeCard.subsidyOrRatio }]
                  : []),
                ...(capsule.schemeCard.implementingAgency
                  ? [{ k: 'agency', label: ui.labels.implementingAgency, val: capsule.schemeCard.implementingAgency }]
                  : []),
                ...(capsule.schemeCard.recentUpdate
                  ? [{ k: 'update', label: ui.labels.recentUpdate, val: capsule.schemeCard.recentUpdate }]
                  : []),
              ].map((row) => (
                <View key={row.k} style={styles.kvRow}>
                  <Text style={styles.kvLabel}>{row.label}</Text>
                  {row.k === 'launch' || row.k === 'ministry' || row.k === 'limit' || row.k === 'outlay' ? (
                    renderRecallValue(`sc:${row.k}`, ex(row.val))
                  ) : (
                    <Text style={styles.kvBody}>{ex(row.val)}</Text>
                  )}
                </View>
              ))}
            </View>
          ) : null}

          {/* Structured Report Card */}
          {capsule.reportCard ? (
            <View style={[styles.structuredCard, { borderColor: '#BAE6FD' }]}>
              <View style={styles.sectionHead}>
                <ShieldCheck size={16} color="#0369A1" strokeWidth={2.3} />
                <Text style={[styles.sectionTitle, { color: '#0C4A6E' }]}>
                  {ui.labels.reportProfile}
                </Text>
              </View>
              {[
                { k: 'pub', label: ui.labels.publisher, val: capsule.reportCard.publisher },
                { k: 'freq', label: ui.labels.frequency, val: capsule.reportCard.frequency },
                { k: 'scope', label: ui.labels.themeScope, val: capsule.reportCard.themeOrScope },
                { k: 'stat', label: ui.labels.indiaHeadline, val: capsule.reportCard.indiaRankOrKeyStat },
                ...(capsule.reportCard.topCountryOrBenchmark
                  ? [{ k: 'bench', label: ui.labels.benchmark, val: capsule.reportCard.topCountryOrBenchmark }]
                  : []),
              ].map((row) => (
                <View key={row.k} style={styles.kvRow}>
                  <Text style={styles.kvLabel}>{row.label}</Text>
                  {row.k === 'pub' || row.k === 'stat' ? (
                    renderRecallValue(`rp:${row.k}`, ex(row.val))
                  ) : (
                    <Text style={styles.kvBody}>{ex(row.val)}</Text>
                  )}
                </View>
              ))}
            </View>
          ) : null}

          {/* Quick Recall Numbers/Facts */}
          {capsule.recallPairs && capsule.recallPairs.length > 0 ? (
            <View style={styles.structuredCard}>
              <View style={styles.sectionHead}>
                <Sparkles size={16} color={Colors.reserveGold} strokeWidth={2.3} />
                <Text style={styles.sectionTitle}>{ui.labels.mustRecallNumbers}</Text>
              </View>
              <View style={styles.recallGrid}>
                {capsule.recallPairs.map((pair, idx) => (
                  <View key={idx} style={styles.recallGridItem}>
                    <Text style={styles.recallGridLabel}>{ex(pair.label)}</Text>
                    {renderRecallValue(`pair:${idx}`, ex(pair.value))}
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {/* Bullet Key Facts */}
          <View style={styles.structuredCard}>
            <View style={styles.sectionHead}>
              <CheckCircle2 size={16} color={Colors.emerald} strokeWidth={2.3} />
              <Text style={styles.sectionTitle}>{ui.labels.highYieldFacts}</Text>
            </View>
            <View style={{ gap: 10 }}>
              {capsule.keyFacts.map((fact, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <View style={[styles.bulletDot, { backgroundColor: meta.color }]} />
                  <Text style={styles.bulletTxt}>{ex(fact)}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Exam Traps */}
          {capsule.examTraps && capsule.examTraps.length > 0 ? (
            <View style={[styles.structuredCard, { backgroundColor: Colors.crimsonLight, borderColor: Colors.crimsonBorder }]}>
              <View style={styles.sectionHead}>
                <AlertTriangle size={16} color={Colors.crimson} strokeWidth={2.3} />
                <Text style={[styles.sectionTitle, { color: '#991B1B' }]}>{ui.labels.examinerTraps}</Text>
              </View>
              {capsule.examTraps.map((trap, idx) => (
                <Text key={idx} style={styles.trapTxt}>
                  • {ex(trap)}
                </Text>
              ))}
            </View>
          ) : null}

          {/* Paper II Descriptive Utility */}
          {capsule.paper2Utility ? (
            <View style={[styles.structuredCard, { backgroundColor: '#F5F3FF', borderColor: '#DDD6FE' }]}>
              <View style={styles.sectionHead}>
                <FileText size={16} color="#5B21B6" strokeWidth={2.3} />
                <Text style={[styles.sectionTitle, { color: '#4C1D95' }]}>
                  {ui.labels.paper2Utility}
                </Text>
              </View>
              <Text style={[styles.kvBody, { color: '#3B0764' }]}>
                {ex(capsule.paper2Utility.essayAngle)}
              </Text>
              <View style={styles.badgeRow}>
                {capsule.paper2Utility.keywords.map((kw) => (
                  <View
                    key={kw}
                    style={[styles.pillBadge, { backgroundColor: '#FFFFFF', borderColor: '#C4B5FD' }]}
                  >
                    <Text style={[styles.pillBadgeTxt, { color: '#5B21B6' }]}>{kw}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {/* Memory Hook */}
          <View style={styles.memoryBox}>
            <Lightbulb size={16} color={Colors.reserveGoldBright} strokeWidth={2.4} />
            <View style={{ flex: 1 }}>
              <Text style={styles.memoryTag}>{ui.labels.memoryHook}</Text>
              <Text style={styles.memoryTxt}>{ex(capsule.memoryHook)}</Text>
            </View>
          </View>

          {/* Personal Note */}
          <View style={styles.structuredCard}>
            <View style={styles.sectionHead}>
              <PenLine size={15} color={Colors.slateMuted} strokeWidth={2.2} />
              <Text style={styles.sectionTitle}>{ui.labels.quickNote}</Text>
            </View>
            <TextInput
              value={noteText}
              onChangeText={(t) => onChangeNote(capsule.id, t)}
              placeholder={ui.labels.notePlaceholder}
              placeholderTextColor={Colors.slateDim}
              multiline
              style={styles.noteInput}
            />
          </View>

          {/* Prev / Next navigation */}
          <View style={styles.navRow}>
            <Pressable
              disabled={!prevCapsule}
              onPress={() => prevCapsule && onOpenCapsule(prevCapsule)}
              style={[styles.navBtn, !prevCapsule && styles.navBtnDisabled]}
            >
              <ArrowLeft size={15} color={prevCapsule ? Colors.navyDeep : Colors.slateDim} />
              <Text
                style={[styles.navBtnTxt, !prevCapsule && { color: Colors.slateDim }]}
                numberOfLines={1}
              >
                {prevCapsule ? prevCapsule.title : ui.actions.startLabel}
              </Text>
            </Pressable>
            <Pressable
              disabled={!nextCapsule}
              onPress={() => nextCapsule && onOpenCapsule(nextCapsule)}
              style={[styles.navBtn, !nextCapsule && styles.navBtnDisabled]}
            >
              <Text
                style={[styles.navBtnTxt, !nextCapsule && { color: Colors.slateDim }]}
                numberOfLines={1}
              >
                {nextCapsule ? nextCapsule.title : ui.actions.endLabel}
              </Text>
              <ArrowRight size={15} color={nextCapsule ? Colors.navyDeep : Colors.slateDim} />
            </Pressable>
          </View>
        </ScrollView>

        {/* Bottom Action Dock */}
        <View style={[styles.dock, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
              onToggleRead(capsule.id);
            }}
            style={[styles.dockSecondary, isRead && styles.dockSecondaryDone]}
          >
            <CheckCircle2
              size={16}
              color={isRead ? Colors.emerald : Colors.navyDeep}
              strokeWidth={2.4}
            />
            <Text style={[styles.dockSecondaryTxt, isRead && { color: '#065F46' }]}>
              {isRead ? ui.actions.completed : ui.actions.markRead}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
              onClose();
              onPracticePillar(capsule.pillar);
            }}
            style={styles.dockPrimary}
          >
            <Play size={14} color={Colors.navyDeep} fill={Colors.navyDeep} />
            <Text style={styles.dockPrimaryTxt}>{ui.actions.testPillar} {meta.shortLabel}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
    gap: 8,
    paddingHorizontal: 14,
    paddingBottom: 12,
    backgroundColor: Colors.slateSurface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slateBorder,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.slateCanvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnActive: {
    backgroundColor: Colors.navyDeep,
  },
  iconBtnGold: {
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
  },
  headerPillar: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.navyDeep,
    letterSpacing: 0.4,
  },
  headerSource: {
    fontSize: 10.5,
    color: Colors.slateDim,
    marginTop: 1,
  },
  scroll: {
    flex: 1,
  },
  heroCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderLeftWidth: 4,
    padding: 16,
    gap: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pillBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
  pillBadgeTxt: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.slateText,
    lineHeight: 26,
  },
  tagline: {
    fontSize: 13.5,
    color: Colors.slateMuted,
    lineHeight: 19,
  },
  recallHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.navyTint,
    padding: 9,
    borderRadius: 10,
    marginTop: 4,
  },
  recallHintTxt: {
    flex: 1,
    fontSize: 11.5,
    color: Colors.navyMid,
    fontWeight: '600',
  },
  structuredCard: {
    backgroundColor: Colors.slateSurface,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 15,
    gap: 11,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  sectionTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  lensRow: {
    gap: 3,
  },
  lensLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.reserveGold,
    letterSpacing: 0.5,
  },
  lensBody: {
    fontSize: 13.5,
    color: Colors.slateText,
    lineHeight: 20,
  },
  lensDivider: {
    height: 1,
    backgroundColor: Colors.slateBorder,
  },
  kvRow: {
    gap: 4,
  },
  kvLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.slateDim,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  kvBody: {
    fontSize: 13.5,
    color: Colors.slateText,
    lineHeight: 20,
  },
  recallGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recallGridItem: {
    width: '48%',
    backgroundColor: Colors.slateCanvas,
    borderRadius: 11,
    padding: 10,
    gap: 4,
  },
  recallGridLabel: {
    fontSize: 10.5,
    color: Colors.slateDim,
    fontWeight: '600',
  },
  recallValBox: {
    alignSelf: 'flex-start',
    borderRadius: 7,
    paddingVertical: 2,
    paddingHorizontal: 0,
  },
  recallValHidden: {
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  recallValText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
    fontVariant: ['tabular-nums'],
  },
  recallValHiddenText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  bulletTxt: {
    flex: 1,
    fontSize: 13.5,
    color: Colors.slateText,
    lineHeight: 20.5,
  },
  trapTxt: {
    fontSize: 13,
    color: '#7F1D1D',
    lineHeight: 19,
  },
  memoryBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.navyDeep,
    borderRadius: Radii.md,
    padding: 14,
  },
  memoryTag: {
    fontSize: 9.5,
    fontWeight: '800',
    color: Colors.reserveGoldBright,
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  memoryTxt: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  noteInput: {
    minHeight: 74,
    backgroundColor: Colors.slateCanvas,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    padding: 11,
    fontSize: 13.5,
    color: Colors.slateText,
    textAlignVertical: 'top',
  },
  navRow: {
    flexDirection: 'row',
    gap: 10,
  },
  navBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    paddingHorizontal: 10,
    borderRadius: Radii.sm,
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  navBtnDisabled: {
    opacity: 0.45,
  },
  navBtnTxt: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.navyDeep,
    textAlign: 'center',
  },
  dock: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 11,
    backgroundColor: Colors.slateSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.slateBorder,
  },
  dockSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: Radii.sm,
    borderWidth: 1.5,
    borderColor: Colors.navyBorder,
    backgroundColor: Colors.navyTint,
  },
  dockSecondaryDone: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emeraldBorder,
  },
  dockSecondaryTxt: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
  dockPrimary: {
    flex: 1.15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 13,
    borderRadius: Radii.sm,
    backgroundColor: Colors.reserveGoldBright,
  },
  dockPrimaryTxt: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.navyDeep,
  },
});
