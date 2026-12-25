export interface SecondaryMethodCard {
  badge: string;
  methodName: string;
  coreTrick: string;
  whenToUse: string;
  quickSteps: string[];
}

export interface MethodComparison {
  samplePrompt: string;
  normalLabel?: string;
  normalSec: string;
  normalWay: string[];
  smartLabel?: string;
  smartSec: string;
  smartWay: string[];
  answer: string;
  whyFaster: string;
}

export interface VisualFlowStep {
  label: string;
  hint: string;
}

export interface ConceptMasteryGuide {
  /** 1–2 sentence everyday analogy making the concept click instantly. */
  intuitiveHook: string;
  /** Companion shortcut method: Kaushik Mohanty (Career Definer) for Quant; Zero-Error Visual Logic for Reasoning. */
  companionMethod: SecondaryMethodCard;
  /** Side-by-side Slow Textbook Way vs Topper Shortcut Way. */
  comparison: MethodComparison;
  /** 3–4 crisp step mental decision blueprint for solving any problem in this chapter. */
  mentalBlueprint: VisualFlowStep[];
}
