import type {
  GaAcronymFactHiOverlay,
  GaEliteCheatSheetHi,
  GaNumberFactHiOverlay,
  GaOneLinerHiOverlay,
  GaReportMatrixHiOverlay,
} from './gaHindiTypes';

export const GA_NUMBER_FACTS_HI: Record<string, GaNumberFactHiOverlay> = {
  "nf-1": {
    "item": "नीतिगत रेपो दर",
    "value": "6.00%",
    "note": "+50 bps वृद्धि (64वीं MPC, 4 दिसंबर 2026; मतदान 5–1)"
  },
  "nf-2": {
    "item": "स्थायी जमा सुविधा (SDF)",
    "value": "5.75%",
    "note": "LAF कॉरिडोर की सक्रिय निचली सीमा (रेपो − 25 bps)"
  },
  "nf-3": {
    "item": "MSF एवं बैंक दर",
    "value": "6.25%",
    "note": "LAF की ऊपरी सीमा (रेपो + 25 bps); दंडात्मक दर से संबद्ध"
  },
  "nf-4": {
    "item": "स्थिर रिवर्स रेपो दर",
    "value": "3.35%",
    "note": "पूर्ववर्ती स्थिर दर (सक्रिय निचली सीमा नहीं)"
  },
  "nf-5": {
    "item": "नकद आरक्षित अनुपात (CRR)",
    "value": "3.00%",
    "note": "RBI अधिनियम की धारा 42(1) · 0% ब्याज · 90% दैनिक (1 दिसंबर से बहाल; अक्टूबर–नवंबर में 99% थी)"
  },
  "nf-6": {
    "item": "वैधानिक तरलता अनुपात (SLR)",
    "value": "18.00%",
    "note": "BR अधिनियम 1949 की धारा 24 · अधिकतम सीमा 40%"
  },
  "nf-7": {
    "item": "भारत बेसल III न्यूनतम CRAR (+CCB)",
    "value": "9% (11.5%)",
    "note": "वैश्विक बेसल III न्यूनतम मानक 8% है (CCB सहित 10.5%)"
  },
  "nf-8": {
    "item": "SCB GNPA (FSR जून 2026)",
    "value": "1.8%",
    "note": "मार्च 2026 की स्थिति के अनुसार कई दशकों का निचला स्तर"
  },
  "nf-9": {
    "item": "NBFC CRAR / GNPA (FSR जून 2026)",
    "value": "24.6% / 2.4%",
    "note": "NNPA 0.8% · ROA 2.3%"
  },
  "nf-10": {
    "item": "RTGS न्यूनतम / अधिकतम",
    "value": "₹2 लाख / कोई सीमा नहीं",
    "note": "24×7×365 उपलब्ध"
  },
  "nf-11": {
    "item": "IMPS अधिकतम / लेन-देन",
    "value": "₹5 लाख",
    "note": "त्वरित 24×7 हस्तांतरण"
  },
  "nf-12": {
    "item": "LEI अनिवार्य सीमा",
    "value": "₹50 करोड़+",
    "note": "गैर-व्यक्तिगत NEFT/RTGS भुगतान"
  },
  "nf-13": {
    "item": "DICGC जमा बीमा",
    "value": "₹5 लाख",
    "note": "प्रति जमाकर्ता प्रति बैंक · 90 दिन की अंतरिम राहत"
  },
  "nf-14": {
    "item": "RBI लोकपाल सीमा (2026)",
    "value": "₹30 लाख / ₹3 लाख",
    "note": "₹30 लाख हानि · ₹3 लाख मानसिक पीड़ा · RE की 30 दिन की अवधि/उत्तर के बाद 90 दिन"
  },
  "nf-15": {
    "item": "UTR (RTGS / NEFT)",
    "value": "22 / 16 अक्षर",
    "note": "विशिष्ट लेन-देन संदर्भ (Unique Transaction Reference)"
  },
  "nf-16": {
    "item": "CKYC पहचान संख्या",
    "value": "14 अंक",
    "note": "CERSAI द्वारा संचालित केंद्रीय KYC रजिस्ट्री"
  },
  "nf-17": {
    "item": "IFSC कोड",
    "value": "11 अक्षर",
    "note": "4 बैंक + “0” (5वां) + 6 शाखा"
  },
  "nf-18": {
    "item": "LEI (विधिक इकाई पहचानकर्ता)",
    "value": "20 अक्षर",
    "note": "वैश्विक इकाई कोड"
  },
  "nf-19": {
    "item": "MICR कोड",
    "value": "9 अंक",
    "note": "शहर + बैंक + शाखा"
  },
  "nf-20": {
    "item": "ABHA स्वास्थ्य ID / ULPIN",
    "value": "14 अंक / अक्षर",
    "note": "ABHA = 14 अंकों की संख्यात्मक ID; भू-आधार (ULPIN) = 14 अक्षरों का अल्फ़ान्यूमेरिक कोड"
  },
  "nf-21": {
    "item": "हॉलमार्क विशिष्ट पहचान संख्या (HUID)",
    "value": "6 अक्षर",
    "note": "BIS स्वर्ण हॉलमार्क का अल्फ़ान्यूमेरिक कोड"
  },
  "nf-22": {
    "item": "NPS वात्सल्य न्यूनतम वार्षिक योगदान",
    "value": "₹250/वर्ष",
    "note": "कोई ऊपरी सीमा नहीं · 18 वर्ष की आयु में नया KYC (21 तक जारी/निकासी/NPS)"
  },
  "nf-23": {
    "item": "PMAY-G न्यूनतम आवास क्षेत्रफल",
    "value": "25 वर्ग मी.",
    "note": "स्वच्छ रसोई स्थान सहित"
  },
  "nf-24": {
    "item": "PMJJBY / PMSBY वार्षिक प्रीमियम",
    "value": "₹436 / ₹20",
    "note": "दोनों ₹2 लाख का बीमा कवर प्रदान करते हैं"
  },
  "nf-25": {
    "item": "PPF परिपक्वता / अधिकतम वार्षिक निवेश",
    "value": "15 वर्ष / ₹1.5 लाख",
    "note": "EEE कर स्थिति · न्यूनतम ₹500"
  },
  "nf-26": {
    "item": "SCSS अधिकतम जमा / अवधि",
    "value": "₹30 लाख / 5+3 वर्ष",
    "note": "वरिष्ठ नागरिक (60+)"
  },
  "nf-27": {
    "item": "राजकोषीय घाटा (BE 2026–27)",
    "value": "GDP का 4.3%",
    "note": "RE 2025–26: 4.4%"
  },
  "nf-28": {
    "item": "सार्वजनिक पूंजीगत व्यय (BE 2026–27)",
    "value": "₹12.2 लाख करोड़",
    "note": "FY26 BE के ₹11.2 लाख करोड़ से अधिक"
  },
  "nf-29": {
    "item": "केंद्रीय ऋण-से-GDP अनुपात (BE 26–27)",
    "value": "55.6%",
    "note": "FY26 RE के 56.1% से कम"
  },
  "nf-30": {
    "item": "16वां वित्त आयोग ऊर्ध्वाधर हस्तांतरण",
    "value": "41%",
    "note": "विभाज्य पूल (2026–31) · ₹9.47 लाख करोड़ अनुदान"
  },
  "nf-31": {
    "item": "RBI FY26 अधिशेष हस्तांतरण",
    "value": "₹2,86,588 करोड़",
    "note": "रिकॉर्ड · CRB 6.5% पर अपरिवर्तित"
  },
  "nf-32": {
    "item": "भारत में RRB (2025 के बाद)",
    "value": "28",
    "note": "एक राज्य, एक RRB (1 मई 2025) · 50:35:15 (केंद्र:प्रायोजक बैंक:राज्य)"
  },
  "nf-33": {
    "item": "सार्वजनिक क्षेत्र के बैंक (PSBs)",
    "value": "12",
    "note": "अप्रैल 2020 के विलय के बाद से अपरिवर्तित"
  },
  "nf-34": {
    "item": "भारत में रामसर स्थल",
    "value": "103",
    "note": "एशिया में सर्वाधिक · तमिलनाडु शीर्ष पर (20)"
  },
  "nf-35": {
    "item": "जैवमंडल आरक्षित क्षेत्र (UNESCO)",
    "value": "18 (13)",
    "note": "नीलगिरि = दोनों सूचियों में पहला"
  },
  "nf-36": {
    "item": "SFB समग्र PSL लक्ष्य",
    "value": "60%",
    "note": "75% से घटाया गया (RBI/2025-26/61): 40% अनिवार्य + 20% लचीला"
  },
  "nf-37": {
    "item": "घरेलू SCB PSL / कृषि / SMF",
    "value": "40% / 18% / 10%",
    "note": "कमजोर वर्ग ANBC/CEOBSE का 12%"
  },
  "nf-38": {
    "item": "SFB / पेमेंट्स बैंक न्यूनतम पूंजी",
    "value": "₹300 करोड़ / ₹100 करोड़",
    "note": "SFB की सीमा ₹200 करोड़ से बढ़ाई गई (28 नवंबर 2025 दिशानिर्देश; UCB ₹150→₹300 करोड़ 5 वर्षों में); दोनों के लिए 15% न्यूनतम CRAR"
  },
  "nf-39": {
    "item": "डिजिटल ऋण DLG (FLDG) सीमा",
    "value": "5%",
    "note": "ऋण पोर्टफोलियो पर अधिकतम डिफॉल्ट लॉस गारंटी"
  },
  "nf-40": {
    "item": "भारत CET-1 / उत्तोलन / NSFR",
    "value": "5.5% / 3.5% / 100%",
    "note": "D-SIB उत्तोलन अनुपात = 4%"
  },
  "nf-41": {
    "item": "UPI लाइट (लेन-देन / वॉलेट)",
    "value": "₹1,000 / ₹5,000",
    "note": "ऑन-डिवाइस बिना PIN वाली प्रणाली"
  },
  "nf-42": {
    "item": "UPI 123PAY प्रति लेन-देन",
    "value": "₹10,000",
    "note": "फीचर फोन IVR / मिस्ड कॉल / ध्वनि आधारित"
  },
  "nf-43": {
    "item": "UPI सर्कल IoT (लेन-देन / मासिक)",
    "value": "₹5,000 / ₹15,000",
    "note": "सॉफ्टवेयर/IoT प्रोफाइल के लिए प्रत्यायोजित भुगतान"
  },
  "nf-44": {
    "item": "मुद्रा तरुण प्लस सीमा",
    "value": "₹10 लाख – ₹20 लाख",
    "note": "पूर्व में चुकाया गया तरुण ऋण अनिवार्य"
  },
  "nf-45": {
    "item": "PM विश्वकर्मा परिव्यय",
    "value": "₹13,000 करोड़",
    "note": "18 व्यवसाय · FY24–FY28 · 5% ब्याज पर ₹3 लाख ऋण"
  },
  "nf-46": {
    "item": "CGTMSE गारंटी सीमा",
    "value": "₹10 करोड़",
    "note": "₹5 करोड़ से दोगुनी की गई · 75%–90% कवरेज"
  },
  "nf-47": {
    "item": "PM E-DRIVE परिव्यय / समाप्ति",
    "value": "₹11,900 करोड़ / मार्च 28",
    "note": "₹10,900 करोड़ से बढ़ाया गया (MHI)"
  },
  "nf-48": {
    "item": "हरित हाइड्रोजन मिशन परिव्यय",
    "value": "₹19,744 करोड़",
    "note": "SIGHT ₹17,490 करोड़ · लक्ष्य 2030"
  },
  "nf-49": {
    "item": "अक्टूबर / नवंबर 2026 सकल GST",
    "value": "₹2.31 लाख / ₹2.17 लाख करोड़",
    "note": "अक्टूबर +22.9% YoY · नवंबर +27.2% YoY"
  },
  "nf-50": {
    "item": "Q2 FY27 चालू खाता घाटा (GDP का %)",
    "value": "$19.2 बिलियन (2.0%)",
    "note": "सेवाएं +$53.9 बिलियन · प्रेषण +$39.3 बिलियन"
  },
  "nf-51": {
    "item": "महारत्न / नवरत्न CPSEs",
    "value": "15 / 28",
    "note": "IRFC = 15वां महारत्न (10 दिसंबर 2026); CPCL एवं GRSE = नवरत्न (19 जून 2026)"
  },
  "nf-52": {
    "item": "UNESCO विश्व धरोहर / अमूर्त विरासत (भारत)",
    "value": "45 / 17",
    "note": "सारनाथ 45वां (जुलाई 26) · मेहंदी (Henna) 17वां (दिसंबर 26)"
  },
  "nf-53": {
    "item": "एशियाई खेल / राष्ट्रमंडल खेल 2026 (भारत)",
    "value": "85 / 39 पदक",
    "note": "एशियाई खेल 4वां स्थान (21 स्वर्ण/27 रजत/37 कांस्य) · ग्लासगो CWG"
  },
  "nf-54": {
    "item": "जून 2026 सकल GST (1 जुलाई को जारी)",
    "value": "₹1,94,812 करोड़",
    "note": "+13.9% YoY · शुद्ध ₹1,62,377 करोड़"
  },
  "nf-55": {
    "item": "H1 2026 UPI मात्रा / मूल्य (PSR)",
    "value": "13,300 करोड़ / ₹172.6 लाख करोड़",
    "note": "86.7% मात्रा हिस्सेदारी · 9.6% मूल्य हिस्सेदारी · ₹1,297 औसत टिकट"
  },
  "nf-56": {
    "item": "DMT नकद भुगतान (लेन-देन / मासिक)",
    "value": "₹10,000 / ₹25,000",
    "note": "प्रति लाभार्थी · RBI DMT निदेश 11 नवंबर 2026"
  },
  "nf-57": {
    "item": "DMT BC नकद जमा (लेन-देन / मासिक)",
    "value": "₹5,000 / ₹25,000",
    "note": "प्रति प्रेषक · शाखा वॉक-इन NEFT ₹50,000 पर यथावत"
  },
  "nf-58": {
    "item": "DoS निरस्त परिपत्र / मास्टर निदेश (MD)",
    "value": "628 → 64 मास्टर निदेश",
    "note": "RBI/DoS/2026-27/221 दिनांक 31 जुलाई 2026"
  },
  "nf-59": {
    "item": "KYC मनी म्यूल SOP समय-सीमा",
    "value": "7 दिन / 7 दिन / 30 दिन",
    "note": "7 दिन स्पष्टीकरण / 7 दिन समीक्षा / LEA संदर्भ से 30 दिन (31वें दिन रोक हटाना, कुल अधिकतम ~44 दिन) · 1 जुलाई 2027 से प्रभावी (मसौदा 20/10/60 दिन था)"
  },
  "nf-60": {
    "item": "OBICUS क्षमता उपयोग (Q1 FY27 / Q4 FY26)",
    "value": "74.6% (SA 76.3%)",
    "note": "74वां दौर (7 अक्टूबर 26) बनाम 73वां 77.4% (SA 75.2%)"
  },
  "nf-61": {
    "item": "UCCS / RCCS CSI (नवंबर 2026)",
    "value": "87.9 / 91.6",
    "note": "RCCS FEI 114.8 (+2.0) · 4 दिसंबर 2026 को जारी"
  },
  "nf-62": {
    "item": "IESH माध्यिका मुद्रास्फीति (नवंबर 2026)",
    "value": "8.4% / 10.0% / 10.2%",
    "note": "वर्तमान / 3 माह आगे / 1 वर्ष आगे · 19 शहर"
  },
  "nf-63": {
    "item": "SPF 103वां दौर GDP (FY27 / FY28)",
    "value": "7.3% / 7.1%",
    "note": "64वीं MPC के साथ 4 दिसंबर 2026 को जारी"
  },
  "nf-64": {
    "item": "कॉल / नोटिस / टर्म मनी अवधि",
    "value": "1 दिन / 2–14 दिन / >14 दिन–1 वर्ष",
    "note": "निदेश 30 नवंबर 2026 को जारी (धारा 45W/45U)"
  },
  "nf-81": {
    "item": "H1 FY27 GFD हिस्सेदारी (केंद्र / राज्य)",
    "value": "42.1% / 32.3% BE",
    "note": "RBI बुलेटिन दिसंबर 2026 (H1 FY26: 36.5% / 43.9%)"
  },
  "nf-82": {
    "item": "RB-IOS मान्य शिकायतों में शीर्ष हिस्सेदारी",
    "value": "21.6%",
    "note": "डिजिटल भुगतान, कार्ड एवं लेन-देन विफलता (~1.08 लाख मान्य, FY26)"
  },
  "nf-83": {
    "item": "RBI अभिशासन प्रमुख कार्यकाल / स्तर",
    "value": "≥3 वर्ष · ≤2 स्तर",
    "note": "MD&CEO से नीचे CRO/CCO/HIA; आउटसोर्सिंग निषिद्ध (22 दिसंबर 26)"
  },
  "nf-84": {
    "item": "SEBI सरलीकृत KYC समय-सीमा",
    "value": "3 / 5 / 21 कार्य दिवस",
    "note": "अपलोड 3 कार्य दिवस · समापन 5 कार्य दिवस · अप्रयुक्त डिलिंक 21 कार्य दिवस (24 दिसंबर से प्रभावी)"
  },
  "nf-65": {
    "item": "RBI-DPI (मार्च 2026)",
    "value": "536.85",
    "note": "516.76 (सितंबर 2025) से ऊपर; आधार मार्च 2018 = 100"
  },
  "nf-66": {
    "item": "RBI FI-Index (मार्च 2026)",
    "value": "70.0",
    "note": "67.0 (मार्च 2025) से ऊपर; उपयोग (Usage) उप-सूचकांक के नेतृत्व में"
  },
  "nf-67": {
    "item": "RB-IOS निपटान दर (FY26)",
    "value": "96.36%",
    "note": "3,77,001 निपटारा; 67 औपचारिक पंचाट (0.03%)"
  },
  "nf-68": {
    "item": "FSR जून 2026 SCB NNPA",
    "value": "0.4%",
    "note": "NNPA 0.39%; GNPA 1.8%, सभी SCB CRAR 17.7%, CET1 15.3% (46-बैंक नमूना: 17.5% / 15.2%)"
  },
  "nf-69": {
    "item": "FSR गंभीर तनाव GNPA (मार्च 28)",
    "value": "3.8%–4.1%",
    "note": "आधार परिदृश्य मार्च 2028 = 1.9%; CET1 न्यूनतम 5.5% से ऊपर बना रहेगा"
  },
  "nf-70": {
    "item": "TPBI 2024–25 SCB RoA / RoE",
    "value": "1.4% / 13.5%",
    "note": "बैलेंस शीट +11.2%; CRAR 17.4%; GNPA 2.2% मार्च 25"
  },
  "nf-71": {
    "item": "रक्षा बजट BE 2026–27",
    "value": "₹7,84,678 करोड़",
    "note": "सर्वाधिक आवंटन वाला मंत्रालय (कुल व्यय का ~14.7%)"
  },
  "nf-72": {
    "item": "सड़क / रेलवे BE 2026–27",
    "value": "₹3.10 लाख / ₹2.81 लाख करोड़",
    "note": "MoRTH ₹3,09,875 करोड़ · रेलवे ₹2,81,377 करोड़"
  },
  "nf-73": {
    "item": "स्वास्थ्य / शिक्षा BE 2026–27",
    "value": "₹1.07 लाख / ₹1.39 लाख करोड़",
    "note": "MoHFW ₹1,06,530 करोड़ · MoE ₹1,39,289 करोड़"
  },
  "nf-74": {
    "item": "आर्थिक सर्वेक्षण FY26 GVA (कृषि / उद्योग / सेवाएं)",
    "value": "3.1 / 6.2 / 9.1%",
    "note": "सेवा क्षेत्र की रिकॉर्ड 56.4% GVA हिस्सेदारी"
  },
  "nf-75": {
    "item": "भारत प्रेषण FY25 (सर्वेक्षण)",
    "value": "$135.4 बिलियन",
    "note": "विश्व में #1 प्राप्तकर्ता; विदेशी मुद्रा भंडार $701.4 बिलियन (16 जनवरी 26)"
  },
  "nf-76": {
    "item": "e-RUPI सरकारी वाउचर सीमा",
    "value": "₹1 लाख",
    "note": "फरवरी 2022 में ₹10,000 से बढ़ाई गई; बहु-उपयोगी"
  },
  "nf-77": {
    "item": "मानक NBFC न्यूनतम NOF",
    "value": "₹10 करोड़",
    "note": "मौजूदा NBFC के लिए 31 मार्च 2027 तक (P2P/AA हेतु ₹2 करोड़)"
  },
  "nf-78": {
    "item": "नकद प्रबंधन बिल (CMBs)",
    "value": "<91 दिन",
    "note": "भारत सरकार का शून्य-कूपन प्रपत्र; प्रथम बार मई 2010 में जारी"
  },
  "nf-79": {
    "item": "भारत में कुल बाघ अभयारण्य",
    "value": "58",
    "note": "58वां: माधव बाघ अभयारण्य (MP, मार्च 2025); 57वां: रातापानी"
  },
  "nf-80": {
    "item": "NAMASTE / SMILE परिव्यय (MoSJE)",
    "value": "₹349.7 / ₹365 करोड़",
    "note": "स्वच्छता कर्मी/कचरा बीनने वाले एवं ट्रांसजेंडर/भिक्षावृत्ति पुनर्वास"
  },
  "nf-85": {
    "item": "भारत विदेशी मुद्रा भंडार (18 दिसंबर 2026 WSS)",
    "value": "US$ 700.87 बिलियन",
    "note": "₹6,471,516 करोड़ (−$1.17 बिलियन साप्ताहिक) · 25 दिसंबर 2026 को जारी"
  },
  "nf-86": {
    "item": "रेलवे कुल पूंजीगत व्यय FY 2026–27",
    "value": "₹2,93,030 करोड़",
    "note": "सुरक्षा हेतु ~₹1.20 लाख करोड़; GBS ₹2,78,030 करोड़ · नवंबर 26 तक 7 दुर्घटनाएं"
  },
  "nf-87": {
    "item": "कुल निर्यात (FY26 / अप्रैल–नवंबर FY27)",
    "value": "$862.8 बिलियन / $645.07 बिलियन",
    "note": "अप्रैल–नवंबर FY27 +15.26% YoY (वस्तुएं + सेवाएं)"
  },
  "nf-88": {
    "item": "PMRBP 2026 पुरस्कार विजेता (26 दिसंबर)",
    "value": "22 बच्चे",
    "note": "16 राज्य/केंद्र शासित प्रदेश · 6 पात्र श्रेणियों में से 5 (समाज सेवा में 0) · 3 मरणोपरांत बहादुरी"
  }
};

export const GA_ACRONYM_FACTS_HI: Record<string, GaAcronymFactHiOverlay> = {
  "ac-1": {
    "acronym": "PRAVAAH",
    "focusMeaning": "सत्यापन",
    "fullForm": "विनियामक आवेदन, सत्यापन और प्राधिकरण हेतु मंच (Platform for Regulatory Application, VAlidation And AutHorisation)",
    "oneLineContext": "लाइसेंस एवं विनियामक अनुमोदन के लिए RBI का एकल-खिड़की पोर्टल"
  },
  "ac-2": {
    "acronym": "UDGAM",
    "focusMeaning": "प्रवेशद्वार",
    "fullForm": "लावारिस जमा राशि – सूचना तक पहुंच हेतु प्रवेशद्वार (Unclaimed Deposits – Gateway to Access inforMation)",
    "oneLineContext": "विभिन्न बैंकों में रखी लावारिस जमा राशि (10+ वर्ष) खोजने हेतु पोर्टल"
  },
  "ac-3": {
    "acronym": "MANI",
    "focusMeaning": "सहायता प्राप्त",
    "fullForm": "मोबाइल सहायता प्राप्त नोट पहचानकर्ता (Mobile Aided Note Identifier)",
    "oneLineContext": "दृष्टिबाधित उपयोगकर्ताओं को नोट पहचानने में मदद करने वाला RBI ऐप"
  },
  "ac-4": {
    "acronym": "CRAR",
    "focusMeaning": "जोखिम-भारित",
    "fullForm": "पूंजी से जोखिम-भारित परिसंपत्ति अनुपात (Capital to Risk-weighted Assets Ratio)",
    "oneLineContext": "भारत में न्यूनतम 9% (+2.5% CCB = 11.5%)"
  },
  "ac-5": {
    "acronym": "TReDS",
    "focusMeaning": "प्रणाली",
    "fullForm": "व्यापार प्राप्य बट्टाकरण प्रणाली (Trade Receivables Discounting System)",
    "oneLineContext": "इलेक्ट्रॉनिक MSME चालान वित्तपोषण मंच"
  },
  "ac-6": {
    "acronym": "DICGC",
    "focusMeaning": "ऋण",
    "fullForm": "जमा बीमा और ऋण गारंटी निगम (Deposit Insurance and Credit Guarantee Corporation)",
    "oneLineContext": "₹5 लाख तक की जमा राशि का बीमा करने वाली RBI की सहायक कंपनी"
  },
  "ac-7": {
    "acronym": "SBR",
    "focusMeaning": "पैमाना",
    "fullForm": "पैमाना-आधारित विनियमन (Scale-Based Regulation)",
    "oneLineContext": "4-स्तरीय NBFC विनियामक पिरामिड (आधार/मध्य/ऊपरी/शीर्ष)"
  },
  "ac-8": {
    "acronym": "ANBC",
    "focusMeaning": "समायोजित",
    "fullForm": "समायोजित शुद्ध बैंक ऋण (Adjusted Net Bank Credit)",
    "oneLineContext": "PSL आधार: ANBC या CEOBSE (ऑफ-बैलेंस शीट एक्सपोज़र का क्रेडिट समतुल्य), जो भी अधिक हो"
  },
  "ac-9": {
    "acronym": "PCA",
    "focusMeaning": "त्वरित",
    "fullForm": "त्वरित सुधारात्मक कार्रवाई (Prompt Corrective Action)",
    "oneLineContext": "कमजोर बैंकों के लिए RBI का पर्यवेक्षी हस्तक्षेप ढांचा"
  },
  "ac-10": {
    "acronym": "NDTL",
    "focusMeaning": "सावधि",
    "fullForm": "शुद्ध मांग और सावधि देयताएं (Net Demand and Time Liabilities)",
    "oneLineContext": "CRR (3%) एवं SLR (18%) के लिए आधार (हर)"
  },
  "ac-11": {
    "acronym": "RTGS",
    "focusMeaning": "सकल",
    "fullForm": "वास्तविक समय सकल निपटान (Real Time Gross Settlement)",
    "oneLineContext": "न्यूनतम ₹2 लाख, कोई अधिकतम सीमा नहीं, 24×7 व्यक्तिगत निपटान"
  },
  "ac-12": {
    "acronym": "NACH",
    "focusMeaning": "समाशोधन",
    "fullForm": "राष्ट्रीय स्वचालित समाशोधन गृह (National Automated Clearing House)",
    "oneLineContext": "NPCI का थोक भुगतान एवं DBT समाशोधन मंच"
  },
  "ac-13": {
    "acronym": "AePS",
    "focusMeaning": "सक्षम",
    "fullForm": "आधार सक्षम भुगतान प्रणाली (Aadhaar Enabled Payment System)",
    "oneLineContext": "माइक्रो-ATM पर NPCI की बायोमेट्रिक-आधारित बैंकिंग"
  },
  "ac-14": {
    "acronym": "ULI",
    "focusMeaning": "एकीकृत",
    "fullForm": "एकीकृत ऋण इंटरफेस (Unified Lending Interface)",
    "oneLineContext": "RBI का सहमति-आधारित डिजिटल ऋण DPI"
  },
  "ac-15": {
    "acronym": "CBDC",
    "focusMeaning": "बैंक",
    "fullForm": "केंद्रीय बैंक डिजिटल मुद्रा (Central Bank Digital Currency)",
    "oneLineContext": "भारत का डिजिटल रुपया (e₹) — वैध मुद्रा, 0% ब्याज"
  },
  "ac-16": {
    "acronym": "CKYC",
    "focusMeaning": "केंद्रीय",
    "fullForm": "केंद्रीय अपने ग्राहक को जानिए (Central Know Your Customer)",
    "oneLineContext": "CERSAI द्वारा प्रबंधित 14 अंकों की विशिष्ट KYC ID"
  },
  "ac-17": {
    "acronym": "UTR",
    "focusMeaning": "विशिष्ट",
    "fullForm": "विशिष्ट लेन-देन संदर्भ (Unique Transaction Reference)",
    "oneLineContext": "22 अक्षर (RTGS) / 16 अक्षर (NEFT)"
  },
  "ac-18": {
    "acronym": "ULPIN",
    "focusMeaning": "भूमि",
    "fullForm": "विशिष्ट भूमि पार्सल पहचान संख्या (Unique Land Parcel Identification Number)",
    "oneLineContext": "14 अक्षरों का अल्फ़ान्यूमेरिक “भू-आधार” भूमि पहचानकर्ता"
  },
  "ac-19": {
    "acronym": "PM-KUSUM",
    "focusMeaning": "ऊर्जा",
    "fullForm": "प्रधानमंत्री किसान ऊर्जा सुरक्षा एवं उत्थान महाभियान (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan)",
    "oneLineContext": "MNRE की सौर पंप एवं फीडर योजना (घटक A/B/C)"
  },
  "ac-20": {
    "acronym": "PMGSY",
    "focusMeaning": "सड़क",
    "fullForm": "प्रधानमंत्री ग्राम सड़क योजना (Pradhan Mantri Gram Sadak Yojana)",
    "oneLineContext": "बारहमासी ग्रामीण सड़क संपर्क योजना (MoRD, 2000)"
  },
  "ac-21": {
    "acronym": "APMC",
    "focusMeaning": "उपज",
    "fullForm": "कृषि उपज मंडी समिति (Agricultural Produce Market Committee)",
    "oneLineContext": "राज्य वैधानिक कृषि विपणन बोर्ड (केंद्रीय योजना नहीं)"
  },
  "ac-22": {
    "acronym": "ABHA",
    "focusMeaning": "स्वास्थ्य",
    "fullForm": "आयुष्मान भारत स्वास्थ्य खाता (Ayushman Bharat Health Account)",
    "oneLineContext": "ABDM के तहत 14 अंकों की डिजिटल स्वास्थ्य ID"
  },
  "ac-23": {
    "acronym": "ULIP",
    "focusMeaning": "बीमा",
    "fullForm": "यूनिट लिंक्ड बीमा योजना (Unit Linked Insurance Plan)",
    "oneLineContext": "IRDAI-विनियमित बीमा + बाजार-आधारित निवेश उत्पाद"
  },
  "ac-24": {
    "acronym": "FSDC",
    "focusMeaning": "स्थिरता",
    "fullForm": "वित्तीय स्थिरता और विकास परिषद (Financial Stability and Development Council)",
    "oneLineContext": "वित्त मंत्री की अध्यक्षता वाला शीर्ष निकाय; उप-समिति FSR जारी करती है"
  },
  "ac-25": {
    "acronym": "FATF",
    "focusMeaning": "कार्रवाई",
    "fullForm": "वित्तीय कार्रवाई कार्य बल (Financial Action Task Force)",
    "oneLineContext": "पेरिस-स्थित धन शोधन निरोधक एवं आतंकवादी वित्तपोषण निगरानी संस्था"
  },
  "ac-26": {
    "acronym": "ReBIT",
    "focusMeaning": "सूचना",
    "fullForm": "रिज़र्व बैंक सूचना प्रौद्योगिकी प्रा. लि. (Reserve Bank Information Technology Pvt. Ltd.)",
    "oneLineContext": "IT एवं साइबर सुरक्षा संभालने वाली RBI सहायक कंपनी (2016)"
  },
  "ac-27": {
    "acronym": "RBIH",
    "focusMeaning": "केंद्र",
    "fullForm": "रिज़र्व बैंक नवाचार केंद्र (Reserve Bank Innovation Hub)",
    "oneLineContext": "फिनटेक नवाचार को बढ़ावा देने वाली बेंगलुरु-स्थित RBI सहायक कंपनी"
  },
  "ac-28": {
    "acronym": "OBICUS",
    "focusMeaning": "क्षमता",
    "fullForm": "ऑर्डर बुक्स, इन्वेंट्री एवं क्षमता उपयोग सर्वेक्षण (Order Books, Inventories, and Capacity Utilisation Survey)",
    "oneLineContext": "RBI का त्रैमासिक विनिर्माण उद्यम सर्वेक्षण"
  },
  "ac-29": {
    "acronym": "VRRR",
    "focusMeaning": "रिवर्स",
    "fullForm": "परिवर्तनीय दर रिवर्स रेपो (Variable Rate Reverse Repo)",
    "oneLineContext": "बैंकों की अधिशेष तरलता को अवशोषित करने का नीलामी उपकरण"
  },
  "ac-30": {
    "acronym": "MSS",
    "focusMeaning": "स्थिरीकरण",
    "fullForm": "बाजार स्थिरीकरण योजना (Market Stabilisation Scheme)",
    "oneLineContext": "अतिरिक्त विदेशी मुद्रा/पूंजी प्रवाह के प्रभाव को संतुलित करने का 2004 का उपकरण"
  },
  "ac-31": {
    "acronym": "DLG",
    "focusMeaning": "हानि",
    "fullForm": "डिफॉल्ट लॉस गारंटी (Default Loss Guarantee)",
    "oneLineContext": "ऋण पोर्टफोलियो के 5% तक सीमित फिनटेक FLDG कवर"
  },
  "ac-32": {
    "acronym": "TREPS",
    "focusMeaning": "त्रि-पक्षीय",
    "fullForm": "त्रि-पक्षीय रेपो लेन-देन प्रणाली (Tri-Party Repo Dealing System)",
    "oneLineContext": "CBLO का स्थान लेने वाला CCIL मुद्रा-बाजार प्रपत्र"
  },
  "ac-33": {
    "acronym": "NSFR",
    "focusMeaning": "स्थिर",
    "fullForm": "शुद्ध स्थिर निधिकरण अनुपात (Net Stable Funding Ratio)",
    "oneLineContext": "बेसल III का 1-वर्षीय संरचनात्मक तरलता अनुपात (≥100%)"
  },
  "ac-34": {
    "acronym": "OCEN",
    "focusMeaning": "ऋण",
    "fullForm": "ओपन क्रेडिट एनेबलमेंट नेटवर्क (Open Credit Enablement Network)",
    "oneLineContext": "एम्बेडेड डिजिटल ऋण के लिए भारत का DPI प्रोटोकॉल"
  },
  "ac-35": {
    "acronym": "CGTMSE",
    "focusMeaning": "गारंटी",
    "fullForm": "सूक्ष्म एवं लघु उद्यम ऋण गारंटी निधि न्यास (Credit Guarantee Fund Trust for Micro & Small Enterprises)",
    "oneLineContext": "₹10 करोड़ तक का बिना गारंटी (कोलैटरल-मुक्त) MSE कवर"
  },
  "ac-36": {
    "acronym": "SIGHT",
    "focusMeaning": "रणनीतिक",
    "fullForm": "हरित हाइड्रोजन संक्रमण हेतु रणनीतिक हस्तक्षेप (Strategic Interventions for Green Hydrogen Transition)",
    "oneLineContext": "हरित हाइड्रोजन मिशन का ₹17,490 करोड़ का प्रमुख स्तंभ"
  },
  "ac-37": {
    "acronym": "DEFA",
    "focusMeaning": "डिजिटल",
    "fullForm": "डिजिटल अर्थव्यवस्था ढांचा समझौता (Digital Economy Framework Agreement)",
    "oneLineContext": "2026 का ऐतिहासिक ASEAN डिजिटल व्यापार समझौता"
  },
  "ac-38": {
    "acronym": "SNFA",
    "focusMeaning": "गैर-वित्तीय",
    "fullForm": "निर्दिष्ट गैर-वित्तीय परिसंपत्तियां (Specified Non-Financial Assets)",
    "oneLineContext": "दावों के निपटान हेतु अधिग्रहीत अचल परिसंपत्तियां (RBI IRACP 16 जुलाई 2026)"
  },
  "ac-39": {
    "acronym": "SHANTI",
    "focusMeaning": "मानदंड",
    "fullForm": "मानदंडों, विश्वास और सत्यनिष्ठा के माध्यम से समग्र प्रगति सुनिश्चित करना (Securing Holistic Advancement through Norms, Trust and Integrity)",
    "oneLineContext": "भारत के UNSC 2028–29 अभियान का विषय (13 जुलाई 2026)"
  },
  "ac-40": {
    "acronym": "IDPIC",
    "focusMeaning": "आसूचना",
    "fullForm": "भारतीय डिजिटल भुगतान आसूचना निगम (Indian Digital Payment Intelligence Corporation)",
    "oneLineContext": "धारा 8 धोखाधड़ी-आसूचना कंपनी (ए.पी. होता पैनल); UCB को 2 सितंबर 2026 को इक्विटी की अनुमति"
  },
  "ac-41": {
    "acronym": "DPIP",
    "focusMeaning": "भुगतान",
    "fullForm": "डिजिटल भुगतान आसूचना मंच (Digital Payments Intelligence Platform)",
    "oneLineContext": "IDPIC द्वारा संचालित वास्तविक समय भुगतान धोखाधड़ी एवं म्यूल-खाता जोखिम नेटवर्क"
  },
  "ac-42": {
    "acronym": "DMT",
    "focusMeaning": "धन",
    "fullForm": "घरेलू धन हस्तांतरण (Domestic Money Transfer)",
    "oneLineContext": "11 नवंबर 2026 को अद्यतन लघु-मूल्य नकद प्रेषण ढांचा"
  },
  "ac-43": {
    "acronym": "IESH",
    "focusMeaning": "अपेक्षाएं",
    "fullForm": "परिवारों का मुद्रास्फीति अपेक्षा सर्वेक्षण (Inflation Expectations Survey of Households)",
    "oneLineContext": "19 शहरों में RBI का द्विमासिक पारिवारिक सर्वेक्षण"
  },
  "ac-44": {
    "acronym": "UCCS / RCCS",
    "focusMeaning": "विश्वास",
    "fullForm": "शहरी / ग्रामीण उपभोक्ता विश्वास सर्वेक्षण (Urban / Rural Consumer Confidence Survey)",
    "oneLineContext": "MPC हेतु CSI एवं FEI उपभोक्ता भावना को ट्रैक करता है"
  },
  "ac-45": {
    "acronym": "SIOS",
    "focusMeaning": "सेवाएं",
    "fullForm": "सेवाएं और अवसंरचना दृष्टिकोण सर्वेक्षण (Services and Infrastructure Outlook Survey)",
    "oneLineContext": "RBI का त्रैमासिक दृष्टिकोण सर्वेक्षण (51वां दौर Q3 FY27)"
  },
  "ac-58": {
    "acronym": "CPFIR",
    "focusMeaning": "धोखाधड़ी",
    "fullForm": "केंद्रीय भुगतान धोखाधड़ी सूचना रजिस्ट्री (Central Payments Fraud Information Registry)",
    "oneLineContext": "DPSS/485 (24 दिसंबर 2026) में उल्लिखित RBI धोखाधड़ी-रिपोर्टिंग प्रणाली"
  },
  "ac-59": {
    "acronym": "KRA",
    "focusMeaning": "पंजीकरण",
    "fullForm": "KYC पंजीकरण एजेंसी (KYC Registration Agency)",
    "oneLineContext": "केंद्रीकृत भाग II निवेशक KYC केंद्र (SEBI नियम 24 दिसंबर 2026 से प्रभावी)"
  },
  "ac-46": {
    "acronym": "RBI-DPI",
    "focusMeaning": "डिजिटल",
    "fullForm": "भारतीय रिज़र्व बैंक – डिजिटल भुगतान सूचकांक (Reserve Bank of India – Digital Payments Index)",
    "oneLineContext": "अर्ध-वार्षिक सूचकांक, आधार मार्च 2018 = 100 (मार्च 2026: 536.85)"
  },
  "ac-47": {
    "acronym": "ORBIO",
    "focusMeaning": "लोकपाल",
    "fullForm": "भारतीय रिज़र्व बैंक लोकपाल कार्यालय (Office of the Reserve Bank of India Ombudsman)",
    "oneLineContext": "FY26 में 96.36% शिकायतों का निपटान करने वाले 24 कार्यालय"
  },
  "ac-48": {
    "acronym": "CMB",
    "focusMeaning": "प्रबंधन",
    "fullForm": "नकद प्रबंधन बिल (Cash Management Bill)",
    "oneLineContext": "भारत सरकार का <91 दिन परिपक्वता वाला अल्पकालिक शून्य-कूपन बिल"
  },
  "ac-49": {
    "acronym": "e-RUPI",
    "fullForm": "NPCI प्रीपेड डिजिटल वाउचर — व्यक्ति एवं उद्देश्य-विशिष्ट (NPCI Prepaid Digital Voucher (person- & purpose-specific))",
    "oneLineContext": "यह CBDC (e₹) नहीं है! SMS/QR वाउचर; सरकारी सीमा ₹1 लाख"
  },
  "ac-50": {
    "acronym": "TPBI",
    "focusMeaning": "प्रगति",
    "fullForm": "भारत में बैंकिंग की प्रवृत्ति और प्रगति पर रिपोर्ट (Report on Trend and Progress of Banking in India)",
    "oneLineContext": "BR अधिनियम 1949 की धारा 36(2) के तहत RBI की वार्षिक रिपोर्ट"
  },
  "ac-51": {
    "acronym": "NOF",
    "focusMeaning": "स्वामित्व",
    "fullForm": "शुद्ध स्वामित्व वाली निधि (Net Owned Fund)",
    "oneLineContext": "NBFC वैधानिक पूंजी सीमा (31 मार्च 2027 तक ₹10 करोड़)"
  },
  "ac-52": {
    "acronym": "NAMASTE",
    "focusMeaning": "मशीनीकृत",
    "fullForm": "मशीनीकृत स्वच्छता पारिस्थितिकी तंत्र के लिए राष्ट्रीय कार्ययोजना (National Action for Mechanised Sanitation Ecosystem)",
    "oneLineContext": "MoSJE + MoHUA, 2025–26 तक ₹349.70 करोड़ का परिव्यय"
  },
  "ac-53": {
    "acronym": "PM-DAKSH",
    "focusMeaning": "कुशलता",
    "fullForm": "प्रधानमंत्री दक्षता और कुशलता संपन्न हितग्राही (Pradhan Mantri Dakshta Aur Kushalta Sampann Hitgrahi)",
    "oneLineContext": "SC/OBC/EWS/DNT/सफाई मित्रों के लिए MoSJE की कौशल विकास योजना"
  },
  "ac-54": {
    "acronym": "PM-AJAY",
    "focusMeaning": "अभ्युदय",
    "fullForm": "प्रधानमंत्री अनुसूचित जाति अभ्युदय योजना (Pradhan Mantri Anusuchit Jaati Abhyuday Yojana)",
    "oneLineContext": "MoSJE की 2021–22 की एकीकृत SC ग्राम एवं छात्रावास योजना"
  },
  "ac-55": {
    "acronym": "SMILE",
    "focusMeaning": "आजीविका",
    "fullForm": "आजीविका और उद्यम के लिए वंचित व्यक्तियों की सहायता (Support for Marginalized Individuals for Livelihood and Enterprise)",
    "oneLineContext": "MoSJE की ₹365 करोड़ की समग्र योजना (ट्रांसजेंडर एवं भिक्षावृत्ति)"
  },
  "ac-56": {
    "acronym": "AVYAY",
    "focusMeaning": "वयो",
    "fullForm": "अटल वयो अभ्युदय योजना (Atal Vayo Abhyuday Yojana)",
    "oneLineContext": "वरिष्ठ नागरिकों के लिए MoSJE की समग्र योजना (RVY शामिल)"
  },
  "ac-57": {
    "acronym": "ESMA",
    "focusMeaning": "प्रतिभूतियां",
    "fullForm": "यूरोपीय प्रतिभूति और बाजार प्राधिकरण (European Securities and Markets Authority)",
    "oneLineContext": "CCIL मान्यता हेतु RBI के साथ जनवरी 2026 में MoU पर हस्ताक्षर"
  },
  "ac-60": {
    "acronym": "SAJAG",
    "fullForm": "शिकायतों की सांख्यिकीय चेतावनी एवं वस्तुनिष्ठ विश्लेषण (Statistical Alert & Objective Analysis of Grievances)",
    "oneLineContext": "24 दिसंबर 2026 (राष्ट्रीय उपभोक्ता दिवस) को शुरू किया गया NCH डैशबोर्ड"
  },
  "ac-61": {
    "acronym": "EPM",
    "focusMeaning": "संवर्धन",
    "fullForm": "निर्यात संवर्धन मिशन (Export Promotion Mission)",
    "oneLineContext": "₹25,060 करोड़ (FY26–31): निर्यात प्रोत्साहन + निर्यात दिशा (DGFT)"
  }
};

export const GA_REPORT_MATRIX_HI: Record<string, GaReportMatrixHiOverlay> = {
  "rm-1": {
    "report": "वित्तीय स्थिरता रिपोर्ट (FSR)",
    "publisher": "RBI (FSDC उप-समिति)",
    "frequency": "अर्ध-वार्षिक",
    "indiaStat": "SCB GNPA 1.8% · NNPA 0.4% · तनाव मार्च 28: आधार 1.9% / गंभीर 3.8%–4.1%",
    "benchmark": "सभी SCB CRAR 17.7% (46-बैंक नमूना 17.5%, CET1 >5.5%) · NBFC CRAR 24.6%",
    "year": "जून 2026"
  },
  "rm-2": {
    "report": "RBI वार्षिक रिपोर्ट",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "वार्षिक (मई)",
    "indiaStat": "अधिशेष ₹2,86,588 करोड़ · बैलेंस शीट ₹91.97 लाख करोड़",
    "benchmark": "CRB 6.5%",
    "year": "2025–26"
  },
  "rm-3": {
    "report": "भारत में बैंकिंग की प्रवृत्ति और प्रगति",
    "publisher": "RBI (BR अधिनियम धारा 36(2))",
    "frequency": "वार्षिक (दिसंबर)",
    "indiaStat": "SCB बैलेंस शीट +11.2% · RoA 1.4% · RoE 13.5% · CRAR 17.4%",
    "benchmark": "GNPA 2.2% मार्च 25 (जून 25 FSR 2.3%) / 2.1% सितंबर 25 (सर्वेक्षण 25–26: 2.2%)",
    "year": "2024–25"
  },
  "rm-4": {
    "report": "मुद्रा और वित्त पर रिपोर्ट",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "वार्षिक (DEPR)",
    "indiaStat": "विषय: भारत का बाहरी क्षेत्र: वैश्विक उथल-पुथल का सामना",
    "benchmark": "RBI का प्रमुख शोध प्रकाशन (2024–25 संस्करण)",
    "year": "2024–25"
  },
  "rm-5": {
    "report": "आर्थिक सर्वेक्षण",
    "publisher": "DEA, वित्त मंत्रालय",
    "frequency": "वार्षिक (जनवरी)",
    "indiaStat": "FY26 7.4% · FY27 6.8%–7.2%",
    "benchmark": "H1 FY26 चालू खाता घाटा 0.8%",
    "year": "2025–26"
  },
  "rm-6": {
    "report": "वैश्विक नवाचार सूचकांक (GII)",
    "publisher": "WIPO",
    "frequency": "वार्षिक",
    "indiaStat": "38वां / 139 (मध्य/दक्षिण एशिया में 1ला)",
    "benchmark": "4 शीर्ष-100 क्लस्टर",
    "year": "2026"
  },
  "rm-7": {
    "report": "जलवायु परिवर्तन प्रदर्शन सूचकांक",
    "publisher": "जर्मनवॉच / न्यूक्लाइमेट",
    "frequency": "वार्षिक (नवंबर)",
    "indiaStat": "28वां (मध्यम रेटिंग)",
    "benchmark": "5 स्थान नीचे",
    "year": "2027 संस्करण"
  },
  "rm-8": {
    "report": "विश्व प्रेस स्वतंत्रता सूचकांक",
    "publisher": "RSF (पेरिस)",
    "frequency": "वार्षिक (अप्रैल)",
    "indiaStat": "157वां / 180 (स्कोर 31.96)",
    "benchmark": "नॉर्वे #1",
    "year": "2026"
  },
  "rm-9": {
    "report": "भ्रष्टाचार धारणा सूचकांक",
    "publisher": "ट्रांसपेरेंसी इंटरनेशनल",
    "frequency": "वार्षिक",
    "indiaStat": "91वां / 182 (स्कोर 39/100)",
    "benchmark": "96वें स्थान से सुधार",
    "year": "2025"
  },
  "rm-10": {
    "report": "मानव विकास सूचकांक",
    "publisher": "UNDP",
    "frequency": "वार्षिक",
    "indiaStat": "127वां / 193 (0.700)",
    "benchmark": "पहली बार उच्च मानव विकास श्रेणी (≥0.700)",
    "year": "दिसंबर 2026"
  },
  "rm-11": {
    "report": "वैश्विक लैंगिक अंतराल सूचकांक",
    "publisher": "WEF",
    "frequency": "वार्षिक",
    "indiaStat": "131वां / 145 (64.5%)",
    "benchmark": "#1 आइसलैंड, #2 फिनलैंड, #3 नॉर्वे",
    "year": "2026"
  },
  "rm-12": {
    "report": "वैश्विक भुखमरी सूचकांक",
    "publisher": "वेल्थहंगरहिल्फे / हेल्वेटास / IFHV",
    "frequency": "वार्षिक",
    "indiaStat": "100वां / 122 (स्कोर 24.1)",
    "benchmark": "गंभीर श्रेणी · वेस्टिंग ~19%",
    "year": "2026"
  },
  "rm-13": {
    "report": "विश्व प्रसन्नता रिपोर्ट",
    "publisher": "वेलबीइंग रिसर्च सेंटर",
    "frequency": "वार्षिक (मार्च)",
    "indiaStat": "116वां / 147",
    "benchmark": "वार्षिक सर्वेक्षण",
    "year": "2026"
  },
  "rm-14": {
    "report": "हेनले पासपोर्ट सूचकांक",
    "publisher": "हेनले एंड पार्टनर्स",
    "frequency": "त्रैमासिक",
    "indiaStat": "84वां (55 गंतव्य)",
    "benchmark": "जुलाई 2026 में 81वां (55 गंतव्य) था",
    "year": "अक्टूबर 2026"
  },
  "rm-15": {
    "report": "ग्लोबल फायरपावर सूचकांक",
    "publisher": "ग्लोबल फायरपावर",
    "frequency": "वार्षिक",
    "indiaStat": "4वां / 145",
    "benchmark": "पारंपरिक सैन्य शक्ति",
    "year": "2026"
  },
  "rm-16": {
    "report": "वैश्विक वित्तीय स्थिरता रिपोर्ट",
    "publisher": "IMF",
    "frequency": "अर्ध-वार्षिक",
    "indiaStat": "3 जोखिम: AI सुधार, बॉन्ड यील्ड, साइबर",
    "benchmark": "अक्टूबर 2026: लचीलापन, जोखिम एवं परिवर्तन",
    "year": "अक्टूबर 2026"
  },
  "rm-17": {
    "report": "विश्व आर्थिक परिदृश्य (WEO)",
    "publisher": "IMF",
    "frequency": "अर्ध-वार्षिक",
    "indiaStat": "वैश्विक 3.1% (2026), 3.4% (2027) · भारत FY27 7.0%",
    "benchmark": "वैश्विक CPI 4.7% → 4.1%",
    "year": "अक्टूबर 2026"
  },
  "rm-18": {
    "report": "ग्लोबल इकोनॉमिक प्रॉस्पेक्ट्स / IDU",
    "publisher": "विश्व बैंक",
    "frequency": "अर्ध-वार्षिक",
    "indiaStat": "GEP (जून 26): वैश्विक 2.5%, भारत FY27 6.6% · IDU (अक्टूबर 26): भारत 7.1%",
    "benchmark": "~20 वर्षों में सबसे कमजोर गैर-मंदी अवधि",
    "year": "जून / अक्टूबर 2026"
  },
  "rm-19": {
    "report": "वैश्विक जोखिम रिपोर्ट (21वां संस्करण)",
    "publisher": "विश्व आर्थिक मंच (WEF)",
    "frequency": "वार्षिक (जनवरी)",
    "indiaStat": "भारत #1: साइबर सुरक्षा · #2: असमानता",
    "benchmark": "वैश्विक 2-वर्षीय #1: भू-आर्थिक टकराव (18%)",
    "year": "2026"
  },
  "rm-20": {
    "report": "राजकोषीय स्वास्थ्य सूचकांक",
    "publisher": "नीति आयोग",
    "frequency": "वार्षिक",
    "indiaStat": "दूसरा संस्करण मार्च 26: #1 ओडिशा, #2 गोवा, #3 झारखंड (छत्तीसगढ़ #6)",
    "benchmark": "पूर्वोत्तर/हिमालयी #1 अरुणाचल · प्रथम संस्करण: OD 67.8, CG 55.2, GA 53.6",
    "year": "2026"
  },
  "rm-21": {
    "report": "OBICUS (त्रैमासिक सर्वेक्षण)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "त्रैमासिक",
    "indiaStat": "Q1 FY27: 74.6% (SA 76.3%)",
    "benchmark": "74वां दौर (7 अक्टूबर 26) बनाम 73वां 77.4% (SA 75.2%)",
    "year": "Q1 FY27"
  },
  "rm-23": {
    "report": "ग्लोबल फाइंडेक्स 2025",
    "publisher": "विश्व बैंक",
    "frequency": "त्रैवार्षिक / आवधिक",
    "indiaStat": "भारत 89% वयस्क खाता स्वामित्व (89.2% महिलाएं, 89.9% ग्रामीण)",
    "benchmark": "~16% निष्क्रिय · ~31.1% डिजिटल रूप से सक्षम खाते (48.5% डिजिटल भुगतान)",
    "year": "2025"
  },
  "rm-24": {
    "report": "विश्व निवेश रिपोर्ट",
    "publisher": "UNCTAD",
    "frequency": "वार्षिक",
    "indiaStat": "भारत विश्व में 11वां ($38.89 बिलियन अंतर्वाह, 2025 डेटा); DPIIT FY26: सिंगापुर #1 स्रोत",
    "benchmark": "जिनेवा",
    "year": "2026"
  },
  "rm-25": {
    "report": "निवेश अनुकूलता सूचकांक",
    "publisher": "नीति आयोग",
    "frequency": "उद्घाटन संस्करण",
    "indiaStat": "शीर्ष: गुजरात (GJ), महाराष्ट्र (MH), तमिलनाडु (TN), गोवा (GA), ओडिशा (OD)",
    "benchmark": "17 जुलाई 2026 को जारी",
    "year": "2026"
  },
  "rm-26": {
    "report": "भुगतान प्रणाली रिपोर्ट (जून 2026)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "अर्ध-वार्षिक",
    "indiaStat": "UPI 13,300 करोड़ लेन-देन · ₹172.6 लाख करोड़",
    "benchmark": "86.7% मात्रा / 9.6% मूल्य (30 नवंबर 26)",
    "year": "2026"
  },
  "rm-27": {
    "report": "सांख्यिकी पुस्तिका (भारतीय अर्थव्यवस्था)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "वार्षिक (28वां संस्करण)",
    "indiaStat": "समष्टि, बैंकिंग एवं BoP श्रृंखला",
    "benchmark": "31 जुलाई 2026 को जारी",
    "year": "2025–26"
  },
  "rm-28": {
    "report": "सांख्यिकी पुस्तिका (भारतीय राज्य)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "वार्षिक (11वां संस्करण)",
    "indiaStat": "राज्य GSDP, राजकोषीय एवं सामाजिक डेटा",
    "benchmark": "30 नवंबर 2026 को जारी",
    "year": "2025–26"
  },
  "rm-29": {
    "report": "IESH एवं UCCS / RCCS (नवंबर 2026)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "द्विमासिक",
    "indiaStat": "IESH 1-वर्षीय 10.2% · UCCS CSI 87.9",
    "benchmark": "RCCS FEI 114.8 (4 दिसंबर 26)",
    "year": "2026"
  },
  "rm-30": {
    "report": "SPF (103वां दौर)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "द्विमासिक",
    "indiaStat": "FY27 GDP 7.3% · FY28 7.1%",
    "benchmark": "4 दिसंबर 2026 को जारी",
    "year": "2026"
  },
  "rm-41": {
    "report": "सरकारी वित्त (H1 FY27 समीक्षा)",
    "publisher": "RBI बुलेटिन (DEPR)",
    "frequency": "अर्ध-वार्षिक लेख",
    "indiaStat": "केंद्र GFD 42.1% BE · राज्य 32.3% BE",
    "benchmark": "H1 FY26: 36.5% / 43.9% (24 दिसंबर 26)",
    "year": "2026–27"
  },
  "rm-42": {
    "report": "शिकायत प्रकारिकी (RB-IOS FY26)",
    "publisher": "RBI बुलेटिन",
    "frequency": "विशेष अध्ययन",
    "indiaStat": "डिजिटल भुगतान/कार्ड 21.6% के साथ #1",
    "benchmark": "~1.08 लाख मान्य मामले (24 दिसंबर 26)",
    "year": "2025–26"
  },
  "rm-31": {
    "report": "RBI डिजिटल भुगतान सूचकांक (DPI)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "अर्ध-वार्षिक",
    "indiaStat": "536.85 (मार्च 2026) बनाम 516.76 (सितंबर 2025)",
    "benchmark": "आधार मार्च 2018 = 100",
    "year": "मार्च 2026"
  },
  "rm-32": {
    "report": "वित्तीय समावेशन सूचकांक (FI-Index)",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "वार्षिक (जुलाई)",
    "indiaStat": "70.0 (मार्च 2026) बनाम 67.0 (मार्च 2025)",
    "benchmark": "पैमाना 0–100 · उपयोग-आधारित",
    "year": "मार्च 2026"
  },
  "rm-33": {
    "report": "RB-IOS वार्षिक रिपोर्ट",
    "publisher": "भारतीय रिज़र्व बैंक",
    "frequency": "वार्षिक",
    "indiaStat": "3.77 लाख निपटान (96.36%) · 67 पंचाट",
    "benchmark": "42.76% अमान्य (non-maintainable)",
    "year": "2025–26"
  },
  "rm-34": {
    "report": "SEBI वार्षिक रिपोर्ट",
    "publisher": "SEBI",
    "frequency": "वार्षिक (अगस्त)",
    "indiaStat": "IPO संख्या #1 · पूंजी जुटाने में #3 · इक्विटी AUM ~₹32 लाख करोड़",
    "benchmark": "54 AMC · >21.6 करोड़ डीमैट",
    "year": "2025–26"
  },
  "rm-35": {
    "report": "NABARD वार्षिक रिपोर्ट",
    "publisher": "NABARD",
    "frequency": "वार्षिक",
    "indiaStat": "बैलेंस शीट >₹10.9 लाख करोड़ (+11.3%) · पुनर्वित्त ~₹4.5 लाख करोड़",
    "benchmark": "145.6 लाख बचत SHG",
    "year": "2025–26"
  },
  "rm-36": {
    "report": "SDG इंडिया सूचकांक (चौथा संस्करण)",
    "publisher": "नीति आयोग",
    "frequency": "आवधिक",
    "indiaStat": "औसत 71 · केरल एवं उत्तराखंड #1 (79), तमिलनाडु 78",
    "benchmark": "66 (2020–21) से ऊपर",
    "year": "2023–24"
  },
  "rm-37": {
    "report": "निर्यात तत्परता सूचकांक (चौथा संस्करण)",
    "publisher": "नीति आयोग",
    "frequency": "वार्षिक / आवधिक",
    "indiaStat": "महाराष्ट्र #1 (बड़े राज्य) · उत्तराखंड #1 (छोटे, पूर्वोत्तर एवं केंद्र शासित प्रदेश)",
    "benchmark": "महाराष्ट्र के बाद तमिलनाडु एवं गुजरात",
    "year": "जनवरी 2026"
  },
  "rm-38": {
    "report": "भारत नवाचार सूचकांक (तीसरा संस्करण)",
    "publisher": "नीति आयोग",
    "frequency": "आवधिक",
    "indiaStat": "कर्नाटक #1 (18.01) · मणिपुर (पूर्वोत्तर) · चंडीगढ़ (केंद्र शासित प्रदेश)",
    "benchmark": "2021 संस्करण जुलाई 2022 में जारी (नवीनतम प्रकाशित)",
    "year": "2021 संस्करण"
  },
  "rm-39": {
    "report": "विश्व विकास रिपोर्ट (WDR)",
    "publisher": "विश्व बैंक",
    "frequency": "वार्षिक",
    "indiaStat": "2026: AI का वादा (अपनाना, अनुकूलन, प्रगति)",
    "benchmark": "2025: विकास के लिए मानक",
    "year": "2026"
  },
  "rm-43": {
    "report": "भारत की निर्यात यात्रा 2026",
    "publisher": "MoCI / PIB",
    "frequency": "वर्षांत समीक्षा",
    "indiaStat": "FY26 $862.8 बिलियन · अप्रैल–नवंबर FY27 $645.07 बिलियन (+15.26%)",
    "benchmark": "लगातार 5वां रिकॉर्ड वर्ष (27 दिसंबर 26)",
    "year": "2026"
  }
};

export const GA_ONELINER_FACTS_HI: Record<string, GaOneLinerHiOverlay> = {
  "ol-01": {
    "prompt": "64वीं MPC (4 दिसम्बर 2026) रेपो / SDF / MSF / बैंक दर?",
    "answer": "6.00% / 5.75% / 6.25% / 6.25%",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-02": {
    "prompt": "64वीं MPC (दिसम्बर 2026) दर-वृद्धि मतदान एवं असहमत सदस्य?",
    "answer": "5–1 (डॉ. नागेश कुमार 25 bps चाहते थे)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-03": {
    "prompt": "64वीं MPC (दिसम्बर 2026) रुख (stance) मतदान एवं असहमत सदस्य?",
    "answer": "5–1 अंशांकित सख्ती (प्रो. राम सिंह: तटस्थ)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-04": {
    "prompt": "63वीं MPC (अक्टूबर 2026) दर मतदान एवं रुख मतदान?",
    "answer": "दर 6–0 (+25 bps → 5.50%) · रुख 4–2",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-05": {
    "prompt": "62वीं MPC (अगस्त 2026) रेपो दर एवं FY27 CPI अनुमान?",
    "answer": "5.25% यथावत (तटस्थ, 6–0) · CPI 5.0%",
    "monthTag": "अगस्त 2026"
  },
  "ol-06": {
    "prompt": "दिसम्बर 2026 MPC के FY27 GDP एवं CPI अनुमान (Q3 / Q4)?",
    "answer": "GDP 7.5% (7.5%, 7.1%) · CPI 5.3% (6.3%, 6.1%)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-07": {
    "prompt": "CRR दर एवं दैनिक न्यूनतम रखरखाव (1 दिसम्बर 2026 से प्रभावी)?",
    "answer": "3.00% · दैनिक न्यूनतम 90%",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-08": {
    "prompt": "स्थिर रिवर्स रेपो बनाम सक्रिय LAF फ्लोर?",
    "answer": "स्थिर 3.35% · सक्रिय फ्लोर SDF 5.75%",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-09": {
    "prompt": "RBI डिजिटल भुगतान सूचकांक (मार्च 2026)?",
    "answer": "536.85 (सितम्बर 25: 516.76; आधार मार्च 2018 = 100)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-10": {
    "prompt": "RBI FI-Index (मार्च 2026, जारी 16 जुलाई 2026)?",
    "answer": "70.0 (मार्च 25: 67.0; उपयोग-आधारित)",
    "monthTag": "जुलाई 2026"
  },
  "ol-11": {
    "prompt": "RBI DoS समेकन (31 जुलाई 2026) संख्या?",
    "answer": "628 अप्रचलित परिपत्र निरस्त → 64 मास्टर निदेश",
    "monthTag": "जुलाई 2026"
  },
  "ol-12": {
    "prompt": "KYC मनी म्यूल SOP (RBI/2026-27/311) समय-सीमाएँ?",
    "answer": "7 दिन ग्राहक / 7 दिन बैंक समीक्षा / पुलिस संदर्भ से 30 दिन (31वें दिन हटाना)",
    "monthTag": "नवम्बर 2026"
  },
  "ol-13": {
    "prompt": "IDPIC धोखाधड़ी-सूचना प्लेटफ़ॉर्म (2 सितम्बर 2026) किन्हें विस्तारित किया गया?",
    "answer": "शहरी सहकारी बैंक (UCBs)",
    "monthTag": "सितम्बर 2026"
  },
  "ol-14": {
    "prompt": "बेसल III परिचालन जोखिम मानकीकृत दृष्टिकोण (OpRisk Standardised Approach) प्रभावी तिथि?",
    "answer": "1 अप्रैल 2027 (BIA, TSA एवं AMA का स्थान लेता है)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-15": {
    "prompt": "बिज़नेस फैसिलिटेटर (BF) को BC मॉडल में विलय करने की प्रभावी तिथि?",
    "answer": "1 अप्रैल 2027 (BC-BT एवं BC-BO; 15 दिसम्बर 2026)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-16": {
    "prompt": "बैंक ऑफ बड़ौदा पर RBI जुर्माना (जुलाई 2026 में घोषित)?",
    "answer": "₹63.60 लाख (अधिक ब्याज वसूली + CKYCR विलंब)",
    "monthTag": "जुलाई 2026"
  },
  "ol-17": {
    "prompt": "वन मोबिक्विक सिस्टम्स पर RBI जुर्माना (नवम्बर 2026)?",
    "answer": "₹9.00 लाख (PPI हस्तांतरण सीमा + धोखाधड़ी रिपोर्ट में विलंब)",
    "monthTag": "नवम्बर 2026"
  },
  "ol-18": {
    "prompt": "फ्यूज़न फाइनेंस (अगस्त एवं नवम्बर 2026) तथा ओला फाइनेंशियल (सितम्बर 2026) जुर्माना?",
    "answer": "फ्यूज़न ₹2.70 लाख + ₹7.50 लाख · ओला ₹3.10 लाख",
    "monthTag": "नवम्बर 2026"
  },
  "ol-19": {
    "prompt": "RBI के विदेशी केंद्रीय बैंक एवं बाज़ार नियामक MoU (2026)?",
    "answer": "यूरोपीय सेंट्रल बैंक (10 मई 2026, बेसल) एवं ESMA (जनवरी 2026, CCIL)",
    "monthTag": "स्टेटिक"
  },
  "ol-20": {
    "prompt": "RBI वित्त वर्ष 2025–26 अधिशेष हस्तांतरण एवं स्वर्ण भंडार?",
    "answer": "₹2,86,588 करोड़ (CRB 6.5%) · 880.52 टन स्वर्ण",
    "monthTag": "स्टेटिक"
  },
  "ol-21": {
    "prompt": "RB-IOS 2026 मुआवज़ा सीमाएँ (हानि / मानसिक उत्पीड़न)?",
    "answer": "₹30 लाख हानि · ₹3 लाख मानसिक उत्पीड़न (90 दिन समय-सीमा)",
    "monthTag": "जुलाई 2026"
  },
  "ol-22": {
    "prompt": "RB-IOS वार्षिक रिपोर्ट 2025–26 निस्तारण दर एवं अवार्ड?",
    "answer": "96.36% (3,77,001 निस्तारित) · 67 अवार्ड",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-23": {
    "prompt": "“एक राज्य, एक RRB” समेकन के बाद कुल RRB की संख्या?",
    "answer": "28 RRBs (50:35:15 केंद्र:प्रायोजक:राज्य)",
    "monthTag": "अगस्त 2026"
  },
  "ol-24": {
    "prompt": "कैश मैनेजमेंट बिल्स (CMBs) परिपक्वता अवधि एवं प्रारंभ?",
    "answer": "अनिवार्यतः <91 दिन · प्रथम निर्गमन 12 मई 2010",
    "monthTag": "स्टेटिक"
  },
  "ol-25": {
    "prompt": "e-RUPI विकासकर्ता, प्रारंभ एवं सरकारी वाउचर सीमा?",
    "answer": "NPCI (अगस्त 2021) · ₹1 लाख (फरवरी 2022 में बढ़ाया गया)",
    "monthTag": "स्टेटिक"
  },
  "ol-26": {
    "prompt": "मानक NBFC न्यूनतम NOF एवं समय-सीमा?",
    "answer": "₹10 करोड़ (विद्यमान संस्थाएँ 31 मार्च 2027 तक; P2P/AA हेतु ₹2 करोड़)",
    "monthTag": "स्टेटिक"
  },
  "ol-27": {
    "prompt": "SFB बनाम पेमेंट्स बैंक न्यूनतम चुकता इक्विटी पूंजी?",
    "answer": "SFB ₹300 करोड़ (नवम्बर 25 से पूर्व ₹200 करोड़) · पेमेंट्स बैंक ₹100 करोड़",
    "monthTag": "स्टेटिक"
  },
  "ol-28": {
    "prompt": "SFB PSL लक्ष्य बनाम घरेलू SCB PSL लक्ष्य?",
    "answer": "SFB 60% (संशोधित) · घरेलू SCB 40%",
    "monthTag": "स्टेटिक"
  },
  "ol-29": {
    "prompt": "डिजिटल लेंडिंग DLG (FLDG) सीमा?",
    "answer": "ऋण पोर्टफोलियो का 5%",
    "monthTag": "स्टेटिक"
  },
  "ol-30": {
    "prompt": "RBL बैंक की 60% हिस्सेदारी खरीदने वाला विदेशी बैंक (जून 2026)?",
    "answer": "एमिरेट्स NBD (मतदान अधिकार 26% पर सीमित, BR अधिनियम धारा 12(2); भारतीय शाखाओं का विलय 1 अप्रैल 2027 तक स्थगित)",
    "monthTag": "जुलाई 2026"
  },
  "ol-31": {
    "prompt": "CCEA द्वारा स्वीकृत IDBI बैंक का रणनीतिक खरीदार (14 अक्टूबर 2026)?",
    "answer": "फेयरफैक्स यूनिट (₹52,878 करोड़)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-32": {
    "prompt": "यूनिवर्सल बैंक हेतु सैद्धांतिक मंज़ूरी पाने वाला प्रथम SFB?",
    "answer": "AU स्मॉल फाइनेंस बैंक (अगस्त 2025)",
    "monthTag": "स्टेटिक"
  },
  "ol-33": {
    "prompt": "विकसित भारत हेतु बैंकिंग पर उच्च-स्तरीय समिति के अध्यक्ष?",
    "answer": "श्री सुरेश एन. पटेल (पूर्व CVC, अक्टूबर 2026)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-34": {
    "prompt": "कॉल / नोटिस / टर्म मनी की अवधियाँ?",
    "answer": "1 दिन / 2–14 दिन / 15 दिन–1 वर्ष",
    "monthTag": "स्टेटिक"
  },
  "ol-35": {
    "prompt": "DICGC जमा बीमा सीमा एवं TReDS/CGTMSE MSE कवर?",
    "answer": "DICGC ₹5 लाख · CGTMSE ₹10 करोड़ तक",
    "monthTag": "स्टेटिक"
  },
  "ol-36": {
    "prompt": "PM E-DRIVE संशोधित परिव्यय एवं समाप्ति तिथि (1 अक्टूबर 2026)?",
    "answer": "₹11,900 करोड़ · मार्च 2028 तक संचालित",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-37": {
    "prompt": "NSAP का नया नाम एवं परिव्यय (14 अक्टूबर 2026)?",
    "answer": "PM सामाजिक सहायता योजना · ₹53,428 करोड़",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-38": {
    "prompt": "PM विकसित ग्राम स्वराज योजना परिव्यय (28 अक्टूबर 2026)?",
    "answer": "₹7,395.55 करोड़ (पंचायती राज मंत्रालय)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-39": {
    "prompt": "PM-KISAN 24वीं किस्त (30 अक्टूबर 2026)?",
    "answer": "9.34 करोड़ किसानों को ₹18,690 करोड़ (5-वर्षीय विस्तार ₹3.15 लाख करोड़)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-40": {
    "prompt": "17 सितम्बर 2026 से प्रभावी EPFO वेतन सीमा बढ़ाकर (PIB अपडेट 31 अक्टूबर) कितनी की गई?",
    "answer": "₹25,000/माह (सामाजिक सुरक्षा 68.4%)",
    "monthTag": "सितम्बर 2026"
  },
  "ol-41": {
    "prompt": "स्टैंड-अप इंडिया विस्तार एवं कोष (11 नवम्बर 2026)?",
    "answer": "2031 तक विस्तारित · ₹4,111 करोड़ गारंटी कोष",
    "monthTag": "नवम्बर 2026"
  },
  "ol-42": {
    "prompt": "स्वीकृत ग्रिड-स्तरीय भंडारण VGF (4 नवम्बर 2026)?",
    "answer": "92 GWh हेतु ₹14,500 करोड़ (विद्युत मंत्रालय)",
    "monthTag": "नवम्बर 2026"
  },
  "ol-43": {
    "prompt": "महत्वपूर्ण खनिज लिथियम/निकेल प्रसंस्करण पूंजीगत व्यय (4 नवम्बर 26)?",
    "answer": "₹2,814 करोड़ (खान मंत्रालय)",
    "monthTag": "नवम्बर 2026"
  },
  "ol-44": {
    "prompt": "NIPU-2026 एवं CIE विनिर्माण योजना (25 नवम्बर 2026)?",
    "answer": "NIPU ₹54,000 करोड़ (6 यूरिया संयंत्र) · CIE ₹11,000 करोड़",
    "monthTag": "नवम्बर 2026"
  },
  "ol-45": {
    "prompt": "MDoNER पैकेज एवं PM-DevINE 2.0 (9 दिसम्बर 2026)?",
    "answer": "₹30,000 करोड़ का पैकेज",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-46": {
    "prompt": "सेमीकॉन 2.0 एवं MPMS कैबिनेट परिव्यय?",
    "answer": "सेमीकॉन 2.0 ₹1,27,500 करोड़ · MPMS ₹62,500 करोड़",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-47": {
    "prompt": "NOES “समुद्र मंथन” परिव्यय?",
    "answer": "वित्त वर्ष 2030–31 तक ₹84,084 करोड़",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-48": {
    "prompt": "संशोधित UDAN / विकसित UDAN (4 जुलाई 2026)?",
    "answer": "₹28,840 करोड़ (FY27–36) · 100 हवाई अड्डे + 200 हेलीपैड",
    "monthTag": "जुलाई 2026"
  },
  "ol-49": {
    "prompt": "NPS वात्सल्य सरलीकृत न्यूनतम वार्षिक अंशदान?",
    "answer": "₹250/वर्ष, कोई अधिकतम सीमा नहीं (PFRDA)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-50": {
    "prompt": "PMJDY 12-वर्षीय विवरण (अगस्त 2026)?",
    "answer": "59.09 करोड़ खाते · ₹3.17 लाख करोड़ जमा · 41.29 करोड़ RuPay कार्ड",
    "monthTag": "अगस्त 2026"
  },
  "ol-51": {
    "prompt": "MoSJE की NAMASTE एवं SMILE योजनाओं के परिव्यय?",
    "answer": "NAMASTE ₹349.70 करोड़ · SMILE ₹365 करोड़ (FY26 तक)",
    "monthTag": "स्टेटिक"
  },
  "ol-52": {
    "prompt": "दुर्लभ रोगों के लिए राष्ट्रीय नीति (22 दिसम्बर 2026)?",
    "answer": "63 से बढ़ाकर 68 रोग शामिल",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-53": {
    "prompt": "खेलो इंडिया + NSF स्वीकृत परिव्यय?",
    "answer": "₹36,441 करोड़",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-54": {
    "prompt": "केंद्रीय बजट 2026–27 कुल व्यय एवं पूंजीगत व्यय?",
    "answer": "₹53.47 लाख करोड़ व्यय · ₹12.2 लाख करोड़ पूंजीगत व्यय",
    "monthTag": "बजट"
  },
  "ol-55": {
    "prompt": "बजट 2026–27 राजकोषीय घाटा / राजस्व घाटा / ऋण?",
    "answer": "GDP का 4.3% / 1.5% / 55.6%",
    "monthTag": "बजट"
  },
  "ol-56": {
    "prompt": "बजट 2026–27 शुद्ध बनाम सकल बाज़ार उधार (BE)?",
    "answer": "शुद्ध ₹11.7 लाख करोड़ · सकल ₹17.2 लाख करोड़ (संशोधित ~₹16 लाख करोड़, सितम्बर 26)",
    "monthTag": "बजट"
  },
  "ol-57": {
    "prompt": "बजट 2026–27 शीर्ष 3 मंत्रालय?",
    "answer": "रक्षा ₹7.85 लाख · सड़क ₹3.10 लाख · रेलवे ₹2.81 लाख करोड़",
    "monthTag": "बजट"
  },
  "ol-58": {
    "prompt": "बजट 2026–27 गृह, खाद्य, ग्रामीण विकास एवं उर्वरक आवंटन?",
    "answer": "₹2.55 लाख / ₹2.40 लाख / ₹1.97 लाख / ₹1.77 लाख करोड़",
    "monthTag": "बजट"
  },
  "ol-59": {
    "prompt": "बजट 2026–27 कृषि, शिक्षा एवं स्वास्थ्य (BE)?",
    "answer": "₹1,40,529 / ₹1,39,289 / ₹1,06,530 करोड़",
    "monthTag": "बजट"
  },
  "ol-60": {
    "prompt": "16वें वित्त आयोग के अध्यक्ष एवं ऊर्ध्वाधर हिस्सेदारी?",
    "answer": "डॉ. अरविंद पनगढ़िया · 41% विभाज्य पूल · ₹9.47 लाख करोड़ अनुदान",
    "monthTag": "बजट"
  },
  "ol-61": {
    "prompt": "आर्थिक सर्वेक्षण 2025–26: FY26 GDP/GVA एवं FY27 अनुमानित दायरा?",
    "answer": "FY26 7.4% / 7.3% (FAE) · FY27 6.8%–7.2%",
    "monthTag": "बजट"
  },
  "ol-62": {
    "prompt": "आर्थिक सर्वेक्षण 2025–26 GVA: कृषि / उद्योग / सेवाएँ?",
    "answer": "3.1% / 6.2% / 9.1% (सेवाओं की 56.4% हिस्सेदारी)",
    "monthTag": "बजट"
  },
  "ol-63": {
    "prompt": "आर्थिक सर्वेक्षण 2025–26: FY25 प्रेषण (Remittances) एवं H1 FY26 CAD?",
    "answer": "$135.4 बिलियन (विश्व में #1) · CAD GDP का 0.8%",
    "monthTag": "बजट"
  },
  "ol-64": {
    "prompt": "अक्टूबर एवं नवम्बर 2026 सकल GST संग्रह?",
    "answer": "अक्टूबर ₹2,31,290 करोड़ · नवम्बर ₹2,16,548 करोड़",
    "monthTag": "नवम्बर 2026"
  },
  "ol-65": {
    "prompt": "Q1 एवं Q2 FY27 वास्तविक GDP तथा अक्टूबर/नवम्बर 2026 CPI?",
    "answer": "GDP 7.8% / 7.9% · CPI 6.09% / 6.17%",
    "monthTag": "नवम्बर 2026"
  },
  "ol-66": {
    "prompt": "FSR जून 2026 SCB GNPA / NNPA / गंभीर तनाव (मार्च 28)?",
    "answer": "1.8% / 0.4% (0.39%) · गंभीर तनाव 3.8%–4.1% (आधार 1.9%)",
    "monthTag": "जुलाई 2026"
  },
  "ol-67": {
    "prompt": "TPBI 2024–25 SCB तुलन-पत्र वृद्धि, RoA, RoE एवं CRAR?",
    "answer": "+11.2% · RoA 1.4% · RoE 13.5% · CRAR 17.4%",
    "monthTag": "स्टेटिक"
  },
  "ol-68": {
    "prompt": "RCF (2024–25 / 2025–26 चक्र) की विषय-वस्तु (थीम)?",
    "answer": "भारत का बाह्य क्षेत्र: वैश्विक उथल-पुथल से पार पाना",
    "monthTag": "स्टेटिक"
  },
  "ol-69": {
    "prompt": "भुगतान प्रणाली रिपोर्ट (जून 2026) UPI मात्रा/मूल्य हिस्सेदारी?",
    "answer": "13,300 करोड़ लेन-देन (मात्रा का 86.7%) · ₹172.6 लाख करोड़ (मूल्य का 9.6%)",
    "monthTag": "नवम्बर 2026"
  },
  "ol-70": {
    "prompt": "SEBI वार्षिक रिपोर्ट 2025–26: IPO रैंक, AMCs एवं इक्विटी MF AUM?",
    "answer": "संख्या में #1 / जुटाई गई राशि में #3 · 54 AMCs · ~₹32 लाख करोड़",
    "monthTag": "अगस्त 2026"
  },
  "ol-71": {
    "prompt": "NABARD वार्षिक रिपोर्ट 2025–26: तुलन-पत्र, पुनर्वित्त एवं बचत SHGs?",
    "answer": ">₹10.9 लाख करोड़ तुलन-पत्र · ~₹4.5 लाख करोड़ पुनर्वित्त · 145.6 लाख SHGs",
    "monthTag": "स्टेटिक"
  },
  "ol-72": {
    "prompt": "UNDP HDI 2026 (दिसम्बर 2026) भारत की रैंक एवं स्कोर?",
    "answer": "127वाँ / 193 · 0.700 (पहली बार उच्च मानव विकास श्रेणी)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-73": {
    "prompt": "GII 2026 / CCPI 2027 / प्रेस स्वतंत्रता 2026 रैंक?",
    "answer": "38वाँ / 28वाँ / 157वाँ",
    "monthTag": "नवम्बर 2026"
  },
  "ol-74": {
    "prompt": "GHI 2026 / जेंडर गैप 2026 / खुशहाली 2026 रैंक?",
    "answer": "100वाँ / 131वाँ / 116वाँ",
    "monthTag": "नवम्बर 2026"
  },
  "ol-75": {
    "prompt": "हेनले (अक्टूबर 2026) / CPI 2025 / फायरपावर 2026 रैंक?",
    "answer": "84वाँ (55 गंतव्य) / 91वाँ (39) / 4था",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-76": {
    "prompt": "IMF WEO अक्टूबर 2026 वैश्विक GDP (2026 / 2027)?",
    "answer": "3.1% / 3.4% (CPI 4.7% → 4.1%)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-77": {
    "prompt": "विश्व बैंक GEP जून 2026 वैश्विक वृद्धि एवं ग्लोबल फिंडेक्स 2025 भारत?",
    "answer": "वैश्विक 2.5% · भारत में 89% खाता स्वामित्व",
    "monthTag": "स्टेटिक"
  },
  "ol-78": {
    "prompt": "विश्व विकास रिपोर्ट 2025 बनाम 2026 थीम?",
    "answer": "2025 मानक · 2026 AI का वादा",
    "monthTag": "स्टेटिक"
  },
  "ol-79": {
    "prompt": "WEF ग्लोबल रिस्क्स 2026 #1 वैश्विक (2-वर्षीय) एवं #1 भारत?",
    "answer": "भू-आर्थिक टकराव (18%) · साइबर सुरक्षा",
    "monthTag": "स्टेटिक"
  },
  "ol-80": {
    "prompt": "NITI FHI / EPI 2024 / SDG 23–24 #1 राज्य?",
    "answer": "ओडिशा / महाराष्ट्र / केरल एवं उत्तराखंड (79)",
    "monthTag": "स्टेटिक"
  },
  "ol-81": {
    "prompt": "संविधान (107वाँ संशोधन) अधिनियम (दिसम्बर 2026)?",
    "answer": "850-सीट लोकसभा सीमा एवं महिला आरक्षण",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-82": {
    "prompt": "भारत–EU FTA (16 दिसम्बर 2026) एवं भारत–कनाडा CEPA?",
    "answer": "ब्रसेल्स में हस्ताक्षरित (+होराइजन यूरोप) · 97.77% टैरिफ लाइनें",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-83": {
    "prompt": "भारत का 15वाँ महारत्न CPSE (10 दिसम्बर 2026)?",
    "answer": "IRFC (रेल मंत्रालय के अधीन प्रथम; 28 नवरत्न शेष)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-84": {
    "prompt": "भारत का प्रथम निजी कक्षीय रॉकेट एवं NavIC प्रक्षेपण?",
    "answer": "स्काईरूट विक्रम-1 (18 जुलाई) · GSLV-F18/NVS-03 (30 अक्टूबर)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-85": {
    "prompt": "18वाँ BRICS शिखर सम्मेलन (नई दिल्ली) एवं 21वाँ G20 (मियामी)?",
    "answer": "BRICS नई दिल्ली घोषणापत्र · G20 डोरल घोषणापत्र (ब्राज़ील ने हस्ताक्षर करने से इनकार किया)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-86": {
    "prompt": "एशियाई खेल 2026 (आइची–नागोया) में भारत की पदक तालिका?",
    "answer": "4था · 85 पदक (21 स्वर्ण, 27 रजत, 37 कांस्य)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-87": {
    "prompt": "57वें IFFI का गोल्डन पीकॉक एवं सर्वश्रेष्ठ अभिनेता (28 नवम्बर 2026)?",
    "answer": "“Aquí” · ऋषभ शेट्टी",
    "monthTag": "नवम्बर 2026"
  },
  "ol-88": {
    "prompt": "BBNJ “उच्च समुद्र संधि” की प्रमुख तिथियाँ (वैश्विक / भारत / PIB)?",
    "answer": "वैश्विक 17 जनवरी 26 · UN जमा 4 दिसम्बर (प्रभावी 3 जनवरी 27) · PIB 10 दिसम्बर",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-89": {
    "prompt": "ADB जुलाई 2026 UCF ऋण एवं दिसम्बर 2026 AU SFB समझौता?",
    "answer": "$1B अर्बन चैलेंज फंड · $200M सौर/MSME",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-90": {
    "prompt": "भारत की जलवायु वित्त वर्गीकरण प्रणाली (Climate Finance Taxonomy) का दृष्टिकोण (17 दिसम्बर 2026)?",
    "answer": "“अनुकूलन प्रथम” दृष्टिकोण (DEA)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-91": {
    "prompt": "भारत के 103वें रामसर स्थल (15 अक्टूबर 2026)?",
    "answer": "सुखना आर्द्रभूमि (चंडीगढ़) एवं सौज झील (UP); TN #1 (20)",
    "monthTag": "अक्टूबर 2026"
  },
  "ol-92": {
    "prompt": "45वाँ UNESCO विश्व धरोहर स्थल एवं 17वीं ICH धरोहर?",
    "answer": "सारनाथ (UP, जुलाई 26) · मेहंदी (दिसम्बर 26)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-93": {
    "prompt": "UN टूरिज़्म सर्वश्रेष्ठ पर्यटन गाँव 2026 (10 दिसम्बर; PIB 11 दिसम्बर 2026)?",
    "answer": "धोलावीरा (गुजरात)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-94": {
    "prompt": "भारत के 57वें एवं 58वें टाइगर रिज़र्व?",
    "answer": "57वाँ रातापानी (MP) · 58वाँ माधव (शिवपुरी, MP)",
    "monthTag": "स्टेटिक"
  },
  "ol-95": {
    "prompt": "नोएडा (जेवर) एवं नवी मुंबई अंतरराष्ट्रीय हवाई अड्डे के मील के पत्थर?",
    "answer": "जेवर परिचालन जून 2026 · NMIA अंतरराष्ट्रीय परिचालन 15 जुलाई 2026",
    "monthTag": "जुलाई 2026"
  },
  "ol-96": {
    "prompt": "कमला (1,720 MW) एवं कलाई-II (1,200 MW) जलविद्युत परियोजनाएँ किस राज्य में हैं?",
    "answer": "अरुणाचल प्रदेश (NHPC / THDC लोहित)",
    "monthTag": "स्टेटिक"
  },
  "ol-97": {
    "prompt": "KAZIND 9वाँ, MALABAR 30वाँ एवं SURYA KIRAN XX अभ्यास स्थल?",
    "answer": "ओस्केमेन (KAZ) · योकोसुका (JPN) · सलझंडी (NEP)",
    "monthTag": "नवम्बर 2026"
  },
  "ol-98": {
    "prompt": "विश्व ओज़ोन दिवस (16 सितम्बर 2026) एवं विश्व मृदा दिवस (5 दिसम्बर 2026) की थीम?",
    "answer": "शीतल ग्रह के लिए वैश्विक कार्रवाई (किगाली के 10 वर्ष) · मृदा संघनन से निपटान",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-99": {
    "prompt": "विश्व खाद्य दिवस (16 अक्टूबर) एवं मानवाधिकार दिवस (10 दिसम्बर) 2026 की थीम?",
    "answer": "आज नवाचार करें, कल पोषण दें। · मिलकर मानवता का निर्माण",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-100": {
    "prompt": "सुशासन दिवस (25 दिसम्बर 2026) अभियान की थीम?",
    "answer": "प्रशासन गाँव की ओर (सुशासन सप्ताह)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-101": {
    "prompt": "RBI DPSS त्रयी (24 दिसम्बर 2026): 483 / 484 / 485?",
    "answer": "483 परिचालन शासन (OpGov) · 484 ग्राहक संरक्षण (TAT/ODR) · 485 विविध (QR/CPFIR)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-102": {
    "prompt": "RBI के 11 शासन निदेश (22 दिसम्बर 26): CRO/CCO/HIA नियम?",
    "answer": "≥3 वर्ष कार्यकाल · MD से ≤2 स्तर नीचे · कोई आउटसोर्सिंग नहीं · अलग (डिकपल्ड) वेतन संरचना",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-103": {
    "prompt": "RBI बुलेटिन (24 दिसम्बर 26): H1 FY27 GFD केंद्र बनाम राज्य?",
    "answer": "केंद्र 42.1% BE · राज्य 32.3% BE (FY26: 36.5% / 43.9%)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-104": {
    "prompt": "सर्वाधिक मान्य RB-IOS FY26 शिकायत श्रेणी (दिसम्बर बुलेटिन)?",
    "answer": "डिजिटल भुगतान, कार्ड एवं लेन-देन विफलताएँ (21.6%)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-105": {
    "prompt": "SEBI सरलीकृत KRA KYC (24 दिसम्बर 26 से प्रभावी) समय-सीमाएँ?",
    "answer": "अपलोड 3 कार्य दिवस · बंद करना 5 कार्य दिवस · अप्रयुक्त डाउनलोड डीलिंक 21 कार्य दिवस",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-106": {
    "prompt": "भारत का विदेशी मुद्रा भंडार (WSS 18 दिसम्बर, जारी 25 दिसम्बर 2026)?",
    "answer": "US$ 700,869 मिलियन (~$700.87 बिलियन / ₹6,471,516 करोड़, साप्ताहिक −$1.17B)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-107": {
    "prompt": "राष्ट्रीय उपभोक्ता दिवस 2026 (24 दिसम्बर) थीम एवं डैशबोर्ड?",
    "answer": "प्रौद्योगिकी-सक्षम उपभोक्ता संरक्षण · SAJAG (CPA के 40 वर्ष)",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-108": {
    "prompt": "MeitY ऑनलाइन सुरक्षा पत्र (24 दिसम्बर 26): निवारण तंत्र एवं अंतिम तिथि?",
    "answer": "त्रि-स्तरीय (प्लेटफ़ॉर्म/राज्य/राष्ट्रीय) · सुझाव 31 जनवरी 2027 तक",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-109": {
    "prompt": "PMRBP 2026 (26 दिसम्बर) एवं 6ठा मुख्य सचिव सम्मेलन (26–27 दिसम्बर)?",
    "answer": "22 बच्चे (16 राज्य/UT, 3 मरणोपरांत) · नई दिल्ली, PM मोदी की अध्यक्षता में",
    "monthTag": "दिसम्बर 2026"
  },
  "ol-110": {
    "prompt": "रेलवे YER (26 दिसम्बर) एवं निर्यात यात्रा (27 दिसम्बर 2026)?",
    "answer": "₹2.93 लाख करोड़ पूंजीगत व्यय (7 acc.) · FY26 में $862.8B / अप्रैल–नवम्बर में $645.07B (+15.26%)",
    "monthTag": "दिसम्बर 2026"
  }
};

export const GA_ELITE_CHEAT_SHEET_HI: GaEliteCheatSheetHi = {
  "title": "RBI ग्रेड A — 1-पेज मास्टर त्वरित चीट शीट",
  "verifiedAsOf": "27 दिसम्बर 2026",
  "examTarget": "18 जनवरी 2027",
  "sections": [
    {
      "id": "cs-mpc",
      "title": "64वीं MPC एवं नीतिगत कॉरिडोर (4 दिसम्बर 2026, PR 2026-2027/1638)",
      "tag": "लाइव नीति",
      "bullets": [
        "रेपो 6.00% (+50 bps, 5–1; नागेश कुमार ने 25 bps के लिए मतदान किया) | SDF 5.75% | MSF / बैंक दर 6.25%।",
        "रुख: अंशांकित सख्ती (5–1; राम सिंह ने तटस्थ को प्राथमिकता दी) | अगली MPC: 3–5 फरवरी 2027।",
        "CRR 3.00% (1 दिसम्बर 2026 से 90% दैनिक न्यूनतम प्रभावी, RBI/2026-27/310) | SLR 18.00%।",
        "FY27 RBI अनुमान: वास्तविक GDP 7.5% (Q3 7.5%, Q4 7.1%) | CPI 5.3% (Q3 6.3%, Q4 6.1%)।"
      ]
    },
    {
      "id": "cs-statutes",
      "title": "प्रमुख बैंकिंग एवं भुगतान अधिनियम",
      "tag": "उच्च महत्व",
      "bullets": [
        "RBI अधिनियम, 1934: धारा 8 बोर्ड (अधिकतम 21), धारा 22 एकमात्र नोट निर्गमन, धारा 24 मूल्यवर्ग (₹10,000 तक), धारा 26 वैध मुद्रा, धारा 42(1) CRR।",
        "RBI अधिनियम, 1934 (जारी): धारा 45-IA NBFC पंजीकरण, धारा 45U/45W मुद्रा बाज़ार, धारा 45ZB MPC, धारा 53(2) वार्षिक रिपोर्ट।",
        "BR अधिनियम, 1949: धारा 12(2) 26% मतदान सीमा, धारा 24 SLR, धारा 36(2) TPBI, धारा 44A स्वैच्छिक विलय, धारा 45 अनिवार्य विलय, धारा 47A जुर्माने।",
        "PSS अधिनियम, 2007: UPI, NEFT, RTGS, कार्ड एवं TReDS निपटान प्रणालियों का विधिक आधार।"
      ]
    },
    {
      "id": "cs-rbi-2026",
      "title": "RBI 2026 के प्रमुख आँकड़े एवं नियामक सीमाएँ",
      "tag": "प्रमुख आँकड़े",
      "bullets": [
        "भारत सरकार को FY26 अधिशेष: ₹2,86,588 करोड़ (CRB 6.5%) | स्वर्ण 880.52 टन | विदेशी मुद्रा भंडार US$ 700.87 बिलियन (18 दिसम्बर WSS)।",
        "FSR जून 2026: SCB GNPA 1.8%, NNPA 0.4%, सभी-SCB CRAR 17.7% (46-बैंक तनाव-परीक्षण नमूना 17.5%)।",
        "RBI-DPI 536.85 (मार्च 26, आधार मार्च 18 = 100) | FI-Index 70.0 (मार्च 26, कोई आधार वर्ष नहीं, उपयोग-आधारित)।",
        "RB-IOS 2026 सीमाएँ ₹30 लाख / ₹3 लाख / 90 दिन (1 जुलाई 26 से प्रभावी) | NBFC-UL 17 + 2 लॉक-इन (UL मानदंडों के तहत 19) | SFB न्यूनतम पूंजी ₹300 करोड़, PSL 60%।",
        "म्यूल SOP: 7 दिन / 7 दिन / 30 दिन (31वें दिन हटाना, 1 जुलाई 27 से प्रभावी) | DMT पे-आउट ₹10k/₹25k, BC पे-इन ₹5k/₹25k, शाखा NEFT ₹50k।",
        "DPSS त्रयी (24 दिसम्बर): 483 OpGov, 484 CustProt, 485 विविध | 11 शासन निदेश (22 दिसम्बर): CRO/CCO/HIA ≥3 वर्ष, ≤2 स्तर, अलग वेतन संरचना।"
      ]
    },
    {
      "id": "cs-budget-macro",
      "title": "केंद्रीय बजट 2026–27 एवं समष्टि आर्थिक आधार",
      "tag": "अर्थव्यवस्था",
      "bullets": [
        "कुल व्यय ₹53.47 लाख करोड़ | पूंजीगत व्यय ₹12.2 लाख करोड़ | राजकोषीय घाटा (FD) 4.3% | राजस्व घाटा (RD) 1.5% | केंद्रीय ऋण GDP का 55.6%।",
        "16वाँ वित्त आयोग (पनगढ़िया): 41% ऊर्ध्वाधर हस्तांतरण, 10% GDP-योगदान मानदंड, ₹9.47 लाख करोड़ अनुदान।",
        "Q1 / Q2 FY27 वास्तविक GDP: 7.8% / 7.9% | अक्टूबर / नवम्बर 2026 हेडलाइन CPI: 6.09% / 6.17%।",
        "9 प्रमुख उद्योग (आधार 2022–23, लौह अयस्क 9वाँ, 32.88% IIP भार) | निर्यात: FY26 $862.8B, अप्रैल–नवम्बर FY27 $645.07B (+15.26%)।"
      ]
    },
    {
      "id": "cs-trade-indices",
      "title": "व्यापार, राजव्यवस्था, वैश्विक सूचकांक एवं स्टेटिक आँकड़े",
      "tag": "समसामयिकी एवं स्टेटिक",
      "bullets": [
        "107वाँ संशोधन अधिनियम (850 लोकसभा सीट सीमा: 815 + 35) | BBNJ वैश्विक 17 जनवरी 26, भारत UN जमा 4 दिसम्बर (प्रभावी 3 जनवरी 27), PIB 10 दिसम्बर।",
        "2026 FTA: ओमान CEPA (1 जून), UK CETA (15 जुलाई), न्यूज़ीलैंड FTA (20 अक्टूबर), EU FTA हस्ताक्षरित (16 दिसम्बर), US अंतरिम (15 दिसम्बर), कनाडा CEPA संपन्न (12 दिसम्बर)।",
        "सूचकांक: GII 38वाँ | CCPI 28वाँ | WPFI 157वाँ | CPI 2025 91वाँ (39/100) | HDR 127वाँ (0.700 उच्च मानव विकास!) | GGI 131वाँ | GHI 100वाँ | WHR 116वाँ | हेनले 84वाँ (अक्टूबर 26)।",
        "प्रमुख संख्याएँ: 15 महारत्न (IRFC), 28 नवरत्न, 28 RRBs, 12 PSBs, 103 रामसर स्थल (TN 20), 45 UNESCO विश्व धरोहर स्थल (सारनाथ), 17 ICH (मेहंदी), 58 टाइगर रिज़र्व (माधव)।"
      ]
    }
  ]
};
