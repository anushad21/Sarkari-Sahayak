"use client";

import { useState } from "react";
import Link from "next/link";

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
}

const UI_TRANSLATIONS: Record<string, UiStrings> = {
  English: {
    heroBadge: "For Gig Workers, Farmers & Everyday Citizens",
    heroTitle: "Find Central Government Welfare Schemes You Qualify For",
    heroDesc:
      "Answer 5 simple questions to get your personalized benefits, required documents, and official application links in your preferred language.",
    langLabel: "1. Select Result Language / भाषा निवडा / भाषा चुनें *",
    langHint:
      "All scheme explanations, benefits, and instructions will be presented in this language.",
    ageLabel: "2. Age (in years) *",
    occupationLabel: "3. Occupation / Work *",
    occupationPlaceholder: "Select occupation...",
    stateLabel: "4. State / UT *",
    statePlaceholder: "Select your state...",
    incomeLabel: "5. Annual Household Income *",
    incomePlaceholder: "Select income range...",
    genderLabel: "Gender (Optional)",
    genderPlaceholder: "Prefer not to say",
    submitBtn: "Find My Schemes",
    matchingText: "Matching schemes...",
    resultsTitle: "Matched Schemes",
    resultsSub: "Results tailored in English for your profile",
    editSearch: "← Edit profile / search again",
    noteLabel: "Important:",
    noteText: "Check the official site to confirm eligibility before applying.",
    emptyTitle: "No Direct Scheme Matches Found",
    emptyDesc:
      "Based on the entered criteria (e.g. age or occupation requirements), none of the 8 central schemes currently fit. Adjust your details to search again.",
    emptyBtn: "Try Different Details",
    centralBadge: "Central Government Scheme",
    eligibleLabel: "Why you are eligible:",
    benefitLabel: "Benefit you receive:",
    docsLabel: "Documents needed:",
    nextStepLabel: "Next step:",
    portalBtn: "Official Portal",
  },
  Marathi: {
    heroBadge: "गिग कामगार, शेतकरी आणि सर्वसामान्य नागरिकांसाठी",
    heroTitle: "तुम्ही पात्र असलेल्या केंद्र सरकारच्या कल्याणकारी योजना शोधा",
    heroDesc:
      "५ सोप्या प्रश्नांची उत्तरे द्या आणि तुमच्या पसंतीच्या मराठी भाषेत मिळणारे लाभ, आवश्यक कागदपत्रे आणि अधिकृत अर्ज लिंक मिळवा.",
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
    submitBtn: "माझ्या योजना शोधा",
    matchingText: "योजना शोधत आहे...",
    resultsTitle: "पात्र योजना",
    resultsSub: "तुमच्या माहितीनुसार मराठीत तयार केलेले निकाल",
    editSearch: "← माहिती बदला / पुन्हा शोधा",
    noteLabel: "महत्त्वाची सूचना:",
    noteText: "अर्ज करण्यापूर्वी अधिकृत संकेतस्थळावर जाऊन तुमची पात्रता नक्की तपासा.",
    emptyTitle: "कोणतीही थेट योजना आढळली नाही",
    emptyDesc:
      "दिलेल्या वयोमर्यादा किंवा व्यवसायाच्या अटींनुसार सध्या कोणतीही योजना जुळत नाही. कृपया वय किंवा उत्पन्न तपासून पुन्हा प्रयत्न करा.",
    emptyBtn: "माहिती बदलून पुन्हा शोधा",
    centralBadge: "केंद्र सरकारची योजना",
    eligibleLabel: "पात्रतेचे कारण:",
    benefitLabel: "मिळणारा लाभ:",
    docsLabel: "आवश्यक कागदपत्रे:",
    nextStepLabel: "पुढील पायरी:",
    portalBtn: "अधिकृत पोर्टल",
  },
  Hindi: {
    heroBadge: "गिग वर्कर्स, किसानों और आम नागरिकों के लिए",
    heroTitle: "उन केंद्रीय सरकारी योजनाओं को खोजें जिनके आप पात्र हैं",
    heroDesc:
      "5 आसान सवालों के जवाब दें और अपनी पसंदीदा भाषा में मिलने वाले लाभ, आवश्यक दस्तावेज़ और आधिकारिक आवेदन लिंक प्राप्त करें।",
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
    submitBtn: "मेरी योजनाएं खोजें",
    matchingText: "योजनाएं खोजी जा रही हैं...",
    resultsTitle: "पात्र योजनाएं",
    resultsSub: "आपकी प्रोफ़ाइल के अनुसार हिंदी में परिणाम",
    editSearch: "← प्रोफ़ाइल बदलें / फिर से खोजें",
    noteLabel: "महत्वपूर्ण नोट:",
    noteText: "आवेदन करने से पहले आधिकारिक वेबसाइट पर अपनी पात्रता की पुष्टि अवश्य करें।",
    emptyTitle: "कोई सीधी योजना नहीं मिली",
    emptyDesc:
      "दर्ज की गई उम्र या काम के अनुसार 8 केंद्रीय योजनाओं में से कोई योजना मेल नहीं खाती। कृपया विवरण बदलकर पुनः प्रयास करें।",
    emptyBtn: "विवरण बदलकर पुनः खोजें",
    centralBadge: "केंद्र सरकार की योजना",
    eligibleLabel: "पात्रता का कारण:",
    benefitLabel: "मिलने वाला लाभ:",
    docsLabel: "आवश्यक दस्तावेज़:",
    nextStepLabel: "अगला कदम:",
    portalBtn: "आधिकारिक पोर्टल",
  },
  Tamil: {
    heroBadge: "கிக் தொழிலாளர்கள், விவசாயிகள் மற்றும் பொதுமக்களுக்கு",
    heroTitle: "நீங்கள் தகுதியுடைய மத்திய அரசு நலத்திட்டங்களைக் கண்டறியவும்",
    heroDesc:
      "5 எளிய கேள்விகளுக்குப் பதிலளித்து, உங்கள் தாய்மொழியில் உதவித்தொகை, தேவையான ஆவணங்கள் மற்றும் அதிகாரப்பூர்வ விண்ணப்ப இணைப்புகளைப் பெறுங்கள்.",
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
    submitBtn: "எனது திட்டங்களைக் கண்டறியவும்",
    matchingText: "திட்டங்கள் தேடப்படுகின்றன...",
    resultsTitle: "பொருத்தமான திட்டங்கள்",
    resultsSub: "உங்கள் சுயவிவரத்திற்கேற்ப தமிழில் வடிவமைக்கப்பட்ட முடிவுகள்",
    editSearch: "← சுயவிவரத்தை மாற்றி மீண்டும் தேடவும்",
    noteLabel: "முக்கிய குறிப்பு:",
    noteText: "விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ இணையதளத்தில் உங்கள் தகுதியைச் சரிபார்க்கவும்.",
    emptyTitle: "பொருத்தமான திட்டங்கள் எதுவும் கிடைக்கவில்லை",
    emptyDesc:
      "உள்ளிடப்பட்ட வயது அல்லது தகுதிகளின் அடிப்படையில் தற்போது எந்த திட்டமும் பொருந்தவில்லை. விவரங்களை மாற்றி மீண்டும் முயற்சிக்கவும்.",
    emptyBtn: "வேறு விவரங்களுடன் முயற்சிக்கவும்",
    centralBadge: "மத்திய அரசு திட்டம்",
    eligibleLabel: "தகுதி காரணம்:",
    benefitLabel: "கிடைக்கும் பலன்:",
    docsLabel: "தேவையான ஆவணங்கள்:",
    nextStepLabel: "அடுத்த படி:",
    portalBtn: "அதிகாரப்பூர்வ தளம்",
  },
  Telugu: {
    heroBadge: "గిగ్ కార్మికులు, రైతులు మరియు సాధారణ పౌరుల కోసం",
    heroTitle: "మీకు అర్హత ఉన్న కేంద్ర ప్రభుత్వ సంక్షేమ పథకాలను కనుగొనండి",
    heroDesc:
      "5 సులభమైన ప్రశ్నలకు సమాధానమిచ్చి మీ భాషలోనే ప్రయోజనాలు, అవసరమైన పత్రాలు మరియు అధికారిక దరఖాస్తు లింకులను పొందండి.",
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
    submitBtn: "నా పథకాలను కనుగొనండి",
    matchingText: "పథకాలు సరిపోల్చబడుతున్నాయి...",
    resultsTitle: "అర్హత ఉన్న పథకాలు",
    resultsSub: "మీ వివరాల ఆధారంగా తెలుగులో ఫలితాలు",
    editSearch: "← వివరాలు మార్చి మళ్ళీ వెతకండి",
    noteLabel: "ముఖ్య గమనిక:",
    noteText: "దరఖాస్తు చేయడానికి ముందు అధికారిక వెబ్‌సైట్‌లో అర్హతను ధృవీకరించుకోండి.",
    emptyTitle: "ఎలాంటి పథకాలు సరిపోలలేదు",
    emptyDesc:
      "నమోదు చేసిన వయస్సు లేదా వృత్తి వివరాలకు ప్రస్తుత 8 పథకాలలో ఏవీ సరిపోలలేదు. వివరాలు మార్చి మళ్ళీ ప్రయత్నించండి.",
    emptyBtn: "మరోసారి ప్రయత్నించండి",
    centralBadge: "కేంద్ర ప్రభుత్వ పథకం",
    eligibleLabel: "అర్హత కారణం:",
    benefitLabel: "లభించే ప్రయోజనం:",
    docsLabel: "కావలసిన పత్రాలు:",
    nextStepLabel: "తదుపరి దశ:",
    portalBtn: "అధికారిక పోర్టల్",
  },
  Bengali: {
    heroBadge: "গিগ কর্মী, কৃষক এবং সাধারণ নাগরিকদের জন্য",
    heroTitle: "আপনার উপযুক্ত কেন্দ্রীয় সরকারি কল্যাণমূলক প্রকল্প খুঁজুন",
    heroDesc:
      "৫টি সহজ প্রশ্নের উত্তর দিন এবং আপনার ভাষায় সুবিধা, প্রয়োজনীয় নথিপত্র ও আবেদন লিঙ্ক জানুন।",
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
    submitBtn: "আমার প্রকল্প খুঁজুন",
    matchingText: "প্রকল্প খোঁজা হচ্ছে...",
    resultsTitle: "যোগ্য প্রকল্পসমূহ",
    resultsSub: "আপনার তথ্যের ভিত্তিতে বাংলায় তৈরি তালিকা",
    editSearch: "← তথ্য পরিবর্তন করুন / পুনরায় খুঁজুন",
    noteLabel: "জরুরি তথ্য:",
    noteText: "আবেদন করার পূর্বে অফিসিয়াল পোর্টালে যোগ্যতা যাচাই করুন।",
    emptyTitle: "কোনো সরাসরি প্রকল্প পাওয়া যায়নি",
    emptyDesc:
      "প্রদত্ত বয়সের বা পেশার তথ্যের সাথে বর্তমান প্রকল্পগুলি মেলেনি। অন্য বিবরণ দিয়ে পুনরায় চেষ্টা করুন।",
    emptyBtn: "পুনরায় চেষ্টা করুন",
    centralBadge: "কেন্দ্রীয় সরকারি প্রকল্প",
    eligibleLabel: "যোগ্যতার কারণ:",
    benefitLabel: "প্রাপ্য সুবিধা:",
    docsLabel: "প্রয়োজনীয় নথিপত্র:",
    nextStepLabel: "পরবর্তী পদক্ষেপ:",
    portalBtn: "অফিসিয়াল পোর্টাল",
  },
  Kannada: {
    heroBadge: "ಗಿಗ್ ಕಾರ್ಮಿಕರು, ರೈತರು ಮತ್ತು ಸಾರ್ವಜನಿಕರಿಗಾಗಿ",
    heroTitle: "ನೀವು ಅರ್ಹರಾಗಿರುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
    heroDesc:
      "೫ ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ ನಿಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಅಧಿಕೃತ ಅರ್ಜಿ ಲಿಂಕ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ.",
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
    submitBtn: "ನನ್ನ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ",
    matchingText: "ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    resultsTitle: "ಹೊಂದಾಣಿಕೆಯಾಗುವ ಯೋಜನೆಗಳು",
    resultsSub: "ನಿಮ್ಮ ವಿವರಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಫಲಿತಾಂಶಗಳು",
    editSearch: "← ಮಾಹಿತಿ ಬದಲಿಸಿ / ಮತ್ತೆ ಹುಡುಕಿ",
    noteLabel: "ಪ್ರಮುಖ ಸೂಚನೆ:",
    noteText: "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    emptyTitle: "ಯಾವುದೇ ಯೋಜನೆಗಳು ಹೊಂದಾಣಿಕೆಯಾಗಿಲ್ಲ",
    emptyDesc:
      "ನಮೂದಿಸಿದ ವಯಸ್ಸು ಅಥವಾ ವೃತ್ತಿಯ ಆಧಾರದ ಮೇಲೆ ಪ್ರಸ್ತುತ ಯಾವುದೇ ಯೋಜನೆಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    emptyBtn: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    centralBadge: "ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಯೋಜನೆ",
    eligibleLabel: "ಅರ್ಹತೆಯ ಕಾರಣ:",
    benefitLabel: "ದೊರೆಯುವ ಪ್ರಯೋಜನ:",
    docsLabel: "ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು:",
    nextStepLabel: "ಮುಂದಿನ ಹಂತ:",
    portalBtn: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್",
  },
  Gujarati: {
    heroBadge: "ગિગ વર્કર્સ, ખેડૂતો અને સામાન્ય નાગરિકો માટે",
    heroTitle: "તમે પાત્ર છો તેવી કેન્દ્ર સરકારની કલ્યાણકારી યોજનાઓ શોધો",
    heroDesc:
      "૫ સરળ પ્રશ્નોના જવાબ આપો અને તમારી પસંદગીની ભાષામાં લાભ, જરૂરી દસ્તાવેજો અને સત્તાવાર અરજી લિંક મેળવો.",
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
    submitBtn: "મારી યોજનાઓ શોધો",
    matchingText: "યોજનાઓ શોધાઈ રહી છે...",
    resultsTitle: "પાત્ર યોજનાઓ",
    resultsSub: "તમારી પ્રોફાઇલ મુજબ ગુજરાતીમાં પરિણામો",
    editSearch: "← વિગતો બદલો / ફરીથી શોધો",
    noteLabel: "મહત્વપૂર્ણ નોંધ:",
    noteText: "અરજી કરતા પહેલા સત્તાવાર વેબસાઇટ પર પાત્રતા ચકાસી લો.",
    emptyTitle: "કોઈ સીધી યોજના મળી નથી",
    emptyDesc:
      "દાખલ કરેલી ઉંમર કે કામ મુજબ હાલમાં કોઈ યોજના બંધબેસતી નથી. વિગતો બદલીને ફરી પ્રયાસ કરો.",
    emptyBtn: "ફરીથી પ્રયાસ કરો",
    centralBadge: "કેન્દ્ર સરકારની યોજના",
    eligibleLabel: "પાત્રતાનું કારણ:",
    benefitLabel: "મળવાપાત્ર લાભ:",
    docsLabel: "જરૂરી દસ્તાવેજો:",
    nextStepLabel: "આગળનું પગલું:",
    portalBtn: "સત્તાવાર પોર્ટલ",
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

export default function SchemesPage() {
  const [age, setAge] = useState<string>("");
  const [occupation, setOccupation] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [income, setIncome] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [language, setLanguage] = useState<string>("English");

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<MatchedScheme[] | null>(null);
  const [submittedLang, setSubmittedLang] = useState<string>("English");

  const t: UiStrings = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.English;
  const resultT: UiStrings =
    UI_TRANSLATIONS[submittedLang] || UI_TRANSLATIONS.English;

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

      setTimeout(() => {
        document
          .getElementById("results-section")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (err: unknown) {
      const error = err as Error;
      setError(
        error.message || "An unexpected error occurred. Please check your connection."
      );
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
    <main className="max-w-4xl mx-auto w-full px-4 py-8 space-y-8">
      {/* Header Row */}
      <div className="border-b border-[#C9CDD4] dark:border-[#2E3A4B] pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <span className="inline-block bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-1 mb-2">
            Find Schemes
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-[#F3F4F6] leading-tight">
            {t.heroTitle}
          </h1>
          <p className="mt-2 text-base text-[#374151] dark:text-[#CBD5E1]">
            {t.heroDesc}
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-bold text-[#0B3D91] dark:text-[#7AB0FF] border border-[#0B3D91] dark:border-[#7AB0FF] px-3 py-2 hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#7AB0FF] dark:hover:text-[#0F141C] shrink-0 self-start sm:self-auto"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Form */}
      <section className="bg-white dark:bg-[#161D28] border border-[#C9CDD4] dark:border-[#2E3A4B] p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] mb-4">
          {t.heroBadge}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Language */}
          <div className="bg-[#F7F7F5] dark:bg-[#0F141C] p-4 border border-[#C9CDD4] dark:border-[#2E3A4B] border-l-4 border-l-[#D96B00]">
            <label
              htmlFor="language"
              className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
            >
              {t.langLabel}
            </label>
            <p className="text-xs sm:text-sm text-[#374151] dark:text-[#CBD5E1] mb-2">
              {t.langHint}
            </p>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              required
              className="w-full text-base p-3 bg-white dark:bg-[#161D28] text-[#111827] dark:text-[#F3F4F6] border border-[#111827] dark:border-[#CBD5E1] font-medium"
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
                className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
              >
                {t.ageLabel}
              </label>
              <input
                type="number"
                id="age"
                min="16"
                max="100"
                required
                placeholder="e.g. 28"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full text-base p-3 border border-[#6B7280] dark:border-[#64748B] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6]"
              />
            </div>

            {/* Occupation */}
            <div>
              <label
                htmlFor="occupation"
                className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
              >
                {t.occupationLabel}
              </label>
              <select
                id="occupation"
                required
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full text-base p-3 border border-[#6B7280] dark:border-[#64748B] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6]"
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
                className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
              >
                {t.stateLabel}
              </label>
              <select
                id="state"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full text-base p-3 border border-[#6B7280] dark:border-[#64748B] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6]"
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

            {/* Income */}
            <div>
              <label
                htmlFor="income"
                className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
              >
                {t.incomeLabel}
              </label>
              <select
                id="income"
                required
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="w-full text-base p-3 border border-[#6B7280] dark:border-[#64748B] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6]"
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

          {/* Gender */}
          <div>
            <label
              htmlFor="gender"
              className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
            >
              {t.genderLabel}
            </label>
            <select
              id="gender"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full text-base p-3 border border-[#6B7280] dark:border-[#64748B] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6]"
            >
              <option value="">{t.genderPlaceholder}</option>
              <option value="Male">Male / पुरुष</option>
              <option value="Female">Female / महिला / स्त्री</option>
              <option value="Transgender">Transgender</option>
            </select>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="p-4 bg-[#FEF2F2] dark:bg-[#2B1414] border border-[#B91C1C] border-l-4 text-[#7F1D1D] dark:text-[#FECACA] text-sm sm:text-base"
            >
              <p className="font-bold">Error finding schemes</p>
              <p>{error}</p>
            </div>
          )}

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 bg-[#0B3D91] hover:bg-[#082D6B] text-white font-extrabold text-lg border border-[#0B3D91] disabled:opacity-60 flex items-center justify-center gap-3 cursor-pointer"
            >
              {loading ? (
                <>
                  <span
                    aria-hidden="true"
                    className="inline-block w-5 h-5 border-2 border-white border-t-transparent animate-spin"
                  />
                  <span>{t.matchingText}</span>
                </>
              ) : (
                <span>{t.submitBtn}</span>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Results Section */}
      {results !== null && (
        <section id="results-section" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#C9CDD4] dark:border-[#2E3A4B] pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-[#F3F4F6]">
                {resultT.resultsTitle} ({results.length})
              </h2>
              <p className="text-sm text-[#374151] dark:text-[#CBD5E1]">
                {resultT.resultsSub}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="text-sm font-bold text-[#0B3D91] dark:text-[#7AB0FF] hover:underline self-start sm:self-auto cursor-pointer"
            >
              {resultT.editSearch}
            </button>
          </div>

          {/* Note */}
          <div className="bg-[#FFF7ED] dark:bg-[#231A10] border border-[#D96B00] border-l-4 p-4 text-[#111827] dark:text-[#F3F4F6] text-sm">
            <p className="font-bold text-[#9A3412] dark:text-[#FFB36B]">
              {resultT.noteLabel}
            </p>
            <p>{resultT.noteText}</p>
          </div>

          {/* Empty State */}
          {results.length === 0 ? (
            <div className="bg-white dark:bg-[#161D28] border border-[#C9CDD4] dark:border-[#2E3A4B] p-8 text-center">
              <h3 className="text-xl font-bold text-[#111827] dark:text-[#F3F4F6]">
                {resultT.emptyTitle}
              </h3>
              <p className="mt-2 text-[#374151] dark:text-[#CBD5E1] max-w-md mx-auto">
                {resultT.emptyDesc}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 px-5 py-2.5 bg-[#0B3D91] hover:bg-[#082D6B] text-white font-bold border border-[#0B3D91] cursor-pointer"
              >
                {resultT.emptyBtn}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {results.map((scheme, idx) => (
                <article
                  key={scheme.scheme_id || idx}
                  className="bg-white dark:bg-[#161D28] border border-[#111827] dark:border-[#CBD5E1] border-t-4 border-t-[#0B3D91] p-6"
                >
                  <div className="border-b border-[#C9CDD4] dark:border-[#2E3A4B] pb-4">
                    <span className="inline-block px-2 py-0.5 bg-[#0B3D91] text-white text-xs font-bold uppercase tracking-wider mb-2">
                      {resultT.centralBadge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] dark:text-[#F3F4F6]">
                      {scheme.name}
                    </h3>
                  </div>

                  {/* Eligible Reason */}
                  <div className="mt-4 bg-[#F7F7F5] dark:bg-[#0F141C] border border-[#C9CDD4] dark:border-[#2E3A4B] border-l-4 border-l-[#0B3D91] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] mb-1">
                      {resultT.eligibleLabel}
                    </p>
                    <p className="text-base text-[#111827] dark:text-[#F3F4F6] font-medium">
                      {scheme.eligible_reason}
                    </p>
                  </div>

                  {/* Benefit */}
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#374151] dark:text-[#CBD5E1] mb-1">
                      {resultT.benefitLabel}
                    </p>
                    <p className="text-base text-[#111827] dark:text-[#F3F4F6] font-semibold">
                      {scheme.benefit_summary}
                    </p>
                  </div>

                  {/* Documents */}
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#374151] dark:text-[#CBD5E1] mb-2">
                      {resultT.docsLabel}
                    </p>
                    <ul className="space-y-1.5">
                      {scheme.documents.map((doc, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2 text-sm sm:text-base text-[#111827] dark:text-[#E5E7EB]"
                        >
                          <span className="text-[#D96B00] font-bold shrink-0">■</span>
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Next Step + Portal Link */}
                  <div className="mt-6 pt-4 border-t border-[#C9CDD4] dark:border-[#2E3A4B] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-sm text-[#374151] dark:text-[#CBD5E1] flex-1">
                      <strong className="text-[#111827] dark:text-[#F3F4F6] block text-xs uppercase tracking-wider mb-0.5">
                        {resultT.nextStepLabel}
                      </strong>
                      <span>{scheme.next_step}</span>
                    </div>
                    <a
                      href={scheme.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-5 py-3 bg-[#0B3D91] hover:bg-[#082D6B] text-white font-bold text-sm sm:text-base text-center border border-[#0B3D91] shrink-0"
                    >
                      {resultT.portalBtn} ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
