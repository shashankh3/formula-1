import { EXAM_TRACK_MAP } from './examCatalog';
import { AnalyticsResponseDTO, ExamFocus, QuestionSpec } from './types';

export type MentorSeverity =
  | 'baseline'
  | 'red_alert'
  | 'bleeding'
  | 'below_cutoff'
  | 'push_harder';

export interface MentorLeak {
  title: string;
  metric: string;
  detail: string;
  topicId?: string | null;
}

export interface MentorReport {
  severity: MentorSeverity;
  badge: string;
  headline: string;
  brutalTruth: string;
  leaks: MentorLeak[];
  dailyOrders: string[];
  nextMilestone: string;
  primaryAction: {
    label: string;
    topicId: string | null;
    count: number;
  };
}

/**
 * Deterministic ruthless mentor diagnostic built strictly from real player
 * analytics — zero fabricated stats, zero sugar-coating.
 */
export function buildRuthlessMentorReport(
  analytics: AnalyticsResponseDTO | null | undefined,
  examFocus: ExamFocus
): MentorReport {
  const track = EXAM_TRACK_MAP[examFocus] ?? EXAM_TRACK_MAP['rbi-grade-a'];
  const penaltyTxt = track.penaltyLabel;

  if (!analytics || analytics.overview.totalAttempts === 0) {
    return {
      severity: 'baseline',
      badge: 'DAY 1 ORDER',
      headline: 'Zero data. Zero excuses. Prove your baseline today.',
      brutalTruth: `You cannot clear ${track.label} (${track.cutoffPct}% cutoff, ${penaltyTxt} negative) by browsing notes. Finish 10 timed questions right now so we can expose exactly where you bleed marks.`,
      leaks: [
        {
          title: 'Untested syllabus',
          metric: '0 attempted',
          detail: 'Quant, DI, DS, and Reasoning baselines are all blank.',
          topicId: null,
        },
      ],
      dailyOrders: [
        `Complete today’s 10-question Daily Test without rushing blind guesses.`,
        `Read "Percentages & Fractions" + "Quadratic Signs" inside Concepts (10 min).`,
        `Skip any question past its target clock instead of gambling ${penaltyTxt} marks.`,
      ],
      nextMilestone: `Log your first 30 questions to unlock your real cutoff gap and trap audit.`,
      primaryAction: {
        label: 'Start 10-Q Baseline',
        topicId: null,
        count: 10,
      },
    };
  }

  const ov = analytics.overview;
  const tested = analytics.topics.filter((t) => t.attempts > 0 && t.topicId !== 'formula-mix');
  const untestedPriority = analytics.topics.filter(
    (t) =>
      t.attempts === 0 &&
      t.topicId !== 'formula-mix' &&
      track.priorityTopicIds.includes(t.topicId)
  );
  const worstTopic = [...tested].sort((a, b) => a.masteryScore - b.masteryScore)[0] ?? null;
  const slowTopic =
    [...tested]
      .filter((t) => t.attempts >= 2 && t.avgResponseMs > t.targetMs * 1.2)
      .sort(
        (a, b) =>
          b.avgResponseMs / Math.max(1, b.targetMs) -
          a.avgResponseMs / Math.max(1, a.targetMs)
      )[0] ?? null;
  const topTrap = analytics.trapPatterns[0] ?? null;
  const cutoffGap = Number((track.cutoffPct - ov.overallAccuracyPct).toFixed(1));
  const leaks: MentorLeak[] = [];

  // 1) Negative marking bleed
  if (ov.totalWrong > 0) {
    const guessFlag =
      ov.skippedCount === 0 && ov.totalWrong >= 3
        ? ' You skipped ZERO questions — pure ego guessing.'
        : '';
    leaks.push({
      title: 'Negative marking bleed',
      metric: `−${ov.marksLostToNegatives} marks`,
      detail: `${ov.totalWrong} wrong × ${penaltyTxt} wiped out ${ov.marksLostToNegatives} of your +${ov.totalCorrect} earned marks.${guessFlag}`,
      topicId: worstTopic?.topicId ?? null,
    });
  }

  // 2) Worst accuracy/mastery topic
  if (worstTopic && worstTopic.masteryScore < track.cutoffPct) {
    leaks.push({
      title: `Weakest link: ${worstTopic.shortLabel}`,
      metric: `${worstTopic.accuracyPct}% acc`,
      detail: `Mastery ${worstTopic.masteryScore}/100 across ${worstTopic.attempts} Qs (avg ${(worstTopic.avgResponseMs / 1000).toFixed(1)}s vs ${(worstTopic.targetMs / 1000).toFixed(0)}s target).`,
      topicId: worstTopic.topicId,
    });
  }

  // 3) Slow-but-right speed bleed
  if (slowTopic) {
    const overSec = ((slowTopic.avgResponseMs - slowTopic.targetMs) / 1000).toFixed(1);
    leaks.push({
      title: `Time leak: ${slowTopic.shortLabel}`,
      metric: `+${overSec}s/Q slow`,
      detail: `Averaging ${(slowTopic.avgResponseMs / 1000).toFixed(1)}s on a ${(slowTopic.targetMs / 1000).toFixed(0)}s target. Over 10 questions that burns ${(Number(overSec) * 10).toFixed(0)}s — costing real exam attempts.`,
      topicId: slowTopic.topicId,
    });
  }

  // 4) Repeated trap pattern
  if (topTrap && topTrap.errorCount >= 2) {
    leaks.push({
      title: `Repeat trap: ${topTrap.title}`,
      metric: `${topTrap.errorCount} misses`,
      detail: `Same trap hit ${topTrap.errorCount} times. Making a mistake once is learning; repeating it is carelessness.`,
      topicId: worstTopic?.topicId ?? null,
    });
  }

  // 5) Untested high-priority blind spots
  if (untestedPriority.length > 0) {
    const names = untestedPriority
      .slice(0, 3)
      .map((t) => t.shortLabel)
      .join(', ');
    leaks.push({
      title: `${untestedPriority.length} priority chapters untouched`,
      metric: `${ov.testedTopicsCount}/${ov.totalTopicsCount} covered`,
      detail: `Still zero attempts in ${names}. You cannot dodge core chapters on exam day.`,
      topicId: untestedPriority[0].topicId,
    });
  }

  // Severity & blunt headline
  let severity: MentorSeverity = 'push_harder';
  let badge = 'NOT SAFE YET';
  let headline = '';
  let brutalTruth = '';

  if (ov.totalWrong >= 4 && ov.marksLostToNegatives >= Math.max(1, ov.totalCorrect * 0.25)) {
    severity = 'bleeding';
    badge = 'BLEEDING MARKS';
    headline = `You gave back ${ov.marksLostToNegatives} marks to avoidable wrong picks.`;
    brutalTruth = `Accuracy is ${ov.overallAccuracyPct}% against a ${track.cutoffPct}% ${track.label} target (${ov.totalWrong} wrong, ${ov.skippedCount} skipped). Stop guessing on shaky options — every blank question beats a ${penaltyTxt} hit.`;
  } else if (cutoffGap >= 15) {
    severity = 'red_alert';
    badge = 'RED ALERT';
    headline = `You are ${cutoffGap} points below the ${track.label} cutoff.`;
    brutalTruth = `At ${ov.overallAccuracyPct}% accuracy and ${(ov.avgResponseMs / 1000).toFixed(1)}s per question, this paper does not clear right now. Attack ${worstTopic?.shortLabel ?? 'your weakest chapter'} before chasing random speed tests.`;
  } else if (cutoffGap > 0) {
    severity = 'below_cutoff';
    badge = 'BELOW CUTOFF';
    headline = `${cutoffGap} points short of ${track.cutoffPct}%. Close the gap now.`;
    brutalTruth = `Close is still failing in ${track.label}. Tighten accuracy by ${Math.ceil(cutoffGap)}% and kill ${ov.npaCount > 0 ? `your ${ov.npaCount} pending error-vault items` : 'your slowest topic leaks'} to cross the line safely.`;
  } else if (untestedPriority.length >= 2) {
    severity = 'below_cutoff';
    badge = 'BLIND SPOTS';
    headline = `${ov.overallAccuracyPct}% looks good — until ${untestedPriority.length} untouched topics show up.`;
    brutalTruth = `Your score only reflects topics you’ve tested (${ov.testedTopicsCount}/${ov.totalTopicsCount}). High accuracy means nothing if ${untestedPriority[0].shortLabel} or ${untestedPriority[1].shortLabel} ambushes you in the exam hall.`;
  } else {
    severity = 'push_harder';
    badge = 'DON’T GET SOFT';
    headline = `Above ${track.cutoffPct}% floor — now push speed and zero-error consistency.`;
    brutalTruth = `You’re hitting ${ov.overallAccuracyPct}% at ${(ov.avgResponseMs / 1000).toFixed(1)}s/Q. Toppers don’t stop at the cutoff — they crush it by +10% margin under clock pressure.`;
  }

  // Non-negotiable orders
  const dailyOrders: string[] = [];
  if (worstTopic && worstTopic.masteryScore < track.cutoffPct) {
    dailyOrders.push(
      `Run 5 targeted Qs in ${worstTopic.shortLabel} — read its Concept lesson FIRST so you stop repeating old mistakes.`
    );
  }
  if (ov.npaCount > 0) {
    dailyOrders.push(
      `Clear ${Math.min(ov.npaCount, 5)} pending items in your Error Ledger (${ov.npaRatioPct}% debt). Don’t move on with open leaks.`
    );
  } else if (slowTopic) {
    dailyOrders.push(
      `Beat ${(slowTopic.targetMs / 1000).toFixed(0)}s avg in ${slowTopic.shortLabel} — cut calculation steps using the shortcut rule.`
    );
  }
  if (untestedPriority.length > 0) {
    dailyOrders.push(
      `Open ${untestedPriority[0].shortLabel} (0 attempts so far) and log at least 5 real exam questions today.`
    );
  }
  if (ov.skippedCount === 0 && ov.totalWrong >= 2) {
    dailyOrders.push(
      `Mandatory skip drill: if you’re stuck past 2× target clock on any question today, press Skip — protect ${penaltyTxt} marks.`
    );
  }
  if (dailyOrders.length < 3) {
    dailyOrders.push(
      `Finish today’s Daily Test at ${Math.min(95, track.cutoffPct + 5)}%+ accuracy without a single blind guess.`
    );
  }

  const primaryTopicId =
    (worstTopic && worstTopic.masteryScore < track.cutoffPct - 5
      ? worstTopic.topicId
      : untestedPriority[0]?.topicId ?? slowTopic?.topicId ?? worstTopic?.topicId) ?? null;

  const primaryLabel =
    worstTopic && worstTopic.masteryScore < track.cutoffPct - 5
      ? `Fix ${worstTopic.shortLabel} Now (5 Qs)`
      : untestedPriority[0]
      ? `Attack ${untestedPriority[0].shortLabel} (5 Qs)`
      : `Clear Weakest Leak (5 Qs)`;

  const nextMilestone =
    cutoffGap > 0
      ? `Hit ${track.cutoffPct}%+ accuracy with ≤12s avg across 3 straight tests.`
      : untestedPriority.length > 0
      ? `Cover all ${track.priorityTopicIds.length} priority ${track.shortLabel} topics with zero critical bands.`
      : `Hold ${Math.min(95, track.cutoffPct + 8)}%+ net accuracy while trimming avg speed by 15%.`;

  return {
    severity,
    badge,
    headline,
    brutalTruth,
    leaks: leaks.slice(0, 4),
    dailyOrders: dailyOrders.slice(0, 3),
    nextMilestone,
    primaryAction: {
      label: primaryLabel,
      topicId: primaryTopicId,
      count: 5,
    },
  };
}

/**
 * Ruthless post-test breakdown shown right after completing a Daily or Practice Test.
 */
export function buildSessionMentorVerdict(
  questions: QuestionSpec[],
  attempts: Record<string, { isCorrect: boolean; chosenOption?: string; responseTimeMs: number }>,
  examFocus: ExamFocus
): {
  badge: string;
  severity: MentorSeverity;
  headline: string;
  detail: string;
  netMarks: number;
  negativeLost: number;
  wrongCount: number;
  skippedCount: number;
  slowCount: number;
  nextOrder: string;
  fixTopicId: string | null;
} {
  const track = EXAM_TRACK_MAP[examFocus] ?? EXAM_TRACK_MAP['rbi-grade-a'];
  const penalty = examFocus === 'rbi-grade-a' ? 1 / 3 : 0.25;
  const penaltyTxt = track.penaltyLabel;

  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  let slow = 0;
  let burnedMs = 0;
  const missByTopic: Record<string, { label: string; count: number }> = {};

  for (const q of questions) {
    const a = attempts[q.questionKey];
    if (!a) continue;
    if (a.chosenOption === '__SKIPPED__') {
      skipped++;
    } else if (a.isCorrect) {
      correct++;
    } else {
      wrong++;
      const cur = missByTopic[q.topicId] ?? { label: q.topicLabel, count: 0 };
      cur.count += 1;
      missByTopic[q.topicId] = cur;
    }
    if (a.responseTimeMs > q.targetMs * 1.25) {
      slow++;
      burnedMs += a.responseTimeMs - q.targetMs;
    }
  }

  const total = Math.max(1, correct + wrong + skipped);
  const accPct = Math.round((correct / total) * 100);
  const negativeLost = Number((wrong * penalty).toFixed(2));
  const netMarks = Number((correct - negativeLost).toFixed(2));
  const worst = Object.entries(missByTopic).sort((a, b) => b[1].count - a[1].count)[0] ?? null;
  const burnedSec = Math.round(burnedMs / 1000);

  let severity: MentorSeverity = 'push_harder';
  let badge = 'STRONG — PUSH FASTER';
  let headline = '';
  let detail = '';
  let nextOrder = '';

  if (wrong >= 3 && skipped === 0) {
    severity = 'bleeding';
    badge = 'EGO GUESSING ALERT';
    headline = `${wrong} wrong and ZERO skips cost you −${negativeLost} marks.`;
    detail = `Net score: ${netMarks}/${total}. In ${track.label} (${penaltyTxt}), guessing when unsure silently destroys selection. Skipping an ugly question earns 0; guessing loses ${penaltyTxt}.`;
    nextOrder = worst
      ? `Read the "${worst[1].label}" Concept lesson, then re-run 5 Qs skipping anything stuck past 2× target.`
      : `Re-run 5 Qs and enforce a strict skip cap whenever you hesitate.`;
  } else if (accPct < track.cutoffPct) {
    severity = 'red_alert';
    badge = 'BELOW CUTOFF';
    headline = `${accPct}% accuracy does not clear ${track.label} (${track.cutoffPct}%).`;
    detail = `Net ${netMarks}/${total} (+${correct}, −${negativeLost} penalty, ${skipped} skipped).${
      slow > 0 ? ` You also burned +${burnedSec}s past target on ${slow} Qs.` : ''
    }`;
    nextOrder = worst
      ? `Fix ${worst[1].label} right now (${worst[1].count} missed here) — review every step before your next test.`
      : `Review all missed solutions line-by-line right below before starting another test.`;
  } else if (slow >= Math.ceil(total * 0.4)) {
    severity = 'below_cutoff';
    badge = 'TOO SLOW';
    headline = `Accurate (${accPct}%), but burned +${burnedSec}s over pace.`;
    detail = `${slow} of ${total} questions ran slow. Right-but-slow fails sectional timers in ${track.label}.`;
    nextOrder = `Learn the shortcut tricks in Concepts and drop per-question time under target clock.`;
  } else {
    severity = 'push_harder';
    badge = 'ABOVE FLOOR — KEEP CLIMBING';
    headline = `Clean test: ${netMarks}/${total} net (${accPct}% acc).`;
    detail =
      wrong === 0 && slow === 0
        ? `Zero wrong, zero wasted seconds. Don’t relax — raise the bar with a Mains-heavy random mix.`
        : `${wrong} wrong (−${negativeLost}), ${skipped} skipped, ${slow} slightly slow. Tighten those last edges.`;
    nextOrder = worst
      ? `Patch the ${worst[1].count} miss in ${worst[1].label} so it doesn’t turn into a habit.`
      : `Take one more 10-Q test to lock this pace into reflex memory.`;
  }

  return {
    badge,
    severity,
    headline,
    detail,
    netMarks,
    negativeLost,
    wrongCount: wrong,
    skippedCount: skipped,
    slowCount: slow,
    nextOrder,
    fixTopicId: worst ? worst[0] : null,
  };
}
