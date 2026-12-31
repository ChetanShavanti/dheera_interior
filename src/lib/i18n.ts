export type Lang = "en" | "mr";

export interface Dictionary {
  nav: {
    services: string;
    projects: string;
    walkthrough: string;
    estimator: string;
    about: string;
    contact: string;
    cta: string;
    tagline: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    quote: string;
  };
  hero: {
    badgePrice: string;
    badgeCity: string;
    h1Start: string;
    h1Highlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    foundersLabel: string;
    foundersVal: string;
    pricingLabel: string;
    pricingVal: string;
    timelineLabel: string;
    timelineVal: string;
    sliderTitle: string;
    sliderPill: string;
  };
  pricing: {
    eyebrow: string;
    heading: string;
    viewAll: string;
    cta: string;
    note: string;
  };
  whyMatter: {
    eyebrow: string;
    heading: string;
  };
  library: {
    eyebrow: string;
    heading: string;
    viewAll: string;
  };
  estimatorSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  aboutSection: {
    eyebrow: string;
    heading: string;
    body: string;
    teamBtn: string;
    founderBtn: string;
    teamBanner: string;
  };
  process: {
    eyebrow: string;
    heading: string;
  };
  faqs: {
    heading: string;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  form: {
    name: string;
    mobile: string;
    email: string;
    property: string;
    locality: string;
    budget: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    overlayTitle: string;
    overlaySubtitle: string;
    consent: string;
    successTitle: string;
    another: string;
  };
  footer: {
    blurb: string;
    explore: string;
    areas: string;
    studioContact: string;
    privacy: string;
    cookies: string;
    cookieSettings: string;
  };
}

export const DICT: Record<Lang, Dictionary> = {
  en: {
    nav: {
      services: "Services",
      projects: "Before & After",
      walkthrough: "3D Tour",
      estimator: "Cost Estimator",
      about: "About Us",
      contact: "Contact",
      cta: "Book Free Consultation",
      tagline: "Interiors · Pune",
    },
    mobileBar: {
      call: "Call",
      whatsapp: "WhatsApp",
      quote: "Get Quote",
    },
    hero: {
      badgePrice: "Starts ₹4 Lakhs Only*",
      badgeCity: "Pune & PCMC",
      h1Start: "Make Your Dream Home in",
      h1Highlight: "₹4 Lakhs Only",
      subtitle:
        "Bare shell to warm minimalist sanctuary. Engineered by PCCOE Civil Engineers & our full in-house team.",
      primaryCta: "Build Custom Package",
      secondaryCta: "Book Free Visit",
      foundersLabel: "Founders",
      foundersVal: "PCCOE Engineers",
      pricingLabel: "Pricing",
      pricingVal: "Locked BOQ",
      timelineLabel: "Timeline",
      timelineVal: "4–10 Weeks",
      sliderTitle: "Concept-to-Space Transformation",
      sliderPill: "Live Drag Slider",
    },
    pricing: {
      eyebrow: "Transparent Starting Prices",
      heading: "Honest Packages Built for Pune Budgets",
      viewAll: "View All Packages",
      cta: "Estimate This",
      note: "*₹4 Lakhs starter applies to curated modular starter scopes (excl. GST & loose appliances). Final price locked in BOQ.",
    },
    whyMatter: {
      eyebrow: "Why Interiors Matter",
      heading: "More Than Paint — Real Everyday Value",
    },
    library: {
      eyebrow: "Interactive Library",
      heading: "Before vs After Interior Library",
      viewAll: "Open Full Gallery",
    },
    estimatorSection: {
      eyebrow: "Create Your Own Package",
      heading: "Pune Cost Estimator & Custom Room Builder",
      subtitle:
        "Pick a ready package or add multiple areas of your home in 60 seconds.",
    },
    aboutSection: {
      eyebrow: "About Us · Why Trust Dheera",
      heading: "Civil Engineers From PCCOE. Built by a Full Team.",
      body: "Dheera's co-founders are Civil Engineers from Pimpri Chinchwad College of Engineering (PCCOE), Pune. Our dedicated in-house team handles every activity — from 3D design & factory modules to electrical, ceiling, painting & handover quality checks.",
      teamBtn: "Meet Our Team Story",
      founderBtn: "Talk to a Founder",
      teamBanner: "One Professional Team Handles Everything",
    },
    process: {
      eyebrow: "Zero Stress Process",
      heading: "5 Steps to Keys-Ready Handover",
    },
    faqs: {
      heading: "Quick Answers for Pune & PCMC Homeowners",
    },
    contactSection: {
      eyebrow: "Free Site Visit & Quote",
      heading: "Start Your ₹4L+ Home Makeover",
      subtitle:
        "Speak directly with our engineering team. Zero pressure, locked BOQ options starting from ₹4 Lakhs.",
    },
    form: {
      name: "Full Name *",
      mobile: "Mobile Number (+91) *",
      email: "Email Address *",
      property: "Property Type",
      locality: "Locality in Pune / PCMC",
      budget: "Indicative Budget (₹ Lakhs)",
      message: "Project Details & Possession Date (Optional)",
      messagePlaceholder:
        "Tell us about your society/project name, expected handover month, or rooms you want to prioritize...",
      submit: "Book Free Consultation",
      submitting: "Submitting Request...",
      overlayTitle: "Sending your consultation request...",
      overlaySubtitle:
        "Saving your details securely with our PCCOE engineering team. Please hold on a moment.",
      consent:
        "By submitting, you consent to Dheera contacting you about your interior design enquiry in line with India’s DPDP Act. We never sell your details.",
      successTitle: "Consultation Request Received",
      another: "Send Another Enquiry",
    },
    footer: {
      blurb:
        "Dream home interiors from ₹4 Lakhs across Pune & PCMC. Co-founded by Civil Engineers from PCCOE, Pune with a full in-house design & execution team.",
      explore: "Explore",
      areas: "Areas We Serve",
      studioContact: "Studio Contact",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      cookieSettings: "Cookie Settings",
    },
  },
  mr: {
    nav: {
      services: "सेवा",
      projects: "आधी व नंतर",
      walkthrough: "३D टूर",
      estimator: "खर्च अंदाज",
      about: "आमच्याबद्दल",
      contact: "संपर्क",
      cta: "मोफत सल्ला बुक करा",
      tagline: "इंटिरियर्स · पुणे",
    },
    mobileBar: {
      call: "कॉल",
      whatsapp: "व्हॉट्सअॅप",
      quote: "कोटेशन घ्या",
    },
    hero: {
      badgePrice: "फक्त ₹४ लाखांपासून सुरू*",
      badgeCity: "पुणे व पिंपरी-चिंचवड",
      h1Start: "तुमचे स्वप्नातील घर बनवा फक्त",
      h1Highlight: "₹४ लाखांत",
      subtitle:
        "कोऱ्या फ्लॅटचे सुंदर आणि आरामदायी घरात रूपांतर. PCCOE सिव्हिल इंजिनियर्स व आमच्या संपूर्ण व्यावसायिक टीमकडून.",
      primaryCta: "कस्टम पॅकेज बनवा",
      secondaryCta: "मोफत साईट व्हिजिट",
      foundersLabel: "संस्थापक",
      foundersVal: "PCCOE इंजिनियर्स",
      pricingLabel: "किंमत",
      pricingVal: "निश्चित BOQ",
      timelineLabel: "कालावधी",
      timelineVal: "४–१० आठवडे",
      sliderTitle: "आधी व नंतरचे रूपांतर",
      sliderPill: "स्लाईडर हलवून पहा",
    },
    pricing: {
      eyebrow: "पारदर्शक सुरुवातीच्या किमती",
      heading: "पुण्याच्या बजेटसाठी योग्य पॅकेजेस",
      viewAll: "सर्व पॅकेजेस पहा",
      cta: "अंदाज घ्या",
      note: "*₹४ लाख स्टार्टर पॅकेज मॉड्यूलर स्टार्टर कामांसाठी लागू (GST व उपकरणे वगळून). अंतिम किंमत BOQ मध्ये निश्चित केली जाते.",
    },
    whyMatter: {
      eyebrow: "इंटिरियर का महत्त्वाचे?",
      heading: "फक्त रंगापेक्षा अधिक — दैनंदिन आयुष्यात खरी किंमत",
    },
    library: {
      eyebrow: "इंटरॅक्टिव्ह गॅलरी",
      heading: "आधी व नंतर इंटिरियर लायब्ररी",
      viewAll: "संपूर्ण गॅलरी पहा",
    },
    estimatorSection: {
      eyebrow: "तुमचे स्वतःचे पॅकेज बनवा",
      heading: "पुणे खर्च अंदाज व कस्टम रूम बिल्डर",
      subtitle:
        "तयार पॅकेज निवडा किंवा ६० सेकंदात तुमच्या घरातील हव्या त्या खोल्या जोडा.",
    },
    aboutSection: {
      eyebrow: "आमच्याबद्दल · धीरा वर विश्वास का ठेवावा",
      heading: "PCCOE चे सिव्हिल इंजिनियर्स. संपूर्ण टीमसह.",
      body: "धीराचे सह-संस्थापक पिंपरी चिंचवड कॉलेज ऑफ इंजिनियरिंग (PCCOE), पुणे येथील सिव्हिल इंजिनियर्स आहेत. ३D डिझाइन आणि फॅक्टरी मॉड्यूल्सपासून ते इलेक्ट्रिकल, फॉल्स सीलिंग, पेंटिंग व गुणवत्ता तपासणीपर्यंत सर्व कामे आमची स्वतःची व्यावसायिक टीम सांभाळते.",
      teamBtn: "आमच्या टीमबद्दल वाचा",
      founderBtn: "संस्थापकांशी बोला",
      teamBanner: "सर्व कामांसाठी एकच व्यावसायिक टीम",
    },
    process: {
      eyebrow: "तणावमुक्त प्रक्रिया",
      heading: "चावी देईपर्यंतचे ५ सोपे टप्पे",
    },
    faqs: {
      heading: "पुणे व PCMC घरमालकांसाठी झटपट उत्तरे",
    },
    contactSection: {
      eyebrow: "मोफत साईट व्हिजिट व कोटेशन",
      heading: "₹४ लाखांपासून तुमचे घर सजवा",
      subtitle:
        "आमच्या इंजिनियरिंग टीमशी थेट बोला. कोणत्याही दबावाशिवाय पारदर्शक BOQ आणि मोफत सल्ला.",
    },
    form: {
      name: "पूर्ण नाव *",
      mobile: "मोबाईल नंबर (+91) *",
      email: "ईमेल पत्ता *",
      property: "प्रॉपर्टी प्रकार",
      locality: "पुणे / PCMC मधील परिसर",
      budget: "अंदाजित बजेट (₹ लाख)",
      message: "प्रोजेक्ट तपशील व पझेशन तारीख (ऐच्छिक)",
      messagePlaceholder:
        "तुमच्या सोसायटीचे नाव, पझेशन महिना किंवा कोणते रूम आधी करायचे आहेत ते लिहा...",
      submit: "मोफत सल्ला बुक करा",
      submitting: "पाठवत आहोत...",
      overlayTitle: "तुमची विनंती पाठवली जात आहे...",
      overlaySubtitle:
        "तुमची माहिती आमच्या PCCOE इंजिनियरिंग टीमकडे सुरक्षितपणे जतन होत आहे. कृपया क्षणभर थांबा.",
      consent:
        "सबमिट करून, तुम्ही भारताच्या DPDP कायद्यानुसार तुमच्या इंटिरियर चौकशीसाठी धीराशी संपर्क साधण्यास संमती देता. आम्ही तुमची माहिती कोणासही विकत नाही.",
      successTitle: "तुमची विनंती प्राप्त झाली आहे",
      another: "दुसरी चौकशी पाठवा",
    },
    footer: {
      blurb:
        "पुणे व PCMC मध्ये ₹४ लाखांपासून स्वप्नातील घराचे इंटिरियर. PCCOE, पुणे येथील सिव्हिल इंजिनियर्स आणि पूर्णवेळ व्यावसायिक टीमद्वारे.",
      explore: "विभाग",
      areas: "सेवा परिसर",
      studioContact: "स्टुडिओ संपर्क",
      privacy: "गोपनीयता धोरण",
      cookies: "कुकी धोरण",
      cookieSettings: "कुकी सेटिंग्ज",
    },
  },
};
