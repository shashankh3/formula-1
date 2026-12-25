import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import {
  CircleDot,
  Compass,
  GitMerge,
  Layers,
  PieChart,
  Sigma,
} from 'lucide-react-native';
import { Colors, Radii } from '../theme/colors';

export type LabMode = 'pie' | 'quadratic' | 'alligation' | 'venn' | 'seating' | 'syllog';

const LAB_TITLES: Record<LabMode, string> = {
  pie: 'Interactive DI Pie Angle Lab',
  quadratic: 'Interactive Quadratic Sign Lab',
  alligation: 'Interactive Alligation Criss-Cross Lab',
  venn: 'Interactive 3-Set Venn Diagram Lab',
  seating: 'Interactive Circular Seating Lab',
  syllog: 'Interactive Syllogism Euler Lab',
};

const PIE_ANGLES = [18, 36, 54, 72, 108, 126, 144];
const PIE_TOTALS = [1800, 2500, 3600];

const ALLIG_LOWS = [20, 30, 40];
const ALLIG_HIGHS = [60, 70, 80];

type SyllogMode = 'only_few' | 'only' | 'some' | 'all' | 'no';

const SYLLOG_INFO: Record<
  SyllogMode,
  { title: string; definite: string; trap: string; color: string; bg: string }
> = {
  only_few: {
    title: 'Only a few A are B',
    definite: '✓ Some A are B   AND   ✓ Some A are NOT B',
    trap: '“All A can be B” is FALSE • “All B can be A” is TRUE!',
    color: Colors.crimson,
    bg: Colors.crimsonLight,
  },
  only: {
    title: 'Only A are B',
    definite: '✓ All B are A  (B is exclusive inside A)',
    trap: 'B CANNOT touch any third circle C — not even in possibility!',
    color: '#92400E',
    bg: Colors.reserveGoldLight,
  },
  some: {
    title: 'Some A are B',
    definite: '✓ Some A are B  &  Some B are A',
    trap: 'Possibility “All A are B” & “No A is B”? Only All is possible!',
    color: Colors.navyMid,
    bg: Colors.navyTint,
  },
  all: {
    title: 'All A are B',
    definite: '✓ Every A lies inside B  (Some B are A)',
    trap: 'Reverse “All B are A” is only a POSSIBILITY, not definite!',
    color: Colors.emerald,
    bg: Colors.emeraldLight,
  },
  no: {
    title: 'No A is B',
    definite: '✓ Complete separation  (No B is A)',
    trap: 'Neither “Some A are B” nor any overlap possibility holds.',
    color: Colors.navyDeep,
    bg: '#E2E8F0',
  },
};

type VennFilter = 'only_a' | 'exact_two' | 'at_least_two' | 'all_three' | 'none';

const VENN_INFO: Record<VennFilter, { label: string; formula: string; note: string }> = {
  only_a: {
    label: 'Only A',
    formula: 'n(A) − n(A∩B) − n(A∩C) + n(A∩B∩C)',
    note: 'Exclusive top circle region (no overlap with B or C).',
  },
  exact_two: {
    label: 'Exactly Two',
    formula: 'Σ(pairs) − 3 × n(A∩B∩C)',
    note: 'Three petal intersections — excludes the center trio!',
  },
  at_least_two: {
    label: 'At Least Two',
    formula: 'Σ(pairs) − 2 × n(A∩B∩C)',
    note: 'Exactly Two petals PLUS the center All Three core.',
  },
  all_three: {
    label: 'All Three',
    formula: 'n(A∩B∩C)',
    note: 'Central triple intersection counted 3× in raw sum.',
  },
  none: {
    label: 'None (Outside)',
    formula: 'Total − n(A∪B∪C)',
    note: 'Always check if Total = Union + None in DI caselets!',
  },
};

const SEAT_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArcSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function rootSignInfo(bSign: '+' | '-', cSign: '+' | '-') {
  if (bSign === '+' && cSign === '+') {
    return { label: '(− , −)', tag: 'both_neg' as const };
  }
  if (bSign === '-' && cSign === '+') {
    return { label: '(+ , +)', tag: 'both_pos' as const };
  }
  if (bSign === '+' && cSign === '-') {
    return { label: '(− big, + small)', tag: 'mixed' as const };
  }
  return { label: '(+ big, − small)', tag: 'mixed' as const };
}

function compareQuadraticSigns(
  xSign: 'both_neg' | 'both_pos' | 'mixed',
  ySign: 'both_neg' | 'both_pos' | 'mixed'
) {
  if (xSign === 'both_pos' && ySign === 'both_neg') {
    return {
      verdict: 'INSTANT: x > y',
      color: Colors.emerald,
      bg: Colors.emeraldLight,
      reason: 'Every positive root beats every negative root — zero factoring needed!',
    };
  }
  if (xSign === 'both_neg' && ySign === 'both_pos') {
    return {
      verdict: 'INSTANT: x < y',
      color: Colors.navyMid,
      bg: Colors.navyTint,
      reason: 'Both x roots are negative while both y roots are positive.',
    };
  }
  if (xSign === 'mixed' && ySign === 'mixed') {
    return {
      verdict: 'INSTANT: CND (No Relation)',
      color: Colors.crimson,
      bg: Colors.crimsonLight,
      reason: 'Both equations have c < 0 (one + and one − root each) → ranges always cross!',
    };
  }
  return {
    verdict: 'Factor to Compare Exact Roots',
    color: Colors.reserveGold,
    bg: Colors.reserveGoldLight,
    reason: 'Signs overlap — factor quickly (and remember leading coefficient "a"!).',
  };
}

function InteractiveDILab({ singleLab }: { singleLab?: LabMode }) {
  const [tab, setTab] = useState<LabMode>(singleLab ?? 'pie');
  const activeTab = singleLab ?? tab;

  // Pie Chart Lab
  const [angle, setAngle] = useState(72);
  const [totalCr, setTotalCr] = useState(2500);

  // Quadratic Sign Checker
  const [xb, setXb] = useState<'+' | '-'>('-');
  const [xc, setXc] = useState<'+' | '-'>('+');
  const [yb, setYb] = useState<'+' | '-'>('+');
  const [yc, setYc] = useState<'+' | '-'>('+');

  // Alligation Criss-Cross Simulator
  const [lowVal, setLowVal] = useState(40);
  const [highVal, setHighVal] = useState(60);
  const [meanOffsetPct, setMeanOffsetPct] = useState(30); // 20, 30, 50, 70 % from low to high

  // Venn Lab
  const [vennFilter, setVennFilter] = useState<VennFilter>('exact_two');

  // Circular Seating Lab
  const [facingCenter, setFacingCenter] = useState(true);
  const [anchorSeat, setAnchorSeat] = useState(0); // A
  const [seatMove, setSeatMove] = useState<'2L' | '2R' | '1L' | '1R' | 'OPP'>('2L');

  // Syllogism Euler Visualizer
  const [syllogMode, setSyllogMode] = useState<SyllogMode>('only_few');

  const pct = Number(((angle / 360) * 100).toFixed(2));
  const valueCr = (angle / 360) * totalCr;
  const g = gcd(angle, 360);

  const xInfo = rootSignInfo(xb, xc);
  const yInfo = rootSignInfo(yb, yc);
  const quadVerdict = compareQuadraticSigns(xInfo.tag, yInfo.tag);

  const meanVal = Math.round(lowVal + ((highVal - lowVal) * meanOffsetPct) / 100);
  const dLeft = highVal - meanVal;
  const dRight = meanVal - lowVal;
  const ag = gcd(dLeft, dRight);
  const rLeft = dLeft / ag;
  const rRight = dRight / ag;
  const syllogMeta = SYLLOG_INFO[syllogMode];

  // Circular seating target calculation (clockwise index +1, anti-clockwise -1)
  // Facing center: Left = Clockwise (+1), Right = Anti-clockwise (-1)
  // Facing outside: Left = Anti-clockwise (-1), Right = Clockwise (+1)
  const stepDir =
    seatMove === 'OPP'
      ? 4
      : (() => {
          const isLeft = seatMove.endsWith('L');
          const steps = seatMove.startsWith('2') ? 2 : 1;
          const cwSign = facingCenter ? (isLeft ? 1 : -1) : isLeft ? -1 : 1;
          return cwSign * steps;
        })();
  const targetSeat = (anchorSeat + stepDir + 8) % 8;

  const pickTab = (m: LabMode) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setTab(m);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerBlock}>
        <Text style={styles.heading}>
          {singleLab ? LAB_TITLES[singleLab] : 'Quant & Reasoning Visual Labs (6)'}
        </Text>
        {!singleLab ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabSwitch}>
            {(
              [
                { id: 'pie', label: 'DI Pie', Icon: PieChart },
                { id: 'quadratic', label: 'Sign Q', Icon: Sigma },
                { id: 'alligation', label: 'Allig.', Icon: GitMerge },
                { id: 'venn', label: 'Venn 3', Icon: CircleDot },
                { id: 'seating', label: 'Seats', Icon: Compass },
                { id: 'syllog', label: 'Syllog', Icon: Layers },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <Pressable
                  key={id}
                  onPress={() => pickTab(id)}
                  style={[styles.tabPill, active && styles.tabPillActive]}
                >
                  <Icon size={12} color={active ? Colors.reserveGoldBright : Colors.slateMuted} strokeWidth={2.4} />
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        ) : null}
      </View>

      {activeTab === 'pie' ? (
        <View style={styles.labBody}>
          <View style={styles.pieRow}>
            <Svg width={132} height={132}>
              <Circle cx={66} cy={66} r={54} fill="#E2E8F0" />
              <Path d={describeArcSlice(66, 66, 54, 0, angle)} fill={Colors.navyMid} />
              <Path d={describeArcSlice(66, 66, 54, angle, Math.min(359.9, angle + 2))} fill={Colors.reserveGoldBright} />
              <Circle cx={66} cy={66} r={28} fill="#FFFFFF" />
              <SvgText x={66} y={64} fontSize="14" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                {angle}°
              </SvgText>
              <SvgText x={66} y={78} fontSize="10" fontWeight="bold" fill={Colors.emerald} textAnchor="middle">
                {pct}%
              </SvgText>
            </Svg>

            <View style={styles.pieStats}>
              <View style={styles.statLine}>
                <Text style={styles.statKey}>FRACTION</Text>
                <Text style={styles.statVal}>{angle / g}/{360 / g}</Text>
              </View>
              <View style={styles.statLine}>
                <Text style={styles.statKey}>PERCENT</Text>
                <Text style={[styles.statVal, { color: Colors.emerald }]}>{pct}%</Text>
              </View>
              <View style={styles.statLine}>
                <Text style={styles.statKey}>VALUE</Text>
                <Text style={[styles.statVal, { color: Colors.navyDeep }]}>
                  ₹{Number.isInteger(valueCr) ? valueCr.toLocaleString('en-IN') : valueCr.toFixed(1)} Cr
                </Text>
              </View>
              <Text style={styles.microHint}>Rule: 1% = 3.6° • 18° = 5%</Text>
            </View>
          </View>
          <Text style={styles.ctrlLabel}>ANGLE</Text>
          <View style={styles.chipWrap}>
            {PIE_ANGLES.map((a) => (
              <Pressable key={a} onPress={() => setAngle(a)} style={[styles.chip, angle === a && styles.chipActive]}>
                <Text style={[styles.chipText, angle === a && styles.chipTextActive]}>{a}°</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.ctrlLabel}>TOTAL POOL</Text>
          <View style={styles.chipWrap}>
            {PIE_TOTALS.map((t) => (
              <Pressable key={t} onPress={() => setTotalCr(t)} style={[styles.chip, totalCr === t && styles.chipActive]}>
                <Text style={[styles.chipText, totalCr === t && styles.chipTextActive]}>
                  ₹{t.toLocaleString('en-IN')} Cr
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : null}

      {activeTab === 'quadratic' ? (
        <View style={styles.labBody}>
          <View style={styles.eqGrid}>
            <View style={styles.eqBox}>
              <Text style={styles.eqHeading}>EQUATION I (x)</Text>
              <View style={styles.eqFormulaRow}>
                <Text style={styles.eqTxt}>x²</Text>
                <Pressable onPress={() => setXb((s) => (s === '+' ? '-' : '+'))} style={styles.signBtn}>
                  <Text style={styles.signBtnTxt}>{xb}</Text>
                </Pressable>
                <Text style={styles.eqTxt}>bx</Text>
                <Pressable onPress={() => setXc((s) => (s === '+' ? '-' : '+'))} style={styles.signBtn}>
                  <Text style={styles.signBtnTxt}>{xc}</Text>
                </Pressable>
                <Text style={styles.eqTxt}>c = 0</Text>
              </View>
              <Text style={styles.rootResult}>{xInfo.label}</Text>
            </View>
            <View style={styles.eqBox}>
              <Text style={styles.eqHeading}>EQUATION II (y)</Text>
              <View style={styles.eqFormulaRow}>
                <Text style={styles.eqTxt}>y²</Text>
                <Pressable onPress={() => setYb((s) => (s === '+' ? '-' : '+'))} style={styles.signBtn}>
                  <Text style={styles.signBtnTxt}>{yb}</Text>
                </Pressable>
                <Text style={styles.eqTxt}>by</Text>
                <Pressable onPress={() => setYc((s) => (s === '+' ? '-' : '+'))} style={styles.signBtn}>
                  <Text style={styles.signBtnTxt}>{yc}</Text>
                </Pressable>
                <Text style={styles.eqTxt}>c = 0</Text>
              </View>
              <Text style={styles.rootResult}>{yInfo.label}</Text>
            </View>
          </View>
          <View style={[styles.verdictBox, { backgroundColor: quadVerdict.bg }]}>
            <Text style={[styles.verdictTitle, { color: quadVerdict.color }]}>{quadVerdict.verdict}</Text>
            <Text style={styles.verdictReason}>{quadVerdict.reason}</Text>
          </View>
        </View>
      ) : null}

      {activeTab === 'alligation' ? (
        <View style={styles.labBody}>
          <Svg width="100%" height={116} viewBox="0 0 320 116">
            <Rect x={24} y={8} width={78} height={28} rx={8} fill={Colors.navyMid} />
            <SvgText x={63} y={26} fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              ₹{lowVal}
            </SvgText>
            <Rect x={218} y={8} width={78} height={28} rx={8} fill={Colors.navyDeep} />
            <SvgText x={257} y={26} fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              ₹{highVal}
            </SvgText>
            <Line x1={102} y1={22} x2={218} y2={82} stroke={Colors.emerald} strokeWidth={2.6} />
            <Line x1={218} y1={22} x2={102} y2={82} stroke={Colors.reserveGold} strokeWidth={2.6} />
            <Circle cx={160} cy={52} r={22} fill={Colors.reserveGoldLight} stroke={Colors.reserveGold} strokeWidth={2.2} />
            <SvgText x={160} y={56} fontSize="12" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
              ₹{meanVal}
            </SvgText>
            <Rect x={24} y={76} width={78} height={30} rx={8} fill="#FEF3C7" stroke={Colors.reserveGoldBorder} />
            <SvgText x={63} y={95} fontSize="11.5" fontWeight="bold" fill="#92400E" textAnchor="middle">
              {dLeft} ({rLeft})
            </SvgText>
            <SvgText x={160} y={97} fontSize="13" fontWeight="bold" fill={Colors.slateMuted} textAnchor="middle">
              :
            </SvgText>
            <Rect x={218} y={76} width={78} height={30} rx={8} fill={Colors.emeraldLight} stroke={Colors.emeraldBorder} />
            <SvgText x={257} y={95} fontSize="11.5" fontWeight="bold" fill="#065F46" textAnchor="middle">
              {dRight} ({rRight})
            </SvgText>
          </Svg>
          <View style={styles.twoColRow}>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={styles.ctrlLabel}>LOW PRICE (₹)</Text>
              <View style={styles.chipWrap}>
                {ALLIG_LOWS.map((v) => (
                  <Pressable key={v} onPress={() => setLowVal(v)} style={[styles.chip, lowVal === v && styles.chipActive]}>
                    <Text style={[styles.chipText, lowVal === v && styles.chipTextActive]}>₹{v}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <Text style={styles.ctrlLabel}>HIGH PRICE (₹)</Text>
              <View style={styles.chipWrap}>
                {ALLIG_HIGHS.map((v) => (
                  <Pressable key={v} onPress={() => setHighVal(v)} style={[styles.chip, highVal === v && styles.chipActive]}>
                    <Text style={[styles.chipText, highVal === v && styles.chipTextActive]}>₹{v}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
          <Text style={styles.ctrlLabel}>TARGET MEAN MIX (₹{meanVal})</Text>
          <View style={styles.chipWrap}>
            {([20, 30, 50, 70, 80] as const).map((p) => {
              const mv = Math.round(lowVal + ((highVal - lowVal) * p) / 100);
              return (
                <Pressable key={p} onPress={() => setMeanOffsetPct(p)} style={[styles.chip, meanOffsetPct === p && styles.chipActive]}>
                  <Text style={[styles.chipText, meanOffsetPct === p && styles.chipTextActive]}>₹{mv}</Text>
                </Pressable>
              );
            })}
          </View>
          <View style={[styles.verdictBox, { backgroundColor: Colors.emeraldLight }]}>
            <Text style={[styles.verdictTitle, { color: '#065F46' }]}>
              Mix Ratio = {rLeft} : {rRight}  (Low : High)
            </Text>
            <Text style={styles.verdictReason}>
              {dLeft > dRight
                ? `Low price sits closer to Mean ₹${meanVal} → gets the larger share! Subtract diagonally.`
                : dLeft < dRight
                ? `High price sits closer to Mean ₹${meanVal} → gets the larger share! Subtract diagonally.`
                : `Mean ₹${meanVal} sits exactly halfway → equal 1 : 1 share! Subtract diagonally.`}
            </Text>
          </View>
        </View>
      ) : null}

      {activeTab === 'venn' ? (
        <View style={styles.labBody}>
          <View style={{ alignItems: 'center' }}>
            <Svg width={240} height={174} viewBox="0 0 240 174">
              <Defs />
              <Rect
                x={6}
                y={6}
                width={228}
                height={162}
                rx={14}
                fill={vennFilter === 'none' ? 'rgba(212,148,0,0.18)' : '#F8FAFC'}
                stroke={vennFilter === 'none' ? Colors.reserveGold : '#CBD5E1'}
                strokeWidth={vennFilter === 'none' ? 2 : 1.2}
              />
              {/* 3 circles: A top, B bottom-left, C bottom-right */}
              <Circle
                cx={120}
                cy={68}
                r={46}
                fill={vennFilter === 'only_a' ? 'rgba(14,159,110,0.30)' : 'rgba(19,62,115,0.10)'}
                stroke={Colors.navyDeep}
                strokeWidth={1.8}
              />
              <Circle
                cx={88}
                cy={114}
                r={46}
                fill={vennFilter === 'only_a' ? '#FFFFFF' : 'rgba(19,62,115,0.10)'}
                stroke={Colors.navyMid}
                strokeWidth={1.8}
              />
              <Circle
                cx={152}
                cy={114}
                r={46}
                fill={vennFilter === 'only_a' ? '#FFFFFF' : 'rgba(19,62,115,0.10)'}
                stroke={Colors.emerald}
                strokeWidth={1.8}
              />
              {/* Highlight markers for selected regions */}
              {vennFilter === 'exact_two' || vennFilter === 'at_least_two' ? (
                <>
                  <Circle cx={99} cy={88} r={9} fill={Colors.reserveGoldBright} opacity={0.9} />
                  <Circle cx={141} cy={88} r={9} fill={Colors.reserveGoldBright} opacity={0.9} />
                  <Circle cx={120} cy={126} r={9} fill={Colors.reserveGoldBright} opacity={0.9} />
                </>
              ) : null}
              {vennFilter === 'all_three' || vennFilter === 'at_least_two' ? (
                <Circle cx={120} cy={100} r={11} fill={Colors.emerald} stroke="#FFFFFF" strokeWidth={2} />
              ) : null}
              <SvgText x={120} y={42} fontSize="11" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">A</SvgText>
              <SvgText x={62} y={128} fontSize="11" fontWeight="bold" fill={Colors.navyMid} textAnchor="middle">B</SvgText>
              <SvgText x={178} y={128} fontSize="11" fontWeight="bold" fill={Colors.emerald} textAnchor="middle">C</SvgText>
              <SvgText x={22} y={24} fontSize="9.5" fontWeight="bold" fill={Colors.slateDim}>Total U</SvgText>
            </Svg>
          </View>
          <View style={styles.chipWrap}>
            {(Object.keys(VENN_INFO) as VennFilter[]).map((key) => (
              <Pressable
                key={key}
                onPress={() => setVennFilter(key)}
                style={[styles.chip, vennFilter === key && styles.chipActive]}
              >
                <Text style={[styles.chipText, vennFilter === key && styles.chipTextActive]}>
                  {VENN_INFO[key].label}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={[styles.verdictBox, { backgroundColor: Colors.navyTint }]}>
            <Text style={[styles.verdictTitle, { color: Colors.navyDeep }]}>
              {VENN_INFO[vennFilter].formula}
            </Text>
            <Text style={styles.verdictReason}>{VENN_INFO[vennFilter].note}</Text>
          </View>
        </View>
      ) : null}

      {activeTab === 'seating' ? (
        <View style={styles.labBody}>
          <View style={{ alignItems: 'center' }}>
            <Svg width={212} height={212} viewBox="0 0 212 212">
              <Circle cx={106} cy={106} r={66} fill="#F1F5F9" stroke={Colors.navyBorder} strokeWidth={2} />
              <SvgText x={106} y={103} fontSize="9.5" fontWeight="bold" fill={Colors.slateMuted} textAnchor="middle">
                {facingCenter ? 'FACING IN' : 'FACING OUT'}
              </SvgText>
              <SvgText x={106} y={116} fontSize="8.5" fontWeight="bold" fill={Colors.navyMid} textAnchor="middle">
                {facingCenter ? 'L = CW • R = CCW' : 'L = CCW • R = CW'}
              </SvgText>
              {SEAT_LABELS.map((lbl, idx) => {
                const ang = idx * 45;
                const pos = polarToCartesian(106, 106, 82, ang);
                const isAnchor = idx === anchorSeat;
                const isTarget = idx === targetSeat;
                const fill = isAnchor ? Colors.navyDeep : isTarget ? Colors.emerald : '#FFFFFF';
                const stroke = isAnchor ? Colors.reserveGoldBright : isTarget ? Colors.emerald : Colors.navyBorder;
                const txtColor = isAnchor || isTarget ? '#FFFFFF' : Colors.navyDeep;
                return (
                  <React.Fragment key={lbl}>
                    <Circle
                      cx={pos.x}
                      cy={pos.y}
                      r={14}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={2}
                      onPress={() => setAnchorSeat(idx)}
                    />
                    <SvgText
                      x={pos.x}
                      y={pos.y + 4}
                      fontSize="11"
                      fontWeight="bold"
                      fill={txtColor}
                      textAnchor="middle"
                      onPress={() => setAnchorSeat(idx)}
                    >
                      {lbl}
                    </SvgText>
                  </React.Fragment>
                );
              })}
            </Svg>
          </View>
          <View style={styles.chipWrap}>
            <Pressable
              onPress={() => setFacingCenter(true)}
              style={[styles.chip, facingCenter && styles.chipActive]}
            >
              <Text style={[styles.chipText, facingCenter && styles.chipTextActive]}>Facing Center</Text>
            </Pressable>
            <Pressable
              onPress={() => setFacingCenter(false)}
              style={[styles.chip, !facingCenter && styles.chipActive]}
            >
              <Text style={[styles.chipText, !facingCenter && styles.chipTextActive]}>Facing Outside</Text>
            </Pressable>
          </View>
          <View style={styles.chipWrap}>
            {(['2L', '1L', '1R', '2R', 'OPP'] as const).map((mv) => (
              <Pressable key={mv} onPress={() => setSeatMove(mv)} style={[styles.chip, seatMove === mv && styles.chipActive]}>
                <Text style={[styles.chipText, seatMove === mv && styles.chipTextActive]}>
                  {mv === '2L' ? '2nd Left' : mv === '1L' ? '1st Left' : mv === '1R' ? '1st Right' : mv === '2R' ? '2nd Right' : 'Opposite'}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={[styles.verdictBox, { backgroundColor: Colors.emeraldLight }]}>
            <Text style={[styles.verdictTitle, { color: Colors.emerald }]}>
              From {SEAT_LABELS[anchorSeat]} → {SEAT_LABELS[targetSeat]}
            </Text>
            <Text style={styles.verdictReason}>
              Tap any seat around the circle to switch anchor. Green marks the exact answer seat.
            </Text>
          </View>
        </View>
      ) : null}

      {activeTab === 'syllog' ? (
        <View style={styles.labBody}>
          <View style={{ alignItems: 'center' }}>
            <Svg width={260} height={126} viewBox="0 0 260 126">
              {syllogMode === 'no' ? (
                <>
                  <Circle cx={72} cy={63} r={42} fill="rgba(19,62,115,0.16)" stroke={Colors.navyDeep} strokeWidth={2.2} />
                  <Circle cx={188} cy={63} r={42} fill="rgba(14,159,110,0.16)" stroke={Colors.emerald} strokeWidth={2.2} />
                  <Line x1={114} y1={63} x2={146} y2={63} stroke={Colors.crimson} strokeWidth={2.4} />
                  <SvgText x={130} y={55} fontSize="14" fontWeight="bold" fill={Colors.crimson} textAnchor="middle">✕</SvgText>
                  <SvgText x={72} y={67} fontSize="13" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">A</SvgText>
                  <SvgText x={188} y={67} fontSize="13" fontWeight="bold" fill="#065F46" textAnchor="middle">B</SvgText>
                </>
              ) : syllogMode === 'all' || syllogMode === 'only' ? (
                <>
                  <Circle cx={130} cy={63} r={52} fill="rgba(19,62,115,0.14)" stroke={Colors.navyDeep} strokeWidth={2.2} />
                  <Circle cx={130} cy={67} r={26} fill={syllogMode === 'only' ? 'rgba(212,148,0,0.28)' : 'rgba(14,159,110,0.25)'} stroke={syllogMode === 'only' ? Colors.reserveGold : Colors.emerald} strokeWidth={2.2} />
                  <SvgText x={130} y={29} fontSize="11" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                    {syllogMode === 'only' ? 'A (outer)' : 'B (outer)'}
                  </SvgText>
                  <SvgText x={130} y={71} fontSize="12" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                    {syllogMode === 'only' ? 'B* locked' : 'A'}
                  </SvgText>
                </>
              ) : (
                <>
                  <Circle cx={102} cy={63} r={44} fill="rgba(19,62,115,0.16)" stroke={Colors.navyDeep} strokeWidth={2.2} />
                  <Circle cx={158} cy={63} r={44} fill="rgba(14,159,110,0.18)" stroke={Colors.emerald} strokeWidth={2.2} />
                  <SvgText x={82} y={67} fontSize="12" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">A</SvgText>
                  <SvgText x={130} y={67} fontSize="10" fontWeight="bold" fill="#065F46" textAnchor="middle">A∩B</SvgText>
                  <SvgText x={178} y={67} fontSize="12" fontWeight="bold" fill="#065F46" textAnchor="middle">B</SvgText>
                  {syllogMode === 'only_few' ? (
                    <G>
                      <Line x1={74} y1={42} x2={108} y2={42} stroke={Colors.crimson} strokeWidth={2} strokeDasharray="3,2" />
                      <SvgText x={80} y={36} fontSize="11" fontWeight="bold" fill={Colors.crimson} textAnchor="middle">✕</SvgText>
                    </G>
                  ) : null}
                </>
              )}
            </Svg>
          </View>
          <View style={styles.chipWrap}>
            {(
              [
                { id: 'only_few', lbl: 'Only a Few' },
                { id: 'only', lbl: 'Only A are B' },
                { id: 'some', lbl: 'Some' },
                { id: 'all', lbl: 'All' },
                { id: 'no', lbl: 'No' },
              ] as const
            ).map((opt) => (
              <Pressable key={opt.id} onPress={() => setSyllogMode(opt.id)} style={[styles.chip, syllogMode === opt.id && styles.chipActive]}>
                <Text style={[styles.chipText, syllogMode === opt.id && styles.chipTextActive]}>{opt.lbl}</Text>
              </Pressable>
            ))}
          </View>
          <View style={[styles.verdictBox, { backgroundColor: syllogMeta.bg }]}>
            <Text style={[styles.verdictTitle, { color: syllogMeta.color }]}>{syllogMeta.definite}</Text>
            <Text style={styles.verdictReason}>{syllogMeta.trap}</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

export default React.memo(InteractiveDILab);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.lg,
    padding: 14,
    gap: 12,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  headerBlock: {
    gap: 8,
  },
  heading: {
    color: Colors.navyDeep,
    fontSize: 15,
    fontWeight: '900',
  },
  tabSwitch: {
    gap: 6,
  },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  tabPillActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  tabText: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '800',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  labBody: {
    gap: 10,
  },
  pieRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  pieStats: {
    flex: 1,
    gap: 6,
  },
  statLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.slateCanvas,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statKey: {
    color: Colors.slateDim,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  statVal: {
    color: Colors.slateText,
    fontSize: 13.5,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  ctrlLabel: {
    color: Colors.slateDim,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipActive: {
    backgroundColor: Colors.navyDeep,
    borderColor: Colors.navyDeep,
  },
  chipText: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  chipTextActive: {
    color: Colors.reserveGoldBright,
  },
  microHint: {
    color: Colors.slateDim,
    fontSize: 11,
    fontWeight: '600',
  },
  eqGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  eqBox: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 14,
    padding: 10,
    gap: 8,
    alignItems: 'center',
  },
  eqHeading: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  eqFormulaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eqTxt: {
    color: Colors.navyDeep,
    fontSize: 13,
    fontWeight: '900',
  },
  signBtn: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: Colors.navyDeep,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 19,
  },
  rootResult: {
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  verdictBox: {
    borderRadius: 12,
    padding: 12,
    gap: 3,
  },
  verdictTitle: {
    fontSize: 13.5,
    fontWeight: '900',
  },
  verdictReason: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16,
  },
  metricsTriple: {
    flexDirection: 'row',
    gap: 8,
  },
  miniStatCard: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  miniStatKey: {
    color: Colors.slateDim,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  miniStatVal: {
    color: Colors.navyDeep,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  miniStatSub: {
    color: Colors.slateDim,
    fontSize: 10,
    fontWeight: '700',
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 10,
  },
});
