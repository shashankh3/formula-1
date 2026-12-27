function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic Fisher-Yates shuffle keyed by a string seed.
 * Ensures runtime option order is randomized without hydration jitter.
 */
export function seededShuffleItems<T>(items: readonly T[], seed: string): T[] {
  const rng = mulberry32(hashSeed(seed));
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const UNSHUFFLABLE_RE =
  /\b(?:all of the above|none of the above|both [a-e]|all [a-e]|neither [a-e])\b/i;

/**
 * Shuffles MCQ options deterministically unless an option explicitly depends on
 * fixed A–E ordering ("All of the above", "None of the above", "Both A and B").
 */
export function shuffleMcqOptions(options: readonly string[], seed: string): string[] {
  if (options.length < 2) return [...options];
  if (options.some((opt) => UNSHUFFLABLE_RE.test(opt))) return [...options];
  return seededShuffleItems(options, seed);
}

/**
 * Returns true when option text already embeds a segment tag like `(A) `, `(B) `.
 * Callers can omit the outer letter badge so segment letters never collide with UI letters.
 */
export function hasEmbeddedSegmentTag(option: string): boolean {
  return /^\([A-E]\)\s/.test(option.trim());
}
