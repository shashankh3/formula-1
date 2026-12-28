/**
 * Signature shortcut tricks, named mental-math approaches, step-by-step "why it works"
 * breakdowns, and exam drills for all 24 Quant chapters.
 * Verified for mathematical accuracy and written so no shortcut skips the reason behind a step.
 */
export interface SpeedTrickBreakdown {
  title: string;
  example: string;
  steps: string[];
  why: string;
  result: string;
  watchOut?: string;
}

export interface NavneetTiwariChapterTip {
  methodName: string;
  coreTrick: string;
  speedHabits: string[];
  breakdowns?: SpeedTrickBreakdown[];
  dailyDrill: string;
}

export const NAVNEET_TIWARI_TIPS: Record<string, NavneetTiwariChapterTip> = {
  'q-vbodmas-digitalsum': {
    methodName: 'One-Line Mental Calc & Multiplication Hacks',
    coreTrick:
      'Replace column arithmetic with fast algebraic patterns: Just-Double (n × 2n = 2n²), fraction swaps for ×5/15/25/75/125/625, 9’s complement for ×99/999, slide-and-add for ×11, and Base Method (scaling around 100, 200, or 1,000).',
    speedHabits: [
      'Just-Double: n × 2n = 2n² → square n first, then double once (14 × 28 = 2 × 196 = 392).',
      '×5/15/25/75/125/625 swap: rewrite each as a power of 10 divided by 2, 4, 8, or 16 (e.g. ×25 = ×100÷4).',
      'Decimal combo: split whole + simple fraction (32 × 5.75 = 32×5 + 32×3/4 = 160 + 24 = 184).',
      '×99 / ×999 (digits(n) ≤ count of 9s): write (n − 1), then subtract each digit of (n − 1) from 9.',
      '×11 slide: keep outer digits and add neighbors in the middle (carry 1 left if a sum ≥ 10).',
      'Same tens & units sum to 10 (32 × 38): [t×(t+1)] | [u₁×u₂] = 12 | 16 = 1,216.',
      'Base Method (opposite signs, e.g. 212 × 198): (cross-sum × Base) − (d₁ × d₂) = 42,000 − 24 = 41,976.',
    ],
    breakdowns: [
      {
        title: '×999 Complement Trick',
        example: '564 × 999',
        steps: [
          'Rewrite 999 as (1,000 − 1), so 564 × 999 = 564,000 − 564.',
          'Borrow 1 from 564 to split the subtraction cleanly: 564,000 − 564 = (563,000) + (1,000 − 564).',
          'To avoid carrying while subtracting from 1,000, rewrite 1,000 − 564 as 999 − (564 − 1) = 999 − 563.',
          'Subtract each digit of 563 from 9: (9−5)(9−6)(9−3) = 436.',
          'Join left + right: 563 | 436 = 563,436.',
        ],
        why: 'Subtracting 1 from 564 pays for swapping 1,000 into 999, which lets every digit subtract from 9 with zero borrowing.',
        result: '563,436',
        watchOut: 'Works only when digits(n) ≤ count of 9s. Pad leading zeros if shorter (42 × 999 → 041 | 958 = 41,958). If longer (1,234 × 999), compute 1,234,000 − 1,234 directly.',
      },
      {
        title: 'Fraction Multipliers (×5, ×15, ×25, ×75, ×125, ×625)',
        example: '24 × 15  |  64 × 125  |  32 × 5.75',
        steps: [
          '×5 = ×10 ÷ 2 | ×25 = ×100 ÷ 4 | ×125 = ×1,000 ÷ 8 | ×625 = ×10,000 ÷ 16.',
          '×15 = (n × 10) + half of (n × 10) → 24 × 15 = 240 + 120 = 360 (even for odd n: 25 × 15 = 250 + 125 = 375).',
          '×75 = ×300 ÷ 4 (since 75 = 3/4 of 100) → 32 × 75 = (32 ÷ 4) × 300 = 2,400.',
          '×125: 64 × 125 = (64 ÷ 8) × 1,000 = 8,000.',
          '32 × 5.75: 5.75 = 5 + 3/4 → (32 × 5) + (32 × 3/4) = 160 + 24 = 184.',
        ],
        why: 'Because 5 = 10/2, 25 = 100/4, and 125 = 1000/8, multiplying by powers of 5 becomes a tiny halving (÷2, ÷4, ÷8) plus adding zeros.',
        result: '360  |  8,000  |  184',
      },
      {
        title: 'Base Method (One Above, One Below)',
        example: '212 × 198  (Base = 200)',
        steps: [
          'Write each number as Base + gap: 212 = (200 + 12) and 198 = (200 − 2).',
          'Expand: (200 + 12)(200 − 2) = 200² + 200×(12 − 2) + (12 × −2).',
          'Factor 200 out of the first two terms: 200 × (200 + 12 − 2) = 200 × 210 = 42,000.',
          'Notice 200 + 12 − 2 is simply the cross-sum: 212 − 2 = 210 (or 198 + 12 = 210).',
          'Add the last term (+12 × −2 = −24): 42,000 − 24 = 41,976.',
        ],
        why: 'Opposite signs (+12 and −2) multiply to a negative product (−24), so you subtract 24. When both gaps share the same sign (+ and +, or − and −), their product is positive and you ADD.',
        result: '41,976',
      },
      {
        title: 'Same Tens, Units Sum to 10 & ×11 Slide',
        example: '32 × 38  |  58 × 11',
        steps: [
          '32 × 38 = (30 + 2)(30 + 8) = 900 + 30×(2+8) + 2×8. Because 2 + 8 = 10, the middle term turns into 300!',
          'Combine 900 + 300 = 1,200 = (3 × 4) × 100, then drop 2 × 8 = 16 in the last two places → 1,216.',
          '58 × 11 = 58 × (10 + 1) = 580 + 58. Written by place value: 5 | (5+8) | 8 = 5 | 13 | 8.',
          'Carry the 1 left from 13 into 5 → (5+1) | 3 | 8 = 638.',
        ],
        why: 'Units adding to 10 turns the cross term into exactly one extra ten times t, which is why t×t + t compresses to t×(t+1).',
        result: '1,216  |  638',
        watchOut: 'Always reserve TWO digits on the right for u₁ × u₂: for 41 × 49, write 1 × 9 as "09" → 2,009 (never 209).',
      },
    ],
    dailyDrill: 'Warm-up drill: solve 20 mixed mental calc prompts (×15, ×25, ×99, n×2n, Base Method) with zero pen.',
  },
  'q-approximation': {
    methodName: 'Recurring-Bar Snap & Partition Rounding',
    coreTrick:
      'Break messy expressions into clean chunks (whole numbers vs fractions) and snap ugly decimals immediately to known fraction families. For repeating bar decimals, shift the decimal point with ×10, ×100, or ×1,000 so the infinite tail cancels out completely.',
    speedHabits: [
      'Pure bar (0.4̅ = 0.444…): 1 repeating digit → put over one 9 → 4/9.',
      'Mixed bar (0.35̅2̅ = 0.3525252…, bar on 5 & 2): (full digits − non-bar digits) ÷ (9s for bar, 0s for non-bar) = (352 − 3)/990 = 349/990.',
      'Partition big divisions: split into easy multiples of the divisor → 1,459 ÷ 12 = (1,200 + 240 + 12 + 7) ÷ 12 = 121 + 7/12 ≈ 121.58.',
      'Prime ÷19 & ÷29 chains (proper fractions only): each quotient q is the next decimal digit; pass (r × 10 + q) as the next dividend.',
      'Balanced rounding: check option gaps first; for × nudge one UP and one DOWN (↑×↓), for ÷ nudge BOTH the same way (↑÷↑).',
    ],
    breakdowns: [
      {
        title: 'Pure Recurring Bar: 0.4̅ = 0.444…',
        example: 'Why is 0.444… equal to 4/9 (and NOT 4/10)?',
        steps: [
          'Call the decimal x:   x = 0.444444…',
          'Multiply by 10 (1 repeating digit = move decimal 1 step right):   10x = 4.444444…',
          'Subtract the first line from the second:   10x − x = 4.444444… − 0.444444…',
          'Every repeating 4 after the decimal cancels identically, leaving:   9x = 4',
          'Divide by 9:   x = 4/9.',
        ],
        why: 'If it stopped at 0.4, it would be 4/10. Because the 4s go on forever, subtracting 1x from 10x leaves 9x — that is where the 9 comes from!',
        result: '4/9',
      },
      {
        title: 'Mixed Recurring Bar: 0.35̅2̅ = 0.3525252… (Why −3 and Why 990?)',
        example: 'Convert 0.35̅2̅ (bar on BOTH 5 and 2) to an exact fraction.',
        steps: [
          'Call the decimal x:   x = 0.352525252…  (3 does NOT repeat; 52 repeats forever).',
          'Line 1 — push ALL digits up to the end of the first repeat left of the decimal (×1,000, 3 places):   1,000x = 352.525252…',
          'Line 2 — push ONLY the non-repeating digit "3" left of the decimal (×10, 1 place):   10x = 3.525252…',
          'Notice BOTH lines now have the EXACT SAME infinite tail (.525252…)!',
          'Subtract Line 2 from Line 1:   (1,000 − 10)x = 352.525252… − 3.525252…   ⇒   990x = 352 − 3 = 349.',
          'Divide by 990:   x = 349/990.',
        ],
        why: 'We did "− 3" because 10x = 3.5252… is the exact chunk we subtracted to wipe out the infinite .5252… tail — leaving 352 − 3! And 990 comes directly from 1,000 − 10 (two 9s for the 2 barred digits "52", one 0 for the 1 unbarred digit "3").',
        result: '349/990',
        watchOut: 'Compare when the bar is ONLY on 2 (0.35222…): now BOTH 3 and 5 are unbarred, so subtract 100x = 35.222… from 1,000x = 352.222… → 900x = 352 − 35 = 317 → 317/900!',
      },
      {
        title: 'Partition Big Division: 1,459 ÷ 12',
        example: 'Divide 1,459 by 12 mentally with zero long-division grid.',
        steps: [
          'Pull out the biggest easy multiple of 12:   1,200 ÷ 12 = 100  (259 left).',
          'Pull out the next easy multiple of 12:   240 ÷ 12 = 20  (19 left).',
          'Pull out one more 12:   12 ÷ 12 = 1  (7 left).',
          'Add the whole pieces:   100 + 20 + 1 = 121, with remainder 7/12.',
          'Convert 7/12:   6/12 = 0.50 and 1/12 ≈ 0.0833  →  0.50 + 0.0833 = 0.5833…',
        ],
        why: 'Division distributes over addition: (a + b + c) ÷ d = a÷d + b÷d + c÷d. Carving off known multiples of 12 keeps every step effortless.',
        result: '121 + 7/12 ≈ 121.58',
      },
      {
        title: '÷19 & ÷29 Chains (Where q Comes From & Why r×10 + q Works)',
        example: 'Compute 1 ÷ 19  and  1 ÷ 29  digit-by-digit mentally.',
        steps: [
          '÷19 rule: repeatedly ÷2; EACH quotient q is the next decimal digit; next dividend = r×10 + q.',
          '÷19 trace (1÷19): 1÷2 → q=0, r=1 → next 10 | 10÷2 → q=5, r=0 → next 5 | 5÷2 → q=2, r=1 → next 12 | 12÷2 → q=6, r=0 → next 6 | 6÷2 → q=3, r=0 → next 3 | 3÷2 → q=1, r=1 → next 11.',
          '÷19 result: read the q digits in order → 0.052631… (check: 19 × 0.052631 ≈ 0.99999!).',
          '÷29 rule: exact same idea, repeatedly ÷3, next dividend = r×10 + q.',
          '÷29 trace (1÷29): 1÷3 → q=0, r=1 → next 10 | 10÷3 → q=3, r=1 → next 13 | 13÷3 → q=4, r=1 → next 14 | 14÷3 → q=4, r=2 → next 24 | 24÷3 → q=8, r=0 → next 8.',
          '÷29 result: read the q digits in order → 0.03448… (check: 29 × 0.03448 ≈ 0.99992!).',
        ],
        why: 'In normal long division of d ÷ 19, after taking digit q/10, the new remainder is 10d − 19q. Writing d = 2q + r turns that into 10(2q + r) − 19q = 20q + 10r − 19q = 10r + q! Same trick for ÷29: d = 3q + r gives 10d − 29q = 10r + q. (In general, it works for any 10k − 1 using ÷k!)',
        result: '1/19 = 0.052631…  |  1/29 = 0.03448…',
        watchOut: 'ALWAYS make it a proper fraction first (numerator < denominator): e.g. 23/19 = 1 + 4/19, then run the chain on 4. Otherwise q becomes 2 digits and you would have to carry.',
      },
      {
        title: 'Balanced Rounding (Why ↑×↓ for Multiply, ↑÷↑ for Divide)',
        example: '49 × 21 (multiply)  vs  396 ÷ 19 (divide)',
        steps: [
          'Multiply (49 × 21): bump 49 UP to 50 (+1) and 21 DOWN to 20 (−1) → 50 × 20 = 1,000.',
          'Compare with rounding both UP (50 × 22 = 1,100) — double UP drifted +71 away from exact 1,029! Opposite nudges kept it only −29 away.',
          'Divide (396 ÷ 19): bump numerator UP to 400 (+4) AND denominator UP to 20 (+1) → 400 ÷ 20 = 20.',
          'Why same way? Raising the top makes a fraction bigger, while raising the bottom makes it smaller — the two nudges fight each other and cancel! Exact = 20.84 (very close).',
        ],
        why: 'Always think of the direction of error: in a × b, both factors pull the product UP; in a ÷ b, a pulls UP while b pulls DOWN.',
        result: '≈ 1,000 (exact 1,029)  |  ≈ 20 (exact 20.84)',
      },
    ],
    dailyDrill: 'Convert 10 tricky decimal sums and 5 recurring-bar decimals mentally in under 60 seconds.',
  },
  'q-pct-fractions': {
    methodName: 'Dal Badlu, Complementary %, Zoom & Branch Method',
    coreTrick:
      'Replace decimal % multiplication with four exact shortcuts: Complementary % (when weights sum to 100%), Zoom Approach (jump straight to fraction multiplier), Dal Badlu (swap a% of b = b% of a), and Branch Method (track remaining balance step by step).',
    speedHabits: [
      'Complementary % (a% + (100−a)% = 100%): hold the smaller number fixed and take the BIGGER number’s % of the gap.',
      'Zoom Approach: +1/6 means 6 units become 7 (×7/6); −1/5 means 5 units become 4 (×4/5).',
      'Dal Badlu (Symbol Shift): a% of b = b% of a, so move the % sign onto whichever side divides cleanly by 100.',
      'Branch Method ("x% of remaining"): draw Spend vs Left branches so each % multiplies ONLY the leftover branch.',
      'Perimeter Pitfall: +10% on all sides stretches 1D perimeter by +10%, NOT +21% (only 2D area gets +21%).',
    ],
    breakdowns: [
      {
        title: 'Complementary % Hack (Why Use the BIGGER Number’s %?)',
        example: '25% of 73 + 75% of 85',
        steps: [
          'Notice 25% + 75% = 100%. Split the bigger number (85) into 73 + 12.',
          'Rewrite: 25% of 73 + 75% of (73 + 12).',
          'Group the 73s: (25% + 75%) of 73 = 100% of 73 = 73!',
          'What is left over? Only 75% of 12 (notice 75% was attached to 85, the BIGGER number!).',
          '75% = 3/4 → 3/4 × 12 = 9 → add 73 + 9 = 82.',
        ],
        why: 'Splitting 85 = 73 + 12 merges both weights on 73 into 100% (= 73), leaving only the extra 12 multiplied by 85’s percentage (75%).',
        result: '82',
        watchOut: 'Never grab 25% of 12 — 25% only belongs to 73, NOT 85. Always take the % attached to the larger number.',
      },
      {
        title: 'Dal Badlu (Why a% of b = b% of a)',
        example: '24% of 25',
        steps: [
          'Write out what "%" means:   24% of 25 = (24 / 100) × 25.',
          'Multiplication commutes, so slide the ÷100 under 25 instead:   24 × (25 / 100) = 25% of 24.',
          '25% is just 1/4 → 1/4 of 24 = 6.',
        ],
        why: '"% of" is simply (a × b) ÷ 100 — putting the ÷100 under either a or b gives the exact same product.',
        result: '6',
      },
      {
        title: 'Zoom Approach ("Numerator Brings the Change")',
        example: 'Adding 16.66% to N gives 490. Find N.',
        steps: [
          'Convert 16.66% (= 16⅔%) to exact fraction 1/6.',
          'Think of the original number N as 6 equal slices (the denominator = base).',
          'Adding 1/6 adds 1 slice (the numerator = change) → new value = 6 + 1 = 7 slices.',
          'So 7 slices = 490 → 1 slice = 490 ÷ 7 = 70 → original 6 slices = 6 × 70 = 420.',
        ],
        why: 'In a/b, b is always the untouched 100% starting pie and a is the slice added or removed — so you never need x + 0.1666x = 490.',
        result: '420',
      },
      {
        title: 'Branch Method ("x% of Remaining")',
        example: 'Spend 20% of salary on rent, then 25% of the REMAINING on food. ₹600 left — find salary.',
        steps: [
          'Start with 100 units of salary.',
          'Branch 1 (Rent 20%): 20 spent, 80 units REMAIN.',
          'Branch 2 (Food = 25% of 80, NOT 100!): 1/4 × 80 = 20 spent, 80 − 20 = 60 units left.',
          'Set 60 units = ₹600 → 1 unit = ₹10 → original 100 units = ₹1,000.',
          '(One-line fraction version: Salary × 4/5 × 3/4 = 600 → Salary × 3/5 = 600 → ₹1,000.)',
        ],
        why: 'Subtracting 20% + 25% = 45% wrongly takes food from the full 100 instead of the remaining 80. Branching guarantees each % only hits what is actually left.',
        result: '₹1,000',
      },
    ],
    dailyDrill: 'Practice 5 complementary % pairs (e.g., 37% of 40 + 63% of 60), 3 Dal Badlu swaps, and 10 Zoom multipliers daily.',
  },
  'q-squares-cubes-roots': {
    methodName: 'Cube Ratio Row & Non-Perfect √ Trick',
    coreTrick:
      'Build 2-digit cubes (especially 11³–19³) from the binomial expansion in one horizontal row, estimate non-perfect square roots in 5 seconds with linear approximation, and lock ends-in-5 squares and decimal-place root rules.',
    speedHabits: [
      '4-slot cube row for (1b)³: write [1 | b | b² | b³], double the middle two slots, then carry right→left.',
      'Non-perfect √x ≈ √n + (x − n) ÷ (2√n), picking the closest perfect square n (below OR above x).',
      'Decimal roots: ignore the dot, take the root, then divide decimal places by 2 (for √) or 3 (for ∛).',
      'Ends-in-5 squares: (t × (t + 1)) | 25 — e.g. 95² = (9 × 10) | 25 = 9,025 (and reverse it for √9,025!).',
    ],
    breakdowns: [
      {
        title: '4-Slot Cube Row (Where Doubling the Middle Comes From)',
        example: 'Compute 18³',
        steps: [
          'Algebra behind it: (a + b)³ = a³ + 3a²b + 3ab² + b³. Split 3 = 1 + 2!',
          'Write Row 1 as [a³ | a²b | ab² | b³]. For 18 (a=1, b=8): [1 | 8 | 64 | 512].',
          'Write Row 2 as double the middle two (= the remaining 2a²b and 2ab²): [0 | 16 | 128 | 0].',
          'Add columns: [1 | 24 | 192 | 512] — that equals exactly 1(a³) + 3(a²b) + 3(ab²) + 1(b³)!',
          'Carry right→left keeping 1 digit per slot: 512 → write 2, carry 51; 192+51=243 → write 3, carry 24; 24+24=48 → write 8, carry 4; 1+4=5.',
        ],
        why: 'Doubling the middle pair is literally a fast way to compute the "3" coefficients in (a + b)³ = a³ + 3a²b + 3ab² + b³ without multiplying by 3.',
        result: '5,832',
        watchOut: 'Always keep strictly ONE digit per slot as you carry right→left (remember 512 sends 51, not 5, left).',
      },
      {
        title: 'Non-Perfect Square Root: √x ≈ √n + (x − n) ÷ (2√n)',
        example: 'Estimate √52 (and √47)',
        steps: [
          'Pick nearest perfect square n = 49, so √n = 7 and gap = 52 − 49 = +3.',
          'Plug in: √52 ≈ 7 + 3 ÷ (2 × 7) = 7 + 3/14 ≈ 7 + 0.214 = 7.214 (exact is 7.2111!).',
          'Why 2√n on the bottom? Between 7² (= 49) and 8² (= 64), the gap is 64 − 49 = 15 ≈ 2×7 + 1. One unit of √ adds roughly 2√n to the square!',
          'Works below n too: √47 ≈ 7 + (47 − 49)/14 = 7 − 2/14 = 7 − 0.143 ≈ 6.86 (exact is 6.8557!).',
        ],
        why: 'From (r + e)² = r² + 2re + e²: dropping the tiny e² gives x − n ≈ 2re, so the tiny correction is e ≈ (x − n) ÷ (2r).',
        result: '≈ 7.21  |  ≈ 6.86',
      },
      {
        title: 'Decimal Places Inside √ and ∛',
        example: '√0.4096  and  ∛0.008',
        steps: [
          '0.4096 = 4,096 ÷ 10,000 (4 decimal places = 10⁴ on the bottom).',
          'Take √ top and bottom: √4,096 = 64 and √10,000 = 100 (= 10², half of 4!).',
          'So 64 ÷ 100 = 0.64 (4 ÷ 2 = 2 decimal places).',
          'Similarly ∛0.008 = ∛(8 / 1,000) = 2 / 10 = 0.2 (3 ÷ 3 = 1 decimal place).',
        ],
        why: 'Taking √ cuts a power of 10 in half (10⁴ → 10²); taking ∛ divides it by 3 (10³ → 10¹).',
        result: '0.64  |  0.2',
        watchOut: 'If decimal places aren’t divisible by 2 (like √0.9 = √0.90), pad a zero so it has even places — √0.9 ≠ 0.3!',
      },
    ],
    dailyDrill: 'Recite cubes 11³–20³ once and estimate 5 non-perfect roots (√29, √41, √68, √87, √130) mentally.',
  },
  'q-number-system': {
    methodName: 'Origin-of-Numbers & Consecutive-Sum Hacks',
    coreTrick:
      'Pair Gauss’s 1-second consecutive sum formula with instant power-of-5 division (÷5 = ×2, ÷25 = ×4, ÷125 = ×8) and co-prime divisor splits so number puzzles never turn into brute-force arithmetic.',
    speedHabits: [
      'Sum 1 to n = n(n+1)/2 (pair first + last, second + second-last) → 1 to 100 = 50 pairs × 101 = 5,050.',
      'Divide by 5/25/125: multiply top & bottom by 2, 4, or 8 to turn the divisor into 10, 100, or 1,000.',
      'Co-prime divisibility splits: 36 = 4 × 9, 72 = 8 × 9, 88 = 8 × 11 (test both factors separately!).',
    ],
    breakdowns: [
      {
        title: 'Gauss Consecutive Sum: 1 + 2 + … + n',
        example: '1 + 2 + … + 100',
        steps: [
          'Pair the outermost numbers walking inward: (1 + 100) = 101, (2 + 99) = 101, (3 + 98) = 101…',
          'With 100 numbers, you get exactly 100 ÷ 2 = 50 matching pairs.',
          'Multiply pairs × pair-sum: 50 × 101 = 5,050.',
        ],
        why: 'Every step forward adds 1 and every step backward subtracts 1, so every pair holds the exact same sum (First + Last). That produces n/2 identical sums of (n + 1).',
        result: '5,050',
        watchOut: 'Only works cleanly when the gap between neighbors is constant (arithmetic progression). For a list starting at a instead of 1, use (count ÷ 2) × (First + Last).',
      },
      {
        title: 'Divide by 5 / 25 / 125 (Zero Long Division)',
        example: '1,257 ÷ 125',
        steps: [
          'Multiply BOTH top and bottom by 8 (value stays unchanged because 8/8 = 1):',
          '(1,257 × 8) ÷ (125 × 8) = 10,056 ÷ 1,000.',
          'Dividing by 1,000 just shifts the decimal 3 places left → 10.056.',
          'Same logic: ÷5 = (×2) ÷ 10 (1 place)  |  ÷25 = (×4) ÷ 100 (2 places).',
        ],
        why: '5×2 = 10, 25×4 = 100, and 125×8 = 1,000 — multiplying by 2, 4, or 8 turns an awkward divisor into a clean decimal shift.',
        result: '10.056',
      },
      {
        title: 'Why Co-Prime Splits Work (and Non-Co-Prime Fails!)',
        example: 'Divisibility by 72 vs 12',
        steps: [
          '72 = 8 × 9, and HCF(8, 9) = 1 (co-prime — they share NO prime factors). So divisible by both 8 and 9 guarantees divisible by 72.',
          'Test last 3 digits ÷ 8 AND sum of digits ÷ 9.',
          'Counter-example: testing 2 AND 6 for divisibility by 12 FAILS on 18 (18 divides by 2 and 6, yet NOT 12) because HCF(2, 6) = 2 ≠ 1!',
        ],
        why: 'Two co-prime factors share zero overlapping primes, so their product divides the number if and only if both factors divide it individually.',
        result: 'Use 4×9 for 36, 8×9 for 72, 8×11 for 88',
      },
    ],
    dailyDrill: 'Test divisibility by 8, 9, 11, and 37 on 5 random 4-digit numbers every morning.',
  },
  'q-hcf-lcm-primes': {
    methodName: 'Magic Number 37 & 1–100 Table Partition',
    coreTrick:
      'Memorize one golden identity — 37 × 3 = 111 — to crush every 3-digit repdigit instantly, and use left-to-right digit partitioning to recite any multiplication table from 1 to 100 in seconds.',
    speedHabits: [
      'Magic 37: for any 3-digit repdigit kkk (111 to 999), kkk ÷ 37 = 3k = k + k + k (e.g. 666 ÷ 37 = 18).',
      'Reverse snap: 37 × 3m = (37 × 3) × m = 111 × m (e.g. 37 × 12 = 111 × 4 = 444).',
      'Mental table (1–100): split tens and units left-to-right (67 × 4 = 60×4 + 7×4 = 240 + 28 = 268).',
      'Cancel prime factors BEFORE taking % (52/130 → divide by 13 → 4/10 = 40%).',
    ],
    breakdowns: [
      {
        title: 'Why kkk ÷ 37 = k + k + k',
        example: '666 ÷ 37  and  37 × 36',
        steps: [
          'Factor 666 = 6 × 111, and note 111 = 3 × 37 (30×3 + 7×3 = 90 + 21 = 111).',
          'So 666 ÷ 37 = (6 × 3 × 37) ÷ 37 = 6 × 3 = 18 — which is the same as adding the digits 6 + 6 + 6 = 18!',
          'In reverse: 37 × 36 = 37 × (3 × 12) = 111 × 12 = (100 + 10 + 1) × 12 = 1,200 + 120 + 12 = 1,332.',
        ],
        why: '37 divides 111 exactly 3 times, so every copy of 111 equals 3×37 — therefore k copies (kkk) equal 3k × 37 = (k + k + k) × 37.',
        result: '18  |  1,332',
        watchOut: 'The digit-sum rule works ONLY for 3-digit identical repdigits (111, 222, …, 999) divided by 37 — not random numbers like 456.',
      },
      {
        title: 'Left-to-Right Mental Tables (1–100)',
        example: '67 × 4  and  96 × 7',
        steps: [
          'Break 67 into 60 + 7: compute the big part first (60 × 4 = 240), then add the small part (7 × 4 = 28) → 268.',
          'For 96 × 7, round UP to 100 − 4: (100 × 7) − (4 × 7) = 700 − 28 = 672 (even faster than 630 + 42!).',
        ],
        why: 'Normal school multiplication goes right-to-left forcing you to juggle carries in memory. Going left-to-right (or rounding to nearest 100) locks the big digits first.',
        result: '268  |  672',
      },
    ],
    dailyDrill: 'Have someone call out 10 random 2-digit × 1-digit products (e.g. 87×6, 68×4, 94×7) and answer left-to-right.',
  },
  'q-number-series': {
    methodName: 'Pattern-Jump & Dual-Check Series Scan',
    coreTrick:
      'Scan the BIG end first to spot multiplication vs addition immediately. Watch for the half-step dip (×0.5, ×1, ×1.5, ×2) and remember that one wrong term in the middle breaks BOTH neighboring gaps.',
    speedHabits: [
      'Self-squaring explosion (3, 10, 101, ?): jumps rocket up → check prev² + 1 (101² + 1 = 10,202).',
      'Half-step dip (12, 6, 6, 9, 18): term 2 drops to half of term 1 → lock ×0.5, ×1, ×1.5, ×2 ladder.',
      'Wrong Number Series 2-Link Rule: test pairs at the big end; a wrong middle term breaks the gap on BOTH sides.',
      'Hard 35-second skip cap: flag stubborn series and protect your Prelims clock.',
    ],
    breakdowns: [
      {
        title: 'Spotting the ×0.5, ×1, ×1.5, ×2 Ladder',
        example: '12, 6, 6, 9, 18, ?',
        steps: [
          'Notice the classic clue: 12 DROPS to half (6), stays flat (6), then climbs faster (9, 18).',
          'Check ratios between neighbors: 6/12 = ×0.5 | 6/6 = ×1 | 9/6 = ×1.5 | 18/9 = ×2.',
          'Next multiplier must be ×2.5 → 18 × 2.5 = 18 × 2 + 9 = 45.',
        ],
        why: 'No simple addition series dips then suddenly doubles. A halving step at the start is almost always the signature of a multiplier growing by +0.5 each step.',
        result: '45',
      },
      {
        title: 'Why Wrong Middle Terms Break BOTH Sides',
        example: '4, 5, 12, 40, 160, 805',
        steps: [
          'Start at the big end: 160 → 805 is right around ×5 + 5 (160×5 = 800, +5 = 805).',
          'Work forward with ×n + n: 4×1+1 = 5 ✓ | 5×2+2 = 12 ✓ | 12×3+3 = 39 (series says 40!).',
          'Check the next link starting from 39: 39×4+4 = 160 ✓ (whereas 40×4+4 = 164 ≠ 160!).',
          'Both the link INTO 40 and the link OUT of 40 broke — proving 40 is the intruder.',
        ],
        why: 'If the first or last term is wrong, only 1 gap breaks. Any wrong middle term corrupts the incoming AND outgoing rule simultaneously.',
        result: '40 is wrong (should be 39)',
      },
    ],
    dailyDrill: 'Drill 5 Missing + 5 Wrong Number Series in rapid-fire rounds (3 min total).',
  },
  'q-quadratic': {
    methodName: 'Sign-Flip Shortcut, 4-Step Cross-Scale & α/β Check',
    coreTrick:
      'Keep two distinctions razor sharp: x² = 49 gives ±7 while √49 = +7 only. Then solve comparisons in seconds using sign rules, integer cross-scaling (zero decimals!), the both-c-negative CND shortcut, and Vieta’s sum/product checks.',
    speedHabits: [
      'x² = 49 → x = +7, −7 (2 roots); √49 = +7 ONLY (principal positive square root symbol).',
      'Sign-flip table (for ax²+bx+c=0 with a > 0): (+,+)→(−,−) | (−,+)→(+,+) | (+,−)→(−big,+small) | (−,−)→(+big,−small).',
      'Cross-scale (when a₁ ≠ a₂): multiply raw x factors by a₂ and raw y factors by a₁ to stay in integers.',
      'Instant CND: if BOTH equations have a > 0 and c < 0, each has 1 positive + 1 negative root → CND immediately!',
      'Vieta & special case: α+β = −b/a, αβ = c/a; if a + b + c = 0, roots are instantly 1 and c/a.',
    ],
    breakdowns: [
      {
        title: 'Why the Sign-Flip Table Works',
        example: 'Standard form: ax² + bx + c = 0  (a > 0)',
        steps: [
          'By Vieta’s formulas: sum of roots = −b/a and product of roots = c/a.',
          'Case (+, +): product > 0 (same signs) and sum < 0 ⇒ BOTH roots negative (−, −).',
          'Case (−, +): product > 0 (same signs) and sum > 0 ⇒ BOTH roots positive (+, +).',
          'Case (+, −): product < 0 (opposite signs) and sum < 0 ⇒ bigger magnitude is negative (−big, +small).',
          'Case (−, −): product < 0 (opposite signs) and sum > 0 ⇒ bigger magnitude is positive (+big, −small).',
        ],
        why: 'The second sign (c) tells you if roots match (+ ⇒ same) or oppose (− ⇒ opposite); the first sign (b), flipped, tells you which side wins.',
        result: 'Zero factoring needed when signs alone compare x vs y!',
      },
      {
        title: '4-Step Cross-Scale (Zero Decimals!)',
        example: 'I. 2x² + 6x + 4 = 0   vs   II. y² + 6y + 8 = 0',
        steps: [
          'Step 1 (signs): both (+, +) → all roots negative.',
          'Step 2 (raw factors of a×c summing to b): I (2×4 = 8, sum 6) → raw x (−4, −2); II (1×8 = 8, sum 6) → raw y (−4, −2).',
          'Step 3 (why we cross-scale!): True roots are raw ÷ a₁ = (−4/2, −2/2) and raw ÷ a₂ = (−4/1, −2/1). Instead of dividing and getting decimals, multiply BOTH sides by a₁×a₂ (= 2×1)!',
          'That cancels the denominators: x gets scaled by a₂ (= 1) → (−4, −2); y gets scaled by a₁ (= 2) → (−8, −4).',
          'Step 4 (compare all 4 pairs): −4 > −8, −4 = −4, −2 > −8, −2 > −4 ⇒ x ≥ y.',
        ],
        why: 'Multiplying both inequalities by the positive number (a₁ × a₂) clears fractions without ever reversing > or <.',
        result: 'x ≥ y',
        watchOut: 'Always make sure leading coefficients a₁ and a₂ are positive BEFORE cross-scaling — otherwise multiplying by a negative flips the inequality!',
      },
      {
        title: 'Why Both c < 0 Means Instant CND',
        example: 'x² + 3x − 10 = 0  vs  y² − 5y − 14 = 0',
        steps: [
          'Each equation has c < 0 (with a > 0), so product = c/a < 0.',
          'Therefore x has one POSITIVE root (+x₊) and one NEGATIVE root (−x₋), and y also has (+y₊) and (−y₋).',
          'Cross-compare: +x₊ > −y₋ (so x > y is possible), AND −x₋ < +y₊ (so x < y is ALSO possible)!',
          'Since both > and < occur at the same time, no single relation holds → CND.',
        ],
        why: 'Any positive number beats any negative number — with one of each in BOTH x and y, the inequality always swings both ways.',
        result: 'CND in 1 second',
      },
      {
        title: 'Bonus Identity: Why a + b + c = 0 Gives Roots 1 and c/a',
        example: '3x² − 11x + 8 = 0',
        steps: [
          'Plug x = 1 directly into ax² + bx + c: a(1)² + b(1) + c = a + b + c.',
          'Check coefficients: 3 + (−11) + 8 = 0 ✓ — so x = 1 literally solves the equation!',
          'Use product of roots α × β = c/a: since α = 1, the second root MUST be β = c/a = 8/3.',
        ],
        why: 'Checking if coefficients sum to 0 is literally testing x = 1 in disguise.',
        result: 'x = 1, 8/3',
      },
    ],
    dailyDrill: 'Solve 5 quadratic comparisons mentally in under 60 seconds using sign-first + cross-scaling.',
  },
  'q-data-sufficiency': {
    methodName: 'Stop-at-Uniqueness DS Strategy',
    coreTrick:
      'Scan Question + Statements strictly to check if unknowns match independent equations. Stop the instant ONE unique valid value is guaranteed — never waste clock time grinding out the final decimal answer.',
    speedHabits: [
      'Reset memory completely between Statement I alone and Statement II alone.',
      'Check hidden real-world bounds (ages > 0, headcount = whole integer, CP > 0) before rejecting ±x.',
      'Pure ratios without a real rupee/unit anchor fix only proportions, never absolute amounts.',
      'Stop computing the second 1 variable locks to 1 unique answer.',
    ],
    breakdowns: [
      {
        title: 'Why Hidden Bounds Turn ±x Into a Unique Answer',
        example: 'Find radius r if r² = 49 (or x if x² = 49 with no context).',
        steps: [
          'Algebraically, r² = 49 gives two solutions: r = +7 and r = −7.',
          'Because a physical radius / age / length / CP MUST be positive, −7 is illegal → r = 7 uniquely (SUFFICIENT!).',
          'For an abstract number x with no restriction, both +7 and −7 stay legal → NOT sufficient.',
        ],
        why: 'Data Sufficiency asks "is there exactly ONE valid answer?", not "what is the numeric value?" — physical positivity kills the negative twin automatically.',
        result: 'Check domain BEFORE calling ±x insufficient!',
      },
    ],
    dailyDrill: 'Classify 5 DS prompts purely as "I / II / Either / Both / Neither" without computing final numbers.',
  },
  'q-quantity-compare': {
    methodName: 'Sign-Extreme & Ratio-Cancel Comparison',
    coreTrick:
      'Cancel shared terms/positive factors from both sides before calculating, and stress-test negative and fractional values whenever a variable is not locked to "positive integer".',
    speedHabits: [
      'Drop identical added constants (or positive shared multipliers) from Q1 and Q2 first.',
      'Test all 4 regimes (−2, −0.5, +0.5, +2) whenever signs or integer constraints are missing.',
      'Even powers hide negatives: x² = 25 means test BOTH x = +5 AND x = −5 against Q2.',
      'Cross-multiply positive fractions a/b vs c/d → compare a×d vs c×b with zero decimals.',
    ],
    breakdowns: [
      {
        title: 'Why Testing Only x = 2 Fails (Fractions & Negatives Flip Order)',
        example: 'Q1: x   vs   Q2: x²   (no restriction on x)',
        steps: [
          'Test x = 2: Q1 = 2, Q2 = 4 ⇒ Q1 < Q2.',
          'Test x = 0.5 (between 0 and 1): Q1 = 0.5, Q2 = 0.25 ⇒ Q1 > Q2!',
          'Squaring a proper fraction shrinks it — one test flipped < into >, so the answer is CND.',
        ],
        why: 'Numbers in (−∞, −1), (−1, 0), (0, 1), and (1, ∞) behave totally differently under powers, reciprocals, and multiplication.',
        result: 'Always sample (−2, −0.5, +0.5, +2)',
      },
      {
        title: 'Why Cross-Multiplying Compares Positive Fractions',
        example: 'Compare 7/12  vs  5/9',
        steps: [
          'Multiply both fractions by the positive common denominator (12 × 9 = 108).',
          'Left becomes 7 × 9 = 63; right becomes 5 × 12 = 60.',
          'Since 63 > 60, we immediately know 7/12 > 5/9 — no decimals needed!',
        ],
        why: 'Cross-multiplying is literally rewriting both fractions over the same denominator (b×d) and comparing just their tops.',
        result: '7/12 > 5/9',
        watchOut: 'Never cross-multiply across negative denominators without tracking sign flips!',
      },
    ],
    dailyDrill: 'Compare 4 tricky fraction/algebra pairs daily by cross-multiplying instead of dividing.',
  },
  'q-ratio-crossmult': {
    methodName: 'Behrupiya, Ulta N, Luka-Chhupi, Zameen Kabza & Mahabharat',
    coreTrick:
      'Replace ratio equations with five visual tools — each just a clean shortcut for making common terms equal or multiplying chained fractions — while keeping units identical (₹ vs paise, kg vs g).',
    speedHabits: [
      'Behrupiya (match common term): scale one entire ratio pair so B wears the same number in both ratios.',
      'Ulta N (3-term merge): for A:B and B:C, multiply down-up-down → (A×B₂) : (B₁×B₂) : (B₁×C).',
      'Luka-Chhupi (hide & multiply): for 2A = 3B = 4C, hide each coeff and multiply the other two → 12:8:6 → 6:4:3.',
      'Zameen Kabza (grid fill): extend each row sideways with its nearest neighbor, then multiply columns.',
      'Mahabharat (A:D only): multiply all left terms vs all right terms to skip B and C completely.',
      'Panda Approach (unequal savings): cross-multiply Income vs Expense ratios and equate to Expense vs Savings cross-gap.',
      'Coins & Same Unit Rule: match units first; total ₹ given ⇒ ₹ value ratio, total coins given ⇒ coin-count ratio.',
    ],
    breakdowns: [
      {
        title: 'Behrupiya & Ulta N (Why Both Force B to Match)',
        example: 'A : B = 2 : 3  and  B : C = 6 : 7  |  Also A : B = 5 : 14, B : C = 7 : 9',
        steps: [
          'Behrupiya: B wears "3" in A:B and "6" in B:C. To join them, B must wear one face (6). Multiply BOTH sides of A:B by 2 ("Karan Arjun" rule — never scale one side alone!) → A:B = 4:6, so A:B:C = 4:6:7.',
          'Ulta N (works when B values aren’t simple multiples): multiply A:B by B₂ (=7) and B:C by B₁ (=14).',
          'That gives (5×7) : (14×7) : (14×9) = 35 : 98 : 126. Divide all three by 7 → 5 : 14 : 18!',
          'Trace the pencil stroke connecting (5→7), (7→14), (14→9) — it draws a backward "N" (Ulta N).',
        ],
        why: 'You cannot merge two ratios until the linking variable B stands for the same number of units in both. Scaling both sides preserves the ratio while aligning B.',
        result: '4 : 6 : 7  |  5 : 14 : 18',
      },
      {
        title: 'Luka-Chhupi (Why Hiding a Coefficient Works)',
        example: '2A = 3B = 4C  →  find A : B : C',
        steps: [
          'Set all three equal to the product 2×3×4 = 24 (a common multiple of 2, 3, and 4).',
          'Then A = 24÷2 = (3×4) = 12 | B = 24÷3 = (2×4) = 8 | C = 24÷4 = (2×3) = 6!',
          'Notice dividing 2×3×4 by A’s coefficient (2) simply "hides" 2 and multiplies the other two (3×4).',
          'Simplify 12 : 8 : 6 by dividing by 2 → 6 : 4 : 3.',
        ],
        why: 'Setting the common value equal to the product of all coefficients means dividing by each term’s own coefficient leaves the product of all the OTHER coefficients.',
        result: '6 : 4 : 3',
        watchOut: 'Check: 2(6) = 12, 3(4) = 12, 4(3) = 12 ✓. Never just copy 2:3:4 directly!',
      },
      {
        title: 'Zameen Kabza & Mahabharat (Why Neighbor-Fill & Column Product Work)',
        example: 'A:B = 1:5,  B:C = 2:3,  C:D = 4:7  →  find A:D',
        steps: [
          'Zameen Kabza writes 3 rows: [1 | 5 | _ | _], [_ | 2 | 3 | _], [_ | _ | 4 | 7].',
          'Copy the neighbor into empty cells: [1 | 5 | 5 | 5], [2 | 2 | 3 | 3], [4 | 4 | 4 | 7].',
          'Why is copying allowed? Because multiplying row 1 by 2×4, row 2 by 5×4, and row 3 by 5×3 multiplies every pair identically — keeping A:B, B:C, and C:D unchanged while forcing B, C to match!',
          'For A:D ONLY (Mahabharat), just multiply the first column (1×2×4 = 8) and last column (5×3×7 = 105) — which is identical to (A/B)×(B/C)×(C/D) where B and C cancel!',
        ],
        why: 'Mahabharat is fraction telescoping: (A/B)(B/C)(C/D) = A/D.',
        result: 'A : D = 8 : 105',
      },
      {
        title: 'Panda Approach (Cross-Multiply Income, Expense & Savings)',
        example: 'Income A:B = 5:3, Expense = 9:5. A saves ₹2,600, B saves ₹1,800. Find A’s income.',
        steps: [
          'Let Income be 5u, 3u. Then Expense is (5u − 2,600) : (3u − 1,800) = 9 : 5.',
          'Cross-multiply that exact equation: 5(5u − 2,600) = 9(3u − 1,800).',
          'Collect u terms on one side: |5×5 − 9×3|u = |25 − 27|u = 2u.',
          'Collect ₹ terms on the other side: |9×1,800 − 5×2,600| = |16,200 − 13,000| = ₹3,200.',
          '2u = ₹3,200 → 1u = ₹1,600 → A’s income (5u) = ₹8,000.',
        ],
        why: 'Stacking [Income | Expense | Savings] and cross-multiplying is the exact same algebra as solving 5(5u − 2,600) = 9(3u − 1,800) — just without writing the letters.',
        result: '₹8,000',
        watchOut: 'Always plug 1u back into the TOP row (Income), never the Expense row!',
      },
    ],
    dailyDrill: 'Drill 1 prompt each using Behrupiya, Luka-Chhupi, Zameen Kabza, and Panda Approach in 3 minutes.',
  },
  'q-averages-deviation': {
    methodName: 'Highway Method, Leader of a Group & Third Eye',
    coreTrick:
      'Think of an average as a balance point on a number line (Highway Method): newcomers shift the entire line by (gap ÷ new headcount), uniform edits shift the average identically, and Third Eye wipes out options leaning toward the lighter group.',
    speedHabits: [
      'Third Eye (balance-point filter): weighted average always sits closer to the HEAVIER count — eliminate options pulled toward the lighter side.',
      'Highway Method / Leader of a Group: share a newcomer’s extra/deficit evenly across the NEW group size.',
      'Uniform shift: add/subtract/multiply/divide EVERY item by k ⇒ the average changes by the exact same +k / −k / ×k / ÷k.',
      'Evenly spaced series (AP, consecutive, odd, even): Avg = (First + Last) ÷ 2 (whole nos start at 0, natural nos at 1!).',
    ],
    breakdowns: [
      {
        title: 'Leader of a Group (Entry Shift vs Replacement Shift)',
        example: '10 people avg 20 kg. A 31 kg person joins (entry) vs replaces a 20 kg person (replace).',
        steps: [
          'Entry: newcomer brings 31 − 20 = +11 kg EXTRA above the group line.',
          'That +11 kg must be shared equally among all 11 people (10 old + 1 new): +11 ÷ 11 = +1 kg each → new avg = 21 kg.',
          'Replacement: headcount STAYS 10! The net change is (In − Out) = 31 − 20 = +11 kg shared across 10 people: +11 ÷ 10 = +1.1 kg → new avg = 21.1 kg.',
        ],
        why: 'Only the surplus/deficit above the old average moves the line — dividing by the FINAL headcount (N+1 for entry, N for replace) gives every member’s equal slice.',
        result: '21 kg (entry)  |  21.1 kg (replace)',
      },
      {
        title: 'Why First 14 Whole Numbers Avg 6.5 (Not 7.5!)',
        example: 'Avg of first 125 natural nos  vs  first 14 whole nos',
        steps: [
          'Natural numbers start at 1: 1, 2, …, 125 → Avg = (1 + 125) ÷ 2 = 63.',
          'Whole numbers start at 0! So the first 14 whole numbers are 0, 1, 2, …, 13 (NOT 1 to 14!).',
          'Apply (First + Last) ÷ 2 = (0 + 13) ÷ 2 = 6.5.',
        ],
        why: 'In any evenly spaced list, pairs equidistant from both ends average identically to (First + Last) ÷ 2.',
        result: '63  |  6.5',
      },
    ],
    dailyDrill: 'Eliminate 2 options via Third Eye balance-point and solve 3 consecutive/entry-exit averages mentally.',
  },
  'q-profit-loss': {
    methodName: 'Gap Method, Article-Swap Flip & Direct CP:MP',
    coreTrick:
      'Skip "let CP = x": translate profit/loss swings into % gaps on a number line, flip x·CP = y·SP straight into CP:SP = y:x, cross-multiply quantity-price trades, and use CP:MP = (100 − D%):(100 + P%) for whole-number %. ',
    speedHabits: [
      'Gap Method: −15% to +17% spans 32% of CP (opposite signs ADD!).',
      'Article-Swap Flip: x·CP = y·SP flips straight to CP:SP = y:x.',
      'Quantity-Price Cross Multiply: buy a for ₹b, sell c for ₹d → CP = b×c, SP = a×d.',
      'Price-Drop Extra-Qty: reduced price/kg = (drop% of total ₹) ÷ extra kg bought.',
      'Direct CP:MP = (100 − D%) : (100 + P%) [use 100 − L% on loss].',
      'Dishonest weight double cheat: multiply true SP/CP ratios — NEVER blindly add nominal %!',
    ],
    breakdowns: [
      {
        title: 'Gap Method (Why Opposite Signs Add)',
        example: 'Moving from 15% loss to 17% gain raises selling price by ₹64. Find CP.',
        steps: [
          'Place CP at 100% on a number line.',
          '15% loss sits at 85%; 17% gain sits at 117%.',
          'Distance between them = 117% − 85% = 32% (which equals 15% + 17%!).',
          'That 32% jump equals ₹64 → 1% = ₹64 ÷ 32 = ₹2 → CP (100%) = ₹200.',
        ],
        why: 'SP₁ and SP₂ sit on opposite sides of CP (100%), so the gap crosses zero and adds both percentages.',
        result: 'CP = ₹200',
        watchOut: 'If both are profit (+10% to +18%) or both are loss (−20% to −12%), they sit on the SAME side of 100% — so subtract!',
      },
      {
        title: 'Article-Swap Flip (Why x·CP = y·SP Gives CP:SP = y:x)',
        example: '20·CP = 18·SP → find profit %',
        steps: [
          'Divide both sides by SP and by 20:  CP / SP = 18 / 20.',
          'Simplify: CP : SP = 9 : 10.',
          'Profit = 10 − 9 = 1 part on CP = 9 parts → 1/9 = 11.11% profit.',
        ],
        why: 'Cross-dividing puts CP over SP directly — the coefficient next to SP (18) always slides across to sit under CP.',
        result: '11.11% profit',
      },
      {
        title: 'Quantity-Price Cross Multiply (Why b×c and a×d?)',
        example: 'Buy 6 oranges for ₹5; sell 5 oranges for ₹6. Find profit %.',
        steps: [
          'To compare fairly, equalize the number of oranges using LCM = 6 × 5 = 30 oranges!',
          'Cost of 30 oranges = (30 ÷ 6) × ₹5 = 5 × 5 = ₹25  (that’s b × c).',
          'Revenue of 30 oranges = (30 ÷ 5) × ₹6 = 6 × 6 = ₹36  (that’s a × d).',
          'Profit = (36 − 25) / 25 × 100 = 11/25 × 100 = 44%.',
        ],
        why: 'Cross-multiplying buys and sells LCM(6, 5) = 30 items in one step so CP and SP are measured on the exact same quantity.',
        result: '44% profit',
      },
      {
        title: 'Direct CP : MP = (100 − D%) : (100 + P%)',
        example: '20% discount still yields 25% profit → find CP : MP',
        steps: [
          'SP equals BOTH: (100 − D)% of MP  AND  (100 + P)% of CP.',
          'Set them equal: (100 − D) × MP = (100 + P) × CP.',
          'Rearrange into a ratio: CP / MP = (100 − D) / (100 + P) = 80 / 125 = 16 : 25.',
        ],
        why: 'It is just equating the two expressions for SP (discount off MP vs profit onto CP).',
        result: '16 : 25',
      },
      {
        title: 'Dishonest Weight Double Cheat (Why +50%, NOT +44%!)',
        example: 'Shopkeeper takes 1,200g while paying for 1 kg, AND gives 800g while charging for 1 kg.',
        steps: [
          'Buying cheat: pays for 1,000g, actually gets 1,200g → gain factor = 1,200 / 1,000 = 6/5 (+20%).',
          'Selling cheat: gives only 800g, charges for 1,000g → gain factor = 1,000 / 800 = 5/4 (+25%, NOT +20%!).',
          'Why is selling 800g as 1,000g a +25% gain? Because 200g profit is earned on the 800g he actually parted with: 200/800 = 1/4 = 25%!',
          'Multiply the two legs: (6/5) × (5/4) = 6/4 = 1.50 → +50% net profit (check with a+b+ab/100 using 20 & 25: 20 + 25 + 5 = 50%!).',
        ],
        why: 'Always track money-per-gram: Profit multiplier = (Grams received ÷ Grams paid) × (Grams charged ÷ Grams given).',
        result: '+50% profit',
      },
      {
        title: 'Price-Drop Extra-Qty Trick (Why It Gives the NEW Price)',
        example: '30% drop in rice price lets a buyer get 3 kg more for ₹40.',
        steps: [
          'With the same ₹40 in hand, the 30% cut creates an instant cash saving of 30% × ₹40 = ₹12.',
          'The buyer spends that exact ₹12 saving to pick up 3 extra kg AT TODAY’S (REDUCED) price.',
          'Therefore Reduced Price/kg = ₹12 ÷ 3 = ₹4/kg.',
          '(If asked for the OLD price: ₹4 is 70% of old → Old = ₹4 ÷ 0.70 = ₹40/7.)',
        ],
        why: 'The extra kilos were bought with the saved money at the new discounted rate — never divide by 3 to get the old rate.',
        result: '₹4/kg (reduced)',
      },
    ],
    dailyDrill: 'Solve 5 P&L word problems purely via Gap Method, Article-Swap Flip, and CP:MP — zero "let CP = x".',
  },
  'q-si-ci': {
    methodName: 'Slab Approach (2Y/3Y), Fraction Ratio & Effective Rate',
    coreTrick:
      'Skip expanding (1 + R/100)³: read SI, CI, and (CI − SI) simultaneously from Year-by-Year interest slabs, use 2-step successive merge for clean % rates, and raise (P:A) to power T for fractional rates like 14.28% (= 1/7).',
    speedHabits: [
      'Slab Approach: list Year-1 SI on every row, then add interest earned on previous years’ interest underneath.',
      '1-Year SI Rate Lock: Rate % = (1-year SI ÷ Principal) × 100 (subtract Amounts only at equal years!).',
      'Effective Rate (2-step merge): apply a + b + ab/100 once for 2Y CI, then merge that result with R again for 3Y CI.',
      'Fraction / Ratio Power: if R = 1/n, ₹n becomes ₹(n+1) each year → over T years, P : A = nᵀ : (n+1)ᵀ.',
    ],
    breakdowns: [
      {
        title: 'Slab Approach (2Y & 3Y: Read SI, CI & Gap at Once)',
        example: 'P = ₹1,000, R = 10% p.a. for 3 years',
        steps: [
          'Year 1: 10% of 1,000 = 100.',
          'Year 2: 100 (on Principal) + 10 (10% on Y1’s 100).',
          'Year 3: 100 (on Principal) + 10 (on Y1’s 100) + 10 (on Y2’s 100) + 1 (10% on Y2’s 10).',
          'First column = SI = 100 + 100 + 100 = ₹300.',
          'Extra interest-on-interest = (10 + 10 + 10) + 1 = ₹31 (= CI − SI)  |  Total CI = ₹331!',
        ],
        why: 'The slab visually separates "interest on Principal" (SI) from "interest on past interest" (CI − SI) — that is literally where the 3:3:1 pattern comes from!',
        result: 'SI = ₹300  |  CI − SI = ₹31  |  CI = ₹331',
      },
      {
        title: 'Effective Rate 2-Step Merge (10% → 21% → 33.1%)',
        example: 'Find 3-year effective CI % at 10% p.a.',
        steps: [
          'Merge Year 1 + Year 2 using a + b + (a×b)/100: 10 + 10 + (10×10)/100 = 21%.',
          'Now merge that 2Y total (21%) with Year 3 (10%): 21 + 10 + (21×10)/100 = 31 + 2.1 = 33.1%.',
          'Notice SI is 30%, so the CI − SI difference is instantly 3.1% of Principal!',
        ],
        why: 'Compounding literally takes Year 3’s 10% on the entire 121% balance (100% Principal + 21% past interest), which adds 10% + 2.1%.',
        result: '33.1%',
      },
      {
        title: 'Fraction Power (P : A = 7³ : 8³)',
        example: 'R = 14.28% (= 1/7) for 3 years',
        steps: [
          'Each year you multiply by (1 + 1/7) = 8/7 — meaning every ₹7 grows to ₹8.',
          'Over 3 years, multiply by 8/7 three times: A/P = (8/7)³ = 512 / 343.',
          'So P = 343 units, A = 512 units, and CI = 512 − 343 = 169 units!',
        ],
        why: 'Working in exact fractions avoids ugly repeating decimals like (1.142857)³ completely.',
        result: 'P : A = 343 : 512 (CI = 169u)',
      },
    ],
    dailyDrill: 'Compute 10%, 12%, 15%, and 20% effective 2Y & 3Y CI percentages using the 2-step merge and 2Y/3Y slab.',
  },
  'q-ab-successive': {
    methodName: 'AB Successive Merge & Fraction-Chain Flip',
    coreTrick:
      'Chain two-step changes with a + b + ab/100 (use negative signs for drops), multiply surviving fractions for 3+ discounts, and use the Constant Product flip (+a/b → −a/(b+a)) when Spend/Area/Distance stays frozen.',
    speedHabits: [
      'Two discounts A% & B%: D_eq = A + B − (A×B)/100 (notice the minus because both changes are negative!).',
      '3+ discounts: multiply surviving fractions (1 − d₁)(1 − d₂)(1 − d₃) and subtract from 100%.',
      'Constant product (Price×Qty, Speed×Time, L×B): up +a/b forces down −a/(b+a); down −a/b forces up +a/(b−a).',
      'Fractional % pairs: swap to Zoom ratios first (+16.66% then −14.28% = 7/6 × 6/7 = 1 → 0% net!).',
    ],
    breakdowns: [
      {
        title: 'Why Two Discounts Subtract (A×B)/100',
        example: 'Successive discounts of 20% and 10%',
        steps: [
          'Start at ₹100. First 20% off takes ₹20 → drops to ₹80.',
          'Second 10% off applies ONLY to ₹80 (NOT ₹100!) → saves ₹8 (which is ₹2 less than ₹10!).',
          'Total off = 20 + 8 = 28% = 20 + 10 − (20×10)/100.',
        ],
        why: 'The −(A×B)/100 subtracts the "discount on the already-removed slice" so you never double-count it.',
        result: '28% single discount',
      },
      {
        title: 'Why +a/b Up Demands −a/(b+a) Down (Constant Spend)',
        example: 'Price rises +25% (= +1/4). Cut qty by how much to keep spend fixed?',
        steps: [
          'Price jumps from 4 units to (4 + 1) = 5 units.',
          'To keep Price × Qty constant, Qty must drop straight back from 5 to 4 units!',
          'That drop is 1 unit measured on the NEW base of 5 → −1/5 = −20%!',
          'Going the other way (down −1/4 from 4 to 3): climb back 1 unit measured on 3 → +1/3 = +33.33%.',
        ],
        why: 'The change size (a) stays identical, but going back down you measure it against the NEW denominator (b + a) instead of the old base b.',
        result: '−20% (from +25%)',
      },
      {
        title: '3+ Discounts: Surviving Fraction Chain',
        example: '30%, 15%, and 10% successive discounts',
        steps: [
          'Track what you KEEP (surviving fraction), not what you lose: 0.70 × 0.85 × 0.90.',
          'Start at ₹100: 100 × 0.70 = 70 → 70 × 0.85 = 59.5 → 59.5 × 0.90 = 53.55 paid.',
          'Total discount = 100 − 53.55 = 46.45% off (NOT 30+15+10 = 55%!).',
        ],
        why: 'Every new discount cuts a percentage of the remaining bill, so final price is simply the product of remaining fractions.',
        result: '46.45% single discount',
      },
    ],
    dailyDrill: 'Chain 3 fraction-based successive changes daily without converting to decimals.',
  },
  'q-time-work-pipes': {
    methodName: 'Toy-Work Visualization & Pair-Breakup Trick',
    coreTrick:
      'Turn abstract "1/x of a job" into concrete toys/bricks using LCM — and when a problem only gives paired rates (A+B and B+C) while listing separate days worked, regroup them into combined blocks like 4(A+B) + 12(B+C)!',
    speedHabits: [
      'Group-pair breakup: rewrite separate days (A:4, B:16, C:12) as pairs matching the given rates → 4(A+B) + 12(B+C).',
      'Contractor "toys": multiply Men × Days to read exact work-units completed vs remaining.',
      'Chain formula: (M₁ × D₁ × E₁) ÷ W₁ = (M₂ × D₂ × E₂) ÷ W₂ (both sides compute 1-unit effort rate!).',
      'Outlet / leak pipe enters the LCM table with a negative daily efficiency.',
    ],
    breakdowns: [
      {
        title: 'Pair-Breakup Trick (Zero Simultaneous Equations!)',
        example: 'Given A+B and B+C rates; A works 4d, B works 16d, C works 12d to finish.',
        steps: [
          'Pair all 4 of A’s days with 4 of B’s days → that forms 4(A+B) days.',
          'How many days of B are left? 16 − 4 = 12 days!',
          'Pair B’s remaining 12 days with all 12 of C’s days → that forms 12(B+C) days.',
          'Total work done = 4(A+B) + 12(B+C) — check: A=4, B=4+12=16, C=12! Every day matches identically!',
        ],
        why: 'Work is additive regardless of who stood next to whom on a given calendar day — rearranging individual days into given pairs lets you plug pair rates straight in.',
        result: '4(A+B) + 12(B+C)',
      },
      {
        title: 'Contractor "Toys" Check (Proportional Scaling)',
        example: '200 men work 30 days and finish 3/5 of a job. How many toy-units remain?',
        steps: [
          'Suppose 1 man makes 1 toy per day → work finished = 200 × 30 = 6,000 toys.',
          'Since 6,000 toys = 3 parts (out of 5 total parts) → 1 part = 2,000 toys.',
          'Remaining work = 5 − 3 = 2 parts = 2 × 2,000 = 4,000 toys (so M₂ × D₂ must equal 4,000!).',
        ],
        why: 'Turning fractional work into a concrete count (man-days = toys) exposes why M₁D₁/W₁ = M₂D₂/W₂ always holds.',
        result: '4,000 man-days left',
      },
    ],
    dailyDrill: 'Rewrite 2 "A left early / paired work" prompts using block grouping instead of simultaneous equations.',
  },
  'q-tsd-trains': {
    methodName: 'Cancel-Train-Length & Direct Ratio Split',
    coreTrick:
      'When the same train crosses a pole (t₁) and a bridge of length L (t₂), subtract the two times directly — the train’s own length cancels out in one line! Keep distance ∝ speed (equal time) and speed ∝ 1/time (equal distance).',
    speedHabits: [
      'Pole (t₁) & Bridge L (t₂): Speed = L ÷ (t₂ − t₁) directly (train length cancels!).',
      'Equal time ⇒ Distance ratio = Speed ratio.  Equal distance ⇒ Time ratio flips Speed ratio.',
      'Unit flip: km/h → m/s × 5/18 (smaller unit = 5 on top); m/s → km/h × 18/5 (bigger unit = 18 on top).',
      'Opposite-direction trains approaching: ADD both speeds AND add both lengths.',
    ],
    breakdowns: [
      {
        title: 'Why Speed = L ÷ (t₂ − t₁) (Train Length Cancels!)',
        example: 'Train crosses pole in 10 s and a 300 m bridge in 25 s.',
        steps: [
          'Crossing a pole covers ONLY the train’s own length:  T = Speed × 10.',
          'Crossing a bridge covers train + bridge:  T + 300 = Speed × 25.',
          'Subtract equation 1 from equation 2:  (T + 300) − T = Speed × (25 − 10)  →  300 = Speed × 15.',
          'Speed = 300 ÷ 15 = 20 m/s (= 20 × 18/5 = 72 km/h)!',
        ],
        why: 'The extra 15 seconds were spent SOLELY covering the extra 300 m bridge — the train’s own length T was identical both times and vanished.',
        result: '20 m/s (72 km/h)',
      },
      {
        title: 'Why 5/18 and 18/5 Convert km/h ↔ m/s',
        example: 'Convert 72 km/h to m/s',
        steps: [
          '1 km = 1,000 m  and  1 hour = 3,600 seconds.',
          'So 1 km/h = 1,000 m / 3,600 s. Divide top & bottom by 200 → 5/18 m/s!',
          '72 × 5/18 = 4 × 5 = 20 m/s. Going back (m/s → km/h), flip the fraction to 18/5.',
        ],
        why: 'Quick memory anchor: a smaller numeric value (m/s) uses the smaller fraction (5/18); a larger numeric value (km/h) uses 18/5.',
        result: '20 m/s',
      },
    ],
    dailyDrill: 'Solve 3 train-bridge crossing problems mentally in under 15s each using L ÷ Δt.',
  },
  'q-boats-streams': {
    methodName: 'D-U-B-S Cross & Standard Speed-Ratio Shortcut',
    coreTrick:
      'Remember Downstream (D = B + S) and Upstream (U = B − S) sit symmetrically around Boat speed B — giving B = (D+U)/2, S = (D−U)/2, and the 1-second ratio flip B:S = (n+1):(n−1) whenever D = n × U.',
    speedHabits: [
      'Speed-ratio shortcut: if D takes 1/n the time of U (so D = n×U), then B : S = (n+1) : (n−1).',
      'Symmetric cross: D = B+S, U = B−S ⇒ B = (D+U)/2, S = (D−U)/2, D − U = 2S.',
      'Magic round-trip check: if d/D + d/U = D + U, then d = D × U immediately with zero LCM!',
      'Constant gap: D − B = B − U = S (always evenly spaced like a 3-term AP).',
    ],
    breakdowns: [
      {
        title: 'Why B : S = (n + 1) : (n − 1)',
        example: 'Downstream takes 1/3 the time of upstream (same distance).',
        steps: [
          'Same distance, time ratio 1 : 3 ⇒ speed ratio flips to D : U = 3 : 1 (so n = 3).',
          'Apply B = (D + U) ÷ 2 = (3 + 1) ÷ 2 = 2 parts.',
          'Apply S = (D − U) ÷ 2 = (3 − 1) ÷ 2 = 1 part.',
          'The ÷2 cancels inside the ratio B : S, leaving (3 + 1) : (3 − 1) = 4 : 2 = 2 : 1!',
        ],
        why: 'Adding D + U cancels S (gives 2B); subtracting D − U cancels B (gives 2S). Putting 2B : 2S directly skips dividing by 2.',
        result: 'B : S = 2 : 1',
      },
      {
        title: 'Why d/D + d/U = D + U Gives d = D × U',
        example: 'If d/15 + d/12 = 27 hours, find d.',
        steps: [
          'Combine the left side over common denominator D × U:  d × (U + D) / (D × U) = D + U.',
          'Cancel (D + U) from BOTH sides:  d / (D × U) = 1.',
          'Therefore d = D × U = 15 × 12 = 180 km! (Verify: 180/15 + 180/12 = 12 + 15 = 27 ✓.)',
        ],
        why: 'Notice the total time (27) matches 15 + 12 exactly — the numerator cancels out cleanly.',
        result: '180 km',
        watchOut: 'Always verify Total Time literally equals (D + U) before using d = D × U.',
      },
    ],
    dailyDrill: 'Given any 2 of (D, U, B, S), rattle off the other 2 in under 3 seconds.',
  },
  'q-ages-partnership': {
    methodName: 'Internal-Gap Equalizer & Active-Month Scaling',
    coreTrick:
      'You can NEVER subtract two age ratios until their internal gap matches — because both people age by the exact same number of years! In Partnership, cancel common zeros and HCF of months before multiplying.',
    speedHabits: [
      'Internal-Gap rule: match |A − B| in both ratios first so 1 unit represents the SAME real years in both timelines.',
      'Lock 1 real age anchor, solve for 1 unit, then shift forward/backward.',
      'Partnership: cancel shared zeros across capitals AND divide all active months by their HCF before multiplying.',
      '"Joins after m months" in a 12-month cycle = (12 − m) active months, NOT m.',
    ],
    breakdowns: [
      {
        title: 'Why You MUST Equalize the Internal Age Gap',
        example: 'Ratio now = 3 : 5; Ratio after k years = 7 : 11. Suppose k = 5 years.',
        steps: [
          'In reality, if A grows by 5 years, B ALSO grows by 5 years — so (B − A) NEVER changes across time!',
          'Check raw gaps: 5 − 3 = 2 units (now) vs 11 − 7 = 4 units (later). They disagree, so 1 unit is worth different years in the two rows!',
          'Double Ratio 1 (3:5 → 6:10) so BOTH ratios share gap = 4 units.',
          'Now compare aligned columns: A climbs 6 → 7 (+1 unit) AND B climbs 10 → 11 (+1 unit)! Both shifted by the exact same +1 unit.',
          'Set 1 unit = 5 years → present ages = 6×5 = 30 and 10×5 = 50 (check 5 years later: 35:55 = 7:11 ✓).',
        ],
        why: 'Matching the constant age gap forces "1 unit" to mean the exact same number of years before and after.',
        result: '30 yrs & 50 yrs',
      },
      {
        title: 'Active-Month Scaling in Partnership',
        example: 'A puts ₹40,000 for 12m; B puts ₹60,000 joining after 4m.',
        steps: [
          'B stays active for 12 − 4 = 8 months (NOT 4!).',
          'Cancel 4 zeros from capitals → 4 : 6 (= 2 : 3).',
          'Divide months (12 and 8) by HCF 4 → 3 : 2.',
          'Multiply Capital × Active Months: A = 2×3 = 6 | B = 3×2 = 6 → profit split = 1 : 1!',
        ],
        why: 'Profit ∝ Capital × Time. Dividing every capital (or every time) by the same positive constant cancels out equally in the ratio.',
        result: '1 : 1 equal split',
      },
    ],
    dailyDrill: 'Equalize 3 pairs of mismatched age ratios mentally before reading the question numbers.',
  },
  'q-mixtures-alligation': {
    methodName: 'Final-Ratio Lock, Alligation & Third Eye Seesaw',
    coreTrick:
      'Lock your ratio straight to the component that was NOT poured, use the Alligation criss-cross (High − Mean) : (Mean − Low) with matching base units, and flip |−L%| : |+P%| instantly on zero-net mixes.',
    speedHabits: [
      'Final-ratio anchor: water poured ⇒ milk is untouched → equate real milk liters straight to milk’s ratio units.',
      'Alligation cross outputs the ratio of the DENOMINATOR unit (CP, Principal, Headcount, kg, or Time).',
      'Third Eye seesaw: Mean always sits closer to the heavier pile.',
      'Zero-net (0% profit/loss) mix: Center = 0 ⇒ CP(at +P%) : CP(at −L%) flips to L : P (smaller % gets bigger CP!).',
      'Repeated replacement: surviving fraction = (1 − x/V)ⁿ where n = TOTAL cycles ("3 MORE times" ⇒ n = 4!).',
    ],
    breakdowns: [
      {
        title: 'Why Alligation Criss-Cross Outputs Quantity Ratio',
        example: 'Mix ₹40/kg (qty q₁) and ₹60/kg (qty q₂) to get ₹46/kg.',
        steps: [
          'Every kg of cheap rice pulls the mean down: gap = (46 − 40) = ₹6 saved per kg.',
          'Every kg of dear rice pulls the mean up: gap = (60 − 46) = ₹14 over per kg.',
          'To balance at ₹46, total saved MUST equal total over: q₁ × 6 = q₂ × 14.',
          'Rearrange into a ratio: q₁ / q₂ = 14 / 6 = (60 − 46) / (46 − 40) = 7 : 3!',
        ],
        why: 'The diagonal cross is literally solving the seesaw torque balance q₁(Mean − Low) = q₂(High − Mean) without writing q₁ or q₂.',
        result: '7 : 3 (heavier on ₹40)',
      },
      {
        title: 'Why Zero-Net Profit/Loss Flips to CP₁ : CP₂ = P : L',
        example: 'Item 1 sold at +20% profit, Item 2 at −12% loss; overall 0% net.',
        steps: [
          'Put Mean = 0% right between +20% and −12%.',
          'Apply Alligation diagonally: (0 − (−12)) : (20 − 0) = 12 : 20 = 3 : 5.',
          'Equivalently: Profit ₹ = Loss ₹ ⇒ P% of CP₁ = L% of CP₂ ⇒ CP₁ / CP₂ = L / P.',
          'Check: CP₁ (at +20%) = 3 units → profit = +0.60u; CP₂ (at −12%) = 5 units → loss = −0.60u! Net = 0 ✓.',
        ],
        why: 'Equal rupee profit and loss means (+P%)×CP₁ = (L%)×CP₂, so CP₁ : CP₂ flips inversely to L : P (the smaller % side carries the BIGGER CP so both rupee amounts match!).',
        result: 'CP₁ (+P%) : CP₂ (−L%) = L : P',
        watchOut: 'Always sanity-check: the side with the SMALLER percentage must carry the LARGER CP so P×CP₁ = L×CP₂ balances!',
      },
      {
        title: 'Why Repeated Replacement Multiplies (1 − x/V)ⁿ',
        example: 'Take 10 L out of 50 L milk and replace with water, repeated twice (n = 2).',
        steps: [
          'Removing 10 L from 50 L removes 10/50 = 1/5 of the tank — leaving 4/5 (= 1 − 10/50) of whatever milk was present.',
          'After Cycle 1: milk = 50 × 4/5 = 40 L (and 10 L water).',
          'Cycle 2 removes 1/5 of the mixed tank, which removes 1/5 of the milk AND 1/5 of the water — leaving 4/5 of the 40 L milk = 50 × (4/5)² = 32 L!',
        ],
        why: 'Because the tank is well-mixed, every draw removes the same FRACTION (x/V) of the remaining pure milk — never the same fixed liters.',
        result: '32 L milk remaining',
      },
    ],
    dailyDrill: 'Solve 2 "water added" and 2 "alligation zero-net" problems in under 20s each.',
  },
  'q-pnc-probability': {
    methodName: 'Instant nCr Boundary Rules',
    coreTrick:
      'Use combination symmetry nCr = nC(n−r) and boundary rules (nC0 = 1, nC1 = n) to slash factorial clutter, and flip "at least one" straight to 1 − P(none).',
    speedHabits: [
      'nC0 = 1 and nCn = 1 always (1 way to pick nothing; 1 way to pick everything).',
      'nC1 = n and nC(n−1) = n (picking n−1 to keep = picking 1 to leave out!).',
      'Symmetry slash: swap big r for (n − r), e.g. 12C10 = 12C2 = (12×11)/2 = 66.',
      '"At least one" → compute 1 − P(none) instead of summing 1, 2, 3, … cases.',
    ],
    breakdowns: [
      {
        title: 'Why nCr = nC(n − r) (Symmetry Slash)',
        example: '12C10  and  5C4',
        steps: [
          'Choosing 10 players to PUT IN a team out of 12 is identical to choosing the 2 players to LEAVE OUT!',
          'Algebra: 12C10 = 12! / (10! × 2!) = 12C2.',
          'Cancel 10! mentally: (12 × 11) ÷ (2 × 1) = 66.',
          'Same reason 5C4 = 5C1 = 5 and 8000C0 = 1 (exactly 1 way to pick an empty set).',
        ],
        why: 'Every group you pick uniquely defines the leftover group you didn’t pick — so counting either group gives the exact same number.',
        result: '66  |  5',
      },
      {
        title: 'Why "At Least One" Flips to 1 − P(none)',
        example: 'Probability of getting at least 1 head in 3 coin tosses',
        steps: [
          'All possible outcomes sum to probability 1 (100%).',
          'Directly counting "at least 1" means adding 1H + 2H + 3H (3 separate cases).',
          'The ONLY outcome left out is "0 heads" (all tails: TTT) → P(TTT) = (1/2)³ = 1/8.',
          'Subtract from 1: 1 − 1/8 = 7/8.',
        ],
        why: '"None" and "at least one" split 100% of all outcomes cleanly with zero overlap.',
        result: '7/8',
      },
    ],
    dailyDrill: 'Evaluate 10 random nCr pairs (like 9C7, 10C2, 7C6, 15C0) mentally in under 30 seconds.',
  },
  'q-data-interpretation': {
    methodName: 'Sabka Maalik Ek, Ratio-First % & Pie 5/18',
    coreTrick:
      'Skip giant ₹ totals whenever slices share the same base ("Sabka Maalik Ek"), shrink numbers into small ratios BEFORE computing %, and flip Pie degrees ↔ % using 5/18 and 18/5.',
    speedHabits: [
      'Sabka Maalik Ek (shared base): B = 20%, D = 55% of ₹2,500 → ratio B:D = 20:55 = 4:11 (ignore ₹2,500!).',
      'Ratio-First %: divide both numbers by their HCF first (52/130 ÷ 13 → 4/10 = 40%).',
      'Pie ° ↔ %: % → ° multiplies by 18/5 (bigger number); ° → % multiplies by 5/18 (smaller number).',
      'Venn DI caution: "Maths = 50" includes overlap; "Only Maths = 15" excludes overlap.',
      'Candle DI: Green = Open bottom / Close top; Red = Open top / Close bottom; wicks = High / Low.',
    ],
    breakdowns: [
      {
        title: 'Why Pie Conversion Uses 5/18 and 18/5',
        example: 'Convert 126° to %  and  35% to degrees',
        steps: [
          'A full circle is 360° and equals 100% of the data.',
          'Reduce the fraction 100% / 360° by dividing top & bottom by 20 → 5/18 (% per degree)!',
          '° → %: multiply by 5/18 → 126° × 5/18 = 7 × 5 = 35%.',
          '% → °: flip to 18/5 → 35% × 18/5 = 7 × 18 = 126°.',
        ],
        why: '100/360 simplifies straight to 5/18. Quick check: degrees (max 360) are always 3.6× bigger than percentages (max 100), so pick 18/5 (= 3.6) when going UP to degrees!',
        result: '35%  |  126°',
      },
      {
        title: 'Why "Sabka Maalik Ek" Deletes the Giant Total',
        example: 'Total = ₹2,500. B = 20%, D = 55%. Find B : D and % D is more than B.',
        steps: [
          'Actual values: B = (20/100) × 2,500  and  D = (55/100) × 2,500.',
          'Inside the ratio B / D, BOTH "(1/100)" and "× 2,500" sit top & bottom and cancel completely!',
          'Left with 20 : 55 = 4 : 11 (and % more = (11 − 4)/4 = 7/4 = 175% more!).',
        ],
        why: 'Any shared multiplier cancels identically in ratios and percentage comparisons — only keep it when absolute ₹ is asked.',
        result: '4 : 11  |  175% more',
        watchOut: 'NEVER cancel totals when comparing slices from TWO different pies/years!',
      },
    ],
    dailyDrill: 'Convert 5 pie angles (36°, 54°, 72°, 108°, 126°) to % and 3 ratios to % before opening a full DI set.',
  },
  'q-mensuration': {
    methodName: 'Rising-Water Displacement & Shape-Volume Cancel',
    coreTrick:
      'Skip multiplying giant decimal volumes when melting, recasting, or dropping objects into liquid: set Object Volume equal to the displaced water shape (the vessel’s cross-section × Δh) and cancel π right away!',
    speedHabits: [
      'Submerged spheres in cylinder: n × (4/3)πr³ = πR²Δh → cancel π before plugging a single radius!',
      'Liquid takes the vessel’s shape: cuboidal tank ⇒ l × b × Δh; cylindrical jar ⇒ πR²Δh.',
      'Cancel π on every melt/recast/compare prompt; only plug 22/7 for absolute values (and check options for ÷11!).',
      'Brick/tile count: divide Big Volume ÷ Small Volume in factored form so factors cancel.',
    ],
    breakdowns: [
      {
        title: 'Why Options Often Divide by 11 When Using π = 22/7',
        example: 'Final cylinder/sphere/cone area or volume with radius r = 7 or 14',
        steps: [
          'Write π = 22/7 = (2 × 11) / 7.',
          'If the denominator 7 cancels with a multiple of 7 inside r (or h), the factor 11 survives in the final integer answer!',
          'Scan the 4 options with the alternating digit-sum rule for 11 before multiplying out.',
        ],
        why: '22 contains prime factor 11 — as long as nothing cancels it out, the exact answer stays a multiple of 11.',
        result: 'Instant option filter (when π = 22/7)',
        watchOut: 'Skip the ÷11 check if the answer uses π = 3.14, includes √, or rounds off to an approximation — or if another factor divides by 11.',
      },
      {
        title: 'Why Submerged Volume = Cross-Section × Δh',
        example: 'Drop n spheres of radius r into a cylinder of radius R.',
        steps: [
          'Water pushed upward forms a brand-new thin disc shaped like the vessel (radius R, height Δh).',
          'That disc’s volume is πR²Δh — it must equal the total volume of the n dropped spheres: n × (4/3)πr³.',
          'Set them equal: n × (4/3)πr³ = πR²Δh → cancel π from both sides immediately → Δh = (4nr³) / (3R²).',
        ],
        why: 'You never need the original water height at all — only the extra volume added equals the new slice of height Δh.',
        result: 'Δh = 4nr³ / (3R²)',
      },
    ],
    dailyDrill: 'Write 1 submerged-sphere and 1 recast-cone equation purely in symbols and cancel before plugging numbers.',
  },
  'q-geometry-trig-apgp': {
    methodName: 'Gauss Sum, Power-Compare & Pythagorean Triplets',
    coreTrick:
      'Compare giant powers like 2⁷² vs 5³⁶ by shrinking exponents with their HCF, use n × (First + Last) ÷ 2 for any AP sum, and keep 6 core Pythagorean triplets instant.',
    speedHabits: [
      'Power compare: divide both exponents by their HCF so you compare tiny bases under the same outer power.',
      'AP / Gauss sum: n × (First + Last) ÷ 2 (works for ANY constant-gap sequence).',
      'Pythagorean triplets: (3,4,5), (5,12,13), (7,24,25), (8,15,17), (9,40,41), (20,21,29) + scaled multiples.',
      'Exponential equations (3^(x−1) = 3^(2x−5)): lock the SAME base first, then set exponents equal.',
    ],
    breakdowns: [
      {
        title: 'Why Dividing Exponents by HCF Compares Giant Powers',
        example: 'Which is larger: 2⁷²  or  5³⁶?',
        steps: [
          'Find HCF(72, 36) = 36.',
          'Use the exponent rule a^(m×k) = (aᵐ)ᵏ:  2⁷² = (2²)³⁶ = 4³⁶  and  5³⁶ = (5¹)³⁶ = 5³⁶.',
          'Now BOTH numbers are raised to the exact same positive power (³⁶)!',
          'Since 5 > 4, raising both to the 36th power keeps 5³⁶ > 4³⁶ = 2⁷².',
        ],
        why: 'Comparing two powers is trivial the second either their BASES match or their EXPONENTS match — HCF builds the biggest matching outer exponent in one step.',
        result: '5³⁶ is larger',
      },
      {
        title: 'Same-Base Lock (Why Exponents Equate)',
        example: 'Solve 3^(x − 1) = 9^(x − 2.5)  (or 3^(x−1) = 3^(2x−5))',
        steps: [
          'Rewrite 9 as 3² so both sides share base 3:  3^(x−1) = (3²)^(x−2.5) = 3^(2x−5).',
          'For base > 1, 3ᵃ = 3ᵇ holds ONLY when a = b.',
          'Equate exponents: x − 1 = 2x − 5 → x = 4!',
        ],
        why: '3ˣ strictly climbs upward with x (never repeats a value), so identical outputs force identical exponents.',
        result: 'x = 4',
        watchOut: 'Never apply this to base 1, 0, or −1 (since 1² = 1⁷ even though 2 ≠ 7!).',
      },
    ],
    dailyDrill: 'Compare 3 pairs of giant powers (e.g. 3⁴⁴ vs 2⁶⁶) mentally using HCF of exponents.',
  },
};
