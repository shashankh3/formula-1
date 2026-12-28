import React from 'react';
import { Eye } from 'lucide-react';

interface Props {
  chapterId: string;
  title: string;
}

interface DiagramMeta {
  caption: string;
  render: () => React.ReactNode;
}

function getDiagram(chapterId: string): DiagramMeta | null {
  const ink = 'var(--r-ink, #111113)';
  const muted = 'var(--r-muted, #52525b)';
  const surface = 'var(--r-bg, #ffffff)';
  const line = 'var(--r-border-strong, #cbd5e1)';
  const cobalt = '#2547ff';
  const emerald = '#0a8f5b';
  const amber = '#b45309';
  const crimson = '#cf2a2a';
  const violet = '#6d28d9';
  const cobaltFg = 'var(--d-blue-fg, #1d4ed8)';
  const emeraldFg = 'var(--d-green-fg, #047857)';
  const amberFg = 'var(--d-amber-fg, #9a3412)';
  const crimsonFg = 'var(--d-red-fg, #b91c1c)';
  const violetFg = 'var(--d-violet-fg, #6d28d9)';

  switch (chapterId) {
    case 'q-vbodmas-digitalsum':
      return {
        caption: 'Evaluate left-to-right only for tied pairs (÷/× and +/−). Digital Sum is strictly for EXACT MCQs.',
        render: () => (
          <svg viewBox="0 0 560 116" className="cdw-svg" role="img" aria-label="VBODMAS priority ladder">
            {[
              { lbl: 'V', sub: 'Bar (—)', x: 14, bg: '#0f172a', fg: '#fff' },
              { lbl: 'B', sub: '( ) { } [ ]', x: 104, bg: cobalt, fg: '#fff' },
              { lbl: 'O', sub: 'Of · x² · √', x: 194, bg: violet, fg: '#fff' },
              { lbl: 'D / M', sub: '÷ × L→R', x: 284, bg: emerald, fg: '#fff' },
              { lbl: 'A / S', sub: '+ − L→R', x: 374, bg: amber, fg: '#fff' },
              { lbl: 'DS', sub: 'Exact ≡ 9', x: 464, bg: '#334155', fg: '#fde68a' },
            ].map((s, i) => (
              <g key={s.lbl}>
                <rect x={s.x} y={16 + (i % 2 === 0 ? 0 : 6)} width="80" height="58" rx="12" fill={s.bg} />
                <text x={s.x + 40} y={42 + (i % 2 === 0 ? 0 : 6)} textAnchor="middle" fill={s.fg} fontSize="15" fontWeight="800">{s.lbl}</text>
                <text x={s.x + 40} y={60 + (i % 2 === 0 ? 0 : 6)} textAnchor="middle" fill={s.fg} opacity="0.9" fontSize="10.5" fontWeight="700">{s.sub}</text>
              </g>
            ))}
            <text x="280" y="102" textAnchor="middle" fill={muted} fontSize="11.5" fontWeight="700">“Of” binds BEFORE ÷   ·   Check Unit Digit (1s) + Digital Sum (2s) on Exact Questions ONLY</text>
          </svg>
        ),
      };

    case 'q-approximation':
      return {
        caption: 'Multiplication cancels errors when nudged opposite ways; division stays steady when moved the same way.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Rounding balance rules">
            <rect x="16" y="14" width="256" height="72" rx="12" fill="rgba(37,71,255,0.08)" stroke={cobalt} strokeWidth="1.5" />
            <text x="144" y="37" textAnchor="middle" fill={cobaltFg} fontSize="12.5" fontWeight="800">MULTIPLY (A × B): Opposite</text>
            <text x="144" y="59" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="700">19.6 ↑ 20   ×   14.3 ↓ 14  =  280</text>
            <text x="144" y="76" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Exact: 280.28 (tiny 0.1% error!)</text>

            <rect x="288" y="14" width="256" height="72" rx="12" fill="rgba(10,143,91,0.09)" stroke={emerald} strokeWidth="1.5" />
            <text x="416" y="37" textAnchor="middle" fill={emeraldFg} fontSize="12.5" fontWeight="800">DIVIDE (A ÷ B): Same Direction</text>
            <text x="416" y="59" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="700">398 ↑ 400   ÷   19.8 ↑ 20  =  20</text>
            <text x="416" y="76" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Exact: 20.10 (ratio preserved!)</text>

            <text x="280" y="104" textAnchor="middle" fill={crimsonFg} fontSize="11" fontWeight="800">NEVER use Digital Sum in Approximation · Snap 12.48%→1/8, 16.65%→1/6, 14.27%→1/7</text>
          </svg>
        ),
      };

    case 'q-pct-fractions':
      return {
        caption: 'Memorize unit slices of 100% once; split ugly percentages into 50%, 25%, 10%, 5%, 1% chunks.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="100 percent unit bar">
            <rect x="20" y="16" width="520" height="32" rx="8" fill={line} opacity="0.4" />
            <rect x="20" y="16" width="130" height="32" rx="8" fill={cobalt} />
            <text x="85" y="37" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">1/4 = 25%</text>
            <rect x="150" y="16" width="87" height="32" fill={emerald} />
            <text x="193" y="37" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">1/6=16.7%</text>
            <rect x="237" y="16" width="74" height="32" fill={violet} />
            <text x="274" y="37" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">1/7=14.3%</text>
            <rect x="311" y="16" width="65" height="32" fill={amber} />
            <text x="343" y="37" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">1/8=12.5%</text>
            <rect x="376" y="16" width="58" height="32" fill="#0f172a" />
            <text x="405" y="37" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="800">1/9=11.1%</text>
            <rect x="434" y="16" width="106" height="32" rx="8" fill="#475569" />
            <text x="487" y="37" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">Rest: 1/11..1/24</text>
            <text x="280" y="74" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">Swap: A% of B = B% of A   ·   1/12 = 8.33%   ·   1/16 = 6.25%   ·   1/24 = 4.17% (4.1667%)</text>
            <text x="280" y="96" textAnchor="middle" fill={muted} fontSize="11" fontWeight="600">&gt;100% split: 137.5% = 1 + 3/8 = 11/8   ·   Denominator = word after “of” or “than”</text>
          </svg>
        ),
      };

    case 'q-squares-cubes-roots':
      return {
        caption: 'Area tile split (a+b)² fuels Base-50 squares; cube roots swap only 2↔8 and 3↔7.',
        render: () => (
          <svg viewBox="0 0 560 118" className="cdw-svg" role="img" aria-label="Square grid and cube root flips">
            <rect x="28" y="14" width="66" height="54" rx="5" fill={cobalt} />
            <rect x="98" y="14" width="38" height="54" rx="5" fill={amber} />
            <rect x="28" y="72" width="66" height="32" rx="5" fill={amber} />
            <rect x="98" y="72" width="38" height="32" rx="5" fill={emerald} />
            <text x="61" y="46" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">a²</text>
            <text x="117" y="46" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">ab</text>
            <text x="61" y="93" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">ab</text>
            <text x="117" y="93" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">b²</text>

            <rect x="166" y="14" width="176" height="90" rx="12" fill={surface} stroke={line} strokeWidth="1.5" />
            <text x="254" y="38" textAnchor="middle" fill={cobaltFg} fontSize="12" fontWeight="800">Base-50 &amp; Base-100</text>
            <text x="254" y="59" textAnchor="middle" fill={ink} fontSize="11.2" fontWeight="700">(50±d)² → L: 25±d · R: d²</text>
            <text x="254" y="78" textAnchor="middle" fill={ink} fontSize="11.2" fontWeight="700">(100±d)² → L: n±d · R: d²</text>
            <text x="254" y="96" textAnchor="middle" fill={muted} fontSize="10" fontWeight="600">2 digits on R (47²: 22 &amp; 09 → 2,209)</text>

            <rect x="362" y="14" width="176" height="90" rx="12" fill="rgba(10,143,91,0.08)" stroke={emerald} strokeWidth="1.5" />
            <text x="450" y="38" textAnchor="middle" fill={emeraldFg} fontSize="12" fontWeight="800">Cube-Root Ending Flip</text>
            <text x="450" y="61" textAnchor="middle" fill={ink} fontSize="13.5" fontWeight="800">2 ↔ 8    ·    3 ↔ 7</text>
            <text x="450" y="81" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Others stay: 1, 4, 5, 6, 9, 0</text>
            <text x="450" y="97" textAnchor="middle" fill={crimsonFg} fontSize="10" fontWeight="700">x²=16 → ±4  |  √16 → +4 only</text>
          </svg>
        ),
      };

    case 'q-number-system':
      return {
        caption: 'Break big composite divisors into coprime blocks first; check tail digits before digit sums.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Coprime divisibility split">
            <rect x="24" y="18" width="110" height="44" rx="10" fill={cobalt} />
            <text x="79" y="45" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">÷ 72</text>
            <line x1="134" y1="40" x2="184" y2="26" stroke={cobalt} strokeWidth="2.5" />
            <line x1="134" y1="40" x2="184" y2="62" stroke={emerald} strokeWidth="2.5" />
            <rect x="184" y="8" width="160" height="36" rx="9" fill="rgba(37,71,255,0.1)" stroke={cobalt} />
            <text x="264" y="30" textAnchor="middle" fill={ink} fontSize="12" fontWeight="800">÷ 8 → Last 3 digits</text>
            <rect x="184" y="50" width="160" height="36" rx="9" fill="rgba(10,143,91,0.1)" stroke={emerald} />
            <text x="264" y="72" textAnchor="middle" fill={ink} fontSize="12" fontWeight="800">÷ 9 → Sum of digits</text>
            <rect x="368" y="14" width="170" height="68" rx="10" fill={surface} stroke={line} />
            <text x="453" y="36" textAnchor="middle" fill={amberFg} fontSize="11.5" fontWeight="800">Quick Divisibility Map</text>
            <text x="453" y="54" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">÷11: |Odd pos − Even pos|</text>
            <text x="453" y="71" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">88→8×11 · 99→9×11 · 36→4×9</text>
            <text x="280" y="104" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">2 = only even prime · 1 = neither · 91 = 7×13 (NOT prime!) · Watch “distinct” &amp; “&lt; vs ≤”</text>
          </svg>
        ),
      };

    case 'q-hcf-lcm-primes':
      return {
        caption: 'HCF fits evenly inside both numbers (always divides |A−B|); LCM is the first shared multiple.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="HCF and LCM number bar">
            <rect x="20" y="18" width="246" height="62" rx="12" fill="rgba(37,71,255,0.08)" stroke={cobalt} />
            <text x="143" y="39" textAnchor="middle" fill={cobaltFg} fontSize="12.5" fontWeight="800">HCF (Highest Factor)</text>
            <text x="143" y="59" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700">HCF ≤ Smallest  ·  Divides |A − B|</text>
            <text x="143" y="73" textAnchor="middle" fill={muted} fontSize="10" fontWeight="600">Fractions: HCF(top) ÷ LCM(bottom)</text>

            <rect x="294" y="18" width="246" height="62" rx="12" fill="rgba(10,143,91,0.09)" stroke={emerald} />
            <text x="417" y="39" textAnchor="middle" fill={emeraldFg} fontSize="12.5" fontWeight="800">LCM (First Shared Jump)</text>
            <text x="417" y="59" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700">LCM ≥ Largest  ·  HCF × a × b</text>
            <text x="417" y="73" textAnchor="middle" fill={muted} fontSize="10" fontWeight="600">Fractions: LCM(top) ÷ HCF(bottom)</text>

            <text x="280" y="102" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700">Golden Law: HCF × LCM = A × B (2 numbers)   ·   37 × 3 = 111 (all repdigits ÷37!)</text>
          </svg>
        ),
      };

    case 'q-number-series':
      return {
        caption: 'Gentle slope = difference/double-diff; steep jump = multiplication; early dip = ×0.5 series.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Number series pattern jumps">
            {[
              { v: '12', x: 56, c: amber },
              { v: '6', x: 168, c: cobalt },
              { v: '6', x: 280, c: cobalt },
              { v: '9', x: 392, c: emerald },
              { v: '18', x: 504, c: emerald },
            ].map((n, i) => (
              <g key={i}>
                <circle cx={n.x} cy="64" r="20" fill={n.c} />
                <text x={n.x} y="69" textAnchor="middle" fill="#fff" fontSize="13.5" fontWeight="800">{n.v}</text>
              </g>
            ))}
            {[
              { x1: 76, x2: 148, lbl: '×0.5' },
              { x1: 188, x2: 260, lbl: '×1.0' },
              { x1: 300, x2: 372, lbl: '×1.5' },
              { x1: 412, x2: 484, lbl: '×2.0' },
            ].map((a) => (
              <g key={a.lbl}>
                <path d={`M ${a.x1} 48 Q ${(a.x1 + a.x2) / 2} 14 ${a.x2} 48`} fill="none" stroke={muted} strokeWidth="2" />
                <text x={(a.x1 + a.x2) / 2} y="24" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="800">{a.lbl}</text>
              </g>
            ))}
            <text x="280" y="102" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Wrong Series: Scan Right→Left · Breaks both neighbor links (1 if first/last) · 40s skip cap</text>
          </svg>
        ),
      };

    case 'q-quadratic':
      return {
        caption: 'Read signs right-to-left first. If both equations end in minus (c < 0), mark CND in 1 second!',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Quadratic sign chart">
            {[
              { eq: '(+ , +)', r: '− , −', note: 'Both negative', x: 14, y: 12, bg: 'rgba(207,42,42,0.1)', c: crimson },
              { eq: '(− , +)', r: '+ , +', note: 'Both positive', x: 288, y: 12, bg: 'rgba(10,143,91,0.1)', c: emerald },
              { eq: '(+ , −)', r: '−big , +small', note: 'Opposite signs', x: 14, y: 62, bg: 'rgba(180,83,9,0.1)', c: amber },
              { eq: '(− , −)', r: '+big , −small', note: 'Opposite signs', x: 288, y: 62, bg: 'rgba(37,71,255,0.1)', c: cobalt },
            ].map((q) => (
              <g key={q.eq}>
                <rect x={q.x} y={q.y} width="258" height="40" rx="10" fill={q.bg} stroke={q.c} strokeWidth="1.2" />
                <text x={q.x + 48} y={q.y + 25} textAnchor="middle" fill={ink} fontSize="13.5" fontWeight="800">{q.eq}</text>
                <text x={q.x + 100} y={q.y + 25} textAnchor="middle" fill={muted} fontSize="13" fontWeight="800">→</text>
                <text x={q.x + 180} y={q.y + 25} textAnchor="middle" fill={q.c} fontSize="13" fontWeight="800">{q.r}</text>
              </g>
            ))}
          </svg>
        ),
      };

    case 'q-data-sufficiency':
      return {
        caption: 'Stop the instant you confirm ONE unique answer. Wipe Statement I completely before testing II.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Data sufficiency decision flow">
            {[
              { t: '1. Test I Alone', s: '1 unique val?', x: 16, bg: '#0f172a', fg: '#fde68a' },
              { t: '2. Wipe Memory', s: 'Forget I totally', x: 154, bg: crimson, fg: '#fff' },
              { t: '3. Test II Alone', s: '1 unique val?', x: 292, bg: cobalt, fg: '#fff' },
              { t: '4. I + II Together', s: 'Only if both fail', x: 430, bg: emerald, fg: '#fff' },
            ].map((b, i) => (
              <g key={b.t}>
                <rect x={b.x} y="18" width="118" height="58" rx="12" fill={b.bg} />
                <text x={b.x + 59} y="43" textAnchor="middle" fill={b.fg} fontSize="12" fontWeight="800">{b.t}</text>
                <text x={b.x + 59} y="61" textAnchor="middle" fill={b.fg} opacity="0.9" fontSize="10.5" fontWeight="600">{b.s}</text>
                {i < 3 ? <text x={b.x + 128} y="52" textAnchor="middle" fill={muted} fontSize="16" fontWeight="800">→</text> : null}
              </g>
            ))}
            <text x="280" y="100" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Ratio alone ≠ ₹ amount · Definite “NO” IS sufficient · ±x fails unless real-world positive only</text>
          </svg>
        ),
      };

    case 'q-quantity-compare':
      return {
        caption: 'Unrestricted variables flip winners between fractions (0, 1) and negatives — test all 4 zones!',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Four boundary test zones">
            <line x1="36" y1="54" x2="524" y2="54" stroke={ink} strokeWidth="2.5" />
            {[
              { x: 90, lbl: '−2', sub: 'Neg int', c: crimson },
              { x: 196, lbl: '−0.5', sub: 'Neg frac', c: amber },
              { x: 280, lbl: '0', sub: 'If open', c: muted },
              { x: 364, lbl: '+0.5', sub: 'Pos frac', c: cobalt },
              { x: 470, lbl: '+2', sub: 'Pos int', c: emerald },
            ].map((pt) => (
              <g key={pt.lbl}>
                <circle cx={pt.x} cy="54" r="16" fill={pt.c} />
                <text x={pt.x} y="58" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">{pt.lbl}</text>
                <text x={pt.x} y="85" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="700">{pt.sub}</text>
              </g>
            ))}
            <text x="280" y="24" textAnchor="middle" fill={ink} fontSize="12" fontWeight="800">4-Point Stress Test (x² vs x flips at 0 and 1 — test +0.5!)</text>
            <text x="280" y="105" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Even count of negatives multiplies positive · Cancel shared positive terms first</text>
          </svg>
        ),
      };

    case 'q-ratio-crossmult':
      return {
        caption: 'Kill x & y equations: cross-multiply ratio rows and plug "1 unit" strictly back into the TOP row.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Cross multiplication grid">
            <rect x="38" y="14" width="60" height="30" rx="8" fill="#0f172a" />
            <text x="68" y="34" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">A (Top)</text>
            <rect x="148" y="14" width="60" height="30" rx="8" fill="#0f172a" />
            <text x="178" y="34" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">B (Top)</text>
            <line x1="98" y1="29" x2="148" y2="75" stroke={amber} strokeWidth="2.6" />
            <line x1="148" y1="29" x2="98" y2="75" stroke={emerald} strokeWidth="2.6" />
            <rect x="38" y="60" width="60" height="30" rx="8" fill={cobalt} />
            <text x="68" y="80" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C (Mid)</text>
            <rect x="148" y="60" width="60" height="30" rx="8" fill={cobalt} />
            <text x="178" y="80" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">D (Mid)</text>
            <text x="386" y="36" textAnchor="middle" fill={ink} fontSize="13" fontWeight="800">|AD − BC| units  =  |CS₂ − DS₁|</text>
            <text x="386" y="58" textAnchor="middle" fill={emeraldFg} fontSize="12" fontWeight="700">Same change signs → SUBTRACT</text>
            <text x="386" y="77" textAnchor="middle" fill={amberFg} fontSize="12" fontWeight="700">Opposite change signs → ADD</text>
            <text x="386" y="99" textAnchor="middle" fill={muted} fontSize="10.8" fontWeight="600">Unitary: (Given ÷ Its Ratio) × Required Ratio</text>
          </svg>
        ),
      };

    case 'q-averages-deviation':
      return {
        caption: 'Deviation balances +/− gaps around an assumed base; JSM hands everyone the minimum share + extra ÷ sum of ratios.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Deviation average balance line">
            <line x1="30" y1="58" x2="530" y2="58" stroke={amber} strokeWidth="2.5" strokeDasharray="6 4" />
            <text x="526" y="51" textAnchor="end" fill={amberFg} fontSize="10.5" fontWeight="800">BASE 70</text>
            {[
              { x: 80, h: -16, lbl: '−2', c: crimson },
              { x: 170, h: 16, lbl: '+2', c: emerald },
              { x: 260, h: 30, lbl: '+5', c: emerald },
              { x: 350, h: -22, lbl: '−3', c: crimson },
              { x: 440, h: 42, lbl: '+8', c: emerald },
            ].map((b) => (
              <g key={b.x}>
                <rect x={b.x - 18} y={b.h > 0 ? 58 - b.h : 58} width="36" height={Math.abs(b.h)} rx="5" fill={b.c} />
                <text x={b.x} y={b.h > 0 ? 52 - b.h : 74 - b.h} textAnchor="middle" fill={b.c} fontSize="11.5" fontWeight="800">{b.lbl}</text>
              </g>
            ))}
            <text x="280" y="103" textAnchor="middle" fill={ink} fontSize="11.2" fontWeight="700">Joins: (N+1) × shift  ·  Replaces: N × shift  ·  Unequal groups → JSM (zero negatives!)</text>
          </svg>
        ),
      };

    case 'q-profit-loss':
      return {
        caption: 'Markup goes CP→MP; Discount always comes off MP; Faulty weight divides by ACTUAL grams given.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="CP MP SP profit bridge">
            <rect x="30" y="34" width="110" height="44" rx="12" fill="#0f172a" />
            <text x="85" y="61" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800">CP</text>
            <rect x="225" y="14" width="110" height="44" rx="12" fill={amber} />
            <text x="280" y="41" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">MP (Tag)</text>
            <rect x="420" y="34" width="110" height="44" rx="12" fill={emerald} />
            <text x="475" y="61" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">SP (Cash)</text>
            <path d="M 140 46 L 222 30" stroke={cobalt} strokeWidth="2.5" />
            <text x="176" y="26" textAnchor="middle" fill={cobaltFg} fontSize="11.5" fontWeight="800">+M% Markup</text>
            <path d="M 338 30 L 418 46" stroke={crimson} strokeWidth="2.5" />
            <text x="382" y="26" textAnchor="middle" fill={crimsonFg} fontSize="11.5" fontWeight="800">−D% Disc</text>
            <path d="M 140 72 Q 280 108 420 72" fill="none" stroke={emerald} strokeWidth="2.2" strokeDasharray="5 4" />
            <text x="280" y="102" textAnchor="middle" fill={emeraldFg} fontSize="11.5" fontWeight="800">CP/MP = (100−D)/(100+P)  ·  Buy X Get Y Free = Y/(X+Y)</text>
          </svg>
        ),
      };

    case 'q-si-ci':
      return {
        caption: 'SI stays flat every year. CI snowballs using Pascal ratios (2:1 for 2Y · 3:3:1 for 3Y).',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="SI flat vs CI compounding bars">
            <line x1="36" y1="84" x2="310" y2="84" stroke={line} strokeWidth="2" />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={58 + i * 82} y="56" width="28" height="28" rx="4" fill={cobalt} />
                <text x={88 + i * 82} y="99" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="700">Yr {i + 1}</text>
              </g>
            ))}
            <rect x="90" y="56" width="28" height="28" rx="4" fill={emerald} />
            <rect x="172" y="40" width="28" height="44" rx="4" fill={emerald} />
            <rect x="254" y="16" width="28" height="68" rx="4" fill={amber} />
            <rect x="336" y="16" width="204" height="78" rx="12" fill="rgba(99,102,241,0.09)" stroke={cobalt} />
            <text x="438" y="39" textAnchor="middle" fill={cobaltFg} fontSize="12.5" fontWeight="800">Kaushik Pascal Method</text>
            <text x="438" y="59" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">2Y CI = 2a + b</text>
            <text x="438" y="77" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">3Y CI = 3a + 3b + c</text>
            <text x="438" y="90" textAnchor="middle" fill={muted} fontSize="9.8" fontWeight="600">CI−SI = b (2Y) · 3b+c (3Y)</text>
          </svg>
        ),
      };

    case 'q-ab-successive':
      return {
        caption: 'Freeze the numerator x. Going UP adds x to the bottom; going DOWN subtracts x from the bottom.',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="AB constant product rule">
            <rect x="24" y="16" width="230" height="62" rx="12" fill="rgba(10,143,91,0.09)" stroke={emerald} />
            <text x="139" y="40" textAnchor="middle" fill={emeraldFg} fontSize="13" fontWeight="800">A rises +x / y</text>
            <text x="139" y="62" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="700">B drops −x / (y + x)</text>
            <rect x="306" y="16" width="230" height="62" rx="12" fill="rgba(180,83,9,0.09)" stroke={amber} />
            <text x="421" y="40" textAnchor="middle" fill={amberFg} fontSize="13" fontWeight="800">A drops −x / y</text>
            <text x="421" y="62" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="700">B rises +x / (y − x)</text>
            <text x="280" y="98" textAnchor="middle" fill={muted} fontSize="11.2" fontWeight="700">+x% then −x% always nets −(x² ÷ 100)% loss · Chain 3+ steps as fractions</text>
          </svg>
        ),
      };

    case 'q-time-work-pipes':
      return {
        caption: 'Pick Total Work = LCM(days) so every worker lays whole bricks/day; add back early-leaver bricks!',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="LCM total work brick bar">
            <rect x="24" y="20" width="320" height="34" rx="8" fill={cobalt} />
            <text x="184" y="42" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">A = 3 bricks/day</text>
            <rect x="348" y="20" width="188" height="34" rx="8" fill={emerald} />
            <text x="442" y="42" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">B = 2 bricks/day</text>
            <text x="280" y="78" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="800">Total Work = LCM(10, 15) = 30 bricks → Combined = 5/day</text>
            <text x="280" y="97" textAnchor="middle" fill={muted} fontSize="11" fontWeight="600">Outlet pipe = negative bricks/hr · Left Xd BEFORE end → ADD X × rate to total</text>
          </svg>
        ),
      };

    case 'q-tsd-trains':
      return {
        caption: 'Match units first (km/h → m/s ×5/18). For fixed distance, flip Speed ratio into Time ratio!',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="TSD unit conversion and ratio flip">
            <rect x="24" y="20" width="136" height="44" rx="10" fill="#0f172a" />
            <text x="92" y="47" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800">km / h</text>
            <rect x="400" y="20" width="136" height="44" rx="10" fill={emerald} />
            <text x="468" y="47" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">m / s</text>
            <line x1="166" y1="33" x2="392" y2="33" stroke={emerald} strokeWidth="2.5" />
            <text x="280" y="24" textAnchor="middle" fill={emeraldFg} fontSize="12" fontWeight="800">× 5 / 18 →</text>
            <line x1="392" y1="53" x2="166" y2="53" stroke={amber} strokeWidth="2.5" />
            <text x="280" y="70" textAnchor="middle" fill={amberFg} fontSize="12" fontWeight="800">← × 18 / 5</text>
            <text x="280" y="96" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Stop min/hr = [(S_fast − S_avg) ÷ S_fast] × 60 · Train crossing adds L₁ + L₂</text>
          </svg>
        ),
      };

    case 'q-boats-streams':
      return {
        caption: 'Add D + U to cancel the stream (get 2B); subtract D − U to cancel the boat (get 2S).',
        render: () => (
          <svg viewBox="0 0 560 110" className="cdw-svg" role="img" aria-label="Downstream and upstream velocity arrows">
            <rect x="20" y="12" width="520" height="36" rx="10" fill="rgba(10,143,91,0.1)" stroke={emerald} />
            <text x="40" y="35" fill={emeraldFg} fontSize="12.5" fontWeight="800">DOWNSTREAM →  With river</text>
            <text x="516" y="35" textAnchor="end" fill={ink} fontSize="14" fontWeight="800">D = B + S</text>
            <rect x="20" y="56" width="520" height="36" rx="10" fill="rgba(180,83,9,0.1)" stroke={amber} />
            <text x="40" y="79" fill={amberFg} fontSize="12.5" fontWeight="800">← UPSTREAM  Against river</text>
            <text x="516" y="79" textAnchor="end" fill={ink} fontSize="14" fontWeight="800">U = B − S</text>
            <text x="280" y="106" textAnchor="middle" fill={muted} fontSize="10.8" fontWeight="700">If round-trip T = D + U ⇒ distance d = D × U!  ·  Total T → 2B  ·  Gap ΔT → 2S</text>
          </svg>
        ),
      };

    case 'q-ages-partnership':
      return {
        caption: 'Time adds the same years to both people so |A−B| stays frozen; Partnership scales Capital × Months Stayed.',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="Frozen age gap and partnership">
            <rect x="20" y="14" width="252" height="72" rx="12" fill="rgba(37,71,255,0.08)" stroke={cobalt} />
            <text x="146" y="37" textAnchor="middle" fill={cobaltFg} fontSize="12.5" fontWeight="800">AGES: Frozen Gap (A − B)</text>
            <line x1="60" y1="54" x2="232" y2="54" stroke={ink} strokeWidth="2.5" />
            <text x="146" y="74" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Past = Present = Future gap</text>
            <rect x="288" y="14" width="252" height="72" rx="12" fill="rgba(10,143,91,0.09)" stroke={emerald} />
            <text x="414" y="37" textAnchor="middle" fill={emeraldFg} fontSize="12.5" fontWeight="800">PARTNERSHIP SHARE</text>
            <text x="414" y="59" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="800">Capital × Months STAYED</text>
            <text x="414" y="76" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Slash common 0s &amp; GCD(months) 1st</text>
          </svg>
        ),
      };

    case 'q-mixtures-alligation':
      return {
        caption: 'Mean pulls the heavier weight toward its closer side. Keep all 3 rates on the same base (all CP)!',
        render: () => (
          <svg viewBox="0 0 560 114" className="cdw-svg" role="img" aria-label="Alligation criss cross diagram">
            <rect x="44" y="12" width="120" height="30" rx="8" fill={cobalt} />
            <text x="104" y="32" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">Low (L)</text>
            <rect x="396" y="12" width="120" height="30" rx="8" fill="#0f172a" />
            <text x="456" y="32" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontWeight="800">High (H)</text>
            <line x1="164" y1="27" x2="396" y2="78" stroke={emerald} strokeWidth="2.4" />
            <line x1="396" y1="27" x2="164" y2="78" stroke={amber} strokeWidth="2.4" />
            <circle cx="280" cy="52" r="22" fill="#fef3c7" stroke={amber} strokeWidth="2" />
            <text x="280" y="56" textAnchor="middle" fill="#451a03" fontSize="11.5" fontWeight="800">Mean</text>
            <text x="104" y="92" textAnchor="middle" fill={amberFg} fontSize="12.5" fontWeight="800">H − Mean</text>
            <text x="280" y="92" textAnchor="middle" fill={ink} fontSize="13" fontWeight="800">:</text>
            <text x="456" y="92" textAnchor="middle" fill={emeraldFg} fontSize="12.5" fontWeight="800">Mean − L</text>
            <text x="280" y="109" textAnchor="middle" fill={muted} fontSize="10.2" fontWeight="700">Replacement: Pure = V(1−x/V)ⁿ  ·  “3 more times” ⇒ n = 4</text>
          </svg>
        ),
      };

    case 'q-pnc-probability':
      return {
        caption: 'Flip every "at least one" prompt into 1 − P(none). AND multiplies (×), OR adds (+).',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="At least one complement bar">
            <rect x="24" y="20" width="420" height="40" rx="10" fill={emerald} />
            <text x="234" y="45" textAnchor="middle" fill="#fff" fontSize="13.5" fontWeight="800">At least ONE = 1 − P(none)</text>
            <rect x="448" y="20" width="88" height="40" rx="10" fill={crimson} />
            <text x="492" y="45" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="800">None</text>
            <text x="280" y="84" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">Group = Combination (ⁿCᵣ)   ·   Order/Ranks = Permutation (ⁿPᵣ)</text>
            <text x="280" y="101" textAnchor="middle" fill={muted} fontSize="10.8" fontWeight="600">Without replacement, different colors (1B, 1G) = 2 orders (BG + GB)</text>
          </svg>
        ),
      };

    case 'q-data-interpretation':
      return {
        caption: 'Read units & footnotes first. Inside one pie or shared pool, cancel the giant ₹ total completely!',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Pie chart angle percent conversion">
            <circle cx="96" cy="56" r="38" fill="none" stroke={line} strokeWidth="14" />
            <path d="M 96 18 A 38 38 0 0 1 134 56" fill="none" stroke={cobalt} strokeWidth="14" />
            <path d="M 134 56 A 38 38 0 0 1 96 94" fill="none" stroke={emerald} strokeWidth="14" />
            <path d="M 96 94 A 38 38 0 0 1 58 56" fill="none" stroke={amber} strokeWidth="14" />
            <text x="96" y="60" textAnchor="middle" fill={ink} fontSize="12" fontWeight="800">360°</text>
            <text x="348" y="34" textAnchor="middle" fill={cobaltFg} fontSize="13.5" fontWeight="800">1% = 3.6°   ·   % = ° ÷ 3.6</text>
            <text x="348" y="57" textAnchor="middle" fill={ink} fontSize="12.2" fontWeight="700">18°=5%  ·  36°=10%  ·  54°=15%  ·  72°=20%  ·  90°=25%</text>
            <text x="348" y="80" textAnchor="middle" fill={emeraldFg} fontSize="11.5" fontWeight="700">CD = Adv ÷ Dep   ·   GNPA ₹ = GNPA% × Advances</text>
            <text x="348" y="98" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Sold − Unsold = 2 × Sold − Total</text>
          </svg>
        ),
      };

    case 'q-mensuration':
      return {
        caption: 'Separate 1D fencing (m), 2D paint (m² — Hemisphere TSA = 3πr²!), and 3D water (m³). Cancel π when melting.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Mensuration 1D 2D 3D buckets">
            {[
              { t: '1D · Fence (m)', l1: 'Sq: 4s · Rect: 2(l+b)', l2: 'Circle C = 2πr', x: 16, bg: 'rgba(37,71,255,0.08)', c: cobalt },
              { t: '2D · Paint (m²)', l1: 'Cube TSA 6s² · LSA 4s²', l2: 'Hemi TSA = 3πr²!', x: 196, bg: 'rgba(180,83,9,0.09)', c: amber },
              { t: '3D · Water (m³)', l1: 'Cone = ⅓ Cylinder', l2: 'Sphere = (4/3)πr³', x: 376, bg: 'rgba(10,143,91,0.09)', c: emerald },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="14" width="168" height="72" rx="12" fill={b.bg} stroke={b.c} />
                <text x={b.x + 84} y="37" textAnchor="middle" fill={b.c} fontSize="12" fontWeight="800">{b.t}</text>
                <text x={b.x + 84} y="57" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">{b.l1}</text>
                <text x={b.x + 84} y="74" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">{b.l2}</text>
              </g>
            ))}
            <text x="280" y="103" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">Melting: V_big = N × V_small (cancel π!)  ·  π = 22/7 ⇒ test ÷11 on options first</text>
          </svg>
        ),
      };

    case 'q-geometry-trig-apgp':
      return {
        caption: 'Memorize core right-triangle triplets and 30°/45°/60° ratios; both AP and GP use (n − 1) jumps.',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Right triangle trig ratios and AP GP">
            <polygon points="40,86 150,86 150,20" fill="rgba(37,71,255,0.12)" stroke={cobalt} strokeWidth="2.4" />
            <rect x="138" y="74" width="12" height="12" fill="none" stroke={cobalt} strokeWidth="1.5" />
            <text x="95" y="102" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="800">Base (1 or √3)</text>
            <text x="160" y="56" fill={emeraldFg} fontSize="10.5" fontWeight="800">H</text>
            <text x="80" y="48" fill={amberFg} fontSize="10.5" fontWeight="800">Hyp</text>
            <text x="368" y="34" textAnchor="middle" fill={cobaltFg} fontSize="12.5" fontWeight="800">tan 30°=1/√3  ·  45°=1  ·  60°=√3</text>
            <text x="368" y="57" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">Triplets: 3-4-5 · 5-12-13 · 7-24-25 · 8-15-17</text>
            <text x="368" y="80" textAnchor="middle" fill={emeraldFg} fontSize="11.8" fontWeight="700">AP: a + (n−1)d   ·   GP: a · r^(n−1)</text>
            <text x="368" y="99" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Factor &amp; cancel primes before raising powers</text>
          </svg>
        ),
      };

    case 'r-syllogism':
      return {
        caption: 'Compare the two Banking favourites side by side — never let "Only a few A" block "All B can be A"!',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Syllogism Only a few vs Only Venn diagram">
            <rect x="14" y="10" width="258" height="90" rx="12" fill={surface} stroke={line} />
            <circle cx="90" cy="54" r="28" fill="rgba(37,71,255,0.14)" stroke={cobalt} strokeWidth="2.2" />
            <circle cx="122" cy="54" r="28" fill="rgba(10,143,91,0.14)" stroke={emerald} strokeWidth="2.2" />
            <circle cx="72" cy="54" r="4.5" fill={crimson} />
            <text x="206" y="42" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="800">Only a few A are B</text>
            <text x="206" y="60" textAnchor="middle" fill={emeraldFg} fontSize="10.5" fontWeight="700">✓ Some A are B</text>
            <text x="206" y="76" textAnchor="middle" fill={crimsonFg} fontSize="10.5" fontWeight="700">✕ All A can be B</text>

            <rect x="288" y="10" width="258" height="90" rx="12" fill={surface} stroke={line} />
            <circle cx="364" cy="54" r="32" fill="rgba(37,71,255,0.12)" stroke={cobalt} strokeWidth="2.2" />
            <circle cx="364" cy="57" r="16" fill="rgba(207,42,42,0.14)" stroke={crimson} strokeWidth="2.4" strokeDasharray="4 2" />
            <text x="364" y="61" textAnchor="middle" fill={crimsonFg} fontSize="10.5" fontWeight="800">B*</text>
            <text x="468" y="42" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="800">Only A are B</text>
            <text x="468" y="60" textAnchor="middle" fill={cobaltFg} fontSize="10.5" fontWeight="700">= All B are A</text>
            <text x="468" y="76" textAnchor="middle" fill={crimsonFg} fontSize="10.5" fontWeight="700">No C can touch B!</text>
          </svg>
        ),
      };

    case 'r-inequality':
      return {
        caption: 'Walk from Start to End through aligned gates. In Banking, proven strict (<) kills inclusive (≤).',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="Inequality gate priority">
            {[
              { lbl: '1st:  > / <', sub: 'Strict gate wins', x: 24, bg: '#0f172a', fg: '#fde68a' },
              { lbl: '2nd:  ≥ / ≤', sub: 'Inclusive gate', x: 204, bg: cobalt, fg: '#fff' },
              { lbl: '3rd:  =', sub: 'Open both ways', x: 384, bg: emerald, fg: '#fff' },
            ].map((b) => (
              <g key={b.lbl}>
                <rect x={b.x} y="16" width="152" height="54" rx="12" fill={b.bg} />
                <text x={b.x + 76} y="41" textAnchor="middle" fill={b.fg} fontSize="15" fontWeight="800">{b.lbl}</text>
                <text x={b.x + 76} y="59" textAnchor="middle" fill={b.fg} opacity="0.9" fontSize="10.5" fontWeight="600">{b.sub}</text>
              </g>
            ))}
            <text x="280" y="94" textAnchor="middle" fill={crimsonFg} fontSize="11.2" fontWeight="700">Opposite gates = Broken road · Always check “;” shortcut bridges before calling No Relation!</text>
          </svg>
        ),
      };

    case 'r-blood-relations':
      return {
        caption: 'Filter Gender (+/−) and Floor (+2..−2) FIRST to delete 3 wrong MCQ options before drawing a tree!',
        render: () => (
          <svg viewBox="0 0 560 116" className="cdw-svg" role="img" aria-label="Blood relations generation floors">
            {[
              { f: '+2', l: 'Grandparents', y: 12, c: violet },
              { f: '+1', l: 'Parents · Aunts · Uncles', y: 33, c: cobalt },
              { f: '0', l: 'Self · Sibling (──) · Spouse (══)', y: 54, c: emerald },
              { f: '−1', l: 'Children · Niece / Nephew', y: 75, c: amber },
              { f: '−2', l: 'Grandchildren', y: 96, c: crimson },
            ].map((r) => (
              <g key={r.f}>
                <rect x="26" y={r.y} width="50" height="17" rx="5" fill={r.c} />
                <text x="51" y={r.y + 12} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800">{r.f}</text>
                <text x="90" y={r.y + 12} fill={ink} fontSize="11.5" fontWeight="700">{r.l}</text>
              </g>
            ))}
            <rect x="330" y="20" width="210" height="72" rx="12" fill={surface} stroke={line} />
            <text x="435" y="42" textAnchor="middle" fill={cobaltFg} fontSize="12" fontWeight="800">Hidden Spouse Check</text>
            <text x="435" y="61" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">S(+) father of T + T child of V</text>
            <text x="435" y="79" textAnchor="middle" fill={crimsonFg} fontSize="11" fontWeight="800">⇒ V MUST be mother (−)!</text>
          </svg>
        ),
      };

    case 'r-direction-sense':
      return {
        caption: 'Cancel N−S and E−W on a grid to leave just two legs, then snap to a Pythagoras triplet!',
        render: () => (
          <svg viewBox="0 0 560 116" className="cdw-svg" role="img" aria-label="NESW compass grid">
            <line x1="100" y1="16" x2="100" y2="100" stroke={ink} strokeWidth="2" />
            <line x1="56" y1="58" x2="144" y2="58" stroke={ink} strokeWidth="2" />
            <text x="100" y="13" textAnchor="middle" fill={cobaltFg} fontSize="11" fontWeight="800">N (+y)</text>
            <text x="100" y="112" textAnchor="middle" fill={amberFg} fontSize="11" fontWeight="800">S (−y)</text>
            <text x="150" y="62" fill={emeraldFg} fontSize="11" fontWeight="800">E (+x)</text>
            <text x="50" y="62" textAnchor="end" fill={crimsonFg} fontSize="11" fontWeight="800">W (−x)</text>
            <line x1="100" y1="58" x2="132" y2="26" stroke={cobalt} strokeWidth="2.8" />
            <circle cx="132" cy="26" r="4.5" fill={cobalt} />
            <text x="368" y="34" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="800">Δx = E − W   ·   Δy = N − S</text>
            <text x="368" y="57" textAnchor="middle" fill={emeraldFg} fontSize="12" fontWeight="700">Triplets: (3,4)→5 · (6,8)→10 · (5,12)→13</text>
            <text x="368" y="79" textAnchor="middle" fill={amberFg} fontSize="11.5" fontWeight="700">Facing South? Left = EAST · Right = WEST</text>
            <text x="368" y="99" textAnchor="middle" fill={muted} fontSize="10.5" fontWeight="600">Morning sun = E (shadow W) · Evening = W (shadow E)</text>
          </svg>
        ),
      };

    case 'r-coding-alphabet':
      return {
        caption: 'Anchor forward ranks with EJOTY (5·10·15·20·25) and find mirror partners with 27 − rank.',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="EJOTY and Sum 27 mirror chart">
            <line x1="50" y1="38" x2="510" y2="38" stroke={cobalt} strokeWidth="2.5" />
            {[
              { l: 'E', n: 5, x: 70 },
              { l: 'J', n: 10, x: 175 },
              { l: 'O', n: 15, x: 280 },
              { l: 'T', n: 20, x: 385 },
              { l: 'Y', n: 25, x: 490 },
            ].map((p) => (
              <g key={p.l}>
                <circle cx={p.x} cy="38" r="18" fill="#0f172a" />
                <text x={p.x} y="43" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800">{p.l}</text>
                <text x={p.x} y="71" textAnchor="middle" fill={cobaltFg} fontSize="12" fontWeight="800">{p.n}</text>
              </g>
            ))}
            <text x="280" y="96" textAnchor="middle" fill={emeraldFg} fontSize="11.5" fontWeight="800">Mirror Pair = 27  (A↔Z · C↔X · D↔W · L↔O · M↔N)  ·  Pair letters BOTH directions!</text>
          </svg>
        ),
      };

    case 'r-words-ranking':
      return {
        caption: 'Check (L + R) vs Total FIRST — crossing over requires subtracting 2 extra (both people themselves)!',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="Ranking overlap formula">
            <rect x="24" y="16" width="246" height="62" rx="12" fill="rgba(10,143,91,0.09)" stroke={emerald} />
            <text x="147" y="39" textAnchor="middle" fill={emeraldFg} fontSize="12.5" fontWeight="800">Simple (L + R ≤ Total)</text>
            <text x="147" y="61" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="700">Between = Total − (L + R)</text>
            <rect x="290" y="16" width="246" height="62" rx="12" fill="rgba(207,42,42,0.09)" stroke={crimson} />
            <text x="413" y="39" textAnchor="middle" fill={crimsonFg} fontSize="12.5" fontWeight="800">Overlap (L + R &gt; Total + 1)</text>
            <text x="413" y="61" textAnchor="middle" fill={ink} fontSize="12.5" fontWeight="700">Between = (L + R) − Total − 2</text>
            <text x="280" y="98" textAnchor="middle" fill={muted} fontSize="10.8" fontWeight="700">Same person: L + R = Total + 1   ·   Total = L + R − 1   ·   Words: number letters 1..N &amp; check anagrams</text>
          </svg>
        ),
      };

    case 'r-seating-puzzles':
      return {
        caption: 'Snip a closed circle into a straight Thread line; never erase — draw Case 1 & Case 2 side by side!',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Thread method unrolling circle">
            <circle cx="84" cy="54" r="34" fill="none" stroke={cobalt} strokeWidth="2.4" strokeDasharray="5 3" />
            <text x="84" y="50" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="800">Center</text>
            <text x="84" y="64" textAnchor="middle" fill={muted} fontSize="9.5" fontWeight="700">L=CW R=ACW</text>
            <text x="150" y="59" textAnchor="middle" fill={cobaltFg} fontSize="20" fontWeight="800">⇒</text>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => (
              <g key={n}>
                <rect x={182 + i * 44} y="34" width="38" height="36" rx="8" fill={i === 0 ? '#0f172a' : i === 4 ? crimson : surface} stroke={line} />
                <text x={201 + i * 44} y="57" textAnchor="middle" fill={i === 0 || i === 4 ? '#fff' : ink} fontSize="13" fontWeight="800">{n}</text>
              </g>
            ))}
            <text x="358" y="24" textAnchor="middle" fill={emeraldFg} fontSize="11" fontWeight="800">“Left → +1 CW”   ·   “Right ← −1 ACW”   ·   Opposite = +4 seats</text>
            <text x="358" y="96" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">“Who / which” = NEAREST person (B)   ·   “And / but / while” = FIRST person (A)</text>
          </svg>
        ),
      };

    case 'r-input-output-ds':
      return {
        caption: 'Skip Step I at first — jump straight to the FINAL step to expose the rule, and write 1-letter initials!',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="Input Output Final-Step-First flow">
            {[
              { t: '1. Jump FINAL', s: 'Spot target rule', x: 20, bg: '#0f172a', fg: '#fde68a' },
              { t: '2. 1-Letter Ink', s: 'c 42 a 19 d 64', x: 196, bg: cobalt, fg: '#fff' },
              { t: '3. Auto-Skip = 0', s: 'Already in place!', x: 372, bg: emerald, fg: '#fff' },
            ].map((b, i) => (
              <g key={b.t}>
                <rect x={b.x} y="16" width="168" height="58" rx="12" fill={b.bg} />
                <text x={b.x + 84} y="41" textAnchor="middle" fill={b.fg} fontSize="13" fontWeight="800">{b.t}</text>
                <text x={b.x + 84} y="60" textAnchor="middle" fill={b.fg} opacity="0.9" fontSize="11" fontWeight="600">{b.s}</text>
                {i < 2 ? <text x={b.x + 178} y="50" textAnchor="middle" fill={muted} fontSize="16" fontWeight="800">→</text> : null}
              </g>
            ))}
            <text x="280" y="96" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Reasoning DS: Keep I &amp; II sealed · 2 valid orderings = NOT sufficient</text>
          </svg>
        ),
      };

    case 'r-critical-reasoning':
      return {
        caption: 'Cross out extreme words first, negate assumptions, and verify scope words (NEW vs EXISTING).',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Critical reasoning 3-filter funnel">
            {[
              { t: 'Kill Extremes', s: 'all, only, never, solely', x: 16, bg: 'rgba(207,42,42,0.1)', c: crimson },
              { t: 'Negation Test', s: 'Flip option → stem fails?', x: 196, bg: 'rgba(37,71,255,0.1)', c: cobalt },
              { t: 'Scope Check', s: 'NEW vs OLD · Buyer/User', x: 376, bg: 'rgba(10,143,91,0.1)', c: emerald },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y="14" width="168" height="68" rx="12" fill={b.bg} stroke={b.c} />
                <text x={b.x + 84} y="41" textAnchor="middle" fill={b.c} fontSize="12.5" fontWeight="800">{b.t}</text>
                <text x={b.x + 84} y="62" textAnchor="middle" fill={ink} fontSize="11" fontWeight="600">{b.s}</text>
              </g>
            ))}
            <text x="280" y="102" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Cause = raw problem (5× fraud spike) · Effect = policy/committee reaction · Underline CANNOT / NOT</text>
          </svg>
        ),
      };

    case 'r-series-analogy-odd':
      return {
        caption: 'Opposite sides ADD; Same sides SUBTRACT — always anchor to the LAST side named in the sentence.',
        render: () => (
          <svg viewBox="0 0 560 108" className="cdw-svg" role="img" aria-label="Alphanumeric opposite add same subtract">
            <rect x="24" y="16" width="246" height="58" rx="12" fill="rgba(10,143,91,0.09)" stroke={emerald} />
            <text x="147" y="40" textAnchor="middle" fill={emeraldFg} fontSize="13" fontWeight="800">L + R  or  R + L  →  ADD</text>
            <text x="147" y="60" textAnchor="middle" fill={ink} fontSize="11.2" fontWeight="700">5th left of 9th right = 14th from R</text>
            <rect x="290" y="16" width="246" height="58" rx="12" fill="rgba(37,71,255,0.08)" stroke={cobalt} />
            <text x="413" y="40" textAnchor="middle" fill={cobaltFg} fontSize="13" fontWeight="800">L + L  or  R + R  →  SUBTRACT</text>
            <text x="413" y="60" textAnchor="middle" fill={ink} fontSize="11.2" fontWeight="700">4th left of 9th left = 5th from L</text>
            <text x="280" y="96" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700">Blanks: 12→3×4 · 16→4×4 · 20→4×5  ·  Non-primes trap: 51, 57, 87, 91, 119</text>
          </svg>
        ),
      };

    case 'r-clocks-calendars':
      return {
        caption: 'Only two formulas run this entire chapter: |30H − 5.5M| (angles) and odd days mod 7 (calendars).',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Clock angle and calendar mod 7">
            <rect x="18" y="14" width="256" height="76" rx="12" fill="rgba(37,71,255,0.08)" stroke={cobalt} />
            <text x="146" y="38" textAnchor="middle" fill={cobaltFg} fontSize="13" fontWeight="800">CLOCK: |30H − 5.5M|</text>
            <text x="146" y="59" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700">5.5M = 5M + M/2 · &gt;180° → 360°−θ</text>
            <text x="146" y="77" textAnchor="middle" fill={muted} fontSize="10.8" fontWeight="600">Mirror: 11:60 − H:M (23:60 for 12:XX)</text>

            <rect x="286" y="14" width="256" height="76" rx="12" fill="rgba(180,83,9,0.09)" stroke={amber} />
            <text x="414" y="38" textAnchor="middle" fill={amberFg} fontSize="13" fontWeight="800">CALENDAR: Odd Days (mod 7)</text>
            <text x="414" y="59" textAnchor="middle" fill={ink} fontSize="11.5" fontWeight="700">31d=+3 · 30d=+2 · Feb=0 (leap +1)</text>
            <text x="414" y="77" textAnchor="middle" fill={muted} fontSize="10.8" fontWeight="600">100y=5 · 200y=3 · 300y=1 · 400y=0</text>
            <text x="280" y="106" textAnchor="middle" fill={crimsonFg} fontSize="10.8" fontWeight="700">Century leap ÷400 only (1900 ✗ · 2000 ✓) · 0° &amp; 180° happen 11× in 12h (not 12!)</text>
          </svg>
        ),
      };

    case 'r-nonverbal-cubes-venn':
      return {
        caption: 'Spin dice clockwise from the common face; painted-cube counts MUST always add back up to n³!',
        render: () => (
          <svg viewBox="0 0 560 112" className="cdw-svg" role="img" aria-label="Painted cube cut breakdown">
            {[
              { lbl: '3-Face', f: '8', sub: 'Corners always', x: 16, bg: crimson },
              { lbl: '2-Face', f: '12(n−2)', sub: '12 edges', x: 154, bg: amber },
              { lbl: '1-Face', f: '6(n−2)²', sub: '6 outer faces', x: 292, bg: cobalt },
              { lbl: '0-Face', f: '(n−2)³', sub: 'Hidden inner', x: 430, bg: emerald },
            ].map((c) => (
              <g key={c.lbl}>
                <rect x={c.x} y="16" width="118" height="64" rx="12" fill={c.bg} />
                <text x={c.x + 59} y="37" textAnchor="middle" fill="#fff" opacity="0.9" fontSize="10.5" fontWeight="700">{c.lbl}</text>
                <text x={c.x + 59} y="58" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">{c.f}</text>
                <text x={c.x + 59} y="73" textAnchor="middle" fill="#fff" opacity="0.88" fontSize="9.8" fontWeight="600">{c.sub}</text>
              </g>
            ))}
            <text x="280" y="102" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">Sanity sum = n³ · Total cuts = 3(n−1) · n×n squares = 1²+2²+…+n² (3×3 = 14!)</text>
          </svg>
        ),
      };

    default:
      return null;
  }
}

export function ConceptDiagramWeb({ chapterId, title }: Props) {
  const diag = getDiagram(chapterId);
  if (!diag) return null;

  return (
    <figure className="cdw-card" aria-label={`${title} visual diagram`}>
      <div className="cdw-head">
        <Eye size={15} />
        <span>Visual Memory Blueprint</span>
      </div>
      <div className="cdw-stage">{diag.render()}</div>
      <figcaption className="cdw-cap">{diag.caption}</figcaption>
    </figure>
  );
}
