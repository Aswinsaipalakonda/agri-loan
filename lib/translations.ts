'use client'

export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'te'

export const translations = {
  en: {
    nav: {
      home: 'Home',
      apply: 'Apply for Loan',
      track: 'Track Application',
      support: 'Support',
      signIn: 'Sign In',
    },
    hero: {
      title: 'Get Your Agricultural Loan Approved in ',
      titleHighlight: '48–72 Hours',
      subtitle: 'Experience the future of farming finance. Our AI-powered platform analyzes your agricultural profile and matches you with the best loan options from trusted banks—no lengthy paperwork, no bank visits.',
      applyBtn: 'Apply for Loan',
      trackBtn: 'Track Application',
      trustedBy: 'Trusted by farmers across India',
      loansApproved: 'Loans Approved',
      totalDisbursed: 'Total Disbursed',
      satisfactionRate: 'Satisfaction Rate',
    },
    features: {
      title: 'Why Choose AgriLoan?',
      subtitle: 'Built specifically for Indian farmers with features that matter',
      fast: {
        title: 'Lightning Fast',
        desc: 'Get results in 48-72 hours with AI-powered analysis',
      },
      language: {
        title: 'Multi-language Support',
        desc: 'Available in Hindi, Marathi, Tamil, Telugu & more',
      },
      noVisit: {
        title: 'No Bank Visits',
        desc: 'Complete process online from your village',
      },
      approval: {
        title: 'Higher Approval Rate',
        desc: 'AI matches you with the best loan terms',
      },
    },
    process: {
      title: 'How It Works',
      subtitle: 'Simple, transparent, and farmer-friendly process',
      step1: {
        title: 'Register & Verify',
        desc: 'Sign up with your mobile number and basic details',
      },
      step2: {
        title: 'Complete Application',
        desc: 'Fill in agricultural and financial information',
      },
      step3: {
        title: 'AI Analysis',
        desc: 'Our AI analyzes your eligibility in real-time',
      },
      step4: {
        title: 'Bank Approval',
        desc: 'Get approved and receive loan directly to your account',
      },
    },
    stats: {
      approvalTime: 'Approval Time',
      avgLoanAmount: 'Avg Loan Amount',
      bankPartners: 'Bank Partners',
      statesCovered: 'States Covered',
    },
    cta: {
      title: 'Ready to Transform Your Farm?',
      subtitle: 'Join thousands of farmers who have secured their agricultural future with AgriLoan.',
      emailPlaceholder: 'Enter your email',
      getStarted: 'Get Started',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      apply: 'ऋण के लिए आवेदन करें',
      track: 'आवेदन ट्रैक करें',
      support: 'सहायता',
      signIn: 'साइन इन करें',
    },
    hero: {
      title: 'अपना कृषि ऋण ',
      titleHighlight: '48–72 घंटों में मंजूर करवाएं',
      subtitle: 'कृषि वित्त के भविष्य का अनुभव करें। हमारा AI-संचालित प्लेटफॉर्म आपकी कृषि प्रोफाइल का विश्लेषण करता है और आपको विश्वस्त बैंकों से सर्वोत्तम ऋण विकल्प प्रदान करता है - कोई लंबी कागजी कार्रवाई नहीं, कोई बैंक की यात्रा नहीं।',
      applyBtn: 'ऋण के लिए आवेदन करें',
      trackBtn: 'आवेदन ट्रैक करें',
      trustedBy: 'भारत भर के किसानों द्वारा विश्वसनीय',
      loansApproved: 'ऋण मंजूर हुए',
      totalDisbursed: 'कुल वितरित',
      satisfactionRate: 'संतुष्टि दर',
    },
    features: {
      title: 'AgriLoan को क्यों चुनें?',
      subtitle: 'विशेष रूप से भारतीय किसानों के लिए तैयार',
      fast: {
        title: 'बिजली की गति',
        desc: 'AI-संचालित विश्लेषण के साथ 48-72 घंटों में परिणाम पाएं',
      },
      language: {
        title: 'बहुभाषी समर्थन',
        desc: 'हिंदी, मराठी, तमिल, तेलुगु और अन्य में उपलब्ध',
      },
      noVisit: {
        title: 'कोई बैंक की यात्रा नहीं',
        desc: 'अपने गांव से ऑनलाइन पूरी प्रक्रिया पूरी करें',
      },
      approval: {
        title: 'उच्च अनुमोदन दर',
        desc: 'AI आपको सर्वोत्तम ऋण शर्तों से मेल खाता है',
      },
    },
    process: {
      title: 'यह कैसे काम करता है',
      subtitle: 'सरल, पारदर्शी और किसान-अनुकूल प्रक्रिया',
      step1: {
        title: 'पंजीकृत करें और सत्यापित करें',
        desc: 'अपने मोबाइल नंबर और बुनियादी विवरण के साथ साइन अप करें',
      },
      step2: {
        title: 'आवेदन पूरा करें',
        desc: 'कृषि और वित्तीय जानकारी भरें',
      },
      step3: {
        title: 'AI विश्लेषण',
        desc: 'हमारा AI आपकी पात्रता का वास्तविक समय में विश्लेषण करता है',
      },
      step4: {
        title: 'बैंक की मंजूरी',
        desc: 'अनुमोदित करें और ऋण सीधे अपने खाते में प्राप्त करें',
      },
    },
    stats: {
      approvalTime: 'अनुमोदन समय',
      avgLoanAmount: 'औसत ऋण राशि',
      bankPartners: 'बैंक भागीदार',
      statesCovered: 'राज्य कवर किए गए',
    },
    cta: {
      title: 'अपने खेत को बदलने के लिए तैयार हैं?',
      subtitle: 'हजारों किसानों से जुड़ें जिन्होंने AgriLoan के साथ अपना कृषि भविष्य सुरक्षित किया है।',
      emailPlaceholder: 'अपना ईमेल दर्ज करें',
      getStarted: 'शुरू करें',
    },
  },
  mr: {
    nav: {
      home: 'होम',
      apply: 'कर्ज अर्ज करा',
      track: 'अर्ज ट्रॅक करा',
      support: 'समर्थन',
      signIn: 'साइन इन करा',
    },
    hero: {
      title: 'आपले कृषी कर्ज ',
      titleHighlight: '48–72 तासांत मंजूर करा',
      subtitle: 'कृषी वित्तीय संस्थेचे भविष्य अनुभवा. आमचे AI-संचालित प्लॅटफॉर्म आपल्या कृषी प्रोफाइलचे विश्लेषण करते आणि आपल्याला विश्वस्त बँकांकडून सर्वोत्तम कर्ज पर्याय प्रदान करते - कोणतेही लांब कागदपत्र नाही, कोणतेही बँक भेट नाही.',
      applyBtn: 'कर्ज अर्ज करा',
      trackBtn: 'अर्ज ट्रॅक करा',
      trustedBy: 'संपूर्ण भारतातील शेतकऱ्यांद्वारे विश्वासार्ह',
      loansApproved: 'कर्ज मंजूर केले',
      totalDisbursed: 'एकूण वितरित',
      satisfactionRate: 'समाधानाचा दर',
    },
    features: {
      title: 'AgriLoan का निवडा?',
      subtitle: 'विशेषत: भारतीय शेतकऱ्यांसाठी बनवले',
      fast: {
        title: 'विजेचा वेग',
        desc: 'AI-संचालित विश्लेषणासह 48-72 तासांत परिणाम मिळवा',
      },
      language: {
        title: 'बहुभाषिक समर्थन',
        desc: 'हिंदी, मराठी, तमिळ, तेलुगू आणि अधिक मध्ये उपलब्ध',
      },
      noVisit: {
        title: 'कोणतेही बँक भेट नाही',
        desc: 'आपल्या गावातून संपूर्ण प्रक्रिया ऑनलाइनने पूर्ण करा',
      },
      approval: {
        title: 'उच्च मंजूरीचा दर',
        desc: 'AI आपल्याला सर्वोत्तम कर्ज अटींशी जुळवा',
      },
    },
    process: {
      title: 'हे कसे काम करते',
      subtitle: 'सरल, पारदर्शक आणि शेतकरी-अनुकूल प्रक्रिया',
      step1: {
        title: 'नोंदणी करा आणि सत्यापित करा',
        desc: 'आपल्या मोबाइल नंबर आणि मूलभूत माहितीसह साइन अप करा',
      },
      step2: {
        title: 'अर्ज पूर्ण करा',
        desc: 'कृषी आणि आर्थिक माहिती भरा',
      },
      step3: {
        title: 'AI विश्लेषण',
        desc: 'आमचा AI रिअल-टाइमने आपल्या पात्रतेचे विश्लेषण करते',
      },
      step4: {
        title: 'बँक मंजूरी',
        desc: 'मंजूर व्हा आणि कर्ज थेट आपल्या खात्यात प्राप्त करा',
      },
    },
    stats: {
      approvalTime: 'मंजूरीचा वेळ',
      avgLoanAmount: 'सरासरी कर्ज रक्कम',
      bankPartners: 'बँक भागीदार',
      statesCovered: 'राज्ये कव्हर केलेले',
    },
    cta: {
      title: 'आपले शेत बदलण्यास तयार आहात?',
      subtitle: 'हजारो शेतकऱ्यांशी संयुक्त व्हा ज्यांनी AgriLoan सह त्यांचे कृषी भविष्य सुरक्षित केले आहे.',
      emailPlaceholder: 'आपला ईमेल प्रविष्ट करा',
      getStarted: 'सुरू करा',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      apply: 'கடன் விண்ணப்பம்',
      track: 'விண்ணப்பத்தை ট্র్যাक్ చేయండి',
      support: 'ఆధార',
      signIn: 'సైన్ ఇన్ చేయండి',
    },
    hero: {
      title: 'உங்கள் விவசாய கடன் ',
      titleHighlight: '48–72 மணிநேரத்தில் மனுக்கு ஒப்புதல்',
      subtitle: 'விவசாய நிதியின் எதிர்காலத்தை அனுபவ செய்யுங்கள். எங்கள் AI-சக்திచালிত தளம் உங்கள் விவசாய சுயவிவரத்தை பகுப்பாய்வு செய்து நம்பகமான வங்கிகளிலிருந்து சிறந்த கடன் விকল්પங்களை உங்களுடன் பொருத்துகிறது - நீண்ட ஆவணங்கள் இல்லை, வங்கி பயணங்கள் இல்லை.',
      applyBtn: 'கடன் விண்ணப்பம்',
      trackBtn: 'விண்ணப்பத்தை ट்র్యాక్ చేయండి',
      trustedBy: 'பூரா இந்தியா முழுவதுமான விவசாயிகளால் நம்பிக்கை',
      loansApproved: 'கடன் மனுக்கு ஒப்புதல்',
      totalDisbursed: 'மொத்த விநியோக',
      satisfactionRate: 'திருப்தி விகிதம்',
    },
    features: {
      title: 'AgriLoan ஐ ఎందుకు ఎంచుకోవాలి?',
      subtitle: 'ఇండియన్ రైతుల కోసం ప్రత్యేకంగా రూపొందించబడింది',
      fast: {
        title: 'మెరుపు వేగం',
        desc: 'AI-శక్తిచేసిన విశ్లేషణలో 48-72 గంటల్లో ఫలితాలు పొందండి',
      },
      language: {
        title: 'బహుభాషా సపోర్టు',
        desc: 'హిందీ, మరాఠీ, తమిళం, తెలుగు మరియు మరిన్నిలో అందుబాటులో',
      },
      noVisit: {
        title: 'బ్యాంకు సందర్శనలు లేవు',
        desc: 'మీ గ్రామం నుండి సম్పూర్ణ ప్రక్రియను ఆన్‌లైనిగా పూర్తి చేయండి',
      },
      approval: {
        title: 'ఉচ్చ ఆమోదన రేటు',
        desc: 'AI మీ ఉత్తమ రుణ నిబంధనలకు సరిపోతుంది',
      },
    },
    process: {
      title: 'ఇది ఎలా పనిచేస్తుంది',
      subtitle: 'సరళమైన, పారదర్శక మరియు రైతు-స్నేహపూర్వక ప్రక్రియ',
      step1: {
        title: 'నమోదు చేసుకోండి మరియు ధృవీకరించండి',
        desc: 'మీ ఫోన్ నంబర్ మరియు ప్రాథమిక వివరాలతో సైన్ అప్ చేయండి',
      },
      step2: {
        title: 'ఆవేదనను పూర్తి చేయండి',
        desc: 'వ్యవసాయ మరియు ఆర్థిక సమాచారాన్ని పూరించండి',
      },
      step3: {
        title: 'AI విశ్లేషణ',
        desc: 'మా AI మీ సరిదిద్దుకోవటనీ వాస్తవ సమయంలో విశ్లేషిస్తుంది',
      },
      step4: {
        title: 'బ్యాంకు ఆమోదనం',
        desc: 'ఆమోదితమై మరియు మీ ఖాతాకు నేరుగా రుణం పొందండి',
      },
    },
    stats: {
      approvalTime: 'ఆమోదన సమయం',
      avgLoanAmount: 'సగటు రుణ మొత్తం',
      bankPartners: 'బ్యాంక్ భాగస్వాములు',
      statesCovered: 'కవర్ చేసిన రాష్ట్రాలు',
    },
    cta: {
      title: 'మీ పొలాన్ని మార్చుకోవడానికి సిద్ధమయ్యారా?',
      subtitle: 'AgriLoan తో తమ వ్యవసాయ భవిష్యత్తను భద్రపరిచుకున్న వేలాది రైతులను చేరండి.',
      emailPlaceholder: 'మీ ఈమెయిల్‌ను నమోదు చేయండి',
      getStarted: 'ప్రారంభించండి',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      apply: 'రుణ కోసం విందు',
      track: 'ఆవేదనను ట్రాక్ చేయండి',
      support: 'సపోర్టు',
      signIn: 'సైన్ ఇన్ చేయండి',
    },
    hero: {
      title: 'మీ వ్యవసాయ రుణం ',
      titleHighlight: '48–72 గంటల్లో ఆమోదించుకోండి',
      subtitle: 'వ్యవసాయ ఆర్థిక భవిష్యత్తను అనుభవించండి. మా AI-శక్తిచేసిన ప్లాట్‌ఫారమ్ మీ వ్యవసాయ ప్రొఫైల్‌ను విశ్లేషిస్తుంది మరియు నమ్మదగిన బ్యాంకుల నుండి మీకు సరిపోయే రుణ ఎంపికలను ఆమోదిస్తుంది - పొడవైన కాగితపత్రాలు లేవు, బ్యాంకు సందర్శనలు లేవు.',
      applyBtn: 'రుణ కోసం విందు',
      trackBtn: 'ఆవేదనను ట్రాక్ చేయండి',
      trustedBy: 'భారత్‌లో రైతులచే విశ్వస్త',
      loansApproved: 'రుణాలు ఆమోదించబడ్డాయి',
      totalDisbursed: 'మొత్తం పంపిణీ',
      satisfactionRate: 'సంతృప్తి రేటు',
    },
    features: {
      title: 'AgriLoan ఎందుకు ఎంచుకోవాలి?',
      subtitle: 'భారతీయ రైతుల కోసం ప్రత్యేకంగా తయారు చేయబడింది',
      fast: {
        title: 'మెరుపు వేగం',
        desc: 'AI-శక్తిచేసిన విశ్లేషణలో 48-72 గంటల్లో ఫలితాలు పొందండి',
      },
      language: {
        title: 'మల్టీలాంగ్వేజ్ సపోర్టు',
        desc: 'హిందీ, మరాఠీ, తమిళం, తెలుగు మరియు మరిన్నిలో అందుబాటులో',
      },
      noVisit: {
        title: 'బ్యాంకు సందర్శనలు లేవు',
        desc: 'మీ గ్రామం నుండి సంపూర్ణ ప్రక్రియను ఆన్‌లైన్‌ను పూర్తి చేయండి',
      },
      approval: {
        title: 'ఉచ్చ ఆమోదన రేటు',
        desc: 'AI మీ సేవకు సరిపోయే రుణ నిబంధనలను సరిపోయుస్తుంది',
      },
    },
    process: {
      title: 'ఇది ఎలా పనిచేస్తుంది',
      subtitle: 'సరళమైన, పారదర్శక మరియు రైతు-స్నేహపూర్వక ప్రక్రియ',
      step1: {
        title: 'నమోదు మరియు ధృవీకరించండి',
        desc: 'మీ ఫోన్ నంబర్ మరియు ప్రాథమిక వివరాలతో సైన్ అప్ చేయండి',
      },
      step2: {
        title: 'ఆవేదనను పూర్తి చేయండి',
        desc: 'వ్యవసాయ మరియు ఆర్థిక సమాచారాన్ని నిండాబెట్టండి',
      },
      step3: {
        title: 'AI విశ్లేషణ',
        desc: 'మా AI నిజ-సమయంలో మీ అర్హతను విశ్లేషిస్తుంది',
      },
      step4: {
        title: 'బ్యాంక్ ఆమోదనం',
        desc: 'ఆమోదించు మరియు మీ ఖాతకు నేరుగా రుణం పొందండి',
      },
    },
    stats: {
      approvalTime: 'ఆమోదన సమయం',
      avgLoanAmount: 'సగటు రుణ మొత్తం',
      bankPartners: 'బ్యాంక్ భాగస్వాములు',
      statesCovered: 'కవర్ చేసిన రాష్ట్రాలు',
    },
    cta: {
      title: 'మీ ఫారమ్‌ను రూపాంతరం చేయడానికి సిద్ధమయ్యారా?',
      subtitle: 'AgriLoan తో తమ వ్యవసాయ భవిష్యత్తను సురక్షితం చేసిన రైతులకు చేరండి.',
      emailPlaceholder: 'మీ ఈమెయిల్‌ను నమోదు చేయండి',
      getStarted: 'ప్రారంభించండి',
    },
  },
}

export const getTranslation = (lang: Language) => {
  return translations[lang] || translations.en
}
