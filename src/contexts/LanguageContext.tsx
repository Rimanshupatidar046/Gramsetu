import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'mr' | 'pa' | 'te' | 'ta' | 'bn' | 'gu' | 'kn' | 'ml';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, section?: string) => string;
  speak: (text: string, forceLang?: Language) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  clickToSpeakActive: boolean;
  setClickToSpeakActive: (active: boolean) => void;
}

const DICTIONARY: Record<Language, Record<string, Record<string, string>>> = {
  en: {
    nav: {
      services: 'Services',
      grouping: 'AI Grouping',
      liveMap: 'Live Map',
      providers: 'Providers',
      farmerMode: '🌾 Farmer Mode',
      providerMode: '🚜 Operator Mode',
      login: 'Login',
      logout: 'Logout',
    },
    hero: {
      tagLine: '“Stronger Together”',
      titleLine1: 'Shared Services,',
      titleLine2: 'Stronger Villages',
      subtitle: 'Request tractor, water tanker, mechanic, seeds or transport and we’ll group nearby similar requests to get better availability and fair prices.',
      primaryBtn: 'Request a Service',
      secondaryBtn: 'How It Works',
      socialProofJoined: 'Join 2,500+ villagers',
      socialProofDaily: 'using shared services daily',
    },
    benefit: {
      savingsTitle: 'Fuel & Cost Savings',
      savingsDesc: 'Save up to 40% on travel costs with predictive cluster pooling and neural routing pipelines.',
      savingsStat: '₹48,200',
      savingsStatLabel: 'Avg. Monthly Savings',
      groupingTitle: 'AI Batch Grouping',
      groupingDesc: 'Intelligently match transport schedules with neighborhood farmers, securing bulk-haul commercial rates.',
      groupingStat: '5+ Farms',
      groupingStatLabel: 'Merged Per Haul',
      networkTitle: 'Verified Network',
      networkDesc: 'Access vetted agri-machinery and operators near you. No middleman broker price inflation.',
      networkStat: '1,200+',
      networkStatLabel: 'Registered Growers',
    },
    dashboard: {
      sectionTitle: 'Operational Dashboards & Portals',
      sectionDesc: 'Select an exclusive portal below to review details, dispatch routes, calibrate tillage sensors, and join co-op seeds pools.',
      unveilFarmer: 'Unlock Farmer Portal 🌾',
      unveilProvider: 'Unlock Provider Portal 🚜',
      farmerTitle: 'Farmer Command Deck',
      farmerSub: 'Track active bookings, coordinate pooled harvests, and analyze inputs.',
      providerTitle: 'Service Operator Console',
      providerSub: 'Optimize rural logistics, manage fleet operations, and logs.',
      activeReqs: 'My Active Collective Requests',
      openSoil: 'Open Diagnostic Lab',
      openCoop: 'Open Cooperative Pool',
      openRoute: 'Open Routing Map',
      openFleet: 'Track Fleet Health',
    },
    general: {
      viewAll: 'View All Services 🗂️',
      viewLess: 'Show Fewer Services ⬆️',
      audioPrompt: 'Speech Guide Active! Click any line to hear it translated and read aloud.',
      audioToggleOn: 'Enable Voice Assistant 🔊',
      audioToggleOff: 'Mute Assistant 🔇',
      languageSelect: 'Select Language',
    }
  },
  hi: {
    nav: {
      services: 'सेवाएं',
      grouping: 'एआई समूहन',
      liveMap: 'लाइव नक्शा',
      providers: 'ऑपरेटर सूची',
      farmerMode: '🌾 किसान पोर्टल',
      providerMode: '🚜 ऑपरेटर पोर्टल',
      login: 'लॉगिन',
      logout: 'लॉगआउट',
    },
    hero: {
      tagLine: '“एकता में शक्ति”',
      titleLine1: 'साझा सेवाएं,',
      titleLine2: 'सबल गाँव',
      subtitle: 'ट्रैक्टर, पानी का टैंकर, मैकेनिक, बीज या परिवहन के लिए अनुरोध करें और हम बेहतर उपलब्धता और सही दर पाने के लिए आस-पास के समान अनुरोधों को एक साथ मिलाएंगे।',
      primaryBtn: 'सेवा का अनुरोध करें',
      secondaryBtn: 'यह कैसे काम करता है',
      socialProofJoined: '2,500+ ग्रामीणों से जुड़ें',
      socialProofDaily: 'दैनिक साझा सेवाओं का उपयोग कर रहे हैं',
    },
    benefit: {
      savingsTitle: 'ईंधन और लागत की बचत',
      savingsDesc: 'भविष्य कहने वाले क्लस्टर पूलिंग और न्यूरल रूटिंग पाइपलाइनों के साथ यात्रा लागत पर 40% तक बचाएं।',
      savingsStat: '₹48,200',
      savingsStatLabel: 'औसत मासिक बचत',
      groupingTitle: 'एआई बैच समूहन',
      groupingDesc: 'पड़ोस के किसानों के साथ परिवहन कार्यक्रम का मिलान करें, थोक परिवहन दरों को सुरक्षित करें।',
      groupingStat: '5+ खेत',
      groupingStatLabel: 'प्रति चक्कर विलय',
      networkTitle: 'सत्यापित नेटवर्क',
      networkDesc: 'अपने आस-पास जाँचे गए कृषि-मशीनरी और ऑपरेटरों तक पहुँचें। कोई बिचौलिया दलाल मूल्य मुद्रास्फीति नहीं।',
      networkStat: '1,200+',
      networkStatLabel: 'पंजीकृत किसान',
    },
    dashboard: {
      sectionTitle: 'परिचालन डैशबोर्ड और पोर्टल',
      sectionDesc: 'विवरण देखने, रूटों को भेजने, झुताई सेंसर को कैलिब्रेट करने, और सहकारिता बीज पूल में शामिल होने के लिए विशेष पोर्टल चुनें।',
      unveilFarmer: 'किसान पोर्टल सुरक्षित खोलें 🌾',
      unveilProvider: 'ऑपरेटर पोर्टल सुरक्षित खोलें 🚜',
      farmerTitle: 'किसान कमान डेक',
      farmerSub: 'सक्रिय बुकिंंग ट्रैक करें, सामूहिक कटाई का समन्वय करें, और आदानों का विश्लेषण करें।',
      providerTitle: 'सेवा संचालक कंसोल',
      providerSub: 'ग्रामीण लॉजिस्टिक्स अनुकूलित करें, बेड़े के संचालन और लॉग प्रबंधित करें।',
      activeReqs: 'मेरे सक्रिय सामूहिक अनुरोध',
      openSoil: 'कृषि निदान लैब खोलें',
      openCoop: 'सहकारी पूल खोलें',
      openRoute: 'दूरी मार्ग मैप खोलें',
      openFleet: 'बेड़े के स्वास्थ्य की जांच करें',
    },
    general: {
      viewAll: 'सभी सेवाएं देखें 🗂️',
      viewLess: 'कम सेवाएं दिखाएं ⬆️',
      audioPrompt: 'आवाज सहायक सक्रिय है! अनुवाद और जोर से सुनने के लिए किसी भी रेखा पर क्लिक करें।',
      audioToggleOn: 'आवाज सहायक चालू करें 🔊',
      audioToggleOff: 'आवाज सहायक बंद करें 🔇',
      languageSelect: 'भाषा चुनें',
    }
  },
  mr: {
    nav: {
      services: 'सेवा',
      grouping: 'एआय ग्रुपिंग',
      liveMap: 'थेट नकाशा',
      providers: 'सेवा प्रदाता',
      farmerMode: '🌾 शेतकरी मोड',
      providerMode: '🚜 ऑपरेटर मोड',
      login: 'लॉगिन',
      logout: 'लॉगआऊट',
    },
    hero: {
      tagLine: '“एकत्रितपणे अधिक मजबूत”',
      titleLine1: 'सामायिक सेवा,',
      titleLine2: 'मजबूत गावे',
      subtitle: 'ट्रॅक्टर, पाण्याचा टँकर, मेकॅनिक, बियाणे किंवा वाहतुकीसाठी विनंती करा आणि आम्ही जवळच्या समान विनंत्या एकत्र करू जेणेकरून उत्तम उपलब्धता आणि रास्त दर मिळतील.',
      primaryBtn: 'सेवेची विनंती करा',
      secondaryBtn: 'हे कसे कार्य करते',
      socialProofJoined: '2,500+ गावकऱ्यांमध्ये सामील व्हा',
      socialProofDaily: 'दररोज सामायिक सेवा वापरत आहेत',
    },
    benefit: {
      savingsTitle: 'इंधन आणि खर्च बचत',
      savingsDesc: 'प्रेडिक्टिव्ह क्लस्टर पूलिंग आणि मार्ग ऑप्टिमायझेशनसह प्रवास खर्चात ४०% पर्यंत बचत करा.',
      savingsStat: '₹४८,२००',
      savingsStatLabel: 'सरासरी मासिक बचत',
      groupingTitle: 'एआय बॅच समूहीकरण',
      groupingDesc: 'शेजाऱ्यांच्या मालाची वाहतूक एकत्र करून कमीत कमी दरात व्यावसायिक वाहतूक मिळवा.',
      groupingStat: '५+ शेतकरी',
      groupingStatLabel: 'एकत्रित बुकींग',
      networkTitle: 'सत्यापित नेटवर्क',
      networkDesc: 'आपल्या जवळच्या तपासलेल्या कृषी यंत्रसामग्री आणि ऑपरेटरशी संपर्क साधा. कोणताही दलाल नाही व वाजवी दर.',
      networkStat: '१,२००+',
      networkStatLabel: 'नोंदणीकृत उत्पादक',
    },
    dashboard: {
      sectionTitle: 'कार्यचालन डॅशबोर्ड आणि पोर्टल्स',
      sectionDesc: 'तपशील पाहण्यासाठी, मार्ग नियुक्त करण्यासाठी, नांगरणी सेन्सर कॅलिब्रेट करण्यासाठी आणि बियाणे पूलमध्ये सामील होण्यासाठी खालील थेट पोर्टल उघडा.',
      unveilFarmer: 'शेतकरी पोर्टल उघडा 🌾',
      unveilProvider: 'प्रदाता पोर्टल उघडा 🚜',
      farmerTitle: 'शेतकरी डॅशबोर्ड',
      farmerSub: 'सक्रिय बुकिंग ट्रॅक करा, सामायिक काढणी समन्वयित करा आणि इनपुट्सचे विश्लेषण करा.',
      providerTitle: 'सेवा ऑपरेटर कन्सोल',
      providerSub: 'ग्रामीण लॉजिस्टिक्स ऑप्टिमाइझ करा, ताफा ऑपरेशन्स आणि लॉग व्यवस्थापित करा.',
      activeReqs: 'माझे सक्रिय सामूहिक वाहतूक विनंत्या',
      openSoil: 'माती परीक्षण लॅब उघडा',
      openCoop: 'सहकारी खरेदी पूल उघडा',
      openRoute: 'मार्ग ऑप्टिमायझेशन नकाशा उघडा',
      openFleet: 'यंत्रसामग्री आरोग्य तपासा',
    },
    general: {
      viewAll: 'सर्व सेवा पहा 🗂️',
      viewLess: 'मोजक्याच सेवा दाखवा ⬆️',
      audioPrompt: 'आवाज सहाय्यक सुरू! भाषांतर आणि उच्चार ऐकण्यासाठी कोणत्याही ओळीवर क्लिक करा.',
      audioToggleOn: 'आवाज सहाय्यक चालू करा 🔊',
      audioToggleOff: 'आवाज सहाय्यक बंद करा 🔇',
      languageSelect: 'भाषा निवडा',
    }
  },
  pa: {
    nav: {
      services: 'ਸੇਵਾਵਾਂ',
      grouping: 'ਏਆਈ ਗਰੁੱਪਿੰਗ',
      liveMap: 'ਲਾਈਵ ਨਕਸ਼ਾ',
      providers: 'ਸੇਵਾ ਪ੍ਰਦਾਤਾ',
      farmerMode: '🌾 ਕਿਸਾਨ ਮੋਡ',
      providerMode: '🚜 ਓਪਰੇਟਰ ਮੋਡ',
      login: 'ਲੌਗਇਨ',
      logout: 'ਲੌਗਆਉਟ',
    },
    hero: {
      tagLine: '“ਇੱਕਜੁੱਟਤਾ ਵਿੱਚ ਤਾਕਤ”',
      titleLine1: 'ਸਾਂਝੀਆਂ ਸੇਵਾਵਾਂ,',
      titleLine2: 'ਮਜ਼ਬੂਤ ਪਿੰਡ',
      subtitle: 'ਟਰੈਕਟਰ, ਪਾਣੀ ਦਾ ਟੈਂਕਰ, ਮਕੈਨਿਕ, ਬੀਜ ਜਾਂ ਟ੍ਰਾਂਸਪੋਰਟ ਦੀ ਮੰਗ ਕਰੋ ਅਤੇ ਅਸੀਂ ਬਿਹਤਰ ਉਪਲਬਧਤਾ ਅਤੇ ਵਾਜਬ ਕੀਮਤਾਂ ਲਈ ਨੇੜਲੀਆਂ ਸਮਾਨ ਮੰਗਾਂ ਨੂੰ ਇਕੱਠਾ ਗਰੁੱਪ ਕਰਾਂਗੇ।',
      primaryBtn: 'ਸੇਵਾ ਦੀ ਮੰਗ ਕਰੋ',
      secondaryBtn: 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
      socialProofJoined: '2,500+ ਪਿੰਡ ਵਾਸੀਆਂ ਨਾਲ ਜੁੜੋ',
      socialProofDaily: 'ਰੋਜ਼ਾਨਾ ਸਾਂਝੀਆਂ ਸੇਵਾਵਾਂ ਵਰਤ ਰਹੇ ਹਨ',
    },
    benefit: {
      savingsTitle: 'ਬਾਲਣ ਅਤੇ ਖਰਚੇ ਦੀ ਬਚਤ',
      savingsDesc: 'ਕਲੱਸਟਰ ਪੂਲਿੰਗ ਅਤੇ ਰੂਟਿੰਗ ਪਾਈਪਲਾਈਨਾਂ ਨਾਲ ਯਾਤਰਾ ਦੀ ਲਾਗਤ ਤੇ 40% ਤੱਕ ਬਚਾਓ।',
      savingsStat: '₹48,200',
      savingsStatLabel: 'ਔਸਤ ਮਾਸਿਕ ਬਚਤ',
      groupingTitle: 'ਏਆਈ ਬੈਚ ਗਰੁੱਪਿੰਗ',
      groupingDesc: 'ਗੁਆਂਢੀ ਕਿਸਾਨਾਂ ਨਾਲ ਟ੍ਰਾਂਸਪੋਰਟ ਸ਼ਡਿਊਲ ਜੋੜ ਕੇ ਹੋਲਸੇਲ ਰੇਟ ਸੁਰੱਖਿਅਤ ਕਰੋ।',
      groupingStat: '5+ ਫਾਰਮ',
      groupingStatLabel: 'ਪ੍ਰਤੀ ਟ੍ਰਿਪ ਵਿਲੀਨ',
      networkTitle: 'ਪ੍ਰਮਾਣਿਤ ਨੈੱਟਵਰਕ',
      networkDesc: 'ਬਿਨਾਂ ਕਿਸੇ ਵਿਚੋਲੇ ਦੇ ਆਪਣੇ ਨੇੜੇ ਪ੍ਰਮਾਣਿਤ ਖੇਤੀ ਮਸ਼ੀਨਰੀ ਅਤੇ ਓਪਰੇਟਰਾਂ ਤੱਕ ਪਹੁੰਚੋ।',
      networkStat: '1,200+',
      networkStatLabel: 'ਰਜਿਸਟਰਡ ਉਤਪาਦਕ',
    },
    dashboard: {
      sectionTitle: 'ਓਪਰੇਸ਼ਨਲ ਡੈਸ਼ਬੋਰਡ ਅਤੇ ਪੋਰਟਲ',
      sectionDesc: 'ਵੇਰਵਿਆਂ ਦੀ ਸਮੀਖਿਆ ਕਰਨ, ਰੂਟਾਂ ਨੂੰ ਭੇਜਣ ਅਤੇ ਸਹਿਕਾਰੀ ਬੀਜ ਪੂਲ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਪੋਰਟਲ ਦੀ ਚੋਣ ਕਰੋ।',
      unveilFarmer: 'ਕਿਸਾਨ ਪੋਰਟਲ ਖੋਲ੍ਹੋ 🌾',
      unveilProvider: 'ਓਪਰੇਟਰ ਪੋਰਟਲ ਖੋਲ੍ਹੋ 🚜',
      farmerTitle: 'ਕਿਸਾਨ ਕਮਾਂਡ ਡੈੱਕ',
      farmerSub: 'ਸਰਗਰਮ ਬੁਕਿੰਗਾਂ ਨੂੰ ਟ੍ਰੈਕ ਕਰੋ ਅਤੇ ਸਮੂਹਿਕ ਵਾਢੀ ਦਾ ਤਾਲਮੇਲ ਕਰੋ।',
      providerTitle: 'ਸੇਵਾ ਓਪਰੇਟਰ ਕੰਸੋਲ',
      providerSub: 'ਖੇਤੀਬਾੜੀ ਲੌਜਿਸਟਿਕਸ ਅਤੇ ਵਾਹਨਾਂ ਦੀ ਸਿਹਤ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ।',
      activeReqs: 'ਮੇਰੀਆਂ ਸਰਗਰਮ ਸਮੂਹਿਕ ਬੁਕਿੰਗਾਂ',
      openSoil: 'ਮਿੱਟੀ ਲੈਬ ਪੋਰਟਲ',
      openCoop: 'ਸਹਿਕਾਰੀ ਬੀਜ ਪੂਲ',
      openRoute: 'ਰੂਟਿੰਗ ਮੈਪ',
      openFleet: 'ਫਲੀਟ ਦੀ ਸਿਹਤ',
    },
    general: {
      viewAll: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਦੇਖੋ 🗂️',
      viewLess: 'ਘੱਟ ਸੇਵਾਵਾਂ ਦੇਖੋ ⬆️',
      audioPrompt: 'ਸਪੀਚ ਗਾਈਡ ਸਰਗਰਮ ਹੈ! ਕਿਸੇ ਵੀ ਲਾਈਨ ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ।',
      audioToggleOn: 'ਆਵਾਜ਼ ਸਹਾਇਕ ਚਾਲੂ ਕਰੋ 🔊',
      audioToggleOff: 'ਆਵਾਜ਼ ਸਹਾਇਕ ਬੰਦ ਕਰੋ 🔇',
      languageSelect: 'ਭਾਸ਼ਾ ਚੁਣੋ',
    }
  },
  te: {
    nav: {
      services: 'సేవలు',
      grouping: 'AI గ్రూపింగ్',
      liveMap: 'లైవ్ మ్యాప్',
      providers: 'సేవా ప్రదాతలు',
      farmerMode: '🌾 రైతు మోడ్',
      providerMode: '🚜 ఆపరేటర్ మోడ్',
      login: 'లాగిన్',
      logout: 'లాగౌట్',
    },
    hero: {
      tagLine: '“కలిసి ఉంటే కలదు సుఖం”',
      titleLine1: 'భాగస్వామ్య సేవలు,',
      titleLine2: 'మరింత బలమైన గ్రామాలు',
      subtitle: 'ట్రాక్టర్, నీటి ట్యాంకర్, మెకానిక్, విత్తనాలు లేదా రవాణా కోసం అభ్యర్థించండి మరియు మేము మెరుగైన లభ్యత మరియు సరసమైన ధరల కోసం సమీపంలోని సారూప్య అభ్యర్థనలను సమూహపరుస్తాము.',
      primaryBtn: 'సేవ కోసం అభ్యర్థించండి',
      secondaryBtn: 'ఇది ఎలా పనిచేస్తుంది',
      socialProofJoined: '2,500+ గ్రామస్తులతో చేరండి',
      socialProofDaily: 'ప్రతిరోజూ భాగస్వామ్య సేవలను ఉపయోగిస్తున్నారు',
    },
    benefit: {
      savingsTitle: 'ఇంధనం & ఖర్చు ఆదా',
      savingsDesc: 'క్లస్టర్ పూలింగ్ మరియు ఆప్టిమైజ్ చేసిన మార్గాలతో ప్రయాణ ఖర్చులపై 40% వరకు ఆదా చేయండి.',
      savingsStat: '₹48,200',
      savingsStatLabel: 'సగటు నెలవారీ ఆదా',
      groupingTitle: 'AI బ్యాచ్ గ్రూపింగ్',
      groupingDesc: 'సమీప రైతుల రవాణా షెడ్యూల్‌ను గ్రూప్ చేసి టోకు రవాణా ధరలను పొందండి.',
      groupingStat: '5+ పొలాలు',
      groupingStatLabel: 'ಪ್ರತಿ ಟ್ರಿಪ್‌ಗೆ ವಿಲೀನ',
      networkTitle: 'ధృవీకరించబడిన నెట్‌వర్క్',
      networkDesc: 'మధ్యవర్తులు లేకుండా ధృవీకరించబడిన ఆధునిక యంత్రాలు మరియు ఆపరేటర్లను సంప్రదించండి.',
      networkStat: '1,200+',
      networkStatLabel: 'నమోదైన రైతులు',
    },
    dashboard: {
      sectionTitle: 'కార్యాచరణ డాష్‌బోర్డ్‌లు & పోర్టల్‌లు',
      sectionDesc: 'వివరాలను సమీక్షించడానికి, మార్గాలను పంపడానికి మరియు సహకార విత్తన పూల్‌లో చేరడానికి క్రింది పోర్టల్‌ను ఎంచుకోండి.',
      unveilFarmer: 'రైతు పోర్టల్ తెరువు 🌾',
      unveilProvider: 'ఆపరేటర్ పోర్టల్ తెరువు 🚜',
      farmerTitle: 'రైతు కమాండ్ డెక్',
      farmerSub: 'సక్రియ బుకింగ్‌లను ట్రాక్ చేయండి మరియు సంయుక్త హార్వెస్టింగ్‌లను సమన్వయం చేయండి.',
      providerTitle: 'సేవా ఆపరేటర్ కన్సోల్',
      providerSub: 'గ్రామీణ లాజిస్టిక్స్ మరియు వాహన మెయింటెనెన్స్ నిర్వహించండి.',
      activeReqs: 'నా సక్రియ భాగస్వామ్య అభ్యర్థనలు',
      openSoil: 'మట్టి నిర్ధారణ లాబ్',
      openCoop: 'ಸಹಕಾರಿ ಬೀಜ ಪೂಲ್',
      openRoute: 'రౌటింగ్ మ్యాప్',
      openFleet: 'ఫీలట్ ఆరోగ్యం',
    },
    general: {
      viewAll: 'అన్ని సేవలు చూడండి 🗂️',
      viewLess: 'తక్కువ సేవలు చూపించు ⬆️',
      audioPrompt: 'స్పీచ్ గైడ్ యాక్టివ్‌గా ఉంది! అనువాదం వినడానికి ఏదైనా లైన్‌పై క్లిక్ చేయండి.',
      audioToggleOn: 'వాయిస్ అసిస్టెంట్ ఆన్ చేయి 🔊',
      audioToggleOff: 'వాయిస్ అసిస్టెంట్ ఆఫ్ చేయి 🔇',
      languageSelect: 'భాషను ఎంచుకోండి',
    }
  },
  ta: {
    nav: {
      services: 'சேவைகள்',
      grouping: 'AI குழுவாக்கம்',
      liveMap: 'நேரடி வரைபடம்',
      providers: 'சேவையாளர்கள்',
      farmerMode: '🌾 உழவர் தளம்',
      providerMode: '🚜 இயங்குனர் தளம்',
      login: 'உள்நுழை',
      logout: 'வெளியேறு',
    },
    hero: {
      tagLine: '“ஒன்றாக இணைந்தால் வலிமை”',
      titleLine1: 'பகிர்வு சேவைகள்,',
      titleLine2: 'வலிமையான கிராமங்கள்',
      subtitle: 'டிராக்டர், தண்ணீர் டேங்கர், மெக்கானிக், விதைகள் அல்லது போக்குவரத்துக்கு கோரிக்கை விடுங்கள், சிறந்த இருப்பு மற்றும் நியாயமான விலையைப் பெற அருகிலுள்ள ஒத்த கோரிக்கைகளை நாங்கள் குழுவாக்குவோம்.',
      primaryBtn: 'சேவையைக் கோரவும்',
      secondaryBtn: 'இது எப்படி வேலை செய்கிறது',
      socialProofJoined: '2,500+ கிராமவாசிகளுடன் இணையுங்கள்',
      socialProofDaily: 'தினசரி பகிர்வு சேவைகளைப் பயன்படுத்துகின்றனர்',
    },
    benefit: {
      savingsTitle: 'எரிபொருள் & செலவு சேமிப்பு',
      savingsDesc: 'பகிர்வு சேவைகள் आणि உகந்த வழிகள் மூலம் பயண செலவில் 40% வரை சேமிக்கவும்.',
      savingsStat: '₹48,200',
      savingsStatLabel: 'சராசரி மாத சேমিப்பு',
      groupingTitle: 'AI தொகுதி குழுவாக்கம்',
      groupingDesc: 'அருகிலுள்ள விவசாயிகளின் போக்குவரத்து கால அட்டவணையை ஒருங்கிணைத்து மலிவான விலையில் பெறவும்.',
      groupingStat: '5+ பண்ணைகள்',
      groupingStatLabel: 'ஒருங்கிணைந்த பயணங்கள்',
      networkTitle: 'சரிபார்க்கப்பட்ட நெட்வொர்க்',
      networkDesc: 'தரகர்கள் இல்லாத நம்பகமான விவசாய இயந்திரங்கள் மற்றும் ஓட்டுநர்களை அணுகவும்.',
      networkStat: '1,200+',
      networkStatLabel: 'பதிவுசெய்யப்பட்ட விவசாயிகள்',
    },
    dashboard: {
      sectionTitle: 'செயல்பாட்டு டாஷ்போர்டுகள் & இணையதளங்கள்',
      sectionDesc: 'விவரங்களை மதிப்பாய்வு செய்யவும், வழிகளை அனுப்பவும் மற்றும் கூட்டு விதை குழுவில் இணையவும் சிறந்த தளங்களை தேர்ந்தெடுக்கவும்.',
      unveilFarmer: 'விவசாயி தளத்தை திறக்கவும் 🌾',
      unveilProvider: 'சேவையாளர் தளத்தை திறக்கவும் 🚜',
      farmerTitle: 'விவசாயி கட்டுப்பாட்டு மையம்',
      farmerSub: 'செயலில் உள்ள பதிவுகளை சரிபார்த்து கூட்டு அறுவடையை திட்டமிடுங்கள்.',
      providerTitle: 'இயங்குனர் கட்டுப்பாட்டு மையம்',
      providerSub: 'கிராமப்புற தளவாடங்கள் மற்றும் வாகன ஆரோக்கியத்தை மேலாண்மை செய்யுங்கள்.',
      activeReqs: 'எனது கூட்டு சேவைக் கோரிக்கைகள்',
      openSoil: 'மண் பரிசோதனை தளம்',
      openCoop: 'கூட்டுறவு விதை சேமிப்பு',
      openRoute: 'வழித்தட வரைபடம்',
      openFleet: 'வாகனங்களின் ஆரோக்கியம்',
    },
    general: {
      viewAll: 'அனைத்து சேவைகளையும் காண்க 🗂️',
      viewLess: 'குறைவான சேவைகளைக் காட்டு ⬆️',
      audioPrompt: 'ஒலி வழிகாட்டி பயன்பாட்டில் உள்ளது! மொழிபெயர்ப்பைக் கேட்க ஏதேனும் ஒரு वரியை அழுத்தவும்.',
      audioToggleOn: 'ஒலி உதவியாளரை இயக்கு 🔊',
      audioToggleOff: 'ஒலி உதவியாளரை நிறுத்து 🔇',
      languageSelect: 'மொழியைத் தேர்ந்தெடு',
    }
  },
  bn: {
    nav: {
      services: 'পরিষেবাগুলি',
      grouping: 'এআই গ্রুপিং',
      liveMap: 'লাইভ ম্যাপ',
      providers: 'অন-ডিমান্ড অপারেটর',
      farmerMode: '🌾 চাষি মোড',
      providerMode: '🚜 অপারেটর মোড',
      login: 'লগইন',
      logout: 'লগআউট',
    },
    hero: {
      tagLine: '“একতাই বল”',
      titleLine1: 'যৌথ সেবা সমূহ,',
      titleLine2: 'শক্তিশালী গ্রাম',
      subtitle: 'ট্র্যাক্টর, জলের ট্যাঙ্কার, মেকানিক, বীজ বা পরিবহনের অনুরোধ করুন এবং আমরা আরও ভাল প্রাপ্যতা এবং ন্যায্য দাম পেতে কাছাকাছি একই ধরনের অনুরোধগুলিকে একত্রিত করব।',
      primaryBtn: 'সেবার জন্য অনুরোধ করুন',
      secondaryBtn: 'এটি কীভাবে কাজ করে',
      socialProofJoined: '২,৫০০+ গ্রামবাসীদের সাথে যোগ দিন',
      socialProofDaily: 'প্রতিদিন যৌথ সেবা ব্যবহার করছেন',
    },
    benefit: {
      savingsTitle: 'জ্বালানি ও ব্যয় সাশ্রয়',
      savingsDesc: 'ক্লাস্টার পুলিং ও অপ্টিমাইজড রুট ব্যবহার করে যাতায়াত খরচে ৪০% পর্যন্ত সাশ্রয় করুন।',
      savingsStat: '₹৪৮,২০০',
      savingsStatLabel: 'গড় মাসিক সঞ্চয়',
      groupingTitle: 'AI ব্যাচ গ্রুপিং',
      groupingDesc: 'পার্শ্ববর্তী কৃষকদের পরিবহন সময়সূচী মিলিয়ে পাইকারি ট্রিপ রেট পান।',
      groupingStat: '৫+ খামার',
      groupingStatLabel: 'প্রতি ট্রিপে সংযুক্তি',
      networkTitle: 'যাচাইকৃত নেটওয়ার্ক',
      networkDesc: 'দালালবিহীন যাচাইकृत কৃষি সরঞ্জাম ও চালকদের সাথে যুক্ত হন।',
      networkStat: '১,২০০+',
      networkStatLabel: 'নিবন্ধিত চাষি',
    },
    dashboard: {
      sectionTitle: 'পরিচালন ড্যাশবোর্ড এবং পোর্টালসমূহ',
      sectionDesc: 'বিস্তারিত পর্যালোচনা করতে এবং সমবায় বীজপুলে যোগ দিতে নিচের পোর্টালটি নির্বাচন করুন।',
      unveilFarmer: 'চাষি পোর্টাল খুলুন 🌾',
      unveilProvider: 'অপারেটর পোর্টাল খুলুন 🚜',
      farmerTitle: 'চাষি কম্যান্ড ডেক',
      farmerSub: 'সক্রিয় বুকিং ট্র্যাক করুন এবং যৌথ কাটার কাজ সমন্বয় করুন।',
      providerTitle: 'পরিষেবা অপারেটর কনসোল',
      providerSub: 'গ্রামীণ লজিস্টিক এবং যানবাহনের স্বাস্থ্য পরিচালনা করুন।',
      activeReqs: 'আমার সক্রিয় যৌথ বুকিং',
      openSoil: 'মাটি নির্ণয় ল্যাব',
      openCoop: 'সমবায় বীজ সঞ্চয়',
      openRoute: 'রুট ম্যাপ',
      openFleet: 'যানবাহনের স্বাস্থ্য',
    },
    general: {
      viewAll: 'সব পরিষেবা দেখুন 🗂️',
      viewLess: 'কম পরিষেবা দেখান ⬆️',
      audioPrompt: 'স্পিচ গাইড সক্রিয়! অনুবাদ শুনতে যেকোনো লাইনের ওপর ক্লিক করুন।',
      audioToggleOn: 'ভয়েস সহকারী চালু করুন 🔊',
      audioToggleOff: 'ভয়েস সহকারী বন্ধ করুন 🔇',
      languageSelect: 'ভাষা নির্বাচন করুন',
    }
  },
  gu: {
    nav: {
      services: 'સેવાઓ',
      grouping: 'એઆઈ ગ્રુપિંગ',
      liveMap: 'લાઇવ નકશો',
      providers: 'સેવા પ્રદાતાઓ',
      farmerMode: '🌾 ખેડૂત મોડ',
      providerMode: '🚜 ઓપરેટર મોડ',
      login: 'લોગિન',
      logout: 'લોગઆઉટ',
    },
    hero: {
      tagLine: '“સાથે મળીને વધુ મજબૂત”',
      titleLine1: 'સહિયારી સેવાઓ,',
      titleLine2: 'મજબૂત ગામો',
      subtitle: 'ટ્રેક્ટર, પાણીના ટેન્કર, મિકેનિક, બિયારણ અથવા પરિવહન માટે વિનંતી કરો અને અમે વધુ સારી ઉપલબ્ધતા અને વાજબી ભાવો મેળવવા માટે નજીકની સમાન વિનંતીઓનું જૂથ બનાવીશું।',
      primaryBtn: 'સેવા માટે વિનંતી કરો',
      secondaryBtn: 'તે કેવી રીતે કામ કરે છે',
      socialProofJoined: '૨,૫૦૦+ ગ્રામજનો સાથે જોડાઓ',
      socialProofDaily: 'રોજિંદી સહિયારી સેવાઓનો ઉપયોગ કરે છે',
    },
    benefit: {
      savingsTitle: 'ઈંધણ અને ખર્ચ બચત',
      savingsDesc: 'માનક ક્લસ્ટર પૂલિંગ અને રૂટીંગ દ્વારા મુસાફરી ખર્ચમાં 40% સુધી બચાવો.',
      savingsStat: '₹48,200',
      savingsStatLabel: 'સરેરાશ માસિક બચત',
      groupingTitle: 'AI બેચ ગ્રુપિંગ',
      groupingDesc: 'પડોશી ખેડૂતોના ટ્રાન્સપોર્ટ શિડ્યુલ જોડીને હોલસેલ ટ્રીપ રેટ મેળવો.',
      groupingStat: '5+ ખેતરો',
      groupingStatLabel: 'ટ્રીપ દીઠ જોડાણ',
      networkTitle: 'વેરિફાઇડ નેટવર્ક',
      networkDesc: 'વચ્ચે કોઈ દલાલ વિના વેરિફાઇડ કૃષિ મશીનરી અને ઓપરેટરો મેળવો.',
      networkStat: '1,200+',
      networkStatLabel: 'નોંધાયેલા ખેડૂતો',
    },
    dashboard: {
      sectionTitle: 'ઓપરેશનલ ડેશબોર્ડ અને પોર્ટલ',
      sectionDesc: 'વિગતો જોવા, રૂટ્સ મોકલવા અને સહકારી બીજ પૂલમાં જોડાવા માટે યોગ્ય પોર્ટલ પસંદ કરો.',
      unveilFarmer: 'ખેડૂત પોર્ટલ ખોલો 🌾',
      unveilProvider: 'ઓપરેટર પોર્ટલ ખોલો 🚜',
      farmerTitle: 'ખેડૂત કમાન્ડ ડેક',
      farmerSub: 'સક્રિય બુકિંગ ટ્રેક કરો અને લણણીનું સંકલન કરો.',
      providerTitle: 'સેવા સંચાલક કન્સોલ',
      providerSub: 'ગ્રામીણ લોજિસ્ટિક્સ અને વાહનોનું આરોગ્ય તપાસો.',
      activeReqs: 'મારા સક્રિય સહિયારા બુકિંગ',
      openSoil: 'જમીન પ્રયોગશાળા',
      openCoop: 'સહકારી બીજ પૂલ',
      openRoute: 'રૂટીંગ નકશો',
      openFleet: 'વાહનોની તંદુરસ્તી',
    },
    general: {
      viewAll: 'તમામ સેવાઓ જુઓ 🗂️',
      viewLess: 'ઓછી સેવાઓ બતાવો ⬆️',
      audioPrompt: 'સ્પીચ ગાઇડ સક્રિય છે! અનુવાદ સાંભળવા માટે કોઈપણ લાઈન પર ક્લિક કરો.',
      audioToggleOn: 'વોઈસ આસિસ્ટન્ટ ચાલુ કરો 🔊',
      audioToggleOff: 'વોઈસ આસિસ્ટન્ટ બંધ કરો 🔇',
      languageSelect: 'ભાષા પસંદ કરો',
    }
  },
  kn: {
    nav: {
      services: 'ಸೇವೆಗಳು',
      grouping: 'AI ಗುಂಪುಗಾರಿಕೆ',
      liveMap: 'ಲೈವ್ ನಕ್ಷೆ',
      providers: 'ಸೇವಾ ಪೂರೈಕೆದಾರರು',
      farmerMode: '🌾 ರೈತ ಮೋಡ್',
      providerMode: '🚜 ಆಪರೇಟರ್ ಮೋಡ್',
      login: 'ಲಾಗಿನ್',
      logout: 'ಲಾಗೌಟ್',
    },
    hero: {
      tagLine: '“ಒಗ್ಗಟ್ಟಿನಲ್ಲಿ ಬಲವಿದೆ”',
      titleLine1: 'ಹಂಚಿಕೆಯ ಸೇವೆಗಳು,',
      titleLine2: 'ಬಲಿಷ್ಠ ಗ್ರಾಮಗಳು',
      subtitle: 'ಟ್ರಾಕ್ಟರ್, ನೀರಿನ ಟ್ಯಾಂಕರ್, ಮೆಕ್ಯಾನಿಕ್, ಬಿತ್ತನೆ ಬೀಜಗಳು ಅಥವಾ ಸಾರಿಗೆಗಾಗಿ ವಿನಂತಿಸಿ ಮತ್ತು ಉತ್ತಮ ಸೌಕರ್ಯ ಹಾಗೂ ನ್ಯಾಯಯುತ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಲು ನಾವು ಹತ್ತಿರದ ಸಮಾನ ವಿನಂತಿಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತೇವೆ.',
      primaryBtn: 'ಸೇವೆಗಾಗಿ ವಿನಂತಿಸಿ',
      secondaryBtn: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      socialProofJoined: '2,500+ ಗ್ರಾಮಸ್ಥರನ್ನು ಸೇರಿ',
      socialProofDaily: 'ಪ್ರತಿದಿನ ಹಂಚಿಕೆ ಸೇವೆ ಬಳಸುತ್ತಿದ್ದಾರೆ',
    },
    benefit: {
      savingsTitle: 'ಇಂಧನ ಮತ್ತು ವೆಚ್ಚ ಉಳಿತಾಯ',
      savingsDesc: 'ಗುಂಪು ಹಂಚಿಕೆ ಮತ್ತು ಆಪ್ಟಿಮೈಸ್ಡ್ ಮಾರ್ಗಗಳ ಮೂಲಕ ಪ್ರಯಾಣ ವೆಚ್ಚದಲ್ಲಿ 40% ರಷ್ಟು ಉಳಿಸಿ.',
      savingsStat: '₹48,200',
      savingsStatLabel: 'ಸರಾಸರಿ ಮಾಸಿಕ ಉಳಿತಾಯ',
      groupingTitle: 'AI ಬ್ಯಾಚ್ ಗ್ರೂಪಿಂಗ್',
      groupingDesc: 'ನೆರೆಯ ರೈತರ ಸಾರಿಗೆ ವೇಳಾಪಡ್ಡಿಯನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ ಕಡಿಮೆ ದರದಲ್ಲಿ ಟ್ರಿಪ್ ಪಡೆಯಿರಿ.',
      groupingStat: '5+ ಫಾರ್ಮ್‌ಗಳು',
      groupingStatLabel: 'ಪ್ರತಿ ಟ್ರಿಪ್‌ಗೆ ವಿಲೀನ',
      networkTitle: 'ಪರಿಶೀಲಿಸಿದ ನೆಟ್‌ವರ್ಕ್',
      networkDesc: 'ಮಧ್ಯವರ್ತಿಗಳ ಹಾವಳಿ ಇಲ್ಲದೆ ಪರಿಶೀಲಿಸಿದ ಕೃಷಿ ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು ಆಪರೇಟರ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      networkStat: '1,200+',
      networkStatLabel: 'ನೊಂದಾಯಿತ ರೈತರು',
    },
    dashboard: {
      sectionTitle: 'ಕಾರ್ಯಾಚರಣೆಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗಳು ಮತ್ತು ಪೋರ್ಟಲ್‌ಗಳು',
      sectionDesc: 'ಮಾಹಿತಿ ವೀಕ್ಷಿಸಲು ಹಾಗೂ ಸಹಕಾರಿ ಬೀಜ ಸಮೂಹ ಸೇರಲು ಕೆಳಗಿನ ಪೋರ್ಟಲ್ ಆಯ್ಕೆಮಾಡಿ.',
      unveilFarmer: 'ರೈತ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ 🌾',
      unveilProvider: 'ಆಪರೇಟರ್ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ 🚜',
      farmerTitle: 'ರೈತು ಕಮಾಂಡ್ ಡೆಕ್',
      farmerSub: 'ಸಕ್ರಿಯ ಬುಕಿಂಗ್ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಕೊಯ್ಲು ಕಾರ್ಯವನ್ನು ನಿರ್ವಹಿಸಿ.',
      providerTitle: 'ಸೇವಾ ಆಪರೇಟರ್ ಕನ್ಸೋಲ್',
      providerSub: 'ಗ್ರಾಮೀಣ ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಮತ್ತು ವಾಹನಗಳ ಆರೋಗ್ಯ ನಿರ್ವಹಿಸಿ.',
      activeReqs: 'ನನ್ನ ಸಕ್ರಿಯ ಹಂಚಿಕೆಯ ಬುಕಿಂಗ್‌ಗಳು',
      openSoil: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ಕೇಂದ್ರ',
      openCoop: 'ಸಹಕಾರಿ ಬೀಜ ಪೂಲ್',
      openRoute: 'ಮಾರ್ಗ ನಕ್ಷೆ',
      openFleet: 'ವಾಹನಗಳ ಆರೋಗ್ಯ',
    },
    general: {
      viewAll: 'ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ನೋಡಿ 🗂️',
      viewLess: 'ಕಡಿಮೆ ಸೇವೆಗಳನ್ನು ತೋರಿಸಿ ⬆️',
      audioPrompt: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ ಸಕ್ರಿಯವಾಗಿದೆ! ಅನುವಾದವನ್ನು ಕೇಳಲು ಯಾವುದೇ ಸಾಲಿನ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
      audioToggleOn: 'ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ಆನ್ ಮಾಡಿ 🔊',
      audioToggleOff: 'ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ಆಫ್ ಮಾಡಿ 🔇',
      languageSelect: 'ಭಾಷೆಯನ್ನು ಆರಿಸಿ',
    }
  },
  ml: {
    nav: {
      services: 'സേവനങ്ങൾ',
      grouping: 'AI ഗ്രൂപ്പിംഗ്',
      liveMap: 'ലൈവ് മാപ്പ്',
      providers: 'ഓപ്പറേറ്റർമാർ',
      farmerMode: '🌾 കർഷക മോഡ്',
      providerMode: '🚜 ഓപ്പറേറ്റർ മോഡ്',
      login: 'ലോഗിൻ',
      logout: 'ലോഗൗട്ട്',
    },
    hero: {
      tagLine: '“ഒത്തൊരുമയിൽ വളരാം”',
      titleLine1: 'പങ്കാളിത്ത സേവനങ്ങൾ,',
      titleLine2: 'ശക്തമായ ഗ്രാമങ്ങൾ',
      subtitle: 'ട്രാക്ടർ, വാട്ടർ ടാങ്കർ, മെക്കാനിക്, വിത്തുകൾ അല്ലെങ്കിൽ ഗതാഗതം എന്നിവയ്ക്കായി അഭ്യർത്ഥിക്കുക, മികച്ച ലഭ്യതയും ന്യായമായ വിലയും ലഭിക്കുന്നതിന് അടുത്തുള്ള സമാന അഭ്യർത്ഥനകളെ ഞങ്ങൾ ഒരുമിച്ച് ചേർക്കും.',
      primaryBtn: 'സേവനത്തിനായി അഭ്യർത്ഥിക്കുക',
      secondaryBtn: 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു',
      socialProofJoined: '2,500-ലധികം ഗ്രാമവാസികളോടൊപ്പം ചേരുക',
      socialProofDaily: 'പ്രതിദിനം പങ്കാളിത്ത സേവനങ്ങൾ ഉപയോഗിക്കുന്നു',
    },
    benefit: {
      savingsTitle: 'ഇന്ധന & ചെലവ് ലാഭം',
      savingsDesc: 'ഗ്രൂപ്പ് പൂളിംഗും ഒപ്റ്റിമൈസ് ചെയ്ത റൂട്ടുകളും വഴി യാത്രാ ചെലവിൽ 40% വരെ ലാഭിക്കുക.',
      savingsStat: '₹48,200',
      savingsStatLabel: 'ശരാശരി പ്രതിമാസ ലാഭം',
      groupingTitle: 'AI ബാച്ച് ഗ്രൂപ്പിംഗ്',
      groupingDesc: 'അടുത്തുള്ള കർഷകരുടെ ഗതാഗത ഷെഡ്യൂളുകൾ ഒരുമിപ്പിച്ച് കുറഞ്ഞ നിരക്കിൽ സേവനം നേടുക.',
      groupingStat: '5+ ഫാമുകൾ',
      groupingStatLabel: 'ലയിപ്പിച്ച അഭ്യർത്ഥനകൾ',
      networkTitle: 'പരിശോധിച്ചുറപ്പിച്ച ശൃംഖല',
      networkDesc: 'ഇടനിലക്കാരില്ലാതെ മികച്ച കാർഷിക യന്ത്രങ്ങളും ഓപ്പറേറ്റർമാരെയും കണ്ടെത്തുക.',
      networkStat: '1,200+',
      networkStatLabel: 'രജിസ്റ്റർ ചെയ്ത കർഷകർ',
    },
    dashboard: {
      sectionTitle: 'ഓപ്പറേഷൻ ഡാഷ്‌ബോർഡുകൾ & പോർട്ടലുകൾ',
      sectionDesc: 'സഹകരണ വിത്ത് പൂളിൽ ചേരുന്നതിനും റൂട്ടുകൾ അറിയുന്നതിനും താഴെയുള്ള പോർട്ടലിൽ പ്രവേശിക്കുക.',
      unveilFarmer: 'കർഷക പോർട്ടൽ തുറക്കുക 🌾',
      unveilProvider: 'ഓപ്പറേറ്റർ പോർട്ടൽ തുറക്കുക 🚜',
      farmerTitle: 'കർഷക കമാൻഡ് ഡെക്ക്',
      farmerSub: 'സജീവ ബുക്കിംഗുകൾ ട്രാക്ക് ചെയ്യാനും വിളവെടുപ്പ് ഏകോപിപ്പിക്കാനും സഹായിക്കുന്നു.',
      providerTitle: 'സേവന ഓപ്പറേറ്റർ കൺസോൾ',
      providerSub: 'ഗ്രാമീണ ലോജിസ്റ്റിക്സും വാഹനങ്ങളുടെ ആരോഗ്യവും ട്രാക്ക് ചെയ്യുക.',
      activeReqs: 'എന്റെ സജീവ പങ്കാളിത്ത ബുക്കിംഗുകൾ',
      openSoil: 'മണ്ണു പരിശോധന ലാബ്',
      openCoop: 'സഹകരണ വിത്ത് ബാങ്ക്',
      openRoute: 'റൂട്ടിംഗ് മാപ്പ്',
      openFleet: 'ഫ്ലീറ്റ് ആരോഗ്യം',
    },
    general: {
      viewAll: 'എല്ലാ സേവനങ്ങളും കാണുക 🗂️',
      viewLess: 'സേവനങ്ങൾ കുറച്ചു കാണിക്കുക ⬆️',
      audioPrompt: 'വോയ്‌സ് ഗൈഡ് സജീവമാണ്! ഉച്ചാരണം കേൾക്കാൻ വരികളിൽ ക്ലിക്ക് ചെയ്യുക.',
      audioToggleOn: 'വോയ്‌സ് അസിസ്റ്റന്റ് ഓൺ ചെയ്യുക 🔊',
      audioToggleOff: 'വോയ്‌സ് അസിস্টന്റ് ഓഫ് ചെയ്യുക 🔇',
      languageSelect: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('gramsetu_language') as Language) || 'en';
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [clickToSpeakActive, setClickToSpeakActive] = useState(false);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('gramsetu_language', lang);
    stopSpeaking();
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speak = (text: string, forceLang?: Language) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // Stop ongoing speech
    window.speechSynthesis.cancel();
    
    if (!text || text.trim() === '') return;

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = forceLang || language;
    
    // Attempt to map custom rural voice profile matching chosen locale
    if (targetLang === 'hi') {
      utterance.lang = 'hi-IN';
    } else if (targetLang === 'mr') {
      utterance.lang = 'mr-IN';
    } else if (targetLang === 'pa') {
      utterance.lang = 'pa-IN';
    } else if (targetLang === 'te') {
      utterance.lang = 'te-IN';
    } else if (targetLang === 'ta') {
      utterance.lang = 'ta-IN';
    } else if (targetLang === 'bn') {
      utterance.lang = 'bn-IN';
    } else if (targetLang === 'gu') {
      utterance.lang = 'gu-IN';
    } else if (targetLang === 'kn') {
      utterance.lang = 'kn-IN';
    } else if (targetLang === 'ml') {
      utterance.lang = 'ml-IN';
    } else {
      utterance.lang = 'en-IN'; // Elegant Indian English accent
    }

    // Try to load proper local sub-voices
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find(v => v.lang.startsWith(utterance.lang));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    // Adjust parameters for premium rural assistant feel
    utterance.rate = 0.85; // Slightly slower, pacing for absolute clarity
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const t = (key: string, section: string = 'general'): string => {
    return DICTIONARY[language]?.[section]?.[key] || DICTIONARY['en']?.[section]?.[key] || key;
  };

  // Clean speaking on unmount and dynamic click-to-speak interceptor
  useEffect(() => {
    if (!clickToSpeakActive) return;

    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Avoid intercepting if they clicked form controls, inputs, speaker buttons or interactive nav options
      if (
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.audio-controller-ignore')
      ) {
        return;
      }

      const isTextTag = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'LI', 'LABEL'].includes(target.tagName);
      if (isTextTag && target.innerText && target.innerText.trim().length > 1) {
        e.preventDefault();
        e.stopPropagation();
        
        // Flash the clicked element briefly for awesome visual focus confirmation
        const originalBg = target.style.backgroundColor;
        target.style.transition = 'background-color 0.2s ease';
        target.style.backgroundColor = 'rgba(31, 169, 113, 0.15)';
        setTimeout(() => {
          target.style.backgroundColor = originalBg;
        }, 600);

        speak(target.innerText.trim());
      }
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [clickToSpeakActive, language]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
      t,
      speak,
      stopSpeaking,
      isSpeaking,
      clickToSpeakActive,
      setClickToSpeakActive
    }}>
      {children}
      
      {/* Floating Click-to-Speak Assist Bar */}
      {clickToSpeakActive && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] bg-dark-green text-white px-6 py-4 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-primary-green/30 animate-bounce cursor-default max-w-[90vw] text-center md:text-left">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <div className="flex-1">
            <p className="text-xs font-black uppercase tracking-wider">{t('audioPrompt')}</p>
          </div>
          <button 
            onClick={() => setClickToSpeakActive(false)}
            className="text-[10px] font-black uppercase bg-primary-green hover:bg-white hover:text-dark-green text-white px-3 py-1.5 rounded-full cursor-pointer transition-colors"
          >
            MUTE
          </button>
        </div>
      )}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
