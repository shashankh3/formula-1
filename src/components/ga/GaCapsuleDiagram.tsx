import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { BarChart3 } from 'lucide-react-native';
import { GA_DIAGRAM_STRINGS_HI } from '../../../shared/gaHindiUi';
import type { GaLang } from '../../../shared/gaHindiTypes';
import { Colors } from '../../theme/colors';

interface Props {
  capsuleId: string;
  lang?: GaLang;
}

interface NativeGaDiag {
  title: string;
  caption: string;
  render: (hi: boolean) => React.ReactNode;
}

function getNativeGaDiagram(id: string): NativeGaDiag | null {
  switch (id) {
    case 'rbi-mpc-dec-2026':
    case 'rbi-mpc-h2-2026-liquidity':
      return {
        title: 'LAF Rate Corridor (4 Dec 2026)',
        caption: 'SDF (−25 bps) is floor; MSF & Bank Rate (+25 bps) is ceiling. CRR 3.00% · SLR 18.00%.',
        render: (hi) => (
          <Svg width="100%" height={106} viewBox="0 0 320 106">
            <Rect x={10} y={24} width={300} height={46} rx={10} fill="#F1F5F9" />
            <Line x1={48} y1={47} x2={272} y2={47} stroke={Colors.navyDeep} strokeWidth={3} />
            <Circle cx={52} cy={47} r={16} fill="#0A8F5B" />
            <SvgText x={52} y={51} fontSize={8.5} fontWeight="bold" fill="#FFF" textAnchor="middle">5.75%</SvgText>
            <SvgText x={52} y={16} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">{hi ? 'SDF तल' : 'SDF Floor'}</SvgText>
            <Circle cx={160} cy={47} r={20} fill="#2547FF" />
            <SvgText x={160} y={51} fontSize={9.5} fontWeight="bold" fill="#FFF" textAnchor="middle">6.00%</SvgText>
            <SvgText x={160} y={16} fontSize={9} fontWeight="bold" fill="#1E3A8A" textAnchor="middle">{hi ? 'रेपो (+50bps)' : 'REPO (+50bps)'}</SvgText>
            <Circle cx={268} cy={47} r={16} fill="#B45309" />
            <SvgText x={268} y={51} fontSize={8.5} fontWeight="bold" fill="#FFF" textAnchor="middle">6.25%</SvgText>
            <SvgText x={268} y={16} fontSize={8.5} fontWeight="bold" fill="#92400E" textAnchor="middle">{hi ? 'MSF सीमा' : 'MSF Cap'}</SvgText>
            <SvgText x={160} y={89} fontSize={8.5} fontWeight="bold" fill="#0F172A" textAnchor="middle">
              {hi ? 'संतुलित कसावट (5–1) · GDP 7.5% · CPI 5.3%' : 'Calibrated Tightening (5–1) · GDP 7.5% · CPI 5.3%'}
            </SvgText>
          </Svg>
        ),
      };

    case 'rbi-mpc-structure':
      return {
        title: 'MPC Structure & CPI Band',
        caption: '6 members (3 RBI + 3 External, quorum 4). Missing 2%–6% for 3 quarters = failure.',
        render: (hi) => (
          <Svg width="100%" height={94} viewBox="0 0 320 94">
            <Rect x={8} y={12} width={146} height={58} rx={9} fill="#EEF2FF" />
            <SvgText x={81} y={32} fontSize={9} fontWeight="bold" fill="#1E3A8A" textAnchor="middle">{hi ? '6 सदस्य · कोरम 4' : '6 Members · Quorum 4'}</SvgText>
            <SvgText x={81} y={48} fontSize={8.5} fontWeight="bold" fill="#0F172A" textAnchor="middle">{hi ? '3 RBI + 3 बाह्य (4 वर्ष)' : '3 RBI + 3 External (4y)'}</SvgText>
            <SvgText x={81} y={62} fontSize={7.8} fontWeight="bold" fill="#475569" textAnchor="middle">{hi ? 'गवर्नर = अध्यक्ष (निर्णायक मत)' : 'Gov = Chair (casting vote)'}</SvgText>
            <Rect x={166} y={12} width={146} height={58} rx={9} fill="#ECFDF5" />
            <SvgText x={239} y={30} fontSize={9} fontWeight="bold" fill="#065F46" textAnchor="middle">{hi ? 'CPI बैंड: 4% ± 2%' : 'CPI Band: 4% ± 2%'}</SvgText>
            <Line x1={186} y1={46} x2={292} y2={46} stroke="#065F46" strokeWidth={4} />
            <Circle cx={186} cy={46} r={4.5} fill="#CF2A2A" />
            <Circle cx={239} cy={46} r={6} fill="#065F46" />
            <Circle cx={292} cy={46} r={4.5} fill="#CF2A2A" />
            <SvgText x={186} y={62} fontSize={8} fontWeight="bold" fill="#991B1B" textAnchor="middle">2%</SvgText>
            <SvgText x={239} y={62} fontSize={8} fontWeight="bold" fill="#065F46" textAnchor="middle">4%</SvgText>
            <SvgText x={292} y={62} fontSize={8} fontWeight="bold" fill="#991B1B" textAnchor="middle">6%</SvgText>
            <SvgText x={160} y={85} fontSize={8} fontWeight="bold" fill="#475569" textAnchor="middle">
              {hi ? 'उर्जित पटेल समिति (2014) · स्थापना 2016' : 'Urjit Patel Committee (2014) · Set up 2016'}
            </SvgText>
          </Svg>
        ),
      };

    case 'rbi-circular-kyc-moneymule-2026':
      return {
        title: 'KYC Money Mule SOP (7d / 7d / 30d)',
        caption: 'Effective 1 Jul 2027 (issued 27 Nov 2026). Draft was 20d/10d/60d — watch that swap!',
        render: (hi) => (
          <Svg width="100%" height={90} viewBox="0 0 320 90">
            {(hi
              ? [
                  { t: 'रोक', s: 'अलर्ट', x: 6, bg: Colors.navyDeep, fg: '#FDE68A' },
                  { t: '7 दिन', s: 'जवाब', x: 69, bg: '#2547FF', fg: '#FFF' },
                  { t: '7 दिन', s: 'समीक्षा', x: 132, bg: '#6D28D9', fg: '#FFF' },
                  { t: '30 दिन', s: 'LEA सीमा', x: 195, bg: '#B45309', fg: '#FFF' },
                  { t: 'दिन 31', s: 'हटाएँ!', x: 258, bg: '#0A8F5B', fg: '#FFF' },
                ]
              : [
                  { t: 'Hold', s: 'Alert', x: 6, bg: Colors.navyDeep, fg: '#FDE68A' },
                  { t: '7d', s: 'Reply', x: 69, bg: '#2547FF', fg: '#FFF' },
                  { t: '7d', s: 'Review', x: 132, bg: '#6D28D9', fg: '#FFF' },
                  { t: '30d', s: 'LEA cap', x: 195, bg: '#B45309', fg: '#FFF' },
                  { t: 'Day 31', s: 'Lift!', x: 258, bg: '#0A8F5B', fg: '#FFF' },
                ]
            ).map((b, i) => (
              <React.Fragment key={b.s}>
                <Rect x={b.x} y={18} width={54} height={46} rx={8} fill={b.bg} />
                <SvgText x={b.x + 27} y={39} fontSize={9.2} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.t}</SvgText>
                <SvgText x={b.x + 27} y={54} fontSize={7.8} fontWeight="bold" fill={b.fg} textAnchor="middle">{b.s}</SvgText>
                {i < 4 ? <SvgText x={b.x + 58.5} y={44} fontSize={9} fontWeight="bold" fill="#64748B" textAnchor="middle">→</SvgText> : null}
              </React.Fragment>
            ))}
            <SvgText x={160} y={81} fontSize={8} fontWeight="bold" fill="#991B1B" textAnchor="middle">
              {hi ? 'IDPIC: ए.पी. होता / DPIP · RBI/2026-27/311' : 'IDPIC: A.P. Hota / DPIP · RBI/2026-27/311'}
            </SvgText>
          </Svg>
        ),
      };

    case 'rbi-circular-dmt-2026':
      return {
        title: 'DMT 2026 Cash Limits (eff. 11 Nov 2026)',
        caption: 'Pay-in & Pay-out both cap at ₹25,000/month; Branch NEFT cash stays ₹50,000/txn.',
        render: (hi) => (
          <Svg width="100%" height={92} viewBox="0 0 320 92">
            {(hi
              ? [
                  { lbl: 'BC जमा', w: 34, val: '₹5k/लेन (₹25k/माह)', y: 12, c: '#2547FF' },
                  { lbl: 'निकासी', w: 68, val: '₹10k/लेन (₹25k/माह)', y: 40, c: '#0A8F5B' },
                  { lbl: 'शाखा NEFT', w: 170, val: '₹50k/लेन', y: 68, c: '#B45309' },
                ]
              : [
                  { lbl: 'BC Pay-in', w: 34, val: '₹5k/txn (₹25k/mo)', y: 12, c: '#2547FF' },
                  { lbl: 'Pay-out', w: 68, val: '₹10k/txn (₹25k/mo)', y: 40, c: '#0A8F5B' },
                  { lbl: 'Branch NEFT', w: 170, val: '₹50k/txn', y: 68, c: '#B45309' },
                ]
            ).map((b) => (
              <React.Fragment key={b.lbl}>
                <SvgText x={8} y={b.y + 13} fontSize={8.5} fontWeight="bold" fill="#0F172A">{b.lbl}</SvgText>
                <Rect x={82} y={b.y} width={b.w} height={18} rx={4} fill={b.c} />
                <SvgText x={88 + b.w} y={b.y + 12.5} fontSize={8} fontWeight="bold" fill="#334155">{b.val}</SvgText>
              </React.Fragment>
            ))}
          </Svg>
        ),
      };

    case 'banking-psl-sfb-pca-narcl':
      return {
        title: 'PSL Targets (% of ANBC / CEOBSE)',
        caption: 'SFB target cut 75% → 60% from FY25–26. Micro Enterprises: 7.5%. New SFB min capital raised ₹200 Cr → ₹300 Cr (28 Nov 2025).',
        render: (hi) => (
          <Svg width="100%" height={106} viewBox="0 0 320 106">
            {(hi
              ? [
                  { lbl: 'SFB (पूर्व 75%)', pct: 60, y: 10, c: '#0A8F5B' },
                  { lbl: 'घरेलू SCB', pct: 40, y: 29, c: '#2547FF' },
                  { lbl: 'कृषि', pct: 18, y: 48, c: Colors.navyDeep },
                  { lbl: 'कमज़ोर वर्ग', pct: 12, y: 67, c: '#6D28D9' },
                  { lbl: 'SMF', pct: 10, y: 86, c: '#B45309' },
                ]
              : [
                  { lbl: 'SFB (was 75%)', pct: 60, y: 10, c: '#0A8F5B' },
                  { lbl: 'Dom. SCB', pct: 40, y: 29, c: '#2547FF' },
                  { lbl: 'Agri', pct: 18, y: 48, c: Colors.navyDeep },
                  { lbl: 'Weaker Sec.', pct: 12, y: 67, c: '#6D28D9' },
                  { lbl: 'SMF', pct: 10, y: 86, c: '#B45309' },
                ]
            ).map((b) => (
              <React.Fragment key={b.lbl}>
                <SvgText x={88} y={b.y + 11} fontSize={8.2} fontWeight="bold" fill="#0F172A" textAnchor="end">{b.lbl}</SvgText>
                <Rect x={94} y={b.y + 1} width={b.pct * 3.1} height={12} rx={4} fill={b.c} />
                <SvgText x={100 + b.pct * 3.1} y={b.y + 11} fontSize={8.2} fontWeight="bold" fill={b.c}>{b.pct}%</SvgText>
              </React.Fragment>
            ))}
          </Svg>
        ),
      };

    case 'nbfc-sbr-regulators':
      return {
        title: 'NBFC SBR 4-Layer Pyramid',
        caption: 'Top Layer empty unless extreme risk; 17 NBFCs meet FY26–27 UL criteria (+2 lock-in = 19 under UL norms).',
        render: (hi) => (
          <Svg width="100%" height={100} viewBox="0 0 320 100">
            <Polygon points="126,8 194,8 214,27 106,27" fill="#CF2A2A" />
            <SvgText x={160} y={21} fontSize={8} fontWeight="bold" fill="#FFF" textAnchor="middle">{hi ? 'शीर्ष (रिक्त)' : 'Top (Empty)'}</SvgText>
            <Polygon points="104,30 216,30 238,49 82,49" fill="#B45309" />
            <SvgText x={160} y={43} fontSize={8} fontWeight="bold" fill="#FFF" textAnchor="middle">{hi ? 'ऊपरी (17+2 लॉक)' : 'Upper (17+2 lock-in)'}</SvgText>
            <Polygon points="80,52 240,52 264,71 56,71" fill="#2547FF" />
            <SvgText x={160} y={65} fontSize={8.5} fontWeight="bold" fill="#FFF" textAnchor="middle">{hi ? 'मध्यम परत' : 'Middle Layer'}</SvgText>
            <Polygon points="54,74 266,74 290,93 30,93" fill={Colors.navyDeep} />
            <SvgText x={160} y={87} fontSize={9} fontWeight="bold" fill="#FDE68A" textAnchor="middle">{hi ? 'आधार परत (BL)' : 'Base Layer (BL)'}</SvgText>
          </Svg>
        ),
      };

    case 'basel-iii-dsib':
      return {
        title: 'India Basel III Capital Stack',
        caption: 'India CRAR 9% (vs 8% global) + 2.5% CCB = 11.5%. 3 D-SIBs: SBI, HDFC, ICICI · LCR HQLA ≥100% (30d).',
        render: (hi) => (
          <Svg width="100%" height={86} viewBox="0 0 320 86">
            <Rect x={10} y={14} width={142} height={32} rx={7} fill={Colors.navyDeep} />
            <SvgText x={81} y={34} fontSize={9} fontWeight="bold" fill="#FDE68A" textAnchor="middle">CET-1 (5.5%)</SvgText>
            <Rect x={156} y={14} width={90} height={32} rx={7} fill="#2547FF" />
            <SvgText x={201} y={34} fontSize={8.5} fontWeight="bold" fill="#FFF" textAnchor="middle">AT1+T2 (3.5%)</SvgText>
            <Rect x={250} y={14} width={60} height={32} rx={7} fill="#0A8F5B" />
            <SvgText x={280} y={34} fontSize={8.5} fontWeight="bold" fill="#FFF" textAnchor="middle">CCB 2.5%</SvgText>
            <Line x1={10} y1={56} x2={246} y2={56} stroke={Colors.navyDeep} strokeWidth={2} />
            <SvgText x={128} y={71} fontSize={8.5} fontWeight="bold" fill={Colors.navyDeep} textAnchor="middle">{hi ? 'भारत न्यूनतम = 9% (वैश्विक 8%)' : 'India Min = 9% (Global 8%)'}</SvgText>
            <SvgText x={280} y={71} fontSize={8.5} fontWeight="bold" fill="#065F46" textAnchor="middle">11.5%</SvgText>
          </Svg>
        ),
      };

    default:
      return null;
  }
}

export default function GaCapsuleDiagram({ capsuleId, lang = 'en' }: Props) {
  const diag = getNativeGaDiagram(capsuleId);
  if (!diag) return null;
  const hiMeta = lang === 'hi' ? GA_DIAGRAM_STRINGS_HI[capsuleId] : undefined;
  const title = hiMeta?.title ?? diag.title;
  const caption = hiMeta?.caption ?? diag.caption;

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <BarChart3 size={14} color={Colors.navyDeep} strokeWidth={2.4} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.stage}>{diag.render(lang === 'hi')}</View>
      <Text style={styles.cap}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    padding: 13,
    gap: 8,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    flex: 1,
    color: Colors.navyDeep,
    fontSize: 12.5,
    fontWeight: '800',
  },
  stage: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 4,
    overflow: 'hidden',
  },
  cap: {
    color: '#475569',
    fontSize: 11.5,
    fontWeight: '600',
    lineHeight: 16,
  },
});
