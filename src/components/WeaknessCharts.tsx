import React, { useMemo, useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { ArrowRight, Zap } from 'lucide-react-native';
import {
  DailyHistoryPointDTO,
  HeatmapDayDTO,
  PacingPointDTO,
  PillarScoreDTO,
  TopicMasteryDTO,
} from '../../shared/types';
import { Colors, Radii } from '../theme/colors';

type TrendMetric = 'accuracy' | 'speed' | 'xp';

interface Props {
  topics: TopicMasteryDTO[];
  dailyHistory: DailyHistoryPointDTO[];
  pillars?: PillarScoreDTO[];
  heatmap?: HeatmapDayDTO[];
  lastSessionPacing?: PacingPointDTO[];
  cutoffPct?: number;
  examLabel?: string;
  onDrillTopic?: (topicId: string) => void;
}

function shortDateLabel(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}`;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function cleanTopicLabel(shortLabel: string): string {
  return shortLabel.replace(/^Lvl \d+:\s*/, '');
}

type ZoneInfo = {
  id: 'reflex' | 'slow' | 'rush' | 'critical';
  label: string;
  bg: string;
  fg: string;
  dot: string;
  hint: string;
};

function getZoneForTopic(t: TopicMasteryDTO, cutoffPct: number): ZoneInfo {
  const isAccurate = t.accuracyPct >= cutoffPct;
  const isFast = t.speedScore >= 65;
  if (isAccurate && isFast) {
    return {
      id: 'reflex',
      label: 'Exam Reflex',
      bg: Colors.emeraldLight,
      fg: '#065F46',
      dot: Colors.emerald,
      hint: 'Fast & accurate — keep warm with occasional reviews.',
    };
  }
  if (isAccurate && !isFast) {
    return {
      id: 'slow',
      label: 'Accurate · Slow',
      bg: Colors.reserveGoldLight,
      fg: '#92400E',
      dot: Colors.reserveGold,
      hint: 'Concept is solid — drill for faster recall under target time.',
    };
  }
  if (!isAccurate && isFast) {
    return {
      id: 'rush',
      label: 'Rushing / Traps',
      bg: '#FFF7ED',
      fg: '#9A3412',
      dot: '#EA580C',
      hint: 'Fast but losing marks — slow down slightly and check exam traps.',
    };
  }
  return {
    id: 'critical',
    label: 'Critical Weak',
    bg: Colors.crimsonLight,
    fg: '#991B1B',
    dot: Colors.crimson,
    hint: 'Needs both concept revision and timed practice drills.',
  };
}

function layoutNonOverlappingPoints(
  items: { topic: TopicMasteryDTO; rawX: number; rawY: number; zone: ZoneInfo }[],
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  minDist = 27
) {
  const pts = items.map((it, idx) => ({
    ...it,
    num: idx + 1,
    x: it.rawX,
    y: it.rawY,
  }));

  // Simple deterministic repulsion passes so numbered dots never stack on each other
  for (let pass = 0; pass < 18; pass++) {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        let dx = pts[j].x - pts[i].x;
        let dy = pts[j].y - pts[i].y;
        let dist = Math.hypot(dx, dy);
        if (dist < minDist) {
          if (dist < 0.5) {
            const angle = ((i + j) * 2.1) % (Math.PI * 2);
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            dist = 1;
          }
          const push = (minDist - dist) / 2 + 0.5;
          const nx = (dx / dist) * push;
          const ny = (dy / dist) * push;
          pts[i].x = clamp(pts[i].x - nx, minX, maxX);
          pts[i].y = clamp(pts[i].y - ny, minY, maxY);
          pts[j].x = clamp(pts[j].x + nx, minX, maxX);
          pts[j].y = clamp(pts[j].y + ny, minY, maxY);
        }
      }
    }
  }
  return pts;
}

function buildSmoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function describeSemiArc(cx: number, cy: number, r: number, pct: number): string {
  const safe = clamp(pct, 0, 100);
  const startAngle = Math.PI;
  const endAngle = Math.PI - (safe / 100) * Math.PI;
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy - r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy - r * Math.sin(endAngle);
  return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
}

export function ReadinessGauge({
  score,
  cutoffPct = 78,
  size = 128,
  darkSurface = false,
}: {
  score: number;
  cutoffPct?: number;
  size?: number;
  darkSurface?: boolean;
}) {
  const h = Math.round(size * 0.64);
  const cx = size / 2;
  const cy = size * 0.56;
  const r = size * 0.4;
  const trackColor = darkSurface ? 'rgba(255,255,255,0.16)' : '#E2E8F0';
  const strokeMain =
    score >= cutoffPct
      ? Colors.emeraldBright
      : score >= 55
      ? Colors.reserveGoldBright
      : '#F87171';
  const cutRad = Math.PI - (clamp(cutoffPct, 5, 95) / 100) * Math.PI;
  const cutX1 = cx + (r - 8) * Math.cos(cutRad);
  const cutY1 = cy - (r - 8) * Math.sin(cutRad);
  const cutX2 = cx + (r + 8) * Math.cos(cutRad);
  const cutY2 = cy - (r + 8) * Math.sin(cutRad);

  return (
    <Svg width={size} height={h}>
      <Defs>
        <LinearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0%" stopColor={Colors.reserveGoldBright} />
          <Stop offset="100%" stopColor={strokeMain} />
        </LinearGradient>
      </Defs>
      <Path
        d={describeSemiArc(cx, cy, r, 100)}
        fill="none"
        stroke={trackColor}
        strokeWidth={10}
        strokeLinecap="round"
      />
      {score > 0 ? (
        <Path
          d={describeSemiArc(cx, cy, r, score)}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth={10}
          strokeLinecap="round"
        />
      ) : null}
      <Line
        x1={cutX1}
        y1={cutY1}
        x2={cutX2}
        y2={cutY2}
        stroke={darkSurface ? Colors.reserveGoldBright : Colors.navyDeep}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <SvgText
        x={cx}
        y={cy - 8}
        fontSize={Math.round(size * 0.21)}
        fontWeight="bold"
        fill={darkSurface ? '#FFFFFF' : Colors.navyDeep}
        textAnchor="middle"
      >
        {score}
      </SvgText>
      <SvgText
        x={cx}
        y={cy + 8}
        fontSize={9}
        fontWeight="bold"
        fill={darkSurface ? 'rgba(255,255,255,0.7)' : Colors.slateDim}
        textAnchor="middle"
      >
        TARGET {cutoffPct}%
      </SvgText>
    </Svg>
  );
}

function ExamRadarChart({
  pillars,
  width,
  examLabel,
}: {
  pillars: PillarScoreDTO[];
  width: number;
  examLabel: string;
}) {
  const size = Math.min(width, 270);
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.34;
  const n = pillars.length;

  const pointAt = (i: number, frac: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * frac,
      y: cy + Math.sin(angle) * maxR * frac,
    };
  };

  const ringPoints = (frac: number) =>
    pillars
      .map((_, i) => {
        const p = pointAt(i, frac);
        return `${p.x},${p.y}`;
      })
      .join(' ');

  const targetPoly = pillars
    .map((pl, i) => {
      const p = pointAt(i, clamp(pl.targetScore / 100, 0.1, 1));
      return `${p.x},${p.y}`;
    })
    .join(' ');

  const userPoly = pillars
    .map((pl, i) => {
      const p = pointAt(i, pl.attempts > 0 ? clamp(pl.score / 100, 0.08, 1) : 0.04);
      return `${p.x},${p.y}`;
    })
    .join(' ');

  return (
    <View style={{ alignItems: 'center' }}>
      <Svg width={size} height={size}>
        {[0.25, 0.5, 0.75, 1].map((frac) => (
          <Polygon
            key={frac}
            points={ringPoints(frac)}
            fill={frac === 1 ? '#F8FAFC' : 'none'}
            stroke="#CBD5E1"
            strokeWidth={frac === 1 ? 1.2 : 0.8}
          />
        ))}
        {pillars.map((_, i) => {
          const outer = pointAt(i, 1);
          return (
            <Line
              key={i}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
          );
        })}
        {/* Target cutoff polygon */}
        <Polygon
          points={targetPoly}
          fill="rgba(212, 148, 0, 0.08)"
          stroke={Colors.reserveGold}
          strokeWidth={1.6}
          strokeDasharray="4,3"
        />
        {/* User live mastery polygon */}
        <Polygon
          points={userPoly}
          fill="rgba(19, 62, 115, 0.24)"
          stroke={Colors.navyDeep}
          strokeWidth={2.3}
        />
        {pillars.map((pl, i) => {
          const userP = pointAt(i, pl.attempts > 0 ? clamp(pl.score / 100, 0.08, 1) : 0.04);
          const lblP = pointAt(i, 1.22);
          return (
            <React.Fragment key={pl.id}>
              <Circle
                cx={userP.x}
                cy={userP.y}
                r={pl.attempts > 0 ? 4.2 : 2.5}
                fill={pl.score >= pl.targetScore ? Colors.emerald : Colors.navyDeep}
                stroke="#FFFFFF"
                strokeWidth={1.4}
              />
              <SvgText
                x={lblP.x}
                y={lblP.y}
                fontSize="9.5"
                fontWeight="bold"
                fill={Colors.navyDeep}
                textAnchor="middle"
              >
                {pl.shortLabel}
              </SvgText>
              <SvgText
                x={lblP.x}
                y={lblP.y + 11}
                fontSize="8.5"
                fontWeight="bold"
                fill={pl.attempts > 0 ? Colors.slateDim : '#94A3B8'}
                textAnchor="middle"
              >
                {pl.attempts > 0 ? `${pl.score}` : '—'}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
      <View style={styles.radarLegend}>
        <View style={styles.legendItemInline}>
          <View style={[styles.swatchLine, { backgroundColor: Colors.navyDeep }]} />
          <Text style={styles.legendTextSmall}>Your Score</Text>
        </View>
        <View style={styles.legendItemInline}>
          <View style={[styles.swatchLine, { backgroundColor: Colors.reserveGold }]} />
          <Text style={styles.legendTextSmall}>{examLabel} Cutoff Target</Text>
        </View>
      </View>
    </View>
  );
}

function ActivityHeatmap({ heatmap, width }: { heatmap: HeatmapDayDTO[]; width: number }) {
  const cols = 7;
  const rows = Math.ceil(heatmap.length / cols);
  const gap = 5;
  const cell = clamp(Math.floor((width - gap * (cols - 1)) / cols), 20, 38);
  const totalW = cols * cell + (cols - 1) * gap;
  const totalH = rows * cell + (rows - 1) * gap;

  const fillForLevel = (lvl: 0 | 1 | 2 | 3 | 4) => {
    switch (lvl) {
      case 4:
        return Colors.emerald;
      case 3:
        return '#34D399';
      case 2:
        return '#93C5FD';
      case 1:
        return '#DBEAFE';
      default:
        return '#E8EEF5';
    }
  };

  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <Svg width={totalW} height={totalH}>
        {heatmap.map((day, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const x = c * (cell + gap);
          const y = r * (cell + gap);
          const isToday = idx === heatmap.length - 1;
          return (
            <React.Fragment key={day.date}>
              <Rect
                x={x}
                y={y}
                width={cell}
                height={cell}
                rx={6}
                fill={fillForLevel(day.level)}
                stroke={isToday ? Colors.reserveGold : 'none'}
                strokeWidth={isToday ? 2 : 0}
              />
              {day.attempts > 0 ? (
                <SvgText
                  x={x + cell / 2}
                  y={y + cell / 2 + 3.5}
                  fontSize="9"
                  fontWeight="bold"
                  fill={day.level >= 3 ? '#FFFFFF' : Colors.navyDeep}
                  textAnchor="middle"
                >
                  {day.attempts}
                </SvgText>
              ) : null}
            </React.Fragment>
          );
        })}
      </Svg>
      <View style={styles.radarLegend}>
        <Text style={styles.legendTextSmall}>Less</Text>
        {([0, 1, 2, 3, 4] as const).map((lvl) => (
          <View
            key={lvl}
            style={{
              width: 11,
              height: 11,
              borderRadius: 3,
              backgroundColor: fillForLevel(lvl),
            }}
          />
        ))}
        <Text style={styles.legendTextSmall}>Daily Quest Done</Text>
      </View>
    </View>
  );
}

function WeaknessCharts({
  topics,
  dailyHistory,
  pillars,
  heatmap,
  lastSessionPacing,
  cutoffPct = 78,
  examLabel = 'RBI Gr-A',
  onDrillTopic,
}: Props) {
  const [chartWidth, setChartWidth] = useState(310);
  const [metric, setMetric] = useState<TrendMetric>('accuracy');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const onContainerLayout = (e: LayoutChangeEvent) => {
    const w = Math.floor(e.nativeEvent.layout.width);
    if (w > 180 && Math.abs(w - chartWidth) > 2) {
      setChartWidth(w);
    }
  };

  const testedTopics = useMemo(
    () => topics.filter((t) => t.attempts > 0),
    [topics]
  );

  const chronological = useMemo(() => {
    return [...dailyHistory].slice(0, 10).reverse();
  }, [dailyHistory]);

  const breakdown = useMemo(() => {
    let fastCorrect = 0;
    let slowCorrect = 0;
    let trapErrors = 0;
    let otherErrors = 0;

    for (const t of testedTopics) {
      const slow = Math.min(t.correct, t.slowCorrect);
      const fast = Math.max(0, t.correct - slow);
      const traps = Math.min(t.wrong, t.trapErrors);
      const other = Math.max(0, t.wrong - traps);
      fastCorrect += fast;
      slowCorrect += slow;
      trapErrors += traps;
      otherErrors += other;
    }

    const total = fastCorrect + slowCorrect + trapErrors + otherErrors;
    return { fastCorrect, slowCorrect, trapErrors, otherErrors, total };
  }, [testedTopics]);

  return (
    <View style={styles.root} onLayout={onContainerLayout}>
      {/* 1. 6-AXIS EXAM SKILL RADAR */}
      {pillars && pillars.length >= 3 ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>6-PILLAR EXAM SKILL RADAR</Text>
            <Text style={styles.cardSub}>{examLabel}</Text>
          </View>
          <ExamRadarChart
            pillars={pillars}
            width={Math.max(220, chartWidth - 28)}
            examLabel={examLabel}
          />
        </View>
      ) : null}

      {/* 2. ANSWER QUALITY & TRAP SHARE */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>ANSWER QUALITY & TRAP SHARE</Text>
          <Text style={styles.cardSub}>
            {breakdown.total > 0 ? `${breakdown.total} attempts` : '0 attempts'}
          </Text>
        </View>

        {breakdown.total === 0 ? (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyChartText}>
              Complete a Daily Quest to split fast reflexes, slow recalls, and exam trap errors.
            </Text>
          </View>
        ) : (
          <>
            <Svg width={Math.max(120, chartWidth - 28)} height={22}>
              {(() => {
                const w = Math.max(120, chartWidth - 28);
                const t = breakdown.total;
                const wFast = (breakdown.fastCorrect / t) * w;
                const wSlow = (breakdown.slowCorrect / t) * w;
                const wTrap = (breakdown.trapErrors / t) * w;
                const wOther = Math.max(0, w - wFast - wSlow - wTrap);

                return (
                  <>
                    <Rect x={0} y={3} width={w} height={16} rx={8} fill="#E2E8F0" />
                    {wFast > 0 ? (
                      <Rect x={0} y={3} width={wFast} height={16} rx={wFast === w ? 8 : 0} fill={Colors.emerald} />
                    ) : null}
                    {wSlow > 0 ? (
                      <Rect x={wFast} y={3} width={wSlow} height={16} fill={Colors.reserveGoldBright} />
                    ) : null}
                    {wTrap > 0 ? (
                      <Rect x={wFast + wSlow} y={3} width={wTrap} height={16} fill={Colors.crimson} />
                    ) : null}
                    {wOther > 0 ? (
                      <Rect x={wFast + wSlow + wTrap} y={3} width={wOther} height={16} fill="#FB7185" />
                    ) : null}
                  </>
                );
              })()}
            </Svg>

            <View style={styles.legendGrid}>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: Colors.emerald }]} />
                <Text style={styles.legendText}>
                  Fast Right: <Text style={styles.legendBold}>{breakdown.fastCorrect}</Text>
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: Colors.reserveGoldBright }]} />
                <Text style={styles.legendText}>
                  Slow Right: <Text style={styles.legendBold}>{breakdown.slowCorrect}</Text>
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: Colors.crimson }]} />
                <Text style={styles.legendText}>
                  Trap Errors: <Text style={styles.legendBold}>{breakdown.trapErrors}</Text>
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.dot, { backgroundColor: '#FB7185' }]} />
                <Text style={styles.legendText}>
                  Other Misses: <Text style={styles.legendBold}>{breakdown.otherErrors}</Text>
                </Text>
              </View>
            </View>
          </>
        )}
      </View>

      {/* 3. ACCURACY vs SPEED QUADRANT MATRIX (Spacious numbered bubbles + tap-to-inspect) */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>ACCURACY VS. SPEED MATRIX</Text>
          <Text style={styles.cardSub}>Tap a number</Text>
        </View>

        {testedTopics.length === 0 ? (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyChartText}>
              Topics plot across Exam Reflex, Accurate/Slow, Rushing/Traps, and Critical zones once tested.
            </Text>
          </View>
        ) : (
          <>
            {/* Compact 2x2 Quadrant Key ABOVE chart so nothing overlaps dots */}
            <View style={styles.zoneKeyGrid}>
              <View style={[styles.zoneKeyPill, { backgroundColor: '#FEF9EC' }]}>
                <View style={[styles.zoneKeyDot, { backgroundColor: Colors.reserveGold }]} />
                <Text style={[styles.zoneKeyText, { color: '#92400E' }]}>Top-Left: Accurate · Slow</Text>
              </View>
              <View style={[styles.zoneKeyPill, { backgroundColor: '#ECFDF5' }]}>
                <View style={[styles.zoneKeyDot, { backgroundColor: Colors.emerald }]} />
                <Text style={[styles.zoneKeyText, { color: '#065F46' }]}>Top-Right: Exam Reflex</Text>
              </View>
              <View style={[styles.zoneKeyPill, { backgroundColor: '#FEF2F2' }]}>
                <View style={[styles.zoneKeyDot, { backgroundColor: Colors.crimson }]} />
                <Text style={[styles.zoneKeyText, { color: '#991B1B' }]}>Bottom-Left: Critical Weak</Text>
              </View>
              <View style={[styles.zoneKeyPill, { backgroundColor: '#FFF7ED' }]}>
                <View style={[styles.zoneKeyDot, { backgroundColor: '#EA580C' }]} />
                <Text style={[styles.zoneKeyText, { color: '#9A3412' }]}>Bottom-Right: Rushing/Traps</Text>
              </View>
            </View>

            {(() => {
              const svgW = Math.max(240, chartWidth - 28);
              const svgH = 248;
              const padL = 38;
              const padR = 16;
              const padT = 18;
              const padB = 34;
              const plotW = svgW - padL - padR;
              const plotH = svgH - padT - padB;
              const splitX = padL + 0.65 * plotW;
              const splitY = padT + (1 - cutoffPct / 100) * plotH;

              const plotted = layoutNonOverlappingPoints(
                testedTopics.map((t) => ({
                  topic: t,
                  rawX: padL + (clamp(t.speedScore, 8, 92) / 100) * plotW,
                  rawY: padT + ((100 - clamp(t.accuracyPct, 8, 92)) / 100) * plotH,
                  zone: getZoneForTopic(t, cutoffPct),
                })),
                padL + 15,
                padL + plotW - 15,
                padT + 15,
                padT + plotH - 15,
                27
              );

              const activePoint =
                plotted.find((p) => p.topic.topicId === selectedTopicId) ?? plotted[0];

              return (
                <>
                  <Svg width={svgW} height={svgH}>
                    <Rect x={padL} y={padT} width={splitX - padL} height={splitY - padT} fill="#FEF9EC" />
                    <Rect x={splitX} y={padT} width={padL + plotW - splitX} height={splitY - padT} fill="#ECFDF5" />
                    <Rect x={padL} y={splitY} width={splitX - padL} height={padT + plotH - splitY} fill="#FEF2F2" />
                    <Rect x={splitX} y={splitY} width={padL + plotW - splitX} height={padT + plotH - splitY} fill="#FFF7ED" />

                    {/* Subtle guide grid */}
                    <Line x1={padL} y1={padT + plotH * 0.5} x2={padL + plotW} y2={padT + plotH * 0.5} stroke="#E2E8F0" strokeWidth={0.8} />
                    <Line x1={padL + plotW * 0.35} y1={padT} x2={padL + plotW * 0.35} y2={padT + plotH} stroke="#E2E8F0" strokeWidth={0.8} />

                    {/* Threshold dividers */}
                    <Line x1={splitX} y1={padT} x2={splitX} y2={padT + plotH} stroke="#94A3B8" strokeDasharray="5,4" strokeWidth={1.3} />
                    <Line x1={padL} y1={splitY} x2={padL + plotW} y2={splitY} stroke="#94A3B8" strokeDasharray="5,4" strokeWidth={1.3} />
                    <Rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="#CBD5E1" strokeWidth={1.3} rx={10} />

                    {/* Y Axis */}
                    <SvgText x={padL - 7} y={padT + 9} fontSize="9.5" fontWeight="bold" fill={Colors.slateDim} textAnchor="end">
                      100%
                    </SvgText>
                    <SvgText x={padL - 7} y={splitY + 3.5} fontSize="9.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="end">
                      {cutoffPct}%
                    </SvgText>
                    <SvgText x={padL - 7} y={padT + plotH} fontSize="9.5" fontWeight="bold" fill={Colors.slateDim} textAnchor="end">
                      0%
                    </SvgText>

                    {/* X Axis */}
                    <SvgText x={padL + 4} y={svgH - 11} fontSize="9.5" fontWeight="bold" fill={Colors.slateDim}>
                      Slower
                    </SvgText>
                    <SvgText x={padL + plotW / 2} y={svgH - 11} fontSize="9.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">
                      REFLEX SPEED →
                    </SvgText>
                    <SvgText x={padL + plotW - 4} y={svgH - 11} fontSize="9.5" fontWeight="bold" fill={Colors.slateDim} textAnchor="end">
                      Faster
                    </SvgText>

                    {/* Clean non-overlapping numbered bubbles */}
                    {plotted.map((p) => {
                      const isSel = activePoint?.topic.topicId === p.topic.topicId;
                      return (
                        <React.Fragment key={p.topic.topicId}>
                          {isSel ? (
                            <Circle
                              cx={p.x}
                              cy={p.y}
                              r={15.5}
                              fill="none"
                              stroke={Colors.navyDeep}
                              strokeWidth={2.2}
                              opacity={0.9}
                            />
                          ) : null}
                          <Circle
                            cx={p.x}
                            cy={p.y}
                            r={11}
                            fill={p.zone.dot}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                            onPress={() => setSelectedTopicId(p.topic.topicId)}
                          />
                          <SvgText
                            x={p.x}
                            y={p.y + 3.5}
                            fontSize="10"
                            fontWeight="bold"
                            fill="#FFFFFF"
                            textAnchor="middle"
                            onPress={() => setSelectedTopicId(p.topic.topicId)}
                          >
                            {p.num}
                          </SvgText>
                        </React.Fragment>
                      );
                    })}
                  </Svg>

                  {/* Highlighted Selected Topic Inspector Card */}
                  {activePoint ? (
                    <View style={[styles.inspectorCard, { backgroundColor: activePoint.zone.bg }]}>
                      <View style={styles.inspectorTop}>
                        <View style={[styles.numBadge, { backgroundColor: activePoint.zone.dot }]}>
                          <Text style={styles.numBadgeText}>{activePoint.num}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.inspectorTitle}>
                            {cleanTopicLabel(activePoint.topic.shortLabel)}
                          </Text>
                          <Text style={[styles.inspectorZone, { color: activePoint.zone.fg }]}>
                            {activePoint.zone.label} • {activePoint.zone.hint}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.inspectorStatsRow}>
                        <Text style={styles.inspectorStat}>
                          Acc: <Text style={styles.inspectorBold}>{activePoint.topic.accuracyPct}%</Text>
                        </Text>
                        <Text style={styles.inspectorStat}>
                          Avg:{' '}
                          <Text style={styles.inspectorBold}>
                            {(activePoint.topic.avgResponseMs / 1000).toFixed(1)}s
                          </Text>{' '}
                          <Text style={{ color: Colors.slateDim }}>
                            (target {(activePoint.topic.targetMs / 1000).toFixed(0)}s)
                          </Text>
                        </Text>
                        <Text style={styles.inspectorStat}>
                          Mastery:{' '}
                          <Text style={styles.inspectorBold}>{activePoint.topic.masteryScore}</Text>
                        </Text>
                      </View>
                      {onDrillTopic ? (
                        <Pressable
                          onPress={() => onDrillTopic(activePoint.topic.topicId)}
                          style={styles.inspectorDrillBtn}
                        >
                          <Zap size={13} color={Colors.reserveGoldBright} fill={Colors.reserveGoldBright} />
                          <Text style={styles.inspectorDrillText}>
                            DRILL {cleanTopicLabel(activePoint.topic.shortLabel).toUpperCase()} (5 Qs)
                          </Text>
                          <ArrowRight size={13} color="#FFFFFF" strokeWidth={2.5} />
                        </Pressable>
                      ) : null}
                    </View>
                  ) : null}

                  {/* Spacious Numbered Index Rows */}
                  <View style={styles.matrixList}>
                    {plotted.map((p) => {
                      const isSel = activePoint?.topic.topicId === p.topic.topicId;
                      return (
                        <Pressable
                          key={p.topic.topicId}
                          onPress={() => setSelectedTopicId(p.topic.topicId)}
                          style={[styles.matrixRow, isSel && styles.matrixRowSelected]}
                        >
                          <View style={[styles.numBadgeSm, { backgroundColor: p.zone.dot }]}>
                            <Text style={styles.numBadgeSmText}>{p.num}</Text>
                          </View>
                          <Text style={styles.matrixRowName} numberOfLines={1}>
                            {cleanTopicLabel(p.topic.shortLabel)}
                          </Text>
                          <Text style={styles.matrixRowMetric}>
                            {p.topic.accuracyPct}% • {(p.topic.avgResponseMs / 1000).toFixed(1)}s
                          </Text>
                          <View style={[styles.matrixZoneChip, { backgroundColor: p.zone.bg }]}>
                            <Text style={[styles.matrixZoneChipText, { color: p.zone.fg }]}>
                              {p.zone.label}
                            </Text>
                          </View>
                        </Pressable>
                      );
                    })}
                  </View>
                </>
              );
            })()}
          </>
        )}
      </View>

      {/* 4. SMOOTH SPLINE DAILY PROGRESS TREND */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>DAILY PROGRESS CURVE</Text>
          <View style={styles.metricTabs}>
            {(
              [
                { id: 'accuracy', label: 'Acc%' },
                { id: 'speed', label: 'Speed' },
                { id: 'xp', label: 'XP' },
              ] as const
            ).map((tab) => (
              <Pressable
                key={tab.id}
                onPress={() => setMetric(tab.id)}
                style={[styles.metricTab, metric === tab.id && styles.metricTabActive]}
              >
                <Text style={[styles.metricTabText, metric === tab.id && styles.metricTabTextActive]}>
                  {tab.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {chronological.length === 0 ? (
          <View style={styles.emptyChart}>
            <Text style={styles.emptyChartText}>
              Complete Daily Quests to draw your accuracy, speed, and XP improvement spline.
            </Text>
          </View>
        ) : (
          (() => {
            const svgW = Math.max(220, chartWidth - 28);
            const svgH = 180;
            const padL = 34;
            const padR = 16;
            const padT = 22;
            const padB = 26;
            const plotW = svgW - padL - padR;
            const plotH = svgH - padT - padB;

            const rawVals = chronological.map((pt) => {
              if (metric === 'accuracy') return pt.accuracyPct;
              if (metric === 'speed') return Number((pt.avgResponseMs / 1000).toFixed(1));
              return pt.xpEarned;
            });

            const maxVal =
              metric === 'accuracy'
                ? 100
                : Math.max(metric === 'speed' ? 10 : 50, Math.ceil(Math.max(...rawVals) * 1.2));

            const strokeColor =
              metric === 'accuracy'
                ? Colors.emerald
                : metric === 'speed'
                ? Colors.navyMid
                : Colors.reserveGold;

            const pts = chronological.map((pt, i) => {
              const x =
                chronological.length === 1
                  ? padL + plotW / 2
                  : padL + (i / (chronological.length - 1)) * plotW;
              const val = rawVals[i];
              const y = padT + (1 - clamp(val / maxVal, 0, 1)) * plotH;
              return { x, y, val, date: shortDateLabel(pt.questDate) };
            });

            const splinePath = buildSmoothPath(pts);
            const areaPath =
              pts.length > 1
                ? `${splinePath} L ${pts[pts.length - 1].x} ${padT + plotH} L ${pts[0].x} ${padT + plotH} Z`
                : '';

            const targetY =
              metric === 'accuracy'
                ? padT + (1 - cutoffPct / 100) * plotH
                : metric === 'speed'
                ? padT + (1 - clamp(5 / maxVal, 0, 1)) * plotH
                : null;

            return (
              <Svg width={svgW} height={svgH}>
                <Defs>
                  <LinearGradient id="splineGrad" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
                    <Stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
                  </LinearGradient>
                </Defs>

                {[0, 0.5, 1].map((frac) => {
                  const gy = padT + (1 - frac) * plotH;
                  const lbl = Math.round(maxVal * frac);
                  return (
                    <React.Fragment key={frac}>
                      <Line x1={padL} y1={gy} x2={padL + plotW} y2={gy} stroke="#EDF2F7" strokeWidth={1} />
                      <SvgText x={padL - 5} y={gy + 3} fontSize="9" fill="#94A3B8" textAnchor="end">
                        {metric === 'accuracy' ? `${lbl}%` : metric === 'speed' ? `${lbl}s` : `${lbl}`}
                      </SvgText>
                    </React.Fragment>
                  );
                })}

                {targetY !== null ? (
                  <>
                    <Line
                      x1={padL}
                      y1={targetY}
                      x2={padL + plotW}
                      y2={targetY}
                      stroke={Colors.reserveGold}
                      strokeDasharray="4,4"
                      strokeWidth={1.3}
                    />
                    <SvgText
                      x={padL + plotW}
                      y={targetY - 4}
                      fontSize="8.5"
                      fontWeight="bold"
                      fill={Colors.reserveGold}
                      textAnchor="end"
                    >
                      {metric === 'accuracy' ? `${examLabel} ${cutoffPct}%` : '5s Target'}
                    </SvgText>
                  </>
                ) : null}

                {pts.length === 1 ? (
                  <Rect
                    x={pts[0].x - 16}
                    y={pts[0].y}
                    width={32}
                    height={Math.max(6, padT + plotH - pts[0].y)}
                    rx={8}
                    fill={strokeColor}
                    opacity={0.22}
                  />
                ) : (
                  <>
                    <Path d={areaPath} fill="url(#splineGrad)" />
                    <Path d={splinePath} fill="none" stroke={strokeColor} strokeWidth={3} strokeLinecap="round" />
                  </>
                )}

                {pts.map((p, idx) => (
                  <React.Fragment key={idx}>
                    <Circle cx={p.x} cy={p.y} r={4.8} fill="#FFFFFF" stroke={strokeColor} strokeWidth={2.6} />
                    <SvgText
                      x={p.x}
                      y={Math.max(12, p.y - 9)}
                      fontSize="9.5"
                      fontWeight="bold"
                      fill={Colors.navyDeep}
                      textAnchor="middle"
                    >
                      {metric === 'accuracy' ? `${p.val}%` : metric === 'speed' ? `${p.val}s` : `+${p.val}`}
                    </SvgText>
                    <SvgText x={p.x} y={svgH - 6} fontSize="8.5" fill={Colors.slateDim} textAnchor="middle">
                      {p.date}
                    </SvgText>
                  </React.Fragment>
                ))}
              </Svg>
            );
          })()
        )}
      </View>

      {/* 5. 35-DAY CONSISTENCY HEATMAP */}
      {heatmap && heatmap.length > 0 ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>35-DAY CONSISTENCY HEATMAP</Text>
            <Text style={styles.cardSub}>Attempts / day</Text>
          </View>
          <ActivityHeatmap heatmap={heatmap} width={Math.max(220, chartWidth - 28)} />
        </View>
      ) : null}

      {/* 5B. PACING HEARTBEAT STEM CHART (Last Session) */}
      {lastSessionPacing && lastSessionPacing.length > 0 ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>LAST SESSION PACING HEARTBEAT</Text>
            <Text style={styles.cardSub}>Sec/Q vs target</Text>
          </View>
          {(() => {
            const svgW = Math.max(230, chartWidth - 28);
            const svgH = 148;
            const padL = 28;
            const padR = 12;
            const padT = 16;
            const padB = 22;
            const plotW = svgW - padL - padR;
            const plotH = svgH - padT - padB;
            const maxSec = Math.max(
              10,
              Math.ceil(
                Math.max(...lastSessionPacing.map((p) => Math.max(p.responseTimeMs, p.targetMs))) /
                  1000
              ) + 1
            );
            const avgTargetSec =
              lastSessionPacing.reduce((a, b) => a + b.targetMs, 0) /
              lastSessionPacing.length /
              1000;
            const targetY = padT + (1 - clamp(avgTargetSec / maxSec, 0, 1)) * plotH;
            const slotW = plotW / Math.max(1, lastSessionPacing.length);
            const barW = Math.min(18, Math.max(6, slotW - 5));

            return (
              <Svg width={svgW} height={svgH}>
                <Line
                  x1={padL}
                  y1={targetY}
                  x2={padL + plotW}
                  y2={targetY}
                  stroke={Colors.navyDeep}
                  strokeDasharray="4,3"
                  strokeWidth={1.2}
                />
                <SvgText x={padL - 4} y={targetY + 3} fontSize="8.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="end">
                  {Math.round(avgTargetSec)}s
                </SvgText>
                <SvgText x={padL - 4} y={padT + 6} fontSize="8.5" fill="#94A3B8" textAnchor="end">
                  {maxSec}s
                </SvgText>
                <Line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#CBD5E1" strokeWidth={1} />
                {lastSessionPacing.map((p, i) => {
                  const sec = p.responseTimeMs / 1000;
                  const h = Math.max(5, (clamp(sec, 0.5, maxSec) / maxSec) * plotH);
                  const cx = padL + i * slotW + slotW / 2;
                  const color =
                    p.outcome === 'fast_right'
                      ? Colors.emerald
                      : p.outcome === 'slow_right'
                      ? Colors.reserveGoldBright
                      : p.outcome === 'wrong'
                      ? Colors.crimson
                      : '#94A3B8';
                  return (
                    <React.Fragment key={p.idx}>
                      <Rect x={cx - barW / 2} y={padT + plotH - h} width={barW} height={h} rx={4} fill={color} />
                      <SvgText x={cx} y={svgH - 6} fontSize="8.5" fontWeight="bold" fill={Colors.slateDim} textAnchor="middle">
                        Q{p.idx}
                      </SvgText>
                    </React.Fragment>
                  );
                })}
              </Svg>
            );
          })()}
          <View style={styles.radarLegend}>
            <View style={styles.legendItemInline}>
              <View style={[styles.dot, { backgroundColor: Colors.emerald }]} />
              <Text style={styles.legendTextSmall}>Fast</Text>
            </View>
            <View style={styles.legendItemInline}>
              <View style={[styles.dot, { backgroundColor: Colors.reserveGoldBright }]} />
              <Text style={styles.legendTextSmall}>Slow</Text>
            </View>
            <View style={styles.legendItemInline}>
              <View style={[styles.dot, { backgroundColor: Colors.crimson }]} />
              <Text style={styles.legendTextSmall}>Wrong</Text>
            </View>
            <View style={styles.legendItemInline}>
              <View style={[styles.dot, { backgroundColor: '#94A3B8' }]} />
              <Text style={styles.legendTextSmall}>Skip</Text>
            </View>
          </View>
        </View>
      ) : null}

      {/* 6. TOPIC MASTERY COMPARISON BARS */}
      {testedTopics.length > 0 ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>TOPIC MASTERY COMPARISON</Text>
            <Text style={styles.cardSub}>Bar: Mastery • Tick: Acc%</Text>
          </View>
          {(() => {
            const svgW = Math.max(220, chartWidth - 28);
            const rowH = 30;
            const svgH = testedTopics.length * rowH + 8;
            const labelW = 104;
            const valW = 34;
            const barMaxW = Math.max(80, svgW - labelW - valW - 10);

            return (
              <Svg width={svgW} height={svgH}>
                {testedTopics.map((t, i) => {
                  const y = i * rowH + 7;
                  const barW = (clamp(t.masteryScore, 4, 100) / 100) * barMaxW;
                  const accTickX = labelW + (clamp(t.accuracyPct, 0, 100) / 100) * barMaxW;
                  const fill =
                    t.band === 'mastered'
                      ? Colors.emerald
                      : t.band === 'solid'
                      ? Colors.navyMid
                      : t.band === 'needs_drill'
                      ? Colors.reserveGoldBright
                      : Colors.crimson;

                  return (
                    <React.Fragment key={t.topicId}>
                      <SvgText x={0} y={y + 12} fontSize="10.2" fontWeight="bold" fill={Colors.slateText}>
                        {cleanTopicLabel(t.shortLabel).slice(0, 14)}
                      </SvgText>
                      <Rect x={labelW} y={y + 3} width={barMaxW} height={11} rx={5.5} fill="#E2E8F0" />
                      <Rect x={labelW} y={y + 3} width={barW} height={11} rx={5.5} fill={fill} />
                      <Line x1={accTickX} y1={y + 1} x2={accTickX} y2={y + 16} stroke={Colors.navyDeep} strokeWidth={2} />
                      <SvgText x={svgW} y={y + 12} fontSize="10.5" fontWeight="bold" fill={Colors.navyDeep} textAnchor="end">
                        {t.masteryScore}
                      </SvgText>
                    </React.Fragment>
                  );
                })}
              </Svg>
            );
          })()}
        </View>
      ) : null}
    </View>
  );
}

export default React.memo(WeaknessCharts);

const styles = StyleSheet.create({
  root: {
    gap: 12,
  },
  card: {
    backgroundColor: Colors.slateSurface,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: Radii.lg,
    padding: 14,
    gap: 10,
    shadowColor: Colors.navyDeep,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    color: Colors.navyDeep,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  cardSub: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '800',
  },
  emptyChart: {
    backgroundColor: Colors.slateCanvas,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  emptyChartText: {
    color: Colors.slateMuted,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
    textAlign: 'center',
  },
  radarLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 4,
  },
  legendItemInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  swatchLine: {
    width: 14,
    height: 3,
    borderRadius: 2,
  },
  legendTextSmall: {
    color: Colors.slateDim,
    fontSize: 10.5,
    fontWeight: '700',
  },
  legendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minWidth: '45%',
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 99,
  },
  legendText: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '700',
  },
  legendBold: {
    color: Colors.navyDeep,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  topicChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  zoneKeyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  zoneKeyPill: {
    width: '48.8%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 9,
  },
  zoneKeyDot: {
    width: 8,
    height: 8,
    borderRadius: 99,
  },
  zoneKeyText: {
    fontSize: 9.8,
    fontWeight: '800',
    flex: 1,
  },
  inspectorCard: {
    borderRadius: 14,
    padding: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  inspectorTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  numBadge: {
    width: 26,
    height: 26,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  inspectorTitle: {
    color: Colors.navyDeep,
    fontSize: 14,
    fontWeight: '900',
  },
  inspectorZone: {
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 15,
    marginTop: 1,
  },
  inspectorStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.75)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  inspectorStat: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  inspectorBold: {
    color: Colors.navyDeep,
    fontWeight: '900',
  },
  inspectorDrillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.navyDeep,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  inspectorDrillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  matrixList: {
    gap: 6,
  },
  matrixRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.slateCanvas,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    borderRadius: 11,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  matrixRowSelected: {
    backgroundColor: Colors.navyTint,
    borderColor: Colors.navyMid,
  },
  numBadgeSm: {
    width: 21,
    height: 21,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numBadgeSmText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  matrixRowName: {
    flex: 1,
    color: Colors.navyDeep,
    fontSize: 12,
    fontWeight: '800',
  },
  matrixRowMetric: {
    color: Colors.slateMuted,
    fontSize: 10.5,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  matrixZoneChip: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
  },
  matrixZoneChipText: {
    fontSize: 9.2,
    fontWeight: '900',
  },
  quickTopicChip: {
    backgroundColor: Colors.navyTint,
    borderWidth: 1,
    borderColor: Colors.navyBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  quickTopicText: {
    color: Colors.navyMid,
    fontSize: 10.5,
    fontWeight: '800',
  },
  metricTabs: {
    flexDirection: 'row',
    backgroundColor: Colors.slateCanvas,
    borderRadius: Radii.pill,
    padding: 3,
    gap: 2,
  },
  metricTab: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  metricTabActive: {
    backgroundColor: Colors.navyDeep,
  },
  metricTabText: {
    color: Colors.slateMuted,
    fontSize: 10,
    fontWeight: '800',
  },
  metricTabTextActive: {
    color: Colors.reserveGoldBright,
    fontWeight: '900',
  },
});
