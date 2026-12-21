import React, { useMemo } from 'react';
import {
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  useWindowDimensions,
  View,
} from 'react-native';
import { parseExamPrompt, PromptItem, splitMathRuns } from '../../shared/examPromptParser';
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

/**
 * Renders exponents like `(t − 8)^q` and variable subscripts like `S_A`
 * with comfortable raised/lowered inline typography across Web, iOS, and Android.
 */
function MathText({
  text,
  style,
  baseSize,
}: {
  text: string;
  style?: StyleProp<TextStyle>;
  baseSize: number;
}) {
  const runs = useMemo(() => splitMathRuns(text), [text]);
  const hasScripts = runs.some((r) => r.script);

  if (!hasScripts) {
    return <Text style={style}>{text}</Text>;
  }

  const scriptSize = Math.max(10, Math.round(baseSize * 0.72));

  return (
    <Text style={style}>
      {runs.map((run, idx) =>
        run.script === 'sup' ? (
          <Text
            key={idx}
            style={[
              styles.supScript,
              Platform.OS === 'web'
                ? { fontSize: scriptSize }
                : { fontSize: scriptSize, lineHeight: Math.round(baseSize * 0.85) },
            ]}
          >
            {run.text}
          </Text>
        ) : run.script === 'sub' ? (
          <Text
            key={idx}
            style={[
              styles.subScript,
              Platform.OS === 'web'
                ? { fontSize: scriptSize }
                : { fontSize: scriptSize, lineHeight: Math.round(baseSize * 0.85) },
            ]}
          >
            {run.text}
          </Text>
        ) : (
          <React.Fragment key={idx}>{run.text}</React.Fragment>
        )
      )}
    </Text>
  );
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
  const { width: viewportW } = useWindowDimensions();
  const isWideWeb = Platform.OS === 'web' && viewportW >= 900;

  const bodySize = compact ? 13.5 : largeText ? (isWideWeb ? 19 : 18) : isWideWeb ? 16.5 : 15.5;
  const bodyLine = compact ? 20.5 : largeText ? (isWideWeb ? 30 : 28) : isWideWeb ? 26 : 24.5;
  const askSize = compact
    ? 14.5
    : parsed.isShortDirect
    ? largeText
      ? 23
      : isWideWeb
      ? 21
      : 19.5
    : largeText
    ? isWideWeb
      ? 19.5
      : 18.5
    : isWideWeb
    ? 17.5
    : 16.5;
  const askLine = compact
    ? 21
    : parsed.isShortDirect
    ? largeText
      ? 33
      : isWideWeb
      ? 30
      : 28
    : largeText
    ? isWideWeb
      ? 30
      : 28
    : isWideWeb
    ? 27
    : 25;

  const isPairs = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'pair');
  const isSeries = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'series');
  const isQuantities = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'quantity');
  const isEquations = parsed.items.length > 0 && parsed.items.every((i) => i.kind === 'equation');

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
              ) : box.lines && box.lines.length >= 2 ? (
                <View style={styles.contextLineList}>
                  {box.lines.map((line, lIdx) => (
                    <View key={lIdx} style={styles.contextLineRow}>
                      <View
                        style={[
                          styles.contextDot,
                          isData && styles.contextDotNavy,
                        ]}
                      />
                      <MathText
                        text={line}
                        baseSize={bodySize - 0.5}
                        style={[
                          styles.contextLineText,
                          { fontSize: bodySize - 0.5, lineHeight: bodyLine - 0.5 },
                        ]}
                      />
                    </View>
                  ))}
                </View>
              ) : (
                <MathText
                  text={box.text}
                  baseSize={bodySize - 0.5}
                  style={[
                    styles.contextText,
                    { fontSize: bodySize - 0.5, lineHeight: bodyLine - 1 },
                  ]}
                />
              )}
            </View>
          );
        })}

        {/* Highlighted Equation / Number Series Strip */}
        {parsed.equationStrip ? (
          <View style={styles.equationBox}>
            <Text style={styles.microLabel}>{parsed.equationStrip.label}</Text>
            <MathText
              text={parsed.equationStrip.text}
              baseSize={compact ? 14.5 : largeText ? 18.5 : 17}
              style={[
                styles.equationText,
                { fontSize: compact ? 14.5 : largeText ? 18.5 : 17 },
              ]}
            />
          </View>
        ) : null}

        {/* Stacked Structured Equations (Eq I / Eq II on separate breathable rows) */}
        {isEquations ? (
          <View style={styles.itemsSection}>
            {parsed.sectionHeading ? (
              <Text style={styles.sectionLabel}>{parsed.sectionHeading}</Text>
            ) : null}
            <View style={styles.eqTable}>
              {parsed.items.map((item, idx) => (
                <View
                  key={`${item.badge}-${idx}`}
                  style={[styles.eqRow, idx > 0 && styles.eqRowBorder]}
                >
                  <View style={styles.eqBadge}>
                    <Text style={styles.eqBadgeText}>{item.badge}</Text>
                  </View>
                  <View style={styles.eqMainCol}>
                    <MathText
                      text={item.text}
                      baseSize={compact ? 14.5 : largeText ? 18.5 : 17}
                      style={[
                        styles.eqExprText,
                        { fontSize: compact ? 14.5 : largeText ? 18.5 : 17 },
                      ]}
                    />
                    {item.note ? (
                      <View style={styles.eqNotePill}>
                        <MathText
                          text={item.note}
                          baseSize={compact ? 11.5 : 12.5}
                          style={[
                            styles.eqNoteText,
                            { fontSize: compact ? 11.5 : 12.5 },
                          ]}
                        />
                      </View>
                    ) : null}
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {/* Question Stem (clearly separated so the reader immediately sees what is asked) */}
        <View style={isEquations ? styles.askAfterEqWrap : undefined}>
          <MathText
            text={parsed.questionText}
            baseSize={askSize}
            style={[
              parsed.isShortDirect ? styles.askShort : styles.askText,
              { fontSize: askSize, lineHeight: askLine },
            ]}
          />
        </View>

        {/* Non-equation Structured Items (Statements / Quantity I & II / Series Rows / Candidate Pairs) */}
        {parsed.items.length > 0 && !isEquations ? (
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
                    <MathText
                      text={item.text}
                      baseSize={compact ? 13 : largeText ? 16 : 14.5}
                      style={[
                        styles.pairText,
                        { fontSize: compact ? 13 : largeText ? 16 : 14.5 },
                      ]}
                    />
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
                    <MathText
                      text={item.text}
                      baseSize={compact ? 13.5 : largeText ? 17 : 15.5}
                      style={[
                        styles.seriesText,
                        { fontSize: compact ? 13.5 : largeText ? 17 : 15.5 },
                      ]}
                    />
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
                    <MathText
                      text={item.text}
                      baseSize={bodySize - 0.2}
                      style={[
                        styles.stmtText,
                        { fontSize: bodySize - 0.2, lineHeight: bodyLine },
                      ]}
                    />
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
      <MathText
        text={item.text}
        baseSize={fontSize}
        style={[styles.qtyText, { fontSize, lineHeight }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  supScript: {
    fontWeight: '700',
    ...(Platform.OS === 'web'
      ? ({ verticalAlign: 'super', lineHeight: 0 } as unknown as TextStyle)
      : { textAlignVertical: 'top' }),
  },
  subScript: {
    fontWeight: '600',
    ...(Platform.OS === 'web'
      ? ({ verticalAlign: 'sub', lineHeight: 0 } as unknown as TextStyle)
      : { textAlignVertical: 'bottom' }),
  },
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
    paddingHorizontal: 16,
    paddingVertical: 11,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  qNumBadge: {
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 9,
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
    paddingHorizontal: 8,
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
    paddingHorizontal: 8,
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
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 15,
    gap: 15,
  },
  bodyCompact: {
    paddingHorizontal: 13,
    paddingTop: 11,
    paddingBottom: 11,
    gap: 10,
  },
  contextBox: {
    borderRadius: 10,
    borderLeftWidth: 3.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 7,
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
    fontSize: 10.5,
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
  contextLineList: {
    gap: 6,
  },
  contextLineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  contextDot: {
    width: 5,
    height: 5,
    borderRadius: 99,
    backgroundColor: '#64748B',
    marginTop: 9,
    flexShrink: 0,
  },
  contextDotNavy: {
    backgroundColor: Colors.navySoft,
  },
  contextLineText: {
    flex: 1,
    color: '#1E293B',
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  codeChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  codeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCFBF1',
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 5,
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
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 6,
  },
  equationText: {
    color: Colors.navyDeep,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.35,
    lineHeight: 26,
    fontVariant: ['tabular-nums'],
  },
  eqTable: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    overflow: 'hidden',
  },
  eqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  eqRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  eqBadge: {
    minWidth: 48,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eqBadgeText: {
    color: Colors.navyDeep,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  eqMainCol: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  eqExprText: {
    color: Colors.navyDeep,
    fontWeight: '700',
    letterSpacing: 0.3,
    lineHeight: 25,
    fontVariant: ['tabular-nums'],
  },
  eqNotePill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE5EF',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  eqNoteText: {
    color: '#475569',
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  askAfterEqWrap: {
    paddingTop: 4,
    paddingBottom: 2,
  },
  askShort: {
    color: '#0F172A',
    fontWeight: '700',
    paddingVertical: 10,
    fontVariant: ['tabular-nums'],
  },
  askText: {
    color: '#0F172A',
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  itemsSection: {
    gap: 8,
  },
  sectionLabel: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.55,
    textTransform: 'uppercase',
  },
  stmtBox: {
    backgroundColor: '#FAFCFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 11,
    overflow: 'hidden',
  },
  stmtRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  stmtRowBorder: {
    borderTopWidth: 1,
    borderTopColor: '#EDF2F7',
  },
  stmtBadge: {
    minWidth: 28,
    height: 24,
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
    gap: 9,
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
    paddingHorizontal: 13,
    paddingVertical: 6,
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
    paddingHorizontal: 13,
    paddingVertical: 12,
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
    gap: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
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
    paddingHorizontal: 11,
    paddingVertical: 10,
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
    paddingHorizontal: 11,
    paddingVertical: 8,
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
    paddingTop: 11,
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
