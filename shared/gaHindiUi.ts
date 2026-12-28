import type {
  GaLang,
  GaModuleHiMap,
  GaPillarHiMap,
  GaUnitHiMap,
} from './gaHindiTypes';
import type {
  GaMonthBucket,
  GaPibCategory,
  GaQuestionFormat,
  GaRecencyWindow,
} from './gaTypes';

export const GA_PILLARS_HI: GaPillarHiMap = {
  'rbi-mpc': {
    label: 'RBI एवं मौद्रिक नीति',
    shortLabel: 'RBI एवं MPC',
    weightPctLabel: '~18% ROI',
    tagline: '64वीं MPC दिसम्बर 2026, LAF कॉरिडोर, पोर्टल, उत्कर्ष 2029 एवं परिपत्र',
  },
  'banking-markets': {
    label: 'बैंकिंग एवं वित्तीय बाज़ार',
    shortLabel: 'बैंकिंग',
    weightPctLabel: '~12% ROI',
    tagline: 'Basel III, NPA/PCA, RRB, NBFC SBR, लोकपाल एवं नियामक निकाय',
  },
  'payments-cbdc': {
    label: 'भुगतान, UPI एवं CBDC',
    shortLabel: 'भुगतान',
    weightPctLabel: '~10% ROI',
    tagline: 'UPI Lite/123Pay, डिजिटल रुपया e₹, ULI, CKYC, RTGS एवं NPCI',
  },
  'govt-schemes': {
    label: 'सरकारी योजनाएँ',
    shortLabel: 'योजनाएँ',
    weightPctLabel: '~14% ROI',
    tagline: '5-बिंदु कार्ड: शुभारंभ वर्ष, मंत्रालय, उद्देश्य, सीमाएँ एवं संशोधन',
  },
  'budget-survey': {
    label: 'बजट 26–27 एवं आर्थिक सर्वेक्षण',
    shortLabel: 'बजट',
    weightPctLabel: '~10% ROI',
    tagline: 'राजकोषीय घाटा 4.3%, पूंजीगत व्यय ₹12.2 लाख करोड़, 16वाँ वित्त आयोग एवं सर्वेक्षण FY26',
  },
  'reports-indices': {
    label: 'रिपोर्ट एवं वैश्विक सूचकांक',
    shortLabel: 'रिपोर्ट',
    weightPctLabel: '~12% ROI',
    tagline: 'RBI FSR/AR/RCF, GII, CCPI, प्रेस स्वतंत्रता, HDI एवं प्रकाशक',
  },
  'esi-intl': {
    label: 'ESI, व्यापार एवं अंतर्राष्ट्रीय',
    shortLabel: 'ESI व अंतर्राष्ट्रीय',
    weightPctLabel: '~12% ROI',
    tagline: 'जनगणना 2027, FTA, BRICS/OPEC, IMF/विश्व बैंक एवं समसामयिकी',
  },
  'static-gk': {
    label: 'स्टैटिक GK (समाचार-आधारित)',
    shortLabel: 'स्टैटिक GK',
    weightPctLabel: '~12% ROI',
    tagline: 'रामसर 103, UNESCO, जलडमरूमध्य, बाँध, GI टैग, संविधान एवं मुख्यालय',
  },
};

export const GA_MODULES_HI: GaModuleHiMap = {
  'module-1': {
    label: 'RBI, बैंकिंग एवं वित्तीय जागरूकता',
    weightLabel: '35%–40%',
    targetQs: '~18–20 प्रश्न',
  },
  'module-2': {
    label: 'भारतीय अर्थव्यवस्था, राजकोषीय नीति एवं योजनाएँ',
    weightLabel: '25%–30%',
    targetQs: '~12–15 प्रश्न',
  },
  'module-3': {
    label: 'राष्ट्रीय एवं अंतर्राष्ट्रीय समसामयिकी',
    weightLabel: '20%–25%',
    targetQs: '~10–12 प्रश्न',
  },
  'module-4': {
    label: 'समसामयिकी से जुड़ा स्टैटिक GK',
    weightLabel: '10%–15%',
    targetQs: '~5–7 प्रश्न',
  },
};

export const GA_UNITS_HI: GaUnitHiMap = {
  1: 'RBI का मुख्य जनादेश, संरचना एवं अधिनियम',
  2: 'मौद्रिक नीति एवं तरलता ढाँचा',
  3: 'RBI परिपत्र, मास्टर निदेश एवं अद्यतन',
  4: 'बैंकिंग संरचना, संचालन एवं विवेकपूर्ण मानदंड',
  5: 'भुगतान प्रणाली एवं डिजिटल सार्वजनिक अवसंरचना',
  6: 'वित्तीय बाज़ार एवं नियामक निकाय',
  7: 'समष्टि आर्थिक संकेतक एवं राष्ट्रीय आय',
  8: 'केंद्रीय बजट, आर्थिक सर्वेक्षण एवं राजकोषीय ढाँचा',
  9: 'बाह्य क्षेत्र एवं अंतर्राष्ट्रीय वित्त',
  10: 'केंद्र सरकार की योजनाएँ',
  11: 'प्रमुख रिपोर्ट, रैंकिंग एवं सूचकांक',
  12: 'बैंकिंग, कॉर्पोरेट एवं बहुपक्षीय समझौते',
  13: 'राष्ट्रीय, राज्य एवं मंत्रिमंडलीय मामले',
  14: 'अंतर्राष्ट्रीय शिखर सम्मेलन, रक्षा एवं विज्ञान-प्रौद्योगिकी',
  15: 'नियुक्तियाँ, पुरस्कार, खेल एवं विविध समाचार',
  16: 'अंतर्राष्ट्रीय संगठन एवं वित्तीय समूह',
  17: 'बैंकिंग एवं आर्थिक स्टैटिक आधार',
  18: 'भूगोल एवं सांस्कृतिक आधार (समाचार-आधारित)',
};

export const LIVE_MPC_SNAPSHOT_HI = {
  meeting: '64वीं MPC संकल्प',
  date: '4 दिसम्बर 2026',
  sourceUrl: 'rbi.org.in (प्रेस विज्ञप्ति: 2026-2027/1638)',
  governor: 'श्री संजय मल्होत्रा',
  stance: 'संतुलित कसावट (Calibrated Tightening · 5–1)',
  nextMeeting: '3–5 फरवरी 2027 (परीक्षा के बाद)',
  metrics: [
    { label: 'रेपो दर (Repo Rate)', value: '6.00%', delta: '+50 bps' },
    { label: 'SDF (न्यूनतम तल)', value: '5.75%', delta: 'रेपो − 25 bps' },
    { label: 'MSF / बैंक दर', value: '6.25%', delta: 'रेपो + 25 bps' },
    { label: 'CRR', value: '3.00%', delta: '90% दैनिक न्यूनतम (1 दिसम्बर)' },
    { label: 'SLR', value: '18.00%', delta: 'अपरिवर्तित' },
    { label: 'FY27 GDP / CPI', value: '7.5% / 5.3%', delta: 'अक्टूबर CPI 6.1%' },
  ],
} as const;

export const GA_WINDOW_LABEL_HI = '1 जुलाई 2026 – 18 जनवरी 2027';

export const GA_MONTH_LABELS_HI: Record<GaMonthBucket | 'All', string> = {
  All: 'सभी',
  'Jan 2027 (Pending)': 'जनवरी 2027 (लंबित)',
  'Dec 2026': 'दिसम्बर 2026',
  'Nov 2026': 'नवम्बर 2026',
  'Oct 2026': 'अक्टूबर 2026',
  'Sep 2026': 'सितम्बर 2026',
  'Aug 2026': 'अगस्त 2026',
  'Jul 2026': 'जुलाई 2026',
  'Budget & Survey': 'बजट व सर्वेक्षण',
  'Static Core': 'स्टैटिक कोर',
};

export const GA_PIB_CATEGORIES_HI: Record<GaPibCategory | 'All', string> = {
  All: 'सभी श्रेणियाँ',
  'Schemes & Welfare': 'योजनाएँ एवं कल्याण',
  'Economy & Finance': 'अर्थव्यवस्था एवं वित्त',
  'Banking & Markets': 'बैंकिंग एवं बाज़ार',
  'Industry & Trade': 'उद्योग एवं व्यापार',
  'Science & Tech': 'विज्ञान एवं प्रौद्योगिकी',
  'Environment & Ecology': 'पर्यावरण एवं पारिस्थितिकी',
  'Governance & Polity': 'शासन एवं राजव्यवस्था',
  International: 'अंतर्राष्ट्रीय',
  'Defence & Security': 'रक्षा एवं सुरक्षा',
  'Reports & Data': 'रिपोर्ट एवं डेटा',
  'Sports & Awards': 'खेल एवं पुरस्कार',
  'Culture & Heritage': 'संस्कृति एवं विरासत',
};

export const GA_SHEET_CATS_HI: Record<string, string> = {
  All: 'सभी',
  'Policy Rate': 'नीतिगत दर',
  'Banking Ratio': 'बैंकिंग अनुपात',
  'Payment Limit': 'भुगतान सीमा',
  'Digits & IDs': 'अंक एवं पहचान पत्र',
  'Schemes & Savings': 'योजनाएँ एवं बचत',
  'Budget & Fiscal': 'बजट एवं राजकोषीय',
  Counts: 'प्रमुख संख्याएँ',
  'RBI & Banking': 'RBI एवं बैंकिंग',
  'Payments & Tech': 'भुगतान एवं तकनीक',
  Schemes: 'योजनाएँ',
  'Reports & Global': 'रिपोर्ट एवं वैश्विक',
  'RBI & MPC': 'RBI एवं MPC',
  'Banking & Markets': 'बैंकिंग एवं बाज़ार',
  'Schemes & PIB': 'योजनाएँ एवं PIB',
  'Budget & Survey': 'बजट एवं सर्वेक्षण',
  'Reports & Indices': 'रिपोर्ट एवं सूचकांक',
  'CA & Intl': 'समसामयिकी व अंतर्राष्ट्रीय',
  'Static GK': 'स्टैटिक GK',
};

export const GA_FORMAT_LABELS_HI: Record<GaQuestionFormat, string> = {
  statement: 'बहु-कथन',
  caselet: 'केसलेट',
  match: 'सुमेलित करें',
  'odd-one-out': 'नहीं / सिवाय',
  'number-limit': 'संख्या / सीमा',
  acronym: 'संक्षिप्ताक्षर',
  'publisher-rank': 'रिपोर्ट / रैंक',
  'policy-impact': 'नीतिगत तर्क',
  'one-liner': 'त्वरित स्मरण',
};

export const GA_RECENCY_LABELS_HI: Record<GaRecencyWindow, string> = {
  rolling_6_months: '6-माह दायरा',
  rolling_4_months: '4-माह समसामयिकी',
  evergreen_policy: 'सदाबहार नीति',
};

export const GA_PRIORITY_LABELS_HI: Record<'very-high' | 'high' | 'medium', string> = {
  'very-high': 'अति उच्च ROI',
  high: 'उच्च ROI',
  medium: 'मध्यम ROI',
};

export const GA_SOURCE_KIND_LABELS_HI: Record<'current' | 'static', string> = {
  current: 'समसामयिकी',
  static: 'स्टैटिक',
};

export const GA_QUIZ_TITLES_HI = {
  'full-mock': {
    title: 'RBI ग्रेड A पेपर I GA मॉक टेस्ट',
    subtitle: (n: number, untimed: boolean) =>
      `${n} प्रश्न · ${untimed ? 'असीमित समय' : '30:00'} · −⅓ ऋणात्मक अंकन`,
  },
  pillar: {
    title: (shortLabel: string) => `${shortLabel} अभ्यास`,
    subtitle: (n: number) => `${n} प्रश्न · RBI-स्तरीय मिश्रण · −⅓ ऋणात्मक अंकन`,
  },
  statements: {
    title: 'कथन, सुमेलित एवं केसलेट',
    subtitle: (n: number) => `${n} विश्लेषणात्मक कथन / केसलेट / सुमेलित / NOT प्रश्न`,
  },
  rescue: {
    title: (hasWrong: boolean) =>
      hasWrong ? 'गलती सुधार अभ्यास' : 'वॉर्म-अप अभ्यास मिश्रण',
    subtitle: (n: number) => `${n} प्रश्न · कमज़ोर प्रश्नों को +1 अंक में बदलें`,
  },
  srs: {
    title: (hasDue: boolean) =>
      hasDue ? 'देय पुनरावृत्ति कतार' : 'दैनिक सक्रिय स्मरण',
    subtitle: (n: number) => `${n} प्रश्न · स्पेस्ड रिपिटीशन जाँच`,
  },
  'oct-dec-sprint': {
    title: (label: string) => `${label} तीव्र स्प्रिंट`,
    subtitle: (n: number) => `${n} प्रश्न · नवीनतम-प्रथम CBT अभ्यास · −⅓ ऋणात्मक`,
  },
  'rbi-circulars': {
    title: 'RBI परिपत्र एवं रिपोर्ट क्विज़',
    subtitle: (n: number) => `${n} प्रश्न · मास्टर निदेश, MPC, जुर्माना एवं सूचकांक`,
  },
  sprint: {
    title: 'दैनिक 15-प्रश्न RBI स्प्रिंट',
    subtitle: (n: number) => `${n} प्रश्न · 9:00 टाइमर · −⅓ ऋणात्मक अंकन`,
  },
} as const;

export const GA_DIAGRAM_STRINGS_HI: Record<
  string,
  { title: string; caption: string; labels?: Record<string, string> }
> = {
  'rbi-mpc-dec-2026': {
    title: 'LAF ब्याज दर कॉरिडोर (64वीं MPC · 4 दिसम्बर 2026)',
    caption:
      'SDF सक्रिय न्यूनतम तल है (रेपो से −25 bps); MSF एवं बैंक दर उच्चतम सीमा हैं (रेपो से +25 bps)। CRR: 3.00% · SLR: 18.00%।',
  },
  'rbi-mpc-h2-2026-liquidity': {
    title: 'LAF ब्याज दर कॉरिडोर (64वीं MPC · 4 दिसम्बर 2026)',
    caption:
      'SDF सक्रिय न्यूनतम तल है (रेपो से −25 bps); MSF एवं बैंक दर उच्चतम सीमा हैं (रेपो से +25 bps)। CRR: 3.00% · SLR: 18.00%।',
  },
  'rbi-mpc-structure': {
    title: 'MPC संरचना एवं मुद्रास्फीति लक्ष्य बैंड',
    caption:
      'बाह्य सदस्यों का कार्यकाल 4 वर्ष (अ-नवीकरणीय)। लगातार 3 तिमाहियों तक 2%–6% बैंड चूकने पर विफलता रिपोर्ट अनिवार्य।',
  },
  'rbi-circular-kyc-moneymule-2026': {
    title: 'KYC मनी म्यूल SOP समय-सीमा (RBI/2026-27/311 · 1 जुलाई 2027 से प्रभावी)',
    caption:
      'याद रखें: 7 दिन / 7 दिन / 30 दिन (31वें दिन रोक हटाएँ)। पुराना ड्राफ्ट 20 दिन / 10 दिन / 60 दिन था — परीक्षा में यही बदलाव पूछा जाता है!',
  },
  'rbi-circular-dmt-2026': {
    title: 'DMT निदेश 2026 — नकद सीमा तुलना (11 नवम्बर 2026 से प्रभावी)',
    caption:
      'BC पर नकद जमा सीमा ₹5,000/लेन-देन, नकद निकासी ₹10,000/लेन-देन (दोनों ₹25,000/माह); शाखा वॉक-इन NEFT ₹50,000/लेन-देन बना हुआ है।',
  },
  'banking-psl-sfb-pca-narcl': {
    title: 'प्राथमिकता क्षेत्र ऋण (PSL) लक्ष्य — प्रमुख स्तर (ANBC / CEOBSE का %)',
    caption:
      'SFB कुल लक्ष्य FY25–26 से 75% से घटाकर 60% किया गया (40% अनिवार्य + 20% लचीला)। सूक्ष्म उद्यम: 7.5%। नए SFB की न्यूनतम पूँजी ₹200 करोड़ से बढ़कर ₹300 करोड़ (28 नवम्बर 2025)।',
  },
  'nbfc-sbr-regulators': {
    title: 'RBI NBFC स्केल-आधारित विनियमन (SBR) — 4-स्तरीय पिरामिड',
    caption:
      'शीर्ष परत (Top Layer) अत्यधिक प्रणालीगत जोखिम न होने पर खाली रहती है; FY26–27 में 17 NBFC ऊपरी परत मानदंड पूरे करती हैं (+2 लॉक-इन संस्थाएँ = कुल 19)।',
  },
  'basel-iii-dsib': {
    title: 'भारत Basel III पूँजी ढाँचा (बनाम वैश्विक 8% न्यूनतम)',
    caption:
      'भारत न्यूनतम CRAR 9% रखता है (वैश्विक 8%)। 2.5% कैपिटल कंजर्वेशन बफ़र (CCB) जोड़ने पर कुल 11.5%! भारत के 3 D-SIBs: SBI, HDFC बैंक, ICICI बैंक।',
  },
};

export function getMonthLabel(bucket: GaMonthBucket | 'All', lang: GaLang): string {
  if (lang === 'hi') return GA_MONTH_LABELS_HI[bucket] ?? bucket;
  return bucket;
}

export function getPibCategoryLabel(cat: GaPibCategory | 'All', lang: GaLang): string {
  if (lang === 'hi') return GA_PIB_CATEGORIES_HI[cat] ?? cat;
  return cat === 'All' ? 'All categories' : cat;
}

export function getSheetCatLabel(cat: string, lang: GaLang): string {
  if (lang === 'hi') return GA_SHEET_CATS_HI[cat] ?? cat;
  return cat;
}

export function getQuestionFormatLabel(format: GaQuestionFormat, lang: GaLang): string {
  if (lang === 'hi') return GA_FORMAT_LABELS_HI[format] ?? format;
  switch (format) {
    case 'statement':
      return 'MULTI-STATEMENT';
    case 'caselet':
      return 'CASELET';
    case 'match':
      return 'MATCH PAIRS';
    case 'odd-one-out':
      return 'NOT / EXCEPT';
    case 'number-limit':
      return 'NUMBER / LIMIT';
    case 'acronym':
      return 'ACRONYM';
    case 'publisher-rank':
      return 'REPORT / RANK';
    case 'policy-impact':
      return 'POLICY LOGIC';
    default:
      return 'QUICK RECALL';
  }
}

export function getPriorityLabel(p: 'very-high' | 'high' | 'medium', lang: GaLang): string {
  if (lang === 'hi') return GA_PRIORITY_LABELS_HI[p];
  return p === 'very-high' ? 'VERY HIGH ROI' : p === 'high' ? 'HIGH ROI' : 'MEDIUM ROI';
}

export function getSourceKindLabel(k: 'current' | 'static', lang: GaLang): string {
  if (lang === 'hi') return GA_SOURCE_KIND_LABELS_HI[k];
  return k === 'current' ? 'Current Affairs' : 'Static';
}

export const GA_UI_EN = {
  langToggleEn: 'EN',
  langToggleHi: 'हिंदी',
  langLabel: 'GA Language',
  eyebrow: 'RBI GRADE A · GENERAL AWARENESS',
  heroTitle: 'General Awareness Command Desk',
  tabs: {
    command: 'Command',
    capsules: 'Capsules',
    sheets: 'Rapid Sheets',
    pib: 'PIB',
    revision: 'Revision',
  },
  stats: {
    readiness: 'Readiness',
    daysLeft: 'Days Left',
    capsulesRead: 'Capsules',
    attempted: 'Qs Done',
    accuracy: 'Accuracy',
    dueSrs: 'Due SRS',
    streak: 'Streak',
    mistakes: 'Mistakes',
    verified: 'Verified',
    janWatch: 'Jan watch',
    months: 'Months',
  },
  actions: {
    startFullMock: 'Start 50Q Mock',
    dailySprint: 'Daily 15Q Sprint',
    octDecSprint: 'Oct–Dec Sprint',
    rbiCircularsQuiz: 'RBI Circulars Quiz',
    statementDrill: 'Statement / Match',
    mistakeRescue: 'Mistake Rescue',
    srsDue: 'Due Revision',
    askSensei: 'Ask AI Tutor',
    markRead: 'Mark Read',
    completed: 'Completed',
    testPillar: 'Test',
    back: 'Back',
    close: 'Close',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    clear: 'Clear',
    submitTest: 'Submit Test',
    nextQuestion: 'Next Question',
    skipZero: 'Skip (0.00)',
    finish: 'Finish',
    done: 'Done',
    monthlyView: 'Monthly view',
    tapToReveal: 'Tap to reveal',
    tapToRevealAll: 'Tap to reveal headline, key points, exam angle & trap',
    tapToRevealWatch: 'Tap to reveal why it matters & what to watch',
    testMask: 'Test',
    masked: 'Masked',
    allPillars: 'All',
    startLabel: 'Start',
    endLabel: 'End',
  },
  labels: {
    aboutTopic: 'About This Topic',
    rbi3Lens: 'RBI Circular 3-Lens Breakdown',
    whatChanged: 'WHAT CHANGED',
    whyItMatters: 'WHY IT MATTERS',
    whoIsAffected: 'WHO IS AFFECTED',
    schemeCard: '5-Point Scheme Card',
    launchPeriod: 'Launch / Period',
    ministry: 'Ministry',
    objective: 'Objective',
    limitTarget: 'Limit / Target',
    outlay: 'Total Outlay / Corpus',
    tenure: 'Tenure',
    eligibility: 'Eligibility',
    subsidyRatio: 'Subsidy / Ratio',
    implementingAgency: 'Implementing Agency',
    recentUpdate: 'Recent Update',
    reportProfile: 'Report / Index Profile',
    publisher: 'Publisher',
    frequency: 'Frequency',
    themeScope: 'Theme / Scope',
    indiaHeadline: 'India / Headline',
    benchmark: 'Benchmark',
    mustRecallNumbers: 'Must-Recall Numbers',
    highYieldFacts: 'High-Yield Exam Facts',
    examinerTraps: 'RBI Examiner Traps',
    paper2Utility: 'Paper II Essay / Precis Utility',
    memoryHook: 'MEMORY HOOK',
    quickNote: 'Your Quick Note',
    notePlaceholder: 'Write your mnemonic, update, or doubt here...',
    recallOnHint:
      'Active Recall Mode ON — numbers & facts are masked. Tap each pill to test yourself.',
    negativeStem: 'NEGATIVE STEM',
    caseletPassage: 'CASELET PASSAGE',
    list1: 'List I',
    list2: 'List II',
    examAngle: 'EXAM ANGLE',
    examTrap: 'EXAM TRAP:',
    watchFor: 'Watch for:',
    whyMattersInline: 'Why it matters:',
    watchlistNoFacts: 'WATCHLIST · NO FACTS ASSERTED',
    verifiedReleases: 'Verified releases',
    watchlistPending: 'Watchlist — not yet published',
    verifiedLabel: 'Verified',
    pendingLabel: 'Pending',
    emptyPib: 'No PIB releases or watchlist streams match that search/filter.',
    pibBannerTag: 'MONTHLY PIB DESK · 1 JUL 2026 – 18 JAN 2027',
    pibBannerTitle: 'PIB Monthly Capsules',
    questionPalette: 'Question Palette',
    legendAnswered: 'Green: Answered',
    legendMarked: 'Gold: Marked',
    legendSkipped: 'Grey: Skipped',
    netScore: 'Net Score',
    sectionWiseNet: 'Section-wise Net Marks (Weakest First)',
    right: 'Right',
    wrong: 'Wrong',
    skipped: 'Skipped',
    correctBadge: 'Correct (+1.00)',
    incorrectBadge: 'Incorrect (−0.33)',
    skippedBadge: 'Skipped (0.00)',
    askTutorDeep: 'Ask AI Tutor for deeper note / mnemonic',
    stanceLabel: 'Stance',
    sourceLabel: 'Source',
    nextMeeting: 'Next Meeting',
    searchCapsules: 'Search capsules, schemes, RBI circulars, indices...',
    searchPib: 'Search all PIB months: schemes, ministries, outlays…',
    searchNumbers: 'Search Repo, CKYC, PMAY, 103...',
    searchAcronyms: 'Search PRAVAAH, RTGS, ULPIN...',
    searchOneLiners: 'Search MPC, Defence, Ramsar...',
    searchReports: 'Search WIPO, GII, FSR, RSF...',
    searchCheat: 'Search 1-page cheat sheet...',
    contextHidden: 'Context hidden during self-test',
    benchmarkHidden: 'Benchmark hidden during self-test',
    tapPublisher: 'Tap publisher?',
    tapFullForm: 'Tap to reveal full form',
    tapNoteValue: 'Tap to reveal note & value',
    tapIndiaRank: 'Tap to reveal India rank / stat',
    tapAnswer: 'Tap to reveal answer',
    unitPrefix: 'UNIT',
    reviewSuffix: 'Review',
    answeredWord: 'answered',
    negThird: '−⅓ neg',
    releasesWord: 'releases',
    watchWord: 'watch',
    questionsWord: 'Qs',
    capsulesWord: 'Capsules',
    noMatchCapsules: 'No capsules match that filter.',
    allCapsulesLabel: 'All Capsules',
    readStatusRead: 'Read',
    bookmarkedCapsules: 'Bookmarked Capsules',
    bookmarkedQuestions: 'Bookmarked Questions',
    recentMocks: 'Recent Mock History',
    monthRevisionTitle: 'Month-wise Revision',
    weakAreasTitle: 'Weak Pillars & Mistake Bank',
    noBookmarks: 'Bookmark capsules or tricky questions to pin them here.',
    noMocksYet: 'Finish a sprint or 50Q mock to see your trend here.',
    masterSheetTab: '1-Page',
    numbersSheetTab: 'Nums',
    acronymsSheetTab: 'Acros',
    reportsSheetTab: 'Rpts',
    oneLinersSheetTab: '1-Line',
    liveLabel: 'LIVE',
    drillDeckTitle: 'High-ROI Drills',
    pillarsTitle: '8 RBI Grade A GA Pillars',
    reviewLabel: 'Review',
    practiceLabel: 'Practice',
    uncatWatchNote: 'Matching watchlist streams (uncategorised):',
    matchWord: 'match',
    matchesWord: 'es',
    acrossAllPib: 'across all PIB months for',
    langNoteEnglishOnly: 'Quant & Reasoning stay English by default',
  },
};

export const GA_UI_HI: typeof GA_UI_EN = {
  langToggleEn: 'EN',
  langToggleHi: 'हिंदी',
  langLabel: 'GA भाषा',
  eyebrow: 'RBI ग्रेड A · सामान्य जागरूकता',
  heroTitle: 'सामान्य जागरूकता कमांड डेस्क',
  tabs: {
    command: 'कमांड',
    capsules: 'कैप्सूल',
    sheets: 'रैपिड शीट',
    pib: 'PIB',
    revision: 'रिवीज़न',
  },
  stats: {
    readiness: 'तैयारी',
    daysLeft: 'शेष दिन',
    capsulesRead: 'कैप्सूल पढ़े',
    attempted: 'हल प्रश्न',
    accuracy: 'सटीकता',
    dueSrs: 'देय SRS',
    streak: 'स्ट्रीक',
    mistakes: 'गलतियाँ',
    verified: 'सत्यापित',
    janWatch: 'जनवरी निगरानी',
    months: 'माह',
  },
  actions: {
    startFullMock: '50-प्रश्न मॉक शुरू करें',
    dailySprint: 'दैनिक 15-प्रश्न स्प्रिंट',
    octDecSprint: 'अक्टू–दिस स्प्रिंट',
    rbiCircularsQuiz: 'RBI परिपत्र क्विज़',
    statementDrill: 'कथन / सुमेलित',
    mistakeRescue: 'गलती सुधार',
    srsDue: 'देय पुनरावृत्ति',
    askSensei: 'AI ट्यूटर से पूछें',
    markRead: 'पढ़ा हुआ चिह्नित करें',
    completed: 'पूर्ण',
    testPillar: 'टेस्ट',
    back: 'वापस',
    close: 'बंद करें',
    expandAll: 'सभी खोलें',
    collapseAll: 'सभी समेटें',
    clear: 'साफ़ करें',
    submitTest: 'टेस्ट सबमिट करें',
    nextQuestion: 'अगला प्रश्न',
    skipZero: 'छोड़ें (0.00)',
    finish: 'समाप्त करें',
    done: 'पूर्ण',
    monthlyView: 'मासिक दृश्य',
    tapToReveal: 'देखने के लिए टैप करें',
    tapToRevealAll: 'शीर्षक, मुख्य बिंदु, परीक्षा दृष्टिकोण एवं ट्रैप देखने के लिए टैप करें',
    tapToRevealWatch: 'महत्व एवं निगरानी बिंदु देखने के लिए टैप करें',
    testMask: 'टेस्ट',
    masked: 'छिपा हुआ',
    allPillars: 'सभी',
    startLabel: 'प्रारंभ',
    endLabel: 'अंत',
  },
  labels: {
    aboutTopic: 'इस विषय के बारे में',
    rbi3Lens: 'RBI परिपत्र 3-लेंस विश्लेषण',
    whatChanged: 'क्या बदला',
    whyItMatters: 'क्यों महत्वपूर्ण है',
    whoIsAffected: 'किसे प्रभावित करता है',
    schemeCard: '5-बिंदु योजना कार्ड',
    launchPeriod: 'शुभारंभ / अवधि',
    ministry: 'मंत्रालय',
    objective: 'उद्देश्य',
    limitTarget: 'सीमा / लक्ष्य',
    outlay: 'कुल परिव्यय / कोष',
    tenure: 'कार्यकाल / अवधि',
    eligibility: 'पात्रता',
    subsidyRatio: 'सब्सिडी / अनुपात',
    implementingAgency: 'कार्यान्वयन एजेंसी',
    recentUpdate: 'नवीनतम अद्यतन',
    reportProfile: 'रिपोर्ट / सूचकांक प्रोफ़ाइल',
    publisher: 'प्रकाशक',
    frequency: 'आवृत्ति',
    themeScope: 'थीम / दायरा',
    indiaHeadline: 'भारत / मुख्य आँकड़ा',
    benchmark: 'शीर्ष मानदंड',
    mustRecallNumbers: 'अनिवार्य स्मरण संख्याएँ',
    highYieldFacts: 'उच्च-उपयोगी परीक्षा तथ्य',
    examinerTraps: 'RBI परीक्षक ट्रैप',
    paper2Utility: 'पेपर II निबंध / संक्षेपण उपयोगिता',
    memoryHook: 'मेमोरी हुक',
    quickNote: 'आपका त्वरित नोट',
    notePlaceholder: 'यहाँ अपनी ट्रिक, अद्यतन या संदेह लिखें...',
    recallOnHint:
      'सक्रिय स्मरण मोड चालू है — संख्याएँ एवं तथ्य छिपे हैं। जाँचने के लिए प्रत्येक बॉक्स पर टैप करें।',
    negativeStem: 'नकारात्मक प्रश्न',
    caseletPassage: 'केसलेट गद्यांश',
    list1: 'सूची I',
    list2: 'सूची II',
    examAngle: 'परीक्षा दृष्टिकोण',
    examTrap: 'परीक्षा ट्रैप:',
    watchFor: 'निगरानी बिंदु:',
    whyMattersInline: 'यह क्यों महत्वपूर्ण है:',
    watchlistNoFacts: 'वॉचलिस्ट · अभी कोई तथ्य पुष्ट नहीं',
    verifiedReleases: 'सत्यापित विज्ञप्तियाँ',
    watchlistPending: 'वॉचलिस्ट — अभी प्रकाशित नहीं',
    verifiedLabel: 'सत्यापित',
    pendingLabel: 'लंबित',
    emptyPib: 'इस खोज या फ़िल्टर से कोई PIB विज्ञप्ति या वॉचलिस्ट मेल नहीं खाती।',
    pibBannerTag: 'मासिक PIB डेस्क · 1 जुलाई 2026 – 18 जनवरी 2027',
    pibBannerTitle: 'PIB मासिक कैप्सूल',
    questionPalette: 'प्रश्न पैलेट',
    legendAnswered: 'हरा: उत्तरित',
    legendMarked: 'सुनहरा: चिह्नित',
    legendSkipped: 'स्लेटी: छोड़े गए',
    netScore: 'कुल शुद्ध अंक',
    sectionWiseNet: 'खंड-वार शुद्ध अंक (कमज़ोर पहले)',
    right: 'सही',
    wrong: 'गलत',
    skipped: 'छोड़े गए',
    correctBadge: 'सही (+1.00)',
    incorrectBadge: 'गलत (−0.33)',
    skippedBadge: 'छोड़ा गया (0.00)',
    askTutorDeep: 'गहन नोट / मेमोरी ट्रिक के लिए AI ट्यूटर से पूछें',
    stanceLabel: 'रुख',
    sourceLabel: 'स्रोत',
    nextMeeting: 'अगली बैठक',
    searchCapsules: 'कैप्सूल, योजनाएँ, RBI परिपत्र, सूचकांक खोजें...',
    searchPib: 'सभी PIB माह खोजें: योजनाएँ, मंत्रालय, परिव्यय…',
    searchNumbers: 'रेपो, CKYC, PMAY, 103 खोजें...',
    searchAcronyms: 'PRAVAAH, RTGS, ULPIN खोजें...',
    searchOneLiners: 'MPC, रक्षा, रामसर खोजें...',
    searchReports: 'WIPO, GII, FSR, RSF खोजें...',
    searchCheat: '1-पृष्ठ चीट शीट खोजें...',
    contextHidden: 'स्व-परीक्षण के दौरान संदर्भ छिपा है',
    benchmarkHidden: 'स्व-परीक्षण के दौरान मानदंड छिपा है',
    tapPublisher: 'प्रकाशक देखें?',
    tapFullForm: 'पूरा नाम देखने के लिए टैप करें',
    tapNoteValue: 'नोट एवं मान देखने के लिए टैप करें',
    tapIndiaRank: 'भारत की रैंक / आँकड़ा देखने के लिए टैप करें',
    tapAnswer: 'उत्तर देखने के लिए टैप करें',
    unitPrefix: 'इकाई',
    reviewSuffix: 'समीक्षा',
    answeredWord: 'उत्तरित',
    negThird: '−⅓ ऋणात्मक',
    releasesWord: 'विज्ञप्तियाँ',
    watchWord: 'निगरानी',
    questionsWord: 'प्रश्न',
    capsulesWord: 'कैप्सूल',
    noMatchCapsules: 'इस फ़िल्टर से कोई कैप्सूल मेल नहीं खाता।',
    allCapsulesLabel: 'सभी कैप्सूल',
    readStatusRead: 'पढ़ा गया',
    bookmarkedCapsules: 'बुकमार्क किए गए कैप्सूल',
    bookmarkedQuestions: 'बुकमार्क किए गए प्रश्न',
    recentMocks: 'हालिया मॉक इतिहास',
    monthRevisionTitle: 'माह-वार रिवीज़न',
    weakAreasTitle: 'कमज़ोर स्तंभ एवं गलती बैंक',
    noBookmarks: 'कैप्सूल या कठिन प्रश्नों को यहाँ पिन करने के लिए बुकमार्क करें।',
    noMocksYet: 'अपना ट्रेंड देखने के लिए कोई स्प्रिंट या 50-प्रश्न मॉक पूरा करें।',
    masterSheetTab: '1-पृष्ठ',
    numbersSheetTab: 'संख्याएँ',
    acronymsSheetTab: 'संक्षिप्त',
    reportsSheetTab: 'रिपोर्ट',
    oneLinersSheetTab: 'वन-लाइनर',
    liveLabel: 'लाइव',
    drillDeckTitle: 'उच्च-ROI अभ्यास',
    pillarsTitle: 'RBI ग्रेड A के 8 GA स्तंभ',
    reviewLabel: 'समीक्षा',
    practiceLabel: 'अभ्यास',
    uncatWatchNote: 'मिलती हुई वॉचलिस्ट श्रेणियाँ (अवर्गीकृत):',
    matchWord: 'परिणाम',
    matchesWord: '',
    acrossAllPib: 'सभी PIB माह में खोज:',
    langNoteEnglishOnly: 'Quant एवं Reasoning डिफ़ॉल्ट रूप से अंग्रेज़ी में रहते हैं',
  },
};

export function getGaUi(lang: GaLang) {
  return lang === 'hi' ? GA_UI_HI : GA_UI_EN;
}
