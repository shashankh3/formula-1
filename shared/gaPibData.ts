import type { GaPibMonth } from './gaTypes';

/**
 * Monthly PIB (Press Information Bureau) desk for the RBI Grade A 2026 window:
 * 1 July 2026 → 18 January 2027.
 *
 * Jul–Dec 2026 are verified from official PIB releases and cross-checked with
 * the issuing Ministry / regulator. January 2027 is a forward-looking watchlist:
 * as of 27 December 2026 those releases have not happened yet, so they are
 * tracked as streams to watch — never presented as facts.
 */
export const GA_PIB_VERIFIED_ASOF = '27 Dec 2026';
export const GA_PIB_DEFAULT_MONTH_ID = 'dec-2026';

export const GA_PIB_MONTHS: GaPibMonth[] = [
  {
    id: 'jul-2026',
    month: 'Jul 2026',
    label: 'July 2026',
    shortLabel: 'Jul',
    windowLabel: '1–31 Jul 2026',
    status: 'verified',
    verifiedAsOf: '27 Dec 2026',
    summary:
      'A heavy Cabinet month: the new rural employment law came into force, the 16th Finance Commission’s local-body grants were deliberated, Modified UDAN was launched (cleared 25 Mar), Semicon 2.0 and PM Surya Sarovar were cleared, and the Index of Core Industries moved to its 2022-23 base with iron ore as the ninth industry.',
    sourceLabel: 'pib.gov.in · PRID-linked official releases · Ministry cross-checks',
    items: [
      {
        id: 'pib-jul-vb-gram-g',
        date: '2026-07-01',
        dateLabel: '1 Jul 2026',
        title: 'VB-G RAM G Act comes into force with 125-day job guarantee',
        ministry: 'Ministry of Rural Development',
        category: 'Schemes & Welfare',
        headline:
          'The Viksit Bharat–Guarantee for Rozgar and Ajeevika Mission (Gramin) Act, 2025 (Act No. 36 of 2025) took effect across India on 1 July 2026: 125 days of wage employment and a ₹300 interim daily wage floor.',
        keyPoints: [
          'Statutory right to 125 days of unskilled manual wage employment per rural household per year, replacing the 100-day MGNREGA entitlement.',
          'Interim base wage floor fixed at ₹300 per day (national average ₹327.4/day); the first instalment of ₹25,863 crore was released on 5 July 2026.',
          'The Act was a flagship rural welfare reform of 2025 and is implemented through the rural employment machinery of the Ministry of Rural Development.',
        ],
        examAngle:
          'Expect a direct number-limit or statement question on 100 → 125 days and the ₹300 wage floor; link it to rural demand, fiscal deficit and the 16th Finance Commission cycle.',
        trap:
          'Do not write “100 days” or “MGNREGA” as the current statutory name — VB-G RAM G replaced the old guarantee from 1 July 2026.',
        sourceLabel: 'PIB · 1 Jul 2026',
      },
      {
        id: 'pib-jul-16fc-rlb',
        date: '2026-07-03',
        dateLabel: '3 Jul 2026',
        title: '16th Finance Commission grants ₹4.35 lakh crore to Rural Local Bodies',
        ministry: 'Ministry of Panchayati Raj / Finance Commission',
        category: 'Economy & Finance',
        headline:
          'The 16th Finance Commission recommended ₹4,35,236 crore for Rural Local Bodies for 2026-27 to 2030-31 — about 84% higher than the ₹2,36,805 crore comparable grant under the 15th Finance Commission.',
        keyPoints: [
          'Five-year RLB grant window: 2026-27 to 2030-31, covering all 28 States; basic and performance components are split 80:20.',
          'Chhattisgarh was allocated ₹11,664 crore — one of the State-wise illustrations in the Commission’s recommendations.',
          'Local-body grants sit alongside the Commission’s vertical devolution of 41% of the divisible pool (already accepted with Budget 2026–27) and its fiscal-consolidation roadmap; 3 July 2026 was the National Workshop deliberating these grants.',
        ],
        examAngle:
          'Pair the ₹4,35,236 crore RLB figure with Article 280 (Finance Commission), the 41% vertical share and the 80:20 basic-to-performance split.',
        trap:
          '₹4,35,236 crore is only the Rural Local Bodies grant — not the total 16th FC transfer and not urban local bodies.',
        sourceLabel: 'PIB · 3 Jul 2026',
      },
      {
        id: 'pib-jul-modified-udan',
        date: '2026-07-04',
        dateLabel: '4 Jul 2026',
        title: 'Modified UDAN (Viksit UDAN) launched from Jodhpur',
        ministry: 'Ministry of Civil Aviation',
        category: 'Schemes & Welfare',
        headline:
          'The Prime Minister launched Modified UDAN — branded Viksit UDAN — from Jodhpur on 4 July 2026 with a ₹28,840 crore outlay for FY 2026-27 to FY 2035-36.',
        keyPoints: [
          'Ten-year programme worth ₹28,840 crore (Cabinet approved 25 March 2026) aimed at 100 airstrips/airports and 200 helipads.',
          'Succeeds the original UDAN regional-connectivity scheme launched in October 2016 (which completed ten years in October 2026 with 687 routes and 1.72 crore passengers).',
          'Focus shifts from short routes to building a fuller regional-aviation network, including helipads and airstrips.',
        ],
        examAngle:
          'Learn the scheme name change (UDAN → Modified UDAN / Viksit UDAN), the ₹28,840 crore figure and the 100 airstrips/airports + 200 helipads target.',
        trap:
          'Do not confuse the 10-year outlay (₹28,840 crore) with the original UDAN’s annual VGF pattern; ₹28,840 crore is the FY27–FY36 envelope.',
        sourceLabel: 'PIB · 4 Jul 2026',
      },
      {
        id: 'pib-jul-treds-cpse',
        date: '2026-07-10',
        dateLabel: '10 Jul 2026',
        title: 'TReDS made mandatory for CPSEs settling MSME invoices',
        ministry: 'Ministry of Micro, Small & Medium Enterprises',
        category: 'Banking & Markets',
        headline:
          'A Ministry of MSME notification (S.O. 3507(E)) dated 30 June 2026 requires every operating CPSE to route the settlement of invoices from its MSME suppliers through an RBI-authorised TReDS platform.',
        keyPoints: [
          'TReDS (Trade Receivables Discounting System) is an RBI-authorised electronic platform (under the PSS Act, 2007) for discounting MSME receivables — discounting remains optional for the MSME supplier, and the platform is not a lender itself.',
          'The 30 June 2026 notification extended mandatory TReDS onboarding to all operating Central Public Sector Enterprises.',
          'Under S.O. 5575(E), MSMED (Amendment) Act, 2026 Sections 2–7, 11, 13–17 took effect 15 October 2026 and Section 12 on 15 December 2026 (Sections 8–10 remain unnotified; 21 December 2026 was the PIB update).',
        ],
        examAngle:
          'Likely statement question: TReDS regulator/authorisation = RBI (PSS Act, 2007); users = MSMEs, corporates/CPSEs and financiers; CPSE mandate/MSME definition = MSMED Act, 2006.',
        trap:
          'TReDS does not lend directly and is not run by SIDBI or NPCI overall (though SIDBI is a joint promoter of RXIL, one of the authorised platforms).',
        sourceLabel: 'PIB · 10 Jul 2026',
      },
      {
        id: 'pib-jul-semicon-2',
        date: '2026-07-15',
        dateLabel: '15 Jul 2026',
        title: 'Cabinet approves Semicon 2.0 with ₹1,27,500 crore outlay',
        ministry: 'Ministry of Electronics & Information Technology',
        category: 'Industry & Trade',
        headline:
          'The Union Cabinet approved Semicon 2.0 on 15 July 2026 with a ₹1,27,500 crore outlay to build the full semiconductor value chain in India.',
        keyPoints: [
          'Six official pillars: Design, Machines and Materials, Setting up more Fabs (silicon, compound, discrete, display), ATMP/OSAT, Research & Development (R&D), and Talent Development.',
          'Aims to support 200 semiconductor design startups/companies (105 startups/MSMEs were already supported under Semicon 1.0).',
          'In December 2026 the Design Pillar was separately launched with a target of 40% of the global chip-design workforce by 2032.',
        ],
        examAngle:
          'Compare with the earlier Semicon India programme and remember the six-pillar structure and the ₹1,27,500 crore outlay.',
        trap:
          'Semicon 2.0 is a MeitY scheme; the ₹1,27,500 crore outlay is the whole programme, not a single fab subsidy.',
        sourceLabel: 'PIB · PRID 2284784 / 2284796',
      },
      {
        id: 'pib-jul-bioeconomy',
        date: '2026-07-16',
        dateLabel: '16 Jul 2026',
        title: 'NITI Aayog Bioeconomy Roadmap targets $691 billion by 2035',
        ministry: 'NITI Aayog',
        category: 'Reports & Data',
        headline:
          'NITI Aayog released the Roadmap for Building India as a Leading Bioeconomy Powerhouse by 2035, projecting growth from $195.3 billion in 2025 to $691 billion by 2035 and $2.6 trillion by 2047.',
        keyPoints: [
          'Base year 2025 bioeconomy size: $195.3 billion, about 4.8% of GDP.',
          'Targets: $691 billion by 2035 and $2.6 trillion by 2047.',
          'Six National BioMissions and a proposed ₹50,000 crore financing fund underpin the roadmap.',
        ],
        examAngle:
          'Publisher-rank + number pair: NITI Aayog; $195.3 bn → $691 bn (2035) → $2.6 tn (2047); six BioMissions; ₹50,000 crore fund.',
        trap:
          'Do not mix the 2035 target ($691 billion) with the 2047 target ($2.6 trillion).',
        sourceLabel: 'PIB · 16 Jul 2026',
      },
      {
        id: 'pib-jul-hydrogen-train',
        date: '2026-07-17',
        dateLabel: '17 Jul 2026',
        title: 'India’s first hydrogen train flagged off on Jind–Sonipat route',
        ministry: 'Ministry of Railways',
        category: 'Science & Tech',
        headline:
          'The Prime Minister flagged off India’s first hydrogen-powered train at Jind, Haryana on 17 July 2026 for the 89 km (~90 km) Jind–Sonipat route.',
        keyPoints: [
          'First hydrogen fuel-cell train in India; reported one-way section length 89 km (~90 km) within Haryana.',
          'Flagged off from Jind, Haryana on 17 July 2026.',
          'Links to the National Green Hydrogen Mission ecosystem and rail decarbonisation.',
        ],
        examAngle:
          'Place–route matching: hydrogen train = Jind–Sonipat (Haryana), 89 km; green hydrogen = MNRE; railways = Ministry of Railways.',
        trap:
          'The train is hydrogen fuel-cell powered (generating onboard electricity for motors), not a hydrogen-ICE or overhead-electrified (OHE) variant.',
        sourceLabel: 'PIB · 17 Jul 2026',
      },
      {
        id: 'pib-jul-vikram-1',
        date: '2026-07-18',
        dateLabel: '18 Jul 2026',
        title: 'Skyroot’s Vikram-1 becomes India’s first private orbital launch',
        ministry: 'Department of Space / ISRO',
        category: 'Science & Tech',
        headline:
          'Hyderabad-based Skyroot Aerospace’s Vikram-1 reached Low Earth Orbit on 18 July 2026 from the Satish Dhawan Space Centre, Sriharikota — India’s first privately developed orbital launch vehicle.',
        keyPoints: [
          'First Indian private company to carry out an orbital launch from Indian soil.',
          'Vikram-1 is built by Skyroot Aerospace, headquartered in Hyderabad.',
          'Launch site: Satish Dhawan Space Centre (SDSC), Sriharikota; mission reached Low Earth Orbit.',
        ],
        examAngle:
          'One-liner favourite: Skyroot + Vikram-1 + Sriharikota + first private Indian orbital rocket (contrast with Agnikul’s sub-orbital/earlier test launches).',
        trap:
          'Vikram-1 is a private orbital launch vehicle, not an ISRO launch vehicle and not a satellite.',
        sourceLabel: 'PIB · 18 Jul 2026',
      },
      {
        id: 'pib-jul-film-awards',
        date: '2026-07-18',
        dateLabel: '18 Jul 2026',
        title: '72nd National Film Awards announced: Article 370 wins Best Film',
        ministry: 'Ministry of Information & Broadcasting',
        category: 'Sports & Awards',
        headline:
          'The 72nd National Film Awards (for films of 2024) were announced on 18 July 2026: Article 370 won Best Feature Film, while Mammootty and Kartik Aaryan shared the Best Actor award.',
        keyPoints: [
          'Best Feature Film: Article 370 (Hindi); Best Non-Feature Film: Bhangaar; Best Documentary: Ram-Nami.',
          'Best Actor shared by Mammootty and Kartik Aaryan.',
          'The awards ceremony was held on 22 September 2026 (Ekta Nagar, Gujarat), when veteran actor Anant Nag received the 2024 Dadasaheb Phalke Award (announced 16 September 2026).',
        ],
        examAngle:
          'Awards cluster: 72nd National Film Awards = 2024 films, announced July 2026; Article 370 Best Film; shared Best Actor; Dadasaheb Phalke to Anant Nag.',
        trap:
          'The 72nd edition covers 2024 films even though the ceremony took place in 2026; do not shift the year to 2025.',
        sourceLabel: 'PIB · 18 Jul & 22 Sep 2026',
      },
      {
        id: 'pib-jul-core-industries',
        date: '2026-07-20',
        dateLabel: '20 Jul 2026',
        title: 'Index of Core Industries rebased to 2022-23; iron ore becomes ninth industry',
        ministry: 'Office of the Economic Adviser, DPIIT (Ministry of Commerce & Industry)',
        category: 'Economy & Finance',
        headline:
          'The Index of Core Industries (ICI) moved from base 2011-12 to base 2022-23 and added iron ore as the ninth core industry, PIB confirmed on 20 July 2026.',
        keyPoints: [
          'Core industries now nine: coal, crude oil, natural gas, refinery products, fertilisers, steel, cement, electricity and iron ore.',
          'New ICI weights (base 2022-23): electricity 30.932%, refinery products 22.572%, steel 17.584%, crude oil 7.430%, coal 5.596%, iron ore 4.905%, cement 4.410%, natural gas 3.841%, fertilisers 2.731%.',
          'The nine industries together account for 32.88% of the weight of items in the IIP (base 2022-23); the old eight-core share was 40.266%.',
          'The new series is compiled by the Office of the Economic Adviser, DPIIT (official sum 100.00%; rounded 3-decimal weights total 100.001%), released on the 20th of the following month (or next working day).',
        ],
        examAngle:
          'Very high-yield update: 8 → 9 industries, base 2011-12 → 2022-23, iron ore weight 4.905%, combined IIP weight 32.88%, largest weight electricity (30.93%).',
        trap:
          'Iron ore was added to the ICI, not to the IIP; the 40.27% weight belonged to the old eight-core 2011-12 series.',
        sourceLabel: 'PIB · PRID 2286615; eaindustry.nic.in',
      },
      {
        id: 'pib-jul-bhavya-rasayan',
        date: '2026-07-24',
        dateLabel: '24 Jul 2026',
        title: 'Cabinet approves BHAVYA Rasayan scheme for chemical parks',
        ministry: 'Ministry of Chemicals & Fertilizers',
        category: 'Industry & Trade',
        headline:
          'The Union Cabinet approved the Bharat Audyogik Vikas Yojana Rasayan (BHAVYA Rasayan) scheme on 24 July 2026 with a ₹3,030 crore outlay.',
        keyPoints: [
          'Outlay: ₹3,030 crore for building three chemical parks.',
          'Full form: Bharat Audyogik Vikas Yojana Rasayan (BHAVYA Rasayan).',
          'Aims to strengthen domestic chemical manufacturing infrastructure and cluster-based investment.',
        ],
        examAngle:
          'Acronym + ministry + outlay: BHAVYA Rasayan = ₹3,030 crore, three chemical parks, Ministry of Chemicals & Fertilizers.',
        trap:
          'BHAVYA Rasayan is a chemical-park scheme — not the fertiliser subsidy or the PLI scheme for chemicals.',
        sourceLabel: 'PIB · PRID 2288866',
      },
      {
        id: 'pib-jul-surya-sarovar',
        date: '2026-07-31',
        dateLabel: '31 Jul 2026',
        title: 'PM Surya Sarovar Yojana approved for 5,000 MW floating solar',
        ministry: 'Ministry of New & Renewable Energy',
        category: 'Schemes & Welfare',
        headline:
          'The Union Cabinet approved the Pradhan Mantri Surya Sarovar Yojana (PM-SSY) on 31 July 2026 — a ₹5,070 crore scheme for 5,000 MW of floating solar photovoltaic capacity with co-located storage.',
        keyPoints: [
          'Target: 5,000 MW floating solar PV with co-located energy storage (minimum 2-hour storage; 10,000 MWh).',
          'Outlay: ₹5,070 crore; NISE assessed a floating-solar potential of 102.18 GWp.',
          'Designed to reduce land-use pressure from utility-scale solar while adding dispatchable renewable capacity.',
        ],
        examAngle:
          'New-scheme alert: PM-SSY = floating solar, 5,000 MW, ₹5,070 crore, storage co-location; do not confuse with PM Surya Ghar (rooftop solar).',
        trap:
          'PM Surya Sarovar (floating solar) vs PM Surya Ghar (rooftop solar) vs PM-KUSUM (pumps/agri solar) — three different schemes.',
        sourceLabel: 'PIB · PRID 2292433',
      },
    ],
  },
  {
    id: 'aug-2026',
    month: 'Aug 2026',
    label: 'August 2026',
    shortLabel: 'Aug',
    windowLabel: '1–31 Aug 2026',
    status: 'verified',
    verifiedAsOf: '27 Dec 2026',
    summary:
      'August’s PIB flow was dominated by flagship scheme milestones (PM-VBRY, PM Surya Ghar, e-Shram, PMJDY, PMFBY), Cabinet rollouts (Khelo India + ANSFs, Samudra Manthan), 300 GW non-fossil power, MPMS notification, Sarnath’s World Heritage listing, and Q1 FY27 GDP on 31 August.',
    sourceLabel: 'pib.gov.in · Ministry releases · PRID cross-checks',
    items: [
      {
        id: 'pib-aug-pm-vbry',
        date: '2026-08-01',
        dateLabel: '1 Aug 2026',
        title: 'PM-VBRY completes one year with 72 lakh+ first-time formal employees',
        ministry: 'Ministry of Labour & Employment',
        category: 'Schemes & Welfare',
        headline:
          'The Pradhan Mantri Viksit Bharat Rojgar Yojana (PM-VBRY) completed one year on 1 August 2026, carrying a total two-year outlay of ₹99,446 crore and crossing 72 lakh first-time formal employees.',
        keyPoints: [
          'Total two-year outlay: ₹99,446 crore; over 72 lakh first-time employees added against a two-year target of 3.5 crore total jobs (including 1.92 crore first-time employees).',
          'Jobs supported through EPFO-registered formal employment; scheme window runs 1 August 2025 to 31 July 2027.',
          'Targets first-time employees (Part A) and employers (Part B) in the formal sector, with the Ministry of Labour & Employment as the nodal ministry.',
        ],
        examAngle:
          'Scheme-card line: PM-VBRY = formal-job subsidy via EPFO, ₹99,446 crore 2-year outlay, window 2025–27, target 3.5 crore total (1.92 crore first-time).',
        trap:
          'PM-VBRY is a formal-sector employment incentive linked to EPFO — not a skilling scheme and not the same as PMKVY.',
        sourceLabel: 'PIB · PRID 2292862',
      },
      {
        id: 'pib-aug-khelo-india',
        date: '2026-08-01',
        dateLabel: '1 Aug 2026',
        title: 'Revamped Khelo India gets ₹36,441 crore along with ANSFs',
        ministry: 'Ministry of Youth Affairs & Sports',
        category: 'Sports & Awards',
        headline:
          'The Union Cabinet approved (31 July 2026; PIB 1 August) a revamped Khelo India scheme which, together with an enhanced Assistance to National Sports Federations (ANSFs) component, carries a combined outlay of ₹36,441 crore for 2026-27 to 2030-31.',
        keyPoints: [
          'Combined outlay: ₹36,441 crore for the five-year period 2026-27 to 2030-31.',
          'Covers both the revamped Khelo India scheme and enhanced Assistance to National Sports Federations (ANSFs).',
          'Ministry: Youth Affairs & Sports; aligns with the 16th Finance Commission cycle.',
        ],
        examAngle:
          'Number + period: ₹36,441 crore (2026-27 to 2030-31), combining Khelo India and ANSFs.',
        trap:
          'The ₹36,441 crore is the combined Khelo India + ANSFs envelope, not Khelo India alone.',
        sourceLabel: 'PIB · PRID 2293143',
      },
      {
        id: 'pib-aug-samudra-manthan',
        date: '2026-08-01',
        dateLabel: '1 Aug 2026',
        title: 'Samudra Manthan offshore exploration targets 600 MMTOE reserve accretion',
        ministry: 'Ministry of Petroleum & Natural Gas',
        category: 'Economy & Finance',
        headline:
          'Samudra Manthan, the National Offshore Exploration Scheme, was approved on 31 July 2026 (PIB 1 August) with a Phase-I outlay of ₹84,084 crore up to FY 2030-31 to open India’s deepwater and ultra-deepwater hydrocarbon basins.',
        keyPoints: [
          'Phase-I outlay: ₹84,084 crore up to 31 March 2031 (FY 2030-31).',
          'Target: over 600 MMTOE of reserve accretion (resource base 1.6B → 2.2B TOE; annual domestic output target 62 → 80 MMTOE/yr).',
          'Focus on deepwater and ultra-deepwater basins; Ministry of Petroleum & Natural Gas is the nodal ministry.',
        ],
        examAngle:
          'Scheme name + outlay + target: Samudra Manthan = ₹84,084 crore, Phase-I to FY31, 600 MMTOE reserve accretion, offshore deepwater.',
        trap:
          'Do not mix Samudra Manthan (offshore exploration) with Deep Ocean Mission (polymetallic nodules) or the coastal mission.',
        sourceLabel: 'PIB · PRID 2292841',
      },
      {
        id: 'pib-aug-gi-800',
        date: '2026-08-04',
        dateLabel: '4 Aug 2026',
        title: 'India’s GI products cross 800; Uttar Pradesh leads with 81',
        ministry: 'DPIIT, Ministry of Commerce & Industry',
        category: 'Governance & Polity',
        headline:
          'India’s Geographical Indication (GI) registrations crossed 800 in August 2026, with Uttar Pradesh leading the state tally at 81 GI products.',
        keyPoints: [
          'Total GI products crossed 800; Uttar Pradesh held the largest state share with 81 registrations.',
          'GI tags are granted under the Geographical Indications of Goods (Registration and Protection) Act, 1999 (in force 15 Sep 2003; GI Registry HQ in Chennai).',
          'They protect regional agricultural, natural or manufactured goods from unauthorised commercial use.',
        ],
        examAngle:
          'Static + current bridge: GI Act 1999, DPIIT/Chennai-headquartered GI Registry, 800+ products, top state Uttar Pradesh (81).',
        trap:
          'GI tag is not a trademark or patent; it is a collective regional-identity right under the GI Act, 1999.',
        sourceLabel: 'PIB · 4 Aug 2026',
      },
      {
        id: 'pib-aug-surya-ghar-50l',
        date: '2026-08-04',
        dateLabel: '4 Aug 2026',
        title: 'PM Surya Ghar crosses 50 lakh rooftop solar installations',
        ministry: 'Ministry of New & Renewable Energy',
        category: 'Schemes & Welfare',
        headline:
          'PM Surya Ghar: Muft Bijli Yojana crossed 50.06 lakh households with rooftop solar installations and 14.8 GW commissioned — far above the 7.94 lakh installations in the previous ten years.',
        keyPoints: [
          'More than 50.06 lakh rooftop solar installations; 14.8 GW commissioned.',
          'Prior decade comparison: 7.94 lakh installations over the ten years before the scheme.',
          'The scheme provides central subsidy slabs up to ₹78,000 for 3 kW and above systems, with a 1 crore household target.',
        ],
        examAngle:
          'Numbers for scheme cards: PM Surya Ghar = 1 crore target, 50.06 lakh installed by Aug 2026, 14.8 GW, subsidy up to ₹78,000.',
        trap:
          '50.06 lakh is the August 2026 milestone, not the 1 crore target; by 22 Dec 2026 (PIB 23 Dec) combined non-ULA + ULA installations reached 75.13 lakh households (~22 GW). On 18 Dec 2026 only fresh direct (non-ULA) portal applications (72L cap) were temporarily paused (reopening 4 Jan 2027), while Utility-Led Aggregation (ULA, ~28L allocation) continued.',
        sourceLabel: 'PIB · 4 Aug 2026',
      },
      {
        id: 'pib-aug-300gw',
        date: '2026-08-09',
        dateLabel: '9 Aug 2026',
        title: 'India crosses 300 GW non-fossil power capacity',
        ministry: 'Ministry of New & Renewable Energy',
        category: 'Environment & Ecology',
        headline:
          'India crossed 300 GW of non-fossil-fuel installed electricity generation capacity as on 31 July 2026 — over 60% of the 500 GW target for 2030.',
        keyPoints: [
          'As on 31 July 2026, non-fossil capacity exceeded 300 GW (300.50 GW).',
          'That is 60.1% (over 60%) of the 500 GW non-fossil capacity target for 2030.',
          'Total installed power capacity stood at ~552 GW (reported in the 9 August release and 13 August backgrounder), with non-fossil share above 54%.',
        ],
        examAngle:
          'Milestone pair: 300.50 GW non-fossil (60.1% of the 500 GW 2030 goal as of 31 Jul 2026; reached 318.48 GW by 30 Nov 2026 — 309.70 GW RE + ~8.78 GW nuclear); total capacity ~552 GW.',
        trap:
          'The 500 GW target is for non-fossil capacity by 2030 — not total capacity and not just solar.',
        sourceLabel: 'PIB · 9 & 13 Aug 2026',
      },
      {
        id: 'pib-aug-mpms',
        date: '2026-08-21',
        dateLabel: '21 Aug 2026',
        title: 'Mobile Phone Manufacturing Scheme notified with ₹62,500 crore outlay',
        ministry: 'Ministry of Electronics & Information Technology',
        category: 'Industry & Trade',
        headline:
          'MeitY notified the Mobile Phone Manufacturing Scheme (MPMS) on 21 August 2026 with a ₹62,500 crore outlay to succeed the electronics PLI scheme.',
        keyPoints: [
          'Approved by the Union Cabinet on 15 July 2026 and notified on 21 August 2026.',
          'Outlay: ₹62,500 crore; successor to the electronics PLI scheme for mobile phones.',
          'Anchors the electronics manufacturing push alongside Semicon 2.0 and the ECMS (Electronics Components Manufacturing Scheme).',
        ],
        examAngle:
          'Scheme succession: Mobile Phone Manufacturing Scheme (MPMS) = ₹62,500 crore, MeitY, notified 21 Aug 2026; successor to mobile PLI.',
        trap:
          'MPMS is not a semiconductor fab scheme; it targets mobile-phone manufacturing and exports.',
        sourceLabel: 'PIB · 21 Aug 2026',
      },
      {
        id: 'pib-aug-rrb-profit',
        date: '2026-08-25',
        dateLabel: '25 Aug 2026',
        title: 'Regional Rural Banks post record ₹10,176 crore net profit in FY26',
        ministry: 'Department of Financial Services, Ministry of Finance',
        category: 'Banking & Markets',
        headline:
          'A performance review chaired by the Secretary, DFS, recorded an all-time high consolidated net profit of ₹10,176 crore for Regional Rural Banks in FY 2025-26, up from ₹6,820 crore in FY 2024-25.',
        keyPoints: [
          'RRB consolidated net profit FY26: ₹10,176 crore (record) vs ₹6,820 crore in FY25.',
          'Post the “One State, One RRB” consolidation effective 1 May 2025, India has 28 RRBs.',
          'Capital structure of RRBs (RRB Act, 1976): Centre 50%, Sponsor Bank 35%, State government 15%.',
        ],
        examAngle:
          'Banking awareness link: RRBs = 28 after 2025 consolidation; RRB Act 1976; 50:35:15 equity (Centre:Sponsor Bank:State); record ₹10,176 crore FY26 profit.',
        trap:
          '₹10,176 crore is RRB net profit for FY26, not PSB profit; do not confuse with RBI’s ₹2,86,588 crore surplus transfer.',
        sourceLabel: 'PIB · 25 Aug 2026',
      },
      {
        id: 'pib-aug-eshram',
        date: '2026-08-25',
        dateLabel: '25 Aug 2026',
        title: 'e-Shram portal completes five years with 31.89 crore workers',
        ministry: 'Ministry of Labour & Employment',
        category: 'Schemes & Welfare',
        headline:
          'The e-Shram portal completed five years on 26 August 2026 with 31.89 crore registered unorganised workers (as of 18 August 2026) — India’s first Aadhaar-authenticated National Database of Unorganised Workers (NDUW).',
        keyPoints: [
          'Launched 26 August 2021; five years completed on 26 August 2026.',
          '31.89 crore unorganised workers registered on the portal (as of 18 August 2026).',
          'Functions as the National Database of Unorganised Workers (NDUW) with Aadhaar authentication and a 12-digit UAN.',
        ],
        examAngle:
          'One-liner: e-Shram = MoLE, launched Aug 2021, NDUW, 31.89 crore registrations by Aug 2026.',
        trap:
          'e-Shram is for unorganised workers and is not the EPFO/ESIC payroll database for formal employees.',
        sourceLabel: 'PIB · 25 Aug 2026',
      },
      {
        id: 'pib-aug-sarnath-unesco',
        date: '2026-08-26',
        dateLabel: '26 Aug 2026',
        title: 'Sarnath inscribed as India’s 45th UNESCO World Heritage Site',
        ministry: 'Ministry of Culture / ASI',
        category: 'Culture & Heritage',
        headline:
          'The Ancient Buddhist Site of Sarnath, Varanasi (Uttar Pradesh) was inscribed on the UNESCO World Heritage List on 25 July 2026 at the 48th World Heritage Committee session in Busan, South Korea.',
        keyPoints: [
          'India’s 45th UNESCO World Heritage Site; PIB announced the milestone on 26 August 2026.',
          'Sarnath is where Gautama Buddha delivered his first sermon (Dhammachakkappavattana) after enlightenment.',
          'The 48th session of the World Heritage Committee was held in Busan, South Korea.',
        ],
        examAngle:
          'Static + current: Sarnath (Varanasi, UP) = 45th Indian WHS; 48th WHC session = Busan; site linked to Buddha’s first sermon.',
        trap:
          'UNESCO sequence: 42nd Hoysala Temples (2023) → 43rd Moidams (2024) → 44th Maratha Military Landscapes of India (2025) → 45th Sarnath (2026).',
        sourceLabel: 'PIB · 26 Aug 2026',
      },
      {
        id: 'pib-aug-pmjdy-12',
        date: '2026-08-27',
        dateLabel: '27 Aug 2026',
        title: 'PMJDY at 12 years: 59.09 crore accounts, ₹3.17 lakh crore deposits',
        ministry: 'Department of Financial Services, Ministry of Finance',
        category: 'Banking & Markets',
        headline:
          'The Pradhan Mantri Jan Dhan Yojana completed 12 years on 28 August 2026 (DFS press release 27 August; snapshot as of 19 August 2026) with 59.09 crore accounts, ₹3.17 lakh crore in deposits and 41.29 crore RuPay cards.',
        keyPoints: [
          'Launched 28 August 2014 as the National Mission for Financial Inclusion under DFS, Ministry of Finance.',
          '12-year milestone (as of 19 Aug 2026): 59.09 crore accounts, ₹3.17 lakh crore deposits, 41.29 crore RuPay cards.',
          'Core pillars: universal banking access, RuPay card, overdraft facility after satisfactory operation, and DBT routing.',
        ],
        examAngle:
          'Financial-inclusion numbers: PMJDY launched 28 Aug 2014; 59.09 crore accounts; ₹3.17 lakh crore deposits; 41.29 crore RuPay cards.',
        trap:
          'PMJDY was launched in 2014 (not 2015) and is run by DFS, Ministry of Finance — not by RBI directly.',
        sourceLabel: 'PIB · 27–28 Aug 2026',
      },
      {
        id: 'pib-aug-pmfby-decade',
        date: '2026-08-29',
        dateLabel: '29 Aug 2026',
        title: 'PMFBY completes a decade: 92.46 crore applications, ₹2.06 lakh crore paid',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        category: 'Schemes & Welfare',
        headline:
          'A PIB backgrounder on 29 August 2026 recorded that from Kharif 2016 to Rabi 2025-26, over 92.46 crore farmer applications were insured under PMFBY and over 26.33 crore farmer applications were paid claims exceeding ₹2.06 lakh crore.',
        keyPoints: [
          'PMFBY launched in 2016; coverage from Kharif 2016 to Rabi 2025-26: 92.46 crore applications insured.',
          'Claims paid to over 26.33 crore farmer applications exceeded ₹2.06 lakh crore.',
          'Farmer premium caps: 2% Kharif, 1.5% Rabi (foodgrain & oilseed crops), 5% annual commercial/horticultural crops.',
        ],
        examAngle:
          'Scheme-decade numbers + premium rates: 2% Kharif, 1.5% Rabi, 5% commercial; 92.46 crore applications; ₹2.06 lakh crore claims.',
        trap:
          'The farmer pays 2% for Kharif and 1.5% for Rabi — not the reverse; the balance premium is subsidised by Centre and States.',
        sourceLabel: 'PIB · 29 Aug 2026',
      },
      {
        id: 'pib-aug-q1-gdp',
        date: '2026-08-31',
        dateLabel: '31 Aug 2026',
        title: 'Q1 FY27 GDP grows 7.8% under the 2022-23 base series',
        ministry: 'Ministry of Statistics & Programme Implementation (MoSPI)',
        category: 'Economy & Finance',
        headline:
          'Real GDP grew 7.8% in Q1 FY 2026-27 to ₹81.36 lakh crore (from 6.9% a year ago) under the revised 2022-23 base series, while nominal GDP rose 10.3% to ₹88.27 lakh crore; investment surged 11.9%.',
        keyPoints: [
          'Real GDP growth Q1 FY27: 7.8% (₹81.36 lakh crore) vs 6.9% in Q1 FY26 (constant 2022-23 prices).',
          'Nominal GDP growth: 10.3% to ₹88.27 lakh crore.',
          'Gross fixed capital formation/investment growth: 11.9%; MoSPI released the print on 31 August 2026.',
        ],
        examAngle:
          'Headline macro numbers: Q1 FY27 real GDP 7.8%, nominal 10.3%, investment 11.9%; Q2 FY27 followed at 7.9% real.',
        trap:
          '7.8% is Q1 FY27 real growth; 7.9% is Q2 FY27; do not swap the quarters or quote nominal as real.',
        sourceLabel: 'PIB · 31 Aug 2026',
      },
    ],
  },
  {
    id: 'sep-2026',
    month: 'Sep 2026',
    label: 'September 2026',
    shortLabel: 'Sep',
    windowLabel: '1–30 Sep 2026',
    status: 'verified',
    verifiedAsOf: '27 Dec 2026',
    summary:
      'September pivoted from diplomacy (SCO Bishkek, 18th BRICS Summit in New Delhi) to hard economics: August CPI at 4.82% with WPI at 9.92%, CGTMSE-on-TReDS, H2 borrowing, Rabi MSP 2027-28, and Green Energy Corridor Phase-III.',
    sourceLabel: 'pib.gov.in · MoSPI · CCEA releases',
    items: [
      {
        id: 'pib-sep-sco-bishkek',
        date: '2026-09-01',
        dateLabel: '1 Sep 2026',
        title: '26th SCO Summit adopts Bishkek Declaration on 25th anniversary',
        ministry: 'Ministry of External Affairs',
        category: 'International',
        headline:
          'The 26th Meeting of the SCO Council of Heads of State was held in Bishkek, Kyrgyz Republic, on 31 August–1 September 2026, adopting the Bishkek Declaration as the grouping marked 25 years.',
        keyPoints: [
          'Venue: Bishkek, Kyrgyz Republic; the 25th anniversary of the Shanghai Cooperation Organisation.',
          '28 documents adopted, including the Bishkek Declaration.',
          'English was added as an official and working language, and the SCO chairmanship passed to Pakistan.',
        ],
        examAngle:
          'Summit matching: 26th SCO → Bishkek (Kyrgyzstan); Bishkek Declaration; English as an official and working language; next chair Pakistan.',
        trap:
          'The 26th SCO Heads of State summit was in Bishkek 2026 — do not mix it with the 2025 Tianjin summit hosted by China.',
        sourceLabel: 'PIB · 1 Sep 2026',
      },
      {
        id: 'pib-sep-eos-05',
        date: '2026-09-04',
        dateLabel: '4 Sep 2026',
        title: 'GSLV-F17 launches EOS-05, first Indian imaging satellite in geosynchronous orbit',
        ministry: 'Department of Space / ISRO',
        category: 'Science & Tech',
        headline:
          'ISRO’s GSLV-F17 launched EOS-05 on 4 September 2026 — described by the Prime Minister as India’s first-ever imaging satellite from geosynchronous orbit.',
        keyPoints: [
          'Launch vehicle: GSLV-F17; satellite: EOS-05 (GISAT-1A).',
          'First Indian imaging satellite placed in geosynchronous orbit.',
          'Strengthens real-time monitoring of cyclones, floods, forest fires, weather, agriculture and forestry.',
        ],
        examAngle:
          'Launch–payload matching: GSLV-F17 → EOS-05 (geosynchronous imaging); later GSLV-F18 → NVS-03 (NavIC, 30 Oct 2026).',
        trap:
          'EOS-05 is an imaging satellite, not a NavIC navigation satellite; NVS-03 is the NavIC payload.',
        sourceLabel: 'PIB · 4 Sep 2026',
      },
      {
        id: 'pib-sep-brics-delhi',
        date: '2026-09-12',
        dateLabel: '12–13 Sep 2026',
        title: '18th BRICS Summit in New Delhi adopts 140-paragraph declaration',
        ministry: 'Ministry of External Affairs',
        category: 'International',
        headline:
          'BRICS leaders adopted the 140-paragraph New Delhi Declaration at the 18th BRICS Summit in New Delhi on 12–13 September 2026 under the theme “Building for Resilience, Innovation, Cooperation and Sustainability”.',
        keyPoints: [
          '18th BRICS Summit held in New Delhi, India, on 12–13 September 2026 (India’s BRICS chairship).',
          'Theme: “Building for Resilience, Innovation, Cooperation and Sustainability”.',
          'New Delhi Declaration runs to 140 paragraphs; 2026 marked 20 years of BRICS.',
        ],
        examAngle:
          'Host–theme–declaration: 18th BRICS = New Delhi, 20 years, 140-paragraph New Delhi Declaration; contrast 2025 Rio summit.',
        trap:
          'The New Delhi Declaration belongs to the 18th BRICS Summit (Sep 2026), not to the BRICS Foreign Ministers’ meeting.',
        sourceLabel: 'PIB · 12 Sep 2026',
      },
      {
        id: 'pib-sep-cpi-wpi',
        date: '2026-09-14',
        dateLabel: '14 Sep 2026',
        title: 'August CPI inflation 4.82%, WPI climbs to 9.92%',
        ministry: 'MoSPI / Office of the Economic Adviser (DPIIT)',
        category: 'Economy & Finance',
        headline:
          'Retail inflation (CPI) rose to 4.82% in August 2026 from 4.45% in July, while wholesale inflation (WPI) climbed to 9.92%, PIB data showed on 14 September 2026.',
        keyPoints: [
          'CPI inflation August 2026: 4.82% (July 2026: 4.45%), within the RBI’s 4% ± 2% tolerance band (base 2024=100).',
          'WPI inflation August 2026: 9.92% (base 2022–23=100).',
          'CPI is compiled by NSO (MoSPI); WPI by the Office of the Economic Adviser, DPIIT.',
        ],
        examAngle:
          'Direction check: CPI 4.45% → 4.82%; WPI at 9.92%; then Sept CPI 5.54%, Oct CPI 6.09%, and Nov CPI 6.17% (prov., 14 Dec 2026 — 2nd straight month above the band).',
        trap:
          'CPI and WPI are compiled by different agencies; do not swap 4.82% (CPI) with 9.92% (WPI).',
        sourceLabel: 'PIB · 14 Sep 2026',
      },
      {
        id: 'pib-sep-ddu-gky-2',
        date: '2026-09-19',
        dateLabel: '19 Sep 2026',
        title: 'DDU-GKY 2.0 starts training in 14 States/UTs from October 2026',
        ministry: 'Ministry of Rural Development',
        category: 'Schemes & Welfare',
        headline:
          'The Ministry of Rural Development rolled out DDU-GKY 2.0 from October 2026 in 14 States/UTs (13 States + Puducherry), beginning with 1,164 batches covering 34,920 youth and targeting 3,57,112 rural youth trained by 31 December 2027.',
        keyPoints: [
          'DDU-GKY 2.0 rollout from October 2026; 14 States/UTs (13 States + Puducherry); first tranche of 1,164 batches and 34,920 youth.',
          'Target: 3,57,112 rural youth trained by 31 December 2027.',
          'DDU-GKY completed 12 years in September 2026 with 18.47 lakh youth trained and 12.43 lakh placed.',
        ],
        examAngle:
          'Scheme update + legacy numbers: DDU-GKY (rural youth placement, MoRD) → DDU-GKY 2.0; 18.47 lakh trained; 12.43 lakh placed.',
        trap:
          'DDU-GKY is a placement-linked rural skilling scheme under MoRD — not PMKVY (which sits under the Skill Development Ministry).',
        sourceLabel: 'PIB · 19 & 24 Sep 2026',
      },
      {
        id: 'pib-sep-project-rhino',
        date: '2026-09-22',
        dateLabel: '22 Sep 2026',
        title: 'Project Rhino launched on World Rhino Day',
        ministry: 'Ministry of Environment, Forest & Climate Change',
        category: 'Environment & Ecology',
        headline:
          'On World Rhino Day (22 September 2026) the Prime Minister shared the initiation of Project Rhino, giving rhino range States financial and technical support for protection, habitat management, genetic improvement and population studies.',
        keyPoints: [
          'Announced on World Rhino Day, 22 September 2026.',
          'Support to rhino range States across protection, habitat management, genetic improvement and population estimation.',
          'India’s major rhino range States: Assam (~80% of global greater one-horned rhino population — Kaziranga, Manas, Orang), West Bengal (Jaldapara/Gorumara), Uttar Pradesh (Dudhwa) and Bihar.',
        ],
        examAngle:
          'Species-project mapping: Project Rhino (2026) vs Project Tiger (1973), Project Elephant (1992), Project Cheetah (2022), Project Dolphin (2020).',
        trap:
          'Project Rhino is a support umbrella for range States, not a single new national park or a reintroduction programme.',
        sourceLabel: 'PIB · 22 Sep 2026',
      },
      {
        id: 'pib-sep-cgtmse-treds',
        date: '2026-09-25',
        dateLabel: '25 Sep 2026',
        title: 'CGTMSE guarantee cover goes live on TReDS with 75% cover',
        ministry: 'Ministry of MSME / CGTMSE',
        category: 'Banking & Markets',
        headline:
          'CGTMSE credit guarantee cover became available on three RBI-authorised TReDS platforms — M1xchange, RXIL and DTX (KredX) (Invoicemart is the fourth active platform in late 2026 after C2treds surrendered its CoA on 30 Oct 2026) — on 25 September 2026, with 75% cover of the amount in default for MSE-to-MSE invoice discounting.',
        keyPoints: [
          'Covers MSE-to-MSE invoice discounting (both buyer and seller must be MSEs; revolving caps ₹10 crore buyer / ₹2 crore seller) on three TReDS platforms: M1xchange, RXIL and DTX (KredX).',
          'Guarantee cover: 75% of the amount in default.',
          'Introduced under a Special Provision announced in the Union Budget 2026-27.',
        ],
        examAngle:
          'Institutional chain: TReDS (four active RBI-authorised platforms as of Dec 2026; five were operational on 25 Sep 2026 before C2treds’s 30 Oct 2026 exit) + CGTMSE (credit guarantee) + 75% cover of amount in default for MSE-to-MSE discounting.',
        trap:
          'CGTMSE does not lend to MSEs; it guarantees credit, and the guarantee now additionally covers TReDS invoice discounting.',
        sourceLabel: 'PIB · 25 Sep 2026',
      },
      {
        id: 'pib-sep-h2-borrowing',
        date: '2026-09-25',
        dateLabel: '25 Sep 2026',
        title: 'Centre lowers full-year dated borrowing to ₹15,99,506 crore',
        ministry: 'Ministry of Finance / RBI',
        category: 'Economy & Finance',
        headline:
          'The Government said on 25 September 2026 it will borrow ₹7,86,000 crore through dated securities in H2 FY27, keeping full-year dated borrowing at ₹15,99,506 crore (~₹16.00 lakh crore, lower than BE ₹17.20 lakh crore following earlier G-Sec switches); H2 includes ₹15,000 crore of Sovereign Green Bonds.',
        keyPoints: [
          'H2 FY27 (Oct 2026–Mar 2027) dated borrowing: ₹7,86,000 crore (23 weekly auctions).',
          'Full-year FY27 dated borrowing revised lower to ₹15,99,506 crore (~₹16.00 lakh crore rounded, down from BE ₹17,20,000 crore).',
          '₹15,000 crore of Sovereign Green Bonds included in the H2 issuance plan.',
        ],
        examAngle:
          'Fiscal-market link: H2 borrowing ₹7.86 lakh crore; full-year ₹15,99,506 crore (~₹16.00 lakh crore); SGrB component ₹15,000 crore.',
        trap:
          '₹7.86 lakh crore is only the H2 dated borrowing; the full-year figure is ₹15,99,506 crore (~₹16.00 lakh crore rounded).',
        sourceLabel: 'PIB · 25 Sep 2026',
      },
      {
        id: 'pib-sep-pm-rkvy',
        date: '2026-09-29',
        dateLabel: '29 Sep 2026',
        title: 'PM-RKVY sanctions ₹1,281 crore to 10 States; Khet Bachao Abhiyan from 22 October',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        category: 'Schemes & Welfare',
        headline:
          'PM-RKVY sanctioned ₹1,281 crore (>₹1,200 crore) to 10 States, and a nationwide 40-day Khet Bachao Abhiyan was announced for 22 October–30 November 2026 to promote soil-health-card-based balanced fertiliser use.',
        keyPoints: [
          'PM-RKVY (PM Rashtriya Krishi Vikas Yojana) sanctioned ₹1,281 crore to 10 States.',
          'Khet Bachao Abhiyan Rabi 2026: 22 October–30 November 2026 (40-day campaign; followed an initial June 2026 ICAR phase).',
          'Announced at the National Agriculture Conference – Rabi Campaign 2026.',
        ],
        examAngle:
          'Scheme consolidation: PM-RKVY merged the former RKVY and other agri-development schemes (Oct 2024 alongside Krishonnati Yojana); ₹1,281 crore to 10 States in Sep 2026.',
        trap:
          'PM-RKVY is a State-facing agriculture development umbrella; Khet Bachao Abhiyan is a 40-day soil-health campaign, not a new scheme.',
        sourceLabel: 'PIB · 29 Sep & 2 Nov 2026',
      },
      {
        id: 'pib-sep-rabi-msp',
        date: '2026-09-30',
        dateLabel: '30 Sep 2026',
        title: 'CCEA approves Rabi MSP 2027-28; safflower gets highest ₹675 hike',
        ministry: 'Ministry of Agriculture & Farmers Welfare / CCEA',
        category: 'Economy & Finance',
        headline:
          'The CCEA approved Rabi MSPs for marketing season 2027-28 on 30 September 2026: wheat ₹2,610/quintal (+₹25), safflower ₹7,215 (+₹675), rapeseed & mustard ₹6,613 (+₹413).',
        keyPoints: [
          'MSP 2027-28 (₹/quintal): wheat 2,610; barley 2,286; gram 5,958; lentil (masur) 7,390; rapeseed & mustard 6,613; safflower 7,215.',
          'Highest absolute increase: safflower (+₹675/quintal); smallest: wheat (+₹25/quintal).',
          'MSP is fixed at least 1.5 times the all-India weighted average cost of production under the 2018-19 Budget norm.',
        ],
        examAngle:
          'Very high-yield number set: wheat ₹2,610, safflower ₹7,215, mustard ₹6,613; safflower largest hike; wheat smallest hike.',
        trap:
          'Wheat MSP was raised only ₹25 — the lowest hike — while safflower got the largest absolute hike; do not assume wheat led.',
        sourceLabel: 'PIB · PRID 2316941 / 2316956',
      },
      {
        id: 'pib-sep-gec-3',
        date: '2026-09-30',
        dateLabel: '30 Sep 2026',
        title: 'Cabinet approves Green Energy Corridor Phase-III with 50 GWh storage',
        ministry: 'Ministry of New & Renewable Energy (MNRE)',
        category: 'Environment & Ecology',
        headline:
          'The Union Cabinet approved Green Energy Corridor Phase-III on 30 September 2026 with a total outlay of ₹1,86,405 crore (₹54,082 crore central financial assistance) for 135 GW renewable-energy evacuation and 50 GWh battery storage.',
        keyPoints: [
          'Total outlay: ₹1,86,405 crore; Central Financial Assistance: ₹54,082 crore.',
          'Targets intra-state transmission for evacuating up to 135 GW of renewable energy and 50 GWh of battery energy storage (target FY 2032–33).',
          'GEC-I covered inter-state and intra-state transmission, whereas GEC-II (7 States, 20 GW) was approved specifically as an intra-state (InSTS) scheme (separate 13 GW Ladakh ISTS extension added later).',
        ],
        examAngle:
          'Number-limit set: GEC-III = ₹1,86,405 crore total, ₹54,082 crore CFA, 135 GW RE evacuation, 50 GWh BESS.',
        trap:
          '₹1,86,405 crore is the total scheme outlay; ₹54,082 crore is only the Central Financial Assistance.',
        sourceLabel: 'PIB · PRID 2316950',
      },
    ],
  },
  {
    id: 'oct-2026',
    month: 'Oct 2026',
    label: 'October 2026',
    shortLabel: 'Oct',
    windowLabel: '1–31 Oct 2026',
    status: 'verified',
    verifiedAsOf: '27 Dec 2026',
    summary:
      'October delivered the 57th GST Council package, the IDBI Bank strategic sale, two new Ramsar sites taking India to 103 (Sukhna & Sauj Jheel), NPPA’s 30% trade-margin cap on cancer drugs, the EPFO wage-ceiling hike and a new banking-reform committee.',
    sourceLabel: 'pib.gov.in · GST Council · CCEA · DPIIT',
    items: [
      {
        id: 'pib-oct-e-drive',
        date: '2026-10-01',
        dateLabel: '1 Oct 2026',
        title: 'PM E-DRIVE outlay raised to ₹11,900 crore, runs to March 2028',
        ministry: 'Ministry of Heavy Industries',
        category: 'Schemes & Welfare',
        headline:
          'PIB confirmed on 1 October 2026 that PM E-DRIVE now has an outlay of ₹11,900 crore (enhanced from ₹10,900 crore) and runs up to 31 March 2028.',
        keyPoints: [
          'Scheme outlay: ₹11,900 crore (enhancement notified via S.O. 4424(E), 10 Aug 2026); extended tenure to 31 March 2028.',
          'Covers e-2Ws, e-3Ws, e-ambulances, e-trucks, e-buses and public charging stations.',
          'Nodal ministry: Heavy Industries; succeeded interim EMPS 2024 / FAME-II.',
        ],
        examAngle:
          'Compare old and new: PM E-DRIVE outlay raised from ₹10,900 crore to ₹11,900 crore; tenure to 31 March 2028.',
        trap:
          '₹11,900 crore is the enhanced PM E-DRIVE envelope; do not confuse it with the ₹19,744 crore National Green Hydrogen Mission.',
        sourceLabel: 'PIB · 1 Oct 2026',
      },
      {
        id: 'pib-oct-gst-council',
        date: '2026-10-08',
        dateLabel: '8 Oct 2026',
        title: '57th GST Council eases arrest, prosecution and penalty provisions',
        ministry: 'Ministry of Finance / GST Council',
        category: 'Economy & Finance',
        headline:
          'The 57th GST Council meeting on 8 October 2026 recommended removing arrest provisions (omitting Section 69), raising the prosecution threshold to ₹5 crore (from ₹2 crore general / ₹1 crore fake invoices under s.132(1)(b)), and cutting the general penalty from ₹25,000 to ₹10,000.',
        keyPoints: [
          'Recommended removing arrest provisions (omitting Section 69) and raising the prosecution threshold (Section 132) to ₹5 crore (up from ₹2 crore general / ₹1 crore fake invoices under s.132(1)(b) post-Finance Act 2023).',
          'Recommended reducing the general penalty (Section 125) from ₹25,000 to ₹10,000.',
          'Wider input tax credit (ITC), smoother refunds and simplified registration norms were also recommended.',
          'Statutory changes (Secs 69, 132, 125) require parliamentary/state legislative amendments — the CGST, IGST and UTGST (Amendment) Bills, 2026 were introduced on 21 Dec 2026 and PASSED by the Lok Sabha on 24 Dec 2026 (proposed eff. 1 Apr 2027 for CGST/UTGST, 1 Jan 2027 for IGST); interim CBIC instructions (02/2026-GST) restricted field arrests.',
        ],
        examAngle:
          'Council + numbers: 57th GST Council (Oct 2026) — recommended Sec 69 omitted, Sec 132 prosecution ₹2 cr general / ₹1 cr fake invoices → ₹5 cr, Sec 125 general penalty ₹25,000 → ₹10,000.',
        trap:
          'Passed by Lok Sabha on 24 Dec 2026, but pending Rajya Sabha and Presidential assent — NOT yet law as of 27 Dec 2026 (CGST/UTGST eff. 1 Apr 2027; IGST eff. 1 Jan 2027).',
        sourceLabel: 'PIB · PRID 2320934',
      },
      {
        id: 'pib-oct-pmssy-nsap',
        date: '2026-10-14',
        dateLabel: '14 Oct 2026',
        title: 'NSAP renamed PM Samajik Sahayata Yojana, continued with ₹53,428 crore',
        ministry: 'Ministry of Rural Development',
        category: 'Schemes & Welfare',
        headline:
          'The Union Cabinet on 14 October 2026 renamed the National Social Assistance Programme (NSAP) as Pradhan Mantri Samajik Sahayata Yojana and continued it for 2026-27 to 2030-31 with a ₹53,428 crore outlay.',
        keyPoints: [
          'NSAP is now PM Samajik Sahayata Yojana; outlay ₹53,428 crore for 2026-27 to 2030-31.',
          'Disability pension norms eased: benchmark lowered from 80% to 40%, minimum age removed (from birth), central assistance revised (₹375/mo 0–79, ₹625/mo 80+).',
          'Renamed sub-schemes: IGNOAPS → PM Vridhavastha Pension Yojana, IGNWPS → PM Vidhawa Pension Yojana, IGNDPS → PM Divyangjan Pension Yojana, NFBS → PM Parivar Labh Yojana. The 5th component, Annapurna Scheme, retained its name.',
        ],
        examAngle:
          'Name-change question: NSAP → PM Samajik Sahayata Yojana; ₹53,428 crore; Ministry of Rural Development; 2026-31.',
        trap:
          'The scheme was renamed, not merged into PM-KISAN or PM-JAY; the old NSAP name is now outdated.',
        sourceLabel: 'PIB · PRID 2323266',
      },
      {
        id: 'pib-oct-idbi-fairfax',
        date: '2026-10-14',
        dateLabel: '14 Oct 2026',
        title: 'CCEA approves Fairfax unit as IDBI Bank strategic buyer for ₹52,878 crore',
        ministry: 'Department of Investment & Public Asset Management (DIPAM) / Ministry of Finance',
        category: 'Banking & Markets',
        headline:
          'The CCEA approved 10955230 Canada Inc., a Fairfax Financial Holdings unit, as the strategic buyer of 60.72% of IDBI Bank for ₹52,878.08 crore on 14 October 2026.',
        keyPoints: [
          'Buyer: 10955230 Canada Inc. (Fairfax Financial Holdings unit); stake: 60.72% (GoI 30.48% + LIC 30.24%).',
          'Consideration: ₹52,878.08 crore — India’s first strategic privatisation of a bank.',
          'Residual government holding after the sale: GoI about 15% and LIC about 19%, with management control transferring (subject to RBI “fit and proper” approval; RBI had already reclassified IDBI as a private sector bank for regulatory purposes on 21 Jan 2019).',
        ],
        examAngle:
          'Deal card: IDBI Bank strategic sale → Fairfax unit; 60.72% for ₹52,878 crore; GoI+LIC stake; first bank privatisation.',
        trap:
          'The buyer is a Fairfax Financial Holdings subsidiary (Canada), not a domestic bank; the 60.72% is the GoI+LIC stake sold together.',
        sourceLabel: 'PIB · PRID 2323318',
      },
      {
        id: 'pib-oct-ramsar-103',
        date: '2026-10-15',
        dateLabel: '15 Oct 2026',
        title: 'Sukhna Wetland and Sauj Jheel take India’s Ramsar tally to 103',
        ministry: 'Ministry of Environment, Forest & Climate Change',
        category: 'Environment & Ecology',
        headline:
          'India’s Ramsar tally reached 103 on 15 October 2026 with the designation of Sukhna Wetland (Chandigarh) and Sauj Jheel (Uttar Pradesh), taking the total wetland area above 13.87 lakh hectares.',
        keyPoints: [
          'New sites: Sukhna Wetland (Chandigarh) and Sauj Jheel (Uttar Pradesh).',
          'India: 103 Ramsar Sites, over 13.87 lakh hectares — largest network in Asia and third-largest globally.',
          'Tamil Nadu leads the state tally with 20 sites; Sundarban Wetland (4,230 sq km, West Bengal) is the largest Ramsar site in India.',
        ],
        examAngle:
          'Ramsar number set: 103 sites; Sukhna + Sauj Jheel the latest; TN 20; India #1 Asia, #3 world.',
        trap:
          'Sukhna is in Chandigarh (UT), Sauj Jheel in Uttar Pradesh; both entered in October 2026, not on World Wetlands Day.',
        sourceLabel: 'PIB · PRID 2324120',
      },
      {
        id: 'pib-oct-nppa-cancer',
        date: '2026-10-17',
        dateLabel: '17 Oct 2026',
        title: 'NPPA caps trade margin on 137 anti-cancer drugs at 30%',
        ministry: 'Ministry of Chemicals & Fertilizers / NPPA',
        category: 'Governance & Polity',
        headline:
          'NPPA’s gazette notification of 17 October 2026 capped the trade margin on 137 non-scheduled anti-cancer drugs at 30% of MRP under Paragraph 19 of the DPCO, 2013, effective 9 November 2026.',
        keyPoints: [
          '137 non-scheduled anti-cancer drugs brought under a 30% trade-margin cap (on MRP excluding GST; S.O. 5690(E), 17 Oct 2026).',
          'Legal basis: Paragraph 19 of the Drugs (Prices Control) Order, 2013; NPPA issued the notification on 17 October 2026.',
          'Revised prices apply from 9 November 2026; post-implementation PIB estimates put annual patient savings at over ₹3,500 crore (~₹3,540.38 crore across 121 drugs / 1,364 formulations reported so far, revised up from initial ₹2,500 crore estimate).',
        ],
        examAngle:
          'Regulator + instrument: NPPA (under DPCO 2013, Para 19) caps trade margin; 137 anti-cancer drugs; 30%; effective 9 Nov 2026.',
        trap:
          'This is a trade-margin cap on non-scheduled anti-cancer drugs, not a price-control ceiling on the scheduled list under the NLEM.',
        sourceLabel: 'PIB · 17 Oct 2026',
      },
      {
        id: 'pib-oct-udan-10',
        date: '2026-10-20',
        dateLabel: '20 Oct 2026',
        title: 'UDAN completes 10 years: 687 routes, 95 aerodromes, 1.72 crore passengers',
        ministry: 'Ministry of Civil Aviation',
        category: 'Governance & Polity',
        headline:
          'UDAN (Ude Desh ka Aam Nagrik), launched on 21 October 2016, completed ten years with 687 routes, 95 aerodromes, 3.68 lakh flights and 1.72 crore passengers.',
        keyPoints: [
          'Launched 21 October 2016; 10-year scorecard: 687 routes, 95 aerodromes, 3.68 lakh flights, 1.72 crore passengers.',
          'The scheme triggered the revival of unserved and underserved airports/airstrips through Viability Gap Funding.',
          'It is now succeeded by Modified UDAN (Viksit UDAN) launched on 4 July 2026.',
        ],
        examAngle:
          'Anniversary number set: UDAN 2016 → 10 years in 2026; 687 routes/95 aerodromes/1.72 crore passengers; successor Modified UDAN.',
        trap:
          'UDAN was launched on 21 October 2016 — not 2015 — and its 2026 successor is Modified UDAN / Viksit UDAN (“UDAN 2.0” / RCS 2.0 referred only to the 2nd bidding round in 2018).',
        sourceLabel: 'PIB · 20 Oct 2026',
      },
      {
        id: 'pib-oct-pm-vgsy',
        date: '2026-10-28',
        dateLabel: '28 Oct 2026',
        title: 'Cabinet approves PM Viksit Gram Swaraj Yojana with ₹7,395.55 crore',
        ministry: 'Ministry of Panchayati Raj',
        category: 'Schemes & Welfare',
        headline:
          'The Union Cabinet approved the Pradhan Mantri Viksit Gram Swaraj Yojana (PM-VGSY) on 28 October 2026 — a ₹7,395.55 crore Centrally Sponsored Scheme for panchayats during 2026-27 to 2030-31.',
        keyPoints: [
          'Outlay: ₹7,395.55 crore (Central ₹4,869.48 Cr + State ₹2,526.07 Cr) for 2026-27 to 2030-31, matching the 16th Finance Commission cycle.',
          'Centrally Sponsored Scheme under the Ministry of Panchayati Raj (succeeds revamped RGSA).',
          'Targets strengthening gram panchayat governance, planning and service delivery.',
        ],
        examAngle:
          'New-scheme card: PM-VGSY = ₹7,395.55 crore, Ministry of Panchayati Raj, CSS, 2026-31 (16th FC cycle).',
        trap:
          'PM-VGSY is a Panchayati Raj scheme; do not confuse it with PM-DevINE 2.0 (North East) or PM Samajik Sahayata Yojana (rural development).',
        sourceLabel: 'PIB · 28 Oct 2026',
      },
      {
        id: 'pib-oct-pm-kisan-24',
        date: '2026-10-30',
        dateLabel: '30 Oct 2026',
        title: 'PM-KISAN 24th instalment: ₹18,690 crore to 9.34 crore farmers',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        category: 'Schemes & Welfare',
        headline:
          'The 24th PM-KISAN instalment — about ₹18,690 crore to over 9.34 crore farmers — was released on 30 October 2026 from Banaskantha, Gujarat, taking cumulative transfers past ₹4.64 lakh crore.',
        keyPoints: [
          '24th instalment: ₹18,690 crore; beneficiaries: over 9.34 crore farmers; released from Banaskantha, Gujarat.',
          'Cumulative transfers under PM-KISAN: over ₹4.64 lakh crore.',
          'Scheme gives ₹6,000 per year in three ₹2,000 instalments to eligible landholding farmers.',
        ],
        examAngle:
          'Instalment tracker: 24th instalment ₹18,690 crore / 9.34 crore farmers; cumulative >₹4.64 lakh crore; ₹6,000 in 3 instalments.',
        trap:
          'PM-KISAN is a direct income support (₹6,000/year) — not a crop insurance (PMFBY) or input-subsidy scheme.',
        sourceLabel: 'PIB · 30 Oct 2026',
      },
      {
        id: 'pib-oct-hlc-banking',
        date: '2026-10-30',
        dateLabel: '30 Oct 2026',
        title: 'High Level Committee on Banking for Viksit Bharat constituted under Suresh N. Patel',
        ministry: 'Ministry of Finance',
        category: 'Banking & Markets',
        headline:
          'The Government constituted the High Level Committee on Banking for Viksit Bharat on 30 October 2026, chaired by former Central Vigilance Commissioner Suresh N. Patel.',
        keyPoints: [
          'Committee: High Level Committee on Banking for Viksit Bharat; constituted 30 October 2026.',
          'Chair: former CVC Suresh N. Patel.',
          'Mandate (6-month tenure): roadmap covering global competitiveness/prudential norms, regulatory & legal frameworks (incl. RRBs & cooperative banks), long-term & cost of capital, AI/digital innovation & cybersecurity, talent, and PSL/Lead Bank credit delivery.',
        ],
        examAngle:
          'Committee-chair matching: HLC on Banking for Viksit Bharat = Suresh N. Patel; compare with Narasimham, Nachiket Mor, Urjit Patel and Bimal Jalan committees.',
        trap:
          'Suresh N. Patel is a former Central Vigilance Commissioner, not a former RBI Governor; the committee is not the same as the Financial Sector Legislative Reforms Commission.',
        sourceLabel: 'PIB · 30 Oct 2026',
      },      {
        id: 'pib-oct-gslv-f18',
        date: '2026-10-31',
        dateLabel: '30–31 Oct 2026',
        title: 'GSLV-F18 launches NVS-03, third second-generation NavIC satellite',
        ministry: 'Department of Space / ISRO',
        category: 'Science & Tech',
        headline:
          'ISRO’s GSLV-F18 launched NVS-03, the third satellite of the second-generation NVS series for NavIC, from Sriharikota on the night of 30 October 2026.',
        keyPoints: [
          'Launch vehicle: GSLV-F18; payload: NVS-03.',
          'NVS-03 is the third satellite of the second-generation NavIC (Navigation with Indian Constellation) series.',
          'Launched from the Second Launch Pad, Satish Dhawan Space Centre, Sriharikota.',
        ],
        examAngle:
          'Pair with EOS-05: GSLV-F17 → EOS-05 (Sep, imaging); GSLV-F18 → NVS-03 (Oct, NavIC navigation).',
        trap:
          'NVS-03 is a navigation satellite (NavIC), not an earth-imaging satellite like EOS-05; NavIC is ISRO’s regional navigation system.',
        sourceLabel: 'PIB · 31 Oct 2026',
      },
      {
        id: 'pib-oct-epfo-ceiling',
        date: '2026-10-31',
        dateLabel: '31 Oct 2026',
        title: 'EPFO wage ceiling raised to ₹25,000; overall social protection 68.4%',
        ministry: 'Ministry of Labour & Employment / EPFO',
        category: 'Economy & Finance',
        headline:
          'PIB confirmed on 31 October 2026 that the EPFO wage ceiling for mandatory coverage has been raised from ₹15,000 to ₹25,000 per month — the first revision since September 2014 — expected to add 51 lakh+ employees; separately, India’s overall social protection coverage reached 68.4%.',
        keyPoints: [
          'Mandatory EPFO coverage ceiling: ₹25,000/month, up from ₹15,000 (first revision since September 2014); over 51 lakh additional employees expected under EPF.',
          'Notified under Code on Social Security, 2020 (gazette notification S.O. 5109(E) dated 17 September 2026).',
          'Separately, India’s overall population-wide social protection coverage reached 68.4% (>1 billion people across formal & welfare schemes — up from 64.3% in 2025 and 19% in 2015).',
        ],
        examAngle:
          'Very high-yield numbers: EPFO wage ceiling ₹15,000 → ₹25,000 (first since 2014; employer 12% + employee 12%); overall India social protection = 68.4% of population.',
        trap:
          'Do NOT call 68.4% the share of EPFO-eligible employees — it is India’s overall population-wide social protection coverage across all schemes. ₹25,000 is the mandatory EPF wage ceiling, not minimum wage or ESIC ceiling.',
        sourceLabel: 'PIB · 31 Oct 2026',
      },

    ],
  },
  {
    id: 'nov-2026',
    month: 'Nov 2026',
    label: 'November 2026',
    shortLabel: 'Nov',
    windowLabel: '1–30 Nov 2026',
    status: 'verified',
    verifiedAsOf: '27 Dec 2026',
    summary:
      'November’s big PIB themes were energy storage and critical minerals (VGF 92 GWh, lithium–nickel capex support), manufacturing (CIE, NIPU-2026), financial inclusion (Stand-Up India), Q2 GDP at 7.9% and the first trial Overall Services Production Index.',
    sourceLabel: 'pib.gov.in · CCEA · MoSPI · ISA Assembly',
    items: [
      {
        id: 'pib-nov-isa-president',
        date: '2026-11-03',
        dateLabel: '3 Nov 2026',
        title: 'India elected ISA President for third consecutive term',
        ministry: 'Ministry of New & Renewable Energy',
        category: 'International',
        headline:
          'India was elected President of the International Solar Alliance (ISA) for a third consecutive term at the 9th ISA Assembly in New Delhi, and committed USD 25 million to the Africa Solar Facility; France was re-elected Co-President.',
        keyPoints: [
          '9th ISA Assembly held alongside the Bharat Renewable Energy Summit & Expo 2026 (2–5 Nov 2026) in New Delhi.',
          'India: President for a third consecutive term; France: re-elected Co-President.',
          'India committed USD 25 million to the Africa Solar Facility.',
        ],
        examAngle:
          'International-org leadership: ISA HQ Gurugram (India); India President, France Co-President; Africa Solar Facility — USD 25 million.',
        trap:
          'ISA is an international organisation headquartered in Gurugram, India — not an agency under the UN or the World Bank.',
        sourceLabel: 'PIB · 3 Nov 2026',
      },
      {
        id: 'pib-nov-vgf-storage',
        date: '2026-11-04',
        dateLabel: '4 Nov 2026',
        title: 'Cabinet approves ₹14,500 crore VGF for 92 GWh grid-scale storage',
        ministry: 'Ministry of Power',
        category: 'Economy & Finance',
        headline:
          'The Union Cabinet approved a Viability Gap Funding (VGF) scheme for grid-scale energy storage on 4 November 2026 — ₹14,500 crore for FY 2026-27 to FY 2030-31 supporting 92 GWh of storage.',
        keyPoints: [
          'Outlay: ₹14,500 crore; period: FY 2026-27 to FY 2030-31; capacity: 92 GWh of yet-to-be-commissioned grid-scale storage.',
          'Break-up: 30 GWh Battery Energy Storage Systems (BESS) + 60 GWh pumped storage projects (PSP) + 2 GWh emerging storage technologies.',
          'Mandatory domestic content requirement (DCR) for BESS to promote indigenous manufacturing.',
        ],
        examAngle:
          'Storage policy number-limit: VGF ₹14,500 crore, 92 GWh = 30 BESS + 60 PSP + 2 emerging; DCR for BESS.',
        trap:
          'The 92 GWh is supported storage capacity, not installed capacity; PSP (60 GWh) is the largest component, not BESS.',
        sourceLabel: 'PIB · PRID 2332486',
      },
      {
        id: 'pib-nov-critical-minerals',
        date: '2026-11-04',
        dateLabel: '4 Nov 2026',
        title: 'Cabinet clears ₹2,814 crore capex support for lithium and nickel processing',
        ministry: 'Ministry of Mines',
        category: 'Economy & Finance',
        headline:
          'The Union Cabinet approved the Capex Support Scheme to Promote Critical Mineral Processing on 4 November 2026 with a ₹2,814 crore outlay over FY 2026-27 to FY 2030-31 for lithium and nickel processing.',
        keyPoints: [
          'Outlay: ₹2,814 crore for FY 2026-27 to FY 2030-31.',
          'Targets processing of lithium and nickel ores/intermediate products into high-purity compounds; cobalt recoverable as a by-product.',
          'Supports electric mobility, BESS, electronics, defence and specialty steel value chains; Ministry of Mines is nodal.',
        ],
        examAngle:
          'Critical-mineral policy pair: ₹2,814 crore lithium–nickel processing capex scheme (Nov 2026) alongside the National Critical Mineral Mission.',
        trap:
          'The scheme supports processing into high-purity compounds — it is not mining-lease allocation or exploration funding.',
        sourceLabel: 'PIB · PRID 2332476',
      },
      {
        id: 'pib-nov-standup-india',
        date: '2026-11-11',
        dateLabel: '11 Nov 2026',
        title: 'Stand-Up India extended to 2031 with ₹4,111 crore guarantee corpus',
        ministry: 'Department of Financial Services, Ministry of Finance (SIDBI operates Stand-Up Mitra)',
        category: 'Schemes & Welfare',
        headline:
          'The Union Cabinet continued Stand-Up India for five years up to 31 March 2031 with a ₹4,111 crore credit guarantee corpus and a target of at least 2.5 lakh additional women, SC and ST entrepreneurs.',
        keyPoints: [
          'Extension: up to 31 March 2031; credit guarantee corpus: ₹4,111 crore.',
          'Target: at least 2.5 lakh additional women, SC and ST entrepreneurs.',
          'Launched 5 April 2016; bank loans above ₹10 lakh up to ₹1 crore for greenfield enterprises with at least one SC/ST and one woman borrower per bank branch.',
        ],
        examAngle:
          'Scheme extension: Stand-Up India → 31 Mar 2031, ₹4,111 crore corpus, 2.5 lakh new entrepreneurs; greenfield loans above ₹10 lakh–₹1 crore.',
        trap:
          'Stand-Up India is for GREENFIELD enterprises only; loans are above ₹10 lakh up to ₹1 crore, distinct from Mudra’s Shishu/Kishor/Tarun categories.',
        sourceLabel: 'PIB · PRID 2334978',
      },
      {
        id: 'pib-nov-nbs-rabi',
        date: '2026-11-11',
        dateLabel: '11 Nov 2026',
        title: 'Cabinet fixes NBS rates for Rabi 2026-27; outlay rises 64% to about ₹62,370 crore',
        ministry: 'Ministry of Chemicals & Fertilizers',
        category: 'Economy & Finance',
        headline:
          'The Cabinet approved Nutrient Based Subsidy (NBS) rates for Rabi 2026-27 on 11 November 2026 (follow-up PIB feature 12 Nov), covering 28 P&K grades with an estimated outlay of about ₹62,370 crore — 64% higher than Rabi 2025-26’s ₹37,952 crore.',
        keyPoints: [
          'Coverage: 28 Phosphatic and Potassic (P&K) fertiliser grades.',
          'Subsidy rates (₹/kg): Nitrogen (N) ₹94.21, Phosphorus (P) ₹66.11, Potash (K) ₹2.38, Sulphur (S) ₹10.42.',
          'Estimated Rabi 2026-27 outlay: ₹62,370.02 crore (~₹62,370 Cr), up 64% from ₹37,952.29 crore in Rabi 2025-26.',
        ],
        examAngle:
          'Subsidy numbers: NBS Rabi 2026-27 (approved 11 Nov) = 28 grades, ~₹62,370 crore, N ₹94.21/kg, P ₹66.11/kg, K ₹2.38/kg, S ₹10.42/kg; urea remains under price control.',
        trap:
          'NBS covers P&K fertilisers (28 grades), not urea; do not attach the ₹62,370 crore figure to the urea subsidy.',
        sourceLabel: 'PIB · 11–12 Nov 2026',
      },
      {
        id: 'pib-nov-swachh-survekshan',
        date: '2026-11-11',
        dateLabel: '11 Nov 2026',
        title: 'Swachh Survekshan 2025-26: Navi Mumbai tops Super Swachh League',
        ministry: 'Ministry of Housing & Urban Affairs',
        category: 'Governance & Polity',
        headline:
          'In Swachh Survekshan 2025-26 (10th edition), Navi Mumbai topped the Super Swachh League and Greater Visakhapatnam (GVMC) led the separate Million-Plus (>10 lakh) cities bracket, MoHUA presented on 11 November 2026.',
        keyPoints: [
          'Top city in the Super Swachh League: Navi Mumbai (followed by Surat, Vijayawada).',
          'Leader in the separate Million-Plus (>10 lakh) cities bracket: Greater Visakhapatnam (GVMC) (followed by Jabalpur, Lucknow).',
          'Swachh Survekshan is the annual cleanliness survey under Swachh Bharat Mission–Urban; 2025-26 (10th edition) awards were presented on 11 November 2026.',
        ],
        examAngle:
          'Ranking pair: Swachh Survekshan 2025-26 (10th ed.) → Navi Mumbai (Super Swachh League), Greater Visakhapatnam (Million-Plus).',
        trap:
          'Super Swachh League and Million-Plus (>10 lakh) are separate brackets — Navi Mumbai topped the former and Greater Visakhapatnam (GVMC) topped the latter.',
        sourceLabel: 'PIB · 11 Nov 2026',
      },
      {
        id: 'pib-nov-cpi-609',
        date: '2026-11-12',
        dateLabel: '12 Nov 2026',
        title: 'October CPI inflation rises to 6.09%, above RBI’s 6% tolerance ceiling',
        ministry: 'Ministry of Statistics & Programme Implementation (MoSPI)',
        category: 'Economy & Finance',
        headline:
          'CPI inflation (base 2024=100) rose to 6.09% in October 2026 from 5.54% in September, breaching the 6% upper band of the RBI’s 4% ± 2% inflation target.',
        keyPoints: [
          'CPI headline inflation October 2026: 6.09% (provisional), up from 5.54% in September 2026.',
          'Above the 6% upper tolerance limit of the flexible inflation targeting band (4% ± 2%).',
          'CPI base year: 2024=100; compiled by NSO under MoSPI.',
        ],
        examAngle:
          'Policy link: Oct CPI 6.09% breached the upper band, feeding into the 4 December 2026 MPC decision to hike the repo rate by 50 bps to 6.00%.',
        trap:
          '6.09% is October 2026 CPI, not WPI; the repo rate response came at the 64th MPC on 4 December 2026.',
        sourceLabel: 'PIB · 12 Nov 2026',
      },
      {
        id: 'pib-nov-asean-eas',
        date: '2026-11-17',
        dateLabel: '17 Nov 2026',
        title: '23rd India–ASEAN Summit and 21st East Asia Summit held in Manila',
        ministry: 'Ministry of External Affairs',
        category: 'International',
        headline:
          'The 23rd ASEAN–India Summit and the 21st East Asia Summit were held in Manila on 17 November 2026 under the Philippines’ ASEAN chairship, adopting an ASEAN–India joint statement on disaster-management cooperation.',
        keyPoints: [
          'Venue: Manila, Philippines; ASEAN chairship 2026: Philippines.',
          '23rd ASEAN–India Summit adopted a joint statement on cooperation in disaster management.',
          'The 21st East Asia Summit (EAS) was held alongside; India also pushed maritime cooperation and proposed free e-visas for ASEAN tourists.',
        ],
        examAngle:
          'Summit matching: 23rd India–ASEAN + 21st EAS → Manila (2026); ASEAN chair = Philippines; India–ASEAN ties upgraded to Comprehensive Strategic Partnership in 2022.',
        trap:
          'Do not confuse the 23rd India–ASEAN Summit (Manila) with the 18th BRICS Summit (New Delhi) or the 26th SCO Summit (Bishkek).',
        sourceLabel: 'PIB · 17 Nov 2026',
      },
      {
        id: 'pib-nov-cie-scheme',
        date: '2026-11-25',
        dateLabel: '25 Nov 2026',
        title: 'Cabinet approves ₹11,000 crore CIE manufacturing scheme',
        ministry: 'Ministry of Heavy Industries',
        category: 'Industry & Trade',
        headline:
          'The Union Cabinet on 25 November 2026 approved the Scheme for Enhancement of Construction and Infrastructure Equipment (CIE) Manufacturing Ecosystem with an outlay of ₹11,000 crore.',
        keyPoints: [
          'Outlay: ₹11,000 crore; nodal ministry: Heavy Industries.',
          'Sales-linked incentives graded from 13% down to 8% of incremental sales of eligible CIE and components.',
          'Includes a Viability Gap Funding grant of up to ₹375 crore to the Automotive Research Association of India (ARAI) for a dedicated CIE testing facility.',
        ],
        examAngle:
          'Scheme card: CIE Manufacturing Ecosystem = ₹11,000 crore; incentives 13% → 8% on incremental sales; ₹375 crore testing facility grant to ARAI.',
        trap:
          'CIE stands for Construction and Infrastructure Equipment — not the Central Institute of Electronics or the CIE (Cambridge) examination.',
        sourceLabel: 'PIB · 25 Nov 2026',
      },
      {
        id: 'pib-nov-nipu-2026',
        date: '2026-11-25',
        dateLabel: '25 Nov 2026',
        title: 'NIPU-2026: six brownfield urea plants worth about ₹54,000 crore approved',
        ministry: 'Ministry of Chemicals & Fertilizers',
        category: 'Economy & Finance',
        headline:
          'Six brownfield urea projects of 12.7 lakh metric tonnes per year each were approved under the National Investment Policy for Urea (NIPU)-2026 on 25 November 2026, attracting about ₹54,000 crore of investment.',
        keyPoints: [
          'Six brownfield urea plants; capacity 12.7 LMT per year each; about ₹54,000 crore total (about ₹9,000 crore per plant).',
          'Policy: National Investment Policy for Urea (NIPU)-2026; projects span public, private and cooperative sectors.',
          'Aim: cut urea import dependence and ensure fertiliser security; includes MFL-Madras (Chennai) replacement of a 60+ year-old unit.',
        ],
        examAngle:
          'Policy + numbers: NIPU-2026 (successor to NIP-2012), six brownfield urea plants, 12.7 LMT each, ~₹54,000 crore total.',
        trap:
          'These are BROWNFIELD urea plants under NIPU-2026, not greenfield plants and not NBS-grade P&K fertilisers.',
        sourceLabel: 'PIB · PRID 2341442',
      },
      {
        id: 'pib-nov-iffi-57',
        date: '2026-11-28',
        dateLabel: '28 Nov 2026',
        title: '57th IFFI: “Aquí” wins Golden Peacock; Rishab Shetty Best Actor (Male)',
        ministry: 'Ministry of Information & Broadcasting / ESG',
        category: 'Sports & Awards',
        headline:
          'At the 57th International Film Festival of India (IFFI), “Aquí” won the Golden Peacock for Best Film and Rishab Shetty won the Silver Peacock for Best Actor (Male) for “Kantara: A Legend – Chapter 1”.',
        keyPoints: [
          '57th IFFI Golden Peacock (Best Film): “Aquí” (Portuguese-French, dir. Tiago Guedes).',
          'Silver Peacock for Best Actor (Male): Rishab Shetty (“Kantara: A Legend – Chapter 1”).',
          'IFFI is held annually in Goa; the Golden Peacock is its top international competition award.',
        ],
        examAngle:
          'Awards pairing: 57th IFFI Golden Peacock = “Aquí”; Silver Peacock Best Actor (Male) = Rishab Shetty; venue Goa.',
        trap:
          'Golden Peacock is the IFFI award; the Dadasaheb Phalke Award is a separate National Film Award (Anant Nag — 2024 award, presented 22 Sep 2026).',
        sourceLabel: 'PIB · 28 Nov 2026',
      },      {
        id: 'pib-nov-q2-gdp-isp',
        date: '2026-11-30',
        dateLabel: '30 Nov 2026',
        title: 'Q2 FY27 GDP grows 7.9%; MoSPI launches first trial Overall Services Production Index',
        ministry: 'Ministry of Statistics & Programme Implementation (MoSPI)',
        category: 'Reports & Data',
        headline:
          'MoSPI estimated Q2 FY 2026-27 real GDP growth at 7.9% (₹81.39 lakh crore) and nominal growth at 12.5% (₹89.84 lakh crore), while releasing the first trial Overall Index of Services Production (base 2024-25) at 8.6% for September 2026.',
        keyPoints: [
          'Q2 FY27 real GDP growth: 7.9% (₹81.39 lakh crore vs ₹75.41 lakh crore, base 2022-23); nominal growth: 12.5% to ₹89.84 lakh crore.',
          'First trial Overall Index of Services Production (ISP), base 2024-25, released on 30 November 2026: index 127.7 in September 2026, up 8.6% YoY.',
          'ISP complements IIP (industry) and CPI/WPI (prices) in tracking services output.',
        ],
        examAngle:
          'New index alert: ISP = Overall Index of Services Production, base 2024-25, trial release, Sep 2026 +8.6%; Q2 FY27 real GDP 7.9%, nominal 12.5%.',
        trap:
          '7.9% is Q2 FY27 real GDP growth (7.8% was Q1); the ISP is a trial index with base 2024-25, not 2011-12.',
        sourceLabel: 'PIB · 30 Nov 2026',
      },

    ],
  },
  {
    id: 'dec-2026',
    month: 'Dec 2026',
    label: 'December 2026',
    shortLabel: 'Dec',
    windowLabel: '1–27 Dec 2026',
    status: 'verified',
    verifiedAsOf: '27 Dec 2026',
    summary:
      'December packed constitutional history (107th Amendment Act), the India–EU FTA signing, India–US interim trade agreement and India–Canada CEPA conclusion, HDR 2026, Dholavira, MSMED status, plus the 24–27 Dec wave: National Consumer Day (SAJAG), MeitY Online Safety paper, Good Governance Week, PMRBP 2026, 6th Chief Secretaries Conference, and Year-End Reviews (Railways, Mines, Exports).',
    sourceLabel: 'pib.gov.in · President’s assent · Ministry releases',
    items: [
      {
        id: 'pib-dec-hdr-2026',
        date: '2026-12-02',
        dateLabel: '1–2 Dec 2026',
        title: 'HDR 2026: India enters “high human development” category for the first time',
        ministry: 'UNDP',
        category: 'Reports & Data',
        headline:
          'UNDP’s Human Development Report 2026, released on 1 December 2026, placed India in the “high human development” category for the first time with an HDI of 0.700 and rank 127 out of 193 countries.',
        keyPoints: [
          'India’s HDI for 2025: 0.700; rank 127 out of 193 (up from 130th / HDI 0.685 as originally published in HDR 2025; HDR 2026’s revised historical series recalibrates 2024 rank to 127).',
          'First time India is classified in the “high human development” group (previously medium human development).',
          'HDI combines life expectancy, education (mean/expected years of schooling) and GNI per capita (PPP).',
        ],
        examAngle:
          'Report card: HDR 2026 (UNDP) → India 127/193, HDI 0.700, first time in high human development; compare GII, GHI and World Happiness ranks.',
        trap:
          'India’s HDI is 0.700 and rank 127 in HDR 2026 — not 130 (that was HDR 2025) and not medium human development anymore.',
        sourceLabel: 'PIB · 2 Dec 2026',
      },
      {
        id: 'pib-dec-pm-devine-2',
        date: '2026-12-09',
        dateLabel: '9 Dec 2026',
        title: 'Cabinet clears ₹30,000 Cr MDoNER package; creates PM-DevINE 2.0',
        ministry: 'Ministry of Development of North Eastern Region (MDoNER)',
        category: 'Schemes & Welfare',
        headline:
          'The Union Cabinet on 9 December 2026 approved the continuation of MDoNER’s 100% Central Sector Schemes (PM-DevINE 2.0, Schemes of NEC and Special Development Packages) for FY 2026-27 to FY 2030-31 with a ₹30,000 crore envelope, merging PM-DevINE, NESIDS (Roads) and NESIDS-OTRI into PM-DevINE 2.0.',
        keyPoints: [
          '₹30,000 crore covers MDoNER’s Central Sector Schemes collectively (PM-DevINE 2.0 + SoNEC + SDPs) for FY 2026-27 to FY 2030-31; PM-DevINE 2.0 merges PM-DevINE, NESIDS (Roads) and NESIDS-OTRI.',
          'Initial outlay of ₹20,000 crore, with up to ₹10,000 crore that may be considered in the third year by Cabinet-empowered authorities.',
          'All are 100% centrally funded Central Sector Schemes — NOT Centrally Sponsored Schemes (CSS).',
        ],
        examAngle:
          'Scheme integration: PM-DevINE 2.0 = merger of PM-DevINE + NESIDS (Roads) + NESIDS-OTRI; ₹30,000 crore envelope (with SoNEC & SDPs); MDoNER; 16th FC cycle.',
        trap:
          'PM-DevINE 2.0 replaces original PM-DevINE and is a 100% Central Sector Scheme for the North Eastern Region; do not confuse with PM-VGSY (Panchayati Raj CSS).',
        sourceLabel: 'PIB · 9 Dec 2026',
      },
      {
        id: 'pib-dec-bbnj',
        date: '2026-12-10',
        dateLabel: '10 Dec 2026',
        title: 'Cabinet approves ratification of the BBNJ “High Seas Treaty”',
        ministry: 'Ministry of Earth Sciences / Ministry of External Affairs',
        category: 'International',
        headline:
          'PIB release PRID 2347874 (10 December 2026) announced Union Cabinet approval for India’s ratification of the BBNJ Agreement — the “High Seas Treaty” — the third implementing agreement under UNCLOS, which entered into force internationally on 17 January 2026.',
        keyPoints: [
          'BBNJ Agreement (Biodiversity Beyond National Jurisdiction) is the third implementing agreement under UNCLOS, after the 1994 Part XI agreement and the 1995 Fish Stocks Agreement.',
          'Entered into force internationally on 17 January 2026 (120 days after the 60th ratification); UN Treaty Collection records India’s ratification instrument deposited 4 December 2026 (entry into force for India: 3 January 2027), while PIB’s announcement of Cabinet approval is dated 10 December 2026.',
          'Covers marine genetic resources, area-based management tools (including MPAs), environmental impact assessments, capacity building and transfer of marine technology.',
        ],
        examAngle:
          'Treaty card: BBNJ = High Seas Treaty, third UNCLOS implementing agreement, global entry 17 Jan 2026; India UN deposit 4 Dec 2026 (eff. for India 3 Jan 2027); PIB Cabinet-approval release 10 Dec 2026.',
        trap:
          'BBNJ is not the Biodiversity Convention (CBD) and not a climate treaty; it regulates areas beyond national jurisdiction under UNCLOS.',
        sourceLabel: 'PIB · PRID 2347874',
      },
      {
        id: 'pib-dec-dholavira',
        date: '2026-12-11',
        dateLabel: '10–11 Dec 2026',
        title: 'Dholavira named UN Tourism Best Tourism Village 2026',
        ministry: 'Ministry of Tourism / UN Tourism',
        category: 'Culture & Heritage',
        headline:
          'Dholavira in Kutch, Gujarat was named a UN Tourism Best Tourism Village 2026 at an event in Buenos Aires, Argentina on 10 December 2026; Ahobilam (Andhra Pradesh) entered the upgrade programme.',
        keyPoints: [
          'Dholavira (Kutch, Gujarat) — a Harappan/Indus Valley Civilisation site and UNESCO World Heritage Site (2021) — won the UN Tourism Best Tourism Village 2026 award.',
          'Announced in Buenos Aires, Argentina on 10 December 2026; PIB highlighted it on 11 December 2026.',
          'Ahobilam (Andhra Pradesh) was selected for the Best Tourism Village upgrade programme.',
        ],
        examAngle:
          'Place–award static link: Dholavira = Kutch (Gujarat) + Harappan site + UNESCO WH 2021 + UN Tourism Best Tourism Village 2026; Ahobilam = AP.',
        trap:
          'Dholavira is in Gujarat (Kutch), not Rajasthan or Haryana; it was already a UNESCO World Heritage Site before the 2026 tourism award.',
        sourceLabel: 'PIB · 11 Dec 2026',
      },
      {
        id: 'pib-dec-107th-amendment',
        date: '2026-12-12',
        dateLabel: '12 Dec 2026',
        title: 'Constitution (107th Amendment) Act enacted: 850-seat Lok Sabha ceiling, women’s quota',
        ministry: 'Ministry of Law & Justice / Parliament',
        category: 'Governance & Polity',
        headline:
          'The President gave assent on 12 December 2026 to the Constitution (107th Amendment) Act, 2026, the Delimitation (Second) Act, 2026 and the Union Territories Laws (Amendment) Second Act, 2026 — raising the Lok Sabha constitutional ceiling to 850 seats and operationalising women’s reservation through delimitation.',
        keyPoints: [
          'Constitutional maximum ceiling under Art. 81 raised from 550 to 850 (States max 815, UTs max 35; actual uniform 50% expansion ≈ 815–824 with per-state odd-seat rounding from 543; inter-state freeze extended to 2051); assent received 12 December 2026.',
          'Women’s reservation (33%) takes effect after the delimitation exercise through the linked Article 334A mechanism.',
          'Lok Sabha passed the linked 132nd Amendment Bill on 1 December 2026 and Rajya Sabha on 3 December 2026; the Bill became the 107th Amendment Act.',
        ],
        examAngle:
          'Expect a statement question on Bill vs Act number: 132nd Amendment Bill → Constitution (107th Amendment) Act, 2026; 850-seat ceiling (uniform 50% expansion); women’s quota post-delimitation.',
        trap:
          'The Bill was called the 132nd Amendment Bill, but the enacted law is the 107th Amendment Act — do not write “132nd Amendment Act”.',
        sourceLabel: 'PIB · 1, 3, 12 Dec 2026',
      },
      {
        id: 'pib-dec-canada-cepa',
        date: '2026-12-12',
        dateLabel: '12–13 Dec 2026',
        title: 'India–Canada CEPA negotiations concluded; Canada to eliminate tariffs on 97.77% lines',
        ministry: 'Ministry of Commerce & Industry',
        category: 'International',
        headline:
          'India and Canada concluded negotiations for the Comprehensive Economic Partnership Agreement (CEPA) on 12 December 2026 (joint statement 13 December) — Canada will eliminate tariffs on 97.77% of tariff lines covering 99.64% of trade value; signing is planned for 2027.',
        keyPoints: [
          'Canada to eliminate tariffs on 97.77% of tariff lines covering 99.64% of trade value; signing targeted for 2027.',
          'Negotiations formally began on 2 March 2026 after the November 2025 announcement; PM Modi’s Canada visit on 11–12 December 2026 produced 21 outcomes.',
          'Canadian market opening highlighted for textiles/apparel (USD 15.89 bn), gems & jewellery (USD 21.67 bn) and leather/footwear.',
        ],
        examAngle:
          'FTA tracker: India–Canada CEPA concluded 12 Dec 2026 (joint statement 13 Dec; signing in 2027); 97.77% tariff lines / 99.64% trade value; annual summits agreed.',
        trap:
          'The CEPA was concluded (negotiations finished) in December 2026 — it was not yet in force, and signing was planned for 2027.',
        sourceLabel: 'PIB · PRID 2348984',
      },
      {
        id: 'pib-dec-rare-earth-magnet',
        date: '2026-12-14',
        dateLabel: '14–15 Dec 2026',
        title: 'India’s first commercial sintered rare-earth magnet plant opens near Hyderabad',
        ministry: 'Ministry of Heavy Industries',
        category: 'Industry & Trade',
        headline:
          'India’s first commercial-scale sintered neodymium-iron-boron (NdFeB) rare-earth permanent magnet plant was inaugurated at IDA Bollaram near Hyderabad on 14 December 2026.',
        keyPoints: [
          'Plant: ₹250 crore Midwest Energy Limited facility at IDA Bollaram, near Hyderabad (Telangana).',
          'Product: sintered neodymium-iron-boron (NdFeB) rare-earth permanent magnets — first commercial-scale plant in India.',
          'Inaugurated by Heavy Industries Minister H.D. Kumaraswamy; supports EV, electronics, defence and wind-energy supply chains.',
        ],
        examAngle:
          'Critical-mineral value chain: India’s first commercial NdFeB sintered magnet plant = IDA Bollaram (Hyderabad), Midwest Energy Ltd, ₹250 crore.',
        trap:
          'This is a magnet manufacturing plant (NdFeB), not a rare-earth mining or separation plant; it reduces import dependence for permanent magnets.',
        sourceLabel: 'PIB · PRID 2349783',
      },
      {
        id: 'pib-dec-us-interim',
        date: '2026-12-15',
        dateLabel: '14–15 Dec 2026',
        title: 'India–US announce substantial conclusion of Interim Bilateral Trade Agreement',
        ministry: 'Ministry of Commerce & Industry',
        category: 'International',
        headline:
          'India and the United States announced the substantial conclusion of an Interim Bilateral Trade Agreement on 14–15 December 2026 (PIB 15 Dec), aiming to take bilateral trade to USD 500 billion by 2030.',
        keyPoints: [
          'Goal: bilateral trade of USD 500 billion by 2030 (separate from India’s stated intent to purchase USD 500 billion of US products over 5 years); takes effect after final text signature and legal procedures.',
          'India protected sensitive agriculture items including dairy, meat/poultry, GM foods, maize, cereals, millets, ethanol and tobacco.',
          'The interim deal is a step towards a fuller trade agreement; PIB release PRID 2349658.',
        ],
        examAngle:
          'Trade-diplomacy card: India–US interim trade agreement (15 Dec 2026), USD 500 bn by 2030, sensitive farm items excluded, not yet in force.',
        trap:
          '“Substantial conclusion” is not signature or entry into force; the agreement was still subject to final text and legal procedures.',
        sourceLabel: 'PIB · PRID 2349658',
      },
      {
        id: 'pib-dec-eu-fta',
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        title: 'India and EU sign Free Trade Agreement in Brussels; Horizon Europe association agreed',
        ministry: 'Ministry of Commerce & Industry',
        category: 'International',
        headline:
          'India and the European Union signed their Free Trade Agreement in Brussels on 16 December 2026 — almost 11 months after negotiations ended on 27 January 2026 — with India cutting/eliminating tariffs on 96.6% of EU goods exports (~€4 billion annual duty savings for EU exporters) and the EU granting preferential access on 99.5% of India’s export value.',
        keyPoints: [
          'Signed in Brussels on 16 December 2026, almost 11 months after talks concluded on 27 January 2026.',
          'India will cut or eliminate tariffs on 96.6% of EU goods exports to India (saving EU exporters ~€4 billion/year in duties); the EU grants preferential access covering 99.5% of India’s export value (~97% of EU tariff lines).',
          'India and the EU also agreed on Horizon Europe association for research collaboration; ratification is pending.',
        ],
        examAngle:
          'Signing date + coverage (don’t swap sides!): India cuts on 96.6% of EU goods exports (~€4 bn EU exporter savings); EU covers 99.5% of India’s export value; Horizon Europe association.',
        trap:
          'The FTA was signed in December 2026, but it is not yet in force and still needs ratification — do not say “effective 16 December 2026”.',
        sourceLabel: 'PIB · 16 Dec 2026',
      },
      {
        id: 'pib-dec-climate-taxonomy',
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        title: 'India releases Climate Finance Taxonomy with “Adaptation First” approach',
        ministry: 'Ministry of Finance (Department of Economic Affairs)',
        category: 'Economy & Finance',
        headline:
          'The Finance Ministry released India’s Climate Finance Taxonomy on 17 December 2026, built around an “Adaptation First” approach and defining four climate-action objectives across priority sectors.',
        keyPoints: [
          'Framework: “Adaptation First” taxonomy to define what counts as climate finance in India.',
          'Four climate-action objectives: mitigation; adaptation; support transition of hard-to-abate sectors; enabling activities.',
          'Priority sectors: power, mobility and buildings; agriculture, food and water security; hard-to-abate iron & steel and cement.',
        ],
        examAngle:
          'Policy-framework question: Climate Finance Taxonomy (MoF, Dec 2026); “Adaptation First”; four objectives; hard-to-abate sectors = iron & steel + cement.',
        trap:
          'The taxonomy defines eligible climate finance — it is not a carbon tax, not a green-bond issuance and not an emissions-reduction target.',
        sourceLabel: 'PIB · 17 Dec 2026',
      },
      {
        id: 'pib-dec-msmed-act',
        date: '2026-12-21',
        dateLabel: '21 Dec 2026',
        title: 'MSMED (Amendment) Act, 2026 status update: TReDS mandate & graded civil penalties',
        ministry: 'Ministry of Micro, Small & Medium Enterprises',
        category: 'Banking & Markets',
        headline:
          'A PIB/Rajya Sabha update on 21 December 2026 summarised MSMED (Amendment) Act, 2026 implementation: via S.O. 5575(E), Sections 2–7, 11 and 13–17 started 15 October and Section 12 started 15 December 2026 (Sections 8–10 remain unnotified), reinforcing CPSE TReDS routing and graded civil penalties.',
        keyPoints: [
          'Under S.O. 5575(E) (12 Oct 2026), Sections 2–7, 11 and 13–17 took effect 15 October 2026 and Section 12 on 15 December 2026; Sections 8–10 remain unnotified (21 Dec was only the PIB/Rajya Sabha update).',
          'Operating CPSEs must route settlement of MSME supplier invoices through RBI-authorised TReDS platforms (notification of 30 June 2026).',
          'Replaces criminal penalties with graded civil penalties for non-disclosure/technical defaults (e.g., Sec 22 annual statements) and strengthens the MSMED Act, 2006 framework.',
        ],
        examAngle:
          'Current + static bridge: MSMED Act 2006 amended in 2026; TReDS mandatory; graded civil penalties for non-disclosure/technical defaults; Ministry of MSME.',
        trap:
          'The Amendment Act was NOT brought into full force on 21 Dec 2026 — S.O. 5575(E) commenced sections on 15 Oct and 15 Dec 2026 (Sections 8–10 still unnotified), and 21 Dec was only the PIB update.',
        sourceLabel: 'PIB · 21 Dec 2026',
      },
      {
        id: 'pib-dec-rare-diseases',
        date: '2026-12-22',
        dateLabel: '22 Dec 2026',
        title: 'National Policy for Rare Diseases expanded from 63 to 68 diseases',
        ministry: 'Ministry of Health & Family Welfare',
        category: 'Governance & Polity',
        headline:
          'The National Policy for Rare Diseases (NPRD), 2021 now covers 68 diseases, up from 63, the Health Ministry announced on 22 December 2026 after the Central Technical Committee for Rare Diseases added five conditions.',
        keyPoints: [
          'Rare-disease list expanded from 63 to 68 conditions under the NPRD, 2021.',
          'Decision based on review by the Central Technical Committee for Rare Diseases under the Directorate General of Health Services (DGHS).',
          'The policy provides financial support for eligible rare-disease patients and designated Centres of Excellence.',
        ],
        examAngle:
          'Policy update: NPRD 2021 → 63 → 68 diseases (Dec 2026); DGHS Central Technical Committee; Centres of Excellence.',
        trap:
          'The number is now 68 (not 63), and the policy is NPRD 2021 — don’t confuse it with the National Health Mission or PM-JAY.',
        sourceLabel: 'PIB · 22 Dec 2026',
      },
      {
        id: 'pib-dec-consumer-day-2026',
        date: '2026-12-24',
        dateLabel: '24 Dec 2026',
        title: 'National Consumer Day 2026: 40 yrs of CPA 1986, SAJAG Dashboard launched',
        ministry: 'Department of Consumer Affairs',
        category: 'Governance & Polity',
        headline:
          'National Consumer Day 2026 (24 December, Bharat Mandapam, New Delhi) marked 40 years of the Consumer Protection Act, 1986 under the theme “Technology-Enabled Consumer Protection: Safe Products and Smart Governance” and launched the SAJAG Dashboard.',
        keyPoints: [
          'SAJAG = “Statistical Alert & Objective Analysis of Grievances” Dashboard under the National Consumer Helpline (NCH) for tracking complaint trends and facilitated refunds.',
          'e-Jagriti upgraded with automated screening and priority handling for vulnerable consumers; 3 new National Test House facilities inaugurated (Jaipur, Kolkata, Chennai).',
          'Released 5 new consumer-centric BIS standards, voluntary registration for 13 AYUSH products, CCPA e-book “Six Years of Consumer Care” and 3 Legal Metrology e-books.',
        ],
        examAngle:
          'Important Day + Acronym: 24 Dec National Consumer Day 2026 = 40 yrs CPA 1986; theme “Technology-Enabled Consumer Protection”; SAJAG Dashboard.',
        trap:
          'World Consumer Rights Day is 15 March — National Consumer Day in India is 24 December (commemorating CPA 1986 assent).',
        sourceLabel: 'PIB · 24 Dec 2026',
      },
      {
        id: 'pib-dec-online-safety-paper',
        date: '2026-12-24',
        dateLabel: '24 Dec 2026',
        title: 'MeitY releases Citizen Online Safety Consultation Paper proposing 3-tier redressal',
        ministry: 'Ministry of Electronics & Information Technology (MeitY)',
        category: 'Science & Tech',
        headline:
          'MeitY released a Consultation Paper on the Online Safety of Citizens on 24 December 2026 (public comments open till 31 January 2027), proposing a three-tier grievance redressal mechanism and immediate takedown mandates for severe online harms.',
        keyPoints: [
          'Three-tier grievance mechanism: Platform level → State level → Independent National Body.',
          'Immediate takedown proposals target deepfakes, cyber fraud, “digital arrest” scams and CSAM.',
          'Focus on age-appropriate access and curbing targeted ad-tracking of children.',
        ],
        examAngle:
          'Digital governance card: MeitY Online Safety paper (24 Dec 2026), 3-tier redressal, comments deadline 31 Jan 2027.',
        trap:
          'It is a consultation paper seeking public feedback till 31 Jan 2027 — NOT yet an enacted law or final notified rule.',
        sourceLabel: 'PIB · 24 Dec 2026',
      },
      {
        id: 'pib-dec-good-governance-week-2026',
        date: '2026-12-25',
        dateLabel: '18–25 Dec 2026',
        title: 'Good Governance Week concludes on 102nd Vajpayee birth anniversary',
        ministry: 'DARPG (Ministry of Personnel, Public Grievances & Pensions)',
        category: 'Governance & Polity',
        headline:
          'Good Governance Week 2026 (Sushasan Saptah, 18–25 December) culminated on Good Governance Day (25 December), marking the 102nd birth anniversary of former PM Atal Bihari Vajpayee via the nationwide “Prashasan Gaon Ki Ore” campaign.',
        keyPoints: [
          'Inaugurated by Dr. Jitendra Singh on 18 December 2026 at CSOI, New Delhi.',
          'Coordinated by DARPG across ~800 districts to bring grievance redressal and public service delivery to village/grassroots levels.',
          '25 December marks the 102nd birth anniversary of former PM Atal Bihari Vajpayee (Good Governance Day / Sushasan Diwas).',
        ],
        examAngle:
          'Day + Campaign: Good Governance Week (18–25 Dec 2026), DARPG, “Prashasan Gaon Ki Ore”, 102nd Vajpayee birth anniversary.',
        trap:
          'Sushasan Saptah ran 18–25 Dec 2026 (ending on Vajpayee’s birth anniversary, 25 Dec) — coordinated by DARPG, not Ministry of Rural Development.',
        sourceLabel: 'PIB · 18–25 Dec 2026',
      },
      {
        id: 'pib-dec-railways-yer-2026',
        date: '2026-12-26',
        dateLabel: '26 Dec 2026',
        title: 'Railways Year-End Review 2026: ₹2.93L Cr capex, 7 consequential accidents',
        ministry: 'Ministry of Railways',
        category: 'Industry & Trade',
        headline:
          'Indian Railways’ Year-End Review 2026 highlighted record FY 2026–27 total capital expenditure of ₹2,93,030 crore (nearly ₹1.20 lakh crore for safety) and a drop in consequential train accidents to 7 up to November 2026.',
        keyPoints: [
          'Record FY 2026–27 total capex: ₹2,93,030 crore (including extra-budgetary resources; GBS ₹2,78,030 crore); ~₹1.20 lakh crore dedicated to safety.',
          'Safety stack: Kavach 4.0 deployment across high-density corridors (Delhi–Mumbai / Delhi–Howrah), Universal Braking Algorithm (UBA), and AI monitoring platform “Suraksha”.',
          'Consequential train accidents declined to 7 (FY 2026–27 up to November 2026), alongside expansion of Vande Bharat, Amrit Bharat and hydrogen train work.',
        ],
        examAngle:
          'Infra & safety card: Railways FY27 capex ₹2,93,030 Cr · safety ~₹1.20L Cr · 7 accidents (to Nov 26) · Kavach 4.0 + “Suraksha” AI.',
        trap:
          'Total capex (₹2,93,030 Cr) includes extra-budgetary resources — distinguish from Gross Budgetary Support (₹2,78,030 Cr).',
        sourceLabel: 'PIB · 26 Dec 2026',
      },
      {
        id: 'pib-dec-pmrbp-veer-baal-2026',
        date: '2026-12-26',
        dateLabel: '26 Dec 2026',
        title: 'PM Rashtriya Bal Puraskar 2026 conferred on 22 children on Veer Bal Diwas',
        ministry: 'Ministry of Women & Child Development',
        category: 'Sports & Awards',
        headline:
          'On Veer Bal Diwas (26 December 2026), President Droupadi Murmu conferred the Pradhan Mantri Rashtriya Bal Puraskar (PMRBP) 2026 at Vigyan Bhawan, New Delhi on 22 children from 16 States/UTs across 5 of the 6 eligible categories (no recipient in Social Service in 2026).',
        keyPoints: [
          '22 awardees (aged 5–18) from 16 States and Union Territories: Sports 7, Bravery 6 (incl. 3 posthumous), Art & Culture 6, Science & Tech 2, Environment 1.',
          '6 eligible categories overall (Bravery, Art & Culture, Environment, Science & Technology, Social Service, Sports) — 0 recipients in Social Service in 2026.',
          'National Veer Bal Diwas observance honouring the four Sahibzadas was held at Bharat Mandapam, New Delhi.',
        ],
        examAngle:
          'Award numbers: PMRBP 2026 = 22 children, 16 States/UTs, 5 of 6 eligible categories awarded (no Social Service recipient in 2026), 3 posthumous Bravery awards, Vigyan Bhawan (26 Dec).',
        trap:
          'PMRBP was presented at Vigyan Bhawan (26 Dec, Veer Bal Diwas) — distinct from National Sports Awards (13 Nov 2026, Rashtrapati Bhavan).',
        sourceLabel: 'PIB · 26 Dec 2026',
      },
      {
        id: 'pib-dec-chief-secretaries-6th',
        date: '2026-12-27',
        dateLabel: '26–27 Dec 2026',
        title: 'PM Modi chairs 6th National Conference of Chief Secretaries in New Delhi',
        ministry: 'Prime Minister’s Office',
        category: 'Governance & Polity',
        headline:
          'Prime Minister Narendra Modi chaired the 6th National Conference of Chief Secretaries in New Delhi on 26–27 December 2026, focusing on cooperative federalism and four core themes toward Viksit Bharat @2047.',
        keyPoints: [
          'Four core themes: Viksit Rajya for Viksit Bharat @2047; Mining for Economic Growth & Stronger State Finances; Technology in Governance; Accelerating Linear Infrastructure Projects.',
          'Special sessions: leveraging FTAs at state level, PM SETU scheme, promoting Piped Natural Gas (PNG) & preventing fertilizer diversion.',
          'Also covered Deregulation Phase-2, fair inter-state competition and indigenisation under Aatmanirbharta.',
        ],
        examAngle:
          'Governance summit: 6th Chief Secretaries Conference = 26–27 Dec 2026, New Delhi, PM Modi chair, 4 themes + PM SETU/FTA/PNG.',
        trap:
          'It is the 6th edition (26–27 Dec 2026, New Delhi) — do not confuse with NITI Aayog Governing Council.',
        sourceLabel: 'PIB · 26–27 Dec 2026',
      },
      {
        id: 'pib-dec-mines-yer-2026',
        date: '2026-12-27',
        dateLabel: '27 Dec 2026',
        title: 'Mines Year-End Review 2026: MMDR Amendment Act & Unified Mining Portal',
        ministry: 'Ministry of Mines',
        category: 'Economy & Finance',
        headline:
          'The Ministry of Mines’ Year-End Review 2026 spotlighted the Mines and Minerals (Development and Regulation) Amendment Act, 2026, accelerated critical mineral block auctions via GSI/NMEDT, and launch of the Unified Mining Portal.',
        keyPoints: [
          'MMDR Amendment Act, 2026 aimed to give fiscal certainty, streamline state levies and improve ease of doing business.',
          'Critical mineral exploration expanded through the Geological Survey of India (GSI) and National Mineral Exploration and Development Trust (NMEDT).',
          'Unified Mining Portal launched to integrate mineral-sector workflows under Aatmanirbhar Bharat & Viksit Bharat 2047.',
        ],
        examAngle:
          'Reform link: MMDR Amendment Act 2026 + Unified Mining Portal + GSI/NMEDT critical minerals (links to NdFeB plant & Mining theme at 6th CS Conf).',
        trap:
          'Unified Mining Portal belongs to the Ministry of Mines — not Coal Ministry or DPIIT.',
        sourceLabel: 'PIB · 27 Dec 2026',
      },
      {
        id: 'pib-dec-exports-journey-2026',
        date: '2026-12-27',
        dateLabel: '27 Dec 2026',
        title: 'India’s Export Journey 2026: $862.8B FY26 record, $645.07B in Apr–Nov FY27',
        ministry: 'Ministry of Commerce & Industry',
        category: 'Economy & Finance',
        headline:
          'PIB’s “India’s Export Journey 2026” review (27 Dec) recorded all-time-high total exports (merchandise + services) of US$ 862.8 billion in FY 2025–26 (5th consecutive record year) and US$ 645.07 billion in April–November FY 2026–27 (+15.26% YoY).',
        keyPoints: [
          'FY 2025–26 combined exports: US$ 862.8 billion — 5th straight record year (drivers: electronics, engineering goods, petroleum products).',
          'April–November FY 2026–27 cumulative exports: US$ 645.07 billion (+15.26% YoY vs US$ 559.69 billion in Apr–Nov FY26).',
          'Supported by ₹25,060-crore Export Promotion Mission (Cabinet-approved 12 Nov 2025; FY 2025–26 to FY 2030–31; Niryat Protsahan + Niryat Disha via DGFT).',
        ],
        examAngle:
          'Trade numbers: FY26 $862.8B · Apr–Nov FY27 $645.07B (+15.26% YoY) · EPM ₹25,060 Cr (2 pillars: Niryat Protsahan & Niryat Disha).',
        trap:
          'US$ 862.8B / US$ 645.07B are COMBINED merchandise + services exports (not merchandise alone). In Mann Ki Baat Ep. 141 (27 Dec), PM cited ~$860B rounded.',
        sourceLabel: 'PIB · 27 Dec 2026',
      },
      {
        id: 'pib-dec-mann-ki-baat-141',
        date: '2026-12-27',
        dateLabel: '27 Dec 2026',
        title: 'Mann Ki Baat Ep. 141: year-end 2026 economic & agri highlights',
        ministry: 'Prime Minister’s Office',
        category: 'Governance & Polity',
        headline:
          'In the 141st episode of Mann Ki Baat (27 December 2026, final broadcast of 2026), PM Narendra Modi highlighted ~8% economic growth, 4.5% decadal average agricultural growth, ~₹5 lakh crore agri/allied exports and ~50 crore people lifted out of poverty.',
        keyPoints: [
          'Highlighted ~8% growth amid global headwinds (matching Q2 FY27 7.9% print) and ~$860 billion FY26 total exports (exact PIB total: US$ 862.8 billion).',
          'Cited 4.5% average agricultural growth over the decade and agri & allied exports approaching ₹5 lakh crore.',
          'Flagged ~50 crore people lifted out of poverty over 10–12 years, legislative steps for women’s participation, and 2026 global summits (AI Impact & BRICS).',
        ],
        examAngle:
          'Episode number & recap figures: Mann Ki Baat Ep. 141 (27 Dec 2026) — 4.5% decadal agri avg, ~₹5L Cr agri exports.',
        trap:
          'Broadcast remarks round FY26 exports to ~$860B — always quote the official Commerce/PIB figure of US$ 862.8 billion in data questions.',
        sourceLabel: 'PIB · 27 Dec 2026',
      },
    ],
  },
  {
    id: 'jan-2027',
    month: 'Jan 2027',
    label: 'January 2027 (Pending)',
    shortLabel: 'Jan 2027',
    windowLabel: '28 Dec 2026 – 18 Jan 2027 (exam window)',
    status: 'watchlist',
    verifiedAsOf: 'Watchlist as of 27 Dec 2026 — not yet published',
    summary:
      'No January 2027 PIB release exists yet as of 27 December 2026. This is a watchlist of the release streams most likely to matter over the remaining 22 days to exam day (18 January 2027), plus a clear flag on post-exam events that must not be mixed into pre-exam facts.',
    sourceLabel: 'Forward-looking watchlist · no facts asserted',
    items: [],
    watchlist: [
      {
        id: 'pib-watch-jan-macro',
        title: 'December 2026 macro dashboard (CPI, WPI, IIP, GST, trade, fiscal deficit)',
        expectedWindow: 'Early–mid January 2027',
        stream: 'MoSPI / DPIIT / GST Network / Ministry of Finance',
        whyItMatters:
          'These are the last full-month data prints before the 18 January exam and can shift the inflation-growth narrative around the 64th MPC’s December rate hike.',
        watchFor:
          'December CPI vs November’s 6.17% (prov.; Oct 6.09%) and the 6% tolerance ceiling; December WPI vs November’s 11.92% (Oct 12.29%); IIP and nine-core output with the new 2022-23 base; December GST gross/net collections; trade deficit; fiscal deficit print.',
        examNote: 'Only released numbers are facts — do not memorise estimates or forecasts as actuals.',
      },
      {
        id: 'pib-watch-jan-rbi',
        title: 'RBI December FSR, Trend & Progress of Banking 2025-26 and weekly credit/forex data',
        expectedWindow: 'Late December 2026 – mid January 2027',
        stream: 'Reserve Bank of India',
        whyItMatters:
          'RBI’s Financial Stability Report and statutory Trend & Progress report are classic sources for GNPA, CRAR, bank credit/deposit growth and financial-stability questions.',
        watchFor:
          'SCB GNPA update from 1.8% (March 2026) and CRAR; NBFC health; PSB/RRB performance; credit-to-deposit growth; weekly forex reserves (latest: US$ 700.87 Bn, week ended 18 Dec 2026, rel. 25 Dec); any CRR/liquidity circulars.',
        examNote: 'If a report is not released by 18 Jan 2027, keep citing the latest verified June 2026 FSR / Dec 2026 RBI measures.',
      },
      {
        id: 'pib-watch-jan-q3-earnings',
        title: 'Q3 FY27 bank and corporate earnings / credit growth',
        expectedWindow: 'Second week of January 2027',
        stream: 'BSE/NSE filings · Public & private sector banks',
        whyItMatters:
          'Bank Q3 results show how the H2 FY27 rate hikes (Oct +25 bps, Dec +50 bps) affected net interest margins, asset quality and credit growth.',
        watchFor:
          'Bank credit and deposit growth; NIM trajectory; GNPA/NNPA; provisioning; commentary on repo transmission and deposit repricing.',
        examNote: 'Use bank-specific numbers only after the results are published; do not extrapolate from Q2.',
      },
      {
        id: 'pib-watch-jan-calendar',
        title: 'January national days and pre-exam events',
        expectedWindow: '7–16 January 2027 (pre-exam); 25–26 January 2027 (post-exam)',
        stream: 'Ministry of Culture / Government of India',
        whyItMatters:
          'Day-theme and award questions are cheap marks, but several major events fall on or after exam day and must be kept separate.',
        watchFor:
          '19th Pravasi Bharatiya Divas (7–9 Jan 2027, Kolkata); National Youth Day (12 Jan, Swami Vivekananda’s birth anniversary); Army Day (15 Jan); National Startup Day (16 Jan). Post-exam: Padma Awards (25 Jan) and Republic Day (26 Jan).',
        examNote: 'Post-exam events (Padma Awards, Republic Day) are outside the 18 Jan exam window; do not prepare them as pre-exam facts.',
      },
      {
        id: 'pib-watch-jan-wef',
        title: 'WEF Davos Annual Meeting 2027 and global meetings',
        expectedWindow: '18–22 January 2027 (starts on exam day)',
        stream: 'World Economic Forum / Ministry of External Affairs',
        whyItMatters:
          'WEF Davos is a favourite source for global-risk, AI-governance and India-investment questions; the 2027 meeting starts on exam day (18 January 2027).',
        watchFor:
          'Theme and India delegation; WEF Global Risks Report 2027; UK’s G20 presidency agenda for 2027; IMF World Economic Outlook update.',
        examNote: 'Davos starts on exam day (18 Jan 2027), though WEF’s Global Risks Report 2027 is scheduled for release on 13 Jan 2027 (5 days pre-exam) — track that release if published on time.',
      },
      {
        id: 'pib-watch-jan-budget-eco',
        title: 'Economic Survey 2026-27 and Union Budget 2027-28',
        expectedWindow: 'Late January – 1 February 2027 (after exam)',
        stream: 'Ministry of Finance / DEA',
        whyItMatters:
          'The next survey and budget are after the 18 January exam; mixing FY28 proposals with FY27 BE facts is a classic trap.',
        watchFor:
          'Only examinable background: FY27 BE fiscal deficit 4.3%, revenue deficit 1.5%, capex ₹12.2 lakh crore, 16th FC cycle. Keep FY28 numbers aside until released.',
        examNote: 'Post-exam: do not learn 2027-28 budget numbers for the 18 Jan exam.',
      },
      {
        id: 'pib-watch-jan-mpc',
        title: '65th MPC meeting and RBI repo decision',
        expectedWindow: '3–5 February 2027 (after exam)',
        stream: 'Reserve Bank of India Monetary Policy Committee',
        whyItMatters:
          'No MPC meeting takes place before the 18 January exam; the latest decision remains the 64th MPC of 4 December 2026 (repo 6.00% after +50 bps).',
        watchFor:
          'For pre-exam accuracy, stick to the 64th MPC outcome, stance and liquidity measures; ignore post-exam rate expectations.',
        examNote: 'Do not treat a February forecast as a fact in January.',
      },
      {
        id: 'pib-watch-jan-execution',
        title: 'Semicon 2.0, critical minerals and scheme execution releases',
        expectedWindow: 'January 2027 (rolling)',
        stream: 'MeitY / Ministry of Mines / Ministry of Heavy Industries',
        whyItMatters:
          'Policy follow-through (design pillar, rare-earth magnets, VGF storage) is likely to generate January PIB releases linking to 2026 schemes.',
        watchFor:
          'New approved semiconductor units/design startups; critical mineral processing awards; grid-scale storage bids; commercial ramp-up of the Hyderabad NdFeB magnet plant; PM Surya Ghar pipeline beyond the 1 crore overall pipeline (direct non-ULA paused at 72 lakh; ~28 lakh ULA sanctioned; portal reopening slot 4 Jan 2027).',
        examNote: 'Prefer scheme architecture/outlay facts from 2026 over unverified January execution claims.',
      },
    ],
  },
];

export const GA_PIB_BY_ID: Record<string, GaPibMonth> = GA_PIB_MONTHS.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<string, GaPibMonth>
);

export const GA_PIB_VERIFIED_MONTHS = GA_PIB_MONTHS.filter((m) => m.status === 'verified');

export const GA_PIB_TOTAL_VERIFIED_ITEMS = GA_PIB_VERIFIED_MONTHS.reduce(
  (n, m) => n + m.items.length,
  0
);

export const GA_PIB_TOTAL_WATCH_ITEMS = GA_PIB_MONTHS.reduce(
  (n, m) => n + (m.watchlist?.length ?? 0),
  0
);

export const GA_PIB_TOTAL_ENTRIES = GA_PIB_MONTHS.reduce(
  (n, m) => n + m.items.length + (m.watchlist?.length ?? 0),
  0
);

export const GA_PIB_CATEGORIES = Array.from(
  new Set(GA_PIB_MONTHS.flatMap((m) => m.items.map((i) => i.category)))
);
