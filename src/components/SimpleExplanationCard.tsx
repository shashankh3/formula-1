import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AlertCircle, Bookmark, CheckCircle2, Lightbulb, Zap } from 'lucide-react-native';
import { CONCEPT_LABELS, resolveConceptVisualKey } from '../../shared/conceptMedia';
import { buildSimpleExplanation } from '../../shared/simpleExplainer';
import { RichExplanation } from '../../shared/types';
import { Colors, Radii } from '../theme/colors';
import ConceptThumb from './ConceptThumb';

interface Props {
  topicId: string;
  rawExplanation: string;
  correctOption?: string;
  trapTag?: string | null;
  subtopic?: string;
  questionKey?: string;
  cardId?: string | null;
  prompt?: string;
  richExplanation?: RichExplanation;
  sourceLabel?: string;
  mode?: 'solved' | 'wrong' | 'skipped' | 'guide';
  compact?: boolean;
  hideExample?: boolean;
  hideImage?: boolean;
}

function SimpleExplanationCard({
  topicId,
  rawExplanation,
  correctOption,
  trapTag,
  subtopic,
  questionKey,
  cardId,
  prompt,
  richExplanation,
  sourceLabel,
  mode = 'guide',
  compact = false,
  hideExample = false,
  hideImage = false,
}: Props) {
  const conceptKey = useMemo(
    () =>
      resolveConceptVisualKey({
        topicId,
        trapTag,
        subtopic,
        cardId,
        questionKey,
        prompt,
      }),
    [topicId, trapTag, subtopic, cardId, questionKey, prompt]
  );
  const exp = useMemo(
    () =>
      buildSimpleExplanation({
        topicId,
        rawExplanation,
        correctOption,
        trapTag,
        subtopic,
        questionKey,
        cardId,
        prompt,
        richExplanation,
        sourceLabel,
        mode,
        hideExample,
      }),
    [
      topicId,
      rawExplanation,
      correctOption,
      trapTag,
      subtopic,
      questionKey,
      cardId,
      prompt,
      richExplanation,
      sourceLabel,
      mode,
      hideExample,
    ]
  );

  const tone =
    mode === 'skipped'
      ? {
          bg: '#FFFDF7',
          accent: '#854D0E',
          soft: '#FEF3C7',
          tint: '#FFFBEB',
          divider: '#F5E6C4',
        }
      : mode === 'wrong'
      ? {
          bg: '#FFFFFF',
          accent: '#991B1B',
          soft: '#FEE2E2',
          tint: '#FEF2F2',
          divider: '#EFE3E3',
        }
      : mode === 'solved'
      ? {
          bg: '#FFFFFF',
          accent: '#065F46',
          soft: '#D1FAE5',
          tint: '#ECFDF5',
          divider: '#DDEEE6',
        }
      : {
          bg: '#FFFFFF',
          accent: Colors.navyDeep,
          soft: Colors.navyTint,
          tint: '#F4F7FB',
          divider: '#E6ECF4',
        };

  if (compact) {
    return (
      <View style={[styles.compactBox, { backgroundColor: tone.bg, borderColor: tone.divider }]}>
        <View style={styles.compactTopRow}>
          {!hideImage ? (
            <ConceptThumb
              topicId={topicId}
              trapTag={trapTag}
              subtopic={subtopic}
              cardId={cardId}
              questionKey={questionKey}
              prompt={prompt}
              size={38}
              conceptKeyOverride={conceptKey}
            />
          ) : null}
          <View style={styles.flexOne}>
            <Text style={[styles.compactTopic, { color: tone.accent }]}>
              {CONCEPT_LABELS[conceptKey]}
              {exp.sourceLabel ? ` · ${exp.sourceLabel}` : ''}
            </Text>
            <Text style={styles.compactBody}>{exp.plainEnglish}</Text>
          </View>
        </View>
        {exp.steps.length > 0 ? (
          <View style={[styles.softBand, { backgroundColor: tone.tint }]}>
            {exp.steps.map((step, i) => (
              <Text key={i} style={styles.compactStepTxt}>
                <Text style={[styles.compactStepNum, { color: tone.accent }]}>{i + 1}. </Text>
                {step}
              </Text>
            ))}
            {exp.answerLine ? (
              <Text style={[styles.compactAnswer, { color: tone.accent }]}>{exp.answerLine}</Text>
            ) : null}
          </View>
        ) : null}
        <Text style={[styles.compactHook, { color: tone.accent }]}>
          <Text style={styles.bold}>Remember: </Text>
          {exp.memoryHook}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.card, { backgroundColor: tone.bg, borderColor: tone.divider }]}>
      {/* Calm Header */}
      <View style={styles.headRow}>
        {!hideImage ? (
          <ConceptThumb
            topicId={topicId}
            trapTag={trapTag}
            subtopic={subtopic}
            cardId={cardId}
            questionKey={questionKey}
            prompt={prompt}
            size={46}
            conceptKeyOverride={conceptKey}
          />
        ) : (
          <View style={[styles.iconWrap, { backgroundColor: tone.soft }]}>
            <Lightbulb size={18} color={tone.accent} strokeWidth={2.2} />
          </View>
        )}
        <View style={styles.headTextWrap}>
          <Text style={[styles.headline, { color: tone.accent }]}>{exp.headline}</Text>
          <Text style={styles.metaLine}>
            {CONCEPT_LABELS[conceptKey]}
            {exp.sourceLabel ? ` · ${exp.sourceLabel}` : ''}
          </Text>
        </View>
      </View>

      {/* Plain-English Idea */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>
          {mode === 'guide' ? 'Simple idea' : 'What is happening'}
        </Text>
        <Text style={styles.bodyText}>{exp.plainEnglish}</Text>
      </View>

      {/* Easy Example (in topic guide mode) */}
      {exp.example && !hideExample ? (
        <View style={[styles.softBand, { backgroundColor: tone.tint }]}>
          <Text style={[styles.bandTitle, { color: tone.accent }]}>Easy example</Text>
          <Text style={styles.exampleSetup}>{exp.example.setup}</Text>
          <Text style={styles.exampleCalc}>{exp.example.calc}</Text>
          <Text style={[styles.exampleResult, { color: tone.accent }]}>{exp.example.result}</Text>
        </View>
      ) : null}

      {/* Detailed Step-by-Step */}
      {exp.steps.length > 0 ? (
        <View style={[styles.section, styles.sectionDivider, { borderTopColor: tone.divider }]}>
          <Text style={styles.sectionLabel}>
            {mode === 'guide' ? 'Key points' : 'Step-by-step solution'}
          </Text>
          <View style={styles.stepsList}>
            {exp.steps.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <View style={[styles.stepNum, { backgroundColor: tone.soft }]}>
                  <Text style={[styles.stepNumTxt, { color: tone.accent }]}>{i + 1}</Text>
                </View>
                <Text style={styles.stepTxt}>{step}</Text>
              </View>
            ))}
          </View>
          {exp.answerLine ? (
            <View style={[styles.answerPill, { backgroundColor: tone.soft }]}>
              <CheckCircle2 size={15} color={tone.accent} strokeWidth={2.4} />
              <Text style={[styles.answerPillTxt, { color: tone.accent }]}>{exp.answerLine}</Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* Quick Sanity Check */}
      {exp.quickCheck ? (
        <Text style={styles.quickCheckTxt}>
          <Text style={styles.quickCheckLabel}>Quick check: </Text>
          {exp.quickCheck}
        </Text>
      ) : null}

      {/* Fast Shortcut */}
      {exp.shortcut ? (
        <View style={[styles.noteBand, { backgroundColor: '#F0F6FC' }]}>
          <Zap size={15} color={Colors.navyMid} strokeWidth={2.2} style={styles.noteIcon} />
          <Text style={styles.noteTxt}>
            <Text style={[styles.bold, { color: Colors.navyDeep }]}>Fast shortcut: </Text>
            {exp.shortcut}
          </Text>
        </View>
      ) : null}

      {/* Common Mistake Warning */}
      {exp.commonMistake ? (
        <View style={[styles.noteBand, { backgroundColor: '#FEF6F6' }]}>
          <AlertCircle size={15} color="#B91C1C" strokeWidth={2.2} style={styles.noteIcon} />
          <Text style={[styles.noteTxt, { color: '#7F1D1D' }]}>
            <Text style={[styles.bold, { color: '#991B1B' }]}>Common mistake: </Text>
            {exp.commonMistake}
          </Text>
        </View>
      ) : null}

      {/* Takeaway Memory Line */}
      <View style={[styles.hookRow, { backgroundColor: tone.soft }]}>
        <Bookmark size={14} color={tone.accent} strokeWidth={2.2} style={styles.noteIcon} />
        <Text style={[styles.hookTxt, { color: tone.accent }]}>
          <Text style={styles.bold}>Remember: </Text>
          {exp.memoryHook}
        </Text>
      </View>
    </View>
  );
}

export default React.memo(SimpleExplanationCard);

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
    gap: 2,
  },
  bold: {
    fontWeight: '700',
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 14,
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headTextWrap: {
    flex: 1,
    gap: 2,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headline: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 21,
  },
  metaLine: {
    color: Colors.slateDim,
    fontSize: 12.5,
    fontWeight: '500',
  },
  section: {
    gap: 6,
  },
  sectionDivider: {
    borderTopWidth: 1,
    paddingTop: 12,
  },
  sectionLabel: {
    color: Colors.slateDim,
    fontSize: 12,
    fontWeight: '700',
  },
  bodyText: {
    color: Colors.slateText,
    fontSize: 14.5,
    fontWeight: '400',
    lineHeight: 22,
  },
  softBand: {
    borderRadius: 12,
    padding: 12,
    gap: 5,
  },
  bandTitle: {
    fontSize: 12,
    fontWeight: '700',
  },
  exampleSetup: {
    color: Colors.navyDeep,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  exampleCalc: {
    color: Colors.slateMuted,
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 20,
  },
  exampleResult: {
    fontSize: 13.5,
    fontWeight: '700',
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  stepsList: {
    gap: 10,
    marginTop: 2,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stepNum: {
    width: 24,
    height: 24,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNumTxt: {
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  stepTxt: {
    flex: 1,
    color: Colors.slateText,
    fontSize: 14.5,
    fontWeight: '400',
    lineHeight: 22,
  },
  answerPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: Radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 6,
  },
  answerPillTxt: {
    fontSize: 14,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  quickCheckTxt: {
    color: Colors.slateMuted,
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 20,
    marginTop: -4,
  },
  quickCheckLabel: {
    color: Colors.slateText,
    fontWeight: '700',
  },
  noteBand: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  noteIcon: {
    marginTop: 2,
  },
  noteTxt: {
    flex: 1,
    color: Colors.slateText,
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 20,
  },
  hookRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  hookTxt: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '500',
    lineHeight: 20,
  },
  compactBox: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 13,
    gap: 10,
  },
  compactTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  compactTopic: {
    fontSize: 12,
    fontWeight: '700',
  },
  compactBody: {
    color: Colors.slateText,
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 20,
  },
  compactStepTxt: {
    color: Colors.slateText,
    fontSize: 13.5,
    fontWeight: '400',
    lineHeight: 20,
  },
  compactStepNum: {
    fontWeight: '700',
  },
  compactAnswer: {
    fontSize: 13.5,
    fontWeight: '800',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  compactHook: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 19,
  },
});
