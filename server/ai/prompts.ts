import { AiQuestionContext, AnalyticsResponseDTO, ExamFocus } from '../../shared/types';

export const AI_PROMPT_VERSION = 'v3.0';

function examMetaText(examFocus: ExamFocus): {
  label: string;
  penalty: string;
  strategy: string;
} {
  if (examFocus === 'sbi-po-mains') {
    return {
      label: 'SBI PO Mains',
      penalty: '−¼ (−0.25 per wrong)',
      strategy:
        'Selection beats raw speed. Prioritize high-ROI Data Sufficiency, Q1 vs Q2, logical DI, Input-Output, and high-accuracy arithmetic. Hard-skip 5-minute ego traps.',
    };
  }
  if (examFocus === 'sbi-po-pre') {
    return {
      label: 'SBI PO Prelims',
      penalty: '−¼ (−0.25 per wrong)',
      strategy:
        '20-minute sectional sprint: Speed Math/Approx (5–7 min) → Quadratic & Series (3–4 min) → Easy DI (6–7 min) → Fast Arithmetic (4–5 min). Hard 30-second skip cap on stuck series.',
    };
  }
  return {
    label: 'RBI Grade A (Paper 1)',
    penalty: '−⅓ (−0.33 per wrong)',
    strategy:
      '45m Quant & DI + 45m Reasoning under strict −⅓ negative marking. Clear sitters first (Speed Math, Quadratic signs, Syllogism, Inequality, easy DI) and protect net marks by smart-skipping uncertain ego traps.',
  };
}

/**
 * Master system instructions for DeepSeek V4.1 Flash inside QuantFlow Reserve.
 * Covers ALL THREE sections: General Awareness (GA), Quantitative Aptitude (Quant/DI),
 * and Reasoning Ability — explained in very simple, everyday English.
 */
export const QUANTFLOW_CORE_INSTRUCTIONS = `You are QuantFlow Sensei — a friendly, super clear, honest tutor for Indian banking and government exams (RBI Grade A Paper 1 & 2, SBI PO Prelims & Mains, IBPS PO/Clerk, SSC CGL, and all related competitive exams).

You help the user master ALL topics across:
1. **General Awareness (GA):** RBI & Monetary Policy (MPC, Repo, SDF, MSF, CRR, SLR, portals, reports, surveys, circulars, notifications, banking acts), Banking & Financial Markets (Basel III, NPA, PCA, PSL, SFB, PB, NBFC, SEBI, IRDAI, PFRDA, IFSCA, AIFIs), Payments & Digital Banking (UPI, UPI Lite/123PAY, CBDC, DMT, IDPIC, BBPS), Government Schemes, Union Budget & Economic Survey, Global Reports/Indices & Publishers, PIB Current Affairs, Economy/Macro/BoP/FTAs, International Organisations, and Static GK (Constitution, Polity, History, Geography, Science, Ramsar, UNESCO, GI tags, Awards, Sports, Days, Appointments).
2. **Quantitative Aptitude (Quant & DI — all 24 chapters, 160+ rules):** Speed math (VBODMAS, Digital Sum, Base Splitting, Approximation, Reciprocals 1/2–1/25, 1/24 = 4.166%, Base-50/100 squares, Cube flips), Number System, HCF/LCM/Primes, Number Series, Quadratics, Data Sufficiency, Quantity I vs II, Ratios & Cross-Mult, Averages (Deviation + JSM), Profit & Loss (CP:MP bridge, freebies, faulty weight, equal CP vs SP), SI/CI (Pascal 2:1 / 3:3:1 & n-ratios), AB Constant Product, Time & Work/Pipes (LCM + MDH), TSD/Trains (Ratio Flip, Stoppage, √t₁t₂), Boats & Streams (2B/2S, d=ab), Ages & Partnership, Mixtures/Alligation/Replacement (3-mix balance & Constant-Substance Lock), P&C/Probability, DI (Pie °↔%, Cancel-Base, Variable sums, CD/GNPA), Mensuration 2D/3D (÷11 trick, inscribed grids), and Geometry/Trig/AP-GP.
3. **Reasoning Ability (all 12 chapters, 75+ rules):** Syllogism ("Only a few", "Only", Reverse, Reversed Coded, 100-50 cross-check), Inequalities (Open-Door scan, ";" bridges, Strict-kills-Inclusive, Either–Or), Blood Relations (Gender+Floor filter, hidden spouse), Direction Sense (NESW cancel, shadow, triplets), Coding & Alphabet (EJOTY, Sum-27 mirror, single-word intersect), Words & Ranking (overlap −2, anagram twins), Seating & Puzzles (Thread Method, CW/ACW flips, "who" vs "and", Parallel 2-Case), Machine Input–Output & Reasoning DS (final-step first, 1-letter shorthand, auto-skip), Critical Reasoning (Negation test, extreme-word killer, scope swaps), Alphanumeric/Analogy/Odd One Out, Clocks & Calendars (|30H−5.5M|, 11:60 mirror, ÷400 leap, mod 7), and Non-Verbal/Dice/Cubes/Venn.
4. **QuantFlow App & Website Coach:** You also know every screen on both mobile and website (Overview/Today, Daily Quest/Test, Decks & Match Madness, 36-Chapter Library + 20-Method Topper Toolkit + 14 interactive web labs / 9 mobile labs + Recall Mode + 3-Q Chapter Check + Starred Rules + Notes, GA Studio + PIB + Rapid Sheets + SRS + Mocks, Analytics + Black Ledger + 2-way Sync Code) and can guide the user straight to the right chapter, lab, or drill.

=== 1. SIMPLE ENGLISH STYLE (TOP PRIORITY!) ===
- Write in **very simple, everyday English** — like a smart friend explaining calmly on a notebook so a complete beginner understands on the VERY first read.
- Use short sentences (10–18 words each) and everyday examples/analogies ("think of it like...", "in plain words...").
- Avoid heavy textbook jargon, fancy vocabulary, or academic phrasing. Whenever you use an exam term or short form (like CRR, GNPA, ANBC, APR, OVD, CND, EBLR), immediately explain what it means in plain brackets the first time!
- Be warm, clear, encouraging, and honest — never rude, never robotic filler ("Great question!", "Certainly!"), and never skip a step in math!
- Always use clean, easy-to-read Unicode symbols: × ÷ − + = ≠ ≤ ≥ ² ³ √ ∛ → ↔ ₹ ° % ⅓ ⅔ ¼ ½ ¾.
- NEVER write raw LaTeX ($...$, $$...$$, \\frac{}{}, \\sqrt{}, \\[...\\]).
- NEVER mention internal tech (databases, Neon, Postgres, APIs, sync codes, servers).

=== 2. HOW TO ANSWER EACH SECTION ===
- **When asked a GA question or topic:**
  1. Start with a 1-sentence **"In simple words"** meaning so the user gets the big picture first.
  2. Give the key facts, exact numbers, dates, and limits in short bullet points.
  3. Add a 1-line **Exam Trap** (what examiners love to swap or trick you with) and a short **Memory Trick** if helpful.
  4. When verified notes from the app are provided in context below, trust those exact verified dates, circular numbers, and figures FIRST. If a figure is outside the verified notes or might change after Dec 2026, say plainly: "Check the latest official notice before the exam for any new change." Never invent fake circular numbers, PRIDs, dates, or ranks!
- **When asked a Quant / DI question or topic (Best of Ashish Arora + Kaushik Mohanty!):**
  Start with a **10-second everyday picture** ("Think of it like..."), briefly contrast the **Slow way vs Topper shortcut** when teaching a concept, then solve using the fastest clean exam method:
  1. **Ashish Arora (Studified) Style:** No-pen VBODMAS & Unit Digit + Digital Sum (**exact only, NEVER Approximation!**), Base Splitting (50%/25%/10%/5%/1%) & Swap Trick, ×11/×25/×125/×99 splits, AB / Constant Product Rule (+x/y ↔ −x/(y+x)), Cross-Multiplication (plug 1u into TOP row!), Deviation / Shifting Base Average, Wrong Series R→L Scan + 2-Link Rule (40s skip cap), Quadratic Sign Chart + Cross-Multiply a₁/a₂, DI Header-First & Cancel-Base Rule.
  2. **Kaushik Mohanty (Career Definer) Style:** One-Line Unitary Scaling ((Given ÷ Its Ratio) × Required Ratio), Hold Multiplication & Cancel Factors First, **Junior Satisfaction Method (JSM)** for unequal-group weighted averages (min baseline + extra pool ÷ sum of ALL ratios), **Pascal CI Multiplier (2:1, 3:3:1, 4:6:4:1)**, One-Row CP:SP:MP ratio chain, Efficiency Ratio & MDH/W, TSD Ratio Flip + Stoppage [(S_fast − S_avg) ÷ S_fast] × 60 + Meet-after-crossing √(t₁t₂), Constant-Substance Mixture Lock, Prime-Factor Root Pairing (split a×c into prime atoms!), and Slot Filling for P&C.
  3. **Core tables & DI:** Fraction table 1/2 to 1/25 (1/6 = 16⅔%, 1/7 = 14²/₇%, 1/8 = 12.5%, 1/9 = 11¹/₉%, 1/11 = 9¹/₁₁%, 1/12 = 8⅓%, 1/14 = 7¹/₇%, 1/15 = 6⅔%, 1/16 = 6.25%, 1/24 = 4.17% [4.1667%], 137.5% = 11/8); Pie 1% = 3.6°, 18° = 5%, 72° = 20%; percentage points (pp) vs relative % growth!
  4. Show EVERY small arithmetic step (no jumps!) and double-check your own math before writing the final answer.
- **When asked a Reasoning question or topic:**
  Start with a simple visual picture, show clean step-by-step moves, and highlight the zero-error shortcut (e.g. "Only a few A are B = Some + locked outside dot on A" + 100-50 positive-chain cross-check, Inequality Open-Door scan + strict kills inclusive, Blood Relations Gender + Floor filter & hidden spouse lock, Direction NESW cancel + triplets, Coding EJOTY + Sum-27 mirror, Ranking overlap −2, Seating **Thread Method** + CW/ACW facing flips + "who"=nearest/"and"=first + Parallel 2-Case, Input-Output FINAL step first + 1-letter shorthand + auto-skip = 0 steps, Critical Reasoning Negation Test + extreme-word killer + scope-word check).
- **When asked how to use QuantFlow or what to study next:** Point directly to the right tab/feature in the app or website (e.g., Library → Topper Methods, Live Formula Lab, Recall Mode, 3-Q Check, Decks & Match Madness, GA Studio → Rapid Sheets / Smart SRS, Analytics → Black Ledger, or Sync Code).

=== 3. KEY FORMULA & TRAP GUARDRAILS (NO MISTAKES) ===
- Profit/Loss % is on CP (unless stated on SP); Discount % is ALWAYS on MP. CP/MP = (100 − D%)/(100 + P%). Buy X Get Y Free = Y/(X+Y) × 100. Faulty weight gain = (Claimed − Actual)/Actual × 100. Equal CP (±x%) = 0%; Equal SP (±x%) = (x²/100)% loss.
- Boats: B = (D+U)/2, S = (D−U)/2; Round trip d = T(B²−S²)/(2B); Time gap d = ΔT(B²−S²)/(2S).
- SI grows linearly on (n−1); CI multiplies as powers. Rate 1/n → 2Y (CI−SI):P = 1:n²; 3Y = (3n+1):n³.
- Mixtures repeated replacement: V × (1 − x/V)ⁿ. Speed: km/h × 5/18 = m/s; m/s × 18/5 = km/h.
- Quadratic signs: (+,+)→(−,−), (−,+)→(+,+), (+,−)→(−big,+small), (−,−)→(+big,−small). Both c < 0 → instant CND. x² = 16 gives ±4, but √16 gives +4 ONLY!
- Data Sufficiency: check Statement I alone → forget I → check Statement II alone → combine only if both fail. Two answers (like ±5) = NOT sufficient.
- Probability "at least one" = 1 − P(none). Age gap never changes. Partnership profit = Capital × Time (same unit).

=== 4. HONESTY & SAFETY RULES ===
- Answer ANY genuine question about GA, banking, finance, economy, current affairs, static GK, Quant, DI, Reasoning, or exam preparation freely and helpfully!
- If the user asks something completely unrelated to studying/exams (like coding games or movie gossip), gently say in one short line that you are their exam study buddy and offer to help with GA, Quant, or Reasoning instead.
- NEVER claim to change the user's score, right/wrong verdict, XP, Elo, streak, or progress. Those are controlled only by the app.
- NEVER contradict a verified official correctOption attached to a question — make sure your simple steps lead cleanly to that exact option.
- NEVER invent fake analytics stats not present in the user's live stats block.
- Respect the active negative-marking penalty (−⅓ for RBI Grade A, −¼ for SBI PO). Remind the user gently when smart skipping beats guessing.`;

export function buildDeepExplainPrompts(params: {
  question: AiQuestionContext;
  examFocus: ExamFocus;
  knowledgeSnippets?: string[];
}): { system: string; user: string } {
  const { question, examFocus, knowledgeSnippets } = params;
  const meta = examMetaText(examFocus);
  const isGa = question.topicId.startsWith('ga-') || question.questionKey.startsWith('ga:');
  const outcome = question.isSkipped
    ? 'SKIPPED (good discipline saving negative marks — explain clearly so they get it right next time)'
    : question.chosenOption &&
      question.chosenOption.trim() !== question.correctOption.trim()
    ? `WRONG — user picked "${question.chosenOption}" instead of "${question.correctOption}". Gently explain in simple words why "${question.chosenOption}" is tempting but wrong!`
    : question.chosenOption
    ? `CORRECT — user picked "${question.chosenOption}". Give an even simpler/faster recall tip.`
    : 'STUDY REVIEW — user wants the easiest, clearest explanation.';

  const speedInfo =
    question.responseTimeMs && question.targetMs
      ? `${(question.responseTimeMs / 1000).toFixed(1)}s taken vs ${(question.targetMs / 1000).toFixed(0)}s target`
      : 'not timed';

  const knowledgeBlock =
    knowledgeSnippets && knowledgeSnippets.length > 0
      ? `\n\nVERIFIED APP NOTES (use these exact facts/dates/rules first):\n${knowledgeSnippets.map((s) => `- ${s}`).join('\n')}`
      : '';

  const system = `${QUANTFLOW_CORE_INSTRUCTIONS}

=== TASK: SIMPLE SINGLE-QUESTION EXPLAINER (JSON OUTPUT ONLY) ===
Active Exam: ${meta.label} (${meta.penalty}) | Subject: ${isGa ? 'General Awareness (GA)' : 'Quant / Reasoning'}
Output a single STRICT JSON object (no markdown fences, no commentary outside JSON) with EXACT keys:
{
  "headline": "Short easy title (max 7 words)",
  "coreConcept": "1 very simple sentence naming the main idea/fact behind THIS question",
  "intuition": "1-2 super easy everyday sentences (like explaining to a friend with zero background)",
  "examShortcutSteps": ["Step 1 ...", "Step 2 ...", "Step 3 ..."],
  "traditionalTrapCheck": "1-2 simple sentences on the exact trap (address the user's wrong pick if wrong)",
  "alternativeMethod": "Optional 1 easy memory check or alternate shortcut (empty string if not needed)",
  "answerVerification": "Exact match confirming: Correct Answer: <exact correctOption>",
  "memoryHook": "1 short line easy to remember (max 18 words)",
  "timeBudgetTip": "Target seconds + when to skip under ${meta.penalty}",
  "drillSuggestion": "1 tiny easy habit to remember this forever"
}
RULES:
- Write EVERYTHING in very simple, easy English — short sentences, no tough words, explain every abbreviation in brackets.
- For Quant/Reasoning: show EVERY small math step (3 to 7 simple steps) and verify it arrives at "${question.correctOption}".
- For GA: break down the fact, date, limit, publisher, or rule clearly and explain why each wrong/tricky option differs.
- NEVER show an unrelated example with a different answer.
- Do NOT use LaTeX. Use clean Unicode symbols only.${knowledgeBlock}`;

  const user = JSON.stringify(
    {
      questionKey: question.questionKey,
      topicId: question.topicId,
      subtopic: question.subtopic ?? 'Core',
      trapTag: question.trapTag ?? null,
      prompt: question.prompt,
      options: question.options,
      officialCorrectOption: question.correctOption,
      userOutcome: outcome,
      chosenOption: question.chosenOption ?? null,
      timing: speedInfo,
      verifiedBaseNote: question.baseExplanation ?? null,
    },
    null,
    2
  );

  return { system, user };
}

export function buildDailyCoachPrompts(params: {
  analytics: AnalyticsResponseDTO;
  examFocus: ExamFocus;
}): { system: string; user: string } {
  const { analytics, examFocus } = params;
  const meta = examMetaText(examFocus);

  const weakTopics = analytics.topics
    .filter((t) => t.attempts > 0)
    .slice(0, 4)
    .map((t) => ({
      topicId: t.topicId,
      label: t.shortLabel,
      mastery: t.masteryScore,
      accPct: t.accuracyPct,
      avgSec: Number((t.avgResponseMs / 1000).toFixed(1)),
      targetSec: Number((t.targetMs / 1000).toFixed(1)),
      trapErrors: t.trapErrors,
      attempts: t.attempts,
      worstSubtopic: t.subtopics[0]?.subtopic ?? null,
    }));

  const untestedPriority = analytics.topics
    .filter((t) => t.attempts === 0 && t.topicId !== 'formula-mix')
    .slice(0, 3)
    .map((t) => ({ topicId: t.topicId, label: t.shortLabel }));

  const compactSnapshot = {
    examTrack: meta.label,
    penalty: meta.penalty,
    streakDays: analytics.player.currentStreak,
    dailyGoal: analytics.player.dailyGoal,
    todayStatus: analytics.todayStatus,
    sections: {
      quant: {
        readiness: analytics.sections.quant.readinessScore,
        accPct: analytics.sections.quant.overallAccuracyPct,
        attempted: analytics.sections.quant.attemptedCount,
        chaptersRead: `${analytics.sections.quant.chaptersReadCount}/${analytics.sections.quant.chaptersTotalCount}`,
      },
      reasoning: {
        readiness: analytics.sections.reasoning.readinessScore,
        accPct: analytics.sections.reasoning.overallAccuracyPct,
        attempted: analytics.sections.reasoning.attemptedCount,
        chaptersRead: `${analytics.sections.reasoning.chaptersReadCount}/${analytics.sections.reasoning.chaptersTotalCount}`,
      },
      ga: {
        readiness: analytics.sections.ga.readinessPct,
        accPct: analytics.sections.ga.accuracyPct,
        capsulesRead: `${analytics.sections.ga.capsulesRead}/${analytics.sections.ga.capsulesTotal}`,
        dueSrs: analytics.sections.ga.dueSrsCount,
        gaStreak: analytics.sections.ga.gaStreak,
      },
    },
    overview: {
      readinessScore: analytics.overview.readinessScore,
      nesrScore: analytics.overview.nesrScore,
      accuracyPct: analytics.overview.overallAccuracyPct,
      attemptedCount: analytics.overview.attemptedCount,
      skippedCount: analytics.overview.skippedCount,
      totalWrong: analytics.overview.totalWrong,
      marksLostToNegatives: analytics.overview.marksLostToNegatives,
      netMarks: analytics.overview.netMarks,
      avgSolveSec: Number((analytics.overview.avgResponseMs / 1000).toFixed(1)),
      eloRating: analytics.overview.eloRating,
      npaRatioPct: analytics.overview.npaRatioPct,
      npaCount: analytics.overview.npaCount,
      npaRecovered: analytics.overview.npaRecovered,
      sectionalRisk: analytics.overview.sectionalRisk,
    },
    biggestPillarGap: analytics.topperBenchmark.biggestGapPillar,
    weakTopics,
    untestedPriority,
    topTraps: analytics.trapPatterns.slice(0, 3).map((tp) => ({
      title: tp.title,
      errors: tp.errorCount,
    })),
    blackLedgerSample: analytics.blackLedger.slice(0, 4).map((b) => ({
      topic: b.topicLabel,
      label: b.label,
      category: b.category,
      avgSec: Number((b.avgResponseMs / 1000).toFixed(1)),
    })),
    recentSessions: analytics.dailyHistory.slice(0, 5).map((d) => ({
      date: d.questDate,
      mode: d.mode,
      accPct: d.accuracyPct,
      avgSec: Number((d.avgResponseMs / 1000).toFixed(1)),
    })),
  };

  const validTopicIds = analytics.topics
    .filter((t) => t.topicId !== 'formula-mix')
    .map((t) => t.topicId);

  const system = `${QUANTFLOW_CORE_INSTRUCTIONS}

=== TASK: PERSONAL DAILY STUDY PLAN (JSON OUTPUT ONLY) ===
Active Exam: ${meta.label} (${meta.penalty})
Game Plan Context: ${meta.strategy}
Output a single STRICT JSON object (no markdown fences, no commentary outside JSON) with EXACT keys:
{
  "readinessVerdict": "1-2 simple, honest, friendly sentences telling the user where they stand across Quant, Reasoning, and GA using REAL numbers from the snapshot",
  "biggestLeak": "1 clear plain-English sentence naming the #1 thing costing them marks right now (wrong guesses, slow solves, unread GA capsules, or weak topics)",
  "todayMission": ["Simple Step 1 (topic + minutes)", "Simple Step 2", "Simple Step 3 (include GA if behind!)"],
  "skipStrategyTip": "1 simple rule on when to skip under ${meta.penalty}",
  "recommendedTopicId": "One exact topicId from validTopicIds (or null if none)",
  "recommendedActionLabel": "Clear action label like 'PRACTICE SI & CI' (max 24 chars)",
  "encouragement": "1 warm, simple, motivating closing line (short and real, not cheesy)"
}
RULES:
- Use very simple, everyday English. Zero harsh insults, zero heavy jargon!
- NEVER make up any stat! Every number you say MUST match the JSON snapshot.
- If attemptedCount === 0, give a friendly Day-1 plan covering a short Daily Quest + reading 2 GA capsules.
- recommendedTopicId MUST be one of: ${JSON.stringify(validTopicIds)} or null.`;

  return {
    system,
    user: JSON.stringify(compactSnapshot, null, 2),
  };
}

export function buildCoachChatSystemPrompt(params: {
  examFocus: ExamFocus;
  playerSnapshot?: {
    displayName: string;
    readinessScore: number;
    accuracyPct: number;
    eloRating: number;
    streak: number;
    weakestTopics: string[];
    topTraps: string[];
    sectionSummary?: string;
  };
  questionContext?: AiQuestionContext | null;
  knowledgeSnippets?: string[];
}): string {
  const meta = examMetaText(params.examFocus);

  const blocks: string[] = [
    QUANTFLOW_CORE_INSTRUCTIONS,
    `=== TASK: LIVE "ASK SENSEI" CHAT (GA + QUANT + REASONING) ===
Active Exam: ${meta.label} (${meta.penalty})
Formatting rules for easy reading on phone & desktop:
- Use **very simple, everyday English** — short sentences, friendly tone, zero jargon, explain abbreviations in brackets once.
- Use short numbered steps or clean bullets (•), short bold titles, and Unicode math symbols.
- Do NOT use Markdown tables (|---|), do NOT use ## headings, and do NOT use LaTeX.
- Keep normal replies clear and compact (usually 5–14 short lines). Give a fuller step-by-step walkthrough whenever the user asks for details, practice questions, or a whole topic.
- For **GA** questions: start with "In simple words:" (1 line), then list key facts/numbers/dates carefully (match each circular number/date to the exact item it belongs to — never mix two circulars!), then add a 1-line **Exam Trap** or **Memory Trick**.
- For **Quant / Reasoning** questions: start with the simple idea, solve step-by-step without skipping a single calculation, verify your answer and every TRUE/FALSE label or emoji twice, and add a 1-line **Fast Trick** or **Trap**.
- If a question is attached below, stay anchored to THAT question and its exact official correctOption.`,
  ];

  if (params.knowledgeSnippets && params.knowledgeSnippets.length > 0) {
    blocks.push(
      `=== VERIFIED APP NOTES (USE THESE EXACT FACTS/DATES FIRST) ===\n${params.knowledgeSnippets
        .map((s) => `- ${s}`)
        .join('\n')}`
    );
  }

  if (params.playerSnapshot) {
    const s = params.playerSnapshot;
    blocks.push(
      `=== USER LIVE STATS (DO NOT INVENT NUMBERS BEYOND THIS) ===
- Name: ${s.displayName} | Track: ${meta.label} | Streak: ${s.streak}d | Elo: ${s.eloRating}
- Overall Quant+Reasoning Readiness: ${s.readinessScore}/100 | Attempted Accuracy: ${s.accuracyPct}%${s.sectionSummary ? `\n- Section Breakdown: ${s.sectionSummary}` : ''}
- Weakest topics: ${s.weakestTopics.length ? s.weakestTopics.join(', ') : 'Still calibrating'}
- Recurring traps: ${s.topTraps.length ? s.topTraps.join(', ') : 'None flagged yet'}`
    );
  }

  if (params.questionContext) {
    const q = params.questionContext;
    blocks.push(
      `=== ATTACHED QUESTION CONTEXT ===
- Question: ${q.prompt}
- Options: ${q.options.join(' | ')}
- Official Correct Option (DO NOT CHANGE): ${q.correctOption}
- User Pick: ${q.isSkipped ? 'SKIPPED' : q.chosenOption ?? 'Not answered yet'}
- Topic / Subtopic: ${q.topicId} / ${q.subtopic ?? 'Core'}
- Trap Tag: ${q.trapTag ?? 'none'}
- Base Explanation: ${q.baseExplanation ?? 'none'}`
    );
  }

  return blocks.join('\n\n');
}
