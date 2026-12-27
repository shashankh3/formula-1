import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { CONCEPT_LABELS, resolveConceptVisualKey } from '../../shared/conceptMedia';
import { getStudifiedTipForTopic, StudifiedTip } from '../../shared/studifiedPlaybook';
import { SkillPillarId } from '../../shared/types';
import { getPillarMediaUrls } from '../services/pillarMedia';
import { Colors, Radii } from '../theme/colors';
import ConceptThumb from './ConceptThumb';

let sharedUrls: Partial<Record<SkillPillarId, string>> = {};
export function usePillarMedia(): Partial<Record<SkillPillarId, string>> {
  const [urls, setUrls] = useState<Partial<Record<SkillPillarId, string>>>(sharedUrls);

  useEffect(() => {
    if (Object.keys(sharedUrls).length > 0) {
      if (urls !== sharedUrls) setUrls(sharedUrls);
      return;
    }
    let alive = true;
    getPillarMediaUrls().then((res) => {
      if (Object.keys(res).length > 0) {
        sharedUrls = res;
        if (alive) setUrls(res);
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  return urls;
}

interface Props {
  topicId: string;
  chapterId?: string;
  trapTag?: string | null;
  subtopic?: string;
  cardId?: string | null;
  questionKey?: string;
  prompt?: string;
  label?: string;
  variant?: 'solved' | 'wrong' | 'skipped' | 'neutral';
  compact?: boolean;
  hideImage?: boolean;
}

interface DiagramContext {
  subtopic?: string;
  cardId?: string | null;
  prompt?: string;
}

function getContextKey(topicId: string, trapTag?: string | null, ctx?: DiagramContext): string {
  const blob = `${ctx?.subtopic ?? ''} ${ctx?.cardId ?? ''} ${ctx?.prompt ?? ''}`.toLowerCase();
  if (blob.includes('seating') || blob.includes('anti-clockwise') || blob.includes('clockwise')) return 'seating';
  if (blob.includes('table di') || blob.includes('gnpa') || blob.includes('credit-deposit')) return 'di_table';
  if (blob.includes('st-deviation-avg') || blob.includes('shifting') || trapTag === 'deviation_avg_trap') return 'deviation';
  if (blob.includes('weighted avg') || (blob.includes('averages') && blob.includes('combined'))) return 'weighted_avg';
  if (blob.includes('st-digital-sum') || blob.includes('digital sum')) return 'digital_sum';
  if (blob.includes('st-base-split') || blob.includes('base split')) return 'base_split';
  if (blob.includes('ap-cbrt-snap') || blob.includes('∛')) return 'cbrt';
  if (blob.includes('ap-sqrt-round') || blob.includes('√1599')) return 'sqrt_approx';
  if (blob.includes('qd-even-vs-sqrt') || (blob.includes('√') && blob.includes('² ='))) return 'quad_sqrt';
  if (
    blob.includes('ba-work-lcm') ||
    blob.includes('ba-efficiency') ||
    blob.includes('st-lcm-work') ||
    (topicId === 'bank-arithmetic' && (blob.includes('days') || blob.includes('efficient') || blob.includes('finishes')))
  ) {
    return 'work_lcm';
  }
  if (blob.includes('ba-prob-complement') || blob.includes('coin') || blob.includes('probability')) return 'probability';
  if (blob.includes('br-rev-coding') || blob.includes('opposite-pair') || (topicId === 'bank-reasoning' && blob.includes('coding'))) {
    return 'coding_27';
  }
  if (blob.includes('br-either-or') || blob.includes('br-ineq') || blob.includes('inequality')) return 'inequality';
  if (blob.includes('coded-blood') || blob.includes('coded-gender') || blob.includes('father of')) return 'coded_blood';
  if (blob.includes('bs-avg-speed') || blob.includes('average speed for an equal') || blob.includes('round-trip average')) {
    return 'bs_avg';
  }
  if (blob.includes('pl-markup-disc') || blob.includes('pl-net-disc') || blob.includes('successive discounts')) {
    return 'pl_bridge';
  }
  if (blob.includes('di-pct-points') || blob.includes('percentage points')) return 'di_pp';
  if (blob.includes('di-successive') || (blob.includes('year 1') && blob.includes('year 2'))) return 'di_succ';
  if (topicId === 'prime-tables-50') return 'prime_split';
  return 'default';
}

function getDiagramCaption(topicId: string, trapTag?: string | null, ctx?: DiagramContext): string {
  const ctxKey = getContextKey(topicId, trapTag, ctx);
  if (ctxKey === 'seating') return 'Facing CENTER: Left = Clockwise, Right = Anti-clockwise. Opposite = N ÷ 2 seats away.';
  if (ctxKey === 'di_table') return 'CD Ratio = Advances ÷ Deposits. GNPA ₹ is ALWAYS on Advances, never Deposits.';
  if (ctxKey === 'deviation') return 'Assume a clean base near the cluster, average only the +/− gaps, and add back.';
  if (ctxKey === 'weighted_avg') return 'Reduce counts to smallest ratio first: Avg = (n₁A₁ + n₂A₂) ÷ (n₁ + n₂).';
  if (ctxKey === 'digital_sum') return 'Match LHS ≡ RHS mod 9 (drop 9s). Use on EXACT simplification only — never Approx!';
  if (ctxKey === 'base_split') return 'Split awkward % into 50%, 25%, 10%, 5%, 1% chunks to compute without pen.';
  if (ctxKey === 'cbrt') return 'Cube roots flip only 2↔8 and 3↔7; all other last digits stay the same.';
  if (ctxKey === 'sqrt_approx') return 'Snap decimal inside √ to the nearest perfect square before combining.';
  if (ctxKey === 'quad_sqrt') return 'x² = k allows BOTH +√k and −√k; plain √k means positive ONLY → x ≤ y.';
  if (ctxKey === 'work_lcm') return 'Total Work = LCM(days). Leaving X days early? Add X days of their work to total.';
  if (ctxKey === 'probability') return 'At least one = 1 − P(none). One quick subtraction beats listing every case!';
  if (ctxKey === 'coding_27') return 'Opposite alphabet pairs always sum to 27 (A↔Z, B↔Y, C↔X … M↔N).';
  if (ctxKey === 'inequality') return 'Priority: > beats ≥ beats =. Matching endpoints covering > and = → Either I or II.';
  if (ctxKey === 'coded_blood') return 'Check generation gap and target person’s gender first — unknown gender = CND.';
  if (ctxKey === 'bs_avg') return 'Round-trip avg = (B² − S²) ÷ B — always slower than still-water speed B!';
  if (ctxKey === 'pl_bridge') return 'Markup moves CP→MP; Discount comes off MP → Net = M − D − (M×D)/100.';
  if (ctxKey === 'di_pp') return 'Difference in % is percentage points (pp); relative growth divides by the OLD value.';
  if (ctxKey === 'di_succ') return 'Two successive jumps compound: a + b + (a×b)/100 — never just a + b.';
  if (ctxKey === 'prime_split') return 'Snap to the nearest round ten and add/subtract the leftover (19×7 = 140 − 7).';

  if (trapTag === 'equal_cp_vs_sp_trap') return 'Equal CP → 0% net. Equal SP → ALWAYS loss of (x²/100)%.';
  if (trapTag === 'faulty_weight_base_trap') return 'Always divide gain by ACTUAL weight leaving shop, not 1000g.';
  if (trapTag === 'free_items_denominator_trap') return 'Discount % = Free (Y) ÷ Total Handed Over (X + Y).';
  if (trapTag === 'roundtrip_2b_vs_2s_trap') return 'Total time T uses 2B in numerator; difference ΔT uses 2S.';
  if (trapTag === 'diff_2y_vs_3y_ratio') return 'Fraction 1/n → 2Y ratio 1:n² | 3Y ratio (3n+1):n³.';
  if (trapTag === 'rule72_slip') return 'Doubling uses 72 ÷ R%. Tripling uses 114 ÷ R%.';
  if (trapTag === 'real_vs_nominal_trap') return 'Real Rate subtracts inflation: r ≈ Nominal − Inflation.';
  if (trapTag === 'money_multiplier_trap') return 'Deposit expands inversely with CRR: Multiplier = 1 ÷ CRR.';
  if (trapTag === 'breakeven_margin_trap') return 'BEP divides Fixed Cost by Contribution (SP − VC), not SP.';
  if (trapTag === 'pie_deg_pct_trap') return 'Every 1% = 3.6° • Memorize 18°=5%, 36°=10%, 54°=15%, 72°=20%.';
  if (trapTag === 'train_ms_kmh_trap') return 'Big → Small (km/h → m/s): × 5/18. Small → Big: × 18/5.';
  if (trapTag === 'syllogism_only_few_trap') return '“Only a few A are B” locks BOTH Some A are B & Some A aren’t B.';
  if (trapTag === 'inequality_either_or_trap') return 'Same endpoints with > and = combine into Either–Or for ≥.';
  if (trapTag === 'quadratic_cnd_trap') return 'Both constants c < 0 → opposite signs on both → instant CND!';
  if (trapTag === 'reverse_rank_27_slip') return 'Opposite letter pairs always sum to 27 (A=1 + Z=26 = 27).';

  switch (topicId) {
    case 'boats-streams':
      return 'Downstream adds stream (B+S). Upstream subtracts stream (B−S).';
    case 'si-ci':
      return 'SI grows flat (linear). CI compounds interest on interest (power curve).';
    case 'profit-loss':
      return 'Markup moves CP→MP; Discount moves MP→SP; Profit % stays on CP.';
    case 'fractions':
    case 'pct-to-fractions':
      return 'Anchor every % to its unit fraction slice of a 100% bar.';
    case 'squares-10-20':
    case 'squares-21-50':
      return 'Split (a+b)² into 4 area tiles: a² + 2ab + b² (or distance from 50).';
    case 'cubes-1-30':
      return 'Flip unit digits 2↔8 and 3↔7; all other cubes keep their end digit.';
    case 'prime-tables-50':
      return 'Anchor at ×5 and ×10, then step ±1 unit for instant prime recall.';
    case 'alphabet-codes':
      return 'Pin EJOTY (5·10·15·20·25) & mirror around 27 for reverse ranks.';
    case 'mains-ds-qty':
    case 'rbi-finance-quant':
      return 'Check I alone → erase → II alone. Unique answer = Sufficient; test 0.5 & −1 in Q1 vs Q2.';
    case 'data-interpretation':
      return 'Convert angles to % directly (÷ 3.6) before touching total ₹ pool.';
    case 'rbi-approx':
      return 'Respect “of” BEFORE ÷ (VBODMAS), and balance rounding up/down.';
    case 'number-series':
      return 'Check dip patterns (×0.5) first, then differences, primes & n³±n.';
    case 'quadratic':
      return 'Read signs right-to-left: +/+ gives −/−, −/+ gives +/+, ?/− vs ?/− = CND.';
    case 'bank-arithmetic':
      return 'Scale speed ratios via 5/18 ↔ 18/5 and multiply decay (1−x/V)ⁿ.';
    case 'bank-reasoning':
      return 'Draw minimal overlapping circles — test counter-examples for Possibility.';
    default:
      return 'Lock the base, check the sign, and verify units before picking.';
  }
}

function renderChapterScene(chapterId: string) {
  const navy = Colors.navyDeep;
  const navyMid = Colors.navyMid;
  const gold = Colors.reserveGold;
  const emerald = Colors.emerald;
  const crimson = Colors.crimson;
  const slate = '#64748B';
  const violet = '#6D28D9';

  switch (chapterId) {
    case 'q-number-system':
      return (
        <Svg width="100%" height={90} viewBox="0 0 300 90">
          <Rect x={14} y={20} width={64} height={36} rx={8} fill={navy} />
          <SvgText x={46} y={42} fontSize={11} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">÷ 72</SvgText>
          <Line x1={78} y1={38} x2={106} y2={24} stroke={navyMid} strokeWidth={2} />
          <Line x1={78} y1={38} x2={106} y2={52} stroke={emerald} strokeWidth={2} />
          <Rect x={106} y={10} width={180} height={26} rx={6} fill={Colors.navyTint} />
          <SvgText x={196} y={27} fontSize={9.2} fontWeight="bold" fill={navy} textAnchor="middle">÷ 8 → Last 3 digits</SvgText>
          <Rect x={106} y={42} width={180} height={26} rx={6} fill="#ECFDF5" />
          <SvgText x={196} y={59} fontSize={9.2} fontWeight="bold" fill="#065F46" textAnchor="middle">÷ 9 → Sum of digits</SvgText>
          <SvgText x={150} y={82} fontSize={8.2} fontWeight="bold" fill={slate} textAnchor="middle">Split coprime (88→8×11) · 91 = 7×13 (NOT prime!)</SvgText>
        </Svg>
      );
    case 'q-hcf-lcm-primes':
      return (
        <Svg width="100%" height={90} viewBox="0 0 300 90">
          <Rect x={10} y={12} width={134} height={52} rx={9} fill={Colors.navyTint} />
          <SvgText x={77} y={32} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">HCF ≤ Smallest</SvgText>
          <SvgText x={77} y={48} fontSize={8.5} fontWeight="bold" fill={slate} textAnchor="middle">Divides |A − B| gap</SvgText>
          <Rect x={156} y={12} width={134} height={52} rx={9} fill="#ECFDF5" />
          <SvgText x={223} y={32} fontSize={9.5} fontWeight="bold" fill="#065F46" textAnchor="middle">LCM ≥ Largest</SvgText>
          <SvgText x={223} y={48} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">LCM = HCF × a × b</SvgText>
          <SvgText x={150} y={80} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">HCF × LCM = A × B · 37 × 3 = 111 (repdigits ÷37!)</SvgText>
        </Svg>
      );
    case 'q-quantity-compare':
      return (
        <Svg width="100%" height={90} viewBox="0 0 300 90">
          <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">4-POINT BOUNDARY STRESS TEST</SvgText>
          <Line x1={22} y1={46} x2={278} y2={46} stroke={navy} strokeWidth={2} />
          {[
            { x: 46, l: '−2', c: crimson },
            { x: 112, l: '−0.5', c: gold },
            { x: 188, l: '+0.5', c: navyMid },
            { x: 254, l: '+2', c: emerald },
          ].map((p) => (
            <React.Fragment key={p.l}>
              <Circle cx={p.x} cy={46} r={14} fill={p.c} />
              <SvgText x={p.x} y={50} fontSize={8.8} fontWeight="bold" fill={p.c === gold ? navy : '#FFF'} textAnchor="middle">{p.l}</SvgText>
            </React.Fragment>
          ))}
          <SvgText x={150} y={78} fontSize={8.5} fontWeight="bold" fill={slate} textAnchor="middle">x² vs x flips at 0 and 1 (test +0.5!) → Always check fractions &amp; negatives!</SvgText>
        </Svg>
      );
    case 'q-ages-partnership':
      return (
        <Svg width="100%" height={90} viewBox="0 0 300 90">
          <Rect x={10} y={14} width={134} height={56} rx={9} fill={Colors.navyTint} />
          <SvgText x={77} y={33} fontSize={9.2} fontWeight="bold" fill={navy} textAnchor="middle">AGES: Frozen Gap</SvgText>
          <SvgText x={77} y={50} fontSize={8.5} fontWeight="bold" fill={slate} textAnchor="middle">Equalize |A − B| first</SvgText>
          <SvgText x={77} y={63} fontSize={7.8} fontWeight="bold" fill={navyMid} textAnchor="middle">N people +t → +N×t</SvgText>
          <Rect x={156} y={14} width={134} height={56} rx={9} fill="#ECFDF5" />
          <SvgText x={223} y={33} fontSize={9.2} fontWeight="bold" fill="#065F46" textAnchor="middle">PARTNERSHIP</SvgText>
          <SvgText x={223} y={50} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">Capital × Months</SvgText>
          <SvgText x={223} y={63} fontSize={7.8} fontWeight="bold" fill="#065F46" textAnchor="middle">STAYED (not joined!)</SvgText>
          <SvgText x={150} y={83} fontSize={8.2} fontWeight="bold" fill={slate} textAnchor="middle">Slash zeros &amp; GCD(months) before multiplying</SvgText>
        </Svg>
      );
    case 'q-mensuration':
      return (
        <Svg width="100%" height={90} viewBox="0 0 300 90">
          {[
            { t: '1D Fence', s: 'm · 2(l+b)', x: 8, bg: Colors.navyTint, fg: navy },
            { t: '2D Paint', s: 'Hemi 3πr²!', x: 104, bg: '#FEF3C7', fg: '#92400E' },
            { t: '3D Water', s: 'Cone ⅓ cyl', x: 200, bg: '#ECFDF5', fg: '#065F46' },
          ].map((b) => (
            <React.Fragment key={b.t}>
              <Rect x={b.x} y={14} width={92} height={48} rx={9} fill={b.bg} />
              <SvgText x={b.x + 46} y={33} fontSize={9.2} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.t}</SvgText>
              <SvgText x={b.x + 46} y={50} fontSize={8.5} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.s}</SvgText>
            </React.Fragment>
          ))}
          <SvgText x={150} y={80} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">Melting: V_big = N × V_small (cancel π!) · π=22/7 → check ÷11</SvgText>
        </Svg>
      );
    case 'q-geometry-trig-apgp':
      return (
        <Svg width="100%" height={90} viewBox="0 0 300 90">
          <Polygon points="20,72 96,72 96,18" fill="rgba(37,71,255,0.12)" stroke={navyMid} strokeWidth={2} />
          <SvgText x={58} y={85} fontSize={8} fontWeight="bold" fill={navy} textAnchor="middle">Base</SvgText>
          <SvgText x={104} y={48} fontSize={8} fontWeight="bold" fill={emerald}>H</SvgText>
          <SvgText x={198} y={26} fontSize={9} fontWeight="bold" fill={navy} textAnchor="middle">tan 30°=1/√3 · 45°=1 · 60°=√3</SvgText>
          <SvgText x={198} y={45} fontSize={8.5} fontWeight="bold" fill={emerald} textAnchor="middle">Triplets: 3-4-5 · 5-12-13 · 8-15-17</SvgText>
          <SvgText x={198} y={64} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">AP: a+(n−1)d · GP: a·r^(n−1)</SvgText>
          <SvgText x={198} y={81} fontSize={7.8} fontWeight="bold" fill={slate} textAnchor="middle">Cancel primes before big powers</SvgText>
        </Svg>
      );
    case 'r-direction-sense':
      return (
        <Svg width="100%" height={92} viewBox="0 0 300 92">
          <Line x1={58} y1={18} x2={58} y2={76} stroke={navy} strokeWidth={2} />
          <Line x1={26} y1={47} x2={90} y2={47} stroke={navy} strokeWidth={2} />
          <Line x1={58} y1={47} x2={82} y2={24} stroke={emerald} strokeWidth={2.5} />
          <Circle cx={82} cy={24} r={3.5} fill={emerald} />
          <SvgText x={58} y={13} fontSize={8} fontWeight="bold" fill={navyMid} textAnchor="middle">N</SvgText>
          <SvgText x={58} y={87} fontSize={8} fontWeight="bold" fill={gold} textAnchor="middle">S</SvgText>
          <SvgText x={96} y={50} fontSize={8} fontWeight="bold" fill={emerald}>E</SvgText>
          <SvgText x={18} y={50} fontSize={8} fontWeight="bold" fill={crimson} textAnchor="middle">W</SvgText>
          <SvgText x={200} y={28} fontSize={9.2} fontWeight="bold" fill={navy} textAnchor="middle">NESW CANCEL GRID</SvgText>
          <SvgText x={200} y={45} fontSize={8.8} fontWeight="bold" fill={emerald} textAnchor="middle">Δx = E − W  ·  Δy = N − S</SvgText>
          <SvgText x={200} y={62} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">Triplets: (6,8)→10 · (5,12)→13</SvgText>
          <SvgText x={200} y={78} fontSize={8} fontWeight="bold" fill={crimson} textAnchor="middle">Facing South: Left = EAST!</SvgText>
        </Svg>
      );
    case 'r-words-ranking':
      return (
        <Svg width="100%" height={88} viewBox="0 0 300 88">
          <Rect x={10} y={12} width={134} height={50} rx={9} fill="#ECFDF5" />
          <SvgText x={77} y={32} fontSize={9} fontWeight="bold" fill="#065F46" textAnchor="middle">Simple (L+R ≤ T)</SvgText>
          <SvgText x={77} y={48} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">Mid = T − (L + R)</SvgText>
          <Rect x={156} y={12} width={134} height={50} rx={9} fill="#FEF2F2" />
          <SvgText x={223} y={32} fontSize={9} fontWeight="bold" fill="#991B1B" textAnchor="middle">Overlap (L+R &gt; T+1)</SvgText>
          <SvgText x={223} y={48} fontSize={8.5} fontWeight="bold" fill="#991B1B" textAnchor="middle">Mid = (L+R) − T − 2</SvgText>
          <SvgText x={150} y={77} fontSize={8.5} fontWeight="bold" fill={slate} textAnchor="middle">Single person: Total = L + R − 1 · Check twin anagrams</SvgText>
        </Svg>
      );
    case 'r-input-output-ds':
      return (
        <Svg width="100%" height={88} viewBox="0 0 300 88">
          {[
            { t: '1. FINAL', s: 'Spot rule', x: 10, bg: navy, fg: Colors.reserveGoldBright },
            { t: '2. 1-Letter', s: 'c 42 a 19', x: 106, bg: navyMid, fg: '#FFF' },
            { t: '3. Auto-skip', s: '0 steps!', x: 202, bg: emerald, fg: '#FFF' },
          ].map((b, i) => (
            <React.Fragment key={b.t}>
              <Rect x={b.x} y={16} width={88} height={46} rx={8} fill={b.bg} />
              <SvgText x={b.x + 44} y={36} fontSize={9.2} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.t}</SvgText>
              <SvgText x={b.x + 44} y={51} fontSize={8} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.s}</SvgText>
              {i < 2 ? <SvgText x={b.x + 93} y={43} fontSize={10} fontWeight="bold" fill={slate} textAnchor="middle">→</SvgText> : null}
            </React.Fragment>
          ))}
          <SvgText x={150} y={78} fontSize={8.3} fontWeight="bold" fill={slate} textAnchor="middle">DS: Sealed boxes · 2 valid orders = NOT sufficient</SvgText>
        </Svg>
      );
    case 'r-critical-reasoning':
      return (
        <Svg width="100%" height={88} viewBox="0 0 300 88">
          {[
            { t: 'Kill Extremes', s: 'all/only/never', x: 8, bg: '#FEF2F2', fg: '#991B1B' },
            { t: 'Negate It', s: 'Stem breaks?', x: 104, bg: Colors.navyTint, fg: navy },
            { t: 'Scope Check', s: 'NEW vs OLD', x: 200, bg: '#ECFDF5', fg: '#065F46' },
          ].map((b) => (
            <React.Fragment key={b.t}>
              <Rect x={b.x} y={14} width={92} height={48} rx={9} fill={b.bg} />
              <SvgText x={b.x + 46} y={34} fontSize={9} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.t}</SvgText>
              <SvgText x={b.x + 46} y={49} fontSize={8} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.s}</SvgText>
            </React.Fragment>
          ))}
          <SvgText x={150} y={78} fontSize={8.2} fontWeight="bold" fill={slate} textAnchor="middle">Cause = problem (5× fraud) · Effect = policy / committee</SvgText>
        </Svg>
      );
    case 'r-series-analogy-odd':
      return (
        <Svg width="100%" height={88} viewBox="0 0 300 88">
          <Rect x={10} y={14} width={134} height={48} rx={9} fill="#ECFDF5" />
          <SvgText x={77} y={34} fontSize={9.2} fontWeight="bold" fill="#065F46" textAnchor="middle">L+R / R+L → ADD</SvgText>
          <SvgText x={77} y={49} fontSize={8} fontWeight="bold" fill="#065F46" textAnchor="middle">Anchor LAST side</SvgText>
          <Rect x={156} y={14} width={134} height={48} rx={9} fill={Colors.navyTint} />
          <SvgText x={223} y={34} fontSize={9.2} fontWeight="bold" fill={navy} textAnchor="middle">L+L / R+R → SUB</SvgText>
          <SvgText x={223} y={49} fontSize={8} fontWeight="bold" fill={navyMid} textAnchor="middle">Factor blanks 3×4, 4×4</SvgText>
          <SvgText x={150} y={78} fontSize={8.2} fontWeight="bold" fill={crimson} textAnchor="middle">Composite traps: 51, 57, 87, 91, 119 are NOT prime!</SvgText>
        </Svg>
      );
    case 'r-clocks-calendars':
      return (
        <Svg width="100%" height={88} viewBox="0 0 300 88">
          <Rect x={10} y={12} width={134} height={54} rx={9} fill={Colors.navyTint} />
          <SvgText x={77} y={31} fontSize={9.2} fontWeight="bold" fill={navy} textAnchor="middle">|30H − 5.5M|</SvgText>
          <SvgText x={77} y={46} fontSize={8} fontWeight="bold" fill={navyMid} textAnchor="middle">5.5M = 5M + M/2</SvgText>
          <SvgText x={77} y={58} fontSize={7.8} fontWeight="bold" fill={slate} textAnchor="middle">Mirror: 11:60 − H:M</SvgText>
          <Rect x={156} y={12} width={134} height={54} rx={9} fill="#FEF3C7" />
          <SvgText x={223} y={31} fontSize={9.2} fontWeight="bold" fill="#92400E" textAnchor="middle">Odd Days mod 7</SvgText>
          <SvgText x={223} y={46} fontSize={8} fontWeight="bold" fill="#92400E" textAnchor="middle">31d=+3 · 30d=+2</SvgText>
          <SvgText x={223} y={58} fontSize={7.8} fontWeight="bold" fill="#92400E" textAnchor="middle">Leap century ÷400!</SvgText>
          <SvgText x={150} y={80} fontSize={8.2} fontWeight="bold" fill={slate} textAnchor="middle">0° &amp; 180° happen 11×/12h · 1900 is NOT leap!</SvgText>
        </Svg>
      );
    case 'r-nonverbal-cubes-venn':
      return (
        <Svg width="100%" height={88} viewBox="0 0 300 88">
          {[
            { t: '3-Face', f: '8', x: 8, bg: crimson },
            { t: '2-Face', f: '12(n−2)', x: 80, bg: gold },
            { t: '1-Face', f: '6(n−2)²', x: 152, bg: navyMid },
            { t: '0-Face', f: '(n−2)³', x: 224, bg: emerald },
          ].map((b) => (
            <React.Fragment key={b.t}>
              <Rect x={b.x} y={16} width={66} height={46} rx={8} fill={b.bg} />
              <SvgText x={b.x + 33} y={34} fontSize={8} fontWeight="bold" fill={b.bg === gold ? navy : '#FFF'} textAnchor="middle">{b.t}</SvgText>
              <SvgText x={b.x + 33} y={51} fontSize={9} fontWeight="bold" fill={b.bg === gold ? navy : '#FFF'} textAnchor="middle">{b.f}</SvgText>
            </React.Fragment>
          ))}
          <SvgText x={150} y={78} fontSize={8.2} fontWeight="bold" fill={violet} textAnchor="middle">Sum = n³ · Cuts = 3(n−1) · 3×3 grid = 14 squares!</SvgText>
        </Svg>
      );
    default:
      return null;
  }
}

function renderSvgScene(
  topicId: string,
  trapTag?: string | null,
  methodKind?: StudifiedTip['kind'],
  ctx?: DiagramContext,
  chapterId?: string
) {
  if (chapterId) {
    const bespoke = renderChapterScene(chapterId);
    if (bespoke) return bespoke;
  }
  const navy = Colors.navyDeep;
  const navyMid = Colors.navyMid;
  const gold = Colors.reserveGold;
  const emerald = Colors.emerald;
  const crimson = Colors.crimson;
  const slate = '#64748B';
  const grid = '#CBD5E1';
  const ctxKey = getContextKey(topicId, trapTag, ctx);

  // Context-accurate scenes so diagrams always match the actual question asked
  if (ctxKey === 'seating') {
    return (
      <Svg width="100%" height={92} viewBox="0 0 300 92">
        <Circle cx={72} cy={46} r={30} fill="#F1F5F9" stroke={navy} strokeWidth={2} />
        <SvgText x={72} y={44} fontSize={7.8} fontWeight="bold" fill={navy} textAnchor="middle">FACE</SvgText>
        <SvgText x={72} y={54} fontSize={7.8} fontWeight="bold" fill={navy} textAnchor="middle">CENTER</SvgText>
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const px = 72 + 30 * Math.cos(rad);
          const py = 46 + 30 * Math.sin(rad);
          return (
            <React.Fragment key={deg}>
              <Circle cx={px} cy={py} r={8} fill={i === 0 ? gold : navyMid} />
              <SvgText x={px} y={py + 3} fontSize={7.8} fontWeight="bold" fill={i === 0 ? navy : '#FFF'} textAnchor="middle">
                {['A', 'B', 'C', 'D', 'E', 'F'][i]}
              </SvgText>
            </React.Fragment>
          );
        })}
        <SvgText x={208} y={30} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">CIRCULAR RULE</SvgText>
        <SvgText x={208} y={47} fontSize={9} fontWeight="bold" fill="#065F46" textAnchor="middle">LEFT = Clockwise →</SvgText>
        <SvgText x={208} y={62} fontSize={9} fontWeight="bold" fill="#92400E" textAnchor="middle">RIGHT = Anti-clockwise ←</SvgText>
        <SvgText x={208} y={77} fontSize={8.5} fontWeight="bold" fill={slate} textAnchor="middle">Opposite = N ÷ 2 seats away</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'di_table') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <Rect x={14} y={12} width={272} height={22} rx={5} fill={navy} />
        <SvgText x={60} y={26} fontSize={8.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Deposits</SvgText>
        <SvgText x={150} y={26} fontSize={8.5} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">Advances</SvgText>
        <SvgText x={240} y={26} fontSize={8.5} fontWeight="bold" fill="#A7F3D0" textAnchor="middle">GNPA %</SvgText>
        <Rect x={14} y={38} width={132} height={36} rx={7} fill={Colors.navyTint} />
        <SvgText x={80} y={54} fontSize={8.5} fontWeight="bold" fill={navy} textAnchor="middle">CD Ratio Base</SvgText>
        <SvgText x={80} y={67} fontSize={8.2} fontWeight="bold" fill={navyMid} textAnchor="middle">Advances ÷ Deposits</SvgText>
        <Rect x={154} y={38} width={132} height={36} rx={7} fill="#ECFDF5" />
        <SvgText x={220} y={54} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">GNPA ₹ Base</SvgText>
        <SvgText x={220} y={67} fontSize={8.2} fontWeight="bold" fill="#065F46" textAnchor="middle">GNPA% × Advances</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'work_lcm') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <SvgText x={150} y={17} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">TIME & WORK — LCM EFFICIENCY</SvgText>
        <Rect x={18} y={28} width={264} height={22} rx={6} fill="#E2E8F0" />
        <Rect x={18} y={28} width={170} height={22} rx={6} fill={navy} />
        <SvgText x={103} y={43} fontSize={9} fontWeight="bold" fill="#FFF" textAnchor="middle">Worker A (e₁ / day)</SvgText>
        <Rect x={188} y={28} width={94} height={22} rx={6} fill={emerald} />
        <SvgText x={235} y={43} fontSize={9} fontWeight="bold" fill="#FFF" textAnchor="middle">B (e₂ / day)</SvgText>
        <SvgText x={150} y={67} fontSize={9} fontWeight="bold" fill={navyMid} textAnchor="middle">Total Work = LCM(days)  •  Days = Work ÷ (e₁ + e₂)</SvgText>
        <SvgText x={150} y={81} fontSize={8.2} fontWeight="bold" fill={slate} textAnchor="middle">Leaves X days early → Add X × rate to Total Work</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'probability') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">“AT LEAST ONE” COMPLEMENT BAR</SvgText>
        <Rect x={18} y={28} width={264} height={26} rx={7} fill="#E2E8F0" />
        <Rect x={18} y={28} width={220} height={26} rx={7} fill={emerald} />
        <SvgText x={128} y={45} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">At least 1 = 1 − P(none)</SvgText>
        <Rect x={238} y={28} width={44} height={26} rx={6} fill={crimson} />
        <SvgText x={260} y={45} fontSize={8} fontWeight="bold" fill="#FFF" textAnchor="middle">None</SvgText>
        <SvgText x={150} y={73} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">Always 1 − (single failure probability)ⁿ</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'inequality') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">INEQUALITY PRIORITY LADDER</SvgText>
        <Rect x={20} y={28} width={76} height={28} rx={7} fill={navy} />
        <SvgText x={58} y={46} fontSize={10.5} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">1st: &gt; / &lt;</SvgText>
        <Rect x={112} y={28} width={76} height={28} rx={7} fill={navyMid} />
        <SvgText x={150} y={46} fontSize={10.5} fontWeight="bold" fill="#FFF" textAnchor="middle">2nd: ≥ / ≤</SvgText>
        <Rect x={204} y={28} width={76} height={28} rx={7} fill={emerald} />
        <SvgText x={242} y={46} fontSize={10.5} fontWeight="bold" fill="#FFF" textAnchor="middle">3rd: =</SvgText>
        <SvgText x={150} y={74} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">If chain gives P ≥ S: &quot;P &gt; S&quot; + &quot;P = S&quot; → Either I or II</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'coding_27') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">SUM-27 OPPOSITE LETTER PAIRS</SvgText>
        {[
          { p: 'A ↔ Z', s: '1+26', x: 16 },
          { p: 'C ↔ X', s: '3+24', x: 86 },
          { p: 'T ↔ G', s: '20+7', x: 156 },
          { p: 'M ↔ N', s: '13+14', x: 226 },
        ].map((item) => (
          <React.Fragment key={item.p}>
            <Rect x={item.x} y={28} width={60} height={34} rx={7} fill={Colors.navyTint} stroke={Colors.navyBorder} />
            <SvgText x={item.x + 30} y={44} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">{item.p}</SvgText>
            <SvgText x={item.x + 30} y={56} fontSize={7.8} fontWeight="bold" fill={emerald} textAnchor="middle">{item.s}=27</SvgText>
          </React.Fragment>
        ))}
        <SvgText x={150} y={77} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">Mirror Rank = 27 − Forward Rank</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'quad_sqrt') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <Rect x={14} y={14} width={126} height={58} rx={9} fill="#FEF3C7" stroke="#FCD34D" />
        <SvgText x={77} y={34} fontSize={10} fontWeight="bold" fill="#92400E" textAnchor="middle">x² = k (Even Power)</SvgText>
        <SvgText x={77} y={56} fontSize={11} fontWeight="bold" fill={navy} textAnchor="middle">x = +√k  and  −√k</SvgText>
        <Rect x={160} y={14} width={126} height={58} rx={9} fill="#ECFDF5" stroke="#A7F3D0" />
        <SvgText x={223} y={34} fontSize={10} fontWeight="bold" fill="#065F46" textAnchor="middle">y = √k (Principal)</SvgText>
        <SvgText x={223} y={56} fontSize={11} fontWeight="bold" fill="#065F46" textAnchor="middle">y = +√k  ONLY</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'digital_sum') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">DIGITAL SUM CHECK (EXACT ONLY!)</SvgText>
        <Rect x={16} y={28} width={108} height={32} rx={8} fill={navy} />
        <SvgText x={70} y={48} fontSize={9.5} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">Sum digits (9 ≡ 0)</SvgText>
        <SvgText x={150} y={48} fontSize={12} fontWeight="bold" fill={emerald} textAnchor="middle">≡</SvgText>
        <Rect x={176} y={28} width={108} height={32} rx={8} fill={emerald} />
        <SvgText x={230} y={48} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Option Digit Sum</SvgText>
        <SvgText x={150} y={76} fontSize={8.5} fontWeight="bold" fill={crimson} textAnchor="middle">NEVER apply Digital Sum to Approximation questions!</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'base_split') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">MENTAL % BASE SPLITTING</SvgText>
        <Rect x={18} y={28} width={84} height={30} rx={7} fill={navyMid} />
        <SvgText x={60} y={47} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Nearest 10%</SvgText>
        <SvgText x={115} y={48} fontSize={11} fontWeight="bold" fill={navy} textAnchor="middle">±</SvgText>
        <Rect x={128} y={28} width={72} height={30} rx={7} fill={gold} />
        <SvgText x={164} y={47} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">1% / 5%</SvgText>
        <SvgText x={212} y={48} fontSize={11} fontWeight="bold" fill={navy} textAnchor="middle">=</SvgText>
        <Rect x={224} y={28} width={58} height={30} rx={7} fill={emerald} />
        <SvgText x={253} y={47} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">No Pen</SvgText>
        <SvgText x={150} y={76} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">Break odd percentages into friendly round chunks!</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'cbrt') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <Polygon points="56,22 96,10 132,22 92,36" fill={gold} />
        <Polygon points="56,22 92,36 92,72 56,56" fill={navyMid} />
        <Polygon points="92,36 132,22 132,56 92,72" fill={navy} />
        <SvgText x={92} y={56} fontSize={11} fontWeight="bold" fill="#FFF" textAnchor="middle">∛n</SvgText>
        <Rect x={156} y={14} width={132} height={28} rx={7} fill="#ECFDF5" stroke="#A7F3D0" />
        <SvgText x={222} y={32} fontSize={10} fontWeight="bold" fill="#065F46" textAnchor="middle">FLIP: 2 ↔ 8  |  3 ↔ 7</SvgText>
        <Rect x={156} y={48} width={132} height={28} rx={7} fill={Colors.navyTint} />
        <SvgText x={222} y={66} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">SAME: 1, 4, 5, 6, 9, 0</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'prime_split') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">ROUND-TEN PRIME SPLIT</SvgText>
        <Rect x={18} y={28} width={104} height={30} rx={7} fill={navy} />
        <SvgText x={70} y={47} fontSize={9.5} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">Round Ten × m</SvgText>
        <SvgText x={136} y={48} fontSize={11} fontWeight="bold" fill={navy} textAnchor="middle">±</SvgText>
        <Rect x={150} y={28} width={66} height={30} rx={7} fill={gold} />
        <SvgText x={183} y={47} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">gap × m</SvgText>
        <SvgText x={229} y={48} fontSize={11} fontWeight="bold" fill={navy} textAnchor="middle">=</SvgText>
        <Rect x={242} y={28} width={44} height={30} rx={7} fill={emerald} />
        <SvgText x={264} y={47} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Ans</SvgText>
        <SvgText x={150} y={76} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">Snap 19→20−1, 29→30−1, 47→50−3 mentally!</SvgText>
      </Svg>
    );
  }

  if (ctxKey === 'coded_blood') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={18} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">BLOOD RELATION GENDER CHECK</SvgText>
        <Rect x={26} y={28} width={72} height={28} rx={7} fill={navy} />
        <SvgText x={62} y={46} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Target</SvgText>
        <Rect x={114} y={28} width={72} height={28} rx={7} fill={gold} />
        <SvgText x={150} y={46} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">Gen Gap</SvgText>
        <Rect x={202} y={28} width={72} height={28} rx={7} fill={crimson} />
        <SvgText x={238} y={46} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Gender (?)</SvgText>
        <SvgText x={150} y={74} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">If target gender is NOT given → Cannot be determined!</SvgText>
      </Svg>
    );
  }

  // Studified signature method visual scenes
  if (methodKind === 'cross_mult') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <SvgText x={150} y={16} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">CROSS-MULTIPLICATION (NO x, y!)</SvgText>
        <Rect x={34} y={24} width={44} height={22} rx={6} fill={navy} />
        <SvgText x={56} y={39} fontSize={10} fontWeight="bold" fill="#FFF" textAnchor="middle">A</SvgText>
        <Rect x={106} y={24} width={44} height={22} rx={6} fill={navy} />
        <SvgText x={128} y={39} fontSize={10} fontWeight="bold" fill="#FFF" textAnchor="middle">B</SvgText>
        <Line x1={78} y1={35} x2={106} y2={62} stroke={gold} strokeWidth={2.2} />
        <Line x1={106} y1={35} x2={78} y2={62} stroke={emerald} strokeWidth={2.2} />
        <Rect x={34} y={54} width={44} height={22} rx={6} fill={navyMid} />
        <SvgText x={56} y={69} fontSize={10} fontWeight="bold" fill="#FFF" textAnchor="middle">C</SvgText>
        <Rect x={106} y={54} width={44} height={22} rx={6} fill={navyMid} />
        <SvgText x={128} y={69} fontSize={10} fontWeight="bold" fill="#FFF" textAnchor="middle">D</SvgText>
        <SvgText x={222} y={40} fontSize={9} fontWeight="bold" fill={navy} textAnchor="middle">Unit Diff = |AD − BC|</SvgText>
        <SvgText x={222} y={56} fontSize={9} fontWeight="bold" fill={emerald} textAnchor="middle">Val Diff = |CS₂ − DS₁|</SvgText>
        <SvgText x={222} y={73} fontSize={8.2} fontWeight="bold" fill={slate} textAnchor="middle">1 Unit → Top Row (A, B)</SvgText>
      </Svg>
    );
  }

  if (methodKind === 'alligation') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <SvgText x={150} y={16} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">ALLIGATION CRISS-CROSS</SvgText>
        <Rect x={24} y={24} width={72} height={22} rx={6} fill={navyMid} />
        <SvgText x={60} y={39} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Low (L)</SvgText>
        <Rect x={204} y={24} width={72} height={22} rx={6} fill={navy} />
        <SvgText x={240} y={39} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">High (H)</SvgText>
        <Line x1={96} y1={35} x2={204} y2={68} stroke={emerald} strokeWidth={2.2} />
        <Line x1={204} y1={35} x2={96} y2={68} stroke={gold} strokeWidth={2.2} />
        <Circle cx={150} cy={52} r={17} fill={Colors.reserveGoldLight} stroke={gold} strokeWidth={2} />
        <SvgText x={150} y={55} fontSize={9} fontWeight="bold" fill={navy} textAnchor="middle">Mean</SvgText>
        <SvgText x={60} y={78} fontSize={9.5} fontWeight="bold" fill="#92400E" textAnchor="middle">H − Mean</SvgText>
        <SvgText x={150} y={79} fontSize={10} fontWeight="bold" fill={slate} textAnchor="middle">:</SvgText>
        <SvgText x={240} y={78} fontSize={9.5} fontWeight="bold" fill="#065F46" textAnchor="middle">Mean − L</SvgText>
      </Svg>
    );
  }

  if (methodKind === 'deviation') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <SvgText x={150} y={16} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">SHIFTING / DEVIATION AVERAGE</SvgText>
        <Line x1={20} y1={52} x2={280} y2={52} stroke={gold} strokeWidth={2.2} strokeDasharray="5,3" />
        <SvgText x={282} y={55} fontSize={7.8} fontWeight="bold" fill="#92400E" textAnchor="end">BASE</SvgText>
        {[
          { x: 46, h: -10, lbl: '−2', c: crimson },
          { x: 94, h: 10, lbl: '+2', c: emerald },
          { x: 142, h: 24, lbl: '+5', c: emerald },
          { x: 190, h: -15, lbl: '−3', c: crimson },
          { x: 238, h: 30, lbl: '+8', c: emerald },
        ].map((b) => (
          <React.Fragment key={b.x}>
            <Rect
              x={b.x - 12}
              y={b.h > 0 ? 52 - b.h : 52}
              width={24}
              height={Math.abs(b.h)}
              rx={4}
              fill={b.c}
            />
            <SvgText
              x={b.x}
              y={b.h > 0 ? 48 - b.h : 66 - b.h}
              fontSize={8.5}
              fontWeight="bold"
              fill={b.c}
              textAnchor="middle"
            >
              {b.lbl}
            </SvgText>
          </React.Fragment>
        ))}
        <SvgText x={150} y={85} fontSize={8.8} fontWeight="bold" fill={navy} textAnchor="middle">True Avg = Assumed Base + (Σ Deviations ÷ N)</SvgText>
      </Svg>
    );
  }

  // Specific high-yield trap scenes first
  if (trapTag === 'equal_cp_vs_sp_trap') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <Rect x={8} y={10} width={132} height={70} rx={10} fill="#ECFDF5" stroke="#A7F3D0" />
        <SvgText x={74} y={28} fontSize={10} fontWeight="bold" fill="#065F46" textAnchor="middle">EQUAL CP (±x%)</SvgText>
        <Rect x={26} y={40} width={40} height={18} rx={4} fill={emerald} />
        <SvgText x={46} y={53} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">+x%</SvgText>
        <Rect x={82} y={40} width={40} height={18} rx={4} fill={crimson} />
        <SvgText x={102} y={53} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">−x%</SvgText>
        <SvgText x={74} y={72} fontSize={10.5} fontWeight="bold" fill="#065F46" textAnchor="middle">NET = 0% (Cancel)</SvgText>

        <Rect x={160} y={10} width={132} height={70} rx={10} fill="#FEF2F2" stroke="#FECACA" />
        <SvgText x={226} y={28} fontSize={10} fontWeight="bold" fill="#991B1B" textAnchor="middle">EQUAL SP (±x%)</SvgText>
        <Path d="M 180 42 L 270 58" stroke={crimson} strokeWidth={3} strokeLinecap="round" />
        <Circle cx={226} cy={50} r={5} fill={gold} />
        <SvgText x={226} y={72} fontSize={10.5} fontWeight="bold" fill="#991B1B" textAnchor="middle">LOSS = (x² / 100)%</SvgText>
      </Svg>
    );
  }

  if (trapTag === 'faulty_weight_base_trap') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <Line x1={150} y1={18} x2={150} y2={76} stroke={navy} strokeWidth={3} />
        <Line x1={65} y1={32} x2={235} y2={44} stroke={gold} strokeWidth={3.5} strokeLinecap="round" />
        <Polygon points="142,76 158,76 150,62" fill={navy} />
        <Rect x={36} y={40} width={60} height={24} rx={5} fill={navyMid} />
        <SvgText x={66} y={55} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">1000g</SvgText>
        <SvgText x={66} y={26} fontSize={8.5} fontWeight="bold" fill={slate} textAnchor="middle">CLAIMED</SvgText>
        <Rect x={204} y={50} width={62} height={24} rx={5} fill={emerald} />
        <SvgText x={235} y={65} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Actual W</SvgText>
        <SvgText x={235} y={36} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">BASE = W!</SvgText>
        <SvgText x={150} y={14} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">Gain % = (Error ÷ Actual W) × 100</SvgText>
      </Svg>
    );
  }

  if (trapTag === 'free_items_denominator_trap') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <SvgText x={150} y={18} fontSize={10} fontWeight="bold" fill={navy} textAnchor="middle">Buy X (Paid) + Get Y (Free) → Total = X + Y</SvgText>
        {[0, 1, 2].map((i) => (
          <Rect key={i} x={30 + i * 50} y={30} width={44} height={28} rx={6} fill={navyMid} />
        ))}
        <SvgText x={97} y={48} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">PAID (X)</SvgText>
        <Rect x={182} y={30} width={44} height={28} rx={6} fill={emerald} />
        <Rect x={232} y={30} width={44} height={28} rx={6} fill={emerald} />
        <SvgText x={229} y={48} fontSize={9} fontWeight="bold" fill="#FFF" textAnchor="middle">FREE Y</SvgText>
        <Line x1={30} y1={68} x2={276} y2={68} stroke={gold} strokeWidth={2.5} />
        <SvgText x={153} y={82} fontSize={9.5} fontWeight="bold" fill="#92400E" textAnchor="middle">Discount % = Y ÷ (X + Y) × 100</SvgText>
      </Svg>
    );
  }

  if (topicId === 'boats-streams') {
    return (
      <Svg width="100%" height={92} viewBox="0 0 300 92">
        <Rect x={8} y={8} width={284} height={34} rx={8} fill="#ECFDF5" stroke="#A7F3D0" />
        <SvgText x={20} y={22} fontSize={9} fontWeight="bold" fill="#065F46">DOWNSTREAM (With current)</SvgText>
        <Path d="M 20 32 L 155 32" stroke={emerald} strokeWidth={3} strokeLinecap="round" />
        <Polygon points="155,27 166,32 155,37" fill={emerald} />
        <SvgText x={232} y={30} fontSize={12} fontWeight="bold" fill={navy} textAnchor="middle">D = B + S</SvgText>

        <Rect x={8} y={50} width={284} height={34} rx={8} fill="#FEF3C7" stroke="#FCD34D" />
        <SvgText x={20} y={64} fontSize={9} fontWeight="bold" fill="#92400E">UPSTREAM (Against current)</SvgText>
        <Path d="M 164 74 L 30 74" stroke={gold} strokeWidth={3} strokeLinecap="round" />
        <Polygon points="30,69 19,74 30,79" fill={gold} />
        <SvgText x={232} y={72} fontSize={12} fontWeight="bold" fill={navy} textAnchor="middle">U = B − S</SvgText>
      </Svg>
    );
  }

  if (topicId === 'si-ci') {
    return (
      <Svg width="100%" height={92} viewBox="0 0 300 92">
        <Line x1={32} y1={74} x2={280} y2={74} stroke={grid} strokeWidth={1.5} />
        {/* SI linear bars */}
        {[0, 1, 2].map((i) => (
          <Rect key={`si-${i}`} x={50 + i * 74} y={50} width={24} height={24} rx={3} fill={navyMid} />
        ))}
        {/* CI compounding bars */}
        <Rect x={78} y={50} width={24} height={24} rx={3} fill={gold} />
        <Rect x={152} y={36} width={24} height={38} rx={3} fill={gold} />
        <Rect x={226} y={16} width={24} height={58} rx={3} fill={emerald} />
        <Path d="M 62 50 Q 165 44 238 16" fill="none" stroke={crimson} strokeWidth={2} strokeDasharray="4,3" />
        <SvgText x={74} y={86} fontSize={9} fontWeight="bold" fill={slate} textAnchor="middle">Yr 1</SvgText>
        <SvgText x={148} y={86} fontSize={9} fontWeight="bold" fill={slate} textAnchor="middle">Yr 2</SvgText>
        <SvgText x={222} y={86} fontSize={9} fontWeight="bold" fill={slate} textAnchor="middle">Yr 3 (+Gap)</SvgText>
        <SvgText x={18} y={18} fontSize={8.5} fontWeight="bold" fill={navy}>SI=flat · CI=power</SvgText>
      </Svg>
    );
  }

  if (topicId === 'profit-loss') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <Rect x={14} y={30} width={70} height={32} rx={8} fill={navy} />
        <SvgText x={49} y={50} fontSize={11} fontWeight="bold" fill="#FFF" textAnchor="middle">CP</SvgText>
        <Rect x={115} y={16} width={70} height={32} rx={8} fill={gold} />
        <SvgText x={150} y={36} fontSize={11} fontWeight="bold" fill={navy} textAnchor="middle">MP</SvgText>
        <Rect x={216} y={30} width={70} height={32} rx={8} fill={emerald} />
        <SvgText x={251} y={50} fontSize={11} fontWeight="bold" fill="#FFF" textAnchor="middle">SP</SvgText>
        <Path d="M 84 40 L 113 30" stroke={navyMid} strokeWidth={2} />
        <SvgText x={95} y={24} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">+M%</SvgText>
        <Path d="M 185 30 L 214 40" stroke={crimson} strokeWidth={2} />
        <SvgText x={202} y={24} fontSize={8.5} fontWeight="bold" fill={crimson} textAnchor="middle">−D%</SvgText>
        <Path d="M 84 58 Q 150 82 216 58" fill="none" stroke={emerald} strokeWidth={2} strokeDasharray="4,3" />
        <SvgText x={150} y={80} fontSize={8.8} fontWeight="bold" fill="#065F46" textAnchor="middle">Net P% = (SP − CP) ÷ CP</SvgText>
      </Svg>
    );
  }

  if (topicId === 'fractions' || topicId === 'pct-to-fractions') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <SvgText x={150} y={17} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">100% UNIT BAR ANCHORS</SvgText>
        <Rect x={14} y={25} width={272} height={22} rx={5} fill="#E2E8F0" />
        <Rect x={14} y={25} width={68} height={22} rx={5} fill={navy} />
        <SvgText x={48} y={39} fontSize={9} fontWeight="bold" fill="#FFF" textAnchor="middle">1/4 = 25%</SvgText>
        <Rect x={82} y={25} width={45.3} height={22} fill={emerald} />
        <SvgText x={105} y={39} fontSize={8} fontWeight="bold" fill="#FFF" textAnchor="middle">1/6</SvgText>
        <Rect x={127.3} y={25} width={34} height={22} fill={gold} />
        <SvgText x={144} y={39} fontSize={8} fontWeight="bold" fill={navy} textAnchor="middle">1/8</SvgText>
        <SvgText x={150} y={66} fontSize={9.2} fontWeight="bold" fill={slate} textAnchor="middle">1/6=16⅔%  •  1/7=14.29%  •  1/8=12.5%  •  1/9=11.11%</SvgText>
        <SvgText x={150} y={80} fontSize={8.8} fontWeight="bold" fill={navyMid} textAnchor="middle">1/12=8⅓%  •  1/15=6⅔%  •  1/16=6.25%</SvgText>
      </Svg>
    );
  }

  if (topicId === 'squares-10-20' || topicId === 'squares-21-50') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        <Rect x={48} y={10} width={52} height={42} fill={navy} rx={3} />
        <Rect x={102} y={10} width={28} height={42} fill={gold} rx={3} />
        <Rect x={48} y={54} width={52} height={24} fill={gold} rx={3} />
        <Rect x={102} y={54} width={28} height={24} fill={emerald} rx={3} />
        <SvgText x={74} y={35} fontSize={11} fontWeight="bold" fill="#FFF" textAnchor="middle">a²</SvgText>
        <SvgText x={116} y={35} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">ab</SvgText>
        <SvgText x={74} y={70} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">ab</SvgText>
        <SvgText x={116} y={70} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">b²</SvgText>
        <SvgText x={150} y={30} fontSize={10} fontWeight="bold" fill={navy}>Base-50: (50 ± d)²</SvgText>
        <SvgText x={150} y={48} fontSize={9.5} fontWeight="bold" fill={navyMid}>Left = 25 ± d</SvgText>
        <SvgText x={150} y={64} fontSize={9.5} fontWeight="bold" fill={emerald}>Right = d² (2 digits)</SvgText>
      </Svg>
    );
  }

  if (topicId === 'cubes-1-30') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <Polygon points="56,22 96,10 132,22 92,36" fill={gold} />
        <Polygon points="56,22 92,36 92,72 56,56" fill={navyMid} />
        <Polygon points="92,36 132,22 132,56 92,72" fill={navy} />
        <SvgText x={92} y={56} fontSize={11} fontWeight="bold" fill="#FFF" textAnchor="middle">n³</SvgText>
        <Rect x={156} y={14} width={132} height={28} rx={7} fill="#ECFDF5" stroke="#A7F3D0" />
        <SvgText x={222} y={32} fontSize={10} fontWeight="bold" fill="#065F46" textAnchor="middle">FLIP: 2 ↔ 8  |  3 ↔ 7</SvgText>
        <Rect x={156} y={48} width={132} height={28} rx={7} fill={Colors.navyTint} />
        <SvgText x={222} y={66} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">SAME: 1, 4, 5, 6, 9, 0</SvgText>
      </Svg>
    );
  }

  if (topicId === 'alphabet-codes') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <Line x1={22} y1={32} x2={278} y2={32} stroke={navy} strokeWidth={2.5} />
        {[
          { l: 'E', n: 5, x: 40 },
          { l: 'J', n: 10, x: 95 },
          { l: 'O', n: 15, x: 150 },
          { l: 'T', n: 20, x: 205 },
          { l: 'Y', n: 25, x: 260 },
        ].map((p) => (
          <React.Fragment key={p.l}>
            <Circle cx={p.x} cy={32} r={12} fill={navy} />
            <SvgText x={p.x} y={36} fontSize={10.5} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">{p.l}</SvgText>
            <SvgText x={p.x} y={56} fontSize={9.5} fontWeight="bold" fill={navyMid} textAnchor="middle">{p.n}</SvgText>
          </React.Fragment>
        ))}
        <SvgText x={150} y={76} fontSize={9.5} fontWeight="bold" fill={emerald} textAnchor="middle">Reverse Rank = 27 − Forward  (A↔Z · B↔Y · M↔N)</SvgText>
      </Svg>
    );
  }

  if (topicId === 'mains-ds-qty' || topicId === 'rbi-finance-quant') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <SvgText x={150} y={16} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">DATA SUFFICIENCY & Q1 vs Q2 CHECK</SvgText>
        <Rect x={12} y={24} width={84} height={34} rx={8} fill={navy} />
        <SvgText x={54} y={40} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Stmt I</SvgText>
        <SvgText x={54} y={52} fontSize={7.5} fontWeight="bold" fill={Colors.reserveGoldBright} textAnchor="middle">ALONE FIRST</SvgText>
        <Rect x={108} y={24} width={84} height={34} rx={8} fill={navyMid} />
        <SvgText x={150} y={40} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">Stmt II</SvgText>
        <SvgText x={150} y={52} fontSize={7.5} fontWeight="bold" fill="rgba(255,255,255,0.8)" textAnchor="middle">ERASE I FIRST</SvgText>
        <Rect x={204} y={24} width={84} height={34} rx={8} fill={emerald} />
        <SvgText x={246} y={40} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">I + II</SvgText>
        <SvgText x={246} y={52} fontSize={7.5} fontWeight="bold" fill="#ECFDF5" textAnchor="middle">ONLY IF BOTH FAIL</SvgText>
        <SvgText x={150} y={76} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">Q1 vs Q2: Always plug x = −2, −0.5, 0.5, 2 before picking!</SvgText>
      </Svg>
    );
  }

  if (topicId === 'data-interpretation') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <Circle cx={62} cy={44} r={32} fill="none" stroke="#E2E8F0" strokeWidth={12} />
        <Path d="M 62 12 A 32 32 0 0 1 94 44" fill="none" stroke={navy} strokeWidth={12} />
        <Path d="M 94 44 A 32 32 0 0 1 62 76" fill="none" stroke={emerald} strokeWidth={12} />
        <Path d="M 62 76 A 32 32 0 0 1 30 44" fill="none" stroke={gold} strokeWidth={12} />
        <SvgText x={62} y={47} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">360°</SvgText>
        <SvgText x={118} y={28} fontSize={10} fontWeight="bold" fill={navy}>Angle ↔ % Fast Map</SvgText>
        <SvgText x={118} y={44} fontSize={9.5} fontWeight="bold" fill={emerald}>72° = 20%   •   90° = 25%</SvgText>
        <SvgText x={118} y={60} fontSize={9.5} fontWeight="bold" fill={navyMid}>54° = 15%   •   36° = 10%</SvgText>
        <SvgText x={118} y={76} fontSize={9} fontWeight="bold" fill={slate}>18° = 5%    •   3.6° = 1%</SvgText>
      </Svg>
    );
  }

  if (topicId === 'quadratic') {
    return (
      <Svg width="100%" height={90} viewBox="0 0 300 90">
        {[
          { eq: '+ , +', roots: '− , −', x: 8, y: 10, bg: '#FEE2E2', fg: '#991B1B' },
          { eq: '− , +', roots: '+ , +', x: 156, y: 10, bg: '#ECFDF5', fg: '#065F46' },
          { eq: '+ , −', roots: '−big, +', x: 8, y: 48, bg: '#FEF3C7', fg: '#92400E' },
          { eq: '− , −', roots: '+big, −', x: 156, y: 48, bg: Colors.navyTint, fg: navy },
        ].map((q) => (
          <React.Fragment key={q.eq}>
            <Rect x={q.x} y={q.y} width={136} height={32} rx={7} fill={q.bg} />
            <SvgText x={q.x + 36} y={q.y + 20} fontSize={10} fontWeight="bold" fill={navy} textAnchor="middle">{q.eq}</SvgText>
            <SvgText x={q.x + 70} y={q.y + 20} fontSize={10} fontWeight="bold" fill={slate} textAnchor="middle">→</SvgText>
            <SvgText x={q.x + 105} y={q.y + 20} fontSize={10} fontWeight="bold" fill={q.fg} textAnchor="middle">{q.roots}</SvgText>
          </React.Fragment>
        ))}
      </Svg>
    );
  }

  if (topicId === 'number-series') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        {[30, 88, 146, 204, 262].map((cx, i) => (
          <React.Fragment key={cx}>
            <Circle cx={cx} cy={56} r={14} fill={i === 0 ? gold : i === 4 ? emerald : navy} />
            <SvgText x={cx} y={60} fontSize={9.5} fontWeight="bold" fill={i === 0 ? navy : '#FFF'} textAnchor="middle">
              {['12', '6', '6', '9', '18'][i]}
            </SvgText>
          </React.Fragment>
        ))}
        <Path d="M 38 42 Q 59 18 80 42" fill="none" stroke={gold} strokeWidth={2} />
        <SvgText x={59} y={24} fontSize={8.5} fontWeight="bold" fill="#92400E" textAnchor="middle">×0.5</SvgText>
        <Path d="M 96 42 Q 117 18 138 42" fill="none" stroke={navyMid} strokeWidth={2} />
        <SvgText x={117} y={24} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">×1</SvgText>
        <Path d="M 154 42 Q 175 18 196 42" fill="none" stroke={navyMid} strokeWidth={2} />
        <SvgText x={175} y={24} fontSize={8.5} fontWeight="bold" fill={navyMid} textAnchor="middle">×1.5</SvgText>
        <Path d="M 212 42 Q 233 18 254 42" fill="none" stroke={emerald} strokeWidth={2} />
        <SvgText x={233} y={24} fontSize={8.5} fontWeight="bold" fill={emerald} textAnchor="middle">×2</SvgText>
        <SvgText x={150} y={81} fontSize={8.8} fontWeight="bold" fill={slate} textAnchor="middle">Dip then rise → check ×0.5 / ×1.5 decimal series first!</SvgText>
      </Svg>
    );
  }

  if (topicId === 'bank-reasoning') {
    return (
      <Svg width="100%" height={88} viewBox="0 0 300 88">
        <Circle cx={102} cy={44} r={30} fill="rgba(19,62,115,0.16)" stroke={navy} strokeWidth={2} />
        <Circle cx={142} cy={44} r={30} fill="rgba(14,159,110,0.18)" stroke={emerald} strokeWidth={2} />
        <SvgText x={86} y={47} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">A</SvgText>
        <SvgText x={122} y={47} fontSize={8.5} fontWeight="bold" fill={emerald} textAnchor="middle">A∩B</SvgText>
        <SvgText x={158} y={47} fontSize={9.5} fontWeight="bold" fill="#065F46" textAnchor="middle">B</SvgText>
        <SvgText x={82} y={32} fontSize={8} fontWeight="bold" fill={crimson} textAnchor="middle">✕</SvgText>
        <SvgText x={232} y={34} fontSize={9.5} fontWeight="bold" fill={navy} textAnchor="middle">“Only a Few A are B”</SvgText>
        <SvgText x={232} y={49} fontSize={8.8} fontWeight="bold" fill="#065F46" textAnchor="middle">✓ Some A are B</SvgText>
        <SvgText x={232} y={63} fontSize={8.8} fontWeight="bold" fill={crimson} textAnchor="middle">✓ Some A are NOT B</SvgText>
      </Svg>
    );
  }

  if (topicId === 'bank-arithmetic') {
    return (
      <Svg width="100%" height={86} viewBox="0 0 300 86">
        <Rect x={16} y={24} width={88} height={36} rx={8} fill={navy} />
        <SvgText x={60} y={46} fontSize={10} fontWeight="bold" fill="#FFF" textAnchor="middle">km / h</SvgText>
        <Rect x={196} y={24} width={88} height={36} rx={8} fill={emerald} />
        <SvgText x={240} y={46} fontSize={10} fontWeight="bold" fill="#FFF" textAnchor="middle">m / s</SvgText>
        <Path d="M 108 34 L 188 34" stroke={emerald} strokeWidth={2.5} />
        <Polygon points="188,29 195,34 188,39" fill={emerald} />
        <SvgText x={150} y={26} fontSize={9.5} fontWeight="bold" fill="#065F46" textAnchor="middle">× 5 / 18</SvgText>
        <Path d="M 192 52 L 112 52" stroke={gold} strokeWidth={2.5} />
        <Polygon points="112,47 105,52 112,57" fill={gold} />
        <SvgText x={150} y={66} fontSize={9.5} fontWeight="bold" fill="#92400E" textAnchor="middle">× 18 / 5</SvgText>
        <SvgText x={150} y={81} fontSize={8.6} fontWeight="bold" fill={slate} textAnchor="middle">Mixture replacement: Pure left = V × (1 − x/V)ⁿ</SvgText>
      </Svg>
    );
  }

  // rbi-approx, prime-tables-50, default clean VBODMAS / Speed ladder
  return (
    <Svg width="100%" height={86} viewBox="0 0 300 86">
      {[
        { lbl: 'B', sub: 'Brackets', x: 16, bg: navy },
        { lbl: 'O', sub: 'Of (×)', x: 74, bg: '#1E4E8C' },
        { lbl: 'D/M', sub: '÷ then ×', x: 132, bg: emerald },
        { lbl: 'A/S', sub: '+ / −', x: 190, bg: gold },
        { lbl: '✓', sub: 'Check', x: 248, bg: '#475569' },
      ].map((step, i) => (
        <React.Fragment key={step.lbl}>
          <Rect x={step.x} y={24 - i * 2} width={48} height={38} rx={8} fill={step.bg} />
          <SvgText x={step.x + 24} y={42 - i * 2} fontSize={10} fontWeight="bold" fill={step.bg === gold ? navy : '#FFF'} textAnchor="middle">{step.lbl}</SvgText>
          <SvgText x={step.x + 24} y={55 - i * 2} fontSize={7.2} fontWeight="bold" fill={step.bg === gold ? navy : 'rgba(255,255,255,0.85)'} textAnchor="middle">{step.sub}</SvgText>
        </React.Fragment>
      ))}
      <SvgText x={150} y={78} fontSize={9} fontWeight="bold" fill={slate} textAnchor="middle">Evaluate “of” strictly BEFORE ÷ and balance rounding errors!</SvgText>
    </Svg>
  );
}

function ConceptVisualDiagramInner({
  topicId,
  chapterId,
  trapTag,
  subtopic,
  cardId,
  questionKey,
  prompt,
  variant = 'neutral',
  compact = false,
  hideImage = false,
}: Props) {
  const { conceptKey, caption, studified, ctx } = useMemo(() => {
    const nextCtx: DiagramContext = { subtopic, cardId, prompt };
    return {
      ctx: nextCtx,
      conceptKey: resolveConceptVisualKey({
        topicId,
        trapTag,
        subtopic,
        cardId,
        questionKey,
        prompt,
      }),
      caption: getDiagramCaption(topicId, trapTag, nextCtx),
      studified: getStudifiedTipForTopic(topicId, trapTag, nextCtx),
    };
  }, [topicId, trapTag, subtopic, cardId, questionKey, prompt]);
  const conceptLabel = CONCEPT_LABELS[conceptKey];

  const tone =
    variant === 'solved'
      ? { bg: '#FFFFFF', border: Colors.emeraldBorder, tagBg: Colors.emeraldLight, tagFg: '#065F46', tag: 'VISUAL RECALL' }
      : variant === 'wrong'
      ? { bg: '#FFFFFF', border: Colors.crimsonBorder, tagBg: Colors.crimsonLight, tagFg: '#991B1B', tag: 'TRAP VISUAL' }
      : variant === 'skipped'
      ? { bg: '#FFFFFF', border: Colors.reserveGoldBorder, tagBg: Colors.reserveGoldLight, tagFg: '#92400E', tag: 'CONCEPT SNAPSHOT' }
      : { bg: Colors.slateSurface, border: Colors.slateBorder, tagBg: Colors.navyTint, tagFg: Colors.navyDeep, tag: 'VISUAL GUIDE' };

  if (compact) {
    return (
      <View style={[styles.compactWrap, { backgroundColor: tone.bg, borderColor: tone.border }]}>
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
        <View style={{ flex: 1 }}>
          <Text style={[styles.compactTag, { color: tone.tagFg }]}>{conceptLabel.toUpperCase()}</Text>
          <Text style={styles.compactCap} numberOfLines={2}>{caption}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, { backgroundColor: tone.bg, borderColor: tone.border }]}>
      <View style={styles.topRow}>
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
        ) : null}
        <View style={{ flex: 1, gap: 2 }}>
          <View style={[styles.tagPill, { backgroundColor: tone.tagBg }]}>
            <Text style={[styles.tagTxt, { color: tone.tagFg }]}>{tone.tag}</Text>
          </View>
          <Text style={styles.pillarTitle}>{conceptLabel} Diagram</Text>
        </View>
      </View>

      <View style={styles.svgBox}>{renderSvgScene(topicId, trapTag, studified.kind, ctx, chapterId)}</View>

      <Text style={styles.caption}>{caption}</Text>

      <View style={styles.studifiedBox}>
        <Text style={styles.studifiedTag}>STUDIFIED • {studified.methodName.toUpperCase()}</Text>
        <Text style={styles.studifiedTxt}>{studified.tip}</Text>
      </View>
    </View>
  );
}

const ConceptVisualDiagram = React.memo(ConceptVisualDiagramInner);
export default ConceptVisualDiagram;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 10,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  thumb: {
    width: 42,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
    backgroundColor: Colors.slateCanvas,
  },
  tagPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: Radii.pill,
  },
  tagTxt: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  pillarTitle: {
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '900',
  },
  svgBox: {
    backgroundColor: Colors.slateCanvas,
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 4,
    overflow: 'hidden',
  },
  caption: {
    color: Colors.slateMuted,
    fontSize: 11.5,
    fontWeight: '700',
    lineHeight: 16,
  },
  compactWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderWidth: 1,
    borderRadius: 12,
    padding: 8,
  },
  compactImg: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.slateCanvas,
  },
  compactTag: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  compactCap: {
    color: Colors.slateMuted,
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15,
    marginTop: 1,
  },
  studifiedBox: {
    backgroundColor: Colors.navyTint,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 6,
    gap: 2,
  },
  studifiedTag: {
    color: Colors.navyDeep,
    fontSize: 8.5,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  studifiedTxt: {
    color: Colors.navyMid,
    fontSize: 10.5,
    fontWeight: '700',
    lineHeight: 14,
  },
});
