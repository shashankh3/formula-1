import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { parseExamPrompt, PromptItem } from '../../shared/examPromptParser';
import { Colors } from '../theme/colors';

interface Props {
  questionNumber: number;
  prompt: string;
  hint?: string;
  topicLabel: string;
  subtopic: string;
  sourceLabel?: string;
  skillLabel?: string;
  penaltyLabel?: string;
  largeText?: boolean;
  onToggleTextSize?: () => void;
  compact?: boolean;
}

function splitCodePair(token: string): { lhs: string; rhs: string } | null {
  const idx = token.indexOf('=');
  if (idx <= 0 || idx >= token.length - 1) return null;
  return {
    lhs: token.slice(0, idx).trim(),
    rhs: token.slice(idx + 1).trim(),
  };
}

function ExamQuestionSheet({
  questionNumber,
  prompt,
  hint,
  topicLabel,
  subtopic,
  sourceLabel,
  skillLabel,
  penaltyLabel = '−¼',
  largeText = false,
  onToggleTextSize,
  compact = false,
}: Props) {
  const parsed = useMemo(() => parseExamPrompt(prompt), [prompt]);

  const bodySize = compact ? 13.5 : largeText ? 17.5 : 15.5;
  const bodyLine = compact ? 20 : largeText ? 27 : 23.5;
  const askSize = compact
    ? 14
    : parsed.isShortDirect
    ? largeText
      ? 22
      : 19.5
    : largeText
    ? 18
    : 16;
  const askLine = compact
    ? 20.5
    : parsed.isShortDirect
    ? largeText
      ? 31
      : 28
    : largeText
    ? 27
    : 24;

  const isPairs = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'pair');
  const isSeries = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'series');
  const isQuantities = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'quantity');

  return (
    <View style={[styles.sheet, compact && styles.sheetCompact]}>
      {/* Authentic CBT Paper Header Bar */}
      {!compact ? (
        <View style={styles.topStrip}>
          <View style={styles.topLeft}>
            <View style={styles.qNumBadge}>
              <Text style={styles.qNumBadgeText}>Q.{questionNumber}</Text>
            </View>
            <View style={styles.topMeta}>
              <Text style={styles.qHeading} numberOfLines={1}>
                Question No. {questionNumber}
              </Text>
              {sourceLabel ? (
                <Text style={styles.sourceSub} numberOfLines={1}>
                  {sourceLabel}
                </Text>
              ) : null}
            </View>
          </View>

          <View style={styles.topRight}>
            <View style={styles.marksPill}>
              <Text style={styles.marksPlus}>+1</Text>
              <Text style={styles.marksDivider}>|</Text>
              <Text style={styles.marksMinus}>{penaltyLabel}</Text>
            </View>
            {onToggleTextSize ? (
              <Pressable
                onPress={onToggleTextSize}
                accessibilityRole="button"
                accessibilityLabel="Toggle question text size"
                style={({ pressed }) => [
                  styles.fontToggleBtn,
                  largeText && styles.fontToggleActive,
                  pressed && { opacity: 0.78 },
                ]}
              >
                <Text
                  style={[
                    styles.fontToggleTxt,
                    largeText && styles.fontToggleTxtActive,
                  ]}
                >
                  {largeText ? 'A−' : 'A+'}
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      ) : null}

      {/* Structured Exam Body */}
      <View style={[styles.body, compact && styles.bodyCompact]}>
        {/* Context / Code Key / Passage / Given Data Boxes */}
        {parsed.contextBoxes.map((box, idx) => {
          const isCode = box.tone === 'code';
          const isData = box.tone === 'data';
          return (
            <View
              key={`${box.label}-${idx}`}
              style={[
                styles.contextBox,
                isCode
                  ? styles.contextCode
                  : isData
                  ? styles.contextData
                  : styles.contextPassage,
              ]}
            >
              <Text
                style={[
                  styles.microLabel,
                  isCode
                    ? styles.microLabelCode
                    : isData
                    ? styles.microLabelData
                    : styles.microLabelPassage,
                ]}
              >
                {box.label}
              </Text>
              {box.codeTokens && box.codeTokens.length > 0 ? (
                <View style={styles.codeChipWrap}>
                  {box.codeTokens.map((tok, tIdx) => {
                    const pair = splitCodePair(tok);
                    return (
                      <View key={`${tok}-${tIdx}`} style={styles.codeChip}>
                        {pair ? (
                          <>
                            <Text style={styles.codeLhs}>{pair.lhs}</Text>
                            <Text style={styles.codeArrow}>→</Text>
                            <Text style={styles.codeRhs}>{pair.rhs}</Text>
                          </>
                        ) : (
                          <Text style={styles.codeRhs}>{tok}</Text>
                        )}
                      </View>
                    );
                  })}
                </View>
              ) : (
                <Text
                  style={[
                    styles.contextText,
                    { fontSize: bodySize - 0.5, lineHeight: bodyLine - 1 },
                  ]}
                >
                  {box.text}
                </Text>
              )}
            </View>
          );
        })}

        {/* Highlighted Equation / Number Series Strip */}
        {parsed.equationStrip ? (
          <View style={styles.equationBox}>
            <Text style={styles.microLabel}>{parsed.equationStrip.label}</Text>
            <Text
              style={[
                styles.equationText,
                { fontSize: compact ? 14 : largeText ? 18 : 16.5 },
              ]}
            >
              {parsed.equationStrip.text}
            </Text>
          </View>
        ) : null}

        {/* Question Stem (separated cleanly so user immediately sees what is asked) */}
        <Text
          style={[
            parsed.isShortDirect ? styles.askShort : styles.askText,
            { fontSize: askSize, lineHeight: askLine },
          ]}
        >
          {parsed.questionText}
        </Text>

        {/* Structured Statements / Quantity I & II / Series Rows / Candidate Pairs */}
        {parsed.items.length > 0 ? (
          <View style={styles.itemsSection}>
            {parsed.sectionHeading ? (
              <Text style={styles.sectionLabel}>{parsed.sectionHeading}</Text>
            ) : null}

            {isPairs ? (
              <View style={styles.pairsGrid}>
                {parsed.items.map((item, idx) => (
                  <View key={`${item.badge}-${idx}`} style={styles.pairCard}>
                    <View style={styles.pairBadge}>
                      <Text style={styles.pairBadgeText}>{item.badge}</Text>
                    </View>
                    <Text
                      style={[
                        styles.pairText,
                        { fontSize: compact ? 13 : largeText ? 16 : 14.5 },
                      ]}
                    >
                      {item.text}
                    </Text>
                  </View>
                ))}
              </View>
            ) : isQuantities ? (
              <View style={styles.qtyStack}>
                {parsed.items.map((item, idx) => (
                  <QuantityBlock
                    key={`${item.badge}-${idx}`}
                    item={item}
                    index={idx}
                    fontSize={bodySize}
                    lineHeight={bodyLine}
                  />
                ))}
              </View>
            ) : isSeries ? (
              <View style={styles.seriesTable}>
                {parsed.items.map((item, idx) => (
                  <View
                    key={`${item.badge}-${idx}`}
                    style={[styles.seriesRow, idx > 0 && styles.seriesRowBorder]}
                  >
                    <View style={styles.seriesBadge}>
                      <Text style={styles.seriesBadgeText}>{item.badge}</Text>
                    </View>
                    <Text
                      style={[
                        styles.seriesText,
                        { fontSize: compact ? 13.5 : largeText ? 17 : 15.5 },
                      ]}
                    >
                      {item.text}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.stmtBox}>
                {parsed.items.map((item, idx) => (
                  <View
                    key={`${item.badge}-${idx}`}
                    style={[styles.stmtRow, idx > 0 && styles.stmtRowBorder]}
                  >
                    <View style={styles.stmtBadge}>
                      <Text style={styles.stmtBadgeText}>{item.badge}</Text>
                    </View>
                    <Text
                      style={[
                        styles.stmtText,
                        { fontSize: bodySize - 0.3, lineHeight: bodyLine - 0.5 },
                      ]}
                    >
                      {item.text}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ) : null}

        {hint ? (
          <View style={styles.hintRow}>
            <Text style={styles.hintText}>{hint}</Text>
          </View>
        ) : null}

        {/* Quiet Exam Metadata Footer */}
        {!compact ? (
          <View style={styles.footerRow}>
            <Text style={styles.footerTopic} numberOfLines={1}>
              {topicLabel} · {subtopic}
            </Text>
            {skillLabel ? (
              <View style={styles.skillPill}>
                <Text style={styles.skillPillText}>{skillLabel}</Text>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

const MemoExamQuestionSheet = React.memo(ExamQuestionSheet);
export { MemoExamQuestionSheet as default };

function QuantityBlock({
  item,
  index,
  fontSize,
  lineHeight,
}: {
  item: PromptItem;
  index: number;
  fontSize: number;
  lineHeight: number;
}) {
  const isFirst = index === 0;
  return (
    <View
      style={[
        styles.qtyCard,
        isFirst ? styles.qtyCardOne : styles.qtyCardTwo,
      ]}
    >
      <View
        style={[
          styles.qtyHeader,
          isFirst ? styles.qtyHeaderOne : styles.qtyHeaderTwo,
        ]}
      >
        <Text
          style={[
            styles.qtyBadgeTxt,
            { color: isFirst ? Colors.navyMid : '#92400E' },
          ]}
        >
          {item.badge.toUpperCase()}
        </Text>
      </View>
      <Text style={[styles.qtyText, { fontSize, lineHeight }]}>{item.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sheetCompact: {
    borderRadius: 10,
    borderColor: '#E2E8F0',
    shadowOpacity: 0,
    elevation: 0,
  },
  topStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flex: 1,
  },
  qNumBadge: {
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  qNumBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  topMeta: {
    flex: 1,
    gap: 1,
  },
  qHeading: {
    color: '#0F172A',
    fontSize: 13.5,
    fontWeight: '700',
  },
  sourceSub: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  marksPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  marksPlus: {
    color: '#047857',
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  marksDivider: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '600',
  },
  marksMinus: {
    color: '#B91C1C',
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  fontToggleBtn: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  fontToggleActive: {
    backgroundColor: Colors.navyTint,
    borderColor: Colors.navyMid,
  },
  fontToggleTxt: {
    color: '#475569',
    fontSize: 11.5,
    fontWeight: '800',
  },
  fontToggleTxtActive: {
    color: Colors.navyMid,
  },
  body: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 14,
    gap: 13,
  },
  bodyCompact: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
    gap: 8,
  },
  contextBox: {
    borderRadius: 10,
    borderLeftWidth: 3.5,
    paddingHorizontal: 13,
    paddingVertical: 11,
    gap: 6,
  },
  contextCode: {
    backgroundColor: '#F0FDFA',
    borderLeftColor: '#0F766E',
  },
  contextData: {
    backgroundColor: '#F8FAFC',
    borderLeftColor: Colors.navySoft,
  },
  contextPassage: {
    backgroundColor: '#F8FAFC',
    borderLeftColor: '#64748B',
  },
  microLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: '#475569',
    textTransform: 'uppercase',
  },
  microLabelCode: {
    color: '#0F766E',
  },
  microLabelData: {
    color: Colors.navyMid,
  },
  microLabelPassage: {
    color: '#475569',
  },
  contextText: {
    color: '#1E293B',
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  codeChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  codeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCFBF1',
    borderRadius: 7,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  codeLhs: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  codeArrow: {
    color: '#0F766E',
    fontSize: 12,
    fontWeight: '700',
  },
  codeRhs: {
    color: '#1E293B',
    fontSize: 13,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  equationBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 5,
  },
  equationText: {
    color: Colors.navyDeep,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.3,
    lineHeight: 24,
    fontVariant: ['tabular-nums'],
  },
  askShort: {
    color: '#0F172A',
    fontWeight: '700',
    paddingVertical: 10,
    fontVariant: ['tabular-nums'],
  },
  askText: {
    color: '#0F172A',
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  itemsSection: {
    gap: 7,
  },
  sectionLabel: {
    color: '#475569',
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  stmtBox: {
    backgroundColor: '#FAFCFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  stmtRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  stmtRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
  },
  stmtBadge: {
    minWidth: 26,
    height: 22,
    borderRadius: 6,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginTop: 1,
  },
  stmtBadgeText: {
    color: Colors.navyMid,
    fontSize: 11.5,
    fontWeight: '800',
  },
  stmtText: {
    flex: 1,
    color: '#1E293B',
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  qtyStack: {
    gap: 8,
  },
  qtyCard: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  qtyCardOne: {
    borderColor: '#BFDBFE',
    backgroundColor: '#F8FBFF',
  },
  qtyCardTwo: {
    borderColor: '#FDE68A',
    backgroundColor: '#FFFDF5',
  },
  qtyHeader: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderBottomWidth: 1,
  },
  qtyHeaderOne: {
    backgroundColor: '#EBF2FA',
    borderBottomColor: '#DBEAFE',
  },
  qtyHeaderTwo: {
    backgroundColor: '#FEF6DF',
    borderBottomColor: '#FDE68A',
  },
  qtyBadgeTxt: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  qtyText: {
    color: '#0F172A',
    fontWeight: '500',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontVariant: ['tabular-nums'],
  },
  seriesTable: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    overflow: 'hidden',
  },
  seriesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  seriesRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  seriesBadge: {
    minWidth: 28,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
  },
  seriesBadgeText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '800',
  },
  seriesText: {
    flex: 1,
    color: '#0F172A',
    fontWeight: '600',
    letterSpacing: 0.25,
    fontVariant: ['tabular-nums'],
  },
  pairsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pairCard: {
    width: '48.5%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  pairBadge: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: Colors.navyTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pairBadgeText: {
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '800',
  },
  pairText: {
    color: '#0F172A',
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  hintRow: {
    backgroundColor: '#FEF6DF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  hintText: {
    color: '#78350F',
    fontSize: 12,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  footerTopic: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  skillPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  skillPillText: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '700',
  },
});
