import React from 'react';
import { BarChart3 } from 'lucide-react';

interface Props {
  capsuleId: string;
}

interface GaDiag {
  title: string;
  caption: string;
  render: () => React.ReactNode;
}

function getGaDiagram(id: string): GaDiag | null {
  switch (id) {
    case 'rbi-mpc-dec-2026':
    case 'rbi-mpc-h2-2026-liquidity':
      return {
        title: 'LAF Interest Rate Corridor (64th MPC · 4 Dec 2026)',
        caption: 'SDF is the active floor (−25 bps below Repo); MSF & Bank Rate sit at the ceiling (+25 bps above Repo).',
        render: () => (
          <svg viewBox="0 0 560 128" className="ga-diag-svg" role="img" aria-label="RBI LAF Interest Rate Corridor">
            <rect x="24" y="26" width="512" height="58" rx="14" fill="#f1f5f9" stroke="#cbd5e1" />
            <line x1="88" y1="55" x2="472" y2="55" stroke="#0b2545" strokeWidth="4" strokeLinecap="round" />
            <circle cx="96" cy="55" r="18" fill="#0a8f5b" />
            <text x="96" y="59" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">5.75%</text>
            <text x="96" y="20" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="800">SDF (Floor)</text>
            <text x="96" y="102" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Repo − 25 bps</text>

            <circle cx="280" cy="55" r="24" fill="#2547ff" />
            <text x="280" y="59" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">6.00%</text>
            <text x="280" y="18" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="800">POLICY REPO (+50 bps)</text>
            <text x="280" y="102" textAnchor="middle" fill="#1e3a8a" fontSize="10.5" fontWeight="800">Calibrated Tightening (5–1)</text>

            <circle cx="464" cy="55" r="18" fill="#b45309" />
            <text x="464" y="59" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">6.25%</text>
            <text x="464" y="20" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="800">MSF / Bank Rate</text>
            <text x="464" y="102" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Repo + 25 bps (Ceiling)</text>

            <text x="280" y="122" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">CRR: 3.00% (90% daily min)   ·   SLR: 18.00%   ·   FY27 GDP 7.5% / CPI 5.3%</text>
          </svg>
        ),
      };

    case 'rbi-mpc-structure':
      return {
        title: 'MPC Composition & Inflation Target Band',
        caption: 'External members serve 4 years (non-renewable). Missing 2%–6% for 3 consecutive quarters triggers failure report.',
        render: () => (
          <svg viewBox="0 0 560 116" className="ga-diag-svg" role="img" aria-label="MPC 6 member structure and inflation band">
            <rect x="20" y="16" width="246" height="68" rx="12" fill="#eef2ff" stroke="#c7d2fe" />
            <text x="143" y="38" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="800">6 Members (Quorum = 4)</text>
            <text x="143" y="58" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">3 RBI (Gov = Chair) + 3 External</text>
            <text x="143" y="75" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">Governor holds casting vote on tie</text>

            <rect x="290" y="16" width="250" height="68" rx="12" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="415" y="37" textAnchor="middle" fill="#065f46" fontSize="12" fontWeight="800">CPI Inflation Band: 4% ± 2%</text>
            <line x1="316" y1="58" x2="514" y2="58" stroke="#065f46" strokeWidth="5" strokeLinecap="round" />
            <circle cx="316" cy="58" r="6" fill="#cf2a2a" />
            <circle cx="415" cy="58" r="8" fill="#065f46" />
            <circle cx="514" cy="58" r="6" fill="#cf2a2a" />
            <text x="316" y="77" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="800">2% Floor</text>
            <text x="415" y="77" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="800">4% Target</text>
            <text x="514" y="77" textAnchor="middle" fill="#991b1b" fontSize="10" fontWeight="800">6% Cap</text>

            <text x="280" y="106" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">Set up 2016 (Urjit Patel Committee, 2014) · Failure trigger = 3 consecutive quarters</text>
          </svg>
        ),
      };

    case 'rbi-circular-kyc-moneymule-2026':
      return {
        title: 'KYC Money Mule SOP Timeline (RBI/2026-27/311 · eff. 1 Jul 2027)',
        caption: 'Memorize 7d / 7d / 30d (lift Day 31). The old draft was 20d / 10d / 60d — examiners love testing that swap!',
        render: () => (
          <svg viewBox="0 0 560 112" className="ga-diag-svg" role="img" aria-label="KYC Money Mule SOP timeline">
            {[
              { lbl: 'Step 1', val: 'Debit Hold', sub: 'SMS / alert', x: 14, bg: '#0f172a', fg: '#fde68a' },
              { lbl: '7 Days', val: 'Customer', sub: 'Reply + proof', x: 124, bg: '#2547ff', fg: '#fff' },
              { lbl: '7 Days', val: 'Bank Review', sub: 'Decide / report', x: 234, bg: '#6d28d9', fg: '#fff' },
              { lbl: '30 Days', val: 'LEA Cap', sub: 'Max hold window', x: 344, bg: '#b45309', fg: '#fff' },
              { lbl: 'Day 31', val: 'MUST LIFT', sub: 'If no order (EDD)', x: 454, bg: '#0a8f5b', fg: '#fff' },
            ].map((s, i) => (
              <g key={s.val}>
                <rect x={s.x} y="20" width="94" height="60" rx="11" fill={s.bg} />
                <text x={s.x + 47} y="39" textAnchor="middle" fill={s.fg} opacity="0.9" fontSize="10" fontWeight="700">{s.lbl}</text>
                <text x={s.x + 47} y="56" textAnchor="middle" fill={s.fg} fontSize="11.5" fontWeight="800">{s.val}</text>
                <text x={s.x + 47} y="71" textAnchor="middle" fill={s.fg} opacity="0.88" fontSize="9.5" fontWeight="600">{s.sub}</text>
                {i < 4 ? <text x={s.x + 102} y="55" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="800">→</text> : null}
              </g>
            ))}
            <text x="280" y="102" textAnchor="middle" fill="#991b1b" fontSize="10.8" fontWeight="700">Draft was 20d / 10d / 60d → Final (27 Nov 2026) is 7d / 7d / 30d! · IDPIC = A.P. Hota / DPIP</text>
          </svg>
        ),
      };

    case 'rbi-circular-dmt-2026':
      return {
        title: 'DMT Directions 2026 — Cash Limits Comparison (eff. 11 Nov 2026)',
        caption: 'Pay-in at BCs is capped at ₹5,000/txn, Pay-out is ₹10,000/txn (both ₹25,000/month); Branch walk-in NEFT stays ₹50,000/txn.',
        render: () => (
          <svg viewBox="0 0 560 112" className="ga-diag-svg" role="img" aria-label="DMT 2026 cash limits bar chart">
            {[
              { lbl: 'BC Cash Pay-in', w: 30, val: '₹5,000 / txn  (₹25k / mo)', y: 18, c: '#2547ff' },
              { lbl: 'Cash Pay-out', w: 60, val: '₹10,000 / txn  (₹25k / mo)', y: 50, c: '#0a8f5b' },
              { lbl: 'Branch NEFT Cash', w: 300, val: '₹50,000 / txn', y: 82, c: '#b45309' },
            ].map((b) => (
              <g key={b.lbl}>
                <text x="14" y={b.y + 15} fill="#0f172a" fontSize="11.5" fontWeight="800">{b.lbl}</text>
                <rect x="140" y={b.y} width={b.w} height="22" rx="6" fill={b.c} />
                <text x={148 + b.w} y={b.y + 15} fill="#334155" fontSize="11" fontWeight="700">{b.val}</text>
              </g>
            ))}
          </svg>
        ),
      };

    case 'banking-psl-sfb-pca-narcl':
      return {
        title: 'Priority Sector Lending (PSL) Targets — Key Bars (% of ANBC / CEOBSE)',
        caption: 'SFB overall target was cut from 75% to 60% w.e.f. FY25–26 (40% mandatory + 20% flex). *New SFB min capital raised ₹200 Cr → ₹300 Cr (28 Nov 2025).',
        render: () => (
          <svg viewBox="0 0 560 132" className="ga-diag-svg" role="img" aria-label="PSL targets bar chart">
            {[
              { lbl: 'SFB Total (was 75%!)', pct: 60, y: 14, c: '#0a8f5b' },
              { lbl: 'Domestic SCB Total', pct: 40, y: 37, c: '#2547ff' },
              { lbl: 'Agriculture', pct: 18, y: 60, c: '#0b2545' },
              { lbl: 'Weaker Sections', pct: 12, y: 83, c: '#6d28d9' },
              { lbl: 'SMF (Small Farmers)', pct: 10, y: 106, c: '#b45309' },
            ].map((b) => (
              <g key={b.lbl}>
                <text x="150" y={b.y + 14} textAnchor="end" fill="#0f172a" fontSize="11" fontWeight="700">{b.lbl}</text>
                <rect x="160" y={b.y + 2} width={b.pct * 5.2} height="15" rx="5" fill={b.c} />
                <text x={168 + b.pct * 5.2} y={b.y + 14} fill={b.c} fontSize="11" fontWeight="800">{b.pct}%</text>
              </g>
            ))}
            <text x="458" y="84" textAnchor="middle" fill="#475569" fontSize="10.2" fontWeight="700">Micro Ent.: 7.5%</text>
            <text x="458" y="102" textAnchor="middle" fill="#475569" fontSize="10.2" fontWeight="700">SFB Cap: ₹300 Cr*</text>
            <text x="458" y="119" textAnchor="middle" fill="#475569" fontSize="10.2" fontWeight="700">PB Cap: ₹100 Cr</text>
          </svg>
        ),
      };

    case 'nbfc-sbr-regulators':
      return {
        title: 'RBI NBFC Scale-Based Regulation (SBR) — 4-Layer Pyramid',
        caption: 'Top Layer stays empty unless extreme systemic risk arises; 17 NBFCs meet FY26–27 UL criteria (+ 2 lock-in entities = 19 under UL norms).',
        render: () => (
          <svg viewBox="0 0 560 124" className="ga-diag-svg" role="img" aria-label="NBFC SBR 4 layer pyramid">
            <polygon points="240,12 320,12 350,36 210,36" fill="#cf2a2a" />
            <text x="280" y="29" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">Top Layer (Empty)</text>
            <polygon points="208,39 352,39 384,63 176,63" fill="#b45309" />
            <text x="280" y="56" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">Upper (17 + 2 lock-in)</text>
            <polygon points="174,66 386,66 420,90 140,90" fill="#2547ff" />
            <text x="280" y="83" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">Middle Layer (ML)</text>
            <polygon points="138,93 422,93 456,117 104,117" fill="#0b2545" />
            <text x="280" y="110" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">Base Layer (BL — Non-Deposit)</text>
          </svg>
        ),
      };

    case 'basel-iii-dsib':
      return {
        title: 'India Basel III Capital Stack (vs Global 8% Min)',
        caption: 'India sets minimum CRAR at 9% (vs 8% global). Add 2.5% Capital Conservation Buffer (CCB) → 11.5% total!',
        render: () => (
          <svg viewBox="0 0 560 104" className="ga-diag-svg" role="img" aria-label="Basel III CRAR stack">
            <rect x="24" y="24" width="244" height="36" rx="8" fill="#0b2545" />
            <text x="146" y="46" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800">CET-1 (5.5%)</text>
            <rect x="272" y="24" width="154" height="36" rx="8" fill="#2547ff" />
            <text x="349" y="46" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">AT1 + Tier 2 (3.5%)</text>
            <rect x="430" y="24" width="106" height="36" rx="8" fill="#0a8f5b" />
            <text x="483" y="46" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">CCB (2.5%)</text>
            <line x1="24" y1="70" x2="426" y2="70" stroke="#0b2545" strokeWidth="2" />
            <text x="225" y="85" textAnchor="middle" fill="#0b2545" fontSize="11" fontWeight="800">India Min CRAR = 9% (Global = 8%)</text>
            <text x="483" y="85" textAnchor="middle" fill="#065f46" fontSize="11" fontWeight="800">Total = 11.5%</text>
            <text x="280" y="101" textAnchor="middle" fill="#475569" fontSize="10.2" fontWeight="700">3 India D-SIBs: SBI · HDFC Bank · ICICI Bank   ·   LCR HQLA covers 30-day stress (≥100%)</text>
          </svg>
        ),
      };

    default:
      return null;
  }
}

export function GaDiagramWeb({ capsuleId }: Props) {
  const diag = getGaDiagram(capsuleId);
  if (!diag) return null;

  return (
    <figure className="ga-diag-box" aria-label={diag.title}>
      <div className="ga-diag-head">
        <BarChart3 size={15} />
        <span>{diag.title}</span>
      </div>
      <div className="ga-diag-stage">{diag.render()}</div>
      <figcaption className="ga-diag-cap">{diag.caption}</figcaption>
    </figure>
  );
}
