(function () {
  'use strict';

  /* ---------- Verified Data from Repository ---------- */
  const TRACKS = {
    'rbi-grade-a': {
      label: 'RBI Grade A',
      subtitle: 'Paper 1 Quant & DI (50 Qs/45m) + Reasoning (50 Qs/45m) • −⅓ negative',
      penalty: '−⅓ negative',
      cutoffPct: 78,
      accent: '#D49400',
      gamePlan:
        '45m Quant + 45m Reasoning: Clear Speed/Quadratic/Syllogism first, skip ego traps at −⅓ penalty.',
      priorities: [
        { name: 'DI, Pie Chart & Ratios', tag: 'High Weight' },
        { name: 'DS & Q1 vs Q2 Logic', tag: 'Differentiator' },
        { name: 'Approximation & BODMAS', tag: 'Speed' },
        { name: 'Number Series & Quadratic', tag: 'Core' },
        { name: 'Bank PO Arithmetic Traps', tag: 'Applied' },
        { name: 'Banking Reasoning Rules', tag: 'Accuracy' },
      ],
    },
    'sbi-po-pre': {
      label: 'SBI PO Prelims',
      subtitle: '20m Quant + 20m Reasoning: DI, Series, Quadratic, Arithmetic & Puzzles • −¼',
      penalty: '−¼ negative',
      cutoffPct: 80,
      accent: '#133E73',
      gamePlan:
        'Kaushik Sir 20m Plan: Speed Math (5–7m) → Easy DI (7–8m) → Easy Arithmetic (5–6m) • 30s skip cap.',
      priorities: [
        { name: 'Number Series Radar', tag: '5 Qs' },
        { name: 'Quadratic Sign-Method', tag: '45 Secs' },
        { name: 'DI & Base Comparison', tag: '7–8m' },
        { name: 'Approximation Blitz', tag: '5 Qs' },
        { name: 'Bank Arithmetic & P&L', tag: 'Selective' },
        { name: 'Inequalities & Syllogism', tag: '10+ Qs' },
      ],
    },
    'sbi-po-mains': {
      label: 'SBI PO Mains',
      subtitle: 'DS, Q1 vs Q2, Variable Algebra, Missing/Caselet DI & Analytical Reasoning • −¼',
      penalty: '−¼ negative',
      cutoffPct: 68,
      accent: '#0E9F6E',
      gamePlan:
        'Mains Selection > Speed: Target 12–15 high-ROI Qs (DS, Q1/Q2, logical DI, Input-Output) with high accuracy.',
      priorities: [
        { name: '2/3-Statement Data Suff.', tag: 'High ROI' },
        { name: 'Missing & Caselet DI', tag: 'Backbone' },
        { name: 'Input-Output & Crit. Reas.', tag: 'Analytical' },
        { name: 'Variable Arithmetic Traps', tag: 'Deep' },
        { name: 'Quadratic & Series Twists', tag: 'Algebra' },
        { name: 'SI/CI & Profit-Loss Sets', tag: 'Linked Qs' },
      ],
    },
  };

  const DRILL_QUESTIONS = [
    {
      topic: 'Quadratic',
      subtopic: 'SBI PO Mains',
      sectionLabel: 'Equations',
      kind: 'equations',
      items: [
        { badge: 'Eq I', main: 'x² − 7x + t = 0', note: 'roots p, q' },
        { badge: 'Eq II', main: 'y² − 4y + (t − 9) = 0', note: 'roots p, q − p' },
      ],
      promptHtml: 'Find (t − 8)<sup>q</sup>.',
      options: ['256', '64', '81', '16'],
      correct: '256',
      explanation:
        'Sum of Eq II roots: p + (q − p) = q = 4. Sum of Eq I roots: p + q = 7 ⇒ p = 3, so t = p × q = 12. Therefore (12 − 8)⁴ = 4⁴ = 256.',
      trap: 'Trap diagnostic: quadratic_root_relation — Notice p cancels directly in Eq II’s sum of roots.',
    },
    {
      topic: 'DS & Q1/Q2',
      subtopic: 'Data Suff.',
      sectionLabel: 'Statements',
      kind: 'statements',
      items: [
        { badge: 'I', main: 'x² = 25' },
        { badge: 'II', main: 'x³ = −125' },
      ],
      promptHtml: 'What is the value of integer x?',
      options: [
        'Only II is sufficient',
        'Only I is sufficient',
        'Both I & II needed',
        'Either I or II',
      ],
      correct: 'Only II is sufficient',
      explanation:
        'Statement I gives two possible values (x = +5 or −5), so it is NOT a single fixed answer. Statement II gives only one value (x = −5), because (−5)³ = −125.',
      trap: 'Trap diagnostic: ds_non_unique_trap — Even powers yield ± roots without a sign constraint.',
    },
    {
      topic: 'DS & Q1/Q2',
      subtopic: 'Qty I vs II',
      sectionLabel: 'Compare Both Quantities',
      kind: 'quantities',
      items: [
        { badge: 'Quantity I', main: 'x²' },
        { badge: 'Quantity II', main: 'x³' },
      ],
      promptHtml: 'For any real x ≠ 0, compare Quantity I and Quantity II.',
      options: ['CND (Cannot be determined)', 'Q1 > Q2', 'Q1 < Q2', 'Q1 ≥ Q2'],
      correct: 'CND (Cannot be determined)',
      explanation:
        'Test a fraction first: if x = 0.5, Q1 = 0.25 and Q2 = 0.125 (Q1 > Q2). Test x = 2: Q1 = 4 and Q2 = 8 (Q1 < Q2). The winner flips, so it is CND.',
      trap: 'Trap diagnostic: qty_compare_sign_trap — Picking only x = 2 misses fraction and negative cases.',
    },
    {
      topic: 'DS & Q1/Q2',
      subtopic: 'Data Suff.',
      sectionLabel: 'Statements',
      kind: 'statements',
      items: [
        { badge: 'I', main: 'CP : SP = 4 : 5' },
        { badge: 'II', main: 'Actual profit is ₹200' },
      ],
      promptHtml: 'Find the profit percentage.',
      options: [
        'Only I is sufficient',
        'Only II is sufficient',
        'Both I & II needed',
        'Either I or II',
      ],
      correct: 'Only I is sufficient',
      explanation:
        'Profit % depends solely on the CP : SP ratio — you never need the rupee profit! From I, Profit % = (1 ÷ 4) × 100 = 25%.',
      trap: 'Trap diagnostic: ds_non_unique_trap — Avoid combining statements when ratio alone solves %.',
    },
    {
      topic: 'DS & Q1/Q2',
      subtopic: 'Mains Reas.',
      contextLabel: 'Given Relation Codes',
      codeChips: [
        { lhs: 'A + B', rhs: 'A is father of B' },
        { lhs: 'B × C', rhs: 'B is sister of C' },
      ],
      promptHtml: 'How is C related to A?',
      options: ['Cannot be determined (gender)', 'Son', 'Daughter', 'Brother'],
      correct: 'Cannot be determined (gender)',
      explanation:
        'A is father of B, and B is sister of C, so C is also A’s child — but C’s gender is never stated. C could be son or daughter.',
      trap: 'Trap diagnostic: coded_blood_gender_trap — Last person in a coded chain often hides unknown gender.',
    },
  ];

  const PIE_SLICES = [
    { label: 'MSME', angle: 108, pct: 30, value: '₹1,200 Cr', color: '#133E73' },
    { label: 'Housing', angle: 90, pct: 25, value: '₹1,000 Cr', color: '#D49400' },
    { label: 'Agri', angle: 72, pct: 20, value: '₹800 Cr', color: '#0E9F6E' },
    { label: 'Infra', angle: 54, pct: 15, value: '₹600 Cr', color: '#3B82F6' },
    { label: 'Edu', angle: 36, pct: 10, value: '₹400 Cr', color: '#64748B' },
  ];

  const CHAPTERS = [
    { subject: 'quant', title: 'Simplification, VBODMAS & Digital Sum' },
    { subject: 'quant', title: 'Approximation & Smart Rounding' },
    { subject: 'quant', title: 'Percentages, Base Split & Reciprocal Fractions' },
    { subject: 'quant', title: 'Squares, Cubes & Principal Roots' },
    { subject: 'quant', title: 'Number System, Divisibility & Bounds' },
    { subject: 'quant', title: 'HCF, LCM & Prime Tables (13 to 47)' },
    { subject: 'quant', title: 'Number Series: Missing, Wrong & 3-Qty' },
    { subject: 'quant', title: 'Quadratic Equations & Sign Shortcuts' },
    { subject: 'quant', title: 'Data Sufficiency (2 & 3 Statements)' },
    { subject: 'quant', title: 'Quantity I vs Quantity II (Q1 vs Q2)' },
    { subject: 'quant', title: 'Ratio, Proportion & Cross-Multiplication' },
    { subject: 'quant', title: 'Averages & Deviation (Shifting) Method' },
    { subject: 'quant', title: 'Profit, Loss, Markup & Discounts' },
    { subject: 'quant', title: 'Simple & Compound Interest (SI & CI)' },
    { subject: 'quant', title: 'AB Rule (Constant Product) & Successive %' },
    { subject: 'quant', title: 'Time & Work, Pipes & MDH Rule' },
    { subject: 'quant', title: 'Time, Speed, Distance & Trains' },
    { subject: 'quant', title: 'Boats & Streams' },
    { subject: 'quant', title: 'Ages & Partnership' },
    { subject: 'quant', title: 'Mixtures, Alligation & Replacement' },
    { subject: 'quant', title: 'Permutation, Combination & Probability' },
    { subject: 'quant', title: 'Data Interpretation & Banking Ratios' },
    { subject: 'quant', title: 'Mensuration 2D & 3D (Complete Formulas)' },
    { subject: 'quant', title: 'Geometry, Trigonometry, AP/GP & Surds' },
    { subject: 'reasoning', title: 'Syllogism, "Only a Few" & Reverse' },
    { subject: 'reasoning', title: 'Inequalities, Bridges & Coded Signs' },
    { subject: 'reasoning', title: 'Blood Relations & Coded Family Chains' },
    { subject: 'reasoning', title: 'Direction Sense, Coded Grids & Shadows' },
    { subject: 'reasoning', title: 'Coding–Decoding, Alphabet & Digit Ops' },
    { subject: 'reasoning', title: 'Word Formation & Order / Ranking' },
    { subject: 'reasoning', title: 'Seating Arrangement & Puzzles Strategy' },
    { subject: 'reasoning', title: 'Machine Input–Output & Reasoning DS' },
    { subject: 'reasoning', title: 'Critical Reasoning (Mains Scoring Goldmine)' },
    { subject: 'reasoning', title: 'Alphanumeric Series, Analogy & Odd One Out' },
    { subject: 'reasoning', title: 'Clocks, Calendars & Odd Days' },
    { subject: 'reasoning', title: 'Non-Verbal: Dice, Cubes, Venn & Counting' },
  ];

  const FLIP_CARDS = [
    {
      cat: 'Quadratic Sign Table',
      front: 'Both constants negative (c₁ < 0 and c₂ < 0)',
      answer: 'Instant CND — both equations hold one (+) and one (−) root, so they always cross.',
    },
    {
      cat: 'DI & Pie Chart',
      front: 'A is +25% MORE than B → B is what % LESS than A?',
      answer: '25 ÷ 125 = 20% less. General AB rule: x ÷ (100 + x) × 100.',
    },
    {
      cat: 'Mixture Replacement',
      front: 'Replace x litres from volume V, n times',
      answer: 'Remaining = V × (1 − x/V)ⁿ. Example: 40L, swap 4L twice → 40 × 0.81 = 32.4L.',
    },
    {
      cat: 'Syllogism Trap',
      front: '"Only a few A are B" means…',
      answer: 'SOME A are B  +  SOME A are NOT B. ("All B can be A" stays TRUE.)',
    },
    {
      cat: 'Approximation',
      front: 'Swap % trick: 16% of 25',
      answer: '25% of 16 = 4. Always test B% of A for awkward percentages.',
    },
    {
      cat: 'Quadratic Root Trap',
      front: 'x² = 16  vs  y = √16',
      answer: 'x = ±4, while √16 = +4 only (principal root)  →  x ≤ y.',
    },
  ];

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Exam Track Switcher ---------- */
  const trackTabs = document.querySelectorAll('.track-tab');
  const trackLabel = document.getElementById('trackLabel');
  const trackPenalty = document.getElementById('trackPenalty');
  const trackSubtitle = document.getElementById('trackSubtitle');
  const trackCutoffText = document.getElementById('trackCutoffText');
  const trackCutoffBar = document.getElementById('trackCutoffBar');
  const trackGamePlan = document.getElementById('trackGamePlan');
  const trackPriorityList = document.getElementById('trackPriorityList');

  function renderTrack(key) {
    const t = TRACKS[key];
    if (!t) return;
    trackTabs.forEach((btn) => {
      const active = btn.dataset.track === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    trackLabel.textContent = t.label;
    trackPenalty.textContent = t.penalty;
    trackSubtitle.textContent = t.subtitle;
    trackCutoffText.textContent = `${t.cutoffPct}%`;
    trackCutoffBar.style.width = `${t.cutoffPct}%`;
    trackCutoffBar.style.backgroundColor = t.accent;
    trackGamePlan.textContent = t.gamePlan;
    trackPriorityList.innerHTML = t.priorities
      .map(
        (p, idx) =>
          `<li><span class="p-left"><span class="p-num">${idx + 1}</span><span>${p.name}</span></span><span class="p-tag">${p.tag}</span></li>`
      )
      .join('');
  }

  trackTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderTrack(btn.dataset.track));
  });
  renderTrack('rbi-grade-a');

  /* ---------- Live Micro-Drill ---------- */
  let drillIdx = 0;
  let drillAnswered = 0;
  let drillCorrect = 0;
  let drillLocked = false;
  let timerStart = 0;
  let timerHandle = null;

  const drillTopic = document.getElementById('drillTopic');
  const drillSubtopic = document.getElementById('drillSubtopic');
  const drillTimer = document.getElementById('drillTimer');
  const drillProgress = document.getElementById('drillProgress');
  const drillContext = document.getElementById('drillContext');
  const drillPrompt = document.getElementById('drillPrompt');
  const drillStructured = document.getElementById('drillStructured');
  const drillOptions = document.getElementById('drillOptions');
  const drillFeedback = document.getElementById('drillFeedback');
  const feedbackVerdict = document.getElementById('feedbackVerdict');
  const feedbackTime = document.getElementById('feedbackTime');
  const feedbackExplain = document.getElementById('feedbackExplain');
  const feedbackTrap = document.getElementById('feedbackTrap');
  const drillScore = document.getElementById('drillScore');
  const drillNextBtn = document.getElementById('drillNextBtn');
  const drillResetBtn = document.getElementById('drillResetBtn');

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startTimer() {
    stopTimer();
    timerStart = performance.now();
    drillTimer.textContent = '0.0s';
    timerHandle = setInterval(() => {
      const elapsed = (performance.now() - timerStart) / 1000;
      drillTimer.textContent = `${elapsed.toFixed(1)}s`;
    }, 100);
  }

  function renderScore() {
    drillScore.textContent = `Score: ${drillCorrect} / ${drillAnswered} answered`;
  }

  function renderDrillQuestion() {
    const q = DRILL_QUESTIONS[drillIdx];
    drillLocked = false;
    drillTopic.textContent = q.topic;
    drillSubtopic.textContent = q.subtopic;
    drillProgress.textContent = `${drillIdx + 1} / ${DRILL_QUESTIONS.length}`;

    if (drillContext) {
      if (q.codeChips && q.codeChips.length > 0) {
        drillContext.hidden = false;
        drillContext.innerHTML = `<span class="drill-context-label">${q.contextLabel || 'Code Key'}</span><div class="drill-code-chips">${q.codeChips
          .map(
            (c) =>
              `<span class="drill-code-chip"><strong>${c.lhs}</strong><span class="arrow">→</span><span>${c.rhs}</span></span>`
          )
          .join('')}</div>`;
      } else {
        drillContext.hidden = true;
        drillContext.innerHTML = '';
      }
    }

    drillPrompt.innerHTML = q.promptHtml;

    if (drillStructured) {
      if (q.items && q.items.length > 0) {
        drillStructured.hidden = false;
        const head = q.sectionLabel
          ? `<span class="drill-section-lbl">${q.sectionLabel}</span>`
          : '';
        if (q.kind === 'quantities') {
          drillStructured.innerHTML = `${head}<div class="drill-qty-grid">${q.items
            .map(
              (item, idx) =>
                `<div class="drill-qty-card ${idx === 1 ? 'is-q2' : ''}"><div class="drill-qty-head">${item.badge}</div><div class="drill-qty-val">${item.main}</div></div>`
            )
            .join('')}</div>`;
        } else {
          const isStmt = q.kind === 'statements';
          drillStructured.innerHTML = `${head}<div class="drill-row-box">${q.items
            .map(
              (item) =>
                `<div class="drill-item-row ${isStmt ? 'is-statement' : ''}"><span class="drill-item-badge">${item.badge}</span><span class="drill-item-main">${item.main}</span>${
                  item.note ? `<span class="drill-item-note">${item.note}</span>` : ''
                }</div>`
            )
            .join('')}</div>`;
        }
      } else {
        drillStructured.hidden = true;
        drillStructured.innerHTML = '';
      }
    }

    drillFeedback.hidden = true;
    drillFeedback.className = 'drill-feedback';
    drillNextBtn.hidden = true;
    drillNextBtn.textContent =
      drillIdx === DRILL_QUESTIONS.length - 1 ? 'Play Again' : 'Next Question →';

    const letters = ['A', 'B', 'C', 'D'];
    drillOptions.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => handleAnswer(btn, opt));
      drillOptions.appendChild(btn);
    });

    startTimer();
  }

  function handleAnswer(clickedBtn, chosen) {
    if (drillLocked) return;
    drillLocked = true;
    stopTimer();
    const elapsedSec = ((performance.now() - timerStart) / 1000).toFixed(1);
    drillTimer.textContent = `${elapsedSec}s`;

    const q = DRILL_QUESTIONS[drillIdx];
    const isCorrect = chosen === q.correct;
    drillAnswered += 1;
    if (isCorrect) drillCorrect += 1;
    renderScore();

    drillOptions.querySelectorAll('.option-btn').forEach((btn) => {
      btn.disabled = true;
      const text = btn.querySelector('span:last-child').textContent;
      if (text === q.correct) btn.classList.add('is-correct');
      else if (btn === clickedBtn && !isCorrect) btn.classList.add('is-wrong');
    });

    drillFeedback.hidden = false;
    drillFeedback.className = `drill-feedback ${isCorrect ? 'state-correct' : 'state-wrong'}`;
    feedbackVerdict.textContent = isCorrect ? 'Correct — clean solve.' : 'Trap triggered.';
    feedbackTime.textContent = `${elapsedSec}s`;
    feedbackExplain.textContent = q.explanation;
    if (!isCorrect && q.trap) {
      feedbackTrap.hidden = false;
      feedbackTrap.textContent = q.trap;
    } else {
      feedbackTrap.hidden = true;
    }
    drillNextBtn.hidden = false;
  }

  drillNextBtn.addEventListener('click', () => {
    if (drillIdx === DRILL_QUESTIONS.length - 1) {
      drillIdx = 0;
      drillAnswered = 0;
      drillCorrect = 0;
      renderScore();
    } else {
      drillIdx += 1;
    }
    renderDrillQuestion();
  });

  drillResetBtn.addEventListener('click', () => {
    drillIdx = 0;
    drillAnswered = 0;
    drillCorrect = 0;
    renderScore();
    renderDrillQuestion();
  });

  renderDrillQuestion();

  /* ---------- Interactive DI Pie Chart ---------- */
  const pieSvg = document.getElementById('diPieSvg');
  const diLegend = document.getElementById('diLegend');
  const diDot = document.getElementById('diDot');
  const diName = document.getElementById('diName');
  const diValue = document.getElementById('diValue');
  const diMath = document.getElementById('diMath');
  let selectedSlice = 0;

  function polar(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function slicePath(cx, cy, r, startDeg, endDeg) {
    const [x1, y1] = polar(cx, cy, r, startDeg);
    const [x2, y2] = polar(cx, cy, r, endDeg);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  }

  function selectSlice(idx) {
    selectedSlice = idx;
    const s = PIE_SLICES[idx];
    diDot.style.backgroundColor = s.color;
    diName.textContent = s.label;
    diValue.textContent = s.value;
    diMath.textContent = `${s.angle}° ÷ 3.6 = ${s.pct}%`;
    pieSvg.querySelectorAll('.di-slice').forEach((el, i) => {
      el.classList.toggle('is-selected', i === idx);
      el.style.opacity = i === idx ? '1' : '0.78';
    });
    diLegend.querySelectorAll('.di-chip').forEach((el, i) => {
      el.classList.toggle('is-selected', i === idx);
      el.setAttribute('aria-pressed', String(i === idx));
    });
  }

  if (pieSvg && diLegend) {
    let cursor = 0;
    const ns = 'http://www.w3.org/2000/svg';
    PIE_SLICES.forEach((s, idx) => {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', slicePath(120, 120, 96, cursor, cursor + s.angle));
      path.setAttribute('fill', s.color);
      path.setAttribute('class', 'di-slice');
      path.setAttribute('tabindex', '0');
      path.setAttribute('role', 'button');
      path.setAttribute('aria-label', `${s.label}: ${s.angle} degrees, ${s.pct}%, ${s.value}`);
      path.addEventListener('mouseenter', () => selectSlice(idx));
      path.addEventListener('click', () => selectSlice(idx));
      path.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectSlice(idx);
        }
      });
      pieSvg.appendChild(path);

      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'di-chip';
      chip.innerHTML = `<span class="di-chip-swatch" style="background:${s.color}"></span><span>${s.label} ${s.angle}°</span>`;
      chip.addEventListener('click', () => selectSlice(idx));
      diLegend.appendChild(chip);

      cursor += s.angle;
    });

    const hole = document.createElementNS(ns, 'circle');
    hole.setAttribute('cx', '120');
    hole.setAttribute('cy', '120');
    hole.setAttribute('r', '42');
    hole.setAttribute('fill', '#FFFFFF');
    pieSvg.appendChild(hole);

    const centerLbl = document.createElementNS(ns, 'text');
    centerLbl.setAttribute('x', '120');
    centerLbl.setAttribute('y', '117');
    centerLbl.setAttribute('text-anchor', 'middle');
    centerLbl.setAttribute('fill', '#0B2545');
    centerLbl.setAttribute('font-size', '12');
    centerLbl.setAttribute('font-weight', '800');
    centerLbl.textContent = '₹4,000 Cr';
    pieSvg.appendChild(centerLbl);

    const centerSub = document.createElementNS(ns, 'text');
    centerSub.setAttribute('x', '120');
    centerSub.setAttribute('y', '133');
    centerSub.setAttribute('text-anchor', 'middle');
    centerSub.setAttribute('fill', '#64748B');
    centerSub.setAttribute('font-size', '10');
    centerSub.setAttribute('font-weight', '600');
    centerSub.textContent = '360° = 100%';
    pieSvg.appendChild(centerSub);

    selectSlice(selectedSlice);
  }

  /* ---------- Concepts Handbook Index ---------- */
  const chapterIndex = document.getElementById('chapterIndex');
  const chapterEmpty = document.getElementById('chapterEmpty');
  const chapterSearch = document.getElementById('chapterSearch');
  const filterPills = document.querySelectorAll('.filter-pill');
  let activeSubject = 'all';

  function renderChapters() {
    const q = (chapterSearch.value || '').trim().toLowerCase();
    const filtered = CHAPTERS.filter((c) => {
      const matchSubj = activeSubject === 'all' || c.subject === activeSubject;
      const matchText = !q || c.title.toLowerCase().includes(q) || c.subject.includes(q);
      return matchSubj && matchText;
    });

    if (filtered.length === 0) {
      chapterIndex.innerHTML = '';
      chapterEmpty.hidden = false;
      return;
    }

    chapterEmpty.hidden = true;
    chapterIndex.innerHTML = filtered
      .map((c) => {
        const idx = CHAPTERS.indexOf(c) + 1;
        const num = String(idx).padStart(2, '0');
        const tagClass = c.subject === 'quant' ? 'tag-quant' : 'tag-reasoning';
        const tagLabel = c.subject === 'quant' ? 'Quant' : 'Reas.';
        return `<li class="chapter-item"><span class="chapter-num tabular">${num}</span><span class="chapter-name">${c.title}</span><span class="chapter-tag ${tagClass}">${tagLabel}</span></li>`;
      })
      .join('');
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeSubject = pill.dataset.subject;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      renderChapters();
    });
  });

  chapterSearch.addEventListener('input', renderChapters);
  renderChapters();

  /* ---------- Interactive Rule Flip Cards ---------- */
  const flipGrid = document.getElementById('flipGrid');
  if (flipGrid) {
    FLIP_CARDS.forEach((card) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flip-card';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
        <span class="flip-inner">
          <span class="flip-face flip-front">
            <span class="flip-cat">${card.cat}</span>
            <span class="flip-prompt">${card.front}</span>
            <span class="flip-hint">Click to reveal shortcut →</span>
          </span>
          <span class="flip-face flip-back">
            <span class="flip-cat">${card.cat}</span>
            <span class="flip-answer">${card.answer}</span>
            <span class="flip-hint">Click to flip back</span>
          </span>
        </span>
      `;
      btn.addEventListener('click', () => {
        const flipped = btn.classList.toggle('is-flipped');
        btn.setAttribute('aria-pressed', String(flipped));
      });
      flipGrid.appendChild(btn);
    });
  }

  /* ---------- Subtle Reveal Animation ---------- */
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('is-pending');
      }
      io.observe(el);
    });
  }
})();
