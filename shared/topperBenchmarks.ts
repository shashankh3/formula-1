import { ExamFocus, SkillPillarId } from './types';

export interface TopperPillarTarget {
  targetScore: number;
  accuracyPct: number;
  avgSec: number;
  examWeightLabel: string;
  marksPerSection: number; // approx marks share in Quant/Reasoning section for ROI estimate
}

export interface TrackTopperProfile {
  examFocus: ExamFocus;
  label: string;
  referenceNote: string;
  overall: {
    accuracyPct: number;
    avgResponseMs: number;
    nesrScore: number;
    netEvPerAttempt: number;
    smartSkipRatePct: number;
    npaRatioPct: number;
    eloRating: number;
    cutoffPct: number;
  };
  pillars: Record<SkillPillarId, TopperPillarTarget>;
}

/**
 * Curated practice reference benchmarks aligned to published RBI Grade A (Paper 1: 50 Q + 50 R),
 * SBI PO Prelims (revised 2025: 30 Q + 30 R + 40 Eng), and SBI PO Mains Quant & Reasoning structures.
 * Note: `cutoffPct` represents QuantFlow's internal accuracy/readiness target bar (NOT official raw exam cutoffs),
 * and `avgSec` reflects rapid micro-drill flashcard pacing (not full-length exam question pacing).
 */
export const TOPPER_BENCHMARKS: Record<ExamFocus, TrackTopperProfile> = {
  'rbi-grade-a': {
    examFocus: 'rbi-grade-a',
    label: 'RBI Grade A Topper (99%ile Ref)',
    referenceNote:
      'Paper 1 (−⅓ penalty, 45m / 50 Qs / 50 marks each for Q & R): avgSec = rapid drill target; Target % = QuantFlow readiness bar.',
    overall: {
      accuracyPct: 90,
      avgResponseMs: 6500,
      nesrScore: 82,
      netEvPerAttempt: 0.87,
      smartSkipRatePct: 12,
      npaRatioPct: 5,
      eloRating: 1480,
      cutoffPct: 78,
    },
    pillars: {
      speed_math: { targetScore: 90, accuracyPct: 95, avgSec: 4.5, examWeightLabel: '10–12% Q', marksPerSection: 6 },
      series_quad: { targetScore: 88, accuracyPct: 93, avgSec: 6.5, examWeightLabel: '16–20% Q', marksPerSection: 9 },
      di_ratios: { targetScore: 85, accuracyPct: 90, avgSec: 7.5, examWeightLabel: '30% Q', marksPerSection: 15 },
      mains_logic: { targetScore: 78, accuracyPct: 86, avgSec: 9.0, examWeightLabel: '14–16% Q/R', marksPerSection: 8 },
      arithmetic: { targetScore: 82, accuracyPct: 88, avgSec: 8.0, examWeightLabel: '24% Q', marksPerSection: 12 },
      reasoning: { targetScore: 86, accuracyPct: 92, avgSec: 6.5, examWeightLabel: '45m / 50 Qs R', marksPerSection: 50 },
    },
  },
  'sbi-po-pre': {
    examFocus: 'sbi-po-pre',
    label: 'SBI PO Prelims Topper (99%ile Ref)',
    referenceNote:
      'Revised 2025 pattern (30 Q + 30 R + 40 Eng, 20m each, −¼ penalty): avgSec = rapid drill target; Target % = QuantFlow accuracy bar (historical UR overall cutoff ~58–62/100).',
    overall: {
      accuracyPct: 92,
      avgResponseMs: 5800,
      nesrScore: 85,
      netEvPerAttempt: 0.90,
      smartSkipRatePct: 10,
      npaRatioPct: 4,
      eloRating: 1520,
      cutoffPct: 80,
    },
    pillars: {
      speed_math: { targetScore: 92, accuracyPct: 96, avgSec: 4.0, examWeightLabel: '10–13% Q', marksPerSection: 4 },
      series_quad: { targetScore: 90, accuracyPct: 95, avgSec: 5.5, examWeightLabel: '20–27% Q', marksPerSection: 7 },
      di_ratios: { targetScore: 88, accuracyPct: 92, avgSec: 6.8, examWeightLabel: '30–35% Q', marksPerSection: 10 },
      mains_logic: { targetScore: 75, accuracyPct: 85, avgSec: 8.5, examWeightLabel: '0–5% Q/R', marksPerSection: 1 },
      arithmetic: { targetScore: 84, accuracyPct: 89, avgSec: 7.5, examWeightLabel: '25–30% Q', marksPerSection: 8 },
      reasoning: { targetScore: 90, accuracyPct: 94, avgSec: 5.5, examWeightLabel: '30 Qs / 20m R', marksPerSection: 30 },
    },
  },
  'sbi-po-mains': {
    examFocus: 'sbi-po-mains',
    label: 'SBI PO Mains Topper (99%ile Ref)',
    referenceNote:
      'Data Analysis + Reasoning (−¼ penalty, high-selection accuracy): avgSec = rapid drill target; Target % = QuantFlow accuracy bar (2026 Mains total 230 marks: Obj 200 + Desc 30; actual UR cutoffs were 87.5/250 in 2024, 75/250 in 2025).',
    overall: {
      accuracyPct: 86,
      avgResponseMs: 8200,
      nesrScore: 74,
      netEvPerAttempt: 0.82,
      smartSkipRatePct: 22,
      npaRatioPct: 7,
      eloRating: 1450,
      cutoffPct: 68,
    },
    pillars: {
      speed_math: { targetScore: 84, accuracyPct: 92, avgSec: 5.0, examWeightLabel: '5–8% DA', marksPerSection: 4 },
      series_quad: { targetScore: 80, accuracyPct: 88, avgSec: 8.0, examWeightLabel: '8–12% DA', marksPerSection: 6 },
      di_ratios: { targetScore: 82, accuracyPct: 87, avgSec: 9.0, examWeightLabel: '45–55% DA', marksPerSection: 22 },
      mains_logic: { targetScore: 80, accuracyPct: 85, avgSec: 9.5, examWeightLabel: '20–25% DA/R', marksPerSection: 14 },
      arithmetic: { targetScore: 78, accuracyPct: 84, avgSec: 9.0, examWeightLabel: '12–18% DA', marksPerSection: 8 },
      reasoning: { targetScore: 80, accuracyPct: 86, avgSec: 8.5, examWeightLabel: 'Reasoning Sec', marksPerSection: 25 },
    },
  },
};

export function estimatePercentileBand(
  nesrScore: number,
  attemptedCount: number,
  topperNesr: number
): { label: string; isCalibrating: boolean; approxPct: number | null } {
  if (attemptedCount < 10) {
    return {
      label: `Calibrating (${attemptedCount}/10 Qs)`,
      isCalibrating: true,
      approxPct: null,
    };
  }
  const ratio = topperNesr > 0 ? nesrScore / topperNesr : 0;
  if (ratio >= 1.0) return { label: '99th+ %ile Pace', isCalibrating: false, approxPct: 99 };
  if (ratio >= 0.9) return { label: '93–98th %ile Pace', isCalibrating: false, approxPct: 95 };
  if (ratio >= 0.78) return { label: '82–92nd %ile Pace', isCalibrating: false, approxPct: 87 };
  if (ratio >= 0.65) return { label: '68–81st %ile Pace', isCalibrating: false, approxPct: 74 };
  if (ratio >= 0.5) return { label: '50–67th %ile Pace', isCalibrating: false, approxPct: 58 };
  return { label: 'Under 50th %ile Pace', isCalibrating: false, approxPct: 35 };
}
