/**
 * Official full forms for abbreviations used across the RBI Grade A GA section.
 * Used at render time on BOTH web and mobile so every short abbreviation shows
 * its full form in brackets on first occurrence inside each card/explanation —
 * without mutating IDs, URLs, circular codes, or spoiling acronym quiz prompts.
 */
export const GA_ABBREVIATIONS: Record<string, string> = {
  // RBI, Monetary Policy & Liquidity
  RBI: 'Reserve Bank of India',
  MPC: 'Monetary Policy Committee',
  LAF: 'Liquidity Adjustment Facility',
  SDF: 'Standing Deposit Facility',
  MSF: 'Marginal Standing Facility',
  CRR: 'Cash Reserve Ratio',
  SLR: 'Statutory Liquidity Ratio',
  NDTL: 'Net Demand and Time Liabilities',
  VRR: 'Variable Rate Repo',
  VRRR: 'Variable Rate Reverse Repo',
  OMO: 'Open Market Operations',
  MSS: 'Market Stabilisation Scheme',
  LTRO: 'Long-Term Repo Operations',
  TLTRO: 'Targeted Long-Term Repo Operations',
  EBLR: 'External Benchmark Lending Rate',
  MRS: 'Minimum Reserve System',
  DEAF: 'Depositor Education and Awareness Fund',
  CRB: 'Contingent Risk Buffer',
  ECF: 'Economic Capital Framework',
  DEIO: 'Department of External Investments and Operations',
  CIMS: 'Centralised Information Management System',
  RBC: 'Responsible Business Conduct',
  'RB-IOS': 'Reserve Bank – Integrated Ombudsman Scheme',
  OBICUS: 'Order Books, Inventories, and Capacity Utilisation Survey',
  CCS: 'Consumer Confidence Survey',
  UCCS: 'Urban Consumer Confidence Survey',
  RCCS: 'Rural Consumer Confidence Survey',
  IESH: 'Inflation Expectations Survey of Households',
  SIOS: 'Services and Infrastructure Outlook Survey',
  SPF: 'Survey of Professional Forecasters',
  IDPIC: 'Indian Digital Payment Intelligence Corporation',
  DPIP: 'Digital Payments Intelligence Platform',
  DMT: 'Domestic Money Transfer',
  BAI: 'Business Assessment Index',
  BEI: 'Business Expectations Index',
  ILDC: 'Interest, Leases and Dividend Component',
  CSI: 'Current Situation Index',
  FEI: 'Future Expectations Index',
  PRAVAAH: 'Platform for Regulatory Application, VAlidation And AutHorisation',
  UDGAM: 'Unclaimed Deposits – Gateway to Access inforMation',
  DAKSH: 'RBI’s Advanced Supervisory Monitoring System',
  MANI: 'Mobile Aided Note Identifier',
  ULI: 'Unified Lending Interface',
  FSDC: 'Financial Stability and Development Council',
  FSR: 'Financial Stability Report',
  TPBI: 'Report on Trend and Progress of Banking in India',
  RCF: 'Report on Currency and Finance',
  WSS: 'Weekly Statistical Supplement',
  CAB: 'College of Agricultural Banking',
  IDRBT: 'Institute for Development and Research in Banking Technology',

  // RBI Subsidiaries, Currency Printing (GoI) & Messaging
  DICGC: 'Deposit Insurance and Credit Guarantee Corporation',
  BRBNMPL: 'Bharatiya Reserve Bank Note Mudran Private Limited',
  SPMCIL: 'Security Printing and Minting Corporation of India Limited',
  ReBIT: 'Reserve Bank Information Technology Private Limited',
  IFTAS: 'Indian Financial Technology and Allied Services',
  RBIH: 'Reserve Bank Innovation Hub',
  SFMS: 'Structured Financial Messaging System',

  // Banking Structure, Prudential Norms & Regulation
  SCB: 'Scheduled Commercial Bank',
  SCBs: 'Scheduled Commercial Banks',
  PSB: 'Public Sector Bank',
  PSBs: 'Public Sector Banks',
  RRB: 'Regional Rural Bank',
  RRBs: 'Regional Rural Banks',
  UCB: 'Urban Co-operative Bank',
  UCBs: 'Urban Co-operative Banks',
  RCBs: 'Rural Co-operative Banks',
  SFB: 'Small Finance Bank',
  SFBs: 'Small Finance Banks',
  PB: 'Payments Bank',
  PBs: 'Payments Banks',
  LABs: 'Local Area Banks',
  PACS: 'Primary Agricultural Credit Societies',
  NBFC: 'Non-Banking Financial Company',
  NBFCs: 'Non-Banking Financial Companies',
  MFIs: 'Microfinance Institutions',
  HFC: 'Housing Finance Company',
  ARC: 'Asset Reconstruction Company',
  ARCs: 'Asset Reconstruction Companies',
  CICs: 'Credit Information Companies',
  PPI: 'Prepaid Payment Instrument',
  SBR: 'Scale-Based Regulation',
  PSL: 'Priority Sector Lending',
  PSLC: 'Priority Sector Lending Certificate',
  PSLCs: 'Priority Sector Lending Certificates',
  ANBC: 'Adjusted Net Bank Credit',
  CEOBSE: 'Credit Equivalent of Off-Balance Sheet Exposures',
  CEOBE: 'Credit Equivalent of Off-Balance Sheet Exposures',
  RIDF: 'Rural Infrastructure Development Fund',
  SMF: 'Small and Marginal Farmers',
  SMA: 'Special Mention Account',
  NPA: 'Non-Performing Asset',
  NPAs: 'Non-Performing Assets',
  GNPA: 'Gross Non-Performing Asset',
  NNPA: 'Net Non-Performing Asset',
  IRACP: 'Income Recognition, Asset Classification and Provisioning',
  SNFA: 'Specified Non-Financial Asset',
  SNFAs: 'Specified Non-Financial Assets',
  SARFAESI: 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act',
  IBC: 'Insolvency and Bankruptcy Code',
  NARCL: 'National Asset Reconstruction Company Limited',
  IDRCL: 'India Debt Resolution Company Limited',
  SR: 'Security Receipt',
  SRs: 'Security Receipts',
  CRAR: 'Capital to Risk-weighted Assets Ratio',
  CAR: 'Capital Adequacy Ratio',
  'CET-1': 'Common Equity Tier 1',
  CET1: 'Common Equity Tier 1',
  CCB: 'Capital Conservation Buffer',
  LCR: 'Liquidity Coverage Ratio',
  NSFR: 'Net Stable Funding Ratio',
  HQLA: 'High-Quality Liquid Assets',
  BCBS: 'Basel Committee on Banking Supervision',
  'D-SIB': 'Domestic Systemically Important Bank',
  'D-SIBs': 'Domestic Systemically Important Banks',
  PCA: 'Prompt Corrective Action',
  ROA: 'Return on Assets',
  ROE: 'Return on Equity',
  DLG: 'Default Loss Guarantee',
  FLDG: 'First Loss Default Guarantee',
  KFS: 'Key Fact Statement',
  APR: 'Annual Percentage Rate',
  LSP: 'Lending Service Provider',
  LSPs: 'Lending Service Providers',
  DLA: 'Digital Lending App',
  DLAs: 'Digital Lending Apps',
  KYC: 'Know Your Customer',
  CKYC: 'Central Know Your Customer',
  AML: 'Anti-Money Laundering',
  CERSAI: 'Central Registry of Securitisation Asset Reconstruction and Security Interest of India',
  FEMA: 'Foreign Exchange Management Act',
  PMLA: 'Prevention of Money Laundering Act',
  PSS: 'Payment and Settlement Systems Act',
  NI: 'Negotiable Instruments Act',
  BBB: 'Banks Board Bureau — replaced by FSIB, 2022',
  CVC: 'Central Vigilance Commission / Commissioner',
  CMD: 'Chairman and Managing Director',
  DMD: 'Deputy Managing Director',
  MD: 'Managing Director',
  CEO: 'Chief Executive Officer',
  DG: 'Deputy Governor',
  DGs: 'Deputy Governors',

  // Payments, DPI & Identifiers
  NPCI: 'National Payments Corporation of India',
  NIPL: 'NPCI International Payments Limited',
  UPI: 'Unified Payments Interface',
  CBDC: 'Central Bank Digital Currency',
  DPI: 'Digital Public Infrastructure',
  RTGS: 'Real Time Gross Settlement',
  NEFT: 'National Electronic Funds Transfer',
  IMPS: 'Immediate Payment Service',
  NACH: 'National Automated Clearing House',
  AePS: 'Aadhaar Enabled Payment System',
  BBPS: 'Bharat Bill Payment System',
  NETC: 'National Electronic Toll Collection',
  CTS: 'Cheque Truncation System',
  ONDC: 'Open Network for Digital Commerce',
  OCEN: 'Open Credit Enablement Network',
  AA: 'Account Aggregator',
  TReDS: 'Trade Receivables Discounting System',
  UTR: 'Unique Transaction Reference',
  IFSC: 'Indian Financial System Code',
  MICR: 'Magnetic Ink Character Recognition',
  LEI: 'Legal Entity Identifier',
  MMID: 'Mobile Money Identifier',
  PAN: 'Permanent Account Number',
  UIDAI: 'Unique Identification Authority of India',
  ABHA: 'Ayushman Bharat Health Account',
  ABDM: 'Ayushman Bharat Digital Mission',
  ULPIN: 'Unique Land Parcel Identification Number',
  HUID: 'Hallmark Unique Identification',
  DBT: 'Direct Benefit Transfer',
  IVR: 'Interactive Voice Response',
  IoT: 'Internet of Things',
  P2P: 'Person-to-Person',
  P2M: 'Person-to-Merchant',
  TIPS: 'TARGET Instant Payment Settlement',
  SWIFT: 'Society for Worldwide Interbank Financial Telecommunication',

  // Financial Markets, Regulators & AIFIs
  SEBI: 'Securities and Exchange Board of India',
  IRDAI: 'Insurance Regulatory and Development Authority of India',
  PFRDA: 'Pension Fund Regulatory and Development Authority',
  IFSCA: 'International Financial Services Centres Authority',
  IFSCs: 'International Financial Services Centres',
  AIFI: 'All-India Financial Institution',
  AIFIs: 'All-India Financial Institutions',
  NABARD: 'National Bank for Agriculture and Rural Development',
  SIDBI: 'Small Industries Development Bank of India',
  EXIM: 'Export-Import Bank of India',
  NHB: 'National Housing Bank',
  NaBFID: 'National Bank for Financing Infrastructure and Development',
  IIFCL: 'India Infrastructure Finance Company Limited',
  DFI: 'Development Finance Institution',
  CCIL: 'Clearing Corporation of India Limited',
  TREPS: 'Tri-Party Repo Dealing System',
  CBLO: 'Collateralised Borrowing and Lending Obligation — replaced by TREPS, Nov 2018',
  'G-Sec': 'Government Security',
  'G-Secs': 'Government Securities',
  SDL: 'State Development Loan — renamed SGS, 2022',
  SDLs: 'State Development Loans — renamed SGS, 2022',
  'T-Bill': 'Treasury Bill',
  'T-Bills': 'Treasury Bills',
  CP: 'Commercial Paper',
  CD: 'Certificate of Deposit',
  SGB: 'Sovereign Gold Bond',
  SGBs: 'Sovereign Gold Bonds',
  SGrB: 'Sovereign Green Bond',
  REIT: 'Real Estate Investment Trust',
  REITs: 'Real Estate Investment Trusts',
  InvIT: 'Infrastructure Investment Trust',
  InvITs: 'Infrastructure Investment Trusts',
  IPO: 'Initial Public Offering',
  IPOs: 'Initial Public Offerings',
  FPO: 'Further Public Offer',
  ASBA: 'Applications Supported by Blocked Amount',
  NSE: 'National Stock Exchange',
  BSE: 'Bombay Stock Exchange',
  GIFT: 'Gujarat International Finance Tec-City',
  STT: 'Securities Transaction Tax',
  ULIP: 'Unit Linked Insurance Plan',
  RESIDEX: 'Residential Index (by National Housing Bank)',
  HPI: 'Housing Price Index',
  RDG: 'Retail Direct Gilt',

  // Economy, Budget, Fiscal & External Sector
  GDP: 'Gross Domestic Product',
  GNP: 'Gross National Product',
  NNP: 'Net National Product',
  GVA: 'Gross Value Added',
  GSDP: 'Gross State Domestic Product',
  NFIA: 'Net Factor Income from Abroad',
  FAE: 'First Advance Estimate',
  CPI: 'Consumer Price Index',
  WPI: 'Wholesale Price Index',
  IIP: 'Index of Industrial Production',
  PMI: 'Purchasing Managers’ Index',
  NSO: 'National Statistical Office',
  MoSPI: 'Ministry of Statistics and Programme Implementation',
  DPIIT: 'Department for Promotion of Industry and Internal Trade',
  DEA: 'Department of Economic Affairs',
  DFS: 'Department of Financial Services',
  DPE: 'Department of Public Enterprises',
  GST: 'Goods and Services Tax',
  FRBM: 'Fiscal Responsibility and Budget Management',
  FC: 'Finance Commission',
  BE: 'Budget Estimates',
  RE: 'Revised Estimates',
  RD: 'Revenue Deficit',
  FD: 'Fiscal Deficit',
  BoP: 'Balance of Payments',
  CAD: 'Current Account Deficit',
  FCA: 'Foreign Currency Assets',
  SDR: 'Special Drawing Right',
  SDRs: 'Special Drawing Rights',
  RTP: 'Reserve Tranche Position',
  FDI: 'Foreign Direct Investment',
  FPI: 'Foreign Portfolio Investment',
  FII: 'Foreign Institutional Investor',
  ECB: 'External Commercial Borrowing',
  FTA: 'Free Trade Agreement',
  FTAs: 'Free Trade Agreements',
  CEPA: 'Comprehensive Economic Partnership Agreement',
  CETA: 'Comprehensive Economic and Trade Agreement',
  DFC: 'Dedicated Freight Corridor',
  CPSE: 'Central Public Sector Enterprise',
  CPSEs: 'Central Public Sector Enterprises',
  PSU: 'Public Sector Undertaking',
  PSUs: 'Public Sector Undertakings',
  IRFC: 'Indian Railway Finance Corporation',
  GRSE: 'Garden Reach Shipbuilders & Engineers',
  CPCL: 'Chennai Petroleum Corporation Limited',

  // Government Schemes & Ministries
  PMJDY: 'Pradhan Mantri Jan Dhan Yojana',
  PMJJBY: 'Pradhan Mantri Jeevan Jyoti Bima Yojana',
  PMSBY: 'Pradhan Mantri Suraksha Bima Yojana',
  APY: 'Atal Pension Yojana',
  APMC: 'Agricultural Produce Market Committee',
  NPS: 'National Pension System',
  PMMY: 'Pradhan Mantri Mudra Yojana',
  MUDRA: 'Micro Units Development and Refinance Agency',
  CGFMU: 'Credit Guarantee Fund for Micro Units',
  CGTMSE: 'Credit Guarantee Fund Trust for Micro and Small Enterprises',
  PMEGP: 'Prime Minister’s Employment Generation Programme',
  RAMP: 'Raising and Accelerating MSME Performance',
  PLI: 'Production Linked Incentive',
  MSME: 'Micro, Small and Medium Enterprises',
  MSMEs: 'Micro, Small and Medium Enterprises',
  MSE: 'Micro and Small Enterprise',
  MSEs: 'Micro and Small Enterprises',
  KVIC: 'Khadi and Village Industries Commission',
  PMFBY: 'Pradhan Mantri Fasal Bima Yojana',
  KCC: 'Kisan Credit Card',
  AIF: 'Agriculture Infrastructure Fund',
  MGNREGA: 'Mahatma Gandhi National Rural Employment Guarantee Act',
  'PM-KISAN': 'Pradhan Mantri Kisan Samman Nidhi',
  'PM–KISAN': 'Pradhan Mantri Kisan Samman Nidhi',
  PMAY: 'Pradhan Mantri Awas Yojana',
  'PMAY-G': 'Pradhan Mantri Awas Yojana – Gramin',
  'PMAY–G': 'Pradhan Mantri Awas Yojana – Gramin',
  'PMAY-U': 'Pradhan Mantri Awas Yojana – Urban',
  'PMAY–U': 'Pradhan Mantri Awas Yojana – Urban',
  PMGSY: 'Pradhan Mantri Gram Sadak Yojana',
  PMKVY: 'Pradhan Mantri Kaushal Vikas Yojana',
  'AB-PMJAY': 'Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana',
  'AB–PMJAY': 'Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana',
  PMJAY: 'Pradhan Mantri Jan Arogya Yojana',
  'PM-KUSUM': 'Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan',
  'PM–KUSUM': 'Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan',
  'PM-Surya Ghar': 'Pradhan Mantri Surya Ghar: Muft Bijli Yojana',
  'PM–Surya Ghar': 'Pradhan Mantri Surya Ghar: Muft Bijli Yojana',
  'PM Surya Ghar': 'Pradhan Mantri Surya Ghar: Muft Bijli Yojana',
  'PM E-DRIVE': 'Pradhan Mantri Electric Drive Revolution in Innovative Vehicle Enhancement',
  'E-DRIVE': 'Electric Drive Revolution in Innovative Vehicle Enhancement',
  SIGHT: 'Strategic Interventions for Green Hydrogen Transition',
  JJM: 'Jal Jeevan Mission',
  FHTC: 'Functional Household Tap Connection',
  AMRUT: 'Atal Mission for Rejuvenation and Urban Transformation',
  PPF: 'Public Provident Fund',
  SCSS: 'Senior Citizens’ Savings Scheme',
  NSC: 'National Savings Certificate',
  SSY: 'Sukanya Samriddhi Yojana',
  MSSC: 'Mahila Samman Savings Certificate — closed 31 Mar 2025',
  SHG: 'Self-Help Group',
  UCF: 'Urban Challenge Fund',
  MPMS: 'Mobile Phone Manufacturing Scheme',
  NOES: 'National Offshore Exploration Scheme',
  MNRE: 'Ministry of New and Renewable Energy',
  MoRD: 'Ministry of Rural Development',
  MoHUA: 'Ministry of Housing and Urban Affairs',
  MoSDE: 'Ministry of Skill Development and Entrepreneurship',
  MoMSME: 'Ministry of Micro, Small and Medium Enterprises',
  MoF: 'Ministry of Finance',
  MoJS: 'Ministry of Jal Shakti',
  MoWCD: 'Ministry of Women and Child Development',
  'MoA&FW': 'Ministry of Agriculture and Farmers’ Welfare',
  MoEFCC: 'Ministry of Environment, Forest and Climate Change',
  MHI: 'Ministry of Heavy Industries',
  MEA: 'Ministry of External Affairs',
  CCEA: 'Cabinet Committee on Economic Affairs',
  PIB: 'Press Information Bureau',
  NITI: 'National Institution for Transforming India',
  IFI: 'Investment Friendliness Index',
  DISCOMs: 'Distribution Companies',
  EEE: 'Exempt-Exempt-Exempt',
  OD: 'Overdraft',
  EV: 'Electric Vehicle',
  EVs: 'Electric Vehicles',
  GIS: 'Geographic Information System',

  // Reports, Global Indices & International Bodies
  GII: 'Global Innovation Index',
  CCPI: 'Climate Change Performance Index',
  WPFI: 'World Press Freedom Index',
  GHI: 'Global Hunger Index',
  GGI: 'Global Gender Gap Index',
  HDI: 'Human Development Index',
  HDR: 'Human Development Report',
  WEO: 'World Economic Outlook',
  GFSR: 'Global Financial Stability Report',
  WDR: 'World Development Report',
  GEP: 'Global Economic Prospects',
  LPI: 'Logistics Performance Index',
  SDG: 'Sustainable Development Goals',
  WIPO: 'World Intellectual Property Organization',
  RSF: 'Reporters Without Borders',
  TI: 'Transparency International',
  UNDP: 'United Nations Development Programme',
  UNCTAD: 'United Nations Conference on Trade and Development',
  UNESCO: 'United Nations Educational, Scientific and Cultural Organization',
  UNFCCC: 'United Nations Framework Convention on Climate Change',
  UNSC: 'United Nations Security Council',
  WHO: 'World Health Organization',
  WTO: 'World Trade Organization',
  ILO: 'International Labour Organization',
  IMF: 'International Monetary Fund',
  WB: 'World Bank',
  IBRD: 'International Bank for Reconstruction and Development',
  MIGA: 'Multilateral Investment Guarantee Agency',
  ADB: 'Asian Development Bank',
  AIIB: 'Asian Infrastructure Investment Bank',
  NDB: 'New Development Bank',
  OECD: 'Organisation for Economic Co-operation and Development',
  OPEC: 'Organization of the Petroleum Exporting Countries',
  BIS: 'Bank for International Settlements',
  FATF: 'Financial Action Task Force',
  WEF: 'World Economic Forum',
  BRICS: 'Brazil, Russia, India, China, South Africa — expanded membership since 2024',
  SCO: 'Shanghai Cooperation Organisation',
  ASEAN: 'Association of Southeast Asian Nations',
  BIMSTEC: 'Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation',
  NATO: 'North Atlantic Treaty Organization',
  DEFA: 'Digital Economy Framework Agreement',
  SHANTI: 'Securing Holistic Advancement through Norms, Trust and Integrity',
  UPLIFT: 'Unlocking Private Capital for Long-Term Infrastructure Financing and Bond-Market Transformation',
  DRIP: 'Dam Rehabilitation and Improvement Project',

  // Static GK, Science, Space, Sports & Constitutional
  MAB: 'Man and the Biosphere',
  WH: 'World Heritage',
  WHC: 'World Heritage Committee',
  ICH: 'Intangible Cultural Heritage',
  GI: 'Geographical Indication',
  ISRO: 'Indian Space Research Organisation',
  'IN-SPACe': 'Indian National Space Promotion and Authorisation Centre',
  DRDO: 'Defence Research and Development Organisation',
  GSLV: 'Geosynchronous Satellite Launch Vehicle',
  NavIC: 'Navigation with Indian Constellation',
  FIDE: 'International Chess Federation',
  FIFA: 'Fédération Internationale de Football Association',
  ICC: 'International Cricket Council',
  CWG: 'Commonwealth Games',
  NSF: 'National Sports Federation',
  NSFs: 'National Sports Federations',
  CJI: 'Chief Justice of India',
  CEC: 'Chief Election Commissioner',
  CAG: 'Comptroller and Auditor General',
  EAM: 'External Affairs Minister',
  GoI: 'Government of India',
  YoY: 'Year-on-Year',
  SG: 'Secretary-General',
  GM: 'General Manager',
  HQ: 'Headquarters',

  // Late-Dec 2026 Additions (DPSS, Governance, SEBI KYC, Consumer Day, Safety, Mines, Exports)
  CPFIR: 'Central Payments Fraud Information Registry',
  KRA: 'KYC Registration Agency',
  KRAs: 'KYC Registration Agencies',
  CRO: 'Chief Risk Officer',
  CCO: 'Chief Compliance Officer',
  HIA: 'Head of Internal Audit',
  FATCA: 'Foreign Account Tax Compliance Act',
  PEP: 'Politically Exposed Person',
  SAJAG: 'Statistical Alert & Objective Analysis of Grievances',
  NCH: 'National Consumer Helpline',
  CPA: 'Consumer Protection Act',
  CCPA: 'Central Consumer Protection Authority',
  NTH: 'National Test House',
  DARPG: 'Department of Administrative Reforms and Public Grievances',
  PMRBP: 'Pradhan Mantri Rashtriya Bal Puraskar',
  CSAM: 'Child Sexual Abuse Material',
  MMDR: 'Mines and Minerals – Development and Regulation',
  GSI: 'Geological Survey of India',
  NMEDT: 'National Mineral Exploration and Development Trust',
  EPM: 'Export Promotion Mission',
  UBA: 'Universal Braking Algorithm',
  FIT: 'Flexible Inflation Targeting',
  HQs: 'Headquarters',
  AI: 'Artificial Intelligence',
  'R&D': 'Research and Development',
  FX: 'Foreign Exchange',
  ESI: 'Economic and Social Issues',
  GK: 'General Knowledge',
  CA: 'Current Affairs',

  // H2 2026 PIB, Treaties, Energy, Health & Financial Market Additions
  BBNJ: 'Biodiversity Beyond National Jurisdiction',
  UNCLOS: 'United Nations Convention on the Law of the Sea',
  'PM-VBRY': 'Pradhan Mantri Viksit Bharat Rojgar Yojana',
  'PM-VGSY': 'Pradhan Mantri Viksit Gram Swaraj Yojana',
  'PM-DevINE': 'Prime Minister’s Development Initiative for North East Region',
  NESIDS: 'North East Special Infrastructure Development Scheme',
  MDoNER: 'Ministry of Development of North Eastern Region',
  NIPU: 'National Investment Policy for Urea',
  CIE: 'Construction and Infrastructure Equipment',
  NBS: 'Nutrient Based Subsidy',
  ISP: 'Index of Services Production',
  ICI: 'Index of Core Industries',
  BESS: 'Battery Energy Storage System',
  PSP: 'Pumped Storage Project',
  VGF: 'Viability Gap Funding',
  GEC: 'Green Energy Corridor',
  'DDU-GKY': 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana',
  'PM-RKVY': 'Pradhan Mantri Rashtriya Krishi Vikas Yojana',
  NPRD: 'National Policy for Rare Diseases',
  DGHS: 'Directorate General of Health Services',
  NPPA: 'National Pharmaceutical Pricing Authority',
  DPCO: 'Drugs (Prices Control) Order',
  NHA: 'National Health Accounts',
  OOPE: 'Out-of-Pocket Expenditure',
  DRI: 'Directorate of Revenue Intelligence',
  IFFI: 'International Film Festival of India',
  ISA: 'International Solar Alliance',
  EAS: 'East Asia Summit',
  UDAN: 'Ude Desh ka Aam Nagrik',
  DIPAM: 'Department of Investment and Public Asset Management',
  EPFO: 'Employees’ Provident Fund Organisation',
  MSMED: 'Micro, Small and Medium Enterprises Development',
  'PM-SSY': 'Pradhan Mantri Surya Sarovar Yojana',
  BHAVYA: 'Bharat Audyogik Vikas Yojana',
  'BHAVYA Rasayan': 'Bharat Audyogik Vikas Yojana Rasayan',
  ORBIO: 'Office of the Reserve Bank of India Ombudsman',
  ORBIOs: 'Offices of the Reserve Bank of India Ombudsman',
  CMB: 'Cash Management Bill',
  NOF: 'Net Owned Fund',
  NAMASTE: 'National Action for Mechanised Sanitation Ecosystem',
  'PM-DAKSH': 'Pradhan Mantri Dakshta Aur Kushalta Sampann Hitgrahi',
  'PM-AJAY': 'Pradhan Mantri Anusuchit Jaati Abhyuday Yojana',
  SMILE: 'Support for Marginalised Individuals for Livelihood and Enterprise',
  AVYAY: 'Atal Vayo Abhyuday Yojana',
  ESMA: 'European Securities and Markets Authority',
  GFD: 'Gross Fiscal Deficit',
  GBS: 'Gross Budgetary Support',
  FIMMDA: 'Fixed Income Money Market and Derivatives Association of India',
  FEDAI: 'Foreign Exchange Dealers’ Association of India',
  OVD: 'Officially Valid Document',
  AFA: 'Additional Factor of Authentication',
};

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Longest-first order so e.g. `PMAY-G` matches before `PMAY`, `BRBNMPL` before `BR`.
// Uses a capturing prefix group instead of lookbehind for universal WebKit/Hermes/ES5 safety.
const SORTED_ABBR_KEYS = Object.keys(GA_ABBREVIATIONS).sort((a, b) => b.length - a.length);
const ABBR_REGEX = new RegExp(
  `(^|[^A-Za-z0-9/_-])(${SORTED_ABBR_KEYS.map(escapeRegex).join('|')})(?![A-Za-z0-9/_-])(?!\\.[A-Za-z0-9])`,
  'g'
);

// Plural keys whose meaning differs from their singular key (never collapse on dedup).
const NO_SINGULAR_DEDUP = new Set(['IFSCs']);

function normForMatch(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Context-aware override/skip for short homonyms so e.g. "GM foods", "309 GW RE",
 * "Uniform FD", "GA, OD", "SG #1", "Doctors/CA", or the nuclear SHANTI Act never
 * receive the wrong inline expansion.
 */
function resolveContextualExpansion(
  match: string,
  baseFull: string,
  beforeCtx: string,
  afterCtx: string
): string | null {
  if (match === 'GM') {
    if (/^\s+(?:food|foods|crop|crops|seed|seeds|maize|soy|soya|cotton|mustard|oil|corn|organism|variet)/i.test(afterCtx)) {
      return 'Genetically Modified';
    }
  } else if (match === 'FC') {
    if (/\b(?:ILDC|SC|OpRisk|Operational Risk|Business Indicator|Financial Component)\b/i.test(`${beforeCtx} ${afterCtx}`) || /^\s*\(?\s*Financial\b/i.test(afterCtx)) {
      return 'Financial Component';
    }
  } else if (match === 'DG') {
    if (/\b(?:WTO|WHO|UNESCO|ILO|UNCTAD|WIPO|FAO|Ngozi|Tedros|Director)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Director-General';
    }
  } else if (match === 'IFSC') {
    if (/^\s+code\b/i.test(afterCtx)) return baseFull;
    if (/\b(?:GIFT|IFSCA|Gandhinagar|offshore|tax\s*holiday|holiday|SEZ|hub|banking unit|IBU|authority|centre|center|regulator|IFSCs?)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'International Financial Services Centre';
    }
  } else if (match === 'CPI') {
    if (/^\s+(?:inflation|basket|base|headline|core|print|prints|data|YoY|MoM)\b/i.test(afterCtx) || /\b(?:headline|core|retail)\s+$/i.test(beforeCtx)) {
      return baseFull;
    }
    if (/\b(?:Transparency|Corruption|91st|96th|182|score\s*39|39\/100|CPI\s*2025|TI)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Corruption Perceptions Index';
    }
  } else if (match === 'RE') {
    if (
      /(?:\d+(?:\.\d+)?\s*(?:GW|MW|kW|TW)|Bharat|solar|wind|clean)\s*$/i.test(beforeCtx) ||
      /^\s+(?:Summit|capacity|evacuation|target|grid|power|energy|generation|park|corridor|auction|tariff|install|share|expansion|transition|sector|project|addition)/i.test(afterCtx)
    ) {
      return 'Renewable Energy';
    }
    if (/\b(?:30d|ombudsman|RB-IOS|grievance|complaint|window|reply|regulated)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Regulated Entity';
    }
  } else if (match === 'FD') {
    if (
      /(?:uniform|retail|bulk|bank|term|fixed|secret|branch|short|long|tax-saving|corporate)\s+$/i.test(beforeCtx) ||
      /^\s+(?:rate|rates|interest|account|receipt|rule|rules|deposit|deposits|tenure|scheme|ladder)/i.test(afterCtx)
    ) {
      return 'Fixed Deposit';
    }
  } else if (match === 'OD') {
    const stateCode = '(?:GJ|MH|TN|GA|KL|KA|AP|TS|UP|MP|RJ|WB|BR|HR|PB|UK|HP|JH|CG|AS|NL|SK|MN|TR|ML|MZ|AR|DL)';
    if (
      new RegExp(`${stateCode}(?:\\s+\\d+(?:\\.\\d+)?)?\\s*[,·/:]\\s*$`, 'i').test(beforeCtx) ||
      new RegExp(`^\\s*(?:\\d+(?:\\.\\d+)?\\s*)?[,·/]\\s*${stateCode}\\b`, 'i').test(afterCtx)
    ) {
      return 'Odisha';
    }
  } else if (match === 'SG') {
    if (/^\s*(?:#\d|source\b|FDI\b|equity\b|inflow\b)/i.test(afterCtx)) {
      return 'Singapore';
    }
  } else if (match === 'CA') {
    if (/(?:ICAI\s+|chartered\s+)$/i.test(beforeCtx) || /^\s+Day\b/i.test(afterCtx)) {
      return 'Chartered Accountants';
    }
  } else if (match === 'P2P') {
    if (/\b(?:UPI|NPCI|P2M|limit|cap|merchant|bank)\b/i.test(`${beforeCtx} ${afterCtx}`) && !/\bNBFC[-–]?P2P\b/i.test(`${beforeCtx}${match}${afterCtx}`)) {
      return 'Person-to-Person';
    }
    return 'Peer-to-Peer';
  } else if (match === 'SHANTI') {
    if (/^\s+(?:Act|Bill)\b/i.test(afterCtx) || /\b(?:nuclear|atomic|reactor|AERB)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Sustainable Harnessing and Advancement of Nuclear Energy for Transforming India';
    }
  } else if (match === 'ECB') {
    if (/\b(?:Basel|Lagarde|European|central bank|MoU|ESMA|Frankfurt|eurozone|President)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'European Central Bank';
    }
  } else if (match === 'ICC') {
    if (/\b(?:NBFC|NBFCs|MFI|Factor|NOF|Investment and Credit|Credit Company)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Investment and Credit Company';
    }
  } else if (match === 'BIS') {
    if (/\b(?:standard|standards|hallmark|hallmarking|consumer|product|products|certification|AYUSH|NTH|Bureau)\b/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Bureau of Indian Standards';
    }
  } else if (match === 'DPI') {
    if (/(?:536\.85|516\.76|493\.22|Digital Payments|Mar(?:ch)?\s*2026|base\s*(?:Mar|2018)|half-yearly)/i.test(`${beforeCtx} ${afterCtx}`)) {
      return 'Digital Payments Index';
    }
  } else if (
    (match === 'PM-Surya Ghar' || match === 'PM–Surya Ghar' || match === 'PM Surya Ghar') &&
    /^\s*[:\-–]?\s*Muft\s+Bijli/i.test(afterCtx)
  ) {
    return 'Pradhan Mantri Surya Ghar';
  }
  return baseFull;
}

/**
 * Expands short abbreviations inline as `ABBR (Full Form)` on first occurrence.
 * Pass a shared `seen` Set across related bullets in the same capsule/card so
 * every abbreviation is defined once cleanly rather than repeated on every line.
 */
export function expandGaAbbreviations(
  text: string,
  opts?: {
    seen?: Set<string>;
    skipTerms?: Iterable<string>;
  }
): string {
  if (!text) return text;
  const seen = opts?.seen ?? new Set<string>();
  const skip = opts?.skipTerms ? new Set(opts.skipTerms) : null;

  return text.replace(ABBR_REGEX, (fullMatch, prefix: string, match: string, offset: number, source: string) => {
    const baseFull = GA_ABBREVIATIONS[match];
    if (!baseFull) return fullMatch;
    if (skip?.has(match)) return fullMatch;

    // Normalize plural/singular key for deduplication (e.g. SCB & SCBs share one expansion per block),
    // except distinct-meaning plurals like IFSC vs IFSCs.
    const dedupKey =
      !NO_SINGULAR_DEDUP.has(match) && match.endsWith('s') && GA_ABBREVIATIONS[match.slice(0, -1)]
        ? match.slice(0, -1)
        : match;

    const matchStart = offset + prefix.length;
    // Never inject nested parentheses when the abbreviation already sits inside `(...)`.
    let parenDepth = 0;
    for (let i = 0; i < matchStart; i++) {
      const ch = source[i];
      if (ch === '(') parenDepth++;
      else if (ch === ')' && parenDepth > 0) parenDepth--;
    }
    if (parenDepth > 0) return fullMatch;

    const beforeCtx = source.slice(Math.max(0, matchStart - 80), matchStart);
    const after = source.slice(matchStart + match.length);
    const afterCtx = after.slice(0, 80);

    const full = resolveContextualExpansion(match, baseFull, beforeCtx, afterCtx);
    if (!full) return fullMatch;

    // Use distinct seen key when contextual override picks a homonym meaning.
    const seenKey = full === baseFull ? dedupKey : `${match}:${normForMatch(full).slice(0, 10)}`;
    if (seen.has(seenKey) || (full === baseFull && seen.has(match))) return fullMatch;

    const firstWordNorm = normForMatch(full.split(' ')[0]);
    const fullNormPrefix = normForMatch(full).slice(0, 12);

    // Already expanded right after via punctuation (`ACR: Full Form`, `ACR — Full Form`, `ACR = Full Form`)?
    const afterDef = /^\s*[:=—–-]\s*([A-Za-z][^\n.;|]{3,90})/.exec(after);
    if (afterDef) {
      const defNorm = normForMatch(afterDef[1]);
      if (fullNormPrefix.length >= 8 && defNorm.startsWith(fullNormPrefix)) {
        seen.add(seenKey);
        if (full === baseFull) seen.add(match);
        return fullMatch;
      }
    }

    // Already expanded right after? e.g. `CRR (Cash Reserve Ratio)` — normalize both sides for hyphens/accents.
    const afterParen = /^\s*\(([^)]+)\)/.exec(after);
    if (afterParen) {
      const parenNorm = normForMatch(afterParen[1]);
      if (
        (firstWordNorm.length >= 3 && parenNorm.includes(firstWordNorm)) ||
        (fullNormPrefix.length >= 6 && parenNorm.includes(fullNormPrefix))
      ) {
        seen.add(seenKey);
        return fullMatch;
      }
    }

    // Already inside parentheses right after its own expansion? e.g. `Non-Performing Asset (NPA)`
    const before = source.slice(Math.max(0, matchStart - 6), matchStart);
    if (/\(\s*$/.test(before)) {
      const earlierNorm = normForMatch(source.slice(Math.max(0, matchStart - full.length - 24), matchStart));
      if (
        (firstWordNorm.length >= 3 && earlierNorm.includes(firstWordNorm)) ||
        (fullNormPrefix.length >= 6 && earlierNorm.includes(fullNormPrefix))
      ) {
        seen.add(seenKey);
        return fullMatch;
      }
    }

    seen.add(seenKey);
    if (full === baseFull) seen.add(match);
    // Avoid duplicated trailing noun when text already reads e.g. `NI Act`, `PSS Act`, `IFSC Code`, `GIFT City`.
    const nextWord = /^\s+([A-Za-z]+)/.exec(after)?.[1];
    const fullWords = full.split(/\s+/);
    const lastFullWord = fullWords[fullWords.length - 1];
    if (
      nextWord &&
      lastFullWord &&
      lastFullWord.toLowerCase() === nextWord.toLowerCase() &&
      /^(act|code|city)$/i.test(nextWord)
    ) {
      return `${prefix}${match} (${fullWords.slice(0, -1).join(' ')})`;
    }
    return `${prefix}${match} (${full})`;
  })
    .replace(/\bIFSC \(Indian Financial System\) ([Cc]ode)\b/g, 'IFSC $1 (Indian Financial System Code)')
    .replace(/\bMAB \(Man and the Biosphere\) Biosphere\b/g, 'MAB Biosphere (Man and the Biosphere)')
    .replace(/\bGIFT \(Gujarat International Finance Tec-City\) City\b/g, 'GIFT City (Gujarat International Finance Tec-City)')
    .replace(/\bDoctors\/CA\b(?! \()/g, 'Doctors/CA (Chartered Accountants)');
}

/**
 * Convenience helper to expand an array of bullets/facts sharing one `seen` set.
 */
export function expandGaList(items: string[], seen = new Set<string>()): string[] {
  return items.map((item) => expandGaAbbreviations(item, { seen }));
}
