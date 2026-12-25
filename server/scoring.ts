import { MasteryBand } from '../shared/types';

export interface RecentResultEntry {
  ok: boolean;
  ms: number;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function computeSpeedScore(avgMs: number, targetMs: number): number {
  if (avgMs <= 0) return 75;
  if (avgMs <= targetMs) return 100;
  const ratio = avgMs / targetMs;
  // Smooth decay: 1x -> 100, 2x -> 65, 3x -> 30, >=3.29x -> 20
  return Math.round(clamp(100 - (ratio - 1) * 35, 20, 100));
}

export function computeRecentAccuracy(
  recentResults: RecentResultEntry[],
  fallbackAttempts: number,
  fallbackCorrect: number
): number {
  if (recentResults.length === 0) {
    if (fallbackAttempts === 0) return 50;
    return ((fallbackCorrect + 1) / (fallbackAttempts + 2)) * 100;
  }
  let weightedCorrect = 0;
  let totalWeight = 0;
  for (let i = 0; i < recentResults.length; i++) {
    // Newer attempts sit at end of array and get higher weight
    const weight = i + 1;
    totalWeight += weight;
    if (recentResults[i].ok) weightedCorrect += weight;
  }
  // Blend with light Laplace smoothing so 1/1 isn't falsely treated as 100% mastered
  return ((weightedCorrect + 1.5) / (totalWeight + 3)) * 100;
}

export function computeMasteryScore(params: {
  recentResults: RecentResultEntry[];
  attempts: number;
  correct: number;
  avgResponseMs: number;
  targetMs: number;
  trapErrors: number;
}): number {
  const { recentResults, attempts, correct, avgResponseMs, targetMs, trapErrors } = params;
  if (attempts === 0) return 50;

  const recentAcc = computeRecentAccuracy(recentResults, attempts, correct);
  const rawAcc = ((correct + 1) / (attempts + 2)) * 100;
  const speedScore = computeSpeedScore(avgResponseMs, targetMs);
  const trapRate = trapErrors / Math.max(1, attempts);
  const trapPenalty = Math.min(18, trapRate * 30);

  const score = 0.55 * recentAcc + 0.25 * speedScore + 0.20 * rawAcc - trapPenalty;
  return Number(clamp(score, 0, 100).toFixed(2));
}

export function computeMasteryBand(masteryScore: number, attempts: number): MasteryBand {
  if (attempts === 0) return 'untested';
  if (masteryScore < 50) return 'critical';
  if (masteryScore < 75) return 'needs_drill';
  if (masteryScore < 90) return 'solid';
  return 'mastered';
}

export function computeCardUpdate(params: {
  prevAttempts: number;
  prevCorrect: number;
  prevWrong: number;
  prevAvgMs: number;
  prevEase: number;
  prevIntervalDays: number;
  prevConsecutive: number;
  isPinned: boolean;
  isCorrect: boolean;
  isSkipped?: boolean;
  isTrapError?: boolean;
  responseTimeMs: number;
  targetMs: number;
}) {
  const attempts = params.prevAttempts + 1;
  const correct = params.prevCorrect + (params.isCorrect ? 1 : 0);
  const wrong = params.prevWrong + (params.isCorrect ? 0 : 1);
  const avgResponseMs = Math.round(
    (params.prevAvgMs * params.prevAttempts + params.responseTimeMs) / attempts
  );

  // Speed-Adjusted SM-2 continuous quality grade q in [0..5]
  let quality: number;
  let ease = params.prevEase;
  let consecutive = params.isCorrect ? params.prevConsecutive + 1 : 0;
  let intervalDays = params.prevIntervalDays;

  if (!params.isCorrect) {
    if (params.isTrapError) {
      quality = 0; // Trap distractor miss
      ease = clamp(ease - 0.25, 1.3, 2.8);
    } else {
      quality = 1; // Normal wrong or Skip
      ease = clamp(ease - 0.15, 1.3, 2.8);
    }
    consecutive = 0;
    intervalDays = 1;
  } else if (params.responseTimeMs > params.targetMs * 1.6) {
    // Overtime right: pass, freeze interval growth so speed is re-drilled soon
    quality = 3;
    intervalDays = Math.max(1, Math.round(Math.max(1, params.prevIntervalDays) * 1.15));
  } else if (params.responseTimeMs <= params.targetMs * 0.85) {
    // Reflex right: accelerate interval + bonus ease
    quality = 5;
    ease = clamp(ease + 0.10, 1.3, 2.8);
    intervalDays =
      consecutive === 1 ? 2 : consecutive === 2 ? 4 : Math.max(2, Math.round(Math.max(3, params.prevIntervalDays) * ease));
  } else {
    // On-pace right: standard SM-2 interval growth
    quality = 4;
    intervalDays =
      consecutive === 1 ? 1 : consecutive === 2 ? 3 : Math.max(1, Math.round(Math.max(3, params.prevIntervalDays) * ease));
  }
  ease = Number(ease.toFixed(2));

  // Suppress unused warning while documenting quality semantics
  void quality;

  const nextReviewAt = new Date(
    Date.now() + (!params.isCorrect ? 1000 * 60 * 60 * 4 : intervalDays * 86400 * 1000)
  );

  // Zero-NPA recovery: previously weak card cleared when answered right twice consecutively on pace
  const wasWeak = params.prevWrong > 0 && params.prevConsecutive < 2;
  const npaRecoveredNow = wasWeak && consecutive >= 2 && params.responseTimeMs <= params.targetMs * 1.6;

  const errorRate = wrong / attempts;
  const slowPenalty = clamp((avgResponseMs - params.targetMs) / params.targetMs, 0, 1.5) * 20;
  const recencyPenalty = params.isCorrect ? Math.max(0, 12 - consecutive * 6) : 34;
  const pinBoost = params.isPinned ? 18 : 0;
  const weaknessScore = Number(
    clamp(errorRate * 65 + slowPenalty + recencyPenalty + pinBoost, 0, 100).toFixed(2)
  );

  return {
    attempts,
    correct,
    wrong,
    avgResponseMs,
    easeFactor: ease,
    intervalDays,
    consecutiveCorrect: consecutive,
    nextReviewAt,
    weaknessScore,
    npaRecoveredNow,
  };
}

export function applyEbbinghausDecay(
  rawMastery: number,
  attempts: number,
  lastPracticedAt: Date | string | null
): number {
  if (!lastPracticedAt || attempts === 0) return rawMastery;
  const lastMs = lastPracticedAt instanceof Date ? lastPracticedAt.getTime() : new Date(lastPracticedAt).getTime();
  if (!Number.isFinite(lastMs)) return rawMastery;
  const deltaDays = Math.max(0, (Date.now() - lastMs) / 86400000);
  if (deltaDays < 1) return rawMastery;
  const stability = 14 + 6 * Math.log(1 + attempts);
  const decay = Math.exp(-deltaDays / stability);
  const prior = 45;
  return Number((rawMastery * decay + prior * (1 - decay)).toFixed(2));
}

export function computeEloUpdate(params: {
  playerElo: number;
  difficulty: 1 | 2 | 3;
  isCorrect: boolean;
  responseTimeMs: number;
  targetMs: number;
}): { nextElo: number; delta: number } {
  const betaQ = params.difficulty === 1 ? 1050 : params.difficulty === 2 ? 1200 : 1380;
  const expected = 1 / (1 + Math.pow(10, (betaQ - params.playerElo) / 400));
  const actual =
    params.isCorrect && params.responseTimeMs <= params.targetMs * 1.25
      ? 1
      : params.isCorrect
      ? 0.65
      : 0;
  const delta = Math.round(24 * (actual - expected));
  const nextElo = Math.round(clamp(params.playerElo + delta, 600, 2200));
  return { nextElo, delta: nextElo - params.playerElo };
}

export function getNegativePenalty(examFocus: string): number {
  if (examFocus === 'sbi-po-pre' || examFocus === 'sbi-po-mains' || examFocus === 'sbi-po') {
    return 0.25; // SBI PO Prelims & Mains standard (-1/4)
  }
  return 1 / 3; // RBI Grade A Paper 1 standard (-1/3)
}

export function computeCadreRank(totalXp: number, eloRating: number) {
  const tiers = [
    { tier: 1, title: 'Probationary Desk', minXp: 0 },
    { tier: 2, title: 'Junior Officer', minXp: 350 },
    { tier: 3, title: 'Assistant Manager Gr-A', minXp: 900 },
    { tier: 4, title: 'Manager Gr-B', minXp: 1800 },
    { tier: 5, title: 'MPC Fellow', minXp: 3500 },
  ];
  let current = tiers[0];
  let next: (typeof tiers)[number] | null = tiers[1];
  for (let i = 0; i < tiers.length; i++) {
    if (totalXp >= tiers[i].minXp) {
      current = tiers[i];
      next = tiers[i + 1] ?? null;
    }
  }
  return {
    title: current.title,
    tier: current.tier,
    nextTitle: next ? next.title : null,
    xpToNext: next ? Math.max(0, next.minXp - totalXp) : 0,
    eloRating,
  };
}

export function previousCalendarDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}
