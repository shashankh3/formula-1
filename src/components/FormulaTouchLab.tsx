import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { ArrowLeftRight, ArrowRight, ChevronDown, ChevronUp, FlaskConical } from 'lucide-react-native';
import { Colors, Radii } from '../theme/colors';

export type TouchLabKind = 'boats' | 'si-ci' | 'profit-loss';

interface Props {
  kind: TouchLabKind;
  defaultOpen?: boolean;
}

function fmt(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(2).replace(/\.?0+$/, '');
}

const RATE_PRESETS = [
  { label: '10% (1/10)', n: 10 },
  { label: '12.5% (1/8)', n: 8 },
  { label: '16.66% (1/6)', n: 6 },
  { label: '20% (1/5)', n: 5 },
];

const MARKUP_OPTIONS = [20, 25, 50, 60];
const DISCOUNT_OPTIONS = [10, 20, 25];
const WEIGHT_OPTIONS = [1000, 900, 800];

function FormulaTouchLab({ kind, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  // Boats state
  const [boat, setBoat] = useState(10);
  const [stream, setStream] = useState(2);

  // SI & CI state
  const [years, setYears] = useState<2 | 3>(3);
  const [rateN, setRateN] = useState(10);

  // Profit & Loss state
  const [markup, setMarkup] = useState(50);
  const [discount, setDiscount] = useState(20);
  const [weightGiven, setWeightGiven] = useState(1000);

  const toggleOpen = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setOpen((o) => !o);
  };

  // Boats derived values
  const safeStream = Math.min(stream, boat - 1);
  const downstream = boat + safeStream;
  const upstream = boat - safeStream;
  const avgSpeed = (boat * boat - safeStream * safeStream) / boat;

  // SI & CI derived values
  const principalUnits = years === 2 ? rateN * rateN : rateN * rateN * rateN;
  const yearSiUnits = years === 2 ? rateN : rateN * rateN;
  const totalSiUnits = years * yearSiUnits;
  const diffUnits = years === 2 ? 1 : 3 * rateN + 1;

  // Profit & Loss derived values
  const cp = 100;
  const mp = cp * (1 + markup / 100);
  const spNominal = mp * (1 - discount / 100);
  const netFactor = (spNominal / cp) * (1000 / weightGiven);
  const netPct = (netFactor - 1) * 100;
  const isGain = netPct >= 0;
  const nominalProfitPct = spNominal - cp;

  const title =
    kind === 'boats'
      ? 'Interactive Boat & River Lab'
      : kind === 'si-ci'
      ? 'Interactive SI vs CI Tree Lab'
      : 'Interactive CP → MP → SP Lab';

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={toggleOpen} activeOpacity={0.8} style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.iconPill}>
            <FlaskConical size={15} color={Colors.blueLip} strokeWidth={2.5} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>{title}</Text>
            {!open ? (
              <Text style={styles.headerSub}>Tap to test numbers visually</Text>
            ) : null}
          </View>
        </View>
        <View style={styles.togglePill}>
          <Text style={styles.toggleText}>{open ? 'HIDE' : 'OPEN'}</Text>
          {open ? (
            <ChevronUp size={14} color={Colors.blueLip} strokeWidth={2.6} />
          ) : (
            <ChevronDown size={14} color={Colors.blueLip} strokeWidth={2.6} />
          )}
        </View>
      </TouchableOpacity>

      {open ? (
        <View style={styles.body}>
          {kind === 'boats' && (
            <>
              <View style={styles.controlRow}>
                <View style={styles.stepperBox}>
                  <Text style={styles.stepperLabel}>BOAT (B)</Text>
                  <View style={styles.stepperControls}>
                    <TouchableOpacity
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setBoat((b) => {
                          const next = Math.max(4, b - 1);
                          setStream((s) => Math.min(s, next - 1));
                          return next;
                        });
                      }}
                      style={styles.stepBtn}
                    >
                      <Text style={styles.stepBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.stepValue}>{boat}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setBoat((b) => Math.min(24, b + 1));
                      }}
                      style={styles.stepBtn}
                    >
                      <Text style={styles.stepBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.stepperBox}>
                  <Text style={styles.stepperLabel}>STREAM (S)</Text>
                  <View style={styles.stepperControls}>
                    <TouchableOpacity
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setStream((s) => Math.max(1, s - 1));
                      }}
                      style={styles.stepBtn}
                    >
                      <Text style={styles.stepBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.stepValue}>{safeStream}</Text>
                    <TouchableOpacity
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setStream((s) => Math.min(boat - 1, s + 1));
                      }}
                      style={styles.stepBtn}
                    >
                      <Text style={styles.stepBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.laneStack}>
                <View style={[styles.laneRow, styles.laneDown]}>
                  <View style={styles.laneLeft}>
                    <ArrowRight size={15} color="#2E7D32" strokeWidth={2.8} />
                    <Text style={[styles.laneTitle, { color: '#2E7D32' }]}>Downstream (With River)</Text>
                  </View>
                  <Text style={[styles.laneValue, { color: '#2E7D32' }]}>
                    {boat} + {safeStream} = {downstream}
                  </Text>
                </View>

                <View style={[styles.laneRow, styles.laneUp]}>
                  <View style={styles.laneLeft}>
                    <ArrowLeftRight size={15} color="#C2410C" strokeWidth={2.6} />
                    <Text style={[styles.laneTitle, { color: '#C2410C' }]}>Upstream (Against)</Text>
                  </View>
                  <Text style={[styles.laneValue, { color: '#C2410C' }]}>
                    {boat} − {safeStream} = {upstream}
                  </Text>
                </View>
              </View>

              <View style={styles.proofRow}>
                <View style={[styles.proofChip, { backgroundColor: Colors.blueLight, borderColor: '#84D8FF' }]}>
                  <Text style={styles.proofLabel}>ADD → CANCEL S</Text>
                  <Text style={[styles.proofVal, { color: Colors.blueLip }]}>
                    B = ({downstream}+{upstream})/2 = {boat}
                  </Text>
                </View>
                <View style={[styles.proofChip, { backgroundColor: Colors.purpleLight, borderColor: '#E2B8FF' }]}>
                  <Text style={styles.proofLabel}>SUB → CANCEL B</Text>
                  <Text style={[styles.proofVal, { color: Colors.purpleDark }]}>
                    S = ({downstream}−{upstream})/2 = {safeStream}
                  </Text>
                </View>
              </View>

              <Text style={styles.footnote}>
                Round-Trip Avg = (B² − S²) / B = {fmt(avgSpeed)} km/h (always &lt; {boat})
              </Text>
            </>
          )}

          {kind === 'si-ci' && (
            <>
              <View style={styles.chipRow}>
                {([2, 3] as const).map((y) => {
                  const active = years === y;
                  return (
                    <TouchableOpacity
                      key={y}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setYears(y);
                      }}
                      style={[styles.miniPill, active && styles.miniPillActive]}
                    >
                      <Text style={[styles.miniPillText, active && styles.miniPillTextActive]}>
                        {y} Yrs
                      </Text>
                    </TouchableOpacity>
                  );
                })}
                {RATE_PRESETS.map((r) => {
                  const active = rateN === r.n;
                  return (
                    <TouchableOpacity
                      key={r.n}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        setRateN(r.n);
                      }}
                      style={[styles.miniPill, active && styles.miniPillActive]}
                    >
                      <Text style={[styles.miniPillText, active && styles.miniPillTextActive]}>
                        {r.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.treeBox}>
                <View style={styles.principalPill}>
                  <Text style={styles.principalText}>
                    Principal P = {rateN}{years === 2 ? '²' : '³'} = {principalUnits} units
                  </Text>
                </View>

                <View style={styles.proofRow}>
                  <View style={[styles.treeBranch, { backgroundColor: '#F3F4F6', borderColor: '#D1D5DB' }]}>
                    <Text style={styles.proofLabel}>SIMPLE INTEREST (SI)</Text>
                    <Text style={[styles.treeVal, { color: '#374151' }]}>
                      {years} × {yearSiUnits} = {totalSiUnits}u
                    </Text>
                  </View>

                  <View style={[styles.treeBranch, { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' }]}>
                    <Text style={[styles.proofLabel, { color: '#B45309' }]}>CI − SI DIFFERENCE</Text>
                    <Text style={[styles.treeVal, { color: '#92400E' }]}>
                      {years === 2 ? '1u' : `3(${rateN}) + 1 = ${diffUnits}u`}
                    </Text>
                  </View>
                </View>

                <Text style={styles.treeSummary}>
                  Ratio (CI − SI) : P = {diffUnits} : {principalUnits}  •  Total CI = {totalSiUnits + diffUnits}u
                </Text>
              </View>

              <View style={styles.proofRow}>
                <View style={[styles.proofChip, { backgroundColor: '#F7F7F7', borderColor: '#E5E5E5' }]}>
                  <Text style={styles.proofLabel}>SI DOUBLING (LINEAR)</Text>
                  <Text style={[styles.proofVal, { color: '#4B4B4B' }]}>2× in 5y → 4× in 15y</Text>
                </View>
                <View style={[styles.proofChip, { backgroundColor: Colors.greenLight, borderColor: '#88E23B' }]}>
                  <Text style={styles.proofLabel}>CI DOUBLING (POWER)</Text>
                  <Text style={[styles.proofVal, { color: Colors.greenLip }]}>2× in 5y → 4× in 10y</Text>
                </View>
              </View>
            </>
          )}

          {kind === 'profit-loss' && (
            <>
              <View style={styles.plControls}>
                <View style={styles.plGroup}>
                  <Text style={styles.stepperLabel}>MARKUP</Text>
                  <View style={styles.chipRow}>
                    {MARKUP_OPTIONS.map((m) => (
                      <TouchableOpacity
                        key={m}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                          setMarkup(m);
                        }}
                        style={[styles.miniPill, markup === m && styles.miniPillActive]}
                      >
                        <Text style={[styles.miniPillText, markup === m && styles.miniPillTextActive]}>
                          +{m}%
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.plGroup}>
                  <Text style={styles.stepperLabel}>DISC</Text>
                  <View style={styles.chipRow}>
                    {DISCOUNT_OPTIONS.map((d) => (
                      <TouchableOpacity
                        key={d}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                          setDiscount(d);
                        }}
                        style={[styles.miniPill, discount === d && styles.miniPillActive]}
                      >
                        <Text style={[styles.miniPillText, discount === d && styles.miniPillTextActive]}>
                          −{d}%
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={styles.plGroup}>
                  <Text style={styles.stepperLabel}>WEIGHT</Text>
                  <View style={styles.chipRow}>
                    {WEIGHT_OPTIONS.map((w) => (
                      <TouchableOpacity
                        key={w}
                        onPress={() => {
                          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                          setWeightGiven(w);
                        }}
                        style={[styles.miniPill, weightGiven === w && styles.miniPillActive]}
                      >
                        <Text style={[styles.miniPillText, weightGiven === w && styles.miniPillTextActive]}>
                          {w}g
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              <View style={styles.treeBox}>
                <View style={styles.bridgeRow}>
                  <View style={[styles.priceNode, { backgroundColor: Colors.blueLight, borderColor: '#84D8FF' }]}>
                    <Text style={[styles.nodeTag, { color: Colors.blueLip }]}>CP</Text>
                    <Text style={[styles.nodeVal, { color: Colors.blueDark }]}>₹{cp}</Text>
                  </View>

                  <View style={styles.arrowCol}>
                    <Text style={[styles.arrowStep, { color: Colors.greenLip }]}>+{markup}%</Text>
                    <ArrowRight size={14} color={Colors.greenFace} strokeWidth={2.6} />
                  </View>

                  <View style={[styles.priceNode, { backgroundColor: Colors.orangeLight, borderColor: '#FFD699' }]}>
                    <Text style={[styles.nodeTag, { color: Colors.orangeLip }]}>MP</Text>
                    <Text style={[styles.nodeVal, { color: '#C2410C' }]}>₹{fmt(mp)}</Text>
                  </View>

                  <View style={styles.arrowCol}>
                    <Text style={[styles.arrowStep, { color: Colors.redLip }]}>−{discount}%</Text>
                    <ArrowRight size={14} color={Colors.redFace} strokeWidth={2.6} />
                  </View>

                  <View
                    style={[
                      styles.priceNode,
                      {
                        backgroundColor: isGain ? Colors.greenLight : Colors.redLight,
                        borderColor: isGain ? '#88E23B' : '#FCA5A5',
                      },
                    ]}
                  >
                    <Text style={[styles.nodeTag, { color: isGain ? Colors.greenLip : Colors.redLip }]}>
                      {weightGiven < 1000 ? `SP (${weightGiven}g)` : 'SP'}
                    </Text>
                    <Text style={[styles.nodeVal, { color: isGain ? '#2E7D32' : Colors.redDark }]}>
                      ₹{fmt(spNominal)}
                    </Text>
                  </View>
                </View>

                <Text style={styles.treeSummary}>
                  CP / MP = (100 − {discount}) / (100 {nominalProfitPct >= 0 ? `+ ${fmt(nominalProfitPct)}` : `− ${fmt(Math.abs(nominalProfitPct))}`}) = {fmt(100 - discount)} / {fmt(100 + nominalProfitPct)}
                </Text>
              </View>

              <Text style={styles.footnote}>
                Net: {isGain ? `+${fmt(netPct)}% Profit` : `${fmt(netPct)}% Loss`}
                {weightGiven < 1000
                  ? ` (includes ×1000/${weightGiven} faulty weight!)`
                  : `  •  ${markup} − ${discount} − (${markup}×${discount})/100`}
              </Text>
            </>
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    backgroundColor: '#F8FBFF',
    borderWidth: 2,
    borderColor: '#DDF4FF',
    borderBottomWidth: 4,
    borderBottomColor: '#B8E4FF',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flex: 1,
  },
  iconPill: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: Colors.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#1899D6',
    fontWeight: '900',
    fontSize: 12.5,
  },
  headerSub: {
    color: '#777777',
    fontWeight: '600',
    fontSize: 11,
    marginTop: 1,
  },
  togglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    borderWidth: 1.5,
    borderColor: '#CBEBFF',
  },
  toggleText: {
    color: Colors.blueLip,
    fontWeight: '900',
    fontSize: 10,
  },
  body: {
    marginTop: 12,
    gap: 10,
  },
  controlRow: {
    flexDirection: 'row',
    gap: 8,
  },
  stepperBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 6,
    alignItems: 'center',
  },
  stepperLabel: {
    color: '#777777',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  stepperControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: {
    color: Colors.blueLip,
    fontWeight: '900',
    fontSize: 16,
    lineHeight: 19,
  },
  stepValue: {
    color: '#4B4B4B',
    fontWeight: '900',
    fontSize: 15,
    minWidth: 22,
    textAlign: 'center',
  },
  laneStack: {
    gap: 6,
  },
  laneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
  },
  laneDown: {
    backgroundColor: '#E8F9DB',
    borderColor: '#88E23B',
  },
  laneUp: {
    backgroundColor: '#FFF0DB',
    borderColor: '#FFD699',
  },
  laneLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  laneTitle: {
    fontSize: 12,
    fontWeight: '800',
  },
  laneValue: {
    fontSize: 13,
    fontWeight: '900',
  },
  treeBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    padding: 10,
    gap: 8,
  },
  principalPill: {
    alignSelf: 'center',
    backgroundColor: Colors.blueFace,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  principalText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 12,
  },
  treeBranch: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  treeVal: {
    fontSize: 12.5,
    fontWeight: '900',
    marginTop: 3,
    textAlign: 'center',
  },
  treeSummary: {
    color: '#4B4B4B',
    fontSize: 11.5,
    fontWeight: '800',
    textAlign: 'center',
  },
  bridgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  priceNode: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  nodeTag: {
    fontSize: 10,
    fontWeight: '900',
    textAlign: 'center',
  },
  nodeVal: {
    fontSize: 14,
    fontWeight: '900',
    marginTop: 2,
  },
  arrowCol: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  arrowStep: {
    fontSize: 9.5,
    fontWeight: '900',
    marginBottom: 1,
  },
  proofRow: {
    flexDirection: 'row',
    gap: 8,
  },
  proofChip: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  proofLabel: {
    color: '#777777',
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  proofVal: {
    fontSize: 11.5,
    fontWeight: '900',
    marginTop: 2,
    textAlign: 'center',
  },
  footnote: {
    color: '#555555',
    fontSize: 11.5,
    fontWeight: '800',
    textAlign: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  miniPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  miniPillActive: {
    backgroundColor: Colors.blueLight,
    borderColor: Colors.blueFace,
  },
  miniPillText: {
    color: '#777777',
    fontWeight: '800',
    fontSize: 11,
  },
  miniPillTextActive: {
    color: Colors.blueLip,
    fontWeight: '900',
  },
  plControls: {
    gap: 8,
  },
  plGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
});

export default React.memo(FormulaTouchLab);
