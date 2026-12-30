import React, { useMemo } from 'react';
import { Platform, StyleProp, Text, TextStyle } from 'react-native';
import { splitMathRuns } from '../../../shared/examPromptParser';
import {
  normalizeReadableText,
  splitStatusTokens,
  splitStepLead,
} from '../../../shared/readableText';

interface Props {
  text: string;
  style?: StyleProp<TextStyle>;
  baseSize?: number;
  /** Bold a concise "Lead-in label:" prefix automatically for easy scanning. */
  highlightLead?: boolean;
  leadColor?: string;
  /** High-contrast colors for ✓ and ✗ indicators. */
  okColor?: string;
  noColor?: string;
  /** Set true on dark reading surfaces to keep overbar contrast crisp. */
  isDark?: boolean;
  /** Optional raw font weight override for lead-in text. */
  leadWeight?: TextStyle['fontWeight'];
}

function renderInlineMath(
  text: string,
  baseSize: number,
  okColor: string,
  noColor: string,
  isDark: boolean,
  keyPrefix: string
): React.ReactNode[] {
  const mathRuns = splitMathRuns(text);
  const scriptSize = Math.max(10, Math.round(baseSize * 0.72));
  const out: React.ReactNode[] = [];

  mathRuns.forEach((run, mIdx) => {
    const statusParts = splitStatusTokens(run.text);
    const scriptStyle: TextStyle | undefined =
      run.script === 'sup'
        ? Platform.OS === 'web'
          ? { fontSize: scriptSize, lineHeight: 0, textAlignVertical: 'top' }
          : { fontSize: scriptSize, lineHeight: Math.round(baseSize * 0.85) }
        : run.script === 'sub'
        ? Platform.OS === 'web'
          ? { fontSize: scriptSize, lineHeight: 0, textAlignVertical: 'bottom' }
          : { fontSize: scriptSize, lineHeight: Math.round(baseSize * 0.85) }
        : undefined;

    const nodes = statusParts.map((sp, sIdx) => {
      const k = `${keyPrefix}-${mIdx}-${sIdx}`;
      if (sp.kind === 'ok') {
        return (
          <Text key={k} style={{ color: okColor, fontWeight: '800' }}>
            {sp.text}
          </Text>
        );
      }
      if (sp.kind === 'no') {
        return (
          <Text key={k} style={{ color: noColor, fontWeight: '800' }}>
            {sp.text}
          </Text>
        );
      }
      if (!sp.text.includes('\u0305')) {
        return <React.Fragment key={k}>{sp.text}</React.Fragment>;
      }
      // Subtle emphasis for repeating-bar decimals (e.g. 0.35̅2̅) so they stay readable
      const ovParts: React.ReactNode[] = [];
      const re = /(?:[0-9A-Za-z]\u0305)+/g;
      let last = 0;
      let match: RegExpExecArray | null;
      let n = 0;
      while ((match = re.exec(sp.text)) !== null) {
        if (match.index > last) ovParts.push(sp.text.slice(last, match.index));
        const rawBar = match[0];
        ovParts.push(
          <Text
            key={`${k}-ov-${n++}`}
            style={{
              fontWeight: '700',
              backgroundColor: isDark ? 'rgba(103,232,249,0.2)' : 'rgba(14,116,144,0.11)',
              color: isDark ? '#A5F3FC' : '#0E4F63',
            }}
          >
            {rawBar}
          </Text>
        );
        last = match.index + rawBar.length;
      }
      if (last < sp.text.length) ovParts.push(sp.text.slice(last));
      return <React.Fragment key={k}>{ovParts}</React.Fragment>;
    });

    if (scriptStyle) {
      out.push(
        <Text key={`${keyPrefix}-scr-${mIdx}`} style={scriptStyle}>
          {nodes}
        </Text>
      );
    } else {
      out.push(<React.Fragment key={`${keyPrefix}-txt-${mIdx}`}>{nodes}</React.Fragment>);
    }
  });

  return out;
}

/**
 * Renders readable, enjoyable math prose on React Native (iOS, Android, Web):
 * - Normalizes fraction-percent display to match Dojo (16.67%, 14.29%)
 * - Highlights concise "Label:" step lead-ins for effortless scanning
 * - Styles exponents, subscripts, repeating bars, and ✓ / ✗ checkmarks cleanly
 */
function RichMathText({
  text,
  style,
  baseSize = 15.5,
  highlightLead = false,
  leadColor,
  okColor,
  noColor,
  isDark = false,
  leadWeight = '800',
}: Props) {
  const normalized = useMemo(() => normalizeReadableText(text), [text]);
  const split = useMemo(
    () => (highlightLead ? splitStepLead(normalized) : { body: normalized }),
    [normalized, highlightLead]
  );

  const ok = okColor ?? (isDark ? '#86EFAC' : '#15803D');
  const no = noColor ?? (isDark ? '#FCA5A5' : '#B91C1C');

  return (
    <Text style={[{ fontVariant: ['tabular-nums'] }, style]}>
      {split.lead ? (
        <>
          <Text
            style={[
              { fontWeight: leadWeight },
              leadColor ? { color: leadColor } : undefined,
            ]}
          >
            {renderInlineMath(split.lead, baseSize, ok, no, isDark, 'lead')}:{' '}
          </Text>
          {renderInlineMath(split.body, baseSize, ok, no, isDark, 'body')}
        </>
      ) : (
        renderInlineMath(split.body, baseSize, ok, no, isDark, 'full')
      )}
    </Text>
  );
}

export default React.memo(RichMathText);
