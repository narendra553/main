/* ==========================================================================
   PropertyWise — Smart Property Tax Awareness & Citizen Assistance Platform
   Layer 2: Interaction & Logic Layer + Layer 3: Client-Side Structured Data
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Multilingual UI Dictionary (English, Kannada, Hindi)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    en: {
      pageTitle: "PropertyWise — Smart Property Tax Awareness & Citizen Assistance Platform",
      skipToContent: "Skip to main content",
      brandName: "PropertyWise",
      brandTagline: "Citizen Property Tax Assistance",
      menuToggleLabel: "Toggle navigation menu",
      menuButton: "Menu",
      navAwareness: "Awareness",
      navGuidance: "Step-by-Step Guide",
      navDistrict: "District & Authority",
      navChecklist: "Documents",
      navFaqs: "FAQs",
      navAssistance: "Citizen Help",
      langLabel: "Language:",

      heroBadge: "Karnataka Civic Awareness Initiative • Bengaluru",
      heroTitle: "Smart Property Tax Awareness & Citizen Assistance Platform",
      heroSubtitle:
        "Clear, plain-language guidance to help residents of New Horizon College Road, Kadubeesanahalli, and across Karnataka understand property tax basics, step-by-step procedures, required documents, and local municipal authorities.",
      heroPrimaryCta: "Find Your Local Authority",
      heroSecondaryCta: "View Step-by-Step Guide",
      heroPrivacyNote:
        "Informational civic guide • No login required • Collects zero personal or financial data.",

      quickStartTitle: "How PropertyWise Helps You",
      qs1Title: "Choose Your Language",
      qs1Desc: "Switch instantly between English, Kannada, and Hindi.",
      qs2Title: "Learn Basics & Steps",
      qs2Desc: "Understand what property tax covers and how assessment works.",
      qs3Title: "Identify Your Authority",
      qs3Desc: "Select any Karnataka district to locate the right local body.",
      qs4Title: "Prepare & Get Help",
      qs4Desc: "Use the document checklist, FAQs, and official help channels.",

      awarenessTag: "Module 1 • Foundational Knowledge",
      awarenessTitle: "Property Tax Awareness",
      awarenessLead:
        "Property tax is an annual municipal levy paid by property owners to fund essential local civic services and urban infrastructure in your neighbourhood.",
      awareCard1Title: "What Is Property Tax?",
      awareCard1Desc:
        "It is a mandatory annual contribution collected by your local municipal body (such as a Municipal Corporation, City Municipal Council, or Town Panchayat) on residential homes, apartments, commercial buildings, and vacant sites.",
      awareCard2Title: "Where Your Tax Goes",
      awareCard2Desc:
        "Municipal revenue directly supports everyday civic infrastructure—paved roads, street lighting, underground drainage, solid waste collection, water supply upkeep, and public parks.",
      awareCard3Title: "How It Is Assessed",
      awareCard3Desc:
        "Under Karnataka’s Self-Assessment Scheme (SAS), tax depends on your property’s zone/locality classification, built-up area, usage type (residential or commercial), occupancy (self-occupied or rented), and building age.",
      awarenessBannerTitle: "Key Terms Made Simple",
      awarenessBannerDesc:
        "<strong>Khata / e-Khata:</strong> Municipal property assessment account record used for tax and civic services. &nbsp;|&nbsp; <strong>PID / SAS Number:</strong> Unique Property Identification or Self-Assessment application number printed on past receipts. &nbsp;|&nbsp; <strong>Rebate Window:</strong> Early-payment discount period typically announced at the start of the financial year.",

      guidanceTag: "Module 2 • Procedural Walkthrough",
      guidanceTitle: "Step-by-Step Property Tax Guidance",
      guidanceLead:
        "Follow these five simple steps whether you are a first-time homeowner or renewing your annual property tax return.",
      step1Title: "Identify Your Local Authority & Ward",
      step1Desc:
        "Confirm which municipal body governs your locality (for example, Bengaluru’s municipal corporation for Kadubeesanahalli and New Horizon College Road) using the District Selector below.",
      step2Title: "Gather Property & Assessment Details",
      step2Desc:
        "Keep your Khata / e-Khata details, previous tax receipt (for PID or SAS application number), sale deed summary, and built-up area measurements ready before starting.",
      step3Title: "Verify Property Usage & Zone Category",
      step3Desc:
        "Check whether any part of the property is self-occupied, tenanted, or commercial, as unit area rates and rebate rules differ by usage and municipal zone.",
      step4Title: "Review Assessment & Applicable Rebate",
      step4Desc:
        "Verify the assessment details on the official municipal portal or at a citizen service centre. Pay within the municipal due window to avail early rebates and avoid monthly interest penalties.",
      step5Title: "Complete Payment via Official Channel & Save Receipt",
      step5Desc:
        "Pay only through official government portals or authorized municipal counters (such as BangaloreOne / KarnatakaOne), and download or store the acknowledgement receipt for future filings.",

      districtTag: "Module 3 • Regional Civic Mapping",
      districtTitle: "Karnataka District Selection & Local Authority Guidance",
      districtLead:
        "Select any of Karnataka’s 31 districts to identify the responsible municipal corporation, city municipal council, or local governing authority for your area.",
      districtSelectLabel: "Select Karnataka District",
      districtHelperText:
        "Tip: New Horizon College Road & Kadubeesanahalli fall under Bengaluru Urban.",
      authLabelBody: "Primary Governing Authority",
      authLabelCoverage: "Local Coverage & Jurisdictions",
      authLabelGuidance: "Citizen Guidance & Where to Approach",
      authLabelChannel: "Recommended Verification Channel",

      checklistTag: "Module 4 • Preparation Guide",
      checklistTitle: "Property Tax Document Checklist",
      checklistLead:
        "Keep these documents ready before filing property tax, applying for Khata updates, or visiting a municipal revenue office. Check items off locally as you prepare.",
      checklistReadyLabel: "documents prepared",
      checklistResetBtn: "Reset Checklist",

      faqTag: "Module 5 • Doubt Resolution",
      faqTitle: "Frequently Asked Questions (FAQs)",
      faqLead:
        "Straightforward answers to common property tax questions and misconceptions shared by urban residents.",

      assistTag: "Module 6 • Official Help Channels",
      assistTitle: "Citizen Assistance & Where to Contact",
      assistLead:
        "Unsure whom to approach for calculation doubts, Khata mismatches, or receipt corrections? Start with these official municipal help channels.",
      assist1Title: "1. Ward / Zonal Revenue Office",
      assist1Desc:
        "Visit your local Municipal Ward Office or Assistant Revenue Officer (ARO) desk for property measurement corrections, Khata queries, or assessment disputes.",
      assist1Meta:
        "For New Horizon College Road & Kadubeesanahalli: Approach your local Mahadevapura Zone / Ward Revenue Office.",
      assist2Title: "2. Citizen Service Centres",
      assist2Desc:
        "Authorized centres such as BangaloreOne (in Bengaluru) and KarnatakaOne (across Karnataka districts) assist residents with tax challan lookup, payment receipts, and municipal applications.",
      assist2Meta:
        "Carry your PID / SAS application number and photo ID for faster counter assistance.",
      assist3Title: "3. Official Municipal Portals & Helplines",
      assist3Desc:
        "Use only verified government municipal portals (such as the BBMP property tax portal in Bengaluru or the Karnataka Municipal Data Society / e-Aasthi portal for other ULBs) and official civic grievance helplines.",
      assist3Meta:
        "Avoid unverified middlemen; always collect an official computerised receipt.",
      assistChecklistHeading: "Before Contacting an Official Helpdesk, Keep Ready:",
      assistTip1: "Your Property Identification Number (PID) or previous SAS Application Number",
      assistTip2: "Owner name and exact ward / locality name (e.g., Kadubeesanahalli)",
      assistTip3: "Copy of last paid property tax receipt or e-Khata extract",
      assistTip4: "Clear description of your doubt (assessment area, usage change, or receipt mismatch)",

      footerTitle: "PropertyWise — Smart Property Tax Awareness and Citizen Assistance Platform",
      footerDesc:
        "Community Based Project • Department of Computer Science and Engineering, New Horizon College of Engineering, Bengaluru (2026–2027).",
      footerScope: "Static informational prototype for civic awareness • English, ಕನ್ನಡ, हिन्दी",
      backToTop: "Back to top ↑"
    },

    kn: {
      pageTitle: "ಪ್ರಾಪರ್ಟಿವೈಸ್ (PropertyWise) — ಸ್ಮಾರ್ಟ್ ಆಸ್ತಿ ತೆರಿಗೆ ಅರಿವು ಮತ್ತು ನಾಗರಿಕ ಸಹಾಯ ವೇದಿಕೆ",
      skipToContent: "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ",
      brandName: "ಪ್ರಾಪರ್ಟಿವೈಸ್",
      brandTagline: "ನಾಗರಿಕ ಆಸ್ತಿ ತೆರಿಗೆ ಸಹಾಯ ವೇದಿಕೆ",
      menuToggleLabel: "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ",
      menuButton: "ಮೆನು",
      navAwareness: "ಅರಿವು",
      navGuidance: "ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ",
      navDistrict: "ಜಿಲ್ಲೆ ಮತ್ತು ಪ್ರಾಧಿಕಾರ",
      navChecklist: "ದಾಖಲೆಗಳು",
      navFaqs: "ಪ್ರಶ್ನೋತ್ತರ",
      navAssistance: "ನಾಗರಿಕ ಸಹಾಯ",
      langLabel: "ಭಾಷೆ:",

      heroBadge: "ಕರ್ನಾಟಕ ನಾಗರಿಕ ಅರಿವು ಉಪಕ್ರಮ • ಬೆಂಗಳೂರು",
      heroTitle: "ಸ್ಮಾರ್ಟ್ ಆಸ್ತಿ ತೆರಿಗೆ ಅರಿವು ಮತ್ತು ನಾಗರಿಕ ಸಹಾಯ ವೇದಿಕೆ",
      heroSubtitle:
        "ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್, ಕಾಡುಬೀಸನಹಳ್ಳಿ ಮತ್ತು ಕರ್ನಾಟಕದಾದ್ಯಂತ ನಿವಾಸಿಗಳಿಗೆ ಆಸ್ತಿ ತೆರಿಗೆಯ ಮೂಲಭೂತ ಅಂಶಗಳು, ಹಂತ-ಹಂತದ ಪ್ರಕ್ರಿಯೆ, ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಪಾಲಿಕೆ ಪ್ರಾಧಿಕಾರಗಳನ್ನು ಸರಳವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮಾರ್ಗದರ್ಶಿ.",
      heroPrimaryCta: "ನಿಮ್ಮ ಸ್ಥಳೀಯ ಪ್ರಾಧಿಕಾರ ಹುಡುಕಿ",
      heroSecondaryCta: "ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ",
      heroPrivacyNote:
        "ಮಾಹಿತಿ ಆಧಾರಿತ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶಿ • ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ • ಯಾವುದೇ ವೈಯಕ್ತಿಕ ಅಥವಾ ಹಣಕಾಸು ಮಾಹಿತಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",

      quickStartTitle: "ಪ್ರಾಪರ್ಟಿವೈಸ್ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ",
      qs1Title: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      qs1Desc: "ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿ ನಡುವೆ ತಕ್ಷಣ ಬದಲಾಯಿಸಿ.",
      qs2Title: "ಮೂಲಭೂತ ಅಂಶಗಳು ಮತ್ತು ಹಂತಗಳನ್ನು ಕಲಿಯಿರಿ",
      qs2Desc: "ಆಸ್ತಿ ತೆರಿಗೆ ಏನೆಂದು ಮತ್ತು ಮೌಲ್ಯಮಾಪನ ಹೇಗೆ ನಡೆಯುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ.",
      qs3Title: "ನಿಮ್ಮ ಪ್ರಾಧಿಕಾರವನ್ನು ಗುರುತಿಸಿ",
      qs3Desc: "ಸರಿಯಾದ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಯನ್ನು ತಿಳಿಯಲು ಕರ್ನಾಟಕದ ಯಾವುದೇ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      qs4Title: "ತಯಾರಿ ನಡೆಸಿ ಮತ್ತು ಸಹಾಯ ಪಡೆಯಿರಿ",
      qs4Desc: "ದಾಖಲೆಗಳ ಪಟ್ಟಿ, ಪ್ರಶ್ನೋತ್ತರಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸಹಾಯ ಕೇಂದ್ರಗಳನ್ನು ಬಳಸಿ.",

      awarenessTag: "ಘಟಕ 1 • ಮೂಲಭೂತ ಜ್ಞಾನ",
      awarenessTitle: "ಆಸ್ತಿ ತೆರಿಗೆ ಅರಿವು",
      awarenessLead:
        "ಆಸ್ತಿ ತೆರಿಗೆಯು ನಿಮ್ಮ ನೆರೆಹೊರೆಯ ಅಗತ್ಯ ನಾಗರಿಕ ಸೇವೆಗಳು ಮತ್ತು ನಗರ ಮೂಲಸೌಕರ್ಯಕ್ಕೆ ಹಣ ಒದಗಿಸಲು ಆಸ್ತಿ ಮಾಲೀಕರು ಪಾವತಿಸುವ ವಾರ್ಷಿಕ ಸ್ಥಳೀಯ ಪಾಲಿಕೆ ಶುಲ್ಕವಾಗಿದೆ.",
      awareCard1Title: "ಆಸ್ತಿ ತೆರಿಗೆ ಎಂದರೇನು?",
      awareCard1Desc:
        "ಇದು ವಸತಿ ಮನೆಗಳು, ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು, ವಾಣಿಜ್ಯ ಕಟ್ಟಡಗಳು ಮತ್ತು ಖಾಲಿ ನಿವೇಶನಗಳ ಮೇಲೆ ನಿಮ್ಮ ಸ್ಥಳೀಯ ನಗರ ಸಂಸ್ಥೆ (ಮಹಾನಗರ ಪಾಲಿಕೆ, ನಗರಸಭೆ ಅಥವಾ ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ) ಸಂಗ್ರಹಿಸುವ ಕಡ್ಡಾಯ ವಾರ್ಷಿಕ ತೆರಿಗೆಯಾಗಿದೆ.",
      awareCard2Title: "ನಿಮ್ಮ ತೆರಿಗೆ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ?",
      awareCard2Desc:
        "ಪಾಲಿಕೆಯ ಆದಾಯವು ರಸ್ತೆಗಳು, ಬೀದಿ ದೀಪಗಳು, ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆ, ಘನತ್ಯಾಜ್ಯ ವಿಲೇವಾರಿ, ಕುಡಿಯುವ ನೀರಿನ ನಿರ್ವಹಣೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಉದ್ಯಾನವನಗಳಂತಹ ದೈನಂದಿನ ನಾಗರಿಕ ಸೌಲಭ್ಯಗಳಿಗೆ ನೇರವಾಗಿ ಬಳಕೆಯಾಗುತ್ತದೆ.",
      awareCard3Title: "ಮೌಲ್ಯಮಾಪನ ಹೇಗೆ ಮಾಡಲಾಗುತ್ತದೆ?",
      awareCard3Desc:
        "ಕರ್ನಾಟಕದ ಸ್ವಯಂ ಮೌಲ್ಯಮಾಪನ ಯೋಜನೆ (SAS) ಅಡಿಯಲ್ಲಿ, ತೆರಿಗೆಯು ಆಸ್ತಿಯ ವಲಯ ವರ್ಗೀಕರಣ, ನಿರ್ಮಿತ ವಿಸ್ತೀರ್ಣ, ಬಳಕೆಯ ವಿಧ (ವಸತಿ ಅಥವಾ ವಾಣಿಜ್ಯ), ಸ್ವಂತ ವಾಸ/ಬಾಡಿಗೆ ಮತ್ತು ಕಟ್ಟಡದ ವಯಸ್ಸನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
      awarenessBannerTitle: "ಪ್ರಮುಖ ಪದಗಳ ಸರಳ ಅರ್ಥ",
      awarenessBannerDesc:
        "<strong>ಖಾತಾ / ಇ-ಖಾತಾ:</strong> ತೆರಿಗೆ ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳಿಗಾಗಿ ಬಳಸುವ ಪಾಲಿಕೆಯ ಆಸ್ತಿ ದಾಖಲೆ. &nbsp;|&nbsp; <strong>PID / SAS ಸಂಖ್ಯೆ:</strong> ಹಳೆಯ ರಶೀದಿಗಳಲ್ಲಿ ಮುದ್ರಿಸಲಾದ ವಿಶಿಷ್ಟ ಆಸ್ತಿ ಗುರುತು ಅಥವಾ ಸ್ವಯಂ ಮೌಲ್ಯಮಾಪನ ಅರ್ಜಿ ಸಂಖ್ಯೆ. &nbsp;|&nbsp; <strong>ರಿಯಾಯಿತಿ ಅವಧಿ:</strong> ಆರ್ಥಿಕ ವರ್ಷದ ಆರಂಭದಲ್ಲಿ ಮುಂಚಿತ ಪಾವತಿಗೆ ನೀಡಲಾಗುವ ರಿಯಾಯಿತಿ ಅವಧಿ.",

      guidanceTag: "ಘಟಕ 2 • ಪ್ರಕ್ರಿಯೆಯ ಮಾರ್ಗದರ್ಶಿ",
      guidanceTitle: "ಹಂತ-ಹಂತದ ಆಸ್ತಿ ತೆರಿಗೆ ಮಾರ್ಗದರ್ಶಿ",
      guidanceLead:
        "ನೀವು ಮೊದಲ ಬಾರಿಗೆ ಮನೆ ಖರೀದಿಸಿದವರಾಗಲಿ ಅಥವಾ ವಾರ್ಷಿಕ ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿಸುವವರಾಗಲಿ, ಈ ಐದು ಸರಳ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.",
      step1Title: "ನಿಮ್ಮ ಸ್ಥಳೀಯ ಪ್ರಾಧಿಕಾರ ಮತ್ತು ವಾರ್ಡ್ ಗುರುತಿಸಿ",
      step1Desc:
        "ಕೆಳಗಿನ ಜಿಲ್ಲಾ ಆಯ್ಕೆದಾರರನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಪ್ರದೇಶವನ್ನು ನಿರ್ವಹಿಸುವ ಪಾಲಿಕೆ ಸಂಸ್ಥೆಯನ್ನು (ಉದಾಹರಣೆಗೆ ಕಾಡುಬೀಸನಹಳ್ಳಿ ಮತ್ತು ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್‌ಗೆ ಬೆಂಗಳೂರಿನ ಮಹಾನಗರ ಪಾಲಿಕೆ) ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      step2Title: "ಆಸ್ತಿ ಮತ್ತು ಮೌಲ್ಯಮಾಪನ ವಿವರಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ",
      step2Desc:
        "ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಖಾತಾ / ಇ-ಖಾತಾ ವಿವರಗಳು, ಹಿಂದಿನ ತೆರಿಗೆ ರಶೀದಿ (PID ಅಥವಾ SAS ಸಂಖ್ಯೆಗಾಗಿ), ಕ್ರಯಪತ್ರದ ಸಾರಾಂಶ ಮತ್ತು ಕಟ್ಟಡದ ವಿಸ್ತೀರ್ಣದ ಅಳತೆಗಳನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ.",
      step3Title: "ಆಸ್ತಿ ಬಳಕೆ ಮತ್ತು ವಲಯ ವರ್ಗವನ್ನು ಪರಿಶೀಲಿಸಿ",
      step3Desc:
        "ಆಸ್ತಿಯ ಯಾವುದೇ ಭಾಗವು ಸ್ವಂತ ವಾಸಕ್ಕೆ, ಬಾಡಿಗೆಗೆ ಅಥವಾ ವಾಣಿಜ್ಯ ಬಳಕೆಗೆ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ; ಏಕೆಂದರೆ ಬಳಕೆ ಮತ್ತು ವಲಯಕ್ಕೆ ತಕ್ಕಂತೆ ದರಗಳು ಬದಲಾಗುತ್ತವೆ.",
      step4Title: "ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ರಿಯಾಯಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
      step4Desc:
        "ಅಧಿಕೃತ ಪಾಲಿಕೆ ಪೋರ್ಟಲ್ ಅಥವಾ ನಾಗರಿಕ ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಮುಂಚಿತ ರಿಯಾಯಿತಿ ಪಡೆಯಲು ಮತ್ತು ಮಾಸಿಕ ದಂಡ ತಪ್ಪಿಸಲು ನಿಗದಿತ ಅವಧಿಯೊಳಗೆ ಪಾವತಿಸಿ.",
      step5Title: "ಅಧಿಕೃತ ಮಾಧ್ಯಮದ ಮೂಲಕ ಪಾವತಿಸಿ ರಶೀದಿ ಉಳಿಸಿ",
      step5Desc:
        "ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು ಅಥವಾ ಅಧಿಕೃತ ಕೌಂಟರ್‌ಗಳ (ಬೆಂಗಳೂರುಒನ್ / ಕರ್ನಾಟಕಒನ್) ಮೂಲಕ ಮಾತ್ರ ಪಾವತಿಸಿ ಮತ್ತು ಭವಿಷ್ಯದ ದಾಖಲೆಗಾಗಿ ರಶೀದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಉಳಿಸಿ.",

      districtTag: "ಘಟಕ 3 • ಪ್ರಾದೇಶಿಕ ನಾಗರಿಕ ನಕ್ಷೆ",
      districtTitle: "ಕರ್ನಾಟಕ ಜಿಲ್ಲಾ ಆಯ್ಕೆ ಮತ್ತು ಸ್ಥಳೀಯ ಪ್ರಾಧಿಕಾರ ಮಾರ್ಗದರ್ಶಿ",
      districtLead:
        "ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಮಹಾನಗರ ಪಾಲಿಕೆ, ನಗರಸಭೆ ಅಥವಾ ಸ್ಥಳೀಯ ಆಡಳಿತ ಸಂಸ್ಥೆಯನ್ನು ತಿಳಿಯಲು ಕರ್ನಾಟಕದ 31 ಜಿಲ್ಲೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      districtSelectLabel: "ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      districtHelperText:
        "ಸಲಹೆ: ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್ ಮತ್ತು ಕಾಡುಬೀಸನಹಳ್ಳಿ ಬೆಂಗಳೂರು ನಗರ ಜಿಲ್ಲೆಗೆ ಸೇರುತ್ತವೆ.",
      authLabelBody: "ಪ್ರಮುಖ ಆಡಳಿತ ಪ್ರಾಧಿಕಾರ",
      authLabelCoverage: "ಸ್ಥಳೀಯ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಪ್ರದೇಶಗಳು",
      authLabelGuidance: "ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಸಂಪರ್ಕಿಸುವ ವಿಧಾನ",
      authLabelChannel: "ಶಿಫಾರಸು ಮಾಡಿದ ಪರಿಶೀಲನಾ ಮಾಧ್ಯಮ",

      checklistTag: "ಘಟಕ 4 • ಸಿದ್ಧತಾ ಮಾರ್ಗದರ್ಶಿ",
      checklistTitle: "ಆಸ್ತಿ ತೆರಿಗೆ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",
      checklistLead:
        "ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿಸುವ ಮೊದಲು, ಖಾತಾ ನವೀಕರಣಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಥವಾ ಪಾಲಿಕೆ ಕಂದಾಯ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಈ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ.",
      checklistReadyLabel: "ದಾಖಲೆಗಳು ಸಿದ್ಧವಾಗಿವೆ",
      checklistResetBtn: "ಪಟ್ಟಿ ಮರುಹೊಂದಿಸಿ",

      faqTag: "ಘಟಕ 5 • ಸಂದೇಹ ನಿವಾರಣೆ",
      faqTitle: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQs)",
      faqLead:
        "ನಗರ ನಿವಾಸಿಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಕೇಳುವ ಆಸ್ತಿ ತೆರಿಗೆ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ತಪ್ಪು ಕಲ್ಪನೆಗಳಿಗೆ ಸರಳ ಉತ್ತರಗಳು.",

      assistTag: "ಘಟಕ 6 • ಅಧಿಕೃತ ಸಹಾಯ ಕೇಂದ್ರಗಳು",
      assistTitle: "ನಾಗರಿಕ ಸಹಾಯ ಮತ್ತು ಸಂಪರ್ಕ ಮಾಹಿತಿ",
      assistLead:
        "ಲೆಕ್ಕಾಚಾರದ ಸಂದೇಹಗಳು, ಖಾತಾ ವ್ಯತ್ಯಾಸಗಳು ಅಥವಾ ರಶೀದಿ ತಿದ್ದುಪಡಿಗಳಿಗೆ ಯಾರನ್ನು ಸಂಪರ್ಕಿಸಬೇಕೆಂದು ತಿಳಿಯದೆ ಇದ್ದರೆ, ಈ ಅಧಿಕೃತ ಪಾಲಿಕೆ ಸಹಾಯ ಕೇಂದ್ರಗಳಿಂದ ಪ್ರಾರಂಭಿಸಿ.",
      assist1Title: "1. ವಾರ್ಡ್ / ವಲಯ ಕಂದಾಯ ಕಚೇರಿ",
      assist1Desc:
        "ಆಸ್ತಿ ಅಳತೆ ತಿದ್ದುಪಡಿ, ಖಾತಾ ವಿಚಾರಣೆ ಅಥವಾ ಮೌಲ್ಯಮಾಪನ ಸಂದೇಹಗಳಿಗಾಗಿ ನಿಮ್ಮ ಸ್ಥಳೀಯ ವಾರ್ಡ್ ಕಚೇರಿ ಅಥವಾ ಸಹಾಯಕ ಕಂದಾಯ ಅಧಿಕಾರಿ (ARO) ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ.",
      assist1Meta:
        "ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್ ಮತ್ತು ಕಾಡುಬೀಸನಹಳ್ಳಿಗೆ: ಸ್ಥಳೀಯ ಮಹದೇವಪುರ ವಲಯ / ವಾರ್ಡ್ ಕಂದಾಯ ಕಚೇರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      assist2Title: "2. ನಾಗರಿಕ ಸೇವಾ ಕೇಂದ್ರಗಳು",
      assist2Desc:
        "ಬೆಂಗಳೂರುಒನ್ ಮತ್ತು ಕರ್ನಾಟಕಒನ್ ಕೇಂದ್ರಗಳು ತೆರಿಗೆ ಚಲನ್ ಪರಿಶೀಲನೆ, ಪಾವತಿ ರಶೀದಿ ಮತ್ತು ಪಾಲಿಕೆ ಅರ್ಜಿಗಳಲ್ಲಿ ನಾಗರಿಕರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
      assist2Meta:
        "ತ್ವರಿತ ಸೇವೆಗಾಗಿ ನಿಮ್ಮ PID / SAS ಸಂಖ್ಯೆ ಮತ್ತು ಗುರುತಿನ ಚೀಟಿಯನ್ನು ತೆಗೆದುಕೊಂಡು ಹೋಗಿ.",
      assist3Title: "3. ಅಧಿಕೃತ ಪಾಲಿಕೆ ಪೋರ್ಟಲ್‌ಗಳು ಮತ್ತು ಸಹಾಯವಾಣಿ",
      assist3Desc:
        "ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳನ್ನು (ಬೆಂಗಳೂರಿನಲ್ಲಿ BBMP ಆಸ್ತಿ ತೆರಿಗೆ ಪೋರ್ಟಲ್ ಅಥವಾ ಇತರ ನಗರ ಸಂಸ್ಥೆಗಳಿಗೆ e-Aasthi ಪೋರ್ಟಲ್) ಮತ್ತು ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ.",
      assist3Meta:
        "ಅನಧಿಕೃತ ಮಧ್ಯವರ್ತಿಗಳನ್ನು ತಪ್ಪಿಸಿ; ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಗಣಕೀಕೃತ ರಶೀದಿಯನ್ನು ಪಡೆಯಿರಿ.",
      assistChecklistHeading: "ಅಧಿಕೃತ ಸಹಾಯ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸುವ ಮೊದಲು ಇವುಗಳನ್ನು ಸಿದ್ಧವಾಗಿಡಿ:",
      assistTip1: "ನಿಮ್ಮ ಆಸ್ತಿ ಗುರುತಿನ ಸಂಖ್ಯೆ (PID) ಅಥವಾ ಹಿಂದಿನ SAS ಅರ್ಜಿ ಸಂಖ್ಯೆ",
      assistTip2: "ಮಾಲೀಕರ ಹೆಸರು ಮತ್ತು ನಿಖರವಾದ ವಾರ್ಡ್ / ಪ್ರದೇಶದ ಹೆಸರು (ಉದಾ., ಕಾಡುಬೀಸನಹಳ್ಳಿ)",
      assistTip3: "ಕೊನೆಯದಾಗಿ ಪಾವತಿಸಿದ ಆಸ್ತಿ ತೆರಿಗೆ ರಶೀದಿ ಅಥವಾ ಇ-ಖಾತಾ ಪ್ರತಿ",
      assistTip4: "ನಿಮ್ಮ ಸಂದೇಹದ ಸ್ಪಷ್ಟ ವಿವರಣೆ (ವಿಸ್ತೀರ್ಣ, ಬಳಕೆಯ ಬದಲಾವಣೆ ಅಥವಾ ರಶೀದಿ ವ್ಯತ್ಯಾಸ)",

      footerTitle: "ಪ್ರಾಪರ್ಟಿವೈಸ್ — ಸ್ಮಾರ್ಟ್ ಆಸ್ತಿ ತೆರಿಗೆ ಅರಿವು ಮತ್ತು ನಾಗರಿಕ ಸಹಾಯ ವೇದಿಕೆ",
      footerDesc:
        "ಸಮುದಾಯ ಆಧಾರಿತ ಯೋಜನೆ • ಕಂಪ್ಯೂಟರ್ ಸೈನ್ಸ್ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ, ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ಆಫ್ ಎಂಜಿನಿಯರಿಂಗ್, ಬೆಂಗಳೂರು (2026–2027).",
      footerScope: "ನಾಗರಿಕ ಅರಿವಿಗಾಗಿ ಸ್ಥಿರ ಮಾಹಿತಿ ಮಾದರಿ • English, ಕನ್ನಡ, हिन्दी",
      backToTop: "ಮೇಲಕ್ಕೆ ಹೋಗಿ ↑"
    },

    hi: {
      pageTitle: "प्रॉपर्टीवाइज़ (PropertyWise) — स्मार्ट संपत्ति कर जागरूकता और नागरिक सहायता मंच",
      skipToContent: "मुख्य सामग्री पर जाएं",
      brandName: "प्रॉपर्टीवाइज़",
      brandTagline: "नागरिक संपत्ति कर सहायता मंच",
      menuToggleLabel: "नेविगेशन मेनू खोलें या बंद करें",
      menuButton: "मेनू",
      navAwareness: "जागरूकता",
      navGuidance: "चरण-दर-चरण गाइड",
      navDistrict: "जिला और प्राधिकरण",
      navChecklist: "दस्तावेज़",
      navFaqs: "सामान्य प्रश्न",
      navAssistance: "नागरिक सहायता",
      langLabel: "भाषा:",

      heroBadge: "कर्नाटक नागरिक जागरूकता पहल • बेंगलुरु",
      heroTitle: "स्मार्ट संपत्ति कर जागरूकता और नागरिक सहायता मंच",
      heroSubtitle:
        "न्यू होराइजन कॉलेज रोड, काडुबीसनहल्ली और पूरे कर्नाटक के निवासियों को संपत्ति कर की मूल बातें, चरण-दर-चरण प्रक्रिया, आवश्यक दस्तावेज़ और स्थानीय नगर निकायों को सरल भाषा में समझने के लिए स्पष्ट मार्गदर्शन।",
      heroPrimaryCta: "अपना स्थानीय प्राधिकरण खोजें",
      heroSecondaryCta: "चरण-दर-चरण गाइड देखें",
      heroPrivacyNote:
        "सूचनात्मक नागरिक गाइड • लॉगिन की आवश्यकता नहीं • कोई व्यक्तिगत या वित्तीय डेटा एकत्र नहीं किया जाता।",

      quickStartTitle: "प्रॉपर्टीवाइज़ आपकी कैसे मदद करता है",
      qs1Title: "अपनी भाषा चुनें",
      qs1Desc: "अंग्रेजी, कन्नड़ और हिंदी के बीच तुरंत स्विच करें।",
      qs2Title: "मूल बातें और चरण सीखें",
      qs2Desc: "समझें कि संपत्ति कर क्या कवर करता है और मूल्यांकन कैसे होता है।",
      qs3Title: "अपना प्राधिकरण पहचानें",
      qs3Desc: "सही स्थानीय निकाय जानने के लिए कर्नाटक का कोई भी जिला चुनें।",
      qs4Title: "तैयारी करें और सहायता पाएं",
      qs4Desc: "दस्तावेज़ चेकलिस्ट, सामान्य प्रश्न और आधिकारिक सहायता चैनलों का उपयोग करें।",

      awarenessTag: "मॉड्यूल 1 • बुनियादी जानकारी",
      awarenessTitle: "संपत्ति कर जागरूकता",
      awarenessLead:
        "संपत्ति कर एक वार्षिक नगर निकाय शुल्क है जिसे संपत्ति मालिक अपने क्षेत्र की आवश्यक नागरिक सेवाओं और शहरी बुनियादी ढांचे के लिए चुकाते हैं।",
      awareCard1Title: "संपत्ति कर क्या है?",
      awareCard1Desc:
        "यह आवासीय घरों, अपार्टमेंट, व्यावसायिक भवनों और खाली भूखंडों पर आपके स्थानीय नगर निकाय (नगर निगम, नगर परिषद या नगर पंचायत) द्वारा लिया जाने वाला अनिवार्य वार्षिक कर है।",
      awareCard2Title: "आपका कर कहाँ उपयोग होता है?",
      awareCard2Desc:
        "नगर निकाय का राजस्व सीधे पक्की सड़कों, स्ट्रीट लाइट, भूमिगत जल निकासी, कचरा प्रबंधन, जलापूर्ति रखरखाव और सार्वजनिक पार्कों जैसी नागरिक सुविधाओं में लगता है।",
      awareCard3Title: "इसका मूल्यांकन कैसे होता है?",
      awareCard3Desc:
        "कर्नाटक की स्व-मूल्यांकन योजना (SAS) के तहत, कर आपकी संपत्ति के ज़ोन/क्षेत्र वर्गीकरण, निर्मित क्षेत्रफल, उपयोग प्रकार (आवासीय या व्यावसायिक), स्व-निवास/किराए और भवन की आयु पर निर्भर करता है।",
      awarenessBannerTitle: "मुख्य शब्द सरल भाषा में",
      awarenessBannerDesc:
        "<strong>खाता / ई-खाता:</strong> कर और नागरिक सेवाओं के लिए उपयोग होने वाला नगर निकाय का संपत्ति रिकॉर्ड। &nbsp;|&nbsp; <strong>PID / SAS नंबर:</strong> पिछली रसीदों पर छपा विशिष्ट संपत्ति पहचान या स्व-मूल्यांकन आवेदन नंबर। &nbsp;|&nbsp; <strong>छूट अवधि:</strong> वित्तीय वर्ष की शुरुआत में समय से पहले भुगतान पर मिलने वाली छूट अवधि।",

      guidanceTag: "मॉड्यूल 2 • प्रक्रिया मार्गदर्शन",
      guidanceTitle: "चरण-दर-चरण संपत्ति कर मार्गदर्शन",
      guidanceLead:
        "चाहे आप पहली बार घर के मालिक बने हों या वार्षिक संपत्ति कर रिटर्न भर रहे हों, इन पांच सरल चरणों का पालन करें।",
      step1Title: "अपना स्थानीय प्राधिकरण और वार्ड पहचानें",
      step1Desc:
        "नीचे दिए गए जिला चयनकर्ता की मदद से पुष्टि करें कि आपके क्षेत्र का संचालन कौन-सा नगर निकाय करता है (जैसे काडुबीसनहल्ली और न्यू होराइजन कॉलेज रोड के लिए बेंगलुरु नगर निगम)।",
      step2Title: "संपत्ति और मूल्यांकन विवरण एकत्र करें",
      step2Desc:
        "शुरू करने से पहले अपना खाता / ई-खाता विवरण, पिछली कर रसीद (PID या SAS नंबर के लिए), सेल डीड सारांश और निर्मित क्षेत्रफल की माप तैयार रखें।",
      step3Title: "संपत्ति उपयोग और ज़ोन श्रेणी जांचें",
      step3Desc:
        "जांचें कि संपत्ति का कोई हिस्सा स्व-निवास, किराए या व्यावसायिक उपयोग में है या नहीं, क्योंकि उपयोग और ज़ोन के अनुसार दरें बदलती हैं।",
      step4Title: "मूल्यांकन और लागू छूट की समीक्षा करें",
      step4Desc:
        "आधिकारिक नगर पोर्टल या नागरिक सेवा केंद्र पर विवरण जांचें। शुरुआती छूट पाने और मासिक ब्याज जुर्माने से बचने के लिए निर्धारित समय के भीतर भुगतान करें।",
      step5Title: "आधिकारिक माध्यम से भुगतान करें और रसीद सहेजें",
      step5Desc:
        "केवल आधिकारिक सरकारी पोर्टल या अधिकृत काउंटरों (जैसे बैंगलोरवन / कर्नाटकवन) के माध्यम से भुगतान करें और भविष्य के लिए रसीद डाउनलोड या सुरक्षित रखें।",

      districtTag: "मॉड्यूल 3 • क्षेत्रीय नागरिक मानचित्रण",
      districtTitle: "कर्नाटक जिला चयन और स्थानीय प्राधिकरण मार्गदर्शन",
      districtLead:
        "अपने क्षेत्र के लिए जिम्मेदार नगर निगम, नगर परिषद या स्थानीय शासी निकाय की पहचान करने के लिए कर्नाटक के 31 जिलों में से किसी को भी चुनें।",
      districtSelectLabel: "कर्नाटक का जिला चुनें",
      districtHelperText:
        "सुझाव: न्यू होराइजन कॉलेज रोड और काडुबीसनहल्ली बेंगलुरु शहरी जिले के अंतर्गत आते हैं।",
      authLabelBody: "प्रमुख शासी प्राधिकरण",
      authLabelCoverage: "स्थानीय क्षेत्राधिकार",
      authLabelGuidance: "नागरिक मार्गदर्शन और संपर्क स्थान",
      authLabelChannel: "अनुशंसित सत्यापन माध्यम",

      checklistTag: "मॉड्यूल 4 • तैयारी गाइड",
      checklistTitle: "संपत्ति कर दस्तावेज़ चेकलिस्ट",
      checklistLead:
        "संपत्ति कर भरने, खाता अपडेट के लिए आवेदन करने या नगर राजस्व कार्यालय जाने से पहले ये दस्तावेज़ तैयार रखें। तैयारी के साथ इन्हें यहीं टिक करें।",
      checklistReadyLabel: "दस्तावेज़ तैयार हैं",
      checklistResetBtn: "चेकलिस्ट रीसेट करें",

      faqTag: "मॉड्यूल 5 • शंका समाधान",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
      faqLead:
        "शहरी निवासियों द्वारा साझा किए गए सामान्य संपत्ति कर प्रश्नों और भ्रांतियों के सीधे और सरल उत्तर।",

      assistTag: "मॉड्यूल 6 • आधिकारिक सहायता चैनल",
      assistTitle: "नागरिक सहायता और संपर्क स्थान",
      assistLead:
        "गणना से जुड़ी शंकाओं, खाता त्रुटियों या रसीद सुधार के लिए किससे संपर्क करें यह नहीं पता? इन आधिकारिक नगर सहायता चैनलों से शुरुआत करें।",
      assist1Title: "1. वार्ड / क्षेत्रीय राजस्व कार्यालय",
      assist1Desc:
        "संपत्ति माप सुधार, खाता संबंधी प्रश्नों या मूल्यांकन विवादों के लिए अपने स्थानीय नगर वार्ड कार्यालय या सहायक राजस्व अधिकारी (ARO) डेस्क पर जाएं।",
      assist1Meta:
        "न्यू होराइजन कॉलेज रोड और काडुबीसनहल्ली के लिए: अपने स्थानीय महादेवपुरा ज़ोन / वार्ड राजस्व कार्यालय से संपर्क करें।",
      assist2Title: "2. नागरिक सेवा केंद्र",
      assist2Desc:
        "बैंगलोरवन (बेंगलुरु में) और कर्नाटकवन (कर्नाटक के जिलों में) जैसे अधिकृत केंद्र कर चालान खोजने, भुगतान रसीद और नगर आवेदनों में सहायता करते हैं।",
      assist2Meta:
        "तेज़ काउंटर सहायता के लिए अपना PID / SAS आवेदन नंबर और फोटो पहचान पत्र साथ रखें।",
      assist3Title: "3. आधिकारिक नगर पोर्टल और हेल्पलाइन",
      assist3Desc:
        "केवल सत्यापित सरकारी नगर पोर्टल (जैसे बेंगलुरु में BBMP संपत्ति कर पोर्टल या अन्य नगर निकायों के लिए e-Aasthi पोर्टल) और आधिकारिक नागरिक हेल्पलाइन का उपयोग करें।",
      assist3Meta:
        "असत्यापित बिचौलियों से बचें; हमेशा आधिकारिक कंप्यूटरीकृत रसीद प्राप्त करें।",
      assistChecklistHeading: "आधिकारिक हेल्पडेस्क से संपर्क करने से पहले तैयार रखें:",
      assistTip1: "आपका संपत्ति पहचान नंबर (PID) या पिछला SAS आवेदन नंबर",
      assistTip2: "मालिक का नाम और सटीक वार्ड / क्षेत्र का नाम (जैसे काडुबीसनहल्ली)",
      assistTip3: "पिछली भुगतान की गई संपत्ति कर रसीद या ई-खाता की प्रति",
      assistTip4: "अपनी शंका का स्पष्ट विवरण (क्षेत्रफल, उपयोग परिवर्तन या रसीद त्रुटि)",

      footerTitle: "प्रॉपर्टीवाइज़ — स्मार्ट संपत्ति कर जागरूकता और नागरिक सहायता मंच",
      footerDesc:
        "समुदाय आधारित परियोजना • कंप्यूटर विज्ञान और इंजीनियरिंग विभाग, न्यू होराइजन कॉलेज ऑफ इंजीनियरिंग, बेंगलुरु (2026–2027)।",
      footerScope: "नागरिक जागरूकता के लिए स्थिर सूचनात्मक प्रोटोटाइप • English, ಕನ್ನಡ, हिन्दी",
      backToTop: "ऊपर जाएं ↑"
    }
  };

  /* ------------------------------------------------------------------------
     2. Karnataka 31-District & Local Authority Dataset
     ------------------------------------------------------------------------ */
  const AUTHORITY_TYPE_LABELS = {
    en: {
      corp: "Municipal Corporation",
      cmc: "City Municipal Council / ULB",
      special: "Metropolitan Municipal Corporation"
    },
    kn: {
      corp: "ಮಹಾನಗರ ಪಾಲಿಕೆ",
      cmc: "ನಗರಸಭೆ / ಸ್ಥಳೀಯ ನಗರ ಸಂಸ್ಥೆ",
      special: "ಬೃಹತ್ ಮಹಾನಗರ ಪಾಲಿಕೆ"
    },
    hi: {
      corp: "नगर निगम",
      cmc: "नगर परिषद / स्थानीय निकाय",
      special: "महानगर निगम"
    }
  };

  const DISTRICTS = [
    {
      id: "bengaluru-urban",
      type: "special",
      name: { en: "Bengaluru Urban", kn: "ಬೆಂಗಳೂರು ನಗರ", hi: "बेंगलुरु शहरी" },
      body: {
        en: "Bruhat Bengaluru Mahanagara Palike (BBMP) & Urban Local Bodies (Anekal / Yelahanka / Bommanahalli / Mahadevapura Zones)",
        kn: "ಬೃಹತ್ ಬೆಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (BBMP) ಮತ್ತು ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು (ಮಹದೇವಪುರ / ಆನೇಕಲ್ / ಯಲಹಂಕ / ಬೊಮ್ಮನಹಳ್ಳಿ ವಲಯಗಳು)",
        hi: "बृहत बेंगलुरु महानगर पालिका (BBMP) और शहरी स्थानीय निकाय (महादेवपुरा / अनेकल / येलहंका / बोम्मनहल्ली ज़ोन)"
      },
      coverage: {
        en: "All BBMP wards including Kadubeesanahalli, New Horizon College Road, Bellandur, Marathahalli, Whitefield, and surrounding CMC/TMC areas.",
        kn: "ಕಾಡುಬೀಸನಹಳ್ಳಿ, ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್, ಬೆಳ್ಳಂದೂರು, ಮಾರತಹಳ್ಳಿ, ವೈಟ್‌ಫೀಲ್ಡ್ ಸೇರಿದಂತೆ ಎಲ್ಲಾ BBMP ವಾರ್ಡ್‌ಗಳು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ನಗರಸಭೆ/ಪುರಸಭೆ ಪ್ರದೇಶಗಳು.",
        hi: "काडुबीसनहल्ली, न्यू होराइजन कॉलेज रोड, बेलंदूर, मराठाहल्ली, व्हाइटफील्ड सहित सभी BBMP वार्ड और आसपास के नगर परिषद क्षेत्र।"
      },
      guidance: {
        en: "Residents of Kadubeesanahalli & New Horizon College Road fall under Mahadevapura Zone. Keep your PID or SAS Application Number ready and visit the Ward Revenue Office / ARO desk or BangaloreOne centre.",
        kn: "ಕಾಡುಬೀಸನಹಳ್ಳಿ ಮತ್ತು ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್ ನಿವಾಸಿಗಳು ಮಹದೇವಪುರ ವಲಯಕ್ಕೆ ಒಳಪಡುತ್ತಾರೆ. ನಿಮ್ಮ PID ಅಥವಾ SAS ಸಂಖ್ಯೆಯನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಂಡು ವಾರ್ಡ್ ಕಂದಾಯ ಕಚೇರಿ / ARO ಅಥವಾ ಬೆಂಗಳೂರುಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.",
        hi: "काडुबीसनहल्ली और न्यू होराइजन कॉलेज रोड के निवासी महादेवपुरा ज़ोन के अंतर्गत आते हैं। अपना PID या SAS नंबर तैयार रखें और वार्ड राजस्व कार्यालय / ARO डेस्क या बैंगलोरवन केंद्र जाएं।"
      },
      channel: {
        en: "BBMP Official Property Tax Portal, Zonal Assistant Revenue Officer (ARO) Office, & BangaloreOne Centres.",
        kn: "BBMP ಅಧಿಕೃತ ಆಸ್ತಿ ತೆರಿಗೆ ಪೋರ್ಟಲ್, ವಲಯ ಸಹಾಯಕ ಕಂದಾಯ ಅಧಿಕಾರಿ (ARO) ಕಚೇರಿ ಮತ್ತು ಬೆಂಗಳೂರುಒನ್ ಕೇಂದ್ರಗಳು.",
        hi: "BBMP आधिकारिक संपत्ति कर पोर्टल, क्षेत्रीय सहायक राजस्व अधिकारी (ARO) कार्यालय और बैंगलोरवन केंद्र।"
      }
    },
    {
      id: "mysuru",
      type: "corp",
      name: { en: "Mysuru", kn: "ಮೈಸೂರು", hi: "मैसूरु" },
      body: {
        en: "Mysuru City Corporation (MCC) & District Urban Local Bodies",
        kn: "ಮೈಸೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ಮತ್ತು ಜಿಲ್ಲಾ ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "मैसूरु नगर निगम (MCC) और जिला शहरी स्थानीय निकाय"
      }
    },
    {
      id: "dakshina-kannada",
      type: "corp",
      name: { en: "Dakshina Kannada", kn: "ದಕ್ಷಿಣ ಕನ್ನಡ", hi: "दक्षिण कन्नड़" },
      body: {
        en: "Mangaluru City Corporation (MCC) & District CMCs/TMCs (Puttur, Bantwal, Ullal)",
        kn: "ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ಮತ್ತು ಜಿಲ್ಲೆಯ ನಗರಸಭೆ/ಪುರಸಭೆಗಳು (ಪುತ್ತೂರು, ಬಂಟ್ವಾಳ, ಉಳ್ಳಾಲ)",
        hi: "मंगलुरु नगर निगम (MCC) और जिला नगर परिषद (पुत्तूर, बंटवाल, उल्लाल)"
      }
    },
    {
      id: "dharwad",
      type: "corp",
      name: { en: "Dharwad", kn: "ಧಾರವಾಡ", hi: "धारवाड़" },
      body: {
        en: "Hubballi-Dharwad Municipal Corporation (HDMC) & Local ULBs",
        kn: "ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಮಹಾನಗರ ಪಾಲಿಕೆ (HDMC) ಮತ್ತು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "हुब्बल्ली-धारवाड़ नगर निगम (HDMC) और स्थानीय निकाय"
      }
    },
    {
      id: "belagavi",
      type: "corp",
      name: { en: "Belagavi", kn: "ಬೆಳಗಾವಿ", hi: "बेलगावी" },
      body: {
        en: "Belagavi City Corporation (BCC) & District CMCs/TMCs (Gokak, Nipani, Athani)",
        kn: "ಬೆಳಗಾವಿ ಮಹಾನಗರ ಪಾಲಿಕೆ (BCC) ಮತ್ತು ಜಿಲ್ಲೆಯ ನಗರಸಭೆ/ಪುರಸಭೆಗಳು (ಗೋಕಾಕ್, ನಿಪ್ಪಾಣಿ, ಅಥಣಿ)",
        hi: "बेलगावी नगर निगम (BCC) और जिला नगर परिषद (गोकक, निपाणी, अथणी)"
      }
    },
    {
      id: "kalaburagi",
      type: "corp",
      name: { en: "Kalaburagi", kn: "ಕಲಬುರಗಿ", hi: "कलबुरगी" },
      body: {
        en: "Kalaburagi Mahanagara Palike (KMP) & District Local Bodies",
        kn: "ಕಲಬುರಗಿ ಮಹಾನಗರ ಪಾಲಿಕೆ (KMP) ಮತ್ತು ಜಿಲ್ಲಾ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "कलबुरगी महानगर पालिका (KMP) और जिला स्थानीय निकाय"
      }
    },
    {
      id: "shivamogga",
      type: "corp",
      name: { en: "Shivamogga", kn: "ಶಿವಮೊಗ್ಗ", hi: "शिवमोग्गा" },
      body: {
        en: "Shivamogga City Corporation (SMC) & Bhadravati / Sagar ULBs",
        kn: "ಶಿವಮೊಗ್ಗ ಮಹಾನಗರ ಪಾಲಿಕೆ (SMC) ಮತ್ತು ಭದ್ರಾವತಿ / ಸಾಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "शिवमोग्गा नगर निगम (SMC) और भद्रावती / सागर स्थानीय निकाय"
      }
    },
    {
      id: "tumakuru",
      type: "corp",
      name: { en: "Tumakuru", kn: "ತುಮಕೂರು", hi: "तुमकुरु" },
      body: {
        en: "Tumakuru City Corporation (TCC) & District CMCs/TMCs (Tiptur, Sira)",
        kn: "ತುಮಕೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (TCC) ಮತ್ತು ಜಿಲ್ಲೆಯ ನಗರಸಭೆ/ಪುರಸಭೆಗಳು (ತಿಪಟೂರು, ಸಿರಾ)",
        hi: "तुमकुरु नगर निगम (TCC) और जिला नगर परिषद (तिपटूर, सिरा)"
      }
    },
    {
      id: "davanagere",
      type: "corp",
      name: { en: "Davanagere", kn: "ದಾವಣಗೆರೆ", hi: "दावणगेरे" },
      body: {
        en: "Davanagere City Corporation (DCC) & Harihar / Honnali ULBs",
        kn: "ದಾವಣಗೆರೆ ಮಹಾನಗರ ಪಾಲಿಕೆ (DCC) ಮತ್ತು ಹರಿಹರ / ಹೊನ್ನಾಳಿ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "दावणगेरे नगर निगम (DCC) और हरिहर / होन्नाली स्थानीय निकाय"
      }
    },
    {
      id: "ballari",
      type: "corp",
      name: { en: "Ballari", kn: "ಬಳ್ಳಾರಿ", hi: "बल्लारी" },
      body: {
        en: "Ballari City Corporation (BCC) & Siruguppa / Sandur Local Bodies",
        kn: "ಬಳ್ಳಾರಿ ಮಹಾನಗರ ಪಾಲಿಕೆ (BCC) ಮತ್ತು ಸಿರುಗುಪ್ಪ / ಸಂಡೂರು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "बल्लारी नगर निगम (BCC) और सिरुगुप्पा / संदूर स्थानीय निकाय"
      }
    },
    {
      id: "vijayapura",
      type: "corp",
      name: { en: "Vijayapura", kn: "ವಿಜಯಪುರ", hi: "विजयपुरा" },
      body: {
        en: "Vijayapura City Corporation (VCC) & Indi / Muddebihal ULBs",
        kn: "ವಿಜಯಪುರ ಮಹಾನಗರ ಪಾಲಿಕೆ (VCC) ಮತ್ತು ಇಂಡಿ / ಮುದ್ದೇಬಿಹಾಳ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "विजयपुरा नगर निगम (VCC) और इंडी / मुद्देबिहाल स्थानीय निकाय"
      }
    },
    {
      id: "bagalkote",
      type: "cmc",
      name: { en: "Bagalkote", kn: "ಬಾಗಲಕೋಟೆ", hi: "बागलकोट" },
      body: {
        en: "Bagalkote City Municipal Council (CMC) & Jamkhandi / Mudhol / Ilkal ULBs",
        kn: "ಬಾಗಲಕೋಟೆ ನಗರಸಭೆ ಮತ್ತು ಜಮಖಂಡಿ / ಮುಧೋಳ / ಇಳಕಲ್ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "बागलकोट नगर परिषद और जामखंडी / मुधोल / इलकल स्थानीय निकाय"
      }
    },
    {
      id: "bengaluru-rural",
      type: "cmc",
      name: { en: "Bengaluru Rural", kn: "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ", hi: "बेंगलुरु ग्रामीण" },
      body: {
        en: "Doddaballapura, Devanahalli, Hoskote & Nelamangala CMCs / TMCs & Gram Panchayats",
        kn: "ದೊಡ್ಡಬಳ್ಳಾಪುರ, ದೇವನಹಳ್ಳಿ, ಹೊಸಕೋಟೆ ಮತ್ತು ನೆಲಮಂಗಲ ನಗರಸಭೆ/ಪುರಸಭೆಗಳು ಹಾಗೂ ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳು",
        hi: "डोड्डाबल्लापुरा, देवनहल्ली, होसकोटे और नेलमंगला नगर परिषद व ग्राम पंचायतें"
      }
    },
    {
      id: "bidar",
      type: "cmc",
      name: { en: "Bidar", kn: "ಬೀದರ್", hi: "बीदर" },
      body: {
        en: "Bidar City Municipal Council (CMC) & Basavakalyan / Bhalki / Humnabad ULBs",
        kn: "ಬೀದರ್ ನಗರಸಭೆ ಮತ್ತು ಬಸವಕಲ್ಯಾಣ / ಭಾಲ್ಕಿ / ಹುಮನಾಬಾದ್ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "बीदर नगर परिषद और बसवकल्याण / भाल्की / हुमनाबाद स्थानीय निकाय"
      }
    },
    {
      id: "chamarajanagar",
      type: "cmc",
      name: { en: "Chamarajanagar", kn: "ಚಾಮರಾಜನಗರ", hi: "चामराजनगर" },
      body: {
        en: "Chamarajanagar CMC, Kollegal CMC & Gundlupet / Yelandur Local Bodies",
        kn: "ಚಾಮರಾಜನಗರ ನಗರಸಭೆ, ಕೊಳ್ಳೇಗಾಲ ನಗರಸಭೆ ಮತ್ತು ಗುಂಡ್ಲುಪೇಟೆ / ಯಳಂದೂರು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "चामराजनगर नगर परिषद, कोल्लेगल नगर परिषद और गुंडलुपेट / येलंदूर स्थानीय निकाय"
      }
    },
    {
      id: "chikkaballapur",
      type: "cmc",
      name: { en: "Chikkaballapur", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ", hi: "चिक्कबल्लापुर" },
      body: {
        en: "Chikkaballapur CMC, Chintamani CMC & Gauribidanur / Sidlaghatta ULBs",
        kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ ನಗರಸಭೆ, ಚಿಂತಾಮಣಿ ನಗರಸಭೆ ಮತ್ತು ಗೌರಿಬಿದನೂರು / ಶಿಡ್ಲಘಟ್ಟ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "चिक्कबल्लापुर नगर परिषद, चिंतामणि नगर परिषद और गौरीबिदनूर / सिदलाघट्टा स्थानीय निकाय"
      }
    },
    {
      id: "chikkamagaluru",
      type: "cmc",
      name: { en: "Chikkamagaluru", kn: "ಚಿಕ್ಕಮಗಳೂರು", hi: "चिक्कमगलुरु" },
      body: {
        en: "Chikkamagaluru CMC & Kadur / Tarikere / Koppa Local Bodies",
        kn: "ಚಿಕ್ಕಮಗಳೂರು ನಗರಸಭೆ ಮತ್ತು ಕಡೂರು / ತರೀಕೆರೆ / ಕೊಪ್ಪ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "चिक्कमगलुरु नगर परिषद और कडूर / तरिकेरे / कोप्पा स्थानीय निकाय"
      }
    },
    {
      id: "chitradurga",
      type: "cmc",
      name: { en: "Chitradurga", kn: "ಚಿತ್ರದುರ್ಗ", hi: "चित्रदुर्ग" },
      body: {
        en: "Chitradurga CMC, Hiriyur CMC & Challakere / Hosadurga ULBs",
        kn: "ಚಿತ್ರದುರ್ಗ ನಗರಸಭೆ, ಹಿರಿಯೂರು ನಗರಸಭೆ ಮತ್ತು ಚಳ್ಳಕೆರೆ / ಹೊಸದುರ್ಗ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "चित्रदुर्ग नगर परिषद, हिरियूर नगर परिषद और चल्लकेरे / होसदुर्गा स्थानीय निकाय"
      }
    },
    {
      id: "gadag",
      type: "cmc",
      name: { en: "Gadag", kn: "ಗದಗ", hi: "गदग" },
      body: {
        en: "Gadag-Betageri CMC & Mundargi / Ron / Nargund Local Bodies",
        kn: "ಗದಗ-ಬೆಟಗೇರಿ ನಗರಸಭೆ ಮತ್ತು ಮುಂಡರಗಿ / ರೋಣ / ನರಗುಂದ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "गदग-बेटागेरी नगर परिषद और मुंडार्गी / रोन / नरगुंद स्थानीय निकाय"
      }
    },
    {
      id: "hassan",
      type: "cmc",
      name: { en: "Hassan", kn: "ಹಾಸನ", hi: "हासन" },
      body: {
        en: "Hassan City Municipal Council (CMC) & Arsikere / Channarayapatna / Holenarasipura ULBs",
        kn: "ಹಾಸನ ನಗರಸಭೆ ಮತ್ತು ಅರಸೀಕೆರೆ / ಚನ್ನರಾಯಪಟ್ಟಣ / ಹೊಳೆನರಸೀಪುರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "हासन नगर परिषद और अरसीकेरे / चन्नरायपटना / होलेनरसीपुरा स्थानीय निकाय"
      }
    },
    {
      id: "haveri",
      type: "cmc",
      name: { en: "Haveri", kn: "ಹಾವೇರಿ", hi: "हावेरी" },
      body: {
        en: "Haveri CMC, Ranebennur CMC & Byadgi / Shiggaon Local Bodies",
        kn: "ಹಾವೇರಿ ನಗರಸಭೆ, ರಾಣೇಬೆನ್ನೂರು ನಗರಸಭೆ ಮತ್ತು ಬ್ಯಾಡಗಿ / ಶಿಗ್ಗಾಂವ್ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "हावेरी नगर परिषद, राणेबेन्नूर नगर परिषद और ब्याडगी / शिग्गांव स्थानीय निकाय"
      }
    },
    {
      id: "kodagu",
      type: "cmc",
      name: { en: "Kodagu", kn: "ಕೊಡಗು", hi: "कोडगु" },
      body: {
        en: "Madikeri CMC & Virajpet / Kushalnagar / Somwarpet Town Panchayats",
        kn: "ಮಡಿಕೇರಿ ನಗರಸಭೆ ಮತ್ತು ವಿರಾಜಪೇಟೆ / ಕುಶಾಲನಗರ / ಸೋಮವಾರಪೇಟೆ ಪಟ್ಟಣ ಪಂಚಾಯಿತಿಗಳು",
        hi: "मडिकेरी नगर परिषद और विराजपेट / कुशालनगर / सोमवारपेट नगर पंचायतें"
      }
    },
    {
      id: "kolar",
      type: "cmc",
      name: { en: "Kolar", kn: "ಕೋಲಾರ", hi: "कोलार" },
      body: {
        en: "Kolar CMC, Robertsonpet (KGF) CMC & Mulbagal / Bangarapet / Malur ULBs",
        kn: "ಕೋಲಾರ ನಗರಸಭೆ, ರಾಬರ್ಟ್‌ಸನ್‌ಪೇಟೆ (KGF) ನಗರಸಭೆ ಮತ್ತು ಮುಳಬಾಗಿಲು / ಬಂಗಾರಪೇಟೆ / ಮಾಲೂರು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "कोलार नगर परिषद, रॉबर्टसनपेट (KGF) नगर परिषद और मुलबागल / बंगारपेट / मालूर स्थानीय निकाय"
      }
    },
    {
      id: "koppal",
      type: "cmc",
      name: { en: "Koppal", kn: "ಕೊಪ್ಪಳ", hi: "कोप्पल" },
      body: {
        en: "Koppal CMC, Gangavathi CMC & Kushtagi / Yelburga Local Bodies",
        kn: "ಕೊಪ್ಪಳ ನಗರಸಭೆ, ಗಂಗಾವತಿ ನಗರಸಭೆ ಮತ್ತು ಕುಷ್ಟಗಿ / ಯಲಬುರ್ಗಾ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "कोप्पल नगर परिषद, गंगावती नगर परिषद और कुष्टगी / येलबुर्गा स्थानीय निकाय"
      }
    },
    {
      id: "mandya",
      type: "cmc",
      name: { en: "Mandya", kn: "ಮಂಡ್ಯ", hi: "मंड्या" },
      body: {
        en: "Mandya CMC & Maddur / Malavalli / Pandavapura / Srirangapatna ULBs",
        kn: "ಮಂಡ್ಯ ನಗರಸಭೆ ಮತ್ತು ಮದ್ದೂರು / ಮಳವಳ್ಳಿ / ಪಾಂಡವಪುರ / ಶ್ರೀರಂಗಪಟ್ಟಣ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "मंड्या नगर परिषद और मद्दूर / मलवल्ली / पांडवपुरा / श्रीरंगपटना स्थानीय निकाय"
      }
    },
    {
      id: "raichur",
      type: "cmc",
      name: { en: "Raichur", kn: "ರಾಯಚೂರು", hi: "रायचूर" },
      body: {
        en: "Raichur City Corporation / CMC & Sindhanur / Manvi / Lingasugur ULBs",
        kn: "ರಾಯಚೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ / ನಗರಸಭೆ ಮತ್ತು ಸಿಂಧನೂರು / ಮಾನ್ವಿ / ಲಿಂಗಸುಗೂರು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "रायचूर नगर निगम / परिषद और सिंधनूर / मानवी / लिंगसुगुर स्थानीय निकाय"
      }
    },
    {
      id: "ramanagara",
      type: "cmc",
      name: { en: "Ramanagara", kn: "ರಾಮನಗರ", hi: "रामनगरा" },
      body: {
        en: "Ramanagara CMC, Channapatna CMC & Kanakapura / Magadi Local Bodies",
        kn: "ರಾಮನಗರ ನಗರಸಭೆ, ಚನ್ನಪಟ್ಟಣ ನಗರಸಭೆ ಮತ್ತು ಕನಕಪುರ / ಮಾಗಡಿ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "रामनगरा नगर परिषद, चन्नपटना नगर परिषद और कनकपुरा / मागडी स्थानीय निकाय"
      }
    },
    {
      id: "udupi",
      type: "cmc",
      name: { en: "Udupi", kn: "ಉಡುಪಿ", hi: "उडुपी" },
      body: {
        en: "Udupi City Municipal Council (CMC) & Kundapura / Karkala / Kaup ULBs",
        kn: "ಉಡುಪಿ ನಗರಸಭೆ ಮತ್ತು ಕುಂದಾಪುರ / ಕಾರ್ಕಳ / ಕಾಪು ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "उडुपी नगर परिषद और कुंदापुरा / करकला / कौप स्थानीय निकाय"
      }
    },
    {
      id: "uttara-kannada",
      type: "cmc",
      name: { en: "Uttara Kannada", kn: "ಉತ್ತರ ಕನ್ನಡ", hi: "उत्तर कन्नड़" },
      body: {
        en: "Karwar CMC, Sirsi CMC & Dandeli / Bhatkal / Kumta / Honnavar ULBs",
        kn: "ಕಾರವಾರ ನಗರಸಭೆ, ಶಿರಸಿ ನಗರಸಭೆ ಮತ್ತು ದಾಂಡೇಲಿ / ಭಟ್ಕಳ / ಕುಮಟಾ / ಹೊನ್ನಾವರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "कारवार नगर परिषद, सिरसी नगर परिषद और दांदेली / भटकल / कुमटा / होन्नावर स्थानीय निकाय"
      }
    },
    {
      id: "vijayanagara",
      type: "cmc",
      name: { en: "Vijayanagara", kn: "ವಿಜಯನಗರ", hi: "विजयनगर" },
      body: {
        en: "Hosapete City Municipal Council (CMC) & Harapanahalli / Kudligi / Hagaribommanahalli ULBs",
        kn: "ಹೊಸಪೇಟೆ ನಗರಸಭೆ ಮತ್ತು ಹರಪನಹಳ್ಳಿ / ಕೂಡ್ಲಿಗಿ / ಹಗರಿಬೊಮ್ಮನಹಳ್ಳಿ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "होसपेटे नगर परिषद और हरपनहल्ली / कुडलिगी / हगरीबोम्मनहल्ली स्थानीय निकाय"
      }
    },
    {
      id: "yadgir",
      type: "cmc",
      name: { en: "Yadgir", kn: "ಯಾದಗಿರಿ", hi: "यादगिर" },
      body: {
        en: "Yadgir CMC, Shahapur CMC & Shorapur Municipal Council / Local Bodies",
        kn: "ಯಾದಗಿರಿ ನಗರಸಭೆ, ಶಹಾಪುರ ನಗರಸಭೆ ಮತ್ತು ಸುರಪುರ ಪುರಸಭೆ / ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು",
        hi: "यादगिर नगर परिषद, शाहपुर नगर परिषद और शोरापुर स्थानीय निकाय"
      }
    }
  ];

  function getDistrictDetails(district, lang) {
    const typeLabel = AUTHORITY_TYPE_LABELS[lang][district.type];
    const distName = district.name[lang];
    const bodyName = district.body[lang];

    if (district.coverage && district.guidance && district.channel) {
      return {
        typeLabel,
        distName,
        bodyName,
        coverage: district.coverage[lang],
        guidance: district.guidance[lang],
        channel: district.channel[lang]
      };
    }

    if (lang === "kn") {
      return {
        typeLabel,
        distName,
        bodyName,
        coverage: `${distName} ಜಿಲ್ಲೆಯ ನಗರ ವಾರ್ಡ್‌ಗಳು, ಪಟ್ಟಣ ಪ್ರದೇಶಗಳು (ನಗರಸಭೆ/ಪುರಸಭೆ/ಪಟ್ಟಣ ಪಂಚಾಯಿತಿ) ಹಾಗೂ ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸಂಬಂಧಿತ ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳು.`,
        guidance: `ಆಸ್ತಿ ತೆರಿಗೆ ಮೌಲ್ಯಮಾಪನ, ಖಾತಾ ವಿಚಾರಣೆ ಅಥವಾ ರಶೀದಿ ತಿದ್ದುಪಡಿಗಾಗಿ ನಿಮ್ಮ ವಾರ್ಡ್ ಕಂದಾಯ ಕಚೇರಿ, ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ಕಚೇರಿ ಅಥವಾ ಹತ್ತಿರದ ಕರ್ನಾಟಕಒನ್ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ.`,
        channel: `ಅಧಿಕೃತ ಕರ್ನಾಟಕ ಪಾಲಿಕೆ / ಇ-ಆಸ್ತಿ (e-Aasthi) ಪೋರ್ಟಲ್, ಸ್ಥಳೀಯ ವಾರ್ಡ್ ಕಂದಾಯ ಕಚೇರಿ ಮತ್ತು ಕರ್ನಾಟಕಒನ್ ಕೇಂದ್ರಗಳು.`
      };
    }

    if (lang === "hi") {
      return {
        typeLabel,
        distName,
        bodyName,
        coverage: `${distName} जिले के शहरी वार्ड, नगर परिषद/नगर पंचायत क्षेत्र तथा ग्रामीण क्षेत्रों में संबंधित ग्राम पंचायतें।`,
        guidance: `संपत्ति कर मूल्यांकन, खाता संबंधी जानकारी या रसीद सुधार के लिए अपने स्थानीय नगर निकाय के राजस्व कार्यालय, वार्ड कार्यालय या नज़दीकी कर्नाटकवन केंद्र से संपर्क करें।`,
        channel: `आधिकारिक कर्नाटक नगर निकाय / ई-आस्थि (e-Aasthi) पोर्टल, स्थानीय वार्ड राजस्व कार्यालय और कर्नाटकवन केंद्र।`
      };
    }

    return {
      typeLabel,
      distName,
      bodyName,
      coverage: `Urban wards under the municipal corporation / councils across ${distName} district, and respective Gram Panchayats for rural jurisdictions.`,
      guidance: `Approach your local Municipal Revenue Office, Ward Office, or nearest KarnatakaOne centre with your property assessment / Khata number for tax queries and updates.`,
      channel: `Official Karnataka Municipal Portal (e-Aasthi / ULB Portal), Local Ward Revenue Desk, & KarnatakaOne Centres.`
    };
  }

  /* ------------------------------------------------------------------------
     3. Categorised Document Checklist Data
     ------------------------------------------------------------------------ */
  const CHECKLIST_DATA = {
    en: [
      {
        groupTitle: "A. Ownership & Identity Records",
        items: [
          {
            id: "doc-sale-deed",
            title: "Registered Sale Deed / Ownership Title Copy",
            note: "Confirms legal ownership, property boundaries, and measurement."
          },
          {
            id: "doc-khata",
            title: "Khata Certificate & Khata Extract (or e-Khata)",
            note: "Required for municipal tax account identification and transfers."
          },
          {
            id: "doc-id-proof",
            title: "Owner Photo ID & Address Proof",
            note: "Aadhaar, PAN, Voter ID, or Passport for counter verification."
          },
          {
            id: "doc-ec",
            title: "Encumbrance Certificate (EC) — Recent Copy",
            note: "Needed mainly for new registration, Khata transfer, or mutation."
          }
        ]
      },
      {
        groupTitle: "B. Tax Assessment & Payment Records",
        items: [
          {
            id: "doc-prev-receipt",
            title: "Previous Year Property Tax Receipt",
            note: "Contains your PID, SAS Application Number, and ward details."
          },
          {
            id: "doc-area-plan",
            title: "Sanctioned Building Plan / Built-Up Area Details",
            note: "Helps verify floor-wise area and residential/commercial split."
          },
          {
            id: "doc-occupancy",
            title: "Occupancy / Rental Usage Details (if applicable)",
            note: "Needed if part or all of the property is rented out."
          },
          {
            id: "doc-rebate-proof",
            title: "Special Category Proof (if claiming exemption)",
            note: "Supporting documents for senior citizen or special civic concessions where applicable."
          }
        ]
      }
    ],
    kn: [
      {
        groupTitle: "A. ಮಾಲೀಕತ್ವ ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆಗಳು",
        items: [
          {
            id: "doc-sale-deed",
            title: "ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ / ಮಾಲೀಕತ್ವದ ಪತ್ರದ ಪ್ರತಿ",
            note: "ಕಾನೂನುಬದ್ಧ ಮಾಲೀಕತ್ವ ಮತ್ತು ಆಸ್ತಿ ಅಳತೆಯನ್ನು ದೃಢಪಡಿಸುತ್ತದೆ."
          },
          {
            id: "doc-khata",
            title: "ಖಾತಾ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಖಾತಾ ಉದ್ಧರಣೆ (ಅಥವಾ ಇ-ಖಾತಾ)",
            note: "ಪಾಲಿಕೆ ತೆರಿಗೆ ಖಾತೆ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ವರ್ಗಾವಣೆಗೆ ಅಗತ್ಯ."
          },
          {
            id: "doc-id-proof",
            title: "ಮಾಲೀಕರ ಭಾವಚಿತ್ರವಿರುವ ಗುರುತಿನ ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ",
            note: "ಕೌಂಟರ್ ಪರಿಶೀಲನೆಗೆ ಆಧಾರ್, ಪ್ಯಾನ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ ಅಥವಾ ಪಾಸ್‌ಪೋರ್ಟ್."
          },
          {
            id: "doc-ec",
            title: "ಋಣಭಾರ ಪ್ರಮಾಣಪತ್ರ (EC) — ಇತ್ತೀಚಿನ ಪ್ರತಿ",
            note: "ಹೊಸ ನೋಂದಣಿ, ಖಾತಾ ವರ್ಗಾವಣೆ ಅಥವಾ ಮ್ಯುಟೇಶನ್‌ಗೆ ಮುಖ್ಯವಾಗಿ ಬೇಕಾಗುತ್ತದೆ."
          }
        ]
      },
      {
        groupTitle: "B. ತೆರಿಗೆ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಪಾವತಿ ದಾಖಲೆಗಳು",
        items: [
          {
            id: "doc-prev-receipt",
            title: "ಹಿಂದಿನ ವರ್ಷದ ಆಸ್ತಿ ತೆರಿಗೆ ರಶೀದಿ",
            note: "ನಿಮ್ಮ PID, SAS ಅರ್ಜಿ ಸಂಖ್ಯೆ ಮತ್ತು ವಾರ್ಡ್ ವಿವರಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ."
          },
          {
            id: "doc-area-plan",
            title: "ಮಂಜೂರಾದ ಕಟ್ಟಡ ನಕ್ಷೆ / ನಿರ್ಮಿತ ವಿಸ್ತೀರ್ಣದ ವಿವರ",
            note: "ಮಹಡಿವಾರು ವಿಸ್ತೀರ್ಣ ಮತ್ತು ವಸತಿ/ವಾಣಿಜ್ಯ ವಿಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."
          },
          {
            id: "doc-occupancy",
            title: "ಬಾಡಿಗೆ / ಸ್ವಂತ ವಾಸದ ವಿವರ (ಅನ್ವಯವಾದರೆ)",
            note: "ಆಸ್ತಿಯ ಸಂಪೂರ್ಣ ಅಥವಾ ಭಾಗವನ್ನು ಬಾಡಿಗೆಗೆ ನೀಡಿದ್ದರೆ ಅಗತ್ಯ."
          },
          {
            id: "doc-rebate-proof",
            title: "ವಿಶೇಷ ರಿಯಾಯಿತಿ ಪುರಾವೆ (ಅನ್ವಯವಾದರೆ)",
            note: "ಹಿರಿಯ ನಾಗರಿಕರು ಅಥವಾ ವಿಶೇಷ ರಿಯಾಯಿತಿಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ದಾಖಲೆಗಳು."
          }
        ]
      }
    ],
    hi: [
      {
        groupTitle: "A. स्वामित्व और पहचान दस्तावेज़",
        items: [
          {
            id: "doc-sale-deed",
            title: "पंजीकृत सेल डीड / स्वामित्व दस्तावेज़ की प्रति",
            note: "कानूनी स्वामित्व, सीमाओं और संपत्ति की माप की पुष्टि करता है।"
          },
          {
            id: "doc-khata",
            title: "खाता प्रमाणपत्र और खाता उद्धरण (या ई-खाता)",
            note: "नगर कर खाते की पहचान और ट्रांसफर के लिए आवश्यक।"
          },
          {
            id: "doc-id-proof",
            title: "मालिक का फोटो पहचान पत्र और पते का प्रमाण",
            note: "काउंटर सत्यापन के लिए आधार, पैन, वोटर आईडी या पासपोर्ट।"
          },
          {
            id: "doc-ec",
            title: "भार-मुक्त प्रमाणपत्र (EC) — नवीनतम प्रति",
            note: "मुख्य रूप से नए पंजीकरण, खाता ट्रांसफर या म्यूटेशन के लिए आवश्यक।"
          }
        ]
      },
      {
        groupTitle: "B. कर मूल्यांकन और भुगतान रिकॉर्ड",
        items: [
          {
            id: "doc-prev-receipt",
            title: "पिछले वर्ष की संपत्ति कर रसीद",
            note: "इसमें आपका PID, SAS आवेदन नंबर और वार्ड विवरण होता है।"
          },
          {
            id: "doc-area-plan",
            title: "स्वीकृत भवन योजना / निर्मित क्षेत्रफल का विवरण",
            note: "मंजिल-वार क्षेत्रफल और आवासीय/व्यावसायिक हिस्से की जांच में मदद करता है।"
          },
          {
            id: "doc-occupancy",
            title: "निवास / किराया उपयोग विवरण (यदि लागू हो)",
            note: "यदि संपत्ति का कोई हिस्सा या पूरा भाग किराए पर दिया गया है तो आवश्यक।"
          },
          {
            id: "doc-rebate-proof",
            title: "विशेष छूट प्रमाण (यदि लागू हो)",
            note: "वरिष्ठ नागरिकों या विशेष नागरिक रियायतों से संबंधित सहायक दस्तावेज़।"
          }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     4. Frequently Asked Questions (FAQs) Data
     ------------------------------------------------------------------------ */
  const FAQ_DATA = {
    en: [
      {
        q: "Who is required to pay property tax in Karnataka?",
        a: "Every owner of a residential house, apartment, commercial establishment, industrial building, or vacant site within a municipal corporation, council, or panchayat limit is responsible for paying annual property tax."
      },
      {
        q: "Where should residents of New Horizon College Road and Kadubeesanahalli go for property tax help?",
        a: "Both localities come under Bengaluru Urban (BBMP Mahadevapura Zone). You can use the official BBMP property tax portal, visit your local Ward Revenue / ARO Office, or seek counter assistance at a nearby BangaloreOne centre."
      },
      {
        q: "What is the difference between a PID / SAS number and a Khata?",
        a: "Khata is your municipal property assessment account used for civic records and utility connections, whereas the PID (Property Identification Number) or SAS Application Number is the unique reference printed on your tax receipt for filing annual returns."
      },
      {
        q: "How can first-time homeowners prepare before filing?",
        a: "First-time owners should keep their registered Sale Deed, Khata / e-Khata extract, built-up area measurements, and usage details (self-occupied or rented) ready. Use the Document Checklist above to verify you have every record."
      },
      {
        q: "Does PropertyWise collect personal data or process tax payments?",
        a: "No. PropertyWise is a strictly informational, client-side citizen awareness platform. It does not store personal/financial data or process payments—always pay only on official government portals or authorized municipal counters."
      }
    ],
    kn: [
      {
        q: "ಕರ್ನಾಟಕದಲ್ಲಿ ಯಾರು ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿಸಬೇಕು?",
        a: "ಮಹಾನಗರ ಪಾಲಿಕೆ, ನಗರಸಭೆ, ಪುರಸಭೆ ಅಥವಾ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿರುವ ವಸತಿ ಮನೆ, ಅಪಾರ್ಟ್‌ಮೆಂಟ್, ವಾಣಿಜ್ಯ ಕಟ್ಟಡ ಅಥವಾ ಖಾಲಿ ನಿವೇಶನದ ಪ್ರತಿಯೊಬ್ಬ ಮಾಲೀಕರು ವಾರ್ಷಿಕ ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿಸಬೇಕು."
      },
      {
        q: "ನ್ಯೂ ಹಾರಿಜಾನ್ ಕಾಲೇಜ್ ರೋಡ್ ಮತ್ತು ಕಾಡುಬೀಸನಹಳ್ಳಿ ನಿವಾಸಿಗಳು ಸಹಾಯಕ್ಕಾಗಿ ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?",
        a: "ಈ ಎರಡೂ ಪ್ರದೇಶಗಳು ಬೆಂಗಳೂರು ನಗರ (BBMP ಮಹದೇವಪುರ ವಲಯ) ವ್ಯಾಪ್ತಿಗೆ ಬರುತ್ತವೆ. ನೀವು BBMP ಅಧಿಕೃತ ಆಸ್ತಿ ತೆರಿಗೆ ಪೋರ್ಟಲ್ ಬಳಸಬಹುದು ಅಥವಾ ಸ್ಥಳೀಯ ವಾರ್ಡ್ ಕಂದಾಯ / ARO ಕಚೇರಿ ಹಾಗೂ ಬೆಂಗಳೂರುಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಬಹುದು."
      },
      {
        q: "PID / SAS ಸಂಖ್ಯೆ ಮತ್ತು ಖಾತಾ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?",
        a: "ಖಾತಾ ಎನ್ನುವುದು ನಾಗರಿಕ ದಾಖಲೆಗಳು ಮತ್ತು ಸೇವೆಗಳಿಗಾಗಿ ಬಳಸುವ ಪಾಲಿಕೆಯ ಆಸ್ತಿ ಮೌಲ್ಯಮಾಪನ ಖಾತೆಯಾಗಿದೆ. PID ಅಥವಾ SAS ಅರ್ಜಿ ಸಂಖ್ಯೆಯು ವಾರ್ಷಿಕ ತೆರಿಗೆ ಪಾವತಿಗಾಗಿ ರಶೀದಿಯಲ್ಲಿ ಇರುವ ವಿಶಿಷ್ಟ ಗುರುತಿನ ಸಂಖ್ಯೆಯಾಗಿದೆ."
      },
      {
        q: "ಮೊದಲ ಬಾರಿಗೆ ಮನೆ ಖರೀದಿಸಿದವರು ತೆರಿಗೆ ಪಾವತಿಸುವ ಮೊದಲು ಹೇಗೆ ಸಿದ್ಧರಾಗಬೇಕು?",
        a: "ಮೊದಲ ಬಾರಿಯ ಮಾಲೀಕರು ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ, ಖಾತಾ / ಇ-ಖಾತಾ, ಕಟ್ಟಡದ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಬಳಕೆಯ ವಿವರಗಳನ್ನು (ಸ್ವಂತ ವಾಸ ಅಥವಾ ಬಾಡಿಗೆ) ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಬೇಕು. ಮೇಲಿನ ದಾಖಲೆಗಳ ಪಟ್ಟಿಯನ್ನು ಬಳಸಿ ಪರಿಶೀಲಿಸಿ."
      },
      {
        q: "ಪ್ರಾಪರ್ಟಿವೈಸ್ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆಯೇ ಅಥವಾ ಪಾವತಿ ಮಾಡುತ್ತದೆಯೇ?",
        a: "ಇಲ್ಲ. ಪ್ರಾಪರ್ಟಿವೈಸ್ ಸಂಪೂರ್ಣವಾಗಿ ಮಾಹಿತಿ ಆಧಾರಿತ ನಾಗರಿಕ ಅರಿವು ವೇದಿಕೆಯಾಗಿದೆ. ಇದು ಯಾವುದೇ ವೈಯಕ್ತಿಕ ಅಥವಾ ಹಣಕಾಸು ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಮತ್ತು ಪಾವತಿಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುವುದಿಲ್ಲ; ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳ ಮೂಲಕವೇ ಪಾವತಿಸಿ."
      }
    ],
    hi: [
      {
        q: "कर्नाटक में संपत्ति कर किसे चुकाना होता है?",
        a: "नगर निगम, नगर परिषद या पंचायत सीमा के भीतर स्थित आवासीय घर, अपार्टमेंट, व्यावसायिक भवन या खाली भूखंड के प्रत्येक मालिक को वार्षिक संपत्ति कर चुकाना होता है।"
      },
      {
        q: "न्यू होराइजन कॉलेज रोड और काडुबीसनहल्ली के निवासी संपत्ति कर सहायता के लिए कहाँ जाएं?",
        a: "ये दोनों क्षेत्र बेंगलुरु शहरी (BBMP महादेवपुरा ज़ोन) के अंतर्गत आते हैं। आप आधिकारिक BBMP संपत्ति कर पोर्टल का उपयोग कर सकते हैं, स्थानीय वार्ड राजस्व / ARO कार्यालय जा सकते हैं या बैंगलोरवन केंद्र से सहायता ले सकते हैं।"
      },
      {
        q: "PID / SAS नंबर और खाता में क्या अंतर है?",
        a: "खाता नागरिक रिकॉर्ड और सेवाओं के लिए नगर निकाय का संपत्ति मूल्यांकन खाता है, जबकि PID या SAS आवेदन नंबर वार्षिक कर भरने के लिए आपकी रसीद पर छपा विशिष्ट संदर्भ नंबर है।"
      },
      {
        q: "पहली बार घर खरीदने वाले कर भरने से पहले तैयारी कैसे करें?",
        a: "पहली बार संपत्ति खरीदने वालों को अपनी पंजीकृत सेल डीड, खाता / ई-खाता उद्धरण, निर्मित क्षेत्रफल की माप और उपयोग विवरण (स्व-निवास या किराए) तैयार रखना चाहिए। ऊपर दी गई दस्तावेज़ चेकलिस्ट से सभी रिकॉर्ड जांच लें।"
      },
      {
        q: "क्या प्रॉपर्टीवाइज़ व्यक्तिगत डेटा एकत्र करता है या भुगतान प्रोसेस करता है?",
        a: "नहीं। प्रॉपर्टीवाइज़ पूरी तरह से सूचनात्मक नागरिक जागरूकता मंच है। यह कोई व्यक्तिगत या वित्तीय डेटा संग्रहीत नहीं करता और न ही भुगतान प्रोसेस करता है—भुगतान हमेशा केवल आधिकारिक सरकारी पोर्टल या अधिकृत काउंटरों पर ही करें।"
      }
    ]
  };

  /* ------------------------------------------------------------------------
     5. Application State & DOM References
     ------------------------------------------------------------------------ */
  let currentLang = "en";
  let selectedDistrictId = "bengaluru-urban";
  const checkedDocs = new Set();
  const openFaqIndexes = new Set([0]);

  const langButtons = document.querySelectorAll(".lang-btn");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const districtSelect = document.getElementById("districtSelect");
  const authorityTypeBadge = document.getElementById("authorityTypeBadge");
  const authorityDistrictTitle = document.getElementById("authorityDistrictTitle");
  const authorityBodyName = document.getElementById("authorityBodyName");
  const authorityCoverage = document.getElementById("authorityCoverage");
  const authorityGuidance = document.getElementById("authorityGuidance");
  const authorityChannel = document.getElementById("authorityChannel");
  const checklistContainer = document.getElementById("checklistContainer");
  const checklistProgressText = document.getElementById("checklistProgressText");
  const resetChecklistBtn = document.getElementById("resetChecklistBtn");
  const faqContainer = document.getElementById("faqContainer");

  /* ------------------------------------------------------------------------
     6. Render & Update Functions
     ------------------------------------------------------------------------ */
  function applyStaticTranslations(lang) {
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] === undefined) return;
      if (key === "awarenessBannerDesc") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });
  }

  function renderDistrictOptions(lang) {
    const sorted = [...DISTRICTS].sort((a, b) =>
      a.name[lang].localeCompare(b.name[lang], lang)
    );

    districtSelect.innerHTML = "";
    sorted.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = d.name[lang];
      if (d.id === selectedDistrictId) {
        opt.selected = true;
      }
      districtSelect.appendChild(opt);
    });
  }

  function renderAuthorityDetails(lang) {
    const district =
      DISTRICTS.find((d) => d.id === selectedDistrictId) || DISTRICTS[0];
    const info = getDistrictDetails(district, lang);

    authorityTypeBadge.textContent = info.typeLabel;
    authorityDistrictTitle.textContent = info.distName;
    authorityBodyName.textContent = info.bodyName;
    authorityCoverage.textContent = info.coverage;
    authorityGuidance.textContent = info.guidance;
    authorityChannel.textContent = info.channel;
  }

  function updateChecklistProgress() {
    const total = CHECKLIST_DATA[currentLang].reduce(
      (sum, group) => sum + group.items.length,
      0
    );
    checklistProgressText.textContent = `${checkedDocs.size} / ${total}`;
  }

  function renderChecklist(lang) {
    const groups = CHECKLIST_DATA[lang];
    checklistContainer.innerHTML = "";

    groups.forEach((group) => {
      const card = document.createElement("article");
      card.className = "checklist-group";

      const heading = document.createElement("h3");
      heading.textContent = group.groupTitle;
      card.appendChild(heading);

      const ul = document.createElement("ul");
      ul.className = "checklist-items";

      group.items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "checklist-item";
        if (checkedDocs.has(item.id)) {
          li.classList.add("is-checked");
        }

        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = checkedDocs.has(item.id);
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) {
            checkedDocs.add(item.id);
            li.classList.add("is-checked");
          } else {
            checkedDocs.delete(item.id);
            li.classList.remove("is-checked");
          }
          updateChecklistProgress();
        });

        const textWrap = document.createElement("span");
        const strong = document.createElement("strong");
        strong.textContent = item.title;
        const small = document.createElement("small");
        small.textContent = item.note;
        textWrap.appendChild(strong);
        textWrap.appendChild(small);

        label.appendChild(checkbox);
        label.appendChild(textWrap);
        li.appendChild(label);
        ul.appendChild(li);
      });

      card.appendChild(ul);
      checklistContainer.appendChild(card);
    });

    updateChecklistProgress();
  }

  function renderFaqs(lang) {
    const items = FAQ_DATA[lang];
    faqContainer.innerHTML = "";

    items.forEach((item, index) => {
      const isOpen = openFaqIndexes.has(index);
      const wrapper = document.createElement("div");
      wrapper.className = "faq-item";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-question";
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-controls", `faq-answer-${index}`);

      const qSpan = document.createElement("span");
      qSpan.textContent = item.q;

      const icon = document.createElement("span");
      icon.className = "faq-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "+";

      btn.appendChild(qSpan);
      btn.appendChild(icon);

      const ans = document.createElement("div");
      ans.id = `faq-answer-${index}`;
      ans.className = "faq-answer";
      ans.hidden = !isOpen;
      const p = document.createElement("p");
      p.textContent = item.a;
      ans.appendChild(p);

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const nextState = !expanded;
        btn.setAttribute("aria-expanded", String(nextState));
        ans.hidden = !nextState;
        if (nextState) {
          openFaqIndexes.add(index);
        } else {
          openFaqIndexes.delete(index);
        }
      });

      wrapper.appendChild(btn);
      wrapper.appendChild(ans);
      faqContainer.appendChild(wrapper);
    });
  }

  function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    applyStaticTranslations(lang);
    renderDistrictOptions(lang);
    renderAuthorityDetails(lang);
    renderChecklist(lang);
    renderFaqs(lang);
  }

  /* ------------------------------------------------------------------------
     7. Event Listeners & Boot
     ------------------------------------------------------------------------ */
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang");
      setLanguage(targetLang);
    });
  });

  districtSelect.addEventListener("change", (e) => {
    selectedDistrictId = e.target.value;
    renderAuthorityDetails(currentLang);
  });

  resetChecklistBtn.addEventListener("click", () => {
    checkedDocs.clear();
    renderChecklist(currentLang);
  });

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Initial render
  setLanguage("en");
})();
