(function () {
  'use strict';

  /* ---------- Verified Data from Repository ---------- */
  const TRACKS = {
    'rbi-grade-a': {
      label: 'RBI Grade A',
      penalty: '−⅓ negative marking',
      cutoffPct: 78,
      gamePlan:
        '45m Quant + 45m Reasoning: Clear Speed, Quadratic & Syllogism first — skip ego traps at −⅓ penalty.',
      priorities: [
        { name: 'DI, Pie Chart & Ratios', tag: 'High Weight' },
        { name: 'DS & Q1 vs Q2 Logic', tag: 'Differentiator' },
        { name: 'Approximation & BODMAS', tag: 'Speed' },
        { name: 'Number Series & Quadratic', tag: 'Core' },
        { name: 'Bank PO Arithmetic Traps', tag: 'Applied' },
      ],
    },
    'sbi-po-pre': {
      label: 'SBI PO Prelims',
      penalty: '−¼ negative marking',
      cutoffPct: 80,
      gamePlan:
        '20m Quant Plan: Speed Math (5–7m) → Easy DI (7–8m) → Easy Arithmetic (5–6m) with a hard 30s skip cap.',
      priorities: [
        { name: 'Number Series Radar', tag: '5 Qs' },
        { name: 'Quadratic Sign-Method', tag: '45 Secs' },
        { name: 'DI & Base Comparison', tag: '7–8m' },
        { name: 'Approximation Blitz', tag: '5 Qs' },
        { name: 'Inequalities & Syllogism', tag: '10+ Qs' },
      ],
    },
    'sbi-po-mains': {
      label: 'SBI PO Mains',
      penalty: '−¼ negative marking',
      cutoffPct: 68,
      gamePlan:
        'Selection beats raw speed: pick 12–15 high-ROI questions across DS, Q1/Q2, logical DI & Input-Output.',
      priorities: [
        { name: '2/3-Statement Data Suff.', tag: 'High ROI' },
        { name: 'Missing & Caselet DI', tag: 'Backbone' },
        { name: 'Input-Output & Crit. Reas.', tag: 'Analytical' },
        { name: 'Variable Arithmetic Traps', tag: 'Deep' },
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
        'Eq II sum of roots: p + (q − p) = q = 4. Eq I sum: p + q = 7 ⇒ p = 3, so t = p × q = 12. Thus (12 − 8)⁴ = 4⁴ = 256.',
      trap: 'quadratic_root_relation · p cancels directly in Eq II’s sum of roots.',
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
      options: ['Only II is sufficient', 'Only I is sufficient', 'Both I & II needed', 'Either I or II'],
      correct: 'Only II is sufficient',
      explanation:
        'Statement I gives ±5 (not unique). Statement II yields one fixed value x = −5 because (−5)³ = −125.',
      trap: 'ds_non_unique_trap · Even powers hide ± roots without a sign constraint.',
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
        'Test x = 0.5: Q1 (0.25) > Q2 (0.125). Test x = 2: Q1 (4) < Q2 (8). The winner flips, so CND.',
      trap: 'qty_compare_sign_trap · Always test fractions and negatives before committing.',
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
      options: ['Only I is sufficient', 'Only II is sufficient', 'Both I & II needed', 'Either I or II'],
      correct: 'Only I is sufficient',
      explanation:
        'Profit % depends solely on the CP : SP ratio — you never need the rupee profit. (1 ÷ 4) × 100 = 25%.',
      trap: 'ds_non_unique_trap · Stop combining statements once ratio solves %.',
    },
    {
      topic: 'Mains Reas.',
      subtopic: 'Blood Rel.',
      contextLabel: 'Given Relation Codes',
      codeChips: [
        { lhs: 'A + B', rhs: 'A is father of B' },
        { lhs: 'B × C', rhs: 'B is sister of C' },
      ],
      promptHtml: 'How is C related to A?',
      options: ['Cannot be determined (gender)', 'Son', 'Daughter', 'Brother'],
      correct: 'Cannot be determined (gender)',
      explanation:
        'C is A’s child, but C’s gender is never given — C could be son or daughter.',
      trap: 'coded_blood_gender_trap · The last node in a coded chain often hides unknown gender.',
    },
  ];

  const PIE_SLICES = [
    { label: 'MSME', angle: 108, pct: 30, value: '₹1,200 Cr', color: '#2547FF' },
    { label: 'Housing', angle: 90, pct: 25, value: '₹1,000 Cr', color: '#111113' },
    { label: 'Agri', angle: 72, pct: 20, value: '₹800 Cr', color: '#C8F135' },
    { label: 'Infra', angle: 54, pct: 15, value: '₹600 Cr', color: '#71717A' },
    { label: 'Edu', angle: 36, pct: 10, value: '₹400 Cr', color: '#CBD5E1' },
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
      answer: 'x = ±4, while √16 = +4 only (principal root) → x ≤ y.',
    },
  ];

  /* ---------- Mobile Drawer ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Hero Equation Teaser ---------- */
  const heroTeaser = document.getElementById('heroTeaser');
  const teaserAns = document.getElementById('teaserAns');
  const teaserLbl = document.getElementById('teaserLbl');
  if (heroTeaser && teaserAns && teaserLbl) {
    heroTeaser.addEventListener('click', () => {
      const showing = !teaserAns.hidden;
      teaserAns.hidden = showing;
      teaserLbl.textContent = showing ? 'Reveal' : 'Hide';
      heroTeaser.setAttribute('aria-pressed', String(!showing));
    });
  }

  /* ---------- Cobalt Exam Dial ---------- */
  const dialTabs = document.querySelectorAll('.dial-tab');
  const trackLabel = document.getElementById('trackLabel');
  const trackPenalty = document.getElementById('trackPenalty');
  const trackCutoffText = document.getElementById('trackCutoffText');
  const trackCutoffBar = document.getElementById('trackCutoffBar');
  const trackGamePlan = document.getElementById('trackGamePlan');
  const trackPriorityList = document.getElementById('trackPriorityList');

  function renderTrack(key) {
    const t = TRACKS[key];
    if (!t) return;
    dialTabs.forEach((btn) => {
      const active = btn.dataset.track === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    trackLabel.textContent = t.label;
    trackPenalty.textContent = t.penalty;
    trackCutoffText.textContent = `${t.cutoffPct}%`;
    trackCutoffBar.style.width = `${t.cutoffPct}%`;
    trackGamePlan.textContent = t.gamePlan;
    trackPriorityList.innerHTML = t.priorities
      .map(
        (p, i) =>
          `<li><span><span class="p-idx">0${i + 1}</span>${p.name}</span><span class="p-tag">${p.tag}</span></li>`
      )
      .join('');
  }

  dialTabs.forEach((btn) => btn.addEventListener('click', () => renderTrack(btn.dataset.track)));
  renderTrack('rbi-grade-a');

  /* ---------- Dark Bento Live CBT Drill ---------- */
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
      drillTimer.textContent = `${((performance.now() - timerStart) / 1000).toFixed(1)}s`;
    }, 100);
  }

  function renderScore() {
    drillScore.textContent = `${drillCorrect} / ${drillAnswered} solved`;
  }

  function renderDrill() {
    const q = DRILL_QUESTIONS[drillIdx];
    drillLocked = false;
    drillTopic.textContent = q.topic;
    drillSubtopic.textContent = q.subtopic;
    drillProgress.textContent = `${drillIdx + 1} / ${DRILL_QUESTIONS.length}`;

    if (q.codeChips && q.codeChips.length > 0) {
      drillContext.hidden = false;
      drillContext.innerHTML = `<span class="drill-ctx-lbl">${q.contextLabel || 'Code Key'}</span><div class="drill-code-chips">${q.codeChips
        .map(
          (c) =>
            `<span class="drill-code-chip"><strong>${c.lhs}</strong><span class="arrow">→</span><span>${c.rhs}</span></span>`
        )
        .join('')}</div>`;
    } else {
      drillContext.hidden = true;
      drillContext.innerHTML = '';
    }

    drillPrompt.innerHTML = q.promptHtml;

    if (q.items && q.items.length > 0) {
      drillStructured.hidden = false;
      const head = q.sectionLabel ? `<span class="drill-sec-lbl">${q.sectionLabel}</span>` : '';
      if (q.kind === 'quantities') {
        drillStructured.innerHTML = `${head}<div class="drill-qty-grid">${q.items
          .map(
            (item, idx) =>
              `<div class="drill-qty-card ${idx === 1 ? 'is-q2' : ''}"><div class="drill-qty-head">${item.badge}</div><div class="drill-qty-val">${item.main}</div></div>`
          )
          .join('')}</div>`;
      } else {
        drillStructured.innerHTML = `${head}<div class="drill-row-box">${q.items
          .map(
            (item) =>
              `<div class="drill-item-row"><span class="drill-item-badge">${item.badge}</span><span class="drill-item-main">${item.main}</span>${
                item.note ? `<span class="drill-item-note">${item.note}</span>` : ''
              }</div>`
          )
          .join('')}</div>`;
      }
    } else {
      drillStructured.hidden = true;
      drillStructured.innerHTML = '';
    }

    drillFeedback.hidden = true;
    drillFeedback.className = 'drill-feedback';
    drillNextBtn.hidden = true;
    drillNextBtn.textContent = drillIdx === DRILL_QUESTIONS.length - 1 ? 'Restart Set' : 'Next Question →';

    const letters = ['A', 'B', 'C', 'D'];
    drillOptions.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt-btn';
      btn.innerHTML = `<span class="opt-key">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener('click', () => gradeOption(btn, opt));
      drillOptions.appendChild(btn);
    });

    startTimer();
  }

  function gradeOption(clicked, chosen) {
    if (drillLocked) return;
    drillLocked = true;
    stopTimer();
    const elapsed = ((performance.now() - timerStart) / 1000).toFixed(1);
    drillTimer.textContent = `${elapsed}s`;

    const q = DRILL_QUESTIONS[drillIdx];
    const ok = chosen === q.correct;
    drillAnswered += 1;
    if (ok) drillCorrect += 1;
    renderScore();

    drillOptions.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.disabled = true;
      const txt = btn.querySelector('span:last-child').textContent;
      if (txt === q.correct) btn.classList.add('is-correct');
      else if (btn === clicked && !ok) btn.classList.add('is-wrong');
    });

    drillFeedback.hidden = false;
    drillFeedback.className = `drill-feedback ${ok ? 'state-correct' : 'state-wrong'}`;
    feedbackVerdict.textContent = ok ? 'Sharp solve.' : 'Trap triggered.';
    feedbackTime.textContent = `${elapsed}s`;
    feedbackExplain.textContent = q.explanation;
    if (!ok && q.trap) {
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
    renderDrill();
  });

  drillResetBtn.addEventListener('click', () => {
    drillIdx = 0;
    drillAnswered = 0;
    drillCorrect = 0;
    renderScore();
    renderDrill();
  });

  renderDrill();

  /* ---------- Interactive Donut Chart Studio ---------- */
  const pieSvg = document.getElementById('diPieSvg');
  const diLegend = document.getElementById('diLegend');
  const diDot = document.getElementById('diDot');
  const diName = document.getElementById('diName');
  const diValue = document.getElementById('diValue');
  const diMath = document.getElementById('diMath');

  function polar(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function arcPath(cx, cy, r, startDeg, endDeg) {
    const [x1, y1] = polar(cx, cy, r, startDeg);
    const [x2, y2] = polar(cx, cy, r, endDeg);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  }

  function pickSlice(idx) {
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
    const ns = 'http://www.w3.org/2000/svg';
    let deg = 0;
    PIE_SLICES.forEach((s, idx) => {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', arcPath(120, 120, 96, deg, deg + s.angle));
      path.setAttribute('fill', s.color);
      path.setAttribute('class', 'di-slice');
      path.setAttribute('tabindex', '0');
      path.setAttribute('role', 'button');
      path.setAttribute('aria-label', `${s.label} ${s.angle} degrees, ${s.pct}%, ${s.value}`);
      path.addEventListener('mouseenter', () => pickSlice(idx));
      path.addEventListener('click', () => pickSlice(idx));
      path.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pickSlice(idx);
        }
      });
      pieSvg.appendChild(path);

      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'di-chip';
      chip.innerHTML = `<span class="di-swatch" style="background:${s.color}"></span><span>${s.label} ${s.angle}°</span>`;
      chip.addEventListener('click', () => pickSlice(idx));
      diLegend.appendChild(chip);

      deg += s.angle;
    });

    const hole = document.createElementNS(ns, 'circle');
    hole.setAttribute('cx', '120');
    hole.setAttribute('cy', '120');
    hole.setAttribute('r', '44');
    hole.setAttribute('fill', '#FFFFFF');
    pieSvg.appendChild(hole);

    const lbl = document.createElementNS(ns, 'text');
    lbl.setAttribute('x', '120');
    lbl.setAttribute('y', '117');
    lbl.setAttribute('text-anchor', 'middle');
    lbl.setAttribute('fill', '#111113');
    lbl.setAttribute('font-size', '12');
    lbl.setAttribute('font-weight', '800');
    lbl.textContent = '₹4,000 Cr';
    pieSvg.appendChild(lbl);

    const sub = document.createElementNS(ns, 'text');
    sub.setAttribute('x', '120');
    sub.setAttribute('y', '134');
    sub.setAttribute('text-anchor', 'middle');
    sub.setAttribute('fill', '#71717A');
    sub.setAttribute('font-size', '10');
    sub.setAttribute('font-weight', '600');
    sub.textContent = '360° total';
    pieSvg.appendChild(sub);

    pickSlice(0);
  }

  /* ---------- Swiss Curriculum Index ---------- */
  const chapterIndex = document.getElementById('chapterIndex');
  const chapterEmpty = document.getElementById('chapterEmpty');
  const chapterSearch = document.getElementById('chapterSearch');
  const segBtns = document.querySelectorAll('.seg-btn');
  let activeSubject = 'all';

  function renderChapters() {
    const q = (chapterSearch.value || '').trim().toLowerCase();
    const list = CHAPTERS.filter((c) => {
      const matchSub = activeSubject === 'all' || c.subject === activeSubject;
      const matchQ = !q || c.title.toLowerCase().includes(q) || c.subject.includes(q);
      return matchSub && matchQ;
    });

    if (list.length === 0) {
      chapterIndex.innerHTML = '';
      chapterEmpty.hidden = false;
      return;
    }

    chapterEmpty.hidden = true;
    chapterIndex.innerHTML = list
      .map((c) => {
        const num = String(CHAPTERS.indexOf(c) + 1).padStart(2, '0');
        const cls = c.subject === 'quant' ? 'tag-q' : 'tag-r';
        const lbl = c.subject === 'quant' ? 'Quant' : 'Reasoning';
        return `<li class="ledger-row"><span class="ledger-num tabular">${num}</span><span class="ledger-name">${c.title}</span><span class="ledger-tag ${cls}">${lbl}</span></li>`;
      })
      .join('');
  }

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubject = btn.dataset.subject;
      segBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderChapters();
    });
  });

  chapterSearch.addEventListener('input', renderChapters);
  renderChapters();

  /* ---------- Flip Deck ---------- */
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
            <span class="flip-hint">Flip to reveal →</span>
          </span>
          <span class="flip-face flip-back">
            <span class="flip-cat">${card.cat}</span>
            <span class="flip-answer">${card.answer}</span>
            <span class="flip-hint">Flip back</span>
          </span>
        </span>
      `;
      btn.addEventListener('click', () => {
        const on = btn.classList.toggle('is-flipped');
        btn.setAttribute('aria-pressed', String(on));
      });
      flipGrid.appendChild(btn);
    });
  }

  /* ---------- Reveal Motion ---------- */
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove('is-pending');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.94) {
        el.classList.add('is-pending');
      }
      io.observe(el);
    });
  }
})();
