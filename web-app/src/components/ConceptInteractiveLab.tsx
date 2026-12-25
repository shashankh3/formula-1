import React, { useMemo, useState } from 'react';
import { FlaskConical, RotateCcw } from 'lucide-react';

export const WEB_LAB_CHAPTER_IDS = new Set<string>([
  'q-ab-successive',
  'q-averages-deviation',
  'q-si-ci',
  'q-profit-loss',
  'q-time-work-pipes',
  'q-boats-streams',
  'q-mixtures-alligation',
  'q-quadratic',
  'q-data-interpretation',
  'r-syllogism',
  'r-seating-puzzles',
  'r-direction-sense',
  'r-clocks-calendars',
  'r-nonverbal-cubes-venn',
]);

interface Props {
  chapterId: string;
}

function fmtNum(n: number, dec = 2): string {
  if (!Number.isFinite(n)) return '0';
  return Number.isInteger(n) ? String(n) : n.toFixed(dec).replace(/\.?0+$/, '');
}

function AbRuleLab() {
  const [dir, setDir] = useState<'up' | 'down'>('up');
  const [x, setX] = useState(1);
  const [y, setY] = useState(4);
  const denom = dir === 'up' ? y + x : Math.max(1, y - x);
  const pctIn = (x / y) * 100;
  const pctOut = (x / denom) * 100;

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <div className="clab-seg">
          <button type="button" className={dir === 'up' ? 'is-on' : ''} onClick={() => setDir('up')}>
            Price / Speed UP
          </button>
          <button
            type="button"
            className={dir === 'down' ? 'is-on' : ''}
            onClick={() => {
              setDir('down');
              if (x >= y) setX(Math.max(1, y - 1));
            }}
          >
            Price / Speed DOWN
          </button>
        </div>
        <label className="clab-field">
          <span>Top (x): {x}</span>
          <input
            type="range"
            min={1}
            max={dir === 'down' ? Math.max(1, y - 1) : 5}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
          />
        </label>
        <label className="clab-field">
          <span>Bottom (y): {y}</span>
          <input
            type="range"
            min={dir === 'down' ? Math.max(2, x + 1) : 2}
            max={12}
            value={y}
            onChange={(e) => setY(Number(e.target.value))}
          />
        </label>
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>Change A</span>
          <strong className="tabular">
            {dir === 'up' ? '+' : '−'}
            {x}/{y} ({dir === 'up' ? '+' : '−'}
            {fmtNum(pctIn)}%)
          </strong>
        </div>
        <div className="clab-arrow" aria-hidden="true">
          ⇒
        </div>
        <div className="clab-metric is-accent">
          <span>Adjust B to keep A × B fixed</span>
          <strong className="tabular">
            {dir === 'up' ? '−' : '+'}
            {x}/{denom} ({dir === 'up' ? '−' : '+'}
            {fmtNum(pctOut)}%)
          </strong>
        </div>
      </div>
      <p className="clab-note">
        Numerator <strong>{x}</strong> stays frozen! Only bottom moves:{' '}
        {dir === 'up' ? `${y} + ${x} = ${denom}` : `${y} − ${x} = ${denom}`}. Check:{' '}
        <span className="tabular">
          {dir === 'up' ? `${y + x}/${y} × ${y}/${y + x}` : `${y - x}/${y} × ${y}/${y - x}`} = 1
        </span>
        .
      </p>
    </div>
  );
}

function JsmAverageLab() {
  const [n1, setN1] = useState(2);
  const [a1, setA1] = useState(60);
  const [n2, setN2] = useState(1);
  const [a2, setA2] = useState(90);

  const minAvg = Math.min(a1, a2);
  const extra = (a1 - minAvg) * n1 + (a2 - minAvg) * n2;
  const totalParts = n1 + n2;
  const bonus = extra / totalParts;
  const overall = minAvg + bonus;

  return (
    <div className="clab-body">
      <div className="clab-grid-2">
        <label className="clab-field">
          <span>Group A ratio: {n1} · Avg: {a1}%</span>
          <div className="clab-pair-sliders">
            <input type="range" min={1} max={10} value={n1} onChange={(e) => setN1(Number(e.target.value))} />
            <input type="range" min={20} max={100} step={5} value={a1} onChange={(e) => setA1(Number(e.target.value))} />
          </div>
        </label>
        <label className="clab-field">
          <span>Group B ratio: {n2} · Avg: {a2}%</span>
          <div className="clab-pair-sliders">
            <input type="range" min={1} max={10} value={n2} onChange={(e) => setN2(Number(e.target.value))} />
            <input type="range" min={20} max={100} step={5} value={a2} onChange={(e) => setA2(Number(e.target.value))} />
          </div>
        </label>
      </div>
      <div className="clab-bar-track" aria-hidden="true">
        <div className="clab-bar-fill is-base" style={{ width: `${minAvg}%` }}>
          Floor {minAvg}%
        </div>
        <div className="clab-bar-fill is-extra" style={{ width: `${Math.min(100 - minAvg, bonus)}%` }}>
          {bonus > 2 ? `+${fmtNum(bonus)}%` : ''}
        </div>
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>Junior Baseline</span>
          <strong className="tabular">{minAvg}%</strong>
        </div>
        <div className="clab-metric">
          <span>Surplus Pool ÷ {totalParts} parts</span>
          <strong className="tabular">
            +{extra}% ÷ {totalParts} = +{fmtNum(bonus)}%
          </strong>
        </div>
        <div className="clab-metric is-accent">
          <span>Overall Average</span>
          <strong className="tabular">{fmtNum(overall)}%</strong>
        </div>
      </div>
    </div>
  );
}

function SiCiPascalLab() {
  const [p, setP] = useState(10000);
  const [r, setR] = useState(10);
  const [yrs, setYrs] = useState<2 | 3>(3);

  const a = (p * r) / 100;
  const b = (a * r) / 100;
  const c = (b * r) / 100;
  const si = yrs === 2 ? 2 * a : 3 * a;
  const ci = yrs === 2 ? 2 * a + b : 3 * a + 3 * b + c;
  const diff = ci - si;

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <div className="clab-seg">
          <button type="button" className={yrs === 2 ? 'is-on' : ''} onClick={() => setYrs(2)}>
            2 Years (2 : 1)
          </button>
          <button type="button" className={yrs === 3 ? 'is-on' : ''} onClick={() => setYrs(3)}>
            3 Years (3 : 3 : 1)
          </button>
        </div>
        <label className="clab-field">
          <span>Principal: ₹{p.toLocaleString('en-IN')}</span>
          <input type="range" min={2000} max={50000} step={2000} value={p} onChange={(e) => setP(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>Rate: {r}% p.a.</span>
          <input type="range" min={5} max={25} step={5} value={r} onChange={(e) => setR(Number(e.target.value))} />
        </label>
      </div>
      <div className="clab-pascal-row">
        <div className="clab-pascal-tile">
          <small>{yrs === 2 ? '2 × a' : '3 × a'} (SI)</small>
          <strong className="tabular">₹{fmtNum(si)}</strong>
          <span>a = {r}% of P = {fmtNum(a)}</span>
        </div>
        <div className="clab-pascal-tile">
          <small>{yrs === 2 ? '1 × b' : '3 × b'}</small>
          <strong className="tabular">₹{fmtNum(yrs === 2 ? b : 3 * b)}</strong>
          <span>b = {r}% of a = {fmtNum(b)}</span>
        </div>
        {yrs === 3 ? (
          <div className="clab-pascal-tile">
            <small>1 × c</small>
            <strong className="tabular">₹{fmtNum(c)}</strong>
            <span>c = {r}% of b = {fmtNum(c)}</span>
          </div>
        ) : null}
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>CI − SI Gap</span>
          <strong className="tabular">₹{fmtNum(diff)}</strong>
        </div>
        <div className="clab-metric is-accent">
          <span>Total Compound Interest</span>
          <strong className="tabular">₹{fmtNum(ci)}</strong>
        </div>
      </div>
    </div>
  );
}

function ProfitLossLab() {
  const [markup, setMarkup] = useState(50);
  const [disc, setDisc] = useState(20);
  const [weight, setWeight] = useState(900);

  const mult = (1 + markup / 100) * (1 - disc / 100) * (1000 / weight);
  const netPct = (mult - 1) * 100;
  const mp = 100 * (1 + markup / 100);
  const spTag = mp * (1 - disc / 100);

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <label className="clab-field">
          <span>Markup: +{markup}%</span>
          <input type="range" min={0} max={100} step={5} value={markup} onChange={(e) => setMarkup(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>Discount: −{disc}%</span>
          <input type="range" min={0} max={60} step={5} value={disc} onChange={(e) => setDisc(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>Actual weight: {weight}g / 1 kg</span>
          <input type="range" min={600} max={1000} step={50} value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
        </label>
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>Tag Chain (CP ₹100)</span>
          <strong className="tabular">100 → MP {fmtNum(mp)} → SP {fmtNum(spTag)}</strong>
        </div>
        <div className="clab-metric is-accent">
          <span>Net {netPct >= 0 ? 'Profit' : 'Loss'} (with {weight}g)</span>
          <strong className="tabular">
            {netPct >= 0 ? '+' : ''}
            {fmtNum(netPct)}%
          </strong>
        </div>
      </div>
      <p className="clab-note tabular">
        Multiplier: {fmtNum(1 + markup / 100)} × {fmtNum(1 - disc / 100)} × (1000/{weight}) ={' '}
        <strong>{fmtNum(mult, 3)}</strong>
      </p>
    </div>
  );
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function WorkLcmLab() {
  const [dA, setDA] = useState(10);
  const [dB, setDB] = useState(15);
  const [leaveEarly, setLeaveEarly] = useState(2);

  const lcm = (dA * dB) / gcd(dA, dB);
  const eA = lcm / dA;
  const eB = lcm / dB;
  const adjWork = lcm + leaveEarly * eA;
  const totalDays = adjWork / (eA + eB);

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <label className="clab-field">
          <span>A takes: {dA} days</span>
          <input type="range" min={4} max={24} value={dA} onChange={(e) => setDA(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>B takes: {dB} days</span>
          <input type="range" min={4} max={24} value={dB} onChange={(e) => setDB(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>A leaves early: {leaveEarly}d before end</span>
          <input type="range" min={0} max={5} value={leaveEarly} onChange={(e) => setLeaveEarly(Number(e.target.value))} />
        </label>
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>Total Work = LCM</span>
          <strong className="tabular">{lcm} bricks</strong>
        </div>
        <div className="clab-metric">
          <span>Daily Speed (A · B)</span>
          <strong className="tabular">{eA} · {eB} /day</strong>
        </div>
        <div className="clab-metric is-accent">
          <span>{leaveEarly > 0 ? `With +${leaveEarly * eA} bricks` : 'Together'}</span>
          <strong className="tabular">
            {adjWork} ÷ {eA + eB} = {fmtNum(totalDays)}d
          </strong>
        </div>
      </div>
    </div>
  );
}

function BoatsLab() {
  const [b, setB] = useState(14);
  const [s, setS] = useState(4);
  const d = b + s;
  const u = Math.max(1, b - s);
  const avgSpeed = (2 * d * u) / (d + u);

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <label className="clab-field">
          <span>Still-water Boat (B): {b} km/h</span>
          <input type="range" min={6} max={24} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>Stream (S): {s} km/h</span>
          <input type="range" min={1} max={Math.max(1, b - 2)} value={s} onChange={(e) => setS(Number(e.target.value))} />
        </label>
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>Downstream (B + S)</span>
          <strong className="tabular">{d} km/h</strong>
        </div>
        <div className="clab-metric">
          <span>Upstream (B − S)</span>
          <strong className="tabular">{u} km/h</strong>
        </div>
        <div className="clab-metric is-accent">
          <span>Round-Trip Avg Speed</span>
          <strong className="tabular">{fmtNum(avgSpeed)} km/h</strong>
        </div>
      </div>
      <p className="clab-note">
        Notice round-trip average ({fmtNum(avgSpeed)}) is always SLOWER than still-water speed ({b}).
        Instant 1-second check: if total round-trip time = {d + u} hrs, distance d = {d} × {u} ={' '}
        <strong className="tabular">{d * u} km</strong>!
      </p>
    </div>
  );
}

function AlligationLab() {
  const [low, setLow] = useState(40);
  const [high, setHigh] = useState(60);
  const [mean, setMean] = useState(46);

  const clampedMean = Math.max(low + 1, Math.min(high - 1, mean));
  const qLow = high - clampedMean;
  const qHigh = clampedMean - low;
  const g = gcd(qLow, qHigh);

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <label className="clab-field">
          <span>Low: ₹{low}</span>
          <input type="range" min={10} max={50} step={2} value={low} onChange={(e) => setLow(Math.min(high - 4, Number(e.target.value)))} />
        </label>
        <label className="clab-field">
          <span>Mean: ₹{clampedMean}</span>
          <input type="range" min={low + 1} max={high - 1} value={clampedMean} onChange={(e) => setMean(Number(e.target.value))} />
        </label>
        <label className="clab-field">
          <span>High: ₹{high}</span>
          <input type="range" min={low + 4} max={100} step={2} value={high} onChange={(e) => setHigh(Math.max(low + 4, Number(e.target.value)))} />
        </label>
      </div>
      <div className="clab-cross-grid tabular">
        <div className="clab-node">Low<br /><strong>₹{low}</strong></div>
        <div className="clab-node is-center">Mean<br /><strong>₹{clampedMean}</strong></div>
        <div className="clab-node">High<br /><strong>₹{high}</strong></div>
        <div className="clab-node is-out">{high} − {clampedMean} = <strong>{qLow}</strong></div>
        <div className="clab-node is-ratio">Ratio = <strong>{qLow / g} : {qHigh / g}</strong></div>
        <div className="clab-node is-out">{clampedMean} − {low} = <strong>{qHigh}</strong></div>
      </div>
    </div>
  );
}

function QuadraticSignLab() {
  const presets = [
    { id: 'pp', b: '+', c: '+', r: '(− , −)', note: 'Both roots negative' },
    { id: 'mp', b: '−', c: '+', r: '(+ , +)', note: 'Both roots positive' },
    { id: 'pm', b: '+', c: '−', r: '(−big , +small)', note: 'Opposite signs (bigger is −)' },
    { id: 'mm', b: '−', c: '−', r: '(+big , −small)', note: 'Opposite signs (bigger is +)' },
  ] as const;

  const [xId, setXId] = useState<'pp' | 'mp' | 'pm' | 'mm'>('mp');
  const [yId, setYId] = useState<'pp' | 'mp' | 'pm' | 'mm'>('pp');

  const outcome = useMemo(() => {
    if ((xId === 'pm' || xId === 'mm') && (yId === 'pm' || yId === 'mm')) {
      return { verdict: 'CND (1-Second Kill!)', why: 'Both equations end with c < 0, so both have one + and one − root — they always overlap!' };
    }
    if (xId === 'mp' && yId === 'pp') {
      return { verdict: 'x > y (Zero Math!)', why: 'Every positive x root beats every negative y root.' };
    }
    if (xId === 'pp' && yId === 'mp') {
      return { verdict: 'x < y (Zero Math!)', why: 'Every negative x root is smaller than every positive y root.' };
    }
    return { verdict: 'Factor & Cross-Scale a₁, a₂', why: 'Signs overlap — find raw roots and multiply x roots by a₂, y roots by a₁.' };
  }, [xId, yId]);

  return (
    <div className="clab-body">
      <div className="clab-grid-2">
        <div>
          <span className="clab-mini-lbl">Equation I (ax² b·x c = 0)</span>
          <div className="clab-pill-row">
            {presets.map((p) => (
              <button key={p.id} type="button" className={xId === p.id ? 'is-on' : ''} onClick={() => setXId(p.id)}>
                ({p.b}, {p.c}) → {p.r}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="clab-mini-lbl">Equation II (ay² b·y c = 0)</span>
          <div className="clab-pill-row">
            {presets.map((p) => (
              <button key={p.id} type="button" className={yId === p.id ? 'is-on' : ''} onClick={() => setYId(p.id)}>
                ({p.b}, {p.c}) → {p.r}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="clab-readout">
        <div className="clab-metric is-accent">
          <span>{outcome.verdict}</span>
          <span className="clab-sub-verdict">{outcome.why}</span>
        </div>
      </div>
    </div>
  );
}

function PieConverterLab() {
  const [deg, setDeg] = useState(90);
  const pct = (deg / 360) * 100;
  const r = 46;
  const c = 2 * Math.PI * r;
  const dash = (deg / 360) * c;

  return (
    <div className="clab-body">
      <div className="clab-row-media">
        <svg width="116" height="116" viewBox="0 0 116 116" className="clab-svg" aria-label={`Pie slice ${deg} degrees`}>
          <circle cx="58" cy="58" r={r} fill="none" stroke="var(--r-border-strong)" strokeWidth="14" />
          <circle
            cx="58"
            cy="58"
            r={r}
            fill="none"
            stroke="var(--cobalt)"
            strokeWidth="14"
            strokeDasharray={`${dash} ${c}`}
            transform="rotate(-90 58 58)"
          />
          <text x="58" y="55" textAnchor="middle" fill="var(--r-ink)" fontSize="16" fontWeight="800">
            {deg}°
          </text>
          <text x="58" y="72" textAnchor="middle" fill="var(--r-muted)" fontSize="12" fontWeight="700">
            {fmtNum(pct)}%
          </text>
        </svg>
        <div style={{ flex: 1, minWidth: 200 }}>
          <label className="clab-field">
            <span>Slice angle: {deg}° (quick snaps below)</span>
            <input type="range" min={18} max={324} step={18} value={deg} onChange={(e) => setDeg(Number(e.target.value))} />
          </label>
          <div className="clab-pill-row" style={{ marginTop: 8 }}>
            {[18, 36, 54, 72, 90, 108, 144, 180].map((v) => (
              <button key={v} type="button" className={deg === v ? 'is-on' : ''} onClick={() => setDeg(v)}>
                {v}° = {fmtNum((v / 360) * 100)}%
              </button>
            ))}
          </div>
          <p className="clab-note">
            Formula: <strong>% = ° ÷ 3.6</strong> &nbsp;|&nbsp; <strong>° = % × 3.6</strong>. For ratios inside one pie, ignore the rupee total!
          </p>
        </div>
      </div>
    </div>
  );
}

function SyllogismLab() {
  const modes = [
    {
      id: 'only-few',
      label: 'Only a few A are B',
      allAB: 'FALSE (locked dot blocks All A!)',
      allBA: 'TRUE (B is totally free)',
      noAB: 'FALSE (overlap exists)',
      svg: 'only-few',
    },
    {
      id: 'only',
      label: 'Only A are B',
      allAB: 'FALSE',
      allBA: 'TRUE (All B inside A)',
      noAB: 'FALSE (plus NO C can touch B!)',
      svg: 'only',
    },
    {
      id: 'some',
      label: 'Some A are B',
      allAB: 'TRUE (possibility)',
      allBA: 'TRUE (possibility)',
      noAB: 'FALSE',
      svg: 'some',
    },
    {
      id: 'no',
      label: 'No A is B',
      allAB: 'FALSE',
      allBA: 'FALSE',
      noAB: 'TRUE (strict wall)',
      svg: 'no',
    },
  ] as const;
  const [m, setM] = useState<(typeof modes)[number]['id']>('only-few');
  const active = modes.find((x) => x.id === m) ?? modes[0];

  return (
    <div className="clab-body">
      <div className="clab-pill-row">
        {modes.map((item) => (
          <button key={item.id} type="button" className={m === item.id ? 'is-on' : ''} onClick={() => setM(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="clab-row-media">
        <svg width="200" height="110" viewBox="0 0 200 110" className="clab-svg" aria-label={active.label}>
          {active.svg === 'only-few' ? (
            <>
              <circle cx="78" cy="55" r="38" fill="rgba(37,71,255,0.12)" stroke="#2547ff" strokeWidth="2.5" />
              <circle cx="122" cy="55" r="38" fill="rgba(10,143,91,0.12)" stroke="#0a8f5b" strokeWidth="2.5" />
              <circle cx="56" cy="55" r="5" fill="#cf2a2a" />
              <line x1="51" y1="50" x2="61" y2="60" stroke="#fff" strokeWidth="1.5" />
              <text x="58" y="25" fill="var(--r-ink)" fontSize="13" fontWeight="800">A</text>
              <text x="135" y="25" fill="var(--r-ink)" fontSize="13" fontWeight="800">B</text>
              <text x="48" y="75" fill="#cf2a2a" fontSize="9" fontWeight="800">NOT B</text>
            </>
          ) : active.svg === 'only' ? (
            <>
              <circle cx="100" cy="55" r="44" fill="rgba(37,71,255,0.12)" stroke="#2547ff" strokeWidth="2.5" />
              <circle cx="100" cy="58" r="21" fill="rgba(207,42,42,0.14)" stroke="#cf2a2a" strokeWidth="3" strokeDasharray="4 2" />
              <text x="95" y="28" fill="var(--r-ink)" fontSize="13" fontWeight="800">A</text>
              <text x="95" y="63" fill="#cf2a2a" fontSize="13" fontWeight="800">B*</text>
            </>
          ) : active.svg === 'some' ? (
            <>
              <circle cx="78" cy="55" r="38" fill="rgba(37,71,255,0.12)" stroke="#2547ff" strokeWidth="2.5" />
              <circle cx="122" cy="55" r="38" fill="rgba(10,143,91,0.12)" stroke="#0a8f5b" strokeWidth="2.5" />
              <text x="64" y="59" fill="var(--r-ink)" fontSize="13" fontWeight="800">A</text>
              <text x="128" y="59" fill="var(--r-ink)" fontSize="13" fontWeight="800">B</text>
            </>
          ) : (
            <>
              <circle cx="56" cy="55" r="34" fill="rgba(37,71,255,0.12)" stroke="#2547ff" strokeWidth="2.5" />
              <circle cx="144" cy="55" r="34" fill="rgba(10,143,91,0.12)" stroke="#0a8f5b" strokeWidth="2.5" />
              <line x1="90" y1="55" x2="110" y2="55" stroke="#cf2a2a" strokeWidth="2.5" />
              <text x="96" y="47" fill="#cf2a2a" fontSize="14" fontWeight="900">×</text>
              <text x="51" y="59" fill="var(--r-ink)" fontSize="13" fontWeight="800">A</text>
              <text x="139" y="59" fill="var(--r-ink)" fontSize="13" fontWeight="800">B</text>
            </>
          )}
        </svg>
        <div className="clab-facts">
          <div><span>All A can be B?</span> <strong>{active.allAB}</strong></div>
          <div><span>All B can be A?</span> <strong>{active.allBA}</strong></div>
          <div><span>No A is B?</span> <strong>{active.noAB}</strong></div>
        </div>
      </div>
    </div>
  );
}

function SeatingLab() {
  const [facing, setFacing] = useState<'in' | 'out'>('in');
  const [seatIdx, setSeatIdx] = useState(0); // 0..7 clockwise from top
  const leftIdx = (seatIdx + (facing === 'in' ? 1 : 7)) % 8;
  const rightIdx = (seatIdx + (facing === 'in' ? 7 : 1)) % 8;
  const oppIdx = (seatIdx + 4) % 8;

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <div className="clab-seg">
          <button type="button" className={facing === 'in' ? 'is-on' : ''} onClick={() => setFacing('in')}>
            Facing CENTER (Inward)
          </button>
          <button type="button" className={facing === 'out' ? 'is-on' : ''} onClick={() => setFacing('out')}>
            Facing OUTWARD
          </button>
        </div>
        <button type="button" className="clab-reset" onClick={() => setSeatIdx((i) => (i + 1) % 8)}>
          Move anchor seat → #{((seatIdx + 1) % 8) + 1}
        </button>
      </div>
      <div className="clab-row-media">
        <svg width="160" height="160" viewBox="0 0 160 160" className="clab-svg" aria-label="Circular seating">
          <circle cx="80" cy="80" r="54" fill="none" stroke="var(--r-border-strong)" strokeWidth="2" strokeDasharray="4 4" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const ang = ((i * 45 - 90) * Math.PI) / 180;
            const cx = 80 + 54 * Math.cos(ang);
            const cy = 80 + 54 * Math.sin(ang);
            const fill =
              i === seatIdx
                ? '#2547ff'
                : i === leftIdx
                ? '#0a8f5b'
                : i === rightIdx
                ? '#b45309'
                : i === oppIdx
                ? '#cf2a2a'
                : 'var(--r-surface)';
            const txtColor = i === seatIdx || i === leftIdx || i === rightIdx || i === oppIdx ? '#fff' : 'var(--r-ink)';
            return (
              <g key={i} style={{ cursor: 'pointer' }} onClick={() => setSeatIdx(i)}>
                <circle cx={cx} cy={cy} r="14" fill={fill} stroke="var(--r-border-strong)" strokeWidth="1.5" />
                <text x={cx} y={cy + 4} textAnchor="middle" fill={txtColor} fontSize="11" fontWeight="800">
                  {i + 1}
                </text>
              </g>
            );
          })}
          <text x="80" y="84" textAnchor="middle" fill="var(--r-dim)" fontSize="10" fontWeight="800">
            {facing === 'in' ? 'INWARD' : 'OUTWARD'}
          </text>
        </svg>
        <div className="clab-facts">
          <div><span style={{ color: '#2547ff' }}>● Anchor Seat</span> <strong>#{seatIdx + 1}</strong></div>
          <div><span style={{ color: '#0a8f5b' }}>● 1st LEFT</span> <strong>#{leftIdx + 1} ({facing === 'in' ? 'CW' : 'ACW'})</strong></div>
          <div><span style={{ color: '#b45309' }}>● 1st RIGHT</span> <strong>#{rightIdx + 1} ({facing === 'in' ? 'ACW' : 'CW'})</strong></div>
          <div><span style={{ color: '#cf2a2a' }}>● Opposite (8÷2)</span> <strong>#{oppIdx + 1}</strong></div>
        </div>
      </div>
    </div>
  );
}

function DirectionLab() {
  const [n, setN] = useState(10);
  const [s, setS] = useState(2);
  const [e, setE] = useState(6);
  const [w, setW] = useState(0);

  const dy = n - s;
  const dx = e - w;
  const dist = Math.hypot(dx, dy);
  const dirLabel =
    dx === 0 && dy === 0
      ? 'At Start'
      : `${dy > 0 ? 'North' : dy < 0 ? 'South' : ''}${dy !== 0 && dx !== 0 ? '-' : ''}${dx > 0 ? 'East' : dx < 0 ? 'West' : ''}`;

  return (
    <div className="clab-body">
      <div className="clab-grid-2">
        <label className="clab-field">
          <span>North: {n}m · South: {s}m</span>
          <div className="clab-pair-sliders">
            <input type="range" min={0} max={20} value={n} onChange={(e) => setN(Number(e.target.value))} />
            <input type="range" min={0} max={20} value={s} onChange={(e) => setS(Number(e.target.value))} />
          </div>
        </label>
        <label className="clab-field">
          <span>East: {e}m · West: {w}m</span>
          <div className="clab-pair-sliders">
            <input type="range" min={0} max={20} value={e} onChange={(e) => setE(Number(e.target.value))} />
            <input type="range" min={0} max={20} value={w} onChange={(e) => setW(Number(e.target.value))} />
          </div>
        </label>
      </div>
      <div className="clab-readout">
        <div className="clab-metric">
          <span>Net (E−W , N−S)</span>
          <strong className="tabular">({dx} , {dy})</strong>
        </div>
        <div className="clab-metric is-accent">
          <span>Shortest Distance &amp; Dir</span>
          <strong className="tabular">{fmtNum(dist)}m · {dirLabel}</strong>
        </div>
      </div>
    </div>
  );
}

function ClocksLab() {
  const [h, setH] = useState(8);
  const [m, setM] = useState(20);
  const raw = Math.abs(30 * (h % 12) - 5.5 * m);
  const angle = raw > 180 ? 360 - raw : raw;
  const hDeg = (h % 12) * 30 + m * 0.5;
  const mDeg = m * 6;
  const hx = 60 + 28 * Math.sin((hDeg * Math.PI) / 180);
  const hy = 60 - 28 * Math.cos((hDeg * Math.PI) / 180);
  const mx = 60 + 42 * Math.sin((mDeg * Math.PI) / 180);
  const my = 60 - 42 * Math.cos((mDeg * Math.PI) / 180);

  return (
    <div className="clab-body">
      <div className="clab-row-media">
        <svg width="120" height="120" viewBox="0 0 120 120" className="clab-svg" aria-label={`Clock ${h}:${String(m).padStart(2, '0')}`}>
          <circle cx="60" cy="60" r="50" fill="var(--r-surface)" stroke="var(--r-border-strong)" strokeWidth="3" />
          <line x1="60" y1="60" x2={hx} y2={hy} stroke="var(--r-ink)" strokeWidth="4" strokeLinecap="round" />
          <line x1="60" y1="60" x2={mx} y2={my} stroke="#2547ff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="60" cy="60" r="3.5" fill="#cf2a2a" />
          <text x="60" y="21" textAnchor="middle" fill="var(--r-dim)" fontSize="9" fontWeight="800">12</text>
          <text x="101" y="63" textAnchor="middle" fill="var(--r-dim)" fontSize="9" fontWeight="800">3</text>
          <text x="60" y="105" textAnchor="middle" fill="var(--r-dim)" fontSize="9" fontWeight="800">6</text>
          <text x="19" y="63" textAnchor="middle" fill="var(--r-dim)" fontSize="9" fontWeight="800">9</text>
        </svg>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div className="clab-controls">
            <label className="clab-field">
              <span>Hour: {h}</span>
              <input type="range" min={1} max={12} value={h} onChange={(e) => setH(Number(e.target.value))} />
            </label>
            <label className="clab-field">
              <span>Minute: {String(m).padStart(2, '0')}</span>
              <input type="range" min={0} max={55} step={5} value={m} onChange={(e) => setM(Number(e.target.value))} />
            </label>
          </div>
          <div className="clab-readout" style={{ marginTop: 10 }}>
            <div className="clab-metric is-accent">
              <span>|30({h % 12}) − 5.5({m})|</span>
              <strong className="tabular">{fmtNum(angle)}° {raw > 180 ? '(reflex adjusted)' : ''}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CubeCutsLab() {
  const [n, setN] = useState(4);
  const f3 = 8;
  const f2 = 12 * Math.max(0, n - 2);
  const f1 = 6 * Math.max(0, n - 2) ** 2;
  const f0 = Math.max(0, n - 2) ** 3;
  const cuts = 3 * (n - 1);

  return (
    <div className="clab-body">
      <div className="clab-controls">
        <label className="clab-field">
          <span>Side splits (n): {n} × {n} × {n} = {n ** 3} small cubes ({cuts} cuts)</span>
          <input type="range" min={2} max={7} value={n} onChange={(e) => setN(Number(e.target.value))} />
        </label>
      </div>
      <div className="clab-pascal-row tabular">
        <div className="clab-pascal-tile"><small>3-face (Corners)</small><strong>{f3}</strong></div>
        <div className="clab-pascal-tile"><small>2-face (Edges)</small><strong>{f2}</strong></div>
        <div className="clab-pascal-tile"><small>1-face (Faces)</small><strong>{f1}</strong></div>
        <div className="clab-pascal-tile"><small>0-face (Inner)</small><strong>{f0}</strong></div>
      </div>
      <p className="clab-note tabular">
        Sanity sum: {f3} + {f2} + {f1} + {f0} = <strong>{f3 + f2 + f1 + f0}</strong> (= {n}³ ✓)
      </p>
    </div>
  );
}

export function ConceptInteractiveLab({ chapterId }: Props) {
  const [resetKey, setResetKey] = useState(0);

  if (!WEB_LAB_CHAPTER_IDS.has(chapterId)) return null;

  const renderLab = () => {
    switch (chapterId) {
      case 'q-ab-successive':
        return <AbRuleLab key={resetKey} />;
      case 'q-averages-deviation':
        return <JsmAverageLab key={resetKey} />;
      case 'q-si-ci':
        return <SiCiPascalLab key={resetKey} />;
      case 'q-profit-loss':
        return <ProfitLossLab key={resetKey} />;
      case 'q-time-work-pipes':
        return <WorkLcmLab key={resetKey} />;
      case 'q-boats-streams':
        return <BoatsLab key={resetKey} />;
      case 'q-mixtures-alligation':
        return <AlligationLab key={resetKey} />;
      case 'q-quadratic':
        return <QuadraticSignLab key={resetKey} />;
      case 'q-data-interpretation':
        return <PieConverterLab key={resetKey} />;
      case 'r-syllogism':
        return <SyllogismLab key={resetKey} />;
      case 'r-seating-puzzles':
        return <SeatingLab key={resetKey} />;
      case 'r-direction-sense':
        return <DirectionLab key={resetKey} />;
      case 'r-clocks-calendars':
        return <ClocksLab key={resetKey} />;
      case 'r-nonverbal-cubes-venn':
        return <CubeCutsLab key={resetKey} />;
      default:
        return null;
    }
  };

  return (
    <section className="clab-card" aria-label="Interactive concept lab">
      <div className="clab-head">
        <div className="clab-head-title">
          <FlaskConical size={16} />
          <h3>Try It Live — Interactive Formula Lab</h3>
        </div>
        <button
          type="button"
          className="clab-reset"
          onClick={() => setResetKey((k) => k + 1)}
          title="Reset default values"
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>
      {renderLab()}
    </section>
  );
}
