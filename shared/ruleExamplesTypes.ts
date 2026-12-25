export interface RuleQuickExample {
  /** Short 2–5 word label describing the exact pattern or trap demonstrated. */
  title?: string;
  /** Complete, self-contained mini-question or scenario. */
  prompt: string;
  /** Step-by-step walkthrough lines (2–5 crisp steps) explaining every move clearly. */
  steps: string[];
  /** Clear final answer (with optional brief verification check). */
  answer: string;
  /** Optional 1-line takeaway reinforcing why the rule works or the trap to avoid. */
  takeaway?: string;
}
