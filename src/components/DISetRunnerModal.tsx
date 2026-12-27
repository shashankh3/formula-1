import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Text as SvgText } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  SkipForward,
  X,
  XCircle,
} from 'lucide-react-native';
import { MultiQuestionDISet } from '../../shared/diSetsData';
import { shuffleMcqOptions } from '../../shared/optionShuffle';
import { AiQuestionContext } from '../../shared/types';
import { useGameActions } from '../context/GameContext';
import { useHabitActions } from '../context/HabitContext';
import { Colors, Radii } from '../theme/colors';
import AiCoachModal from './AiCoachModal';
import AiDeepExplainBox from './AiDeepExplainBox';
import ConceptVisualDiagram from './ConceptVisualDiagram';
import ExamQuestionSheet from './ExamQuestionSheet';
import SimpleExplanationCard from './SimpleExplanationCard';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArcSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const large = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y} Z`;
}

interface Props {
  diSet: MultiQuestionDISet | null;
  onClose: () => void;
}

const ElapsedClock = React.memo(function ElapsedClock({
  resetKey,
  running,
  elapsedRef,
}: {
  resetKey: string;
  running: boolean;
  elapsedRef: React.MutableRefObject<number>;
}) {
  const [sec, setSec] = useState(0);

  useEffect(() => {
    setSec(0);
    elapsedRef.current = 0;
  }, [resetKey, elapsedRef]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSec((s) => {
        const next = s + 1;
        elapsedRef.current = next;
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, elapsedRef]);

  return (
    <View style={styles.timerBadge}>
      <Clock size={12} color={Colors.reserveGoldBright} />
      <Text style={styles.timerTxt}>
        {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}
      </Text>
    </View>
  );
});

const StickyDataContent = React.memo(function StickyDataContent({
  diSet,
}: {
  diSet: MultiQuestionDISet;
}) {
  return (
    <View style={styles.stickyBody}>
      {(diSet.kind === 'pie_chart' || diSet.kind === 'pie_table') && diSet.pieSlices ? (
        <View style={{ gap: 8 }}>
          <View style={styles.pieWrap}>
            <Svg width={126} height={126}>
              {(() => {
                let cursor = 0;
                return diSet.pieSlices!.map((sl) => {
                  const start = cursor;
                  const end = cursor + sl.angle;
                  cursor = end;
                  return (
                    <Path
                      key={sl.label}
                      d={describeArcSlice(63, 63, 56, start, end)}
                      fill={sl.color}
                      stroke="#FFFFFF"
                      strokeWidth={1.6}
                    />
                  );
                });
              })()}
              <Circle cx={63} cy={63} r={24} fill="#FFFFFF" />
              <SvgText x={63} y={66} fontSize="10" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                360°
              </SvgText>
            </Svg>
            <View style={styles.pieLegend}>
              {diSet.pieSlices.map((sl) => (
                <View key={sl.label} style={styles.pieLegRow}>
                  <View style={[styles.swatch, { backgroundColor: sl.color }]} />
                  <Text style={styles.pieLegTxt}>
                    {sl.label}: {sl.angle}° ({sl.pct}%)
                  </Text>
                </View>
              ))}
            </View>
          </View>
          {diSet.kind === 'pie_table' && diSet.pieTableHeaders && diSet.pieTableRows ? (
            <View style={{ gap: 3 }}>
              <View style={[styles.tRow, styles.tHead]}>
                {diSet.pieTableHeaders.map((h) => (
                  <Text key={h} style={styles.tHeadTxt}>{h}</Text>
                ))}
              </View>
              {diSet.pieTableRows.map((row) => (
                <View key={row[0]} style={styles.tRow}>
                  {row.map((cell, ci) => (
                    <Text key={ci} style={[styles.tCellTxt, ci === 0 && { fontWeight: '900', color: Colors.navyDeep }]}>
                      {cell}
                    </Text>
                  ))}
                </View>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}

      {diSet.kind === 'table' && diSet.tableHeaders && diSet.tableRows ? (
        <View style={{ gap: 4 }}>
          <View style={[styles.tRow, styles.tHead]}>
            {diSet.tableHeaders.map((h) => (
              <Text key={h} style={styles.tHeadTxt}>{h}</Text>
            ))}
          </View>
          {diSet.tableRows.map((row) => (
            <View key={row[0]} style={styles.tRow}>
              {row.map((cell, ci) => (
                <Text key={ci} style={[styles.tCellTxt, ci === 0 && { fontWeight: '900', color: Colors.navyDeep }]}>
                  {cell}
                </Text>
              ))}
            </View>
          ))}
          {diSet.tableNote ? <Text style={styles.tNote}>{diSet.tableNote}</Text> : null}
        </View>
      ) : null}

      {diSet.kind === 'seating' && diSet.seatingLabels ? (
        <View style={styles.pieWrap}>
          <Svg width={128} height={128}>
            <Circle cx={64} cy={64} r={42} fill="#F1F5F9" stroke={Colors.navyBorder} strokeWidth={1.6} />
            <SvgText x={64} y={67} fontSize="8" fontWeight="bold" fill={Colors.slateDim} textAnchor="middle">
              FACE IN
            </SvgText>
            {diSet.seatingLabels.map((lbl, idx) => {
              const pos = polarToCartesian(64, 64, 48, idx * 60);
              return (
                <React.Fragment key={lbl}>
                  <Circle cx={pos.x} cy={pos.y} r={11} fill={Colors.navyDeep} />
                  <SvgText x={pos.x} y={pos.y + 3.5} fontSize="9.5" fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">
                    {lbl}
                  </SvgText>
                </React.Fragment>
              );
            })}
          </Svg>
          <View style={[styles.pieLegend, { gap: 4 }]}>
            {diSet.seatingClues?.map((cl) => (
              <Text key={cl} style={styles.clueTxt}>• {cl}</Text>
            ))}
          </View>
        </View>
      ) : null}

      {diSet.kind === 'circular_mixed' ? (
        <View style={{ gap: 8 }}>
          <View style={styles.pieWrap}>
            <Svg width={128} height={128}>
              <Circle cx={64} cy={64} r={44} fill="#F1F5F9" stroke={Colors.navyBorder} strokeWidth={1.6} strokeDasharray="4 3" />
              <SvgText x={64} y={62} fontSize="7.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                4 IN · 4 OUT
              </SvgText>
              <SvgText x={64} y={73} fontSize="6.5" fontWeight="bold" fill={Colors.slateDim} textAnchor="middle">
                BLANK RING
              </SvgText>
              {Array.from({ length: diSet.seatCount ?? 8 }, (_, idx) => {
                const pos = polarToCartesian(64, 64, 48, (idx * 360) / (diSet.seatCount ?? 8));
                return (
                  <React.Fragment key={idx}>
                    <Circle cx={pos.x} cy={pos.y} r={9.5} fill="#FFFFFF" stroke={Colors.navyDeep} strokeWidth={1.4} />
                    <SvgText x={pos.x} y={pos.y + 3} fontSize="8.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                      {idx + 1}
                    </SvgText>
                  </React.Fragment>
                );
              })}
            </Svg>
            <View style={[styles.pieLegend, { gap: 3 }]}>
              <Text style={styles.puzzleKicker}>IN: L=CW · OUT: L=ACW</Text>
              {diSet.puzzleClues?.map((cl, ci) => (
                <Text key={ci} style={styles.clueTxt}>• {cl}</Text>
              ))}
            </View>
          </View>
        </View>
      ) : null}

      {(diSet.kind === 'caselet' || diSet.kind === 'venn_caselet') && diSet.caseletPassage ? (
        <View style={styles.caseletBox}>
          <Text style={styles.puzzleKicker}>
            {diSet.kind === 'venn_caselet' ? '3-CIRCLE VENN CASELET' : 'READ & EXTRACT MATRIX'}
          </Text>
          {diSet.kind === 'venn_caselet' && diSet.vennLabels ? (
            <Svg width={210} height={116} style={{ alignSelf: 'center' }}>
              <Circle cx={82} cy={46} r={32} fill="rgba(37,71,255,0.08)" stroke="#2547FF" strokeWidth={1.5} />
              <Circle cx={128} cy={46} r={32} fill="rgba(14,159,110,0.08)" stroke="#0E9F6E" strokeWidth={1.5} />
              <Circle cx={105} cy={78} r={32} fill="rgba(212,148,0,0.10)" stroke="#B45309" strokeWidth={1.5} />
              <SvgText x={52} y={18} fontSize="8.5" fontWeight="bold" fill="#1E3A8A" textAnchor="middle">{diSet.vennLabels[0]}</SvgText>
              <SvgText x={158} y={18} fontSize="8.5" fontWeight="bold" fill="#065F46" textAnchor="middle">{diSet.vennLabels[1]}</SvgText>
              <SvgText x={105} y={114} fontSize="8.5" fontWeight="bold" fill="#92400E" textAnchor="middle">{diSet.vennLabels[2]}</SvgText>
              <SvgText x={105} y={59} fontSize="7.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">All 3</SvgText>
            </Svg>
          ) : null}
          <Text style={styles.caseletTxt}>{diSet.caseletPassage}</Text>
        </View>
      ) : null}

      {diSet.kind === 'floor_flat' ? (
        <View style={{ gap: 6 }}>
          <Text style={styles.puzzleKicker}>BLANK 4-FLOOR × 2-FLAT GRID (WEST | EAST)</Text>
          <View style={styles.floorStackWide}>
            {Array.from({ length: diSet.floorCount ?? 4 }, (_, i) => (diSet.floorCount ?? 4) - i).map((fl) => (
              <View key={fl} style={styles.floorSlot}>
                <Text style={styles.floorNum}>F{fl}</Text>
                <Text style={styles.floorHint}>W: ?  |  E: ?</Text>
              </View>
            ))}
          </View>
          {diSet.puzzleClues?.map((cl, idx) => (
            <Text key={idx} style={styles.clueTxt}>• {cl}</Text>
          ))}
        </View>
      ) : null}

      {diSet.kind === 'parallel_row' ? (
        <View style={{ gap: 6 }}>
          <Text style={styles.puzzleKicker}>R1 ↓ SOUTH  ·  R2 ↑ NORTH  (SOUTH LEFT = PAGE RIGHT)</Text>
          <View style={styles.linearStrip}>
            {Array.from({ length: diSet.rowLength ?? 5 }, (_, i) => i + 1).map((pos) => (
              <View key={`r1-${pos}`} style={styles.linearSlot}>
                <Text style={styles.linearArrow}>↓</Text>
                <Text style={styles.linearPos}>R1-{pos}</Text>
              </View>
            ))}
          </View>
          <View style={styles.linearStrip}>
            {Array.from({ length: diSet.rowLength ?? 5 }, (_, i) => i + 1).map((pos) => (
              <View key={`r2-${pos}`} style={styles.linearSlot}>
                <Text style={styles.linearArrow}>↑</Text>
                <Text style={styles.linearPos}>R2-{pos}</Text>
              </View>
            ))}
          </View>
          {diSet.puzzleClues?.map((cl, idx) => (
            <Text key={idx} style={styles.clueTxt}>• {cl}</Text>
          ))}
        </View>
      ) : null}

      {diSet.kind === 'box_stack' ? (
        <View style={{ gap: 6 }}>
          <Text style={styles.puzzleKicker}>VERTICAL STACK: POS 7 (TOP) → POS 1 (BOTTOM)</Text>
          <View style={styles.floorStackWide}>
            {Array.from({ length: diSet.boxCount ?? 7 }, (_, i) => (diSet.boxCount ?? 7) - i).map((pos) => (
              <View key={pos} style={styles.floorSlot}>
                <Text style={styles.floorNum}>P{pos}</Text>
                <Text style={styles.floorHint}>Box ? · File ?</Text>
              </View>
            ))}
          </View>
          {diSet.puzzleClues?.map((cl, idx) => (
            <Text key={idx} style={styles.clueTxt}>• {cl}</Text>
          ))}
        </View>
      ) : null}

      {diSet.kind === 'floor_puzzle' ? (
        <View style={styles.puzzleRowWrap}>
          <View style={styles.floorStack}>
            {[6, 5, 4, 3, 2, 1].map((fl) => (
              <View key={fl} style={styles.floorSlot}>
                <Text style={styles.floorNum}>F{fl}</Text>
                <Text style={styles.floorHint}>{fl % 2 === 1 ? 'Odd' : 'Even'}</Text>
              </View>
            ))}
          </View>
          <View style={[styles.pieLegend, { gap: 3 }]}>
            {diSet.puzzleClues?.map((cl, idx) => (
              <Text key={idx} style={styles.clueTxt}>• {cl}</Text>
            ))}
          </View>
        </View>
      ) : null}

      {diSet.kind === 'linear_row' ? (
        <View style={{ gap: 8 }}>
          <Text style={styles.puzzleKicker}>NORTH-FACING ROW (↑ LEFT → RIGHT)</Text>
          <View style={styles.linearStrip}>
            {[1, 2, 3, 4, 5, 6, 7].map((pos) => (
              <View key={pos} style={styles.linearSlot}>
                <Text style={styles.linearArrow}>↑</Text>
                <Text style={styles.linearPos}>{pos}</Text>
              </View>
            ))}
          </View>
          <View style={{ gap: 3 }}>
            {diSet.puzzleClues?.map((cl, idx) => (
              <Text key={idx} style={styles.clueTxt}>• {cl}</Text>
            ))}
          </View>
        </View>
      ) : null}

      {diSet.kind === 'input_output' ? (
        <View style={{ gap: 6 }}>
          {diSet.ioIllustration ? (
            <View style={styles.ioCard}>
              <Text style={styles.puzzleKicker}>ILLUSTRATION PATTERN</Text>
              {diSet.ioIllustration.map((row) => (
                <View key={row.label} style={styles.ioRow}>
                  <Text style={styles.ioLabel}>{row.label}</Text>
                  <Text style={styles.ioCode}>{row.text}</Text>
                </View>
              ))}
            </View>
          ) : null}
          {diSet.ioExamInput ? (
            <View style={styles.ioExamCard}>
              <Text style={styles.ioExamKicker}>EXAM INPUT TO SOLVE</Text>
              <Text style={styles.ioExamTxt}>{diSet.ioExamInput}</Text>
            </View>
          ) : null}
          {diSet.puzzleClues?.map((cl, idx) => (
            <Text key={idx} style={styles.clueTxt}>• {cl}</Text>
          ))}
        </View>
      ) : null}
    </View>
  );
});

function DISetRunnerModal({ diSet, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { addXP } = useGameActions();
  const { recordQuestionAttempt } = useHabitActions();

  const [qIndex, setQIndex] = useState(0);
  const [headerOpen, setHeaderOpen] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [doubtQ, setDoubtQ] = useState<AiQuestionContext | null>(null);
  const [doubtMounted, setDoubtMounted] = useState(false);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (doubtQ) setDoubtMounted(true);
  }, [doubtQ]);

  useEffect(() => {
    setQIndex(0);
    setHeaderOpen(true);
    setAnswers({});
    elapsedRef.current = 0;
    setDone(false);
  }, [diSet?.id]);

  const scoreSummary = useMemo(() => {
    if (!diSet) return { correctCount: 0, wrongCount: 0, skippedCount: 0, netMarks: 0 };
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    for (const item of diSet.questions) {
      const a = answers[item.id];
      if (!a) continue;
      if (a === '__SKIPPED__') skippedCount += 1;
      else if (a === item.correctOption) correctCount += 1;
      else wrongCount += 1;
    }
    const netMarks = Number((correctCount - diSet.negativePenalty * wrongCount).toFixed(2));
    return { correctCount, wrongCount, skippedCount, netMarks };
  }, [diSet, answers]);

  if (!diSet) return null;

  const q = diSet.questions[qIndex];
  const displayOptions = shuffleMcqOptions(q.options, `${diSet.id}:${q.id}`);
  const chosen = answers[q.id];
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === q.correctOption;

  const { correctCount, wrongCount, skippedCount, netMarks } = scoreSummary;
  const penaltyLabel = diSet.negativePenalty > 0.3 ? '−1/3' : '−1/4';

  const pickOption = (opt: string) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [q.id]: opt }));
    const right = opt === q.correctOption;
    if (right) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      addXP(20);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    }
    recordQuestionAttempt({ isCorrect: right, xpEarned: right ? 20 : 0 });
  };

  const handleSkip = () => {
    if (isAnswered) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setAnswers((prev) => ({ ...prev, [q.id]: '__SKIPPED__' }));
    recordQuestionAttempt({ isCorrect: false, isSkipped: true, xpEarned: 0 });
  };

  const handleNext = () => {
    if (qIndex < diSet.questions.length - 1) {
      setQIndex((i) => i + 1);
    } else {
      setDone(true);
    }
  };

  return (
    <Modal visible={Boolean(diSet)} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.root, { paddingTop: Math.max(insets.top + 8, 16) }]}>
        {/* Header Bar */}
        <View style={styles.topBar}>
          <Pressable onPress={onClose} style={styles.iconBtn}>
            <X size={20} color="#FFFFFF" strokeWidth={2.6} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={styles.topTitle} numberOfLines={1}>{diSet.title}</Text>
            <Text style={styles.topSub}>
              {diSet.examTag} • {penaltyLabel} negative
            </Text>
          </View>
          <ElapsedClock resetKey={diSet.id} running={!done} elapsedRef={elapsedRef} />
        </View>

        {/* Sticky Collapsible Data Header (Chart / Table / Seating) */}
        <View style={styles.stickyPanel}>
          <Pressable
            onPress={() => setHeaderOpen((o) => !o)}
            style={styles.stickyHeaderBtn}
          >
            <Text style={styles.stickyHeaderTitle}>
              {diSet.kind === 'pie_chart' || diSet.kind === 'pie_table'
                ? diSet.pieTotalLabel ?? 'Pinned Pie Chart'
                : diSet.kind === 'table'
                ? 'Pinned Data Table'
                : diSet.kind === 'caselet' || diSet.kind === 'venn_caselet'
                ? 'Pinned Caselet Passage'
                : diSet.kind === 'input_output'
                ? 'Pinned Machine Input–Output'
                : diSet.kind === 'floor_puzzle' || diSet.kind === 'floor_flat'
                ? 'Pinned Floor Puzzle'
                : diSet.kind === 'box_stack'
                ? 'Pinned Box Stack Puzzle'
                : diSet.kind === 'linear_row' || diSet.kind === 'parallel_row'
                ? 'Pinned Row Arrangement'
                : 'Pinned Circular Arrangement'}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={styles.stickyToggleTxt}>{headerOpen ? 'HIDE' : 'SHOW'}</Text>
              {headerOpen ? (
                <ChevronUp size={15} color={Colors.navyMid} />
              ) : (
                <ChevronDown size={15} color={Colors.navyMid} />
              )}
            </View>
          </Pressable>

          {headerOpen ? (
            <ScrollView style={{ maxHeight: 240 }} nestedScrollEnabled>
              <StickyDataContent diSet={diSet} />
            </ScrollView>
          ) : null}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 + insets.bottom, gap: 12 }}
        >
          {done ? (
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>SET COMPLETE — NET SCORE</Text>
              <Text style={styles.netBig}>
                {netMarks} / {diSet.questions.length}
              </Text>
              <Text style={styles.summarySub}>
                {correctCount} Right • {wrongCount} Wrong ({penaltyLabel}) • {skippedCount} Skipped • {elapsedRef.current}s
              </Text>
              <Text style={styles.evTip}>
                {skippedCount > 0 && wrongCount === 0
                  ? 'Sniper discipline! Zero negative marks lost.'
                  : wrongCount >= 2
                  ? 'Watch negative-marking drag — skip uncertain Qs before guessing.'
                  : 'Strong multi-question endurance!'}
              </Text>
              <Pressable onPress={onClose} style={styles.primaryBtn}>
                <Text style={styles.primaryBtnTxt}>BACK TO HQ</Text>
              </Pressable>
            </View>
          ) : (
            <>
              {/* 5-Q Navigation Strip */}
              <View style={styles.qStrip}>
                {diSet.questions.map((item, idx) => {
                  const ans = answers[item.id];
                  const active = idx === qIndex;
                  const bg =
                    ans === item.correctOption
                      ? Colors.emerald
                      : ans === '__SKIPPED__'
                      ? Colors.reserveGold
                      : ans
                      ? Colors.crimson
                      : active
                      ? Colors.navyDeep
                      : '#E2E8F0';
                  const fg = ans || active ? '#FFFFFF' : Colors.slateMuted;
                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => setQIndex(idx)}
                      style={[styles.qDot, { backgroundColor: bg }]}
                    >
                      <Text style={[styles.qDotTxt, { color: fg }]}>Q{idx + 1}</Text>
                    </Pressable>
                  );
                })}
              </View>

              <ExamQuestionSheet
                questionNumber={qIndex + 1}
                prompt={q.prompt}
                topicLabel={
                  diSet.kind === 'pie_chart' ||
                  diSet.kind === 'pie_table' ||
                  diSet.kind === 'table' ||
                  diSet.kind === 'caselet' ||
                  diSet.kind === 'venn_caselet'
                    ? 'DI Set'
                    : 'Reasoning'
                }
                subtopic={
                  diSet.kind === 'seating' || diSet.kind === 'circular_mixed'
                    ? 'Circular Seating'
                    : diSet.kind === 'table'
                    ? 'Table DI'
                    : diSet.kind === 'pie_table'
                    ? 'Pie + Table'
                    : diSet.kind === 'venn_caselet'
                    ? 'Venn Caselet'
                    : diSet.kind === 'caselet'
                    ? 'Caselet DI'
                    : diSet.kind === 'floor_flat'
                    ? 'Floor × Flat'
                    : diSet.kind === 'floor_puzzle'
                    ? 'Floor Puzzle'
                    : diSet.kind === 'parallel_row'
                    ? 'Parallel Row'
                    : diSet.kind === 'linear_row'
                    ? 'Linear Row'
                    : diSet.kind === 'box_stack'
                    ? 'Box + File'
                    : diSet.kind === 'input_output'
                    ? 'Input–Output'
                    : 'Pie Chart'
                }
                sourceLabel={diSet.examTag}
                penaltyLabel={penaltyLabel}
              />

              <View style={{ gap: 9 }}>
                {displayOptions.map((opt, idx) => {
                  const picked = chosen === opt;
                  const rightOpt = isAnswered && opt === q.correctOption;
                  const wrongOpt = picked && !isCorrect && opt !== '__SKIPPED__';
                  return (
                    <Pressable
                      key={opt}
                      disabled={isAnswered}
                      onPress={() => pickOption(opt)}
                      style={[
                        styles.optCard,
                        rightOpt && styles.optRight,
                        wrongOpt && styles.optWrong,
                        isAnswered && !rightOpt && !wrongOpt && { opacity: 0.58 },
                      ]}
                    >
                      <View
                        style={[
                          styles.optRadio,
                          rightOpt && styles.optRadioRight,
                          wrongOpt && styles.optRadioWrong,
                        ]}
                      >
                        {rightOpt ? (
                          <Check size={12} color="#FFFFFF" strokeWidth={3} />
                        ) : wrongOpt ? (
                          <XCircle size={12} color="#FFFFFF" strokeWidth={2.5} />
                        ) : (
                          <Text style={styles.optRadioTxt}>
                            {OPTION_LETTERS[idx] ?? String(idx + 1)}
                          </Text>
                        )}
                      </View>
                      <Text
                        style={[
                          styles.optTxt,
                          rightOpt && { color: '#065F46' },
                          wrongOpt && { color: '#991B1B' },
                        ]}
                      >
                        {opt}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {isAnswered ? (
                <View
                  style={[
                    styles.expBox,
                    chosen === '__SKIPPED__'
                      ? styles.expSkipped
                      : isCorrect
                      ? styles.expOk
                      : styles.expBad,
                  ]}
                >
                  <Text
                    style={[
                      styles.expTitle,
                      {
                        color:
                          chosen === '__SKIPPED__'
                            ? '#92400E'
                            : isCorrect
                            ? Colors.emerald
                            : Colors.crimson,
                      },
                    ]}
                  >
                    {chosen === '__SKIPPED__'
                      ? `Skipped • Answer: ${q.correctOption}`
                      : isCorrect
                      ? 'Correct (+20 XP)'
                      : `Incorrect (${penaltyLabel} penalty) • Correct: ${q.correctOption}`}
                  </Text>
                  <SimpleExplanationCard
                    topicId={diSet.kind === 'seating' ? 'bank-reasoning' : 'data-interpretation'}
                    rawExplanation={q.explanation}
                    correctOption={q.correctOption}
                    trapTag={diSet.kind === 'pie_chart' ? 'pie_deg_pct_trap' : null}
                    subtopic={
                      diSet.kind === 'seating'
                        ? 'Circular Seating'
                        : diSet.kind === 'table'
                        ? 'Table DI'
                        : 'Pie Chart'
                    }
                    questionKey={`di:${diSet.id}:${q.id}`}
                    prompt={q.prompt}
                    mode={
                      chosen === '__SKIPPED__' ? 'skipped' : isCorrect ? 'solved' : 'wrong'
                    }
                  />
                  <AiDeepExplainBox
                    question={{
                      questionKey: `di:${diSet.id}:${q.id}`,
                      topicId: diSet.kind === 'seating' ? 'bank-reasoning' : 'data-interpretation',
                      subtopic:
                        diSet.kind === 'seating'
                          ? 'Circular Seating'
                          : diSet.kind === 'table'
                          ? 'Table DI'
                          : 'Pie Chart',
                      trapTag: diSet.kind === 'pie_chart' ? 'pie_deg_pct_trap' : null,
                      prompt: q.prompt,
                      options: q.options,
                      correctOption: q.correctOption,
                      chosenOption: chosen,
                      baseExplanation: q.explanation,
                      isSkipped: chosen === '__SKIPPED__',
                      targetMs: q.targetMs,
                    }}
                    onAskDoubt={(ctx) => setDoubtQ(ctx)}
                  />
                  {q.trapNote ? <Text style={styles.trapNote}>Watch out: {q.trapNote}</Text> : null}
                  <ConceptVisualDiagram
                    topicId={diSet.kind === 'seating' ? 'bank-reasoning' : 'data-interpretation'}
                    trapTag={diSet.kind === 'pie_chart' ? 'pie_deg_pct_trap' : null}
                    subtopic={
                      diSet.kind === 'seating'
                        ? 'Circular Seating'
                        : diSet.kind === 'table'
                        ? 'Table DI'
                        : 'Pie Chart'
                    }
                    questionKey={`di:${diSet.id}:${q.id}`}
                    prompt={q.prompt}
                    variant={
                      chosen === '__SKIPPED__' ? 'skipped' : isCorrect ? 'solved' : 'wrong'
                    }
                    compact
                  />
                  <Pressable onPress={handleNext} style={styles.primaryBtn}>
                    <Text style={styles.primaryBtnTxt}>
                      {qIndex < diSet.questions.length - 1 ? 'NEXT QUESTION →' : 'VIEW SET NET SCORE'}
                    </Text>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.navRow}>
                  <Pressable onPress={handleSkip} style={styles.skipBtn}>
                    <SkipForward size={14} color="#92400E" />
                    <Text style={styles.skipBtnTxt}>SKIP (0 NEG)</Text>
                  </Pressable>
                  <Pressable onPress={handleNext} style={styles.nextBtn}>
                    <Text style={styles.nextBtnTxt}>
                      {qIndex < diSet.questions.length - 1 ? 'NEXT' : 'FINISH'}
                    </Text>
                    <ArrowRight size={14} color={Colors.navyDeep} />
                  </Pressable>
                </View>
              )}
            </>
          )}
        </ScrollView>
      </View>
      {doubtMounted ? (
        <AiCoachModal
          visible={Boolean(doubtQ)}
          onClose={() => setDoubtQ(null)}
          questionContext={doubtQ}
        />
      ) : null}
    </Modal>
  );
}

export default React.memo(DISetRunnerModal);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.slateCanvas,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.navyDeep,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '900',
  },
  topSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 11,
    fontWeight: '700',
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(245,183,0,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(245,183,0,0.45)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  timerTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  stickyPanel: {
    backgroundColor: Colors.slateSurface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slateBorder,
  },
  stickyHeaderBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 9,
    backgroundColor: Colors.navyTint,
  },
  stickyHeaderTitle: {
    color: Colors.navyDeep,
    fontSize: 12,
    fontWeight: '900',
  },
  stickyToggleTxt: {
    color: Colors.navyMid,
    fontSize: 10.5,
    fontWeight: '900',
  },
  stickyBody: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  pieWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  pieLegend: {
    flex: 1,
    gap: 5,
  },
  pieLegRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  swatch: {
    width: 10,
    height: 10,
    borderRadius: 3,
  },
  pieLegTxt: {
    color: Colors.slateText,
    fontSize: 11.5,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  clueTxt: {
    color: Colors.slateText,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
  },
  caseletBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 10,
    padding: 10,
    gap: 5,
  },
  caseletTxt: {
    color: Colors.slateText,
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16.5,
  },
  puzzleKicker: {
    color: Colors.navyMid,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  puzzleRowWrap: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  floorStack: {
    width: 78,
    gap: 3,
  },
  floorSlot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.navyBorder,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  floorNum: {
    color: Colors.navyDeep,
    fontSize: 10.5,
    fontWeight: '900',
  },
  floorHint: {
    color: Colors.slateDim,
    fontSize: 9.5,
    fontWeight: '700',
  },
  linearStrip: {
    flexDirection: 'row',
    gap: 4,
  },
  linearSlot: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.navyBorder,
    borderRadius: 7,
    paddingVertical: 4,
  },
  linearArrow: {
    color: Colors.navyMid,
    fontSize: 9,
    fontWeight: '900',
    lineHeight: 10,
  },
  linearPos: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
  },
  ioCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 9,
    padding: 8,
    gap: 3,
  },
  ioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ioLabel: {
    width: 44,
    color: Colors.navyMid,
    fontSize: 10,
    fontWeight: '900',
  },
  ioCode: {
    flex: 1,
    color: Colors.navyDeep,
    fontSize: 10.5,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  ioExamCard: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
    gap: 2,
  },
  ioExamKicker: {
    color: Colors.reserveGoldBright,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  ioExamTxt: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  tRow: {
    flexDirection: 'row',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF2F7',
  },
  tHead: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 7,
    paddingHorizontal: 6,
    borderBottomWidth: 0,
  },
  tHeadTxt: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    textAlign: 'center',
  },
  tCellTxt: {
    flex: 1,
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  tNote: {
    color: Colors.slateDim,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  qStrip: {
    flexDirection: 'row',
    gap: 8,
  },
  qDot: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 10,
    alignItems: 'center',
  },
  qDotTxt: {
    fontSize: 11,
    fontWeight: '900',
  },
  qCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 16,
    padding: 15,
    gap: 6,
  },
  qMeta: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  qPrompt: {
    color: Colors.slateText,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 23,
  },
  optCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    minHeight: 52,
  },
  optRadio: {
    width: 26,
    height: 26,
    borderRadius: 99,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optRadioRight: {
    backgroundColor: Colors.emerald,
    borderColor: Colors.emerald,
  },
  optRadioWrong: {
    backgroundColor: Colors.crimson,
    borderColor: Colors.crimson,
  },
  optRadioTxt: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '800',
  },
  optRight: {
    backgroundColor: '#ECFDF5',
    borderColor: Colors.emerald,
    borderWidth: 1.5,
  },
  optWrong: {
    backgroundColor: '#FEF2F2',
    borderColor: Colors.crimson,
    borderWidth: 1.5,
  },
  optTxt: {
    flex: 1,
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 21,
    fontVariant: ['tabular-nums'],
  },
  expBox: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 14,
    gap: 8,
  },
  expOk: {
    backgroundColor: Colors.emeraldLight,
    borderColor: Colors.emeraldBorder,
  },
  expBad: {
    backgroundColor: Colors.crimsonLight,
    borderColor: Colors.crimsonBorder,
  },
  expSkipped: {
    backgroundColor: Colors.reserveGoldLight,
    borderColor: Colors.reserveGoldBorder,
  },
  expTitle: {
    fontSize: 13.5,
    fontWeight: '900',
  },
  expTxt: {
    color: Colors.slateText,
    fontSize: 12.5,
    fontWeight: '600',
    lineHeight: 18,
  },
  trapNote: {
    color: '#92400E',
    fontSize: 11.5,
    fontWeight: '800',
  },
  primaryBtn: {
    backgroundColor: Colors.navyDeep,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryBtnTxt: {
    color: Colors.reserveGoldBright,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  navRow: {
    flexDirection: 'row',
    gap: 10,
  },
  skipBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.reserveGoldLight,
    borderWidth: 1,
    borderColor: Colors.reserveGoldBorder,
    borderRadius: 12,
    paddingVertical: 12,
  },
  skipBtnTxt: {
    color: '#92400E',
    fontSize: 11.5,
    fontWeight: '900',
  },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: 12,
    paddingVertical: 12,
  },
  nextBtnTxt: {
    color: Colors.navyDeep,
    fontSize: 11.5,
    fontWeight: '900',
  },
  summaryCard: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    gap: 10,
  },
  summaryTitle: {
    color: Colors.navyMid,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  netBig: {
    color: Colors.navyDeep,
    fontSize: 38,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  summarySub: {
    color: Colors.slateMuted,
    fontSize: 12.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  evTip: {
    color: Colors.emerald,
    fontSize: 12.5,
    fontWeight: '800',
    textAlign: 'center',
  },
  floorStackWide: {
    gap: 3,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    borderRadius: 10,
    padding: 6,
    backgroundColor: '#F8FAFC',
  },
});
