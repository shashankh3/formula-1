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
  prompt: string;
  options: string[];
  correctOption: string;
  explanation: string;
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
// PAPER I — OBJECTIVE ENGLISH (10 High-Yield Rules + 10 Verified MCQs)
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
    rule: 'These Latin comparatives always take "TO", never "than".',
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
    prompt: 'Regulators must remain _____ to emerging cyber risks as digital payment volumes scale rapidly.',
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
      'Arrange into a coherent paragraph:\n(P) Consequently, banks have invested heavily in AI-based fraud detection.\n(Q) India’s retail digital payments have expanded at an unprecedented pace.\n(R) However, this rapid growth has also attracted sophisticated cyber scams.\n(S) Together, these steps aim to preserve public trust in digital rails.',
    options: ['Q-R-P-S', 'Q-P-R-S', 'R-Q-P-S', 'P-Q-R-S'],
    correctOption: 'Q-R-P-S',
    explanation: 'Q introduces digital growth → R contrasts ("However", scams) → P gives response ("Consequently", AI) → S concludes ("Together").',
  },
];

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
];

export const PAPER2_MODEL_PRECIS: Paper2ModelPrecis[] = [
  {
    id: 'precis-digital-lending',
    order: 1,
    label: 'Model Précis 1 · Digital Lending',
    originalPassage:
      'Over the past five years, digital lending platforms have dramatically lowered the cost of credit origination for small businesses and salaried borrowers in India. By replacing branch visits and physical paperwork with automated underwriting and instant bank-account verification, fintech Lending Service Providers (LSPs) enabled banks and non-banking financial companies to serve thin-file customers who were previously excluded from formal credit. However, rapid growth without uniform guardrails soon exposed serious consumer-protection gaps. Unregulated lending apps lured desperate borrowers with opaque processing charges, hidden penal interest, and misleading repayment terms. In several widely reported cases, third-party agents resorted to abusive recovery tactics and unauthorised harvesting of personal mobile data, undermining confidence in digital finance. In response, the Reserve Bank of India introduced comprehensive Digital Lending Directions designed to separate technological innovation from regulatory arbitrage. All loan disbursals and repayments must flow directly between the regulated lender and the borrower without passing through third-party pool accounts. Lenders must provide a standardised Key Fact Statement displaying the all-in Annual Percentage Rate before loan execution, while Default Loss Guarantees offered by fintech partners are capped at 5 percent of the loan portfolio. Furthermore, a public directory of verified Digital Lending Apps helps consumers distinguish legitimate platforms from fraudulent ones. Together, these measures demonstrate that sustainable fintech expansion depends not on laissez-faire speed, but on transparent pricing, accountable data practices, and clear institutional responsibility.',
    precisTitle: 'Balancing Innovation and Borrower Protection in Digital Lending',
    precisBody:
      'Digital lending platforms expanded formal credit to underserved Indian borrowers by streamlining underwriting, but rapid, weakly guarded growth triggered hidden charges, data misuse, and abusive recovery practices. To curb these risks without halting innovation, the RBI mandated direct lender-to-borrower fund flows, upfront Key Fact Statements showing the Annual Percentage Rate, a 5 percent cap on Default Loss Guarantees, and a public directory of verified apps. Sustainable digital credit therefore requires transparent pricing, data protection, and clear regulatory accountability.',
    whatWasCut:
      'Redundant examples (“branch visits and physical paperwork”, “small businesses and salaried borrowers”, “widely reported cases”, “third-party pool accounts” elaboration, “laissez-faire speed”).',
    whatWasPreserved:
      'All 4 structural pillars of the author’s logic — Benefit → Harm → 4 RBI Safeguards → Core Conclusion.',
    rulesObeyed:
      'Crisp 8-word title; single paragraph; third-person objective voice; zero outside facts added; ~⅓ length.',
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
    id: 'precis-upi-trust',
    order: 3,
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
      'Crisp 6-word title; single cohesive paragraph; neutral third-person voice; ~⅓ exact compression.',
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
