/**
 * Plain-English "What it is / About this topic" background explanations for ALL 78 GA capsules.
 * Rendered at the top of each capsule (before numbers, updates, and exam traps) on both
 * web and mobile so learners always understand the core scheme, policy, or framework first.
 */
export const GA_CAPSULE_OVERVIEWS: Record<string, string> = {
  'rbi-mpc-dec-2026':
    'The Monetary Policy Committee (MPC) is RBI’s 6-member rate-setting body that meets every two months to control inflation and support economic growth by adjusting the policy repo rate (the rate at which banks borrow short-term funds from RBI). This capsule covers the latest 64th meeting on 4 Dec 2026.',
  'rbi-mpc-structure':
    'India follows Flexible Inflation Targeting, where the government sets an official CPI inflation target and the RBI’s Monetary Policy Committee adjusts interest rates to keep inflation inside that range while supporting growth.',
  'rbi-crr-slr-daily-rule':
    'CRR and SLR are mandatory reserve buffers banks must hold as a share of customer deposits (NDTL): CRR is kept as cash with RBI to control money supply and protect liquidity, while SLR is held by banks themselves in safe liquid assets like cash, gold, or government bonds.',
  'rbi-utkarsh-2029':
    'Utkarsh is RBI’s multi-year strategic blueprint for strengthening its regulation, supervision, currency systems, and technology. Alongside it, Mission SAKSHAM is a nationwide training mission to upgrade governance, compliance, and digital safety across Urban Co-operative Banks.',
  'rbi-portals-suite':
    'To make regulation, consumer services, and supervision faster and transparent, RBI operates dedicated digital platforms for bank licensing (PRAVAAH), tracing forgotten deposits (UDGAM), buying government bonds (Retail Direct), identifying notes (MANI), supervising lenders (DAKSH), and digital credit (ULI).',
  'rbi-currency-foundations':
    'As India’s central bank, RBI manages the nation’s monetary system, issues banknotes (except the ₹1 note issued by the Ministry of Finance), holds gold and forex reserves, and transfers its annual net surplus (after keeping risk buffers) to the Government of India.',
  'rbi-ombudsman-2026':
    'A free, single-window grievance redressal scheme by RBI (“One Nation, One Ombudsman”) where customers of banks, RRBs, eligible cooperative banks, eligible NBFCs, PPIs, and CICs can complain against poor or unfair service—such as delayed/failed UPI or ATM transactions, wrong charges, or mis-selling—if the lender fails to resolve it within 30 days. It unified the older separate banking, NBFC, and digital ombudsman schemes.',
  'basel-iii-dsib':
    'Basel III is a global set of banking safety rules drafted after the 2008 financial crisis to ensure banks hold enough loss-absorbing capital and liquid cash to survive recessions. D-SIBs are India’s “too-big-to-fail” banks whose collapse would hurt the whole economy, so they must hold extra capital.',
  'rrb-consolidation-2025':
    'Regional Rural Banks (RRBs) are government-sponsored banks created under the RRB Act, 1976 to provide affordable credit and basic banking to farmers, artisans, and rural households. To reduce overlap and strengthen balance sheets, India consolidated them under the “One State, One RRB” policy.',
  'banking-npa-sma-dicgc':
    'When a borrower misses loan repayments, banks flag early stress as SMA before classifying the loan as a Non-Performing Asset (NPA) after 90 days overdue. Separately, DICGC acts as a safety net insuring ordinary depositors’ money if a bank fails, while M&A updates track major ownership shifts.',
  'nbfc-sbr-regulators':
    'NBFCs provide loans, leasing, and financial services like banks but cannot accept demand deposits or issue self-drawn cheques. RBI regulates them in four risk-based tiers (SBR) so larger systemically important NBFCs face stricter rules. This capsule also introduces India’s sector regulators and AIFIs.',
  'upi-cbdc-payments':
    'India’s digital payment backbone lets people and businesses move money instantly—from everyday QR payments (UPI) and bank-to-bank transfers (RTGS, NEFT, IMPS) to the RBI-issued Digital Rupee (e₹), which is an electronic version of physical cash.',
  'kyc-codes-digits':
    'Banks and regulators assign standardised alphanumeric IDs to verify identities, route money to the exact branch, track high-value transfers, and monitor large corporate borrowers. Exams frequently test the exact character/digit lengths of these identifiers.',
  'budget-2026-27-headline':
    'The Union Budget (Article 112) is the Government of India’s annual financial statement presenting expected tax and non-tax revenues, spending priorities, capital investments, and borrowing limits for the upcoming financial year (1 April – 31 March).',
  'budget-2026-27-infra':
    'Alongside fiscal totals, each Union Budget launches targeted infrastructure corridors, logistics funds, and sectoral reforms to lower transport costs, attract private investment, and boost long-term manufacturing and export competitiveness.',
  'economic-survey-2025-26':
    'Presented in Parliament just before the Union Budget, the Economic Survey is the government’s annual report card on India’s economy—reviewing GDP growth, inflation, exports, jobs, and financial stability while outlining the near-term growth outlook.',
  'sixteenth-finance-commission':
    'The Finance Commission (Article 280) is a constitutional body set up every five years to decide how central tax revenues are shared between the Union and State governments (vertical devolution), how states’ share is divided among them (horizontal devolution), and what local-body/disaster grants apply.',
  'scheme-nps-vatsalya':
    'NPS Vatsalya is a voluntary pension-savings scheme that lets parents or guardians open a long-term retirement account in the name of a minor child (under 18), building compounding wealth that at age 18 (with fresh KYC) can continue until age 21, exit under specified norms, or shift into a regular National Pension System Tier-I account (auto-shifting if no choice is made by age 21).',
  'scheme-pm-surya-ghar':
    'PM–Surya Ghar is a residential rooftop solar subsidy scheme encouraging Indian households to install solar panels on their roofs to cut electricity bills, earn income from surplus power sold back to the grid, and expand clean energy adoption.',
  'scheme-pmay-g-u':
    'Pradhan Mantri Awas Yojana (PMAY) is India’s flagship affordable-housing mission aiming to give homeless families and those living in kutcha/dilapidated houses a permanent (pucca) home with basic amenities like toilets, cooking space, electricity, and water—split into rural (Gramin) and urban tracks.',
  'scheme-pm-kusum':
    'PM–KUSUM helps farmers shift irrigation away from expensive diesel pumps by subsidising solar-powered agricultural pumps and small solar plants on farmland. This capsule also summarises India’s core small-savings schemes (PPF, SCSS, NSC, SSY) used for safe household savings.',
  'scheme-social-security':
    'India’s Jan Suraksha framework builds a low-cost financial safety net for citizens—offering zero-balance bank accounts (PMJDY), affordable life cover (PMJJBY), accident cover (PMSBY), guaranteed old-age pension for unorganised workers (APY), and women’s self-help group enterprise support (Lakhpati Didi).',
  'scheme-pmgsy-pmay-epm':
    'A quick bundle of four high-frequency government missions: all-weather rural roads (PMGSY), cashless hospitalisation cover for families and seniors (AB-PMJAY), direct annual cash support to farmers (PM-KISAN), and credit/market support for MSME exporters (Export Promotion Mission).',
  'report-rbi-fsr-june-2026':
    'The Financial Stability Report (FSR) is RBI’s half-yearly health check of India’s financial system—testing whether banks and NBFCs can withstand severe shocks like defaults, high interest rates, or global crises while keeping credit flowing.',
  'report-rbi-flagship-trio':
    'Apart from monetary policy statements, RBI publishes four flagship recurring reports covering its own accounts (Annual Report), banking sector health (Trend & Progress), themed economic research (Currency & Finance), and systemic risk stress tests (FSR).',
  'report-global-indices-2026':
    'Global indices rank countries across innovation, climate policy, press freedom, corruption, human development, hunger, happiness, gender equality, and passport mobility. Exams test who publishes each index, India’s latest rank/score, and the top-ranked nations.',
  'report-imf-wb-wef-publishers':
    'Competitive exams routinely swap similar-sounding report titles across global institutions. This quick reference separates flagship publications of the IMF, World Bank, WEF, NITI Aayog, and NHB so you never confuse publisher pairs.',
  'esi-intl-orgs-2026':
    'A snapshot of major multilateral economic bodies (where they are headquartered and what they do), the United Nations’ annual observance theme for 2026, and key strategic geopolitical developments frequently linked to exam questions.',
  'esi-forex-reserves':
    'Foreign exchange reserves are external assets held by RBI to stabilise the rupee during global shocks, pay for essential imports, and honour external debt obligations—composed strictly of four defined assets (FCA, Gold, SDRs, and IMF Reserve Tranche Position).',
  'esi-census-2027-it-act':
    'The Census is India’s decennial nationwide count of population, demographics, and housing—used to plan welfare schemes and allocate resources. Alongside it, this note highlights the streamlined Income-tax Act, 2025 rewrite.',
  'static-ramsar-biosphere':
    'Ramsar Sites are wetlands of international ecological importance designated under the 1971 Ramsar Convention (Iran), while Biosphere Reserves protect entire ecosystems balancing conservation and sustainable livelihoods—with select sites recognised globally by UNESCO’s MAB network.',
  'static-straits-dams-rivers':
    'Static geography and heritage facts that regularly appear in banking exams whenever global shipping chokepoints, major river projects, or historic Indian monuments trend in the news.',
  'static-constitution-acts':
    'Banking and economic policies operate under specific Constitutional Articles (budgeting, tax sharing, emergencies) and core Parliamentary statutes governing central banking, bank licensing, payment apps, money laundering, and loan recovery.',
  'static-markets-nse-bse':
    'India’s financial market has two main arms: the Money Market (short-term borrowing up to 1 year for banks/firms via T-Bills, CP, CD, and Call/Notice/Term money) and the Capital Market (long-term shares and bonds traded on NSE/BSE, plus offshore units at GIFT City).',
  'rbi-subsidiaries-board-cleannote':
    'RBI is governed by a Central Board of Directors and delegates specialised tasks—deposit insurance, currency printing, IT/cybersecurity, financial messaging, and fintech innovation—to five wholly-owned subsidiaries. Its Clean Note Policy keeps genuine, undamaged banknotes in circulation.',
  'rbi-mpc-h2-2026-liquidity':
    'Beyond changing the repo rate, RBI fine-tunes day-to-day cash availability (liquidity) in the banking system using auction and bond tools like VRR, VRRR, OMO, MSS, and LTRO so market interest rates stay close to the policy rate. This note tracks the full Aug–Dec 2026 pivot.',
  'rbi-july-1-18-2026':
    'A roundup of major RBI consumer, lending, and accounting directions taking effect in early-to-mid July 2026—covering fairer branch-wide deposit rates, clearer bank loans against shares/REITs, customer protection rules, and stricter accounting for repossessed properties (SNFAs).',
  'rbi-circulars-h2-2026':
    'RBI regularly issues Master Directions to protect borrowers and strengthen bank/NBFC governance. This capsule covers digital-lending safeguards (preventing hidden fees and illegal apps), harmonised governance rules, supervisory IT access, the Viksit Bharat banking panel, and CBDC tracks.',
  'banking-psl-sfb-pca-narcl':
    'Priority Sector Lending (PSL) requires banks to channel a fixed share of loans to vital underserved areas like farming, small businesses, and weaker sections. This capsule also explains specialised banks (SFBs vs Payments Banks), the “bad bank” (NARCL–IDRCL), full Basel III safety ratios, and PCA restrictions on weak lenders.',
  'payments-upi-dpi-2026':
    'Beyond standard smartphone UPI, NPCI has built specialised variants for offline/small-ticket payments (UPI Lite), feature phones without internet (UPI 123PAY), delegated family/IoT spending (UPI Circle), and global merchant QR links—part of India’s open Digital Public Infrastructure (DPI).',
  'regulators-aifis-markets-2026':
    'India separates oversight of banking (RBI), stock markets (SEBI), insurance (IRDAI), pensions (PFRDA), and GIFT City offshore finance (IFSCA), while five All-India Financial Institutions (AIFIs) provide long-term refinance for agriculture, MSMEs, trade, housing, and infrastructure.',
  'macro-gdp-forecasts-fy27':
    'Macroeconomic indicators measure a country’s total output (GDP, GNP, NNP, GVA), inflation (CPI, WPI), and production activity (IIP, the nine Core Industries on the 2022-23 base, the trial Overall Services Production Index and PMI). Global agencies periodically update their growth forecasts for India based on domestic demand and global risks.',
  'budget-fiscal-tax-gst-h2-2026':
    'Deficit ratios tell you how much more a government spends than it earns—helping track debt sustainability—while GST is India’s unified indirect tax on goods and services. This note covers Budget 2026–27 deficit definitions, key tax reforms, and late-2026 GST trends.',
  'external-bop-fdi-ftas-2026':
    'Balance of Payments (BoP) tracks every dollar entering and leaving India through trade, services, remittances, and foreign investments (FDI/FPI). Free Trade Agreements (FTAs/CEPAs) lower tariffs with partner nations to boost Indian exports and diversify supply chains.',
  'scheme-pmmy-mudra-tarun-plus':
    'PMMY (MUDRA) helps small non-farm businesses—like shops, tailors, food stalls, and micro-units—get collateral-free bank loans across four size tiers (Shishu to Tarun Plus). Alongside it, Stand-Up India specifically funds new (greenfield) ventures led by SC/ST and women entrepreneurs.',
  'scheme-pm-vishwakarma-cgtmse':
    'India’s MSME toolkit supports traditional artisans with skill training, toolkits, and cheap loans (PM Vishwakarma), backs collateral-free bank lending to small businesses (CGTMSE), subsidises new micro-units (PMEGP), strengthens state MSME programmes (RAMP), boosts industrial output (PLI), and nurtures early startups (Startup India).',
  'scheme-green-edrive-hydrogen':
    'To cut oil imports and carbon emissions, India subsidises electric vehicles and public chargers under PM E-DRIVE while building domestic green-hydrogen production and electrolyser manufacturing through the National Green Hydrogen Mission. Also notes Mission Shakti for women’s safety and empowerment.',
  'scheme-agri-rural-infra-suite':
    'A core overview of schemes protecting farmer incomes and building rural/urban basics: affordable crop insurance (PMFBY), cheap short-term farm credit (KCC), post-harvest storage loans (AIF), 125-day guaranteed rural wage jobs under VB-G RAM G (from 1 July 2026), multimodal logistics (Gati Shakti), and piped water/sewerage (JJM, AMRUT 2.0).',
  'ca-july-1-18-2026':
    'A consolidated digest of key national, economic, index, diplomatic, and sports developments between 1 July and 18 July 2026—bridging June GST revenue, NATO, Wimbledon, India’s UNSC campaign launch, and NITI Aayog’s Investment Friendliness Index.',
  'report-obicus-global-top3-2026':
    'Enterprise surveys like OBICUS ask manufacturers directly about orders and factory utilisation so RBI can gauge real demand ahead of GDP releases. This capsule also highlights updated 2026 standings for the Global Hunger Index and WEF Global Gender Gap Report.',
  'ca-multilateral-loans-h2-2026':
    'Multilateral banks like the World Bank, ADB, and MIGA extend low-cost long-term loans and credit guarantees to India for roads, clean energy, urban services, education, and dam safety. This note also tracks India’s top-tier state-owned enterprises (Maharatna & Navratna CPSEs).',
  'ca-cabinet-unesco-gi-h2-2026':
    'Major strategic investments cleared by the Union Cabinet/CCEA, new Indian cultural/heritage recognitions by UNESCO (World Heritage & Intangible Heritage), and Geographical Indication (GI) tags protecting unique regional crafts and foods.',
  'ca-summits-isro-defence-h2-2026':
    'Key 2026 multilateral leaders’ summits (G20, BRICS, SCO, ASEAN, QUAD, COP31), major Indian space launches (ISRO & first private orbital rocket), and bilateral/multilateral military exercises improving defence interoperability.',
  'ca-awards-nobel-booker-2026':
    'A concise tracker of the world’s top annual honours announced in 2026—Nobel Prizes across all six fields, Booker & International Booker Prizes, Ramon Magsaysay Awards, plus India’s Padma and National Sports Awards context.',
  'ca-sports-appts-obits-days-h2-2026':
    'High-yield miscellaneous current affairs from H2 2026: multi-sport medal tallies (Asian Games, CWG), global champions (FIFA, Tennis Slams, Chess, T20 Cricket), key constitutional & banking leadership changes, prominent literary obituaries, and important national/UN days.',
  'static-intl-orgs-heads-2026':
    'Global financial and trade bodies set international standards, lend for development, and publish influential economic forecasts. This reference maps the headquarters, founding year, current head (as of Dec 2026), and flagship reports of ten core organisations.',
  'static-banks-committees-2026':
    'Quick-recall static anchors covering the headquarters and current heads of India’s major public and private sector banks, alongside landmark government/RBI committees that shaped modern Indian banking reforms.',
  'tracker-dec24-jan18-pending':
    'A transparent pre-exam checklist covering items scheduled between 28 Dec 2026 and 18 Jan 2027—events that have not occurred yet as of 27 Dec 2026—so you can refresh only verified releases without studying guessed future facts.',
  'static-geography-culture-anchors':
    'Current-linked geography and culture anchors: India’s newest UNESCO World Heritage Site (Sarnath), UNESCO Intangible Cultural Heritage (Henna), UN Tourism’s Best Tourism Village (Dholavira), Ramsar wetlands, Biosphere Reserves and GI tags—with the static place facts exams pair them with.',
  'static-finance-instruments-anchors':
    'The evergreen banking rules behind 2026’s headlines: what TReDS and CGTMSE do (and do not do), what Payments Banks can accept, the IRDAI free-look period, the revised EPFO wage ceiling, the IDBI Bank strategic sale, RRB capital structure and the HLC on Banking.',
  'scheme-pib-flagship-2026':
    'A scheme-card pack for Cabinet-approved missions of July–December 2026: VB-G RAM G, Modified UDAN, PM Surya Sarovar, Samudra Manthan, PM-VBRY, revamped Khelo India, PM Samajik Sahayata Yojana, PM Viksit Gram Swaraj Yojana, PM-DevINE 2.0, Stand-Up India and DDU-GKY 2.0—with outlays, ministries and numbers examiners swap.',
  'report-pib-reports-2026':
    'Publisher-and-number cards for reports released in the H2 2026 PIB stream: UNDP’s Human Development Report 2026 (India’s first “high human development” year), National Health Accounts 2023-24, DRI’s Smuggling in India Report and NITI Aayog’s Trade Watch—plus the new trial Overall Services Production Index.',
  'ca-gapfill-h2-2026':
    'A closing roundup of December 2026 high-yield current affairs: the Constitution (107th Amendment) Act, the BBNJ High Seas Treaty, India’s FTA and trade deals with the EU, US and Canada, the first commercial NdFeB rare-earth magnet plant, India’s Climate Finance Taxonomy and the expanded rare-diseases list.',
  'rbi-reports-h2-2026':
    'A single digest of official RBI publications released between July and December 2026—covering the Half-Yearly Payment Systems Report (UPI volume vs value shares), the 28th Handbook of Statistics on the Indian Economy, the 11th Handbook on Indian States, FSR June 2026, and State Finances context.',
  'rbi-surveys-h2-2026':
    'Before every monetary policy meeting, RBI runs household, corporate, and forecaster surveys to sense real demand, consumer confidence, factory utilisation, and inflation expectations. This capsule packs the verified Aug–Dec 2026 readings for OBICUS, UCCS, RCCS, IESH, SPF, IOS, and SIOS.',
  'rbi-circular-dmt-2026':
    'Domestic Money Transfer (DMT) lets migrant workers and unbanked households move small amounts of cash through bank branches, ATMs, and Business Correspondents. The 11 November 2026 directions tighten KYC, authentication, and velocity checks while keeping clear monthly caps.',
  'rbi-circular-kyc-moneymule-2026':
    'Money mule accounts are bank accounts used—knowingly or unknowingly—to route cyber-fraud proceeds. RBI’s 27 November 2026 KYC amendment (RBI/2026-27/311, eff. 1 July 2027) mandates a fair, time-bound debit-hold SOP (7d customer / 7d bank / 30d police reference, lift Day 31) while its 2 September 2026 circular lets Urban Co-operative Banks join the national IDPIC fraud-intelligence platform.',
  'rbi-circular-money-market-otc-2026':
    'Banks and institutions lend unsecured short-term funds across Call (1 day), Notice (2–14 days), and Term (>14 days to 1 year) markets to manage daily cash needs. The 30 November 2026 directions widen Term Money participation, while the 22 September 2026 circular standardises transferring (novating) OTC derivatives.',
  'rbi-circulars-supervision-basel-branch-2026':
    'Four major regulatory updates from July–December 2026: repealing 628 old supervisory circulars into 64 Master Directions, aligning Upper-Layer IDF-NBFC large exposure limits with NBFC-IFCs, setting the 1 April 2027 launch of Basel III Operational Risk Standardised Approach, and updating Business Correspondent (BC-BO & BC-BT) outlet norms (subsuming Business Facilitators).',
  'rbi-dpi-fi-ombudsman-reports-2026':
    'Three official RBI scorecards tracking how fast India’s digital payments grow (RBI-DPI), how deeply citizens actually use formal finance (FI-Index), and how effectively the 24 RBI Ombudsman offices resolve customer disputes (RB-IOS Annual Report 2025–26).',
  'rbi-annual-tpbi-rcf-sebi-nabard-2026':
    'A consolidated digest of flagship statutory annual reports from India’s core financial regulators and institutions—covering bank profitability & frauds (TPBI), external-sector research (RCF), IPO & mutual fund records (SEBI), and rural refinance/SHG outreach (NABARD).',
  'niti-global-reports-stats-2026':
    'Executive fact-sheets replacing publisher-only names with verified scores, themes, and growth forecasts across NITI Aayog (FHI, SDG, EPI, Innovation), IMF (WEO & GFSR Oct 2026), World Bank (GEP, Global Findex 2025, WDR 2025/2026), and WEF Global Risks Report 2026.',
  'budget-survey-deep-dive-2026':
    'The missing layer beneath headline Budget & Survey numbers: exact FY 2026–27 allocations for India’s top 10 ministries alongside Economic Survey 2025–26 sector-wise GVA growth (Agriculture, Industry, Services), remittance inflows, forex cover, and banking ratios.',
  'rbi-penalties-mous-mpc-splits-2026':
    'Tracks every detail behind H2 2026 MPC rate moves (exact voting splits and quarterly GDP/CPI paths across August, October, and December 2026), major RBI monetary penalties on banks/NBFCs/PPIs, and 2026 cross-border regulatory MoUs (ECB and ESMA).',
  'static-cmbs-erupi-mosje-2026':
    'Fills core static banking, payment, welfare, and RBI FAQ gaps: sub-91-day Cash Management Bills (CMBs), NPCI’s purpose-specific e-RUPI digital voucher, flagship schemes under the Ministry of Social Justice & Empowerment (MoSJE), and statutory capital/NOF rules.',
  'static-gk-parks-tigers-airports-days-2026':
    'Current-linked static GK tying recent news to geography, infrastructure, defence, and calendars: India’s 58 Tiger Reserves, newly operational international airports (Jewar & Navi Mumbai), 2026 hydro approvals, H2 2026 defence exercises, and official 2026 themes for 18 important days.',
  'rbi-sebi-year-end-2026':
    'Late-December 2026 regulatory wrap: RBI’s three consolidated Payment Systems Master Directions (RBI/DPSS/2026-27/483–485, 24 Dec), 11 Governance control-function amendments (22 Dec), RBI Bulletin December 2026 fiscal & Ombudsman findings, and SEBI’s simplified KRA-centric KYC rules (effective 24 Dec).',
  'ca-year-end-dec24-27-2026':
    'Verified current-affairs wrap for 24–27 December 2026: National Consumer Day (40 yrs CPA 1986, SAJAG), MeitY Online Safety 3-tier consultation paper, Good Governance Week (102nd Vajpayee birth anniv.), Railways Year-End Review (₹2.93L Cr capex), PMRBP 2026 (22 children), 6th Chief Secretaries Conference, Mines Year-End Review, India’s Export Journey ($862.8B FY26; $645.07B Apr–Nov FY27), and Mann Ki Baat Ep. 141.',
};
