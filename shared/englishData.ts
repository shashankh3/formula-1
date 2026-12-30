/**
 * RBI Grade A Paper I Objective English & Paper II Descriptive English (Essay + Précis).
 * Double-audited as of 27 Dec 2026 — shared by both Web (/app#english) and Mobile (EnglishPaper2Modal),
 * and indexed by the QuantFlow Sensei AI tutor.
 */

export interface EnglishGrammarRule {
  id: string;
  order: number;
  title: string;
  rule: string;
  example: string;
  trap: string;
}

export interface EnglishMcq {
  questionKey: string;
  subtopic: string;
  passageId?: string;
  prompt: string;
  options: string[];
  correctOption: string;
  explanation: string;
}

export interface EnglishMasteryChapter {
  id: string;
  order: number;
  title: string;
  tag: string;
  points: string[];
}

export interface EnglishPassage {
  id: string;
  kind: 'rc' | 'cloze';
  title: string;
  text: string;
}

export interface Paper2RubricItem {
  id: string;
  order: number;
  criterion: string;
}

export interface Paper2PracticePrompt {
  id: string;
  order: number;
  title: string;
  dataCues: string;
}

export interface Paper2BlueprintRow {
  window: string;
  minutes: number;
  task: string;
  marks: string;
  targetStructure: string;
  differentiator: string;
}

export interface Paper2Rule {
  id: string;
  title: string;
  detail: string;
}

export interface Paper2EssayNote {
  label: string;
  text: string;
}

export interface Paper2ModelEssay {
  id: string;
  order: number;
  title: string;
  themeTag: string;
  targetWordRange: string;
  paragraphs: string[];
  whyItScoresHigh: Paper2EssayNote[];
  dataAnchors: string[];
}

export interface Paper2ModelPrecis {
  id: string;
  order: number;
  label: string;
  originalPassage: string;
  precisTitle: string;
  precisBody: string;
  whatWasCut?: string;
  whatWasPreserved?: string;
  rulesObeyed?: string;
}

export interface Paper2EssayBlueprint {
  id: string;
  order: number;
  title: string;
  themeTag: string;
  dataAnchors: string[];
  structure: string[];
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

// ============================================================================
// PAPER I — OBJECTIVE ENGLISH (10 High-Yield Rules + 35 Verified MCQs)
// ============================================================================

export const OBJECTIVE_ENGLISH_RULES: EnglishGrammarRule[] = [
  {
    id: 'eng-r1',
    order: 1,
    title: 'Neither…nor / Either…or / Not only…but also',
    rule: 'The verb agrees with the NEAREST subject.',
    example: 'Neither the manager nor the clerks WERE present.',
    trap: 'Do not match the verb to the first subject when the second subject differs in number.',
  },
  {
    id: 'eng-r2',
    order: 2,
    title: 'As well as / Along with / Together with / Besides',
    rule: 'The verb agrees with the FIRST subject.',
    example: 'The Governor, along with Deputy Governors, HAS arrived.',
    trap: 'Phrases inside commas add context — they never change a singular first subject to plural.',
  },
  {
    id: 'eng-r3',
    order: 3,
    title: 'One of + Plural Noun + Singular Verb',
    rule: 'Always follow "One of (the)" with a PLURAL noun and a SINGULAR verb.',
    example: 'One of the banks HAS reported lower GNPA.',
    trap: 'Both "One of the bank" (singular noun) and "…have reported" (plural verb) are wrong.',
  },
  {
    id: 'eng-r4',
    order: 4,
    title: 'Hardly / Scarcely…when & No sooner…than',
    rule: '"Hardly/Scarcely" pairs with WHEN; "No sooner" pairs with THAN (with inverted verb).',
    example: 'No sooner had the MPC hiked rates THAN bond yields rose.',
    trap: 'Examiners love swapping "than" with "when" or "then".',
  },
  {
    id: 'eng-r5',
    order: 5,
    title: 'Lest…should',
    rule: '"Lest" is already negative and takes ONLY "should" — never "not" or "may".',
    example: 'Act promptly lest inflation expectations should unanchor.',
    trap: 'Writing "lest … should not" is a double negative.',
  },
  {
    id: 'eng-r6',
    order: 6,
    title: 'Fewer vs Less',
    rule: 'Use FEWER for countable nouns; use LESS for uncountable nouns.',
    example: 'Fewer branches opened, resulting in less liquidity pressure.',
    trap: 'Avoid "less branches" or "fewer liquidity".',
  },
  {
    id: 'eng-r7',
    order: 7,
    title: 'Prefer / Senior / Junior / Superior / Prior',
    rule: 'These Latin -ior comparatives (plus the verb "prefer" with nouns/gerunds) always take "TO", never "than" (with infinitives, use "prefer to X rather than Y").',
    example: 'Complete KYC verification prior TO onboarding new merchants.',
    trap: 'Never write "prior than" or "prefer equity than bonds".',
  },
  {
    id: 'eng-r8',
    order: 8,
    title: 'Conditional Type 3',
    rule: 'If + Past Perfect (had + V3), … would have + V3.',
    example: 'If the bank had flagged the mule account early, it would have stopped the fraud.',
    trap: 'Never put "would have" inside the "if" clause.',
  },
  {
    id: 'eng-r9',
    order: 9,
    title: 'Since vs For',
    rule: '"Since" marks an exact starting point; "For" marks a duration.',
    example: 'Inflation targeting has operated since 2016 (for over a decade).',
    trap: 'Never write "since five years" or "for 2016".',
  },
  {
    id: 'eng-r10',
    order: 10,
    title: 'Redundancy Killers',
    rule: 'Cut repeated meanings: drop "back" from return/revert, "again" from repeat, "up" from cope up with, and "of" from active-voice comprise.',
    example: 'Use "cope with rising fraud" and "the panel comprises six members".',
    trap: '"Cope up with", "revert back", "repeat again", and "comprise of" (active) are classic bank-exam errors.',
  },
];

export const OBJECTIVE_ENGLISH_QUESTIONS: EnglishMcq[] = [
  {
    questionKey: 'eng:err:1',
    subtopic: 'Error Spotting',
    prompt: 'Spot the error: "Neither the chief economist (A) / nor the two analysts (B) / has submitted (C) / the revised forecast. (D)"',
    options: ['C ("has submitted" → "have submitted")', 'A', 'B', 'No error'],
    correctOption: 'C ("has submitted" → "have submitted")',
    explanation: 'With "Neither…nor", the verb agrees with the nearest subject ("two analysts", plural) → "have submitted".',
  },
  {
    questionKey: 'eng:err:2',
    subtopic: 'Error Spotting',
    prompt: 'Spot the error: "No sooner did the MPC (A) / announce the rate hike (B) / when bond yields (C) / jumped sharply. (D)"',
    options: ['C ("when" → "than")', 'A', 'B', 'No error'],
    correctOption: 'C ("when" → "than")',
    explanation: '"No sooner" ALWAYS pairs with "than", never "when".',
  },
  {
    questionKey: 'eng:err:3',
    subtopic: 'Error Spotting',
    prompt: 'Spot the error: "One of the largest public sector bank (A) / has launched (B) / a new digital lending platform (C) / for MSMEs. (D)"',
    options: ['A ("bank" → "banks")', 'B', 'C', 'No error'],
    correctOption: 'A ("bank" → "banks")',
    explanation: '"One of the" MUST be followed by a plural noun ("banks") and a singular verb ("has launched").',
  },
  {
    questionKey: 'eng:err:4',
    subtopic: 'Error Spotting',
    prompt: 'Spot the error: "The committee will meet (A) / next week to discuss (B) / how to cope up with (C) / rising cyber fraud. (D)"',
    options: ['C ("cope up with" → "cope with")', 'A', 'B', 'No error'],
    correctOption: 'C ("cope up with" → "cope with")',
    explanation: 'Standard idiomatic usage is "cope with" (never "cope up with").',
  },
  {
    questionKey: 'eng:err:5',
    subtopic: 'Error Spotting',
    prompt: 'Spot the error: "The RBI Governor, along with (A) / four Deputy Governors, (B) / are attending (C) / the Basel summit. (D)"',
    options: ['C ("are attending" → "is attending")', 'A', 'B', 'No error'],
    correctOption: 'C ("are attending" → "is attending")',
    explanation: 'With "along with", the verb agrees with the FIRST subject ("The RBI Governor", singular) → "is attending".',
  },
  {
    questionKey: 'eng:fill:1',
    subtopic: 'Single Filler',
    prompt: 'Regulators must remain _____ against emerging cyber risks as digital payment volumes scale rapidly.',
    options: ['vigilant', 'negligent', 'redundant', 'complacent'],
    correctOption: 'vigilant',
    explanation: '"Vigilant" (watchful/alert) fits regulatory oversight; the other three imply carelessness or excess.',
  },
  {
    questionKey: 'eng:fill:2',
    subtopic: 'Preposition Trap',
    prompt: 'All regulated entities must complete KYC verification prior _____ onboarding new merchant accounts.',
    options: ['to', 'than', 'from', 'before'],
    correctOption: 'to',
    explanation: '"Prior" always takes the preposition "to" ("prior to").',
  },
  {
    questionKey: 'eng:vocab:1',
    subtopic: 'Banking Vocabulary',
    prompt: 'Choose the closest synonym of "PRUDENTIAL" (as used in "prudential banking norms"):',
    options: ['Cautious and risk-averse', 'Speculative', 'Reckless', 'Temporary'],
    correctOption: 'Cautious and risk-averse',
    explanation: '"Prudential" refers to careful, risk-conscious governance designed to safeguard financial stability.',
  },
  {
    questionKey: 'eng:idiom:1',
    subtopic: 'Idiom / Phrase',
    prompt: 'What does the idiom "weather the storm" mean in an economic report?',
    options: [
      'Survive a difficult period without severe damage',
      'Cause a financial crisis',
      'Postpone a policy decision',
      'Predict monsoon rainfall',
    ],
    correctOption: 'Survive a difficult period without severe damage',
    explanation: '"Weather the storm" means to endure and come through a period of turbulence safely.',
  },
  {
    questionKey: 'eng:pj:1',
    subtopic: 'Para-Jumble',
    prompt:
      'Arrange into a coherent paragraph:\n(P) Consequently, banks have invested heavily in AI-based fraud detection.\n(Q) India’s retail digital payments have expanded at an unprecedented pace.\n(R) However, this rapid growth has also attracted sophisticated cyber scams.\n(S) This step aims to preserve public trust in digital rails.',
    options: ['Q-R-P-S', 'Q-P-R-S', 'R-Q-P-S', 'P-Q-R-S'],
    correctOption: 'Q-R-P-S',
    explanation: 'Q introduces digital growth → R contrasts ("However", scams) → P gives response ("Consequently", AI) → S concludes ("This step").',
  },
  // ── ELITE PACK: 25 VERIFIED OBJECTIVE ENGLISH MCQs (RC, Cloze, PJ, Error, Vocab) ──
  {
    questionKey: 'eng:rc:1',
    subtopic: 'Reading Comp',
    passageId: 'passage-rc-eblr',
    prompt: 'What is the primary central idea of the passage?',
    options: [
      'Faster monetary transmission via EBLR improves policy speed but creates deposit-pricing and margin trade-offs that require strong bank balance sheets.',
      'Central banks should abolish EBLR and return to slow internal lending benchmarks.',
      'Household mutual funds have completely replaced commercial bank deposits in India.',
      'Net Interest Margins always expand permanently whenever policy rates are raised.',
    ],
    correctOption:
      'Faster monetary transmission via EBLR improves policy speed but creates deposit-pricing and margin trade-offs that require strong bank balance sheets.',
    explanation:
      'The passage balances EBLR’s faster transmission (Para 1) against deposit competition and margin compression (Para 2), concluding that resilient liquidity and asset quality are essential.',
  },
  {
    questionKey: 'eng:rc:2',
    subtopic: 'Reading Comp',
    passageId: 'passage-rc-eblr',
    prompt: 'According to the passage, why did monetary transmission historically lag in India?',
    options: [
      'Lenders priced loans on internal cost-of-funds benchmarks that adjusted slowly to policy changes.',
      'The RBI forbade banks from resetting floating loan rates more than once a decade.',
      'Commercial banks refused to accept household retail deposits.',
      'Small-savings rates were linked daily to the policy repo rate.',
    ],
    correctOption:
      'Lenders priced loans on internal cost-of-funds benchmarks that adjusted slowly to policy changes.',
    explanation: 'Explicitly stated in sentence 2 of paragraph 1.',
  },
  {
    questionKey: 'eng:rc:3',
    subtopic: 'Reading Comp',
    passageId: 'passage-rc-eblr',
    prompt: 'What risk arises if banks delay raising deposit rates during a tightening cycle, as stated in the passage?',
    options: [
      'Slower deposit mobilisation, which can constrain future credit growth.',
      'Immediate abolition of quarterly EBLR loan resets.',
      'A sharp decline in equity and mutual fund inflows.',
      'Zero credit risk premia across all retail borrowers.',
    ],
    correctOption: 'Slower deposit mobilisation, which can constrain future credit growth.',
    explanation:
      'Directly stated in paragraph 2: “Conversely, delaying deposit repricing risks slower deposit mobilisation, constraining future credit growth.”',
  },
  {
    questionKey: 'eng:rc:4',
    subtopic: 'Reading Comp',
    passageId: 'passage-rc-eblr',
    prompt: 'Which word is MOST SIMILAR in meaning to “markedly” as used in paragraph 1?',
    options: ['Noticeably', 'Secretly', 'Barely', 'Randomly'],
    correctOption: 'Noticeably',
    explanation: '“Markedly” means noticeably, clearly, or significantly.',
  },
  {
    questionKey: 'eng:rc:5',
    subtopic: 'Reading Comp',
    passageId: 'passage-rc-eblr',
    prompt: 'Which word is MOST OPPOSITE in meaning to “contained” as used in the final sentence (“keeps credit risk premia contained”)?',
    options: ['Unrestrained', 'Measured', 'Limited', 'Controlled'],
    correctOption: 'Unrestrained',
    explanation: 'Here “contained” means kept under control or bounded; its antonym is “unrestrained”.',
  },
  {
    questionKey: 'eng:rc:6',
    subtopic: 'Reading Comp',
    passageId: 'passage-rc-eblr',
    prompt: 'What is the overall tone of the passage?',
    options: [
      'Analytical and balanced',
      'Sarcastic and dismissive',
      'Alarmist and sensational',
      'Nostalgic and emotional',
    ],
    correctOption: 'Analytical and balanced',
    explanation: 'The author weighs benefits, asymmetries, and policy trade-offs calmly in objective institutional prose.',
  },
  {
    questionKey: 'eng:clz:1',
    subtopic: 'Cloze Test',
    passageId: 'passage-clz-dpi',
    prompt: 'Cloze Blank (1): “…has simultaneously ____(1)____ the attack surface for cybercriminals.”',
    options: ['widened', 'shrunk', 'abolished', 'ignored'],
    correctOption: 'widened',
    explanation: 'Rapid transaction growth expands (“widens”) the potential attack surface.',
  },
  {
    questionKey: 'eng:clz:2',
    subtopic: 'Cloze Test',
    passageId: 'passage-clz-dpi',
    prompt: 'Cloze Blank (2): “…making recovery nearly ____(2)____ once cash is fragmented across banks.”',
    options: ['impossible', 'effortless', 'mandatory', 'profitable'],
    correctOption: 'impossible',
    explanation: 'Layering and fragmenting stolen money across mule accounts makes fund recovery nearly impossible.',
  },
  {
    questionKey: 'eng:clz:3',
    subtopic: 'Cloze Test',
    passageId: 'passage-clz-dpi',
    prompt: 'Cloze Blank (3): “…without penalising innocent account holders through ____(3)____ freezes…”',
    options: ['indefinite', 'transparent', 'beneficial', 'brief'],
    correctOption: 'indefinite',
    explanation: 'Contrasts directly with “time-bound review procedures” in the same sentence.',
  },
  {
    questionKey: 'eng:clz:4',
    subtopic: 'Cloze Test',
    passageId: 'passage-clz-dpi',
    prompt: 'Cloze Blank (4): “…unless law-enforcement directives ____(4)____ continuation.”',
    options: ['warrant', 'prohibit', 'forget', 'mock'],
    correctOption: 'warrant',
    explanation: '“Warrant” means legally justify or necessitate.',
  },
  {
    questionKey: 'eng:clz:5',
    subtopic: 'Cloze Test',
    passageId: 'passage-clz-dpi',
    prompt: 'Cloze Blank (5): “…speed and consumer protection are ____(5)____ rather than competing goals.”',
    options: ['complementary', 'contradictory', 'obsolete', 'trivial'],
    correctOption: 'complementary',
    explanation: '“Rather than competing goals” requires “complementary” (mutually reinforcing).',
  },
  {
    questionKey: 'eng:pj:e1',
    subtopic: 'Para Jumble',
    prompt:
      'Arrange the 5 sentences into a coherent paragraph:\n(A) Consequently, banks must evaluate borrowers’ actual cash flows rather than relying solely on physical collateral.\n(B) Traditional collateral-heavy lending often excludes young, asset-light micro-enterprises despite healthy sales.\n(C) Platforms such as the Unified Lending Interface address this gap by aggregating verified GST, account, and land records with user consent.\n(D) This consent-based data architecture cuts turnaround times from weeks to minutes.\n(E) Ultimately, faster and fairer underwriting deepens formal financial inclusion across underserved districts.',
    options: ['B–A–C–D–E', 'A–B–C–D–E', 'B–C–A–D–E', 'C–B–A–E–D'],
    correctOption: 'B–A–C–D–E',
    explanation:
      'B introduces the problem; A follows via “Consequently”; C gives the ULI solution; D links via “This consent-based data architecture”; E closes via “Ultimately”.',
  },
  {
    questionKey: 'eng:pj:e2',
    subtopic: 'Para Jumble',
    prompt:
      'Arrange the 5 sentences into a coherent paragraph:\n(A) However, headline tariff cuts alone cannot guarantee sustained export growth.\n(B) Over the past year, India accelerated bilateral trade diplomacy with major advanced economies.\n(C) To convert preferential access into market share, domestic firms must meet strict quality standards and cut logistics bottlenecks.\n(D) These agreements lower customs duties on labour-intensive goods ranging from textiles to engineering products.\n(E) Non-tariff barriers and carbon-compliance disclosures increasingly shape buyers’ sourcing decisions in Western markets.',
    options: ['B–D–A–E–C', 'B–A–D–E–C', 'D–B–A–C–E', 'B–D–E–A–C'],
    correctOption: 'B–D–A–E–C',
    explanation:
      'B opens the topic; D refers back via “These agreements”; A pivots via “However”; E explains the barrier; C gives the closing prescription.',
  },
  {
    questionKey: 'eng:err:e1',
    subtopic: 'Error Spotting',
    prompt:
      'Find the grammatically INCORRECT segment:\n(A) Neither the senior managers / (B) nor the branch director / (C) have approved / (D) the revised credit policy yet.',
    options: [
      '(C) have approved',
      '(A) Neither the senior managers',
      '(B) nor the branch director',
      '(D) the revised credit policy yet',
    ],
    correctOption: '(C) have approved',
    explanation:
      'Rule of Proximity: with “Neither…nor”, the verb agrees with the NEAREST subject (“the branch director” — singular) → “has approved”.',
  },
  {
    questionKey: 'eng:err:e2',
    subtopic: 'Error Spotting',
    prompt:
      'Find the grammatically INCORRECT segment:\n(A) No sooner had the MPC / (B) announced the rate hike / (C) when sovereign bond yields / (D) surged sharply across tenors.',
    options: [
      '(C) when sovereign bond yields',
      '(A) No sooner had the MPC',
      '(B) announced the rate hike',
      '(D) surged sharply across tenors',
    ],
    correctOption: '(C) when sovereign bond yields',
    explanation: '“No sooner” ALWAYS pairs with “than” (never “when”).',
  },
  {
    questionKey: 'eng:err:e3',
    subtopic: 'Error Spotting',
    prompt:
      'Find the grammatically INCORRECT segment:\n(A) One of the major challenges / (B) facing Indian exporters / (C) are compliance with / (D) tightening environmental standards.',
    options: [
      '(C) are compliance with',
      '(A) One of the major challenges',
      '(B) facing Indian exporters',
      '(D) tightening environmental standards',
    ],
    correctOption: '(C) are compliance with',
    explanation: '“One of the + plural noun” takes a SINGULAR verb matching “One” → “is compliance with”.',
  },
  {
    questionKey: 'eng:err:e4',
    subtopic: 'Error Spotting',
    prompt:
      'Find the grammatically INCORRECT segment:\n(A) Despite of repeated warnings / (B) from the central bank, / (C) several unregulated apps continued / (D) charging hidden processing fees.',
    options: [
      '(A) Despite of repeated warnings',
      '(B) from the central bank,',
      '(C) several unregulated apps continued',
      '(D) charging hidden processing fees.',
    ],
    correctOption: '(A) Despite of repeated warnings',
    explanation: 'Never write “Despite of”—use either “Despite repeated warnings” or “In spite of repeated warnings”.',
  },
  {
    questionKey: 'eng:err:e5',
    subtopic: 'Error Spotting',
    prompt:
      'Find the grammatically INCORRECT segment:\n(A) The committee recommended / (B) that every regulated lender / (C) ensures strict independence / (D) for its internal audit head.',
    options: [
      '(C) ensures strict independence',
      '(A) The committee recommended',
      '(B) that every regulated lender',
      '(D) for its internal audit head.',
    ],
    correctOption: '(C) ensures strict independence',
    explanation: 'Mandative Subjunctive after “recommended that” requires the bare base verb → “ensure”.',
  },
  {
    questionKey: 'eng:err:e6',
    subtopic: 'Sentence Improvement',
    prompt:
      'Choose the best replacement for the bracketed parts:\n“Scarcely [the central bank had released] the circular [than] market liquidity tightened.”',
    options: [
      'had the central bank released … when',
      'the central bank released … than',
      'did the central bank released … when',
      'has the central bank released … than',
    ],
    correctOption: 'had the central bank released … when',
    explanation: 'Negative adverb inversion requires “Scarcely + had + subject + V3” and pairs strictly with “when”.',
  },
  {
    questionKey: 'eng:voc:e1',
    subtopic: 'Word Swap',
    prompt:
      'Which pair of tagged words must be SWAPPED?\n“To (A)curb inflation without (B)stifling growth, policymakers must (C)vulnerable credit flows to (D)protect MSMEs.”',
    options: ['C and D', 'A and B', 'B and C', 'A and D'],
    correctOption: 'C and D',
    explanation: 'Swapping C and D produces: “…must PROTECT credit flows to VULNERABLE MSMEs.”',
  },
  {
    questionKey: 'eng:voc:e2',
    subtopic: 'Word Swap',
    prompt:
      'Which pair of tagged words must be SWAPPED?\n“A (A)credible climate taxonomy helps (B)greenwashing private capital while preventing (C)mobilise across (D)hard-to-abate sectors.”',
    options: ['B and C', 'A and B', 'C and D', 'A and D'],
    correctOption: 'B and C',
    explanation:
      'Swapping B and C gives: “…helps MOBILISE private capital while preventing GREENWASHING across hard-to-abate sectors.”',
  },
  {
    questionKey: 'eng:voc:e3',
    subtopic: 'Double Filler',
    prompt:
      'Choose the best pair of words:\n“Although headline GDP growth remained ______, persistent food-price shocks forced the committee to adopt a more ______ monetary stance.”',
    options: [
      'resilient … hawkish',
      'fragile … dovish',
      'stagnant … reckless',
      'volatile … indifferent',
    ],
    correctOption: 'resilient … hawkish',
    explanation: '“Although” contrasts strong (“resilient”) growth with inflation shocks requiring a tighter (“hawkish”) stance.',
  },
  {
    questionKey: 'eng:voc:e4',
    subtopic: 'Double Filler',
    prompt:
      'Choose the best pair of words:\n“Decoupling risk officers’ pay from quarterly profit targets is essential to ______ conflicts of interest and strengthen institutional ______.”',
    options: [
      'mitigate … oversight',
      'encourage … complacency',
      'amplify … arbitrage',
      'ignore … opacity',
    ],
    correctOption: 'mitigate … oversight',
    explanation: 'Decoupling pay reduces (“mitigates”) conflicts of interest and strengthens internal “oversight”.',
  },
  {
    questionKey: 'eng:voc:e5',
    subtopic: 'Connector',
    prompt:
      'Select the connector that BEST joins the two sentences:\nSentence 1: Public capital expenditure has anchored infrastructure momentum.\nSentence 2: Crowding in private investment remains vital to sustain long-term fiscal discipline.',
    options: ['Nevertheless', 'Therefore', 'Because', 'Similarly'],
    correctOption: 'Nevertheless',
    explanation: 'Sentence 2 qualifies Sentence 1—“Nevertheless” cleanly marks that contrast.',
  },
  {
    questionKey: 'eng:voc:e6',
    subtopic: 'Vocab in Context',
    prompt: 'In regulatory writing, “prudential norms” for banks MOST closely refer to rules designed to:',
    options: [
      'Ensure financial soundness, adequate capital buffers, and disciplined risk management',
      'Mandate uniform branch architecture and marketing colours',
      'Guarantee zero interest rates on all sovereign bonds',
      'Replace statutory audits with voluntary customer polls',
    ],
    correctOption: 'Ensure financial soundness, adequate capital buffers, and disciplined risk management',
    explanation: '“Prudential” means exercising careful foresight to safeguard solvency, liquidity, and systemic stability.',
  },
];

export const OBJECTIVE_ENGLISH_CHAPTERS: EnglishMasteryChapter[] = [
  {
    id: 'e-grammar-errors',
    order: 1,
    title: '15 Golden Grammar Rules (Error Spotting & Improvement)',
    tag: 'GRAMMAR',
    points: [
      '1. Neither…nor / Either…or / Not only…but also → Verb agrees with the NEAREST subject (Proximity Rule).',
      '2. As well as / Along with / Together with / In addition to → Verb agrees with the FIRST subject only.',
      '3. One of the + PLURAL Noun + SINGULAR Verb (“One of the major challenges IS…”).',
      '4. A number of + Plural Noun + PLURAL Verb vs The number of + Plural Noun + SINGULAR Verb.',
      '5. No sooner + Auxiliary + Subject + … + THAN (never “when” or “then”).',
      '6. Hardly / Scarcely + had + Subject + V3 + … + WHEN (never “than”).',
      '7. Negative Adverb Inversion: Seldom / Never / Rarely / Not only at sentence start → invert verb before subject (“Seldom have banks seen…”).',
      '8. Despite (NO “of”) vs In spite of (WITH “of”). Never write “Despite of” or “Comprise of” (active voice).',
      '9. Mandative Subjunctive: recommend/insist/mandate/suggest + that + Subject + BASE VERB (“recommended that every bank ENSURE…”).',
      '10. Conditionals: Type 1 (If present → will+V1), Type 2 (If past/were → would+V1), Type 3 (If had+V3 → would have+V3).',
      '11. Between (2 items, takes “and” — never “to”) vs Among (3+ items).',
      '12. Fewer (countable nouns: fewer branches) vs Less (uncountable nouns: less liquidity).',
      '13. Parallelism: Items joined by and/or/both…and/not only…but also must share identical grammatical form.',
      '14. Dangling Modifiers: Opening participial phrase (“Reviewing the balance sheet, …”) must immediately name the DOER as subject.',
      '15. Uncountable Traps: information, advice, equipment, furniture, luggage, scenery take singular verbs and NO plural “-s”.',
    ],
  },
  {
    id: 'e-rc-inference',
    order: 2,
    title: 'Reading Comprehension (RBI Finance & Policy Passages)',
    tag: 'RC STRATEGY',
    points: [
      '15-Minute Pacing: Spend 3–4 min skimming structure (Para 1 Thesis → Para 2 Contrast/Evidence → Final Para Solution).',
      'Order of Attack: Vocab / Synonym-Antonym first (30s) → Fact/Detail Qs → Main Idea → Inference & Tone last.',
      'Extreme-Word Elimination: Cross out options containing “always”, “never”, “completely”, “solely”, “all”, or “abolish”.',
      'True Tone Bank: RBI / Mint / Economist passages are almost always “Analytical”, “Cautiously optimistic”, “Balanced”, or “Pragmatic”.',
    ],
  },
  {
    id: 'e-parajumbles-connectors',
    order: 3,
    title: 'Para Jumbles & Sentence Connectors',
    tag: 'COHERENCE',
    points: [
      'Step 1 (Find the Opener): Independent general statement — NO dangling pronouns (it, they, this, these, such) or contrast openers (However, Consequently, Therefore).',
      'Step 2 (Lock Mandatory Pairs): Noun → Pronoun (“bilateral trade pacts” → “These agreements”), Full Form → Acronym, Cause → Effect.',
      'Step 3 (Verify Closing): Summarising cues (“Ultimately”, “Going forward”, “Therefore”).',
      'Connectors Map: Contrast (However, Nevertheless, Albeit, Whereas) | Cause-Effect (Consequently, Hence, Therefore) | Addition (Furthermore, Moreover).',
    ],
  },
  {
    id: 'e-cloze-vocab',
    order: 4,
    title: 'Cloze Test, Word Swap & Double Fillers',
    tag: 'VOCAB & POS',
    points: [
      'Step 1 (Polarity Check): Determine whether the blank needs POSITIVE (+), NEGATIVE (−), or NEUTRAL using pivots (“yet”, “although”, “without”, “rather than”).',
      'Step 2 (Part-of-Speech Filter): Check surrounding grammar (“a/an” → noun/adj; “to” → base verb/noun; “has + ___” → V3 past participle).',
      'Step 3 (Word Swap Fast Scan): Spot obvious POS clashes first (e.g., adjective in verb slot: “must vulnerable” → instant swap cue).',
    ],
  },
];

export const ENGLISH_PASSAGES: Record<string, EnglishPassage> = {
  'passage-rc-eblr': {
    id: 'passage-rc-eblr',
    kind: 'rc',
    title: 'Reading Comprehension Passage — Monetary Transmission & EBLR (Q1–Q6)',
    text:
      'Central banks rarely struggle to change policy interest rates; their harder task is ensuring that those changes transmit smoothly into lending and deposit rates across the real economy. In bank-dominated economies like India, monetary transmission historically lagged because lenders priced loans against internal cost-of-funds benchmarks that adjusted slowly to policy shifts. The introduction of the External Benchmark Lending Rate (EBLR) framework changed this dynamic markedly for floating-rate retail and micro-enterprise loans, linking resets directly to the Reserve Bank of India’s policy repo rate every quarter.\n\nYet faster lending-rate transmission introduces a subtler asymmetry on bank balance sheets. When the central bank tightens policy swiftly amid stubborn inflation, loan yields reprice almost immediately, whereas deposit rates must compete against mutual funds, equities, and small-savings instruments to retain household liquidity. If banks bid aggressively for bulk term deposits to bridge credit-deposit gaps, funding costs rise and Net Interest Margins compress. Conversely, delaying deposit repricing risks slower deposit mobilisation, constraining future credit growth. Effective monetary management therefore depends not only on calibrated rate decisions, but also on resilient bank liquidity buffers, transparent deposit pricing, and steady asset quality that keeps credit risk premia contained.',
  },
  'passage-clz-dpi': {
    id: 'passage-clz-dpi',
    kind: 'cloze',
    title: 'Cloze Test Passage — Digital Payments & Money Mules (Blanks 1–5)',
    text:
      'India’s digital payments ecosystem has achieved extraordinary scale, yet rapid transaction growth has simultaneously ____(1)____ the attack surface for cybercriminals. Fraudsters routinely exploit unsuspecting citizens by routing stolen funds through layered ‘money mule’ accounts, making recovery nearly ____(2)____ once cash is fragmented across banks. To counter this threat without penalising innocent account holders through ____(3)____ freezes, regulators have combined network-level fraud intelligence with clear, time-bound review procedures. Banks must promptly notify customers of temporary debit holds and lift restrictions within statutory ceilings unless law-enforcement directives ____(4)____ continuation. Ultimately, public trust in digital finance rests on proving that speed and consumer protection are ____(5)____ rather than competing goals.',
  },
};

// ============================================================================
// PAPER II — DESCRIPTIVE ENGLISH (30 Marks · 45 Min · Part of 240-Mark Merit)
// ============================================================================

export const PAPER2_META = {
  title: 'RBI Grade A Paper II — Descriptive English',
  subtitle: '30 marks · 45 minutes · 2 Short Essays (10 each) + 1 Précis (10) · Typed right after 135m of Paper I',
  meritNote: 'Paper II marks count directly toward the 240-mark final merit list (~14–15 min per task).',
  essayTargetNote: 'Always follow the exact on-screen word limit; for timed practice, target 210–240 words per short essay.',
  precisTargetNote: 'Target one-third (⅓) of the original passage (±5 words) in a single paragraph with a crisp Title.',
};

export const PAPER2_BLUEPRINT: Paper2BlueprintRow[] = [
  {
    window: '0–14 min',
    minutes: 14,
    task: 'Précis',
    marks: '10 marks',
    targetStructure: 'Title + 1 single paragraph (~⅓ of original words)',
    differentiator: 'Captures all core arguments in your own words; zero copied sentences, zero examples, zero outside opinions',
  },
  {
    window: '14–28 min',
    minutes: 14,
    task: 'Short Essay 1',
    marks: '10 marks',
    targetStructure: '4 paragraphs: Hook/Context → Data/Current Reality → Policy/Challenges → Way Forward',
    differentiator: 'Direct thesis in sentence 1; 2–3 accurate numbers; balanced pros + constraints; no filler sentences',
  },
  {
    window: '28–42 min',
    minutes: 14,
    task: 'Short Essay 2',
    marks: '10 marks',
    targetStructure: 'Same 4-paragraph template (~210–240 words)',
    differentiator: 'Crisp transitions; formal third-person tone; stays strictly on the prompt’s angle',
  },
  {
    window: '42–45 min',
    minutes: 3,
    task: 'Proofread (All 3)',
    marks: 'Protects 2–3 marks',
    targetStructure: 'Line-by-line typo & grammar sweep',
    differentiator: 'Fixes typing slips, subject-verb agreement, articles (a/an/the), capitalisation, and missing full stops',
  },
];

export const PRECIS_GOLDEN_RULES: Paper2Rule[] = [
  {
    id: 'pr-1',
    title: 'Strict ⅓ Length',
    detail: 'Keep the précis to one-third of the original passage (±5 words in strict practice; ±10% max tolerance). Always check the word counter.',
  },
  {
    id: 'pr-2',
    title: 'Crisp 4–7 Word Title',
    detail: 'Write a concise, neutral title summarising the central theme of the passage.',
  },
  {
    id: 'pr-3',
    title: 'Single Cohesive Paragraph',
    detail: 'NO bullet points, NO subheadings, NO extra line breaks inside the précis body.',
  },
  {
    id: 'pr-4',
    title: 'Third-Person Objective Voice',
    detail: 'Write neutrally in third person (usually past tense or timeless present matching the passage).',
  },
  {
    id: 'pr-5',
    title: 'Own Words & Zero Outside Facts',
    detail: 'Paraphrase core ideas, drop examples/anecdotes, and never inject outside statistics or personal opinions.',
  },
];

export const PAPER2_EXAM_DAY_RULES: Paper2Rule[] = [
  {
    id: 'ed-1',
    title: 'In a précis, NEVER bring in outside knowledge',
    detail: 'Even if you know the exact date of the EU FTA (16 Dec 2026) or the remittance figure ($135.4 Bn), do not insert it unless it appears in the passage. Précis grading penalises outside facts and personal opinions.',
  },
  {
    id: 'ed-2',
    title: 'Never use bullets or headings inside an essay or précis',
    detail: 'Paper II tests continuous formal prose. Use 4 clean paragraphs for each essay and 1 single paragraph (plus a short Title) for the précis.',
  },
  {
    id: 'ed-3',
    title: 'Avoid first-person pronouns',
    detail: 'Skip “I think”, “In my opinion”, and “We must”. Write in an authoritative third-person institutional voice (“Policymakers must…”, “Sustained investment is required…”).',
  },
  {
    id: 'ed-4',
    title: 'Never fake statistics in an essay',
    detail: 'One accurate number (4.3% fiscal deficit, 70.0 FI-Index) elevates an essay; one fabricated or misquoted number immediately lowers credibility. If unsure of a decimal, state the verified qualitative trend instead.',
  },
  {
    id: 'ed-5',
    title: 'Respect the word counter strictly',
    detail: 'Aim for ±10% of the stated limit on essays and within ±5 words of ⅓ length on the précis. Leaving Essay 2 half-finished costs far more than writing a tight 210-word Essay 1.',
  },
  {
    id: 'ed-6',
    title: 'Guard the last 3 minutes exclusively for proofreading',
    detail: 'Typing after 135 minutes of objective MCQs causes subtle slips (form instead of from, there instead of their, missing -s on singular verbs). Catching 5–6 typos can easily swing 2–3 marks.',
  },
];

export const PAPER2_MODEL_ESSAYS: Paper2ModelEssay[] = [
  {
    id: 'essay-growth-inflation',
    order: 1,
    title: 'Balancing Economic Growth and Price Stability During Global Supply Shocks',
    themeTag: 'RBI & Monetary Policy',
    targetWordRange: '210–240 words',
    paragraphs: [
      'Sustaining high economic growth while anchoring inflation is the defining challenge of modern central banking. Under India’s flexible inflation targeting framework, the Reserve Bank of India (RBI) must keep headline Consumer Price Index (CPI) inflation within 4 percent plus or minus 2 percent while supporting growth. When global supply shocks strike—such as energy price spikes or geopolitical disruptions—policymakers face an acute trade-off between curbing price pressures and preserving domestic momentum.',
      'India’s late-2026 macroeconomic landscape illustrates this delicate balance. Real GDP expanded strongly at 7.8 percent in Q1 and 7.9 percent in Q2 of FY 2026–27, giving the RBI sufficient headroom to prioritise price stability. However, broadening price pressures pushed headline CPI above the 6 percent upper tolerance limit in October and November 2026. Waiting too long risks unanchoring household inflation expectations, which makes future disinflation far costlier in lost output and jobs.',
      'Accordingly, the Monetary Policy Committee raised the policy repo rate to 6.00 percent in December 2026 while retaining a calibrated tightening stance. Yet monetary policy alone cannot neutralise supply-side shocks without squeezing credit to MSMEs and households. Effective containment requires fiscal-monetary coordination: targeted buffer-stock releases, tariff adjustments, logistics efficiency, and disciplined deficit consolidation.',
      'Ultimately, durable growth cannot coexist with persistent high inflation. Timely, data-dependent rate action paired with supply-side reforms protects purchasing power, anchors investor confidence, and secures India’s medium-term trajectory toward Viksit Bharat.',
    ],
    whyItScoresHigh: [
      {
        label: 'Paragraph 1',
        text: 'Defines the exact institutional mandate (4% ± 2% headline CPI) and names the core tension immediately—no generic “Since time immemorial…” filler.',
      },
      {
        label: 'Paragraph 2',
        text: 'Grounds the argument in verified late-2026 figures (7.8%, 7.9%, >6% Oct–Nov CPI) and explains why delay is dangerous (unanchored expectations).',
      },
      {
        label: 'Paragraph 3',
        text: 'Shows RBI-officer maturity by acknowledging the limit of rate hikes (supply shocks + MSME squeeze) and bringing in fiscal-monetary coordination.',
      },
      {
        label: 'Paragraph 4',
        text: 'Crisp, forward-looking close without repeating earlier sentences.',
      },
    ],
    dataAnchors: ['FIT 4% ± 2%', 'Q1/Q2 FY27 GDP: 7.8% / 7.9%', 'Oct/Nov CPI: 6.09% / 6.17%', '64th MPC Repo: 6.00%'],
  },
  {
    id: 'essay-dpi-cyber',
    order: 2,
    title: 'India’s Digital Public Infrastructure — Expanding Financial Inclusion While Containing Cyber Fraud',
    themeTag: 'DPI & Cyber Resilience',
    targetWordRange: '210–240 words',
    paragraphs: [
      'India’s Digital Public Infrastructure (DPI) has transformed financial access from an aspirational policy goal into everyday reality. Anchored by interoperable rails such as UPI, Aadhaar-enabled authentication, and the Account Aggregator framework, formal finance has shifted decisively from mere account ownership to active usage—reflected in the RBI’s Financial Inclusion Index reaching 70.0 in March 2026 and UPI handling 86.7 percent of total payment volume in the first half of 2026.',
      'Yet unprecedented speed and scale have also expanded the cyber-fraud surface. Phishing, unauthorised payment links, digital-arrest scams, and layered money-mule accounts threaten to erode hard-won public trust, especially among first-time digital users. While platforms like the Unified Lending Interface promise frictionless credit for thin-file borrowers and small enterprises, rapid digitisation without proportional safeguards risks turning inclusion into vulnerability.',
      'Recent regulatory interventions reflect a pragmatic shift toward defence-in-depth. The Indian Digital Payment Intelligence Corporation (IDPIC) is building real-time network-level fraud intelligence across banks and urban co-operatives. Simultaneously, the RBI’s November 2026 money-mule debit-hold framework establishes time-bound review timelines, curbing illicit fund layering while preventing indefinite freezes on genuine accounts. Consolidated payment governance and customer-protection directions further strengthen grievance redressal and turnaround accountability.',
      'Going forward, technology must be matched by continuous user literacy, stricter onboarding hygiene, and swift law-enforcement coordination. Only when digital rails feel as safe as they are seamless will India’s DPI deliver lasting, equitable prosperity.',
    ],
    whyItScoresHigh: [
      {
        label: 'Balanced Lens',
        text: 'Praises DPI scale (FI-Index 70.0, 86.7% UPI volume) in Para 1, diagnoses the exact threat (money mules, digital-arrest scams) in Para 2, and cites specific regulatory architecture (IDPIC, Nov 2026 debit-hold SOP, consolidated DPSS directions) in Para 3.',
      },
      {
        label: 'Domain Vocabulary',
        text: 'Uses authentic RBI terms (interoperable rails, thin-file borrowers, defence-in-depth, turnaround accountability) in short, readable sentences without jargon bloat.',
      },
    ],
    dataAnchors: ['FI-Index: 70.0 (Mar 2026)', 'UPI H1 2026: 86.7% vol', 'IDPIC / DPIP', 'Money Mule SOP: 7d/7d/30d'],
  },
  {
    id: 'essay-green-finance',
    order: 3,
    title: 'Financing India’s Green Transition Without Compromising Growth and Fiscal Prudence',
    themeTag: 'Climate Finance & Fiscal',
    targetWordRange: '210–240 words',
    paragraphs: [
      'Financing the green transition poses a twin challenge for emerging economies: mobilising vast long-term capital for decarbonisation without derailing economic growth or fiscal discipline. For India, where per-capita energy demand must still rise to support industrialisation and urbanisation, transition policy cannot simply mimic advanced-economy templates. It must balance energy security, affordability, and climate resilience simultaneously.',
      'Recent milestones show strong policy intent. India crossed 300 GW of non-fossil power capacity in July 2026—over 60 percent of its 500 GW 2030 target—supported by residential rooftop solar under PM Surya Ghar, Green Energy Corridor Phase-III, and viability gap funding for grid-scale energy storage. Crucially, the Finance Ministry’s December 2026 Climate Finance Taxonomy adopts an “Adaptation First” lens, explicitly recognising transition finance for hard-to-abate sectors like iron, steel, and cement alongside clean power and mobility.',
      'Even so, public budgets alone cannot bridge the multi-trillion-dollar funding gap while adhering to fiscal consolidation, with the Centre targeting a 4.3 percent fiscal deficit in FY 2026–27. Crowding in private and global capital requires standardised disclosures to prevent greenwashing, deeper domestic corporate bond markets, credit-enhancement guarantees through institutions like NaBFID, and lower hedging costs for foreign green inflows.',
      'A credible taxonomy paired with blended finance and disciplined public investment can turn climate action into a competitive advantage—building resilient infrastructure, domestic clean-tech jobs, and sustainable growth.',
    ],
    whyItScoresHigh: [
      {
        label: 'Full Prompt Coverage',
        text: 'Hits every angle of the prompt: green transition (300 GW, Climate Finance Taxonomy), growth (industrialisation, hard-to-abate sectors), and fiscal prudence (4.3% fiscal deficit, blended finance / NaBFID).',
      },
      {
        label: 'Zero Repetition',
        text: 'Every paragraph advances the argument cleanly from Problem → Progress → Financing Constraint → Solution.',
      },
    ],
    dataAnchors: ['300+ GW non-fossil (Jul 2026)', 'Climate Finance Taxonomy (Dec 2026)', 'FY27 Fiscal Deficit: 4.3%', 'GEC-III & 92 GWh VGF'],
  },
  {
    id: 'essay-ai-financial-stability',
    order: 4,
    title: 'Artificial Intelligence, Financial Stability, and Workforce Readiness in India',
    themeTag: 'AI & Financial Stability',
    targetWordRange: '210–240 words',
    paragraphs: [
      'Artificial intelligence is rapidly reshaping global finance, offering sharper credit underwriting, real-time fraud detection, and automated regulatory compliance across banks and financial markets. For developing economies like India, the World Bank’s World Development Report 2026 advocates an “adopt, adapt, and advance” strategy—prioritising affordable, domain-specific AI models tailored to local languages, agricultural advisories, and public service delivery rather than chasing costly frontier compute alone.',
      'However, rapid AI deployment introduces distinct systemic and consumer risks. The IMF’s October 2026 Global Financial Stability Report warns that AI-driven market valuation corrections, algorithmic herding, and sophisticated cyberattacks could amplify financial volatility—especially when paired with elevated non-bank leverage. Within India’s banking sector, opaque black-box credit models also raise concerns over embedded bias, weak explainability, and operational concentration among a few third-party cloud providers.',
      'Equally pressing is labour-market adjustment. Routine back-office, coding, and customer-support roles face rapid task transformation, making continuous reskilling indispensable for India’s young workforce. Regulatory policy must therefore balance innovation with accountability: expanding RBI’s AI regulatory sandboxes under Utkarsh 2029, enforcing rigorous model-risk audits and human-in-the-loop governance, and strengthening digital-safety frameworks against deepfakes and automated financial scams.',
      'Handled thoughtfully, AI need not destabilise financial markets or displace workers. Transparent risk guardrails, indigenous public datasets, and widespread vocational upskilling can convert technological disruption into broad-based productivity gains across India’s economy.',
    ],
    whyItScoresHigh: [
      {
        label: 'Global Benchmarks',
        text: 'Anchors both opportunity and risk in authoritative 2026 institutions (World Bank WDR 2026 “adopt, adapt, and advance” + IMF GFSR Oct 2026).',
      },
      {
        label: 'Tri-Angle Coverage',
        text: 'Cleanly links innovation, systemic banking stability (cloud concentration, model bias), and workforce reskilling with actionable RBI guardrails.',
      },
    ],
    dataAnchors: ['WDR 2026: Adopt-Adapt-Advance', 'IMF GFSR Oct 2026', 'Utkarsh 2029 AI Sandboxes'],
  },
  {
    id: 'essay-msme-exports',
    order: 5,
    title: 'Strengthening MSME Credit Deepening and Global Export Competitiveness',
    themeTag: 'MSME & Exports',
    targetWordRange: '210–240 words',
    paragraphs: [
      'Micro, small, and medium enterprises (MSMEs) form the employment backbone of India’s economy, yet persistent working-capital delays and collateral constraints have historically capped their scale. Strengthening formal credit delivery and integrating smaller producers into global supply chains are therefore central to sustaining high, broad-based, and inclusive national growth.',
      'Recent policy reforms directly target these structural bottlenecks. Mandatory onboarding of operating Central Public Sector Enterprises onto RBI-authorised TReDS platforms accelerates invoice discounting, while CGTMSE credit-guarantee cover up to ₹10 crore—alongside its September 2026 75 percent guarantee rollout on MSE-to-MSE TReDS transactions—reduces lender risk aversion. Concurrently, India’s active bilateral trade strategy in 2026, spanning operational pacts with Oman, the United Kingdom, and New Zealand alongside the signed India–EU FTA, opens preferential tariff access for labour-intensive Indian exports.',
      'Yet credit liquidity and lower tariffs alone cannot guarantee global market share. Smaller exporters frequently confront stringent sustainability disclosures, non-tariff quality barriers, and elevated domestic logistics costs. Meanwhile, delayed buyer payments and thin equity cushions still push viable small units into financial stress during monetary tightening cycles.',
      'Unlocking MSME competitiveness requires combining digital cash-flow lending via ULI and Account Aggregators with accredited testing infrastructure, simplified compliance, and multimodal transport under PM Gati Shakti. When domestic efficiency matches trade diplomacy, Indian MSMEs can scale sustainably and compete globally.',
    ],
    whyItScoresHigh: [
      {
        label: 'Policy Precision',
        text: 'Distinguishes operationalised FTAs (Oman, UK, NZ) from signed (India–EU) and accurately states CGTMSE’s 75% cover strictly for MSE-to-MSE TReDS.',
      },
      {
        label: 'Balanced Close',
        text: 'Bridges credit access (TReDS, ULI, Account Aggregator) with non-tariff compliance and logistics under PM Gati Shakti.',
      },
    ],
    dataAnchors: ['CGTMSE ₹10 Cr · 75% MSE TReDS', 'Oman / UK / NZ / EU FTA', 'ULI & PM Gati Shakti'],
  },
];

export const PAPER2_MODEL_PRECIS: Paper2ModelPrecis[] = [
  {
    id: 'precis-digital-lending',
    order: 1,
    label: 'Model Précis 1 · Digital Lending',
    originalPassage:
      'Over the past five years, digital lending platforms have dramatically lowered the cost of credit origination for small businesses and salaried borrowers in India. By replacing branch visits and physical paperwork with automated underwriting and instant bank-account verification, fintech Lending Service Providers (LSPs) enabled banks and non-banking financial companies to serve thin-file customers who were previously excluded from formal credit. However, rapid growth without uniform guardrails soon exposed serious consumer-protection gaps. Unregulated lending apps lured desperate borrowers with opaque processing charges, hidden penal interest, and misleading repayment terms. In several widely reported cases, third-party agents resorted to abusive recovery tactics and unauthorised harvesting of personal mobile data, undermining confidence in digital finance. In response, the Reserve Bank of India introduced comprehensive Digital Lending Directions designed to separate technological innovation from regulatory arbitrage. All loan disbursals and repayments must flow directly between the regulated lender and the borrower without passing through third-party pool accounts. Lenders must provide a standardised Key Fact Statement displaying the all-in Annual Percentage Rate before loan execution, while Default Loss Guarantees offered by fintech partners are capped at 5 percent of the loan portfolio. Furthermore, a public directory of verified Digital Lending Apps helps consumers distinguish legitimate platforms from fraudulent ones. Together, these measures demonstrate that sustainable fintech expansion depends not on laissez-faire speed, but on transparent pricing, accountable data practices, and clear institutional responsibility.',
    precisTitle: 'Balancing Innovation and Protection in Digital Lending',
    precisBody:
      'Digital lending platforms expanded formal credit to underserved Indian borrowers by streamlining underwriting, but rapid, weakly guarded growth triggered hidden charges, data misuse, and abusive recovery practices. To curb these risks without halting innovation, the RBI mandated direct lender-to-borrower fund flows, upfront Key Fact Statements showing the Annual Percentage Rate, a 5 percent cap on Default Loss Guarantees, and a public directory of verified apps. Sustainable digital credit therefore requires transparent pricing, data protection, and clear regulatory accountability.',
    whatWasCut:
      'Redundant examples (“branch visits and physical paperwork”, “small businesses and salaried borrowers”, “widely reported cases”, “third-party pool accounts” elaboration, “laissez-faire speed”).',
    whatWasPreserved:
      'All 4 structural pillars of the author’s logic — Benefit → Harm → 4 RBI Safeguards → Core Conclusion.',
    rulesObeyed:
      'Crisp 7-word title; single paragraph; third-person objective voice; zero outside facts added; ~⅓ length.',
  },
  {
    id: 'precis-trade-strategy',
    order: 2,
    label: 'Model Précis 2 · Trade Strategy',
    originalPassage:
      'India’s external sector strategy has undergone a decisive recalibration in recent years as global trade grows more fragmented and supply chains realign. Rather than relying exclusively on multilateral negotiations that often stall over competing national interests, policymakers have actively pursued bilateral and regional trade agreements with major advanced economies. During 2026 alone, India operationalised comprehensive trade pacts with Oman, the United Kingdom, and New Zealand, signed its long-awaited Free Trade Agreement with the European Union, and concluded negotiations with Canada. These agreements aim to lower tariff barriers for labour-intensive Indian exports such as textiles, gems, leather, and engineering goods while integrating domestic producers into resilient global value chains. At the same time, India’s external stability continues to benefit from a powerful structural cushion: surging commercial services exports—spanning software, global capability centres, and professional consulting—alongside steady inward remittances that offset wide merchandise trade deficits. Nevertheless, tariff reductions alone do not guarantee export expansion. Indian micro, small, and medium enterprises frequently struggle with non-tariff barriers, strict sustainability and quality standards in Western markets, and higher domestic logistics costs. Converting preferential market access into sustained export gains will therefore depend on upgrading product standards, streamlining customs compliance, and investing in multimodal transport infrastructure. Only when trade diplomacy is matched by domestic competitiveness can India secure a larger, more durable share of global trade.',
    precisTitle: 'Matching India’s Trade Diplomacy with Domestic Competitiveness',
    precisBody:
      'Amid global trade fragmentation, India has shifted toward bilateral trade pacts—operationalising deals with Oman, the UK, and New Zealand while signing the EU FTA and concluding Canada talks—to widen market access for labour-intensive exports. Although services exports and remittances cushion India’s merchandise deficit, lower tariffs alone cannot ensure export growth. Overcoming Western quality standards, non-tariff barriers, and logistics costs requires upgrading MSME compliance and transport infrastructure so domestic competitiveness matches trade diplomacy.',
    whatWasCut:
      'Sub-lists of export sectors (“textiles, gems, leather, and engineering goods”), sub-lists of services (“software, global capability centres, and professional consulting”), and long transitional filler.',
    whatWasPreserved:
      'Shift to bilateral deals (keeping exact status distinctions: operationalised vs signed vs concluded), services/remittances cushion, MSME/logistics bottleneck, and closing thesis.',
    rulesObeyed:
      'Crisp 7-word title; single paragraph; third-person neutral prose; zero outside facts; exact ~⅓ compression.',
  },
  {
    id: 'precis-governance-controls',
    order: 3,
    label: 'Model Précis 3 · Governance & Controls',
    originalPassage:
      'Strong capital ratios alone cannot safeguard a banking system if internal oversight remains weak. Past financial stress episodes across both banks and non-banking financial companies demonstrated that aggressive credit expansion, concentration risks, and compliance lapses often go unchallenged when risk and audit teams lack institutional autonomy. Recognising that governance is the first line of systemic stability, the Reserve Bank of India has progressively shifted from fragmented entity-level circulars toward harmonised, risk-based supervision. Under Scale-Based Regulation for NBFCs, larger systemically important lenders face tighter prudential and disclosure norms comparable to commercial banks. Complementing this architecture, the RBI’s December 2026 governance amendment directions establish uniform independence safeguards for Chief Risk Officers, Chief Compliance Officers, and Heads of Internal Audit across regulated entities. These control heads must sit within two reporting levels of the chief executive, hold minimum three-year tenures protected by Board oversight against premature removal, and meet Board committees quarterly without senior management present. Crucially, core control functions cannot be outsourced, and their remuneration must be decoupled from profit or business-line revenue targets to prevent conflicts of interest. By insulating internal watchdogs from commercial pressure, regulators aim to detect vulnerabilities early rather than relying solely on post-crisis intervention.',
    precisTitle: 'Strengthening Internal Governance Across Indian Financial Institutions',
    precisBody:
      'Capital buffers alone cannot protect financial stability without strong internal oversight, as weak autonomy allowed risky lending and compliance lapses to escalate. Alongside Scale-Based Regulation for large NBFCs, RBI’s December 2026 governance directions enforce uniform independence for risk, compliance, and audit heads—mandating senior reporting, three-year Board-protected tenures, private committee meetings, zero outsourcing of core controls, and pay decoupled from profits for early vulnerability detection.',
    whatWasCut:
      'Verbose framing phrases (“Past financial stress episodes”, “fragmented entity-level circulars”, “two reporting levels of the chief executive”, “business-line revenue targets”, “post-crisis intervention”).',
    whatWasPreserved:
      'Why capital alone fails → SBR for large NBFCs → all 5 independence safeguards in Dec 2026 directions → early vulnerability detection.',
    rulesObeyed:
      'Crisp 7-word title; single paragraph; third-person neutral prose; zero outside facts; exact ~⅓ compression (64/197 = 32.5%).',
  },
  {
    id: 'precis-upi-trust',
    order: 4,
    label: 'Quick Drill Model · UPI Trust (Compact)',
    originalPassage:
      'India’s retail payment landscape has undergone a historic transformation over the past decade, led by the Unified Payments Interface. Today, digital transactions have moved far beyond metropolitan centres into small towns and rural markets, enabling street vendors and small merchants to accept instant payments at zero merchant cost. However, this unprecedented scale has also attracted organised cybercriminals who exploit mule accounts, phishing links, and social-engineering scams such as “digital arrest” frauds to siphon household savings. In response, the Reserve Bank of India and commercial banks are shifting their focus from pure volume expansion to systemic resilience. Initiatives such as real-time fraud intelligence networks, stricter KYC monitoring of suspicious accounts, and rapid grievance redressal are essential. Ultimately, sustaining public trust requires combining technological innovation with vigilant regulation and continuous consumer awareness across every segment of society.',
    precisTitle: 'Securing Trust in India’s Digital Payments',
    precisBody:
      'India’s rapid digital payment expansion, driven by UPI, has deepened financial inclusion across urban and rural markets. Yet rising cyber frauds and mule-account scams threaten household savings. Sustaining public trust now requires shifting from volume growth to cyber resilience through real-time fraud intelligence, stricter KYC oversight, and consumer awareness.',
    whatWasCut:
      'Descriptive examples (“street vendors and small merchants”, “zero merchant cost”, “digital arrest” illustration) and repeated modifiers.',
    whatWasPreserved:
      'UPI-led scale → cyber/mule fraud risk → pivot to systemic resilience → 3 core safeguards.',
    rulesObeyed:
      'Crisp 6-word title; single cohesive paragraph; neutral third-person voice; within ±5 words of ⅓ (49/135 = 36.3%).',
  },
];

export const PAPER2_ESSAY_BLUEPRINTS: Paper2EssayBlueprint[] = [
  {
    id: 'bp-growth-inflation',
    order: 1,
    title: 'Balancing Growth and Inflation in an Uncertain Global Economy',
    themeTag: 'Monetary Policy',
    dataAnchors: [
      'Q1 FY27 real GDP 7.8%, Q2 FY27 7.9%',
      'Oct CPI 6.09%, Nov CPI 6.17%',
      '64th MPC +50 bps to 6.00% (4 Dec 2026, 5–1 vote)',
      'FY27 BE FD 4.3%, public capex ₹12.2L Cr',
    ],
    structure: [
      'Intro: growth–inflation trade-off under global shocks',
      'Monetary anchor: FIT (4% ± 2%) and timely rate action',
      'Supply-side & fiscal coordination (buffer stocks, logistics, capex)',
      'Conclusion: durable, non-inflationary growth',
    ],
  },
  {
    id: 'bp-dpi-cyber',
    order: 2,
    title: 'Digital Public Infrastructure and Cyber Resilience: Protecting India’s Payment Ecosystem',
    themeTag: 'Payments & DPI',
    dataAnchors: [
      'H1 2026 UPI: 13,300 Cr txns (86.7% vol, 9.6% val)',
      'RBI-DPI 536.85 (Mar 2026) · FI-Index 70.0',
      'RB-IOS FY26 #1 complaint share: 21.6% (digital payments/cards)',
      'IDPIC / DPIP & KYC Money Mule SOP (7d/7d/30d)',
    ],
    structure: [
      'Intro: DPI shift from account access to active usage',
      'Emerging fraud vectors (money mules, phishing, digital arrest)',
      'Regulatory & tech defences (IDPIC, DPSS directions, SOP)',
      'Conclusion: user literacy + safe digital rails',
    ],
  },
  {
    id: 'bp-climate-taxonomy',
    order: 3,
    title: 'India’s Climate Finance Taxonomy and the Transition to Net Zero',
    themeTag: 'Climate Finance',
    dataAnchors: [
      '300+ GW non-fossil power (60%+ of 500 GW 2030 goal)',
      'MoF Climate Finance Taxonomy (17 Dec 2026 — “Adaptation First”, iron/steel & cement)',
      'GEC-III (₹1.86L Cr, 50 GWh BESS)',
      '92 GWh storage VGF (₹14,500 Cr) · Sovereign Green Bonds',
    ],
    structure: [
      'Intro: green milestone & energy-security balance',
      'Why “Adaptation First” & hard-to-abate transition matter',
      'Blended finance (ADB UCF, WB UPLIFT / NaBFID)',
      'Conclusion: credible disclosures & green jobs',
    ],
  },
  {
    id: 'bp-banking-governance',
    order: 4,
    title: 'Strengthening Banking Governance and NBFC Stability for Viksit Bharat @2047',
    themeTag: 'Banking & NBFCs',
    dataAnchors: [
      'SCB GNPA 1.8% / NNPA 0.4% (FSR Jun 2026) · All-SCB CRAR 17.7%',
      'NBFC SBR: 17 + 2 lock-in = 19 under UL norms',
      'RBI Dec 2026 Governance Directions (CRO/CCO/HIA ≥3 yrs, ≤2 levels below MD)',
      '28 RRBs (₹10,176 Cr FY26 profit) · HLC on Banking (Suresh N. Patel)',
    ],
    structure: [
      'Intro: twin balance-sheet turnaround',
      'Governance & NBFC Scale-Based guardrails',
      'MSME credit deepening (TReDS + CGTMSE)',
      'Conclusion: resilient institutions for @2047',
    ],
  },
  {
    id: 'bp-trade-fragmentation',
    order: 5,
    title: 'Navigating Global Geoeconomic Fragmentation Through Strategic Trade Agreements',
    themeTag: 'External & Trade',
    dataAnchors: [
      'WEF Global Risks 2026 #1: Geoeconomic Confrontation',
      'FY26 record exports $862.8B (Apr–Nov FY27 $645.07B, +15.26%)',
      'Dec 2026 pacts: India–EU FTA (16 Dec), US Interim BTA (15 Dec), Canada CEPA (12 Dec)',
      'Semicon 2.0 (₹1.275L Cr) · Export Promotion Mission (₹25,060 Cr)',
    ],
    structure: [
      'Intro: global trade fragmentation & supply-chain shifts',
      'FTA diversification (operationalised vs signed vs concluded)',
      'Domestic manufacturing depth & standards compliance',
      'Conclusion: state-level FTA execution (6th Chief Secretaries Conf.)',
    ],
  },
];

export const PAPER2_SELF_RUBRIC: Paper2RubricItem[] = [
  { id: 'rb-1', order: 1, criterion: 'Direct thesis in sentence 1 (no generic “Since time immemorial” filler)' },
  { id: 'rb-2', order: 2, criterion: 'Strictly answers EVERY angle of the prompt' },
  { id: 'rb-3', order: 3, criterion: 'Clean 4-paragraph prose for essays / 1-paragraph + Title for précis (ZERO bullets or headings)' },
  { id: 'rb-4', order: 4, criterion: 'Word count strictly within ±10% of essay limit and ±5 words of ⅓ précis target' },
  { id: 'rb-5', order: 5, criterion: 'Formal third-person voice (no “I think”, “In my view”, “We must”)' },
  { id: 'rb-6', order: 6, criterion: '2–3 verified facts/numbers in essays (ZERO fabricated data; ZERO outside facts in précis)' },
  { id: 'rb-7', order: 7, criterion: 'Balanced perspective (acknowledges constraints/risks alongside achievements)' },
  { id: 'rb-8', order: 8, criterion: 'Crisp paragraph transitions (“Yet”, “Accordingly”, “Even so”, “Ultimately”)' },
  { id: 'rb-9', order: 9, criterion: 'Clean grammar & spelling (<2 minor slips after 3-minute proofread)' },
  { id: 'rb-10', order: 10, criterion: 'Actionable, RBI-grade closing sentence without repeating earlier paragraphs' },
];

export const PAPER2_PRACTICE_PROMPTS: Paper2PracticePrompt[] = [
  {
    id: 'pp-01',
    order: 1,
    title: 'Monetary-Fiscal Coordination During External Supply Shocks',
    dataCues: 'Repo 6.00% (Dec 2026), Oct–Nov CPI >6%, Q2 FY27 GDP 7.9%, Centre FD 4.3% BE.',
  },
  {
    id: 'pp-02',
    order: 2,
    title: 'Regulating Digital Lending Without Stifling MSME Financial Inclusion',
    dataCues: 'KFS with APR, 5% DLG cap, direct disbursal, RBI CIMS DLA directory, ULI.',
  },
  {
    id: 'pp-03',
    order: 3,
    title: 'Combatting Money Mule Accounts and Cyber-Enabled Payment Fraud',
    dataCues: 'IDPIC/DPIP (A.P. Hota panel), 27 Nov 2026 KYC SOP (7d/7d/30d, lift Day 31), DPSS 483–485.',
  },
  {
    id: 'pp-04',
    order: 4,
    title: 'From Account Access to Financial Usage: Evaluating India’s Inclusion Journey',
    dataCues: 'PMJDY 59.09 Cr accounts, Global Findex 89% (16% inactive), RBI FI-Index 70.0 (Usage-led).',
  },
  {
    id: 'pp-05',
    order: 5,
    title: 'Strengthening Corporate Governance and Risk Independence in Indian NBFCs',
    dataCues: 'NBFC SBR 4-layer pyramid (17+2 lock-in UL), 22 Dec 2026 CRO/CCO/HIA rules (≥3y, decoupled pay).',
  },
  {
    id: 'pp-06',
    order: 6,
    title: 'India’s Climate Finance Taxonomy and Mobilising Private Green Capital',
    dataCues: '300+ GW non-fossil (Jul 2026), Adaptation First taxonomy (Dec 2026), hard-to-abate steel/cement, NaBFID/MIGA.',
  },
  {
    id: 'pp-07',
    order: 7,
    title: 'Bilateral Free Trade Agreements and India’s Global Value-Chain Integration',
    dataCues: '2026 FTAs (Oman, UK CETA, NZ, EU signed 16 Dec, Canada concluded), FY26 exports $862.8B, logistics/quality gaps.',
  },
  {
    id: 'pp-08',
    order: 8,
    title: 'Artificial Intelligence in Banking: Opportunities, Systemic Risks, and Guardrails',
    dataCues: 'WDR 2026 adopt-adapt-advance, IMF GFSR Oct 2026 AI correction/cyber risks, Utkarsh 2029 AI sandboxes.',
  },
  {
    id: 'pp-09',
    order: 9,
    title: 'Urban Co-operative Banks: Governance Reform, Capacity Building, and Systemic Trust',
    dataCues: 'Mission SAKSHAM (1.4L UCB staff), IDPIC equity circular (2 Sep 2026), tiered CRAR (9% / 12%).',
  },
  {
    id: 'pp-10',
    order: 10,
    title: 'The 16th Finance Commission Roadmap: Balancing Equity, Efficiency, and State Fiscal Prudence',
    dataCues: '41% vertical devolution, new 10% GDP-contribution criterion, ₹9.47L Cr grants, Union 3.5% FD / States 3% GSDP by FY31.',
  },
  {
    id: 'pp-11',
    order: 11,
    title: 'Transforming India’s Logistics and Infrastructure for Viksit Bharat @2047',
    dataCues: 'Capex ₹12.2L Cr BE FY27, Dankuni–Surat DFC, 20 new National Waterways (NW-5), Railways ₹2.93L Cr & Kavach 4.0.',
  },
  {
    id: 'pp-12',
    order: 12,
    title: 'Consumer Protection and Grievance Redressal in a Cashless Economy',
    dataCues: 'RB-IOS 2026 (₹30L/₹3L/90d), 96.36% FY26 disposal (21.6% digital payments #1), SAJAG dashboard, MeitY 3-tier Online Safety paper.',
  },
];
