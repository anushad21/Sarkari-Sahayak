"use client";

import { useState } from "react";

interface MatchedScheme {
  scheme_id: string;
  name: string;
  official_url: string;
  eligible_reason: string;
  benefit_summary: string;
  documents: string[];
  next_step: string;
}

interface UiStrings {
  headerSubtitle: string;
  heroBadge: string;
  heroTitle: string;
  heroDesc: string;
  langLabel: string;
  langHint: string;
  ageLabel: string;
  occupationLabel: string;
  occupationPlaceholder: string;
  stateLabel: string;
  statePlaceholder: string;
  incomeLabel: string;
  incomePlaceholder: string;
  genderLabel: string;
  genderPlaceholder: string;
  submitBtn: string;
  matchingText: string;
  resultsTitle: string;
  resultsSub: string;
  editSearch: string;
  noteLabel: string;
  noteText: string;
  emptyTitle: string;
  emptyDesc: string;
  emptyBtn: string;
  centralBadge: string;
  eligibleLabel: string;
  benefitLabel: string;
  docsLabel: string;
  nextStepLabel: string;
  portalBtn: string;
  footerTitle: string;
  footerDisclaimer: string;
}

const UI_TRANSLATIONS: Record<string, UiStrings> = {
  English: {
    headerSubtitle: "Simple and direct government scheme finder",
    heroBadge: "For Gig Workers, Farmers & Everyday Citizens",
    heroTitle: "Find Central Government Welfare Schemes You Qualify For",
    heroDesc: "Answer 5 simple questions to get your personalized benefits, required documents, and official application links in your preferred language.",
    langLabel: "1. Select Result Language / भाषा निवडा / भाषा चुनें *",
    langHint: "All scheme explanations, benefits, and instructions will be presented in this language.",
    ageLabel: "2. Age (in years) *",
    occupationLabel: "3. Occupation / Work *",
    occupationPlaceholder: "Select occupation...",
    stateLabel: "4. State / UT *",
    statePlaceholder: "Select your state...",
    incomeLabel: "5. Annual Household Income *",
    incomePlaceholder: "Select income range...",
    genderLabel: "Gender (Optional)",
    genderPlaceholder: "Prefer not to say",
    submitBtn: "🔍 Find My Schemes",
    matchingText: "Matching Schemes with Sarvam AI...",
    resultsTitle: "Matched Schemes",
    resultsSub: "Results tailored in English for your profile",
    editSearch: "← Edit profile / search again",
    noteLabel: "Important:",
    noteText: "Check the official site to confirm eligibility before applying.",
    emptyTitle: "No Direct Scheme Matches Found",
    emptyDesc: "Based on the entered criteria (e.g. age or occupation requirements), none of the 8 central schemes currently fit. Adjust your details to search again.",
    emptyBtn: "Try Different Details",
    centralBadge: "Central Government Scheme",
    eligibleLabel: "Why you are eligible:",
    benefitLabel: "Benefit you receive:",
    docsLabel: "Documents needed:",
    nextStepLabel: "Next step:",
    portalBtn: "Official Portal",
    footerTitle: "Sarkari Sahayak — Simple Scheme Finder for Indian Citizens",
    footerDisclaimer: "Disclaimer: This application is an informational tool powered by Sarvam AI to help citizens discover public welfare schemes. It is not an official government service and does not constitute legal or financial advice. Always verify details and terms on the respective official government portal (.gov.in) before applying.",
  },
  Marathi: {
    headerSubtitle: "शासकीय योजनांची सोपी आणि सरळ माहिती",
    heroBadge: "गिग कामगार, शेतकरी आणि सर्वसामान्य नागरिकांसाठी",
    heroTitle: "तुम्ही पात्र असलेल्या केंद्र सरकारच्या कल्याणकारी योजना शोधा",
    heroDesc: "५ सोप्या प्रश्नांची उत्तरे द्या आणि तुमच्या पसंतीच्या मराठी भाषेत मिळणारे लाभ, आवश्यक कागदपत्रे आणि अधिकृत अर्ज लिंक मिळवा.",
    langLabel: "१. निकालाची भाषा निवडा *",
    langHint: "योजनेचे सर्व तपशील, लाभ आणि सूचना शुद्ध मराठी भाषेत दाखवल्या जातील.",
    ageLabel: "२. वय (वर्षे) *",
    occupationLabel: "३. व्यवसाय / काम *",
    occupationPlaceholder: "व्यवसाय निवडा...",
    stateLabel: "४. राज्य / केंद्रशासित प्रदेश *",
    statePlaceholder: "तुमचे राज्य निवडा...",
    incomeLabel: "५. वार्षिक कौटुंबिक उत्पन्न *",
    incomePlaceholder: "उत्पन्न गट निवडा...",
    genderLabel: "लिंग (ऐच्छिक)",
    genderPlaceholder: "सांगू इच्छित नाही",
    submitBtn: "🔍 माझ्या योजना शोधा",
    matchingText: "सर्वम एआय सह योजना शोधत आहे...",
    resultsTitle: "पात्र योजना",
    resultsSub: "तुमच्या माहितीनुसार मराठीत तयार केलेले निकाल",
    editSearch: "← माहिती बदला / पुन्हा शोधा",
    noteLabel: "महत्त्वाची सूचना:",
    noteText: "अर्ज करण्यापूर्वी अधिकृत संकेतस्थळावर जाऊन तुमची पात्रता नक्की तपासा.",
    emptyTitle: "कोणतीही थेट योजना आढळली नाही",
    emptyDesc: "दिलेल्या वयोमर्यादा किंवा व्यवसायाच्या अटींनुसार सध्या कोणतीही योजना जुळत नाही. कृपया वय किंवा उत्पन्न तपासून पुन्हा प्रयत्न करा.",
    emptyBtn: "माहिती बदलून पुन्हा शोधा",
    centralBadge: "केंद्र सरकारची योजना",
    eligibleLabel: "पात्रतेचे कारण:",
    benefitLabel: "मिळणारा लाभ:",
    docsLabel: "आवश्यक कागदपत्रे:",
    nextStepLabel: "पुढील पायरी:",
    portalBtn: "अधिकृत पोर्टल",
    footerTitle: "सरकारी सहाय्यक — भारतीय नागरिकांसाठी योजना शोधक",
    footerDisclaimer: "अस्वीकरण: हे पोर्टल नागरिकांना शासकीय योजना शोधण्यात मदत करण्यासाठी सर्वम एआय द्वारे समर्थित माहितीपर साधन आहे. ही कोणतीही अधिकृत शासकीय संस्था नाही आणि कायदेशीर सल्ला देत नाही. अर्ज करण्यापूर्वी संबंधित अधिकृत संकेतस्थळावर (.gov.in) माहिती नक्की पडताळून पहा.",
  },
  Hindi: {
    headerSubtitle: "सरकारी योजनाओं की आसान और सीधी जानकारी",
    heroBadge: "गिग वर्कर्स, किसानों और आम नागरिकों के लिए",
    heroTitle: "उन केंद्रीय सरकारी योजनाओं को खोजें जिनके आप पात्र हैं",
    heroDesc: "5 आसान सवालों के जवाब दें और अपनी पसंदीदा भाषा में मिलने वाले लाभ, आवश्यक दस्तावेज़ और आधिकारिक आवेदन लिंक प्राप्त करें।",
    langLabel: "1. परिणाम की भाषा चुनें *",
    langHint: "योजना के सभी विवरण, लाभ और निर्देश सरल हिंदी में प्रस्तुत किए जाएंगे।",
    ageLabel: "2. उम्र (वर्षों में) *",
    occupationLabel: "3. पेशा / काम *",
    occupationPlaceholder: "पेशा चुनें...",
    stateLabel: "4. राज्य / केंद्रशासित प्रदेश *",
    statePlaceholder: "अपना राज्य चुनें...",
    incomeLabel: "5. वार्षिक पारिवारिक आय *",
    incomePlaceholder: "आय सीमा चुनें...",
    genderLabel: "लिंग (वैकल्पिक)",
    genderPlaceholder: "बताना नहीं चाहते",
    submitBtn: "🔍 मेरी योजनाएं खोजें",
    matchingText: "सर्वम एआई द्वारा योजनाएं खोजी जा रही हैं...",
    resultsTitle: "पात्र योजनाएं",
    resultsSub: "आपकी प्रोफ़ाइल के अनुसार हिंदी में परिणाम",
    editSearch: "← प्रोफ़ाइल बदलें / फिर से खोजें",
    noteLabel: "महत्वपूर्ण नोट:",
    noteText: "आवेदन करने से पहले आधिकारिक वेबसाइट पर अपनी पात्रता की पुष्टि अवश्य करें।",
    emptyTitle: "कोई सीधी योजना नहीं मिली",
    emptyDesc: "दर्ज की गई उम्र या काम के अनुसार 8 केंद्रीय योजनाओं में से कोई योजना मेल नहीं खाती। कृपया विवरण बदलकर पुनः प्रयास करें।",
    emptyBtn: "विवरण बदलकर पुनः खोजें",
    centralBadge: "केंद्र सरकार की योजना",
    eligibleLabel: "पात्रता का कारण:",
    benefitLabel: "मिलने वाला लाभ:",
    docsLabel: "आवश्यक दस्तावेज़:",
    nextStepLabel: "अगला कदम:",
    portalBtn: "आधिकारिक पोर्टल",
    footerTitle: "सरकारी सहायक — भारतीय नागरिकों के लिए आसान योजना खोजक",
    footerDisclaimer: "अस्वीकरण: यह एप्लिकेशन नागरिकों को सार्वजनिक कल्याणकारी योजनाओं की खोज करने में मदद करने के लिए सर्वम एआई द्वारा संचालित एक सूचनात्मक उपकरण है। यह कोई आधिकारिक सरकारी सेवा नहीं है। आवेदन करने से पहले संबंधित आधिकारिक पोर्टल (.gov.in) पर शर्तों की पुष्टि अवश्य करें।",
  },
  Tamil: {
    headerSubtitle: "அரசு திட்டங்களின் எளிய நேரடி தகவல்",
    heroBadge: "கிக் தொழிலாளர்கள், விவசாயிகள் மற்றும் பொதுமக்களுக்கு",
    heroTitle: "நீங்கள் தகுதியுடைய மத்திய அரசு நலத்திட்டங்களைக் கண்டறியவும்",
    heroDesc: "5 எளிய கேள்விகளுக்குப் பதிலளித்து, உங்கள் தாய்மொழியில் உதவித்தொகை, தேவையான ஆவணங்கள் மற்றும் அதிகாரப்பூர்வ விண்ணப்ப இணைப்புகளைப் பெறுங்கள்.",
    langLabel: "1. முடிவுகளின் மொழியைத் தேர்ந்தெடுக்கவும் *",
    langHint: "அனைத்து திட்ட விவரங்களும் எளிய தமிழில் வழங்கப்படும்.",
    ageLabel: "2. வயது (ஆண்டுகளில்) *",
    occupationLabel: "3. தொழில் / வேலை *",
    occupationPlaceholder: "தொழிலைத் தேர்ந்தெடுக்கவும்...",
    stateLabel: "4. மாநிலம் / யூனியன் பிரதேசம் *",
    statePlaceholder: "உங்கள் மாநிலத்தைத் தேர்ந்தெடுக்கவும்...",
    incomeLabel: "5. ஆண்டு குடும்ப வருமானம் *",
    incomePlaceholder: "வருமான வரம்பைத் தேர்ந்தெடுக்கவும்...",
    genderLabel: "பாலினம் (விருப்பத்தேர்வு)",
    genderPlaceholder: "கூற விரும்பவில்லை",
    submitBtn: "🔍 எனது திட்டங்களைக் கண்டறியவும்",
    matchingText: "சர்வம் ஏஐ மூலம் திட்டங்கள் தேடப்படுகின்றன...",
    resultsTitle: "பொருத்தமான திட்டங்கள்",
    resultsSub: "உங்கள் சுயவிவரத்திற்கேற்ப தமிழில் வடிவமைக்கப்பட்ட முடிவுகள்",
    editSearch: "← சுயவிவரத்தை மாற்றி மீண்டும் தேடவும்",
    noteLabel: "முக்கிய குறிப்பு:",
    noteText: "விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ இணையதளத்தில் உங்கள் தகுதியைச் சரிபார்க்கவும்.",
    emptyTitle: "பொருத்தமான திட்டங்கள் எதுவும் கிடைக்கவில்லை",
    emptyDesc: "உள்ளிடப்பட்ட வயது அல்லது தகுதிகளின் அடிப்படையில் தற்போது எந்த திட்டமும் பொருந்தவில்லை. விவரங்களை மாற்றி மீண்டும் முயற்சிக்கவும்.",
    emptyBtn: "வேறு விவரங்களுடன் முயற்சிக்கவும்",
    centralBadge: "மத்திய அரசு திட்டம்",
    eligibleLabel: "தகுதி காரணம்:",
    benefitLabel: "கிடைக்கும் பலன்:",
    docsLabel: "தேவையான ஆவணங்கள்:",
    nextStepLabel: "அடுத்த படி:",
    portalBtn: "அதிகாரப்பூர்வ தளம்",
    footerTitle: "சர்க்காரி சஹாயக் — இந்திய குடிமக்களுக்கான எளிய திட்ட வழிகாட்டி",
    footerDisclaimer: "பொறுப்புத் துறப்பு: இது அரசு நலத்திட்டங்களைக் கண்டறிய உதவும் தகவல் நோக்கிலான கருவியாகும். விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ (.gov.in) இணையதளத்தில் தகவல்களைச் சரிபார்க்கவும்.",
  },
  Telugu: {
    headerSubtitle: "ప్రభుత్వ పథకాల సులభమైన ప్రత్యక్ష సమాచారం",
    heroBadge: "గిగ్ కార్మికులు, రైతులు మరియు సాధారణ పౌరుల కోసం",
    heroTitle: "మీకు అర్హత ఉన్న కేంద్ర ప్రభుత్వ సంక్షేమ పథకాలను కనుగొనండి",
    heroDesc: "5 సులభమైన ప్రశ్నలకు సమాధానమిచ్చి మీ భాషలోనే ప్రయోజనాలు, అవసరమైన పత్రాలు మరియు అధికారిక దరఖాస్తు లింకులను పొందండి.",
    langLabel: "1. ఫలితాల భాషను ఎంచుకోండి *",
    langHint: "అన్ని పథకాల వివరాలు సరళమైన తెలుగులో అందించబడతాయి.",
    ageLabel: "2. వయస్సు (సంవత్సరాలలో) *",
    occupationLabel: "3. వృత్తి / పని *",
    occupationPlaceholder: "వృత్తిని ఎంచుకోండి...",
    stateLabel: "4. రాష్ట్రం / కేంద్రపాలిత ప్రాంతం *",
    statePlaceholder: "రాష్ట్రాన్ని ఎంచుకోండి...",
    incomeLabel: "5. వార్షిక కుటుంబ ఆదాయం *",
    incomePlaceholder: "ఆదాయ పరిధిని ఎంచుకోండి...",
    genderLabel: "లింగం (ఐచ్ఛికం)",
    genderPlaceholder: "చెప్పడానికి ఇష్టపడటం లేదు",
    submitBtn: "🔍 నా పథకాలను కనుగొనండి",
    matchingText: "సర్వం AI ద్వారా పథకాలు సరిపోల్చబడుతున్నాయి...",
    resultsTitle: "అర్హత ఉన్న పథకాలు",
    resultsSub: "మీ వివరాల ఆధారంగా తెలుగులో ఫలితాలు",
    editSearch: "← వివరాలు మార్చి మళ్ళీ వెతకండి",
    noteLabel: "ముఖ్య గమనిక:",
    noteText: "దరఖాస్తు చేయడానికి ముందు అధికారిక వెబ్‌సైట్‌లో అర్హతను ధృవీకరించుకోండి.",
    emptyTitle: "ఎలాంటి పథకాలు సరిపోలలేదు",
    emptyDesc: "నమోదు చేసిన వయస్సు లేదా వృత్తి వివరాలకు ప్రస్తుత 8 పథకాలలో ఏవీ సరిపోలలేదు. వివరాలు మార్చి మళ్ళీ ప్రయత్నించండి.",
    emptyBtn: "మరోసారి ప్రయత్నించండి",
    centralBadge: "కేంద్ర ప్రభుత్వ పథకం",
    eligibleLabel: "అర్హత కారణం:",
    benefitLabel: "లభించే ప్రయోజనం:",
    docsLabel: "కావలసిన పత్రాలు:",
    nextStepLabel: "తదుపరి దశ:",
    portalBtn: "అధికారిక పోర్టల్",
    footerTitle: "సర్కారీ సహాయక్ — పౌరుల సంక్షేమ పథకాల మార్గదర్శి",
    footerDisclaimer: "గమనిక: ఇది సమాచార ప్రయోజనాల కోసం మాత్రమే రూపొందించబడిన సాధనం. దరఖాస్తు చేయడానికి ముందు అధికారిక (.gov.in) వెబ్‌సైట్‌లో వివరాలను పరిశీలించండి.",
  },
  Bengali: {
    headerSubtitle: "সরকারি প্রকল্পের সহজ ও সরাসরি তথ্য",
    heroBadge: "গিগ কর্মী, কৃষক এবং সাধারণ নাগরিকদের জন্য",
    heroTitle: "আপনার উপযুক্ত কেন্দ্রীয় সরকারি কল্যাণমূলক প্রকল্প খুঁজুন",
    heroDesc: "৫টি সহজ প্রশ্নের উত্তর দিন এবং আপনার ভাষায় সুবিধা, প্রয়োজনীয় নথিপত্র ও আবেদন লিঙ্ক জানুন।",
    langLabel: "১. ফলাফল দেখার ভাষা নির্বাচন করুন *",
    langHint: "সমস্ত তথ্য ও নথিপত্রের তালিকা বাংলায় দেওয়া হবে।",
    ageLabel: "২. বয়স (বছরে) *",
    occupationLabel: "৩. পেশা / কাজ *",
    occupationPlaceholder: "পেশা নির্বাচন করুন...",
    stateLabel: "৪. রাজ্য / কেন্দ্রশাসিত অঞ্চল *",
    statePlaceholder: "রাজ্য নির্বাচন করুন...",
    incomeLabel: "৫. বার্ষিক পারিবারিক আয় *",
    incomePlaceholder: "আয়ের পরিসীমা নির্বাচন করুন...",
    genderLabel: "লিঙ্গ (ঐচ্ছিক)",
    genderPlaceholder: "বলতে চাই না",
    submitBtn: "🔍 আমার প্রকল্প খুঁজুন",
    matchingText: "সর্বম এআই দ্বারা প্রকল্প খোঁজা হচ্ছে...",
    resultsTitle: "যোগ্য প্রকল্পসমূহ",
    resultsSub: "আপনার তথ্যের ভিত্তিতে বাংলায় তৈরি তালিকা",
    editSearch: "← তথ্য পরিবর্তন করুন / পুনরায় খুঁজুন",
    noteLabel: "জরুরি তথ্য:",
    noteText: "আবেদন করার পূর্বে অফিসিয়াল পোর্টালে যোগ্যতা যাচাই করুন।",
    emptyTitle: "কোনো সরাসরি প্রকল্প পাওয়া যায়নি",
    emptyDesc: "প্রদত্ত বয়সের বা পেশার তথ্যের সাথে বর্তমান প্রকল্পগুলি মেলেনি। অন্য বিবরণ দিয়ে পুনরায় চেষ্টা করুন।",
    emptyBtn: "পুনরায় চেষ্টা করুন",
    centralBadge: "কেন্দ্রীয় সরকারি প্রকল্প",
    eligibleLabel: "যোগ্যতার কারণ:",
    benefitLabel: "প্রাপ্য সুবিধা:",
    docsLabel: "প্রয়োজনীয় নথিপত্র:",
    nextStepLabel: "পরবর্তী পদক্ষেপ:",
    portalBtn: "অফিসিয়াল পোর্টাল",
    footerTitle: "সরকারি সহায়ক — ভারতীয় নাগরিকদের জন্য সহজ প্রকল্প নির্দেশিকা",
    footerDisclaimer: "দাবিত্যাগ: এটি একটি তথ্যভিত্তিক প্ল্যাটফর্ম। আবেদন করার আগে সরকারি ওয়েবসাইটে (.gov.in) তথ্য যাচাই করুন।",
  },
  Kannada: {
    headerSubtitle: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಸುಲಭ ಮಾಹಿತಿ",
    heroBadge: "ಗಿಗ್ ಕಾರ್ಮಿಕರು, ರೈತರು ಮತ್ತು ಸಾರ್ವಜನಿಕರಿಗಾಗಿ",
    heroTitle: "ನೀವು ಅರ್ಹರಾಗಿರುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
    heroDesc: "೫ ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ ನಿಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಅಧಿಕೃತ ಅರ್ಜಿ ಲಿಂಕ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ.",
    langLabel: "೧. ಫಲಿತಾಂಶದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ *",
    langHint: "ಎಲ್ಲಾ ಯೋಜನೆಗಳ ವಿವರಗಳು ಸರಳ ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿರುತ್ತವೆ.",
    ageLabel: "೨. ವಯಸ್ಸು (ವರ್ಷಗಳಲ್ಲಿ) *",
    occupationLabel: "೩. ವೃತ್ತಿ / ಉದ್ಯೋಗ *",
    occupationPlaceholder: "ವೃತ್ತಿ ಆಯ್ಕೆಮಾಡಿ...",
    stateLabel: "೪. ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ *",
    statePlaceholder: "ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ...",
    incomeLabel: "೫. ವಾರ್ಷಿಕ ಕುಟುಂಬದ ಆದಾಯ *",
    incomePlaceholder: "ಆದಾಯ ಮಿತಿ ಆಯ್ಕೆಮಾಡಿ...",
    genderLabel: "ಲಿಂಗ (ಐಚ್ಛಿಕ)",
    genderPlaceholder: "ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ",
    submitBtn: "🔍 ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
    matchingText: "ಸರ್ವಮ್ ಎಐ ಮೂಲಕ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    resultsTitle: "ಹೊಂದಾಣಿಕೆಯಾಗುವ ಯೋಜನೆಗಳು",
    resultsSub: "ನಿಮ್ಮ ವಿವರಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಫಲಿತಾಂಶಗಳು",
    editSearch: "← ಮಾಹಿತಿ ಬದಲಿಸಿ / ಮತ್ತೆ ಹುಡುಕಿ",
    noteLabel: "ಪ್ರಮುಖ ಸೂಚನೆ:",
    noteText: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    emptyTitle: "ಯಾವುದೇ ಯೋಜನೆಗಳು ಹೊಂದಾಣಿಕೆಯಾಗಿಲ್ಲ",
    emptyDesc: "ನಮೂದಿಸಿದ ವಯಸ್ಸು ಅಥವಾ ವೃತ್ತಿಯ ಆಧಾರದ ಮೇಲೆ ಪ್ರಸ್ತುತ ಯಾವುದೇ ಯೋಜನೆಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    emptyBtn: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    centralBadge: "ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಯೋಜನೆ",
    eligibleLabel: "ಅರ್ಹತೆಯ ಕಾರಣ:",
    benefitLabel: "ದೊರೆಯುವ ಪ್ರಯೋಜನ:",
    docsLabel: "ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು:",
    nextStepLabel: "ಮುಂದಿನ ಹಂತ:",
    portalBtn: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
    footerTitle: "ಸರ್ಕಾರಿ ಸಹಾಯಕ — ನಾಗರಿಕರಿಗಾಗಿ ಯೋಜನೆಗಳ ಮಾರ್ಗದರ್ಶಿ",
    footerDisclaimer: "ಸೂಚನೆ: ಇದು ಕೇವಲ ಮಾಹಿತಿ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ (.gov.in) ಪರಿಶೀಲಿಸಿ.",
  },
  Gujarati: {
    headerSubtitle: "સરકારી યોજનાઓની સરળ અને સીધી માહિતી",
    heroBadge: "ગિગ વર્કર્સ, ખેડૂતો અને સામાન્ય નાગરિકો માટે",
    heroTitle: "તમે પાત્ર છો તેવી કેન્દ્ર સરકારની કલ્યાણકારી યોજનાઓ શોધો",
    heroDesc: "૫ સરળ પ્રશ્નોના જવાબ આપો અને તમારી પસંદગીની ભાષામાં લાભ, જરૂરી દસ્તાવેજો અને સત્તાવાર અરજી લિંક મેળવો.",
    langLabel: "૧. પરિણામની ભાષા પસંદ કરો *",
    langHint: "યોજનાઓની તમામ વિગતો સરળ ગુજરાતીમાં રજૂ કરવામાં આવશે.",
    ageLabel: "૨. ઉંમર (વર્ષમાં) *",
    occupationLabel: "૩. વ્યવસાય / કામ *",
    occupationPlaceholder: "વ્યવસાય પસંદ કરો...",
    stateLabel: "૪. રાજ્ય / કેન્દ્રશાસિત પ્રદેશ *",
    statePlaceholder: "રાજ્ય પસંદ કરો...",
    incomeLabel: "૫. વાર્ષિક પારિવારિક આવક *",
    incomePlaceholder: "આવક મર્યાદા પસંદ કરો...",
    genderLabel: "જાતિ (વૈકલ્પિક)",
    genderPlaceholder: "જણાવવા માંગતા નથી",
    submitBtn: "🔍 મારી યોજનાઓ શોધો",
    matchingText: "સર્વમ AI દ્વારા યોજનાઓ શોધાઈ રહી છે...",
    resultsTitle: "પાત્ર યોજનાઓ",
    resultsSub: "તમારી પ્રોફાઇલ મુજબ ગુજરાતીમાં પરિણામો",
    editSearch: "← વિગતો બદલો / ફરીથી શોધો",
    noteLabel: "મહત્વપૂર્ણ નોંધ:",
    noteText: "અરજી કરતા પહેલા સત્તાવાર વેબસાઇટ પર પાત્રતા ચકાસી લો.",
    emptyTitle: "કોઈ સીધી યોજના મળી નથી",
    emptyDesc: "દાખલ કરેલી ઉંમર કે કામ મુજબ હાલમાં કોઈ યોજના બંધબેસતી નથી. વિગતો બદલીને ફરી પ્રયાસ કરો.",
    emptyBtn: "ફરીથી પ્રયાસ કરો",
    centralBadge: "કેન્દ્ર સરકારની યોજના",
    eligibleLabel: "પાત્રતાનું કારણ:",
    benefitLabel: "મળવાપાત્ર લાભ:",
    docsLabel: "જરૂરી દસ્તાવેજો:",
    nextStepLabel: "આગળનું પગલું:",
    portalBtn: "સત્તાવાર પોર્ટલ",
    footerTitle: "સરકારી સહાયક — નાગરિકો માટે યોજના શોધક",
    footerDisclaimer: "અસ્વીકરણ: આ એક માહિતીપ્રદ સાધન છે. અરજી કરતા પહેલા સત્તાવાર સરકારી પોર્ટલ (.gov.in) પર શરતો ચકાસો.",
  },
};

const OCCUPATIONS = [
  "Gig/delivery worker",
  "Farmer",
  "Daily wage labourer",
  "Street vendor",
  "Student",
  "Homemaker",
  "Salaried",
  "Other",
];

const INCOME_RANGES = [
  "Up to ₹1,50,000 (Low Income / BPL)",
  "₹1,50,000 - ₹3,00,000",
  "₹3,00,000 - ₹5,00,000",
  "Above ₹5,00,000",
];

const LANGUAGES = [
  { label: "English", value: "English" },
  { label: "Marathi (मराठी)", value: "Marathi" },
  { label: "Hindi (हिंदी)", value: "Hindi" },
  { label: "Tamil (தமிழ்)", value: "Tamil" },
  { label: "Telugu (తెలుగు)", value: "Telugu" },
  { label: "Bengali (বাংলা)", value: "Bengali" },
  { label: "Kannada (ಕನ್ನಡ)", value: "Kannada" },
  { label: "Gujarati (ગુજરાતી)", value: "Gujarati" },
];

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi (NCT)",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export default function HomePage() {
  const [age, setAge] = useState<string>("");
  const [occupation, setOccupation] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [income, setIncome] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [language, setLanguage] = useState<string>("Marathi");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<MatchedScheme[] | null>(null);
  const [submittedLang, setSubmittedLang] = useState<string>("Marathi");

  // Get active UI translation strings (fallback to English if not found)
  const t: UiStrings = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.English;
  const resultT: UiStrings = UI_TRANSLATIONS[submittedLang] || UI_TRANSLATIONS.English;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);
    setLoading(true);

    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          age: Number(age),
          occupation,
          state,
          income,
          gender: gender || "Not specified",
          language,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to find schemes. Please try again.");
      }

      setResults(data.schemes || []);
      setSubmittedLang(language);

      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message || "An unexpected error occurred. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-700 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white text-orange-600 flex items-center justify-center font-bold text-2xl shadow">
              🏛️
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Sarkari Sahayak
              </h1>
              <p className="text-xs sm:text-sm text-orange-100 font-medium">
                {t.headerSubtitle}
              </p>
            </div>
          </div>
          <div className="bg-white/15 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide backdrop-blur-sm border border-white/20">
            Powered by Sarvam AI 🇮🇳
          </div>
        </div>
      </header>

      {/* Hero Headline */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-8 sm:py-10 text-center">
          <span className="inline-block bg-orange-100 text-orange-800 text-xs sm:text-sm font-bold px-3 py-1 rounded-full mb-3">
            {t.heroBadge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            {t.heroTitle}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            {t.heroDesc}
          </p>
        </div>
      </section>

      {/* Main Content Form */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Preferred Language */}
            <div className="bg-orange-50/70 p-4 rounded-xl border border-orange-200">
              <label
                htmlFor="language"
                className="block text-base font-bold text-orange-950 mb-1"
              >
                {t.langLabel}
              </label>
              <p className="text-xs sm:text-sm text-orange-800 mb-2">
                {t.langHint}
              </p>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                required
                className="w-full text-base sm:text-lg p-3 bg-white border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Age */}
              <div>
                <label
                  htmlFor="age"
                  className="block text-base font-semibold text-slate-900 mb-1"
                >
                  {t.ageLabel}
                </label>
                <input
                  type="number"
                  id="age"
                  min="16"
                  max="100"
                  required
                  placeholder="e.g. 16"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full text-base sm:text-lg p-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              {/* Occupation */}
              <div>
                <label
                  htmlFor="occupation"
                  className="block text-base font-semibold text-slate-900 mb-1"
                >
                  {t.occupationLabel}
                </label>
                <select
                  id="occupation"
                  required
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="w-full text-base sm:text-lg p-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none bg-white"
                >
                  <option value="" disabled>
                    {t.occupationPlaceholder}
                  </option>
                  {OCCUPATIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>

              {/* State */}
              <div>
                <label
                  htmlFor="state"
                  className="block text-base font-semibold text-slate-900 mb-1"
                >
                  {t.stateLabel}
                </label>
                <select
                  id="state"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full text-base sm:text-lg p-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none bg-white"
                >
                  <option value="" disabled>
                    {t.statePlaceholder}
                  </option>
                  {STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Annual Household Income */}
              <div>
                <label
                  htmlFor="income"
                  className="block text-base font-semibold text-slate-900 mb-1"
                >
                  {t.incomeLabel}
                </label>
                <select
                  id="income"
                  required
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="w-full text-base sm:text-lg p-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none bg-white"
                >
                  <option value="" disabled>
                    {t.incomePlaceholder}
                  </option>
                  {INCOME_RANGES.map((inc) => (
                    <option key={inc} value={inc}>
                      {inc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Gender (Optional) */}
            <div>
              <label
                htmlFor="gender"
                className="block text-base font-semibold text-slate-900 mb-1"
              >
                {t.genderLabel}
              </label>
              <select
                id="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full text-base sm:text-lg p-3 border-2 border-slate-300 rounded-lg focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none bg-white"
              >
                <option value="">{t.genderPlaceholder}</option>
                <option value="Male">Male / पुरुष</option>
                <option value="Female">Female / महिला / स्त्री</option>
                <option value="Transgender">Transgender</option>
              </select>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg text-red-800 text-sm sm:text-base">
                <p className="font-bold">Error finding schemes</p>
                <p>{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white font-extrabold text-lg sm:text-xl rounded-xl shadow-lg hover:shadow-xl transition-all duration-150 disabled:opacity-60 flex items-center justify-center gap-3 cursor-pointer"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-6 w-6 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    <span>{t.matchingText}</span>
                  </>
                ) : (
                  <>
                    <span>{t.submitBtn}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        {results !== null && (
          <section id="results-section" className="mt-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {resultT.resultsTitle} ({results.length})
                </h3>
                <p className="text-sm text-slate-600">
                  {resultT.resultsSub}
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="text-sm font-semibold text-blue-700 hover:text-blue-900 underline self-start sm:self-auto cursor-pointer"
              >
                {resultT.editSearch}
              </button>
            </div>

            {/* Important Notice */}
            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg text-amber-900 text-sm">
              <p className="font-bold flex items-center gap-1.5">
                <span>⚠️</span> {resultT.noteLabel}
              </p>
              <p>{resultT.noteText}</p>
            </div>

            {/* Empty State */}
            {results.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">📋</div>
                <h4 className="text-xl font-bold text-slate-900">
                  {resultT.emptyTitle}
                </h4>
                <p className="mt-2 text-slate-600 max-w-md mx-auto">
                  {resultT.emptyDesc}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 inline-block px-5 py-2.5 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 cursor-pointer"
                >
                  {resultT.emptyBtn}
                </button>
              </div>
            ) : (
              /* Scheme Cards List */
              <div className="space-y-6">
                {results.map((scheme, idx) => (
                  <div
                    key={scheme.scheme_id || idx}
                    className="bg-white border-2 border-slate-200 hover:border-orange-300 rounded-2xl shadow-sm hover:shadow-md transition-all p-6 sm:p-7"
                  >
                    {/* Card Title Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <span className="inline-block px-2.5 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-md mb-2">
                          {resultT.centralBadge}
                        </span>
                        <h4 className="text-xl sm:text-2xl font-bold text-slate-900">
                          {scheme.name}
                        </h4>
                      </div>
                    </div>

                    {/* Eligibility Reason */}
                    <div className="mt-4 bg-emerald-50/80 border border-emerald-200 rounded-xl p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1">
                        {resultT.eligibleLabel}
                      </p>
                      <p className="text-base sm:text-lg text-emerald-950 font-medium">
                        {scheme.eligible_reason}
                      </p>
                    </div>

                    {/* Benefit Summary */}
                    <div className="mt-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {resultT.benefitLabel}
                      </p>
                      <p className="text-base sm:text-lg text-slate-800 font-semibold">
                        {scheme.benefit_summary}
                      </p>
                    </div>

                    {/* Documents Needed */}
                    <div className="mt-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        {resultT.docsLabel}
                      </p>
                      <ul className="space-y-2">
                        {scheme.documents.map((doc, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-center gap-2 text-sm sm:text-base text-slate-700"
                          >
                            <span className="text-emerald-600 font-bold">✓</span>
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Next Step & Portal Link */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-sm text-slate-600 flex-1">
                        <strong className="text-slate-900 block text-xs uppercase tracking-wider mb-0.5">
                          {resultT.nextStepLabel}
                        </strong>
                        <span>{scheme.next_step}</span>
                      </div>
                      <a
                        href={scheme.official_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm sm:text-base rounded-xl transition-colors shadow-sm shrink-0"
                      >
                        <span>{resultT.portalBtn}</span>
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-8 px-4 mt-12 text-center text-xs sm:text-sm">
        <div className="max-w-3xl mx-auto space-y-3">
          <p className="font-semibold text-slate-300">
            {t.footerTitle}
          </p>
          <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
            {t.footerDisclaimer}
          </p>
        </div>
      </footer>
    </div>
  );
}
