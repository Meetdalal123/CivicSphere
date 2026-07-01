export const electionData = {
  India: {
    isHot: true,
    id: "in",
    name: "India",
    lat: 20.5937, lng: 78.9629,
    flag: "🇮🇳",
    badge: "🟢 Largest Democracy",
    hoverGradient: "linear-gradient(90deg, #FF9933, #FFFFFF, #138808)",
    heroSubtitle: "The largest democratic exercise in the world. Navigate through the timeline to understand how your vote shapes the nation.",
    timeline: [
      { phase: "Phase 01", color: "#FF9933", title: "Voter Registration (Form 6)", description: "To vote, you must be an Indian citizen aged 18 or above. Eligible citizens enroll by filling out Form 6 online via the NVSP or offline through BLOs." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Model Code of Conduct (MCC)", description: "Once the Election Commission announces the schedule, the MCC kicks in to ensure fair play and prevent the ruling party from misusing official machinery." },
      { phase: "Phase 03", color: "#138808", title: "Voting Day (EVM & VVPAT)", description: "Visit your polling booth. Your identity is verified, indelible ink is applied, and you cast your vote using the Electronic Voting Machine (EVM)." },
      { phase: "Phase 04", color: "#000080", title: "Counting & Results", description: "EVMs are secured in strong rooms. On counting day, votes are tallied in the presence of candidate representatives." }
    ],
    faqs: [
      { q: "What documents do I need to register?", a: "Passport-size photograph, identity proof (Aadhaar, PAN), and address proof." },
      { q: "What is an EVM and VVPAT?", a: "EVM is the Electronic Voting Machine. VVPAT prints a slip showing the candidate you voted for, ensuring transparency." },
      { q: "Can I vote without my Voter ID (EPIC)?", a: "Yes, if your name is on the electoral roll, you can use alternative IDs like Aadhaar or Passport." }
    ],
    translations: {
      hi: {
        name: "हिंदी", heroSubtitle: "दुनिया की सबसे बड़ी लोकतांत्रिक प्रक्रिया।",
        timeline: [
          { phase: "Phase 01", title: "मतदाता पंजीकरण", description: "मतदान करने के लिए 18 वर्ष से ऊपर का भारतीय नागरिक होना चाहिए। फॉर्म 6 भरें।" },
          { phase: "Phase 02", title: "आदर्श आचार संहिता", description: "चुनाव आयोग द्वारा कार्यक्रम घोषित होने के बाद निष्पक्ष चुनाव सुनिश्चित करने के लिए।" },
          { phase: "Phase 03", title: "मतदान का दिन", description: "पहचान सत्यापित की जाती है और आप EVM का उपयोग करके वोट डालते हैं।" },
          { phase: "Phase 04", title: "मतगणना और परिणाम", description: "उम्मीदवारों के प्रतिनिधियों की उपस्थिति में वोटों की गिनती की जाती है।" }
        ],
        faqs: [
          { q: "पंजीकरण के लिए कौन से दस्तावेज चाहिए?", a: "पासपोर्ट आकार की तस्वीर, पहचान प्रमाण (आधार, पैन) और पते का प्रमाण।" },
          { q: "EVM और VVPAT क्या है?", a: "EVM इलेक्ट्रॉनिक वोटिंग मशीन है। VVPAT पारदर्शिता सुनिश्चित करने के लिए एक पर्ची छापता है।" },
          { q: "क्या मैं वोटर आईडी के बिना वोट कर सकता हूं?", a: "हां, यदि आपका नाम सूची में है, तो आधार या पासपोर्ट का उपयोग करें।" }
        ]
      },
      bn: {
        name: "বাংলা", heroSubtitle: "বিশ্বের বৃহত্তম গণতান্ত্রিক প্রক্রিয়া।",
        timeline: [
          { phase: "Phase 01", title: "ভোটার নিবন্ধন", description: "ভোট দিতে ১৮ বছরের উপরে ভারতীয় নাগরিক হতে হবে। ফর্ম ৬ পূরণ করুন।" },
          { phase: "Phase 02", title: "আদর্শ আচরণবিধি", description: "নির্বাচন কমিশন তফসিল ঘোষণার পর সুষ্ঠু নির্বাচন নিশ্চিত করতে।" },
          { phase: "Phase 03", title: "ভোটের দিন", description: "পরিচয় যাচাই করা হয় এবং EVM ব্যবহার করে ভোট দেওয়া হয়।" },
          { phase: "Phase 04", title: "ভোট গণনা ও ফলাফল", description: "প্রার্থীদের প্রতিনিধিদের উপস্থিতিতে ভোট গণনা করা হয়।" }
        ],
        faqs: [
          { q: "নিবন্ধনের জন্য কী কী নথি প্রয়োজন?", a: "ছবি, পরিচয় প্রমাণ (আধার, প্যান) এবং ঠিকানার প্রমাণ।" },
          { q: "EVM এবং VVPAT কী?", a: "EVM হল ইলেকট্রনিক ভোটিং মেশিন। VVPAT স্বচ্ছতা নিশ্চিত করতে একটি স্লিপ প্রিন্ট করে।" },
          { q: "ভোটার আইডি ছাড়া কি ভোট দেওয়া যাবে?", a: "হ্যাঁ, যদি তালিকায় নাম থাকে তবে আধার বা পাসপোর্ট ব্যবহার করুন।" }
        ]
      },
      ta: {
        name: "தமிழ்", heroSubtitle: "உலகின் மிகப்பெரிய ஜனநாயக செயல்முறை.",
        timeline: [
          { phase: "Phase 01", title: "வாக்காளர் பதிவு", description: "வாக்களிக்க 18 வயதுக்கு மேற்பட்ட இந்திய குடிமகனாக இருக்க வேண்டும். படிவம் 6-ஐ நிரப்பவும்." },
          { phase: "Phase 02", title: "மாதிரி நடத்தை விதி", description: "தேர்தல் ஆணையம் அட்டவணையை அறிவித்தவுடன் நியாயமான தேர்தலை உறுதி செய்ய." },
          { phase: "Phase 03", title: "வாக்களிக்கும் நாள்", description: "அடையாளம் சரிபார்க்கப்பட்டு EVM-ஐப் பயன்படுத்தி வாக்களிக்கிறீர்கள்." },
          { phase: "Phase 04", title: "வாக்கு எண்ணிக்கை", description: "வேட்பாளர்களின் பிரதிநிதிகள் முன்னிலையில் வாக்குகள் எண்ணப்படுகின்றன." }
        ],
        faqs: [
          { q: "பதிவு செய்ய என்ன ஆவணங்கள் தேவை?", a: "புகைப்படம், அடையாளச் சான்று (ஆதார், பான்) மற்றும் முகவரிச் சான்று." },
          { q: "EVM மற்றும் VVPAT என்றால் என்ன?", a: "EVM என்பது மின்னணு வாக்குப்பதிவு இயந்திரம். VVPAT வெளிப்படைத்தன்மையை உறுதி செய்கிறது." },
          { q: "வாக்காளர் அட்டை இல்லாமல் வாக்களிக்க முடியுமா?", a: "ஆம், பட்டியலில் பெயர் இருந்தால் ஆதார் அல்லது பாஸ்போர்ட்டை பயன்படுத்தலாம்." }
        ]
      },
      mr: {
        name: "मराठी", heroSubtitle: "जगातील सर्वात मोठी लोकशाही प्रक्रिया.",
        timeline: [
          { phase: "Phase 01", title: "मतदार नोंदणी", description: "मतदान करण्यासाठी १८ वर्षांवरील भारतीय नागरिक असणे आवश्यक आहे. फॉर्म ६ भरा." },
          { phase: "Phase 02", title: "आदर्श आचारसंहिता", description: "निवडणूक आयोगाने वेळापत्रक जाहीर केल्यावर निष्पक्ष निवडणूक सुनिश्चित करण्यासाठी." },
          { phase: "Phase 03", title: "मतदानाचा दिवस", description: "ओळख सत्यापित केली जाते आणि EVM वापरून मतदान केले जाते." },
          { phase: "Phase 04", title: "मतमोजणी आणि निकाल", description: "उमेदवारांच्या प्रतिनिधींच्या उपस्थितीत मते मोजली जातात." }
        ],
        faqs: [
          { q: "नोंदणीसाठी कोणती कागदपत्रे आवश्यक आहेत?", a: "छायाचित्र, ओळखपत्र (आधार, पॅन) आणि पत्त्याचा पुरावा." },
          { q: "EVM आणि VVPAT म्हणजे काय?", a: "EVM हे इलेक्ट्रॉनिक वोटिंग मशीन आहे. VVPAT पारदर्शकता सुनिश्चित करते." },
          { q: "मी मतदार ओळखपत्राशिवाय मतदान करू शकतो का?", a: "होय, यादीत नाव असल्यास आधार किंवा पासपोर्ट वापरा." }
        ]
      },
      te: {
        name: "తెలుగు", heroSubtitle: "ప్రపంచంలోనే అతిపెద్ద ప్రజాస్వామ్య ప్రక్రియ.",
        timeline: [
          { phase: "Phase 01", title: "ఓటరు నమోదు", description: "ఓటు వేయడానికి 18 ఏళ్లు పైబడిన భారతీయ పౌరుడై ఉండాలి. ఫారం 6 పూరించండి." },
          { phase: "Phase 02", title: "ఎన్నికల ప్రవర్తనా నియమావళి", description: "ఎన్నికల సంఘం షెడ్యూల్‌ను ప్రకటించిన తర్వాత పారదర్శకత కోసం." },
          { phase: "Phase 03", title: "పోలింగ్ రోజు", description: "గుర్తింపు ధృవీకరించబడుతుంది మరియు EVM ఉపయోగించి ఓటు వేస్తారు." },
          { phase: "Phase 04", title: "ఓట్ల లెక్కింపు", description: "అభ్యర్థుల ప్రతినిధుల సమక్షంలో ఓట్లను లెక్కిస్తారు." }
        ],
        faqs: [
          { q: "నమోదుకు ఏ పత్రాలు కావాలి?", a: "ఫోటో, గుర్తింపు కార్డు (ఆధార్, పాన్) మరియు చిరునామా ఆధారం." },
          { q: "EVM మరియు VVPAT అంటే ఏమిటి?", a: "EVM అనేది ఎలక్ట్రానిక్ ఓటింగ్ యంత్రం. VVPAT పారదర్శకతను నిర్ధారిస్తుంది." },
          { q: "ఓటరు కార్డు లేకుండా ఓటు వేయవచ్చా?", a: "అవును, జాబితాలో పేరు ఉంటే ఆధార్ లేదా పాస్‌పోర్ట్ వాడవచ్చు." }
        ]
      },
      gu: {
        name: "ગુજરાતી", heroSubtitle: "વિશ્વની સૌથી મોટી લોકશાહી પ્રક્રિયા.",
        timeline: [
          { phase: "Phase 01", title: "મતદાર નોંધણી", description: "મતદાન કરવા માટે 18 વર્ષથી ઉપરનો ભારતીય નાગરિક હોવો જરૂરી છે. ફોર્મ 6 ભરો." },
          { phase: "Phase 02", title: "આદર્શ આચારસંહિતા", description: "ચૂંટણી પંચ દ્વારા કાર્યક્રમ જાહેર થયા પછી નિષ્પક્ષ ચૂંટણી સુનિશ્ચિત કરવા." },
          { phase: "Phase 03", title: "મતદાનનો દિવસ", description: "ઓળખ ચકાસવામાં આવે છે અને EVM નો ઉપયોગ કરીને મત આપવામાં આવે છે." },
          { phase: "Phase 04", title: "મતગણતરી અને પરિણામ", description: "ઉમેદવારોના પ્રતિનિધિઓની હાજરીમાં મતોની ગણતરી થાય છે." }
        ],
        faqs: [
          { q: "નોંધણી માટે કયા દસ્તાવેજો જોઈએ?", a: "ફોટો, ઓળખ કાર્ડ (આધાર, પાન) અને સરનામાનો પુરાવો." },
          { q: "EVM અને VVPAT શું છે?", a: "EVM એ ઇલેક્ટ્રોનિક વોટિંગ મશીન છે. VVPAT પારદર્શિતા સુનિશ્ચિત કરે છે." },
          { q: "શું હું મતદાર કાર્ડ વગર મતદાન કરી શકું?", a: "હા, જો યાદીમાં નામ હોય તો આધાર કે પાસપોર્ટ વાપરો." }
        ]
      }
    }
  },
  USA: {
    isHot: true,
    id: "us",
    name: "United States",
    lat: 37.0902, lng: -95.7129,
    flag: "🇺🇸",
    badge: "🔴 Upcoming 2028",
    hoverGradient: "linear-gradient(90deg, #E0162B, #FFFFFF, #0052A5)",
    heroSubtitle: "Explore the complex electoral process of the United States, from the primaries to the Electoral College.",
    timeline: [
      { phase: "Phase 01", color: "#E0162B", title: "Primaries & Caucuses", description: "States hold primary elections or caucuses to select the nominees for each major political party." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Voter Registration", description: "Citizens 18 and older must register. Each state has different deadlines; many allow online registration." },
      { phase: "Phase 03", color: "#0052A5", title: "Election Day", description: "Held on the first Tuesday after the first Monday in November. Many states offer early voting or mail-in ballots." },
      { phase: "Phase 04", color: "#FFD700", title: "The Electoral College", description: "The popular vote determines which electors go to the Electoral College. A candidate needs 270 out of 538 to win." }
    ],
    faqs: [
      { q: "What is the Electoral College?", a: "A system where electors vote for the President based on the popular vote of their respective states." },
      { q: "Do I need an ID to vote?", a: "It varies heavily by state. Some require strict photo ID, others accept non-photo ID or signature matches." },
      { q: "What happens in a tie?", a: "If neither candidate gets 270 electoral votes, the House of Representatives elects the President." }
    ]
  },
  UK: {
    isHot: true,
    id: "gb", 
    name: "United Kingdom",
    lat: 55.3781, lng: -3.4360,
    flag: "🇬🇧",
    badge: "🔵 Next Election 2029",
    hoverGradient: "linear-gradient(90deg, #C8102E, #FFFFFF, #012169)",
    heroSubtitle: "Understand the UK's parliamentary democratic process and the 'First Past the Post' system.",
    timeline: [
      { phase: "Phase 01", color: "#C8102E", title: "Dissolution of Parliament", description: "Parliament is dissolved and every seat in the House of Commons becomes vacant." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Registration & Campaigns", description: "You must be on the electoral register to vote. Candidates campaign locally in their constituencies." },
      { phase: "Phase 03", color: "#012169", title: "Polling Day", description: "You vote for a single candidate to represent your local constituency under 'First Past the Post'." },
      { phase: "Phase 04", color: "#FFD700", title: "Forming Government", description: "The party that wins a majority of seats in the House of Commons is invited by the Monarch to form the government." }
    ],
    faqs: [
      { q: "What is 'First Past the Post'?", a: "The candidate with the most votes in a constituency wins the seat. They don't need over 50%, just more than anyone else." },
      { q: "What is a 'Hung Parliament'?", a: "When no single political party wins a majority of seats (at least 326) in the House of Commons." },
      { q: "Do I need ID to vote?", a: "Yes, you now need to show an accepted form of photo ID to vote in person at polling stations." }
    ]
  },
  Canada: {
    isHot: true,
    id: "ca",
    name: "Canada",
    lat: 56.1304, lng: -106.3468,
    flag: "🇨🇦",
    badge: "🍁 Next Election ~2029",
    hoverGradient: "linear-gradient(90deg, #FF0000, #FFFFFF, #FF0000)",
    heroSubtitle: "Learn about the Canadian federal election process and the House of Commons.",
    timeline: [
      { phase: "Phase 01", color: "#FF0000", title: "Dropping the Writ", description: "The Governor General dissolves Parliament on the Prime Minister's advice, formally starting the election campaign." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Campaign Period", description: "Parties campaign across Canada's 338 electoral districts (ridings). Voters must be registered with Elections Canada." },
      { phase: "Phase 03", color: "#FF0000", title: "Election Day", description: "Voters elect a single Member of Parliament (MP) for their riding using the First Past the Post system." },
      { phase: "Phase 04", color: "#FFFFFF", title: "Results", description: "The party winning the most seats usually forms the government, with its leader becoming the Prime Minister." }
    ],
    faqs: [
      { q: "Who organizes the elections?", a: "Elections Canada, an independent, non-partisan agency." },
      { q: "What is a minority government?", a: "When the governing party wins the most seats but less than half the total, requiring support from other parties to pass laws." },
      { q: "Can I vote by mail?", a: "Yes, any registered voter can apply for a special ballot to vote by mail." }
    ]
  },
  Australia: {
    isHot: true,
    id: "au",
    name: "Australia",
    lat: -25.2744, lng: 133.7751,
    flag: "🇦🇺",
    badge: "⚡ Compulsory Voting",
    hoverGradient: "linear-gradient(90deg, #012169, #FFFFFF, #E4002B)", /* Matched to the actual flag colors (Blue, White, Red) */
    heroSubtitle: "Discover Australia's compulsory voting system and preferential ballots.",
    timeline: [
      { phase: "Phase 01", color: "#00843D", title: "Issuing of Writs", description: "The Governor-General issues writs, instructing the Australian Electoral Commission (AEC) to hold elections." },
      { phase: "Phase 02", color: "#FFCD00", title: "Voter Registration", description: "Voting is compulsory for citizens 18 and older. You must be on the electoral roll to vote." },
      { phase: "Phase 03", color: "#00843D", title: "Election Day", description: "Voters use preferential voting for the House of Representatives, numbering candidates in order of preference." },
      { phase: "Phase 04", color: "#FFCD00", title: "Counting Preferences", description: "If no candidate gets an absolute majority, lowest-scoring candidates are eliminated and their votes redistributed." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "Yes. If you are enrolled and do not vote, you may face a fine." },
      { q: "What is preferential voting?", a: "Instead of just ticking one box, you rank candidates (1, 2, 3...) in order of your preference." },
      { q: "What is a 'Democracy Sausage'?", a: "A popular tradition where local communities sell sausages on bread at polling booths to raise funds." }
    ]
  },
  France: {
    isHot: true,
    id: "fr",
    name: "France",
    lat: 46.2276, lng: 2.2137,
    flag: "🇫🇷",
    badge: "🟣 Next Election 2027",
    hoverGradient: "linear-gradient(90deg, #002654, #FFFFFF, #ED2939)",
    heroSubtitle: "Explore the French two-round presidential election system.",
    translations: {
      fr: {
        name: "Français",
        heroSubtitle: "Explorez le système électoral présidentiel français à deux tours.",
      timeline: [
        { phase: "Phase 01", title: "Qualifications des candidats", description: "Les candidats à la présidentielle doivent recueillir 500 signatures d'élus à travers plusieurs départements." },
        { phase: "Phase 02", title: "Premier tour de scrutin", description: "Tous les candidats éligibles concourent. Si l'un reçoit plus de 50% des voix, il gagne immédiatement (très rare)." },
        { phase: "Phase 03", title: "Second tour", description: "Si personne ne remporte la majorité, les deux premiers candidats s'affrontent deux semaines plus tard." },
        { phase: "Phase 04", title: "Investiture", description: "Le vainqueur est élu Président de la République pour un mandat de cinq ans." }
      ],
      faqs: [
        { q: "Pourquoi y a-t-il deux tours ?", a: "Cela garantit que le vainqueur final a le soutien d'une majorité absolue (plus de 50%) des électeurs." },
        { q: "Vote-t-on le dimanche ?", a: "Oui, les élections en France ont traditionnellement lieu le dimanche." },
        { q: "Qu'est-ce que la 'Cohabitation' ?", a: "Lorsque le Président est d'un parti politique différent de la majorité à l'Assemblée nationale." }
      ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#002654", title: "Candidate Qualifications", description: "Presidential candidates must gather 500 signatures from elected officials across multiple departments." },
      { phase: "Phase 02", color: "#FFFFFF", title: "First Round of Voting", description: "All eligible candidates compete. If one receives over 50% of the vote, they win immediately (very rare)." },
      { phase: "Phase 03", color: "#ED2939", title: "Second Round (Run-off)", description: "If no one wins a majority, the top two candidates face off two weeks later in a final decisive vote." },
      { phase: "Phase 04", color: "#002654", title: "Inauguration", description: "The winner is elected President of the Republic for a five-year term." }
    ],
    faqs: [
      { q: "Why are there two rounds?", a: "It ensures the eventual winner has the backing of an absolute majority (over 50%) of the voters." },
      { q: "Do voters vote on Sundays?", a: "Yes, elections in France traditionally take place on Sundays." },
      { q: "What is 'Cohabitation'?", a: "When the President is from a different political party than the majority in the National Assembly." }
    ]
  },
  Germany: {
    isHot: true,
    id: "de",
    name: "Germany",
    lat: 51.1657, lng: 10.4515,
    flag: "🇩🇪",
    badge: "🟡 Mixed-Member System",
    hoverGradient: "linear-gradient(90deg, #000000, #FF0000, #FFCE00)",
    heroSubtitle: "Understand Germany's Mixed-Member Proportional representation system.",
    translations: {
      de: {
        name: "Deutsch",
        heroSubtitle: "Verstehen Sie das personalisierte Verhältniswahlrecht in Deutschland.",
      timeline: [
        { phase: "Phase 01", title: "Die zwei Stimmen", description: "Deutsche Wähler haben zwei Stimmen: eine für einen lokalen Direktkandidaten und eine für eine Partei." },
        { phase: "Phase 02", title: "Erststimme", description: "Die Erststimme wählt genau die Hälfte des Bundestages durch Direktmandate in den Wahlkreisen." },
        { phase: "Phase 03", title: "Zweitstimme", description: "Die entscheidende Zweitstimme bestimmt den prozentualen Anteil der Sitze jeder Partei im Parlament." },
        { phase: "Phase 04", title: "Koalitionsbildung", description: "Da einzelne Parteien selten eine absolute Mehrheit erringen, verhandeln sie zur Bildung von Koalitionsregierungen." }
      ],
      faqs: [
        { q: "Was ist die 5%-Hürde?", a: "Eine Partei muss mindestens 5% der nationalen Zweitstimmen (oder 3 Direktmandate) gewinnen, um in den Bundestag einzuziehen." },
        { q: "Wer wählt den Kanzler?", a: "Der Kanzler wird nicht direkt vom Volk gewählt, sondern von den Mitgliedern des Bundestages." },
        { q: "Was sind 'Überhangmandate'?", a: "Zusätzliche Sitze, die entstehen, wenn eine Partei mehr Direktmandate gewinnt, als ihr nach der Zweitstimme zustehen." }
      ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#000000", title: "The Two Votes", description: "German voters get two votes: one for a direct local candidate, and one for a political party." },
      { phase: "Phase 02", color: "#DD0000", title: "First Vote (Erststimme)", description: "The first vote elects exactly half the Bundestag through First Past the Post in local districts." },
      { phase: "Phase 03", color: "#FFCE00", title: "Second Vote (Zweitstimme)", description: "The crucial second vote determines the overall percentage of seats each party receives in the parliament." },
      { phase: "Phase 04", color: "#000000", title: "Coalition Forming", description: "Since single parties rarely win an absolute majority, they negotiate to form coalition governments." }
    ],
    faqs: [
      { q: "What is the 5% hurdle?", a: "A party must win at least 5% of the national second vote (or 3 direct seats) to enter the Bundestag." },
      { q: "Who elects the Chancellor?", a: "The Chancellor is not directly elected by the public, but by the members of the Bundestag." },
      { q: "What are 'overhang mandates'?", a: "Extra seats added if a party wins more direct local seats than its proportion of the second vote dictates." }
    ]
  },
  Japan: {
    isHot: true,
    id: "jp",
    name: "Japan",
    lat: 36.2048, lng: 138.2529,
    flag: "🇯🇵",
    badge: "🌸 Parallel Voting",
    hoverGradient: "linear-gradient(90deg, #FFFFFF, #BC002D, #FFFFFF)",
    heroSubtitle: "Learn about the National Diet and Japan's parallel voting system.",
    translations: {
      jp: {
        name: "日本語",
        heroSubtitle: "日本の議院内閣制と選挙制度を探る。",
        timeline: [
          { phase: "Phase 01", title: "解散", description: "首相は衆議院を解散し、総選挙を実施することができます。" },
          { phase: "Phase 02", title: "選挙期間", description: "12日間の厳格に規制された選挙戦が始まります。戸別訪問は禁止されています。" },
          { phase: "Phase 03", title: "投票日", description: "有権者は小選挙区の候補者と比例代表の政党に対して、2つの投票を行います。" },
          { phase: "Phase 04", title: "首相指名", description: "国会が招集され、通常は多数党の党首が内閣総理大臣に指名されます。" }
        ],
        faqs: [
          { q: "なぜ選挙カーが一般的なのですか？", a: "選挙活動が厳しく制限されているため、候補者は選挙カーで名前を大きな音で放送します。" },
          { q: "投票年齢は何歳からですか？", a: "日本の選挙権年齢は2016年に20歳から18歳に引き下げられました。" },
          { q: "投票は義務ですか？", a: "いいえ、投票は義務ではありませんが、強く推奨されています。" }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#BC002D", title: "Dissolution", description: "The Prime Minister can dissolve the House of Representatives (Lower House) to trigger a general election." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Campaign Period", description: "A very short, highly regulated 12-day campaign period begins. Door-to-door canvassing is banned." },
      { phase: "Phase 03", color: "#BC002D", title: "Voting Day", description: "Voters cast two ballots: one for a local candidate and one for a political party (proportional representation)." },
      { phase: "Phase 04", color: "#FFFFFF", title: "Designation of PM", description: "The Diet convenes to designate the Prime Minister, usually the leader of the majority party." }
    ],
    faqs: [
      { q: "Why are campaign cars so common?", a: "Strict rules limit campaign methods, so candidates use sound trucks to broadcast their names loudly in their districts." },
      { q: "How old do you have to be to vote?", a: "The voting age in Japan was lowered from 20 to 18 in 2016." },
      { q: "Do you write the candidate's name?", a: "Yes, Japanese voters write the name of the candidate or party on the ballot paper themselves." }
    ]
  },
  Brazil: {
    isHot: true,
    id: "br",
    name: "Brazil",
    lat: -14.2350, lng: -51.9253,
    flag: "🇧🇷",
    badge: "⚡ Electronic Voting",
    hoverGradient: "linear-gradient(90deg, #009C3B, #FFDF00, #002776)",
    heroSubtitle: "Discover Brazil's mandatory electronic voting system.",
    translations: {
      br: {
        name: "Português",
        heroSubtitle: "Entenda o sistema de votação eletrônica obrigatória do Brasil.",
        timeline: [
          { phase: "Phase 01", title: "Registro de Eleitores", description: "O voto é obrigatório para cidadãos alfabetizados entre 18 e 70 anos. O registro envolve dados biométricos." },
          { phase: "Phase 02", title: "Campanhas", description: "Campanhas rigorosamente regulamentadas incluem tempo de transmissão gratuito na TV e rádio para os partidos." },
          { phase: "Phase 03", title: "Dia da Eleição", description: "Os eleitores usam a Urna Eletrônica para votar de forma rápida e segura." },
          { phase: "Phase 04", title: "Segundo Turno", description: "Para Presidente e Governadores, se ninguém obtiver mais de 50% no primeiro turno, os dois primeiros avançam." }
        ],
        faqs: [
          { q: "É possível votar em papel?", a: "Não, o Brasil depende inteiramente da Urna Eletrônica. Os resultados de milhões de eleitores são contados em horas." },
          { q: "O voto é realmente obrigatório?", a: "Sim, não votar sem justificativa resulta em multa e restrições a serviços governamentais." },
          { q: "As urnas eletrônicas são seguras?", a: "Sim, elas não são conectadas à internet e são amplamente auditadas." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#009C3B", title: "Voter Registration", description: "Voting is compulsory for literate citizens between 18 and 70. Registration involves biometric data." },
      { phase: "Phase 02", color: "#FFDF00", title: "Campaigns", description: "Strictly regulated campaigns include free designated broadcast time on TV and radio for all parties." },
      { phase: "Phase 03", color: "#002776", title: "Election Day", description: "Voters use the 'Urna Eletrônica' (electronic voting machine) to cast their votes quickly and securely." },
      { phase: "Phase 04", color: "#009C3B", title: "Run-off Elections", description: "For President and Governors, if no one gets over 50% in the first round, the top two advance to a second round." }
    ],
    faqs: [
      { q: "Is voting on paper possible?", a: "No, Brazil relies entirely on the Urna Eletrônica. Results for millions of voters are tallied in hours." },
      { q: "Is voting truly compulsory?", a: "Yes, failure to vote without justification results in a fine and restrictions on government services." },
      { q: "How do voters use the machine?", a: "They type the numerical code assigned to their candidate, and the candidate's photo appears on screen." }
    ]
  },
  South_Africa: {
    isHot: true,
    id: "za",
    name: "South Africa",
    lat: -30.5595, lng: 22.9375,
    flag: "🇿🇦",
    badge: "🟢 Next Election 2029",
    hoverGradient: "linear-gradient(90deg, #007A4D, #FFB612, #DE3831)",
    heroSubtitle: "Explore the proportional representation system of the Rainbow Nation.",
    translations: {
      "af": {
        name: "Afrikaans",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#007A4D", title: "Voter Registration", description: "Citizens over 18 must register with the Independent Electoral Commission (IEC) to vote." },
      { phase: "Phase 02", color: "#FFB612", title: "Election Day", description: "Voters cast a ballot for a political party, not an individual candidate, for the National Assembly." },
      { phase: "Phase 03", color: "#002395", title: "Proportional Allocation", description: "Seats in the 400-member National Assembly are allocated in exact proportion to the percentage of votes each party receives." },
      { phase: "Phase 04", color: "#DE3831", title: "Electing the President", description: "The newly elected National Assembly members then vote to elect the President of South Africa." }
    ],
    faqs: [
      { q: "What is proportional representation?", a: "If a party wins 10% of the national vote, they get roughly 10% of the seats in Parliament." },
      { q: "Do voters elect the President directly?", a: "No, voters elect the political party, and the majority party in Parliament chooses the President." },
      { q: "What is the role of the IEC?", a: "The IEC manages elections to ensure they are free, fair, and credible." }
    ]
  },
  South_Korea: {
    isHot: true,
    id: "kr",
    name: "South Korea",
    lat: 35.9078, lng: 127.7669,
    flag: "🇰🇷",
    badge: "🔵 Next Election 2027",
    hoverGradient: "linear-gradient(90deg, #FFFFFF, #CD2E3A, #0047A0)",
    heroSubtitle: "Understand the strict single-term presidency and the National Assembly.",
    translations: {
      "ko": {
        name: "한국어",
        heroSubtitle: "이 국가의 민주적 절차를 탐구하세요.",
        timeline: [
          { phase: "Phase 01", title: "유권자 등록", description: "자격이 있는 시민은 국가 선거 관리 기관에 유권자 등록을 합니다." },
          { phase: "Phase 02", title: "선거 운동 기간", description: "후보자들은 유권자의 지지를 확보하기 위해 전국적으로 선거 운동을 벌입니다." },
          { phase: "Phase 03", title: "선거일", description: "유권자들은 지정된 투표소에서 투표를 합니다." },
          { phase: "Phase 04", title: "결과 및 취임", description: "투표가 집계되고 당선된 후보자가 취임합니다." }
        ],
        faqs: [
          { q: "투표는 의무인가요?", a: "대부분의 표준 민주주의 국가에서 투표는 시민의 의무로 간주되지만 엄격하게 의무적인 것은 아닙니다." },
          { q: "선거는 누가 주관하나요?", a: "선거는 독립적인 국가 선거 위원회에서 관리합니다." },
          { q: "투표는 어떻게 이루어지나요?", a: "투표는 일반적으로 안전한 종이 투표용지나 전자 투표기를 사용하여 이루어집니다." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#FFFFFF", title: "Campaign Registration", description: "Candidates register with the National Election Commission. Campaigns are heavily restricted to ensure fairness." },
      { phase: "Phase 02", color: "#CD2E3A", title: "Early Voting", description: "South Korea offers an extensive early voting period, allowing any registered voter to cast a ballot easily." },
      { phase: "Phase 03", color: "#0047A0", title: "Election Day", description: "For President, it's a direct popular vote. For the Assembly, voters use a mixed-member proportional system." },
      { phase: "Phase 04", color: "#000000", title: "Single Term Limit", description: "The elected President serves exactly one 5-year term and is strictly prohibited from seeking re-election." }
    ],
    faqs: [
      { q: "Why is the presidency limited to one term?", a: "To prevent the consolidation of dictatorial power, a legacy of the country's democratization process." },
      { q: "Is voting compulsory?", a: "No, voting is voluntary, but turnout is traditionally very high." },
      { q: "How are votes counted?", a: "Votes are counted manually with the aid of sorting machines, highly scrutinized by observers." }
    ]
  },
  New_Zealand: {
    isHot: true,
    id: "nz",
    name: "New Zealand",
    lat: -40.9006, lng: 174.8860,
    flag: "🇳🇿",
    badge: "⚫ MMP System",
    hoverGradient: "linear-gradient(90deg, #012169, #FFFFFF, #CC0000)",
    heroSubtitle: "Discover the Mixed Member Proportional (MMP) system.",
    timeline: [
      { phase: "Phase 01", color: "#000000", title: "The Two Votes", description: "Under MMP, you get two votes: a 'Party Vote' for the political party you prefer, and an 'Electorate Vote' for your local MP." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Advance Voting", description: "A large percentage of Kiwis vote in the weeks leading up to election day at advance polling places." },
      { phase: "Phase 03", color: "#000000", title: "The Party Vote", description: "The Party Vote largely decides the total number of seats each party gets in Parliament." },
      { phase: "Phase 04", color: "#CC0000", title: "Coalition Forming", description: "Because of MMP, parties usually have to negotiate agreements with smaller parties to form a government." }
    ],
    faqs: [
      { q: "What happens if a party gets 10% of the Party Vote?", a: "They get roughly 10% of the seats in Parliament, usually filled by people from their 'Party List'." },
      { q: "What is the 5% threshold?", a: "A party needs at least 5% of the Party Vote or to win one Electorate seat to enter Parliament." },
      { q: "Can prisoners vote?", a: "Prisoners serving sentences of less than three years are allowed to vote." }
    ]
  },
  Italy: {
    isHot: true,
    id: "it",
    name: "Italy",
    lat: 41.8719, lng: 12.5674,
    flag: "🇮🇹",
    badge: "🟢 Rosatellum System",
    hoverGradient: "linear-gradient(90deg, #008C45, #FFFFFF, #CD212A)",
    heroSubtitle: "Explore the Italian mixed electoral system (Rosatellum).",
    translations: {
      "it": {
        name: "Italiano",
        heroSubtitle: "Esplora i processi democratici di questa nazione.",
        timeline: [
          { phase: "Phase 01", title: "Registrazione degli elettori", description: "I cittadini aventi diritto si registrano per votare presso l'autorità elettorale nazionale." },
          { phase: "Phase 02", title: "Periodo di campagna elettorale", description: "I candidati fanno campagna in tutto il paese per assicurarsi il sostegno degli elettori." },
          { phase: "Phase 03", title: "Giorno delle elezioni", description: "Gli elettori esprimono il loro voto nei seggi elettorali designati." },
          { phase: "Phase 04", title: "Risultati e insediamento", description: "I voti vengono contati e i candidati vincenti entrano in carica." }
        ],
        faqs: [
          { q: "Il voto è obbligatorio?", a: "Nella maggior parte delle democrazie standard, il voto è considerato un dovere civico ma non è strettamente obbligatorio." },
          { q: "Chi organizza le elezioni?", a: "Le elezioni sono gestite da una commissione elettorale nazionale indipendente." },
          { q: "Come si vota?", a: "I voti vengono generalmente espressi utilizzando schede cartacee sicure o macchine per il voto elettronico." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#008C45", title: "Dissolution of Chambers", description: "The President of the Republic dissolves the two chambers of Parliament to trigger new elections." },
      { phase: "Phase 02", color: "#F4F5F0", title: "Campaigns & Coalitions", description: "Pre-election coalitions are very common and officially registered on the ballot." },
      { phase: "Phase 03", color: "#CD212A", title: "Voting (Rosatellum)", description: "Voters cast a single ballot. 37% of seats are allocated by First Past the Post, and 61% proportionally." },
      { phase: "Phase 04", color: "#008C45", title: "Forming Government", description: "The President consults with party leaders to appoint a Prime Minister capable of winning a vote of confidence." }
    ],
    faqs: [
      { q: "Do voters choose the Prime Minister directly?", a: "No, they vote for Parliament. The President appoints the Prime Minister based on parliamentary majorities." },
      { q: "What is 'Rosatellum'?", a: "The nickname for the current Italian electoral law, which mixes majoritarian and proportional voting." },
      { q: "How frequent are Italian elections?", a: "While terms are up to 5 years, early elections are very common due to government instability." }
    ]
  },
  Mexico: {
    isHot: true,
    id: "mx",
    name: "Mexico",
    lat: 23.6345, lng: -102.5528,
    flag: "🇲🇽",
    badge: "🟣 Sexenio System",
    hoverGradient: "linear-gradient(90deg, #006847, #FFFFFF, #CE1126)",
    heroSubtitle: "Explore Mexico's single-term presidential system.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#006847", title: "Voter Registration", description: "Citizens register with the independent National Electoral Institute (INE) to receive a secure voting card." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Campaigning", description: "Candidates participate in strictly regulated campaign periods with public funding." },
      { phase: "Phase 03", color: "#CE1126", title: "Election Day", description: "Voters cast a single ballot for President. The candidate with the most votes wins, with no run-off." },
      { phase: "Phase 04", color: "#006847", title: "The Sexenio", description: "The elected President serves a single six-year term (Sexenio) and is constitutionally barred from re-election." }
    ],
    faqs: [
      { q: "Can a president be re-elected?", a: "No, the Mexican constitution strictly limits presidents to a single six-year term to prevent dictatorship." },
      { q: "Is voting compulsory?", a: "Technically yes, it is considered a civic duty, but there are no penalties for not voting." },
      { q: "Who organizes the elections?", a: "The INE (National Electoral Institute), an autonomous and highly respected public body." }
    ]
  },
  Argentina: {
    isHot: true,
    id: "ar",
    name: "Argentina",
    lat: -38.4161, lng: -63.6167,
    flag: "🇦🇷",
    badge: "🔵 PASO Primaries",
    hoverGradient: "linear-gradient(90deg, #74ACDF, #FFFFFF, #74ACDF)",
    heroSubtitle: "Understand Argentina's mandatory open primaries and run-off rules.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#74ACDF", title: "PASO Elections", description: "Open, simultaneous, and mandatory primaries where all voters participate to finalize party candidates." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Campaign", description: "Only candidates who pass a 1.5% threshold in the PASO advance to the general election." },
      { phase: "Phase 03", color: "#74ACDF", title: "General Election", description: "Voters elect the President. A candidate needs 45% (or 40% with a 10-point lead) to win outright." },
      { phase: "Phase 04", color: "#FFFFFF", title: "Run-off", description: "If no candidate meets the threshold, the top two face off in a final ballot." }
    ],
    faqs: [
      { q: "What are PASO elections?", a: "Primary elections where participation is mandatory for all voters, acting as a massive national poll before the general election." },
      { q: "What is the threshold to avoid a run-off?", a: "A candidate must secure 45% of the vote, or at least 40% with a 10-point lead over the runner-up." },
      { q: "Is voting mandatory?", a: "Yes, voting is mandatory for all citizens between the ages of 18 and 70." }
    ]
  },
  Indonesia: {
    isHot: true,
    id: "id",
    name: "Indonesia",
    lat: -0.7893, lng: 113.9213,
    flag: "🇮🇩",
    badge: "🔴 Massive Single-Day Vote",
    hoverGradient: "linear-gradient(90deg, #FF0000, #FFFFFF, #FF0000)",
    heroSubtitle: "Discover the logistics of the world's largest single-day election.",
    translations: {
      "id": {
        name: "Bahasa Indonesia",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      { phase: "Phase 01", color: "#FF0000", title: "Voter Registration", description: "A massive logistical undertaking to register voters across thousands of islands." },
      { phase: "Phase 02", color: "#FFFFFF", title: "Campaign Period", description: "Candidates campaign across the vast archipelago, focusing on massive rallies." },
      { phase: "Phase 03", color: "#FF0000", title: "Election Day", description: "Presidential and legislative elections happen on the exact same day across the country." },
      { phase: "Phase 04", color: "#FFFFFF", title: "Vote Counting", description: "Manual counting is a monumental task that takes weeks, though 'quick counts' project early winners." }
    ],
    faqs: [
      { q: "Why is it the largest single-day election?", a: "Over 200 million people vote for President, national parliament, and local legislatures on the exact same day." },
      { q: "How are ballots verified?", a: "Voters dip their finger in purple indelible ink after casting their ballot to prevent double voting." },
      { q: "Is a run-off possible?", a: "Yes, if no presidential candidate gets over 50% of the national vote and 20% in over half the provinces." }
    ]
  },
Spain: {
    isHot: false,
    id: "es",
    name: "Spain",
    lat: 40.4637, lng: -3.7492,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Portugal: {
    isHot: false,
    id: "pt",
    name: "Portugal",
    lat: 39.3999, lng: -8.2245,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "pt": {
        name: "Português",
        heroSubtitle: "Explore os processos democráticos desta nação.",
        timeline: [
          { phase: "Phase 01", title: "Registro de eleitores", description: "Cidadãos elegíveis se registram para votar na autoridade eleitoral nacional." },
          { phase: "Phase 02", title: "Período de campanha", description: "Candidatos fazem campanha por todo o país para garantir o apoio dos eleitores." },
          { phase: "Phase 03", title: "Dia da Eleição", description: "Os eleitores depositam seus votos nas seções eleitorais designadas." },
          { phase: "Phase 04", title: "Resultados e Posse", description: "Os votos são contados e os candidatos vencedores assumem o cargo." }
        ],
        faqs: [
          { q: "O voto é obrigatório?", a: "Na maioria das democracias padrão, o voto é considerado um dever cívico, mas não é estritamente obrigatório." },
          { q: "Quem organiza as eleições?", a: "As eleições são administradas por uma comissão eleitoral nacional independente." },
          { q: "Como os votos são depositados?", a: "Os votos são geralmente depositados usando cédulas de papel seguras ou urnas eletrônicas." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Netherlands: {
    isHot: false,
    id: "nl",
    name: "Netherlands",
    lat: 52.1326, lng: 5.2913,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "nl": {
        name: "Nederlands",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Belgium: {
    isHot: false,
    id: "be",
    name: "Belgium",
    lat: 50.5039, lng: 4.4699,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "fr": {
        name: "Français",
        heroSubtitle: "Explorez les processus démocratiques de cette nation.",
        timeline: [
          { phase: "Phase 01", title: "Inscription sur les listes électorales", description: "Les citoyens éligibles s'inscrivent pour voter auprès de l'autorité électorale nationale." },
          { phase: "Phase 02", title: "Période de campagne", description: "Les candidats font campagne à travers le pays pour obtenir le soutien des électeurs." },
          { phase: "Phase 03", title: "Jour des élections", description: "Les électeurs déposent leurs bulletins de vote dans les bureaux de vote désignés." },
          { phase: "Phase 04", title: "Résultats et investiture", description: "Les votes sont comptés et les candidats gagnants prennent leurs fonctions." }
        ],
        faqs: [
          { q: "Le vote est-il obligatoire ?", a: "Dans la plupart des démocraties standard, le vote est considéré comme un devoir civique mais n'est pas strictement obligatoire." },
          { q: "Qui organise les élections ?", a: "Les élections sont gérées par une commission électorale nationale indépendante." },
          { q: "Comment les votes sont-ils exprimés ?", a: "Les votes sont généralement exprimés à l'aide de bulletins en papier sécurisés ou de machines de vote électronique." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Sweden: {
    isHot: false,
    id: "se",
    name: "Sweden",
    lat: 60.1282, lng: 18.6435,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "sv": {
        name: "Svenska",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Norway: {
    isHot: false,
    id: "no",
    name: "Norway",
    lat: 60.472, lng: 8.4689,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "no": {
        name: "Norsk",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Denmark: {
    isHot: false,
    id: "dk",
    name: "Denmark",
    lat: 56.2639, lng: 9.5018,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "da": {
        name: "Dansk",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Finland: {
    isHot: false,
    id: "fi",
    name: "Finland",
    lat: 61.9241, lng: 25.7482,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "fi": {
        name: "Suomi",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Switzerland: {
    isHot: false,
    id: "ch",
    name: "Switzerland",
    lat: 46.8182, lng: 8.2275,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "de": {
        name: "Deutsch",
        heroSubtitle: "Entdecken Sie die demokratischen Prozesse dieser Nation.",
        timeline: [
          { phase: "Phase 01", title: "Wählerregistrierung", description: "Wahlberechtigte Bürger registrieren sich bei der nationalen Wahlbehörde." },
          { phase: "Phase 02", title: "Wahlkampfphase", description: "Kandidaten führen landesweit Wahlkampf, um die Unterstützung der Wähler zu sichern." },
          { phase: "Phase 03", title: "Wahltag", description: "Die Wähler geben ihre Stimmen in ausgewiesenen Wahllokalen ab." },
          { phase: "Phase 04", title: "Ergebnisse und Amtseinführung", description: "Die Stimmen werden ausgezählt und die siegreichen Kandidaten treten ihr Amt an." }
        ],
        faqs: [
          { q: "Ist das Wählen obligatorisch?", a: "In den meisten Standarddemokratien wird Wählen als Bürgerpflicht angesehen, ist aber nicht streng obligatorisch." },
          { q: "Wer organisiert die Wahlen?", a: "Die Wahlen werden von einer unabhängigen nationalen Wahlkommission geleitet." },
          { q: "Wie werden die Stimmen abgegeben?", a: "Die Stimmen werden normalerweise mit sicheren Papierstimmzetteln oder elektronischen Wahlmaschinen abgegeben." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Austria: {
    isHot: false,
    id: "at",
    name: "Austria",
    lat: 47.5162, lng: 14.5501,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "de": {
        name: "Deutsch",
        heroSubtitle: "Entdecken Sie die demokratischen Prozesse dieser Nation.",
        timeline: [
          { phase: "Phase 01", title: "Wählerregistrierung", description: "Wahlberechtigte Bürger registrieren sich bei der nationalen Wahlbehörde." },
          { phase: "Phase 02", title: "Wahlkampfphase", description: "Kandidaten führen landesweit Wahlkampf, um die Unterstützung der Wähler zu sichern." },
          { phase: "Phase 03", title: "Wahltag", description: "Die Wähler geben ihre Stimmen in ausgewiesenen Wahllokalen ab." },
          { phase: "Phase 04", title: "Ergebnisse und Amtseinführung", description: "Die Stimmen werden ausgezählt und die siegreichen Kandidaten treten ihr Amt an." }
        ],
        faqs: [
          { q: "Ist das Wählen obligatorisch?", a: "In den meisten Standarddemokratien wird Wählen als Bürgerpflicht angesehen, ist aber nicht streng obligatorisch." },
          { q: "Wer organisiert die Wahlen?", a: "Die Wahlen werden von einer unabhängigen nationalen Wahlkommission geleitet." },
          { q: "Wie werden die Stimmen abgegeben?", a: "Die Stimmen werden normalerweise mit sicheren Papierstimmzetteln oder elektronischen Wahlmaschinen abgegeben." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Ireland: {
    isHot: false,
    id: "ie",
    name: "Ireland",
    lat: 53.4129, lng: -8.2439,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "ga": {
        name: "Gaeilge",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Poland: {
    isHot: false,
    id: "pl",
    name: "Poland",
    lat: 51.9194, lng: 19.1451,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "pl": {
        name: "Polski",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Czechia: {
    isHot: false,
    id: "cz",
    name: "Czechia",
    lat: 49.8175, lng: 15.473,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "cs": {
        name: "Čeština",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Greece: {
    isHot: false,
    id: "gr",
    name: "Greece",
    lat: 39.0742, lng: 21.8243,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "el": {
        name: "Ελληνικά",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Romania: {
    isHot: false,
    id: "ro",
    name: "Romania",
    lat: 45.9432, lng: 24.9668,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "ro": {
        name: "Română",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Bulgaria: {
    isHot: false,
    id: "bg",
    name: "Bulgaria",
    lat: 42.7339, lng: 25.4858,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "bg": {
        name: "Български",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Hungary: {
    isHot: false,
    id: "hu",
    name: "Hungary",
    lat: 47.1625, lng: 19.5033,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "hu": {
        name: "Magyar",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Croatia: {
    isHot: false,
    id: "hr",
    name: "Croatia",
    lat: 45.1, lng: 15.2,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "hr": {
        name: "Hrvatski",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Serbia: {
    isHot: false,
    id: "rs",
    name: "Serbia",
    lat: 44.0165, lng: 21.0059,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "sr": {
        name: "Српски",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Slovakia: {
    isHot: false,
    id: "sk",
    name: "Slovakia",
    lat: 48.669, lng: 19.699,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "sk": {
        name: "Slovenčina",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Slovenia: {
    isHot: false,
    id: "si",
    name: "Slovenia",
    lat: 46.1512, lng: 14.9955,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "sl": {
        name: "Slovenščina",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Lithuania: {
    isHot: false,
    id: "lt",
    name: "Lithuania",
    lat: 55.1694, lng: 23.8813,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "lt": {
        name: "Lietuvių",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Latvia: {
    isHot: false,
    id: "lv",
    name: "Latvia",
    lat: 56.8796, lng: 24.6032,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "lv": {
        name: "Latviešu",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Estonia: {
    isHot: false,
    id: "ee",
    name: "Estonia",
    lat: 58.5953, lng: 25.0136,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "et": {
        name: "Eesti",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Colombia: {
    isHot: false,
    id: "co",
    name: "Colombia",
    lat: 4.5709, lng: -74.2973,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Chile: {
    isHot: false,
    id: "cl",
    name: "Chile",
    lat: -35.6751, lng: -71.543,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Peru: {
    isHot: false,
    id: "pe",
    name: "Peru",
    lat: -9.19, lng: -75.0152,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Uruguay: {
    isHot: false,
    id: "uy",
    name: "Uruguay",
    lat: -32.5228, lng: -55.7658,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Costa_Rica: {
    isHot: false,
    id: "cr",
    name: "Costa Rica",
    lat: 9.7489, lng: -83.7534,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Panama: {
    isHot: false,
    id: "pa",
    name: "Panama",
    lat: 8.538, lng: -80.7821,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "es": {
        name: "Español",
        heroSubtitle: "Explora los procesos democráticos de esta nación.",
        timeline: [
          { phase: "Phase 01", title: "Registro de votantes", description: "Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional." },
          { phase: "Phase 02", title: "Período de campaña", description: "Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes." },
          { phase: "Phase 03", title: "Día de las elecciones", description: "Los votantes depositan sus votos en los colegios electorales designados." },
          { phase: "Phase 04", title: "Resultados e investidura", description: "Se cuentan los votos y los candidatos ganadores asumen el cargo." }
        ],
        faqs: [
          { q: "¿Es obligatorio votar?", a: "En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio." },
          { q: "¿Quién organiza las elecciones?", a: "Las elecciones son gestionadas por una comisión electoral nacional independiente." },
          { q: "¿Cómo se emiten los votos?", a: "Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Jamaica: {
    isHot: false,
    id: "jm",
    name: "Jamaica",
    lat: 18.1096, lng: -77.2975,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Ghana: {
    isHot: false,
    id: "gh",
    name: "Ghana",
    lat: 7.9465, lng: -1.0232,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "ak": {
        name: "Akan",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Nigeria: {
    isHot: false,
    id: "ng",
    name: "Nigeria",
    lat: 9.082, lng: 8.6753,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "ha": {
        name: "Hausa",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Kenya: {
    isHot: false,
    id: "ke",
    name: "Kenya",
    lat: -0.0236, lng: 37.9062,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "sw": {
        name: "Kiswahili",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Senegal: {
    isHot: false,
    id: "sn",
    name: "Senegal",
    lat: 14.4974, lng: -14.4524,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "fr": {
        name: "Français",
        heroSubtitle: "Explorez les processus démocratiques de cette nation.",
        timeline: [
          { phase: "Phase 01", title: "Inscription sur les listes électorales", description: "Les citoyens éligibles s'inscrivent pour voter auprès de l'autorité électorale nationale." },
          { phase: "Phase 02", title: "Période de campagne", description: "Les candidats font campagne à travers le pays pour obtenir le soutien des électeurs." },
          { phase: "Phase 03", title: "Jour des élections", description: "Les électeurs déposent leurs bulletins de vote dans les bureaux de vote désignés." },
          { phase: "Phase 04", title: "Résultats et investiture", description: "Les votes sont comptés et les candidats gagnants prennent leurs fonctions." }
        ],
        faqs: [
          { q: "Le vote est-il obligatoire ?", a: "Dans la plupart des démocraties standard, le vote est considéré comme un devoir civique mais n'est pas strictement obligatoire." },
          { q: "Qui organise les élections ?", a: "Les élections sont gérées par une commission électorale nationale indépendante." },
          { q: "Comment les votes sont-ils exprimés ?", a: "Les votes sont généralement exprimés à l'aide de bulletins en papier sécurisés ou de machines de vote électronique." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Botswana: {
    isHot: false,
    id: "bw",
    name: "Botswana",
    lat: -22.3285, lng: 24.6849,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "tn": {
        name: "Setswana",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Mauritius: {
    isHot: false,
    id: "mu",
    name: "Mauritius",
    lat: -20.3484, lng: 57.5522,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "fr": {
        name: "Français",
        heroSubtitle: "Explorez les processus démocratiques de cette nation.",
        timeline: [
          { phase: "Phase 01", title: "Inscription sur les listes électorales", description: "Les citoyens éligibles s'inscrivent pour voter auprès de l'autorité électorale nationale." },
          { phase: "Phase 02", title: "Période de campagne", description: "Les candidats font campagne à travers le pays pour obtenir le soutien des électeurs." },
          { phase: "Phase 03", title: "Jour des élections", description: "Les électeurs déposent leurs bulletins de vote dans les bureaux de vote désignés." },
          { phase: "Phase 04", title: "Résultats et investiture", description: "Les votes sont comptés et les candidats gagnants prennent leurs fonctions." }
        ],
        faqs: [
          { q: "Le vote est-il obligatoire ?", a: "Dans la plupart des démocraties standard, le vote est considéré comme un devoir civique mais n'est pas strictement obligatoire." },
          { q: "Qui organise les élections ?", a: "Les élections sont gérées par une commission électorale nationale indépendante." },
          { q: "Comment les votes sont-ils exprimés ?", a: "Les votes sont généralement exprimés à l'aide de bulletins en papier sécurisés ou de machines de vote électronique." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Israel: {
    isHot: false,
    id: "il",
    name: "Israel",
    lat: 31.0461, lng: 34.8516,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "he": {
        name: "עברית",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Philippines: {
    isHot: false,
    id: "ph",
    name: "Philippines",
    lat: 12.8797, lng: 121.774,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "tl": {
        name: "Tagalog",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Malaysia: {
    isHot: false,
    id: "my",
    name: "Malaysia",
    lat: 4.2105, lng: 101.9758,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "ms": {
        name: "Bahasa Melayu",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Singapore: {
    isHot: false,
    id: "sg",
    name: "Singapore",
    lat: 1.3521, lng: 103.8198,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "zh-CN": {
        name: "中文",
        heroSubtitle: "探索这个国家的民主进程。",
        timeline: [
          { phase: "Phase 01", title: "选民登记", description: "符合条件的公民在国家选举机构进行选民登记。" },
          { phase: "Phase 02", title: "竞选期", description: "候选人在全国范围内开展竞选活动以争取选民的支持。" },
          { phase: "Phase 03", title: "选举日", description: "选民在指定的投票站进行投票。" },
          { phase: "Phase 04", title: "结果与就职", description: "计票结束，获胜的候选人就职。" }
        ],
        faqs: [
          { q: "投票是强制性的吗？", a: "在大多数标准的民主国家中，投票被视为一种公民义务，但并非严格的强制性要求。" },
          { q: "谁组织选举？", a: "选举由一个独立的国家选举委员会管理。" },
          { q: "如何进行投票？", a: "通常使用安全的纸质选票或电子投票机进行投票。" }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Taiwan: {
    isHot: false,
    id: "tw",
    name: "Taiwan",
    lat: 23.6978, lng: 120.9605,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "zh-TW": {
        name: "繁體中文",
        heroSubtitle: "探索这个国家的民主进程。",
        timeline: [
          { phase: "Phase 01", title: "选民登记", description: "符合条件的公民在国家选举机构进行选民登记。" },
          { phase: "Phase 02", title: "竞选期", description: "候选人在全国范围内开展竞选活动以争取选民的支持。" },
          { phase: "Phase 03", title: "选举日", description: "选民在指定的投票站进行投票。" },
          { phase: "Phase 04", title: "结果与就职", description: "计票结束，获胜的候选人就职。" }
        ],
        faqs: [
          { q: "投票是强制性的吗？", a: "在大多数标准的民主国家中，投票被视为一种公民义务，但并非严格的强制性要求。" },
          { q: "谁组织选举？", a: "选举由一个独立的国家选举委员会管理。" },
          { q: "如何进行投票？", a: "通常使用安全的纸质选票或电子投票机进行投票。" }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Mongolia: {
    isHot: false,
    id: "mn",
    name: "Mongolia",
    lat: 46.8625, lng: 103.8467,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "mn": {
        name: "Монгол",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  },
  Cyprus: {
    isHot: false,
    id: "cy",
    name: "Cyprus",
    lat: 35.1264, lng: 33.4299,
    flag: "🌐",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    translations: {
      "el": {
        name: "Ελληνικά",
        heroSubtitle: "Explore the democratic processes of this nation.",
        timeline: [
          { phase: "Phase 01", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
          { phase: "Phase 02", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
          { phase: "Phase 03", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
          { phase: "Phase 04", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
        ],
        faqs: [
          { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
          { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
          { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
        ]
      }
    },
    timeline: [
      {
            "phase": "Phase 01",
            "color": "#333333",
            "title": "Voter Registration",
            "description": "Eligible citizens register to vote with the national electoral authority."
      },
      {
            "phase": "Phase 02",
            "color": "#888888",
            "title": "Campaign Period",
            "description": "Candidates campaign across the country to secure voter support."
      },
      {
            "phase": "Phase 03",
            "color": "#CCCCCC",
            "title": "Election Day",
            "description": "Voters cast their ballots at designated polling stations."
      },
      {
            "phase": "Phase 04",
            "color": "#333333",
            "title": "Results & Inauguration",
            "description": "Votes are counted and the winning candidates take office."
      }
],
    faqs: [
      {
            "q": "Is voting compulsory?",
            "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory."
      },
      {
            "q": "Who organizes the elections?",
            "a": "Elections are managed by an independent national electoral commission."
      },
      {
            "q": "How are votes cast?",
            "a": "Votes are typically cast using secure paper ballots or electronic voting machines."
      }
]
  }
,
  Thailand: {
    isHot: false,
    id: "th",
    name: "Thailand",
    lat: 15.8700, lng: 100.9925,
    flag: "🇹🇭",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #A21C26, #FFFFFF, #242A45)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Bangladesh: {
    isHot: false,
    id: "bd",
    name: "Bangladesh",
    lat: 23.6850, lng: 90.3563,
    flag: "🇧🇩",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #006A4E, #F42A41, #006A4E)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Nepal: {
    isHot: false,
    id: "np",
    name: "Nepal",
    lat: 28.3949, lng: 84.1240,
    flag: "🇳🇵",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #DC143C, #003893, #DC143C)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Sri_Lanka: {
    isHot: false,
    id: "lk",
    name: "Sri Lanka",
    lat: 7.8731, lng: 80.7718,
    flag: "🇱🇰",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #F7B900, #EF7C00, #8D1B3D)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Ukraine: {
    isHot: false,
    id: "ua",
    name: "Ukraine",
    lat: 48.3794, lng: 31.1656,
    flag: "🇺🇦",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #0057B7, #FFD700, #0057B7)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Iceland: {
    isHot: false,
    id: "is",
    name: "Iceland",
    lat: 64.9631, lng: -19.0208,
    flag: "🇮🇸",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #003897, #D7282F, #FFFFFF)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Luxembourg: {
    isHot: false,
    id: "lu",
    name: "Luxembourg",
    lat: 49.8153, lng: 6.1296,
    flag: "🇱🇺",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #EA1429, #FFFFFF, #00A3E0)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Malta: {
    isHot: false,
    id: "mt",
    name: "Malta",
    lat: 35.9375, lng: 14.3754,
    flag: "🇲🇹",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #FFFFFF, #C00831, #FFFFFF)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Ecuador: {
    isHot: false,
    id: "ec",
    name: "Ecuador",
    lat: -1.8312, lng: -78.1834,
    flag: "🇪🇨",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #FFDD00, #003893, #D2143A)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Paraguay: {
    isHot: false,
    id: "py",
    name: "Paraguay",
    lat: -23.4425, lng: -58.4438,
    flag: "🇵🇾",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #D2143A, #FFFFFF, #003893)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Bolivia: {
    isHot: false,
    id: "bo",
    name: "Bolivia",
    lat: -16.2902, lng: -63.5887,
    flag: "🇧🇴",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #D52B1E, #F9E814, #007934)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  El_Salvador: {
    isHot: false,
    id: "sv",
    name: "El Salvador",
    lat: 13.7942, lng: -88.8965,
    flag: "🇸🇻",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #0047AB, #FFFFFF, #0047AB)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Guatemala: {
    isHot: false,
    id: "gt",
    name: "Guatemala",
    lat: 15.7835, lng: -90.2308,
    flag: "🇬🇹",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #4997D0, #FFFFFF, #4997D0)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Honduras: {
    isHot: false,
    id: "hn",
    name: "Honduras",
    lat: 15.2000, lng: -86.2419,
    flag: "🇭🇳",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #00BFFF, #FFFFFF, #00BFFF)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Morocco: {
    isHot: false,
    id: "ma",
    name: "Morocco",
    lat: 31.7917, lng: -7.0926,
    flag: "🇲🇦",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #C1272D, #006233, #C1272D)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Tunisia: {
    isHot: false,
    id: "tn",
    name: "Tunisia",
    lat: 33.8869, lng: 9.5375,
    flag: "🇹🇳",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #E2011A, #FFFFFF, #E2011A)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Zambia: {
    isHot: false,
    id: "zm",
    name: "Zambia",
    lat: -13.1339, lng: 27.8493,
    flag: "🇿🇲",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #198A00, #FF6600, #DE2010)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  },
  Namibia: {
    isHot: false,
    id: "na",
    name: "Namibia",
    lat: -22.9576, lng: 18.4904,
    flag: "🇳🇦",
    badge: "⚪ Standard Democracy",
    hoverGradient: "linear-gradient(90deg, #003580, #D21034, #009543)",
    heroSubtitle: "Explore the democratic processes of this nation.",
    timeline: [
      { phase: "Phase 01", color: "#333333", title: "Voter Registration", description: "Eligible citizens register to vote with the national electoral authority." },
      { phase: "Phase 02", color: "#888888", title: "Campaign Period", description: "Candidates campaign across the country to secure voter support." },
      { phase: "Phase 03", color: "#CCCCCC", title: "Election Day", description: "Voters cast their ballots at designated polling stations." },
      { phase: "Phase 04", color: "#333333", title: "Results & Inauguration", description: "Votes are counted and the winning candidates take office." }
    ],
    faqs: [
      { q: "Is voting compulsory?", a: "In most standard democracies, voting is considered a civic duty but is not strictly compulsory." },
      { q: "Who organizes the elections?", a: "Elections are managed by an independent national electoral commission." },
      { q: "How are votes cast?", a: "Votes are typically cast using secure paper ballots or electronic voting machines." }
    ]
  }
,
  Afghanistan: {
  "isHot": false,
  "id": "af",
  "name": "Afghanistan",
  "lat": 33.9391,
  "lng": 67.71,
  "flag": "🇦🇫",
  "badge": "⚡ Electoral Council",
  "hoverGradient": "linear-gradient(90deg, #000000, #BF0000, #00AD00)",
  "heroSubtitle": "Understand the institutional electoral framework of Afghanistan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Albania: {
  "isHot": false,
  "id": "al",
  "name": "Albania",
  "lat": 41.1533,
  "lng": 20.1683,
  "flag": "🇦🇱",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #E30A17, #000000, #E30A17)",
  "heroSubtitle": "Understand the institutional electoral framework of Albania.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Algeria: {
  "isHot": false,
  "id": "dz",
  "name": "Algeria",
  "lat": 28.0339,
  "lng": 1.6596,
  "flag": "🇩🇿",
  "badge": "🔴 Semi-Presidential",
  "hoverGradient": "linear-gradient(90deg, #006233, #FFFFFF, #D21F3C)",
  "heroSubtitle": "Understand the institutional electoral framework of Algeria.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Andorra: {
  "isHot": false,
  "id": "ad",
  "name": "Andorra",
  "lat": 42.5063,
  "lng": 1.5218,
  "flag": "🇦🇩",
  "badge": "🔵 Parliamentary Co-Principality",
  "hoverGradient": "linear-gradient(90deg, #0018A8, #FECC00, #D50032)",
  "heroSubtitle": "Understand the institutional electoral framework of Andorra.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Angola: {
  "isHot": false,
  "id": "ao",
  "name": "Angola",
  "lat": -11.2027,
  "lng": 17.8739,
  "flag": "🇦🇴",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #D80027, #000000, #FFDA44)",
  "heroSubtitle": "Understand the institutional electoral framework of Angola.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Armenia: {
  "isHot": false,
  "id": "am",
  "name": "Armenia",
  "lat": 40.0691,
  "lng": 45.0382,
  "flag": "🇦🇲",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #FF3300, #0033CC, #FFCC00)",
  "heroSubtitle": "Understand the institutional electoral framework of Armenia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Azerbaijan: {
  "isHot": false,
  "id": "az",
  "name": "Azerbaijan",
  "lat": 40.1431,
  "lng": 47.5769,
  "flag": "🇦🇿",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00B5E2, #EF3340, #50B848)",
  "heroSubtitle": "Understand the institutional electoral framework of Azerbaijan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Bahamas: {
  "isHot": false,
  "id": "bs",
  "name": "Bahamas",
  "lat": 25.0343,
  "lng": -77.3963,
  "flag": "🇧🇸",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #007788, #FEE100, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Bahamas.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Bahrain: {
  "isHot": false,
  "id": "bh",
  "name": "Bahrain",
  "lat": 26.0667,
  "lng": 50.5577,
  "flag": "🇧🇭",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #E20E17, #FFFFFF, #E20E17)",
  "heroSubtitle": "Understand the institutional electoral framework of Bahrain.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Barbados: {
  "isHot": false,
  "id": "bb",
  "name": "Barbados",
  "lat": 13.1939,
  "lng": -59.5432,
  "flag": "🇧🇧",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #002F6C, #FFC72C, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Barbados.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Belarus: {
  "isHot": false,
  "id": "by",
  "name": "Belarus",
  "lat": 53.7098,
  "lng": 27.9534,
  "flag": "🇧🇾",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #C8102E, #009639, #C8102E)",
  "heroSubtitle": "Understand the institutional electoral framework of Belarus.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Belize: {
  "isHot": false,
  "id": "bz",
  "name": "Belize",
  "lat": 17.1899,
  "lng": -88.4976,
  "flag": "🇧🇿",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #003F87, #D9272E, #003F87)",
  "heroSubtitle": "Understand the institutional electoral framework of Belize.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Benin: {
  "isHot": false,
  "id": "bj",
  "name": "Benin",
  "lat": 9.3077,
  "lng": 2.3158,
  "flag": "🇧🇯",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #008751, #FCD116, #E8112D)",
  "heroSubtitle": "Understand the institutional electoral framework of Benin.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Bhutan: {
  "isHot": false,
  "id": "bt",
  "name": "Bhutan",
  "lat": 27.5142,
  "lng": 90.4336,
  "flag": "🇧🇹",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #FFCC00, #FF6600, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Bhutan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Bosnia_and_Herzegovina: {
  "isHot": false,
  "id": "ba",
  "name": "Bosnia and Herzegovina",
  "lat": 43.9159,
  "lng": 17.6791,
  "flag": "🇧🇦",
  "badge": "⚡ Triple Presidency",
  "hoverGradient": "linear-gradient(90deg, #002F6C, #FFC72C, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Bosnia and Herzegovina.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Brunei: {
  "isHot": false,
  "id": "bn",
  "name": "Brunei",
  "lat": 4.5353,
  "lng": 114.7277,
  "flag": "🇧🇳",
  "badge": "👑 Absolute Sultanate",
  "hoverGradient": "linear-gradient(90deg, #FCD116, #000000, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Brunei.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "No, official democratic voting is either non-existent or consultative under the monarchy."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Burkina_Faso: {
  "isHot": false,
  "id": "bf",
  "name": "Burkina Faso",
  "lat": 12.2383,
  "lng": -1.5616,
  "flag": "🇧🇫",
  "badge": "⚡ Transitional Council",
  "hoverGradient": "linear-gradient(90deg, #EF3340, #009739, #FFCD00)",
  "heroSubtitle": "Understand the institutional electoral framework of Burkina Faso.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Burundi: {
  "isHot": false,
  "id": "bi",
  "name": "Burundi",
  "lat": -3.3731,
  "lng": 29.9189,
  "flag": "🇧🇮",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #DE2110, #107B1E, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Burundi.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Cambodia: {
  "isHot": false,
  "id": "kh",
  "name": "Cambodia",
  "lat": 12.5657,
  "lng": 104.991,
  "flag": "🇰🇭",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #032EA1, #E21121, #032EA1)",
  "heroSubtitle": "Understand the institutional electoral framework of Cambodia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Cameroon: {
  "isHot": false,
  "id": "cm",
  "name": "Cameroon",
  "lat": 7.3697,
  "lng": 12.3547,
  "flag": "🇨🇲",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #007A5E, #CE1126, #FCD116)",
  "heroSubtitle": "Understand the institutional electoral framework of Cameroon.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Cape_Verde: {
  "isHot": false,
  "id": "cv",
  "name": "Cape Verde",
  "lat": 16.0021,
  "lng": -24.0132,
  "flag": "🇨🇻",
  "badge": "🔴 Semi-Presidential",
  "hoverGradient": "linear-gradient(90deg, #002F6C, #FFFFFF, #DE2110)",
  "heroSubtitle": "Understand the institutional electoral framework of Cape Verde.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Central_African_Republic: {
  "isHot": false,
  "id": "cf",
  "name": "Central African Republic",
  "lat": 6.6111,
  "lng": 20.9394,
  "flag": "🇨🇫",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #003893, #007A33, #FCD116)",
  "heroSubtitle": "Understand the institutional electoral framework of Central African Republic.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Chad: {
  "isHot": false,
  "id": "td",
  "name": "Chad",
  "lat": 15.4542,
  "lng": 18.7322,
  "flag": "🇹🇩",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00209F, #FFCD00, #C60C30)",
  "heroSubtitle": "Understand the institutional electoral framework of Chad.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  China: {
  "isHot": false,
  "id": "cn",
  "name": "China",
  "lat": 35.8617,
  "lng": 104.1954,
  "flag": "🇨🇳",
  "badge": "🔴 Single-Party Socialist",
  "hoverGradient": "linear-gradient(90deg, #DE2910, #FFDE00, #DE2910)",
  "heroSubtitle": "Understand the institutional electoral framework of China.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Comoros: {
  "isHot": false,
  "id": "km",
  "name": "Comoros",
  "lat": -11.6455,
  "lng": 43.3333,
  "flag": "🇰🇲",
  "badge": "🔴 Presidential Federal",
  "hoverGradient": "linear-gradient(90deg, #FFC72C, #FFFFFF, #3A75C4)",
  "heroSubtitle": "Understand the institutional electoral framework of Comoros.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Congo: {
  "isHot": false,
  "id": "cg",
  "name": "Congo",
  "lat": -0.228,
  "lng": 15.8277,
  "flag": "🇨🇬",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #3A75C4, #FCD116, #E8112D)",
  "heroSubtitle": "Understand the institutional electoral framework of Congo.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  DR_Congo: {
  "isHot": false,
  "id": "cd",
  "name": "DR Congo",
  "lat": -4.0383,
  "lng": 21.7587,
  "flag": "🇨🇩",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #007FFF, #FCD116, #DE2110)",
  "heroSubtitle": "Understand the institutional electoral framework of DR Congo.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Cuba: {
  "isHot": false,
  "id": "cu",
  "name": "Cuba",
  "lat": 21.5218,
  "lng": -77.7812,
  "flag": "🇨🇺",
  "badge": "🔴 Single-Party Socialist",
  "hoverGradient": "linear-gradient(90deg, #002A8F, #FFFFFF, #D2142A)",
  "heroSubtitle": "Understand the institutional electoral framework of Cuba.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Djibouti: {
  "isHot": false,
  "id": "dj",
  "name": "Djibouti",
  "lat": 11.8251,
  "lng": 42.5903,
  "flag": "🇩🇯",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #6CA6CD, #107B1E, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Djibouti.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Dominica: {
  "isHot": false,
  "id": "dm",
  "name": "Dominica",
  "lat": 15.415,
  "lng": -61.371,
  "flag": "🇩🇲",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #006B3F, #FCD116, #D11919)",
  "heroSubtitle": "Understand the institutional electoral framework of Dominica.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Dominican_Republic: {
  "isHot": false,
  "id": "do",
  "name": "Dominican Republic",
  "lat": 18.7357,
  "lng": -70.1627,
  "flag": "🇩🇴",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #002F6C, #CF142B, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Dominican Republic.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Egypt: {
  "isHot": false,
  "id": "eg",
  "name": "Egypt",
  "lat": 26.8206,
  "lng": 30.8025,
  "flag": "🇪🇬",
  "badge": "🔴 Semi-Presidential",
  "hoverGradient": "linear-gradient(90deg, #C8102E, #FFFFFF, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Egypt.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Equatorial_Guinea: {
  "isHot": false,
  "id": "gq",
  "name": "Equatorial Guinea",
  "lat": 1.6508,
  "lng": 10.2679,
  "flag": "🇬🇶",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #007A33, #FFFFFF, #E8112D)",
  "heroSubtitle": "Understand the institutional electoral framework of Equatorial Guinea.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Eritrea: {
  "isHot": false,
  "id": "er",
  "name": "Eritrea",
  "lat": 15.1794,
  "lng": 39.7823,
  "flag": "🇪🇷",
  "badge": "🔴 Single-Party Transitional",
  "hoverGradient": "linear-gradient(90deg, #007A33, #C8102E, #002F6C)",
  "heroSubtitle": "Understand the institutional electoral framework of Eritrea.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Eswatini: {
  "isHot": false,
  "id": "sz",
  "name": "Eswatini",
  "lat": -26.5225,
  "lng": 31.4659,
  "flag": "🇸🇿",
  "badge": "👑 Absolute Monarchy",
  "hoverGradient": "linear-gradient(90deg, #3E5EB9, #FCD116, #B10C0C)",
  "heroSubtitle": "Understand the institutional electoral framework of Eswatini.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "No, official democratic voting is either non-existent or consultative under the monarchy."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Ethiopia: {
  "isHot": false,
  "id": "et",
  "name": "Ethiopia",
  "lat": 9.145,
  "lng": 40.4897,
  "flag": "🇪🇹",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #009A44, #FED100, #EF3340)",
  "heroSubtitle": "Understand the institutional electoral framework of Ethiopia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Fiji: {
  "isHot": false,
  "id": "fj",
  "name": "Fiji",
  "lat": -17.7134,
  "lng": 178.065,
  "flag": "🇫🇯",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #6CA6CD, #C8102E, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Fiji.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Gabon: {
  "isHot": false,
  "id": "ga",
  "name": "Gabon",
  "lat": -0.8037,
  "lng": 11.6094,
  "flag": "🇬🇦",
  "badge": "⚡ Transitional Regime",
  "hoverGradient": "linear-gradient(90deg, #009E60, #FCD116, #3A75C4)",
  "heroSubtitle": "Understand the institutional electoral framework of Gabon.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Gambia: {
  "isHot": false,
  "id": "gm",
  "name": "Gambia",
  "lat": 13.4432,
  "lng": -15.3101,
  "flag": "🇬🇲",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #D80027, #000000, #107B1E)",
  "heroSubtitle": "Understand the institutional electoral framework of Gambia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Georgia: {
  "isHot": false,
  "id": "ge",
  "name": "Georgia",
  "lat": 42.3154,
  "lng": 43.3569,
  "flag": "🇬🇪",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #FF0000, #FFFFFF, #FF0000)",
  "heroSubtitle": "Understand the institutional electoral framework of Georgia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Grenada: {
  "isHot": false,
  "id": "gd",
  "name": "Grenada",
  "lat": 12.1165,
  "lng": -61.679,
  "flag": "🇬🇩",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #007A33, #FCD116, #E8112D)",
  "heroSubtitle": "Understand the institutional electoral framework of Grenada.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Guinea: {
  "isHot": false,
  "id": "gn",
  "name": "Guinea",
  "lat": 9.9456,
  "lng": -9.6966,
  "flag": "🇬🇳",
  "badge": "⚡ Transitional Regime",
  "hoverGradient": "linear-gradient(90deg, #CE1126, #FCD116, #009460)",
  "heroSubtitle": "Understand the institutional electoral framework of Guinea.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Guinea_Bissau: {
  "isHot": false,
  "id": "gw",
  "name": "Guinea-Bissau",
  "lat": 11.8037,
  "lng": -15.1804,
  "flag": "🇬🇼",
  "badge": "🔴 Semi-Presidential",
  "hoverGradient": "linear-gradient(90deg, #CE1126, #FCD116, #009E60)",
  "heroSubtitle": "Understand the institutional electoral framework of Guinea-Bissau.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Guyana: {
  "isHot": false,
  "id": "gy",
  "name": "Guyana",
  "lat": 4.8604,
  "lng": -58.9302,
  "flag": "🇬🇾",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #009E60, #FFC72C, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Guyana.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Haiti: {
  "isHot": false,
  "id": "ht",
  "name": "Haiti",
  "lat": 18.9712,
  "lng": -72.2852,
  "flag": "🇭🇹",
  "badge": "⚡ Transitional Council",
  "hoverGradient": "linear-gradient(90deg, #00209F, #D2143A, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Haiti.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Iran: {
  "isHot": false,
  "id": "ir",
  "name": "Iran",
  "lat": 32.4279,
  "lng": 53.688,
  "flag": "🇮🇷",
  "badge": "⚡ Islamic Theocratic Republic",
  "hoverGradient": "linear-gradient(90deg, #239E46, #FFFFFF, #DA0000)",
  "heroSubtitle": "Understand the institutional electoral framework of Iran.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Iraq: {
  "isHot": false,
  "id": "iq",
  "name": "Iraq",
  "lat": 33.2232,
  "lng": 43.6793,
  "flag": "🇮🇶",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #C8102E, #FFFFFF, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Iraq.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Ivory_Coast: {
  "isHot": false,
  "id": "ci",
  "name": "Ivory Coast",
  "lat": 7.54,
  "lng": -5.5471,
  "flag": "🇨🇮",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #FF8200, #FFFFFF, #009E60)",
  "heroSubtitle": "Understand the institutional electoral framework of Ivory Coast.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Jordan: {
  "isHot": false,
  "id": "jo",
  "name": "Jordan",
  "lat": 30.5852,
  "lng": 36.2384,
  "flag": "🇯🇴",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #000000, #FFFFFF, #007A3D)",
  "heroSubtitle": "Understand the institutional electoral framework of Jordan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Kazakhstan: {
  "isHot": false,
  "id": "kz",
  "name": "Kazakhstan",
  "lat": 48.0196,
  "lng": 66.9237,
  "flag": "🇰🇿",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00AFCA, #FEC10D, #00AFCA)",
  "heroSubtitle": "Understand the institutional electoral framework of Kazakhstan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Kiribati: {
  "isHot": false,
  "id": "ki",
  "name": "Kiribati",
  "lat": -1.8709,
  "lng": 175.1982,
  "flag": "🇰🇮",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #D2143A, #00209F, #FFDD00)",
  "heroSubtitle": "Understand the institutional electoral framework of Kiribati.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Kuwait: {
  "isHot": false,
  "id": "kw",
  "name": "Kuwait",
  "lat": 29.3759,
  "lng": 47.9774,
  "flag": "🇰🇼",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #007A3D, #FFFFFF, #C1272D)",
  "heroSubtitle": "Understand the institutional electoral framework of Kuwait.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Kyrgyzstan: {
  "isHot": false,
  "id": "kg",
  "name": "Kyrgyzstan",
  "lat": 41.2044,
  "lng": 74.7661,
  "flag": "🇰🇬",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #E30A17, #FECC00, #E30A17)",
  "heroSubtitle": "Understand the institutional electoral framework of Kyrgyzstan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Laos: {
  "isHot": false,
  "id": "la",
  "name": "Laos",
  "lat": 19.8563,
  "lng": 102.4955,
  "flag": "🇱🇦",
  "badge": "🔴 Single-Party Socialist",
  "hoverGradient": "linear-gradient(90deg, #002F6C, #E21121, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Laos.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Lebanon: {
  "isHot": false,
  "id": "lb",
  "name": "Lebanon",
  "lat": 33.8547,
  "lng": 35.8623,
  "flag": "🇱🇧",
  "badge": "🔵 Parliamentary Confessional",
  "hoverGradient": "linear-gradient(90deg, #ED1C24, #FFFFFF, #00A859)",
  "heroSubtitle": "Understand the institutional electoral framework of Lebanon.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Lesotho: {
  "isHot": false,
  "id": "ls",
  "name": "Lesotho",
  "lat": -29.6099,
  "lng": 28.2336,
  "flag": "🇱🇸",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #00209F, #FFFFFF, #009543)",
  "heroSubtitle": "Understand the institutional electoral framework of Lesotho.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Liberia: {
  "isHot": false,
  "id": "lr",
  "name": "Liberia",
  "lat": 6.4281,
  "lng": -9.4295,
  "flag": "🇱🇷",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #BF0A30, #FFFFFF, #002868)",
  "heroSubtitle": "Understand the institutional electoral framework of Liberia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Libya: {
  "isHot": false,
  "id": "ly",
  "name": "Libya",
  "lat": 26.3351,
  "lng": 17.2283,
  "flag": "🇱🇾",
  "badge": "⚡ Interim Unity Council",
  "hoverGradient": "linear-gradient(90deg, #E8112D, #000000, #008751)",
  "heroSubtitle": "Understand the institutional electoral framework of Libya.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Liechtenstein: {
  "isHot": false,
  "id": "li",
  "name": "Liechtenstein",
  "lat": 47.141,
  "lng": 9.5209,
  "flag": "🇱🇮",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #00209F, #D2143A, #FFDD00)",
  "heroSubtitle": "Understand the institutional electoral framework of Liechtenstein.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Madagascar: {
  "isHot": false,
  "id": "mg",
  "name": "Madagascar",
  "lat": -18.7669,
  "lng": 46.8691,
  "flag": "🇲🇬",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #FFFFFF, #DE2110, #107B1E)",
  "heroSubtitle": "Understand the institutional electoral framework of Madagascar.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Malawi: {
  "isHot": false,
  "id": "mw",
  "name": "Malawi",
  "lat": -13.2543,
  "lng": 34.3015,
  "flag": "🇲🇼",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #000000, #CE1126, #007A33)",
  "heroSubtitle": "Understand the institutional electoral framework of Malawi.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Maldives: {
  "isHot": false,
  "id": "mv",
  "name": "Maldives",
  "lat": 3.2028,
  "lng": 73.2207,
  "flag": "🇲🇻",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #D2143A, #007A33, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Maldives.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Mali: {
  "isHot": false,
  "id": "ml",
  "name": "Mali",
  "lat": 17.5707,
  "lng": -3.9962,
  "flag": "🇲🇱",
  "badge": "⚡ Transitional Regime",
  "hoverGradient": "linear-gradient(90deg, #14B53A, #FCD116, #E41D2B)",
  "heroSubtitle": "Understand the institutional electoral framework of Mali.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Mauritania: {
  "isHot": false,
  "id": "mr",
  "name": "Mauritania",
  "lat": 21.0079,
  "lng": -10.9408,
  "flag": "🇲🇷",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #006233, #FFD700, #C1272D)",
  "heroSubtitle": "Understand the institutional electoral framework of Mauritania.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Micronesia: {
  "isHot": false,
  "id": "fm",
  "name": "Micronesia",
  "lat": 7.4256,
  "lng": 150.5508,
  "flag": "🇫🇲",
  "badge": "🔴 Presidential Republic",
  "hoverGradient": "linear-gradient(90deg, #6CA6CD, #FFFFFF, #6CA6CD)",
  "heroSubtitle": "Understand the institutional electoral framework of Micronesia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Moldova: {
  "isHot": false,
  "id": "md",
  "name": "Moldova",
  "lat": 47.4116,
  "lng": 28.3699,
  "flag": "🇲🇩",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #003893, #FCD116, #CC092F)",
  "heroSubtitle": "Understand the institutional electoral framework of Moldova.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Monaco: {
  "isHot": false,
  "id": "mc",
  "name": "Monaco",
  "lat": 43.7384,
  "lng": 7.4246,
  "flag": "🇲🇨",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #E30B22, #FFFFFF, #E30B22)",
  "heroSubtitle": "Understand the institutional electoral framework of Monaco.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Montenegro: {
  "isHot": false,
  "id": "me",
  "name": "Montenegro",
  "lat": 42.7087,
  "lng": 19.3744,
  "flag": "🇲🇪",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #C1272D, #D4AF37, #C1272D)",
  "heroSubtitle": "Understand the institutional electoral framework of Montenegro.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Mozambique: {
  "isHot": false,
  "id": "mz",
  "name": "Mozambique",
  "lat": -18.6657,
  "lng": 35.5296,
  "flag": "🇲🇿",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #009739, #000000, #FFCD00)",
  "heroSubtitle": "Understand the institutional electoral framework of Mozambique.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Myanmar: {
  "isHot": false,
  "id": "mm",
  "name": "Myanmar",
  "lat": 21.9162,
  "lng": 95.956,
  "flag": "🇲🇲",
  "badge": "⚡ Military Junta",
  "hoverGradient": "linear-gradient(90deg, #FECD0D, #109D49, #EF3340)",
  "heroSubtitle": "Understand the institutional electoral framework of Myanmar.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Nauru: {
  "isHot": false,
  "id": "nr",
  "name": "Nauru",
  "lat": -0.5228,
  "lng": 166.9315,
  "flag": "🇳🇷",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00209F, #FFC72C, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Nauru.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Nicaragua: {
  "isHot": false,
  "id": "ni",
  "name": "Nicaragua",
  "lat": 12.8654,
  "lng": -85.2072,
  "flag": "🇳🇮",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #0067C6, #FFFFFF, #0067C6)",
  "heroSubtitle": "Understand the institutional electoral framework of Nicaragua.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Niger: {
  "isHot": false,
  "id": "ne",
  "name": "Niger",
  "lat": 17.6078,
  "lng": 8.0817,
  "flag": "🇳🇪",
  "badge": "⚡ Transitional Regime",
  "hoverGradient": "linear-gradient(90deg, #E05206, #FFFFFF, #0DB02B)",
  "heroSubtitle": "Understand the institutional electoral framework of Niger.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  North_Macedonia: {
  "isHot": false,
  "id": "mk",
  "name": "North Macedonia",
  "lat": 41.6086,
  "lng": 21.7453,
  "flag": "🇲🇰",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #D80027, #FFDA44, #D80027)",
  "heroSubtitle": "Understand the institutional electoral framework of North Macedonia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Oman: {
  "isHot": false,
  "id": "om",
  "name": "Oman",
  "lat": 21.4735,
  "lng": 55.9754,
  "flag": "🇴🇲",
  "badge": "👑 Absolute Sultanate",
  "hoverGradient": "linear-gradient(90deg, #C1272D, #006C35, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Oman.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "No, official democratic voting is either non-existent or consultative under the monarchy."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Pakistan: {
  "isHot": false,
  "id": "pk",
  "name": "Pakistan",
  "lat": 30.3753,
  "lng": 69.3451,
  "flag": "🇵🇰",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #115E33, #FFFFFF, #115E33)",
  "heroSubtitle": "Understand the institutional electoral framework of Pakistan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Palau: {
  "isHot": false,
  "id": "pw",
  "name": "Palau",
  "lat": 7.5149,
  "lng": 134.5825,
  "flag": "🇵🇼",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00A3E0, #FFD100, #00A3E0)",
  "heroSubtitle": "Understand the institutional electoral framework of Palau.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Papua_New_Guinea: {
  "isHot": false,
  "id": "pg",
  "name": "Papua New Guinea",
  "lat": -6.315,
  "lng": 143.9555,
  "flag": "🇵🇬",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #000000, #C8102E, #F1A400)",
  "heroSubtitle": "Understand the institutional electoral framework of Papua New Guinea.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Qatar: {
  "isHot": false,
  "id": "qa",
  "name": "Qatar",
  "lat": 25.3548,
  "lng": 51.1839,
  "flag": "🇶🇦",
  "badge": "👑 Absolute Emirate",
  "hoverGradient": "linear-gradient(90deg, #8A1538, #FFFFFF, #8A1538)",
  "heroSubtitle": "Understand the institutional electoral framework of Qatar.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "No, official democratic voting is either non-existent or consultative under the monarchy."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Rwanda: {
  "isHot": false,
  "id": "rw",
  "name": "Rwanda",
  "lat": -1.9403,
  "lng": 29.8739,
  "flag": "🇷🇼",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00A3E0, #FAD201, #20603D)",
  "heroSubtitle": "Understand the institutional electoral framework of Rwanda.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Saint_Kitts_and_Nevis: {
  "isHot": false,
  "id": "kn",
  "name": "Saint Kitts and Nevis",
  "lat": 17.3578,
  "lng": -62.7829,
  "flag": "🇰🇳",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #009E60, #EF3340, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Saint Kitts and Nevis.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Saint_Lucia: {
  "isHot": false,
  "id": "lc",
  "name": "Saint Lucia",
  "lat": 13.9094,
  "lng": -60.9789,
  "flag": "🇱🇨",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #009E60, #FCD116, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Saint Lucia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Saint_Vincent: {
  "isHot": false,
  "id": "vc",
  "name": "Saint Vincent",
  "lat": 12.9843,
  "lng": -61.2872,
  "flag": "🇻🇨",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #007A3D, #FCD116, #00209F)",
  "heroSubtitle": "Understand the institutional electoral framework of Saint Vincent.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Samoa: {
  "isHot": false,
  "id": "ws",
  "name": "Samoa",
  "lat": -13.759,
  "lng": -172.1046,
  "flag": "🇼🇸",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #D2143A, #00209F, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Samoa.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  San_Marino: {
  "isHot": false,
  "id": "sm",
  "name": "San Marino",
  "lat": 43.9424,
  "lng": 12.4578,
  "flag": "🇸🇲",
  "badge": "🔵 Direct Parliamentary",
  "hoverGradient": "linear-gradient(90deg, #FFFFFF, #00A3E0, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of San Marino.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Sao_Tome: {
  "isHot": false,
  "id": "st",
  "name": "Sao Tome",
  "lat": 0.1864,
  "lng": 6.6131,
  "flag": "🇸🇹",
  "badge": "🔴 Semi-Presidential",
  "hoverGradient": "linear-gradient(90deg, #107B1E, #FFCD00, #DE2110)",
  "heroSubtitle": "Understand the institutional electoral framework of Sao Tome.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Saudi_Arabia: {
  "isHot": false,
  "id": "sa",
  "name": "Saudi Arabia",
  "lat": 23.8859,
  "lng": 45.0792,
  "flag": "🇸🇦",
  "badge": "👑 Absolute Monarchy",
  "hoverGradient": "linear-gradient(90deg, #006C35, #FFFFFF, #006C35)",
  "heroSubtitle": "Understand the institutional electoral framework of Saudi Arabia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "No, official democratic voting is either non-existent or consultative under the monarchy."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Seychelles: {
  "isHot": false,
  "id": "sc",
  "name": "Seychelles",
  "lat": -4.6796,
  "lng": 55.492,
  "flag": "🇸🇨",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #002F6C, #FFD100, #D80027)",
  "heroSubtitle": "Understand the institutional electoral framework of Seychelles.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Sierra_Leone: {
  "isHot": false,
  "id": "sl",
  "name": "Sierra Leone",
  "lat": 8.4606,
  "lng": -11.7799,
  "flag": "🇸🇱",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #1EB53A, #FFFFFF, #0072C6)",
  "heroSubtitle": "Understand the institutional electoral framework of Sierra Leone.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Solomon_Islands: {
  "isHot": false,
  "id": "sb",
  "name": "Solomon Islands",
  "lat": -9.6457,
  "lng": 160.1562,
  "flag": "🇸🇧",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #00209F, #FFD100, #007A3D)",
  "heroSubtitle": "Understand the institutional electoral framework of Solomon Islands.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Somalia: {
  "isHot": false,
  "id": "so",
  "name": "Somalia",
  "lat": 5.1521,
  "lng": 46.1996,
  "flag": "🇸🇴",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #4189DD, #FFFFFF, #4189DD)",
  "heroSubtitle": "Understand the institutional electoral framework of Somalia.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  South_Sudan: {
  "isHot": false,
  "id": "ss",
  "name": "South Sudan",
  "lat": 6.877,
  "lng": 31.307,
  "flag": "🇸🇸",
  "badge": "🔴 Presidential Transitional",
  "hoverGradient": "linear-gradient(90deg, #000000, #C8102E, #007A33)",
  "heroSubtitle": "Understand the institutional electoral framework of South Sudan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Sudan: {
  "isHot": false,
  "id": "sd",
  "name": "Sudan",
  "lat": 12.8628,
  "lng": 30.2176,
  "flag": "🇸🇩",
  "badge": "⚡ Transitional Council",
  "hoverGradient": "linear-gradient(90deg, #C8102E, #FFFFFF, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Sudan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Suriname: {
  "isHot": false,
  "id": "sr",
  "name": "Suriname",
  "lat": 3.9193,
  "lng": -56.0278,
  "flag": "🇸🇷",
  "badge": "🔴 Presidential Assembly",
  "hoverGradient": "linear-gradient(90deg, #007A33, #C8102E, #FFC72C)",
  "heroSubtitle": "Understand the institutional electoral framework of Suriname.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Syria: {
  "isHot": false,
  "id": "sy",
  "name": "Syria",
  "lat": 34.8021,
  "lng": 38.9968,
  "flag": "🇸🇾",
  "badge": "🔴 Presidential Republic",
  "hoverGradient": "linear-gradient(90deg, #C8102E, #FFFFFF, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Syria.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Tajikistan: {
  "isHot": false,
  "id": "tj",
  "name": "Tajikistan",
  "lat": 38.861,
  "lng": 71.2761,
  "flag": "🇹🇯",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #C8102E, #FFFFFF, #009543)",
  "heroSubtitle": "Understand the institutional electoral framework of Tajikistan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Tanzania: {
  "isHot": false,
  "id": "tz",
  "name": "Tanzania",
  "lat": -6.369,
  "lng": 34.8888,
  "flag": "🇹🇿",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #1EB53A, #FCD116, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Tanzania.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Togo: {
  "isHot": false,
  "id": "tg",
  "name": "Togo",
  "lat": 8.6195,
  "lng": 0.8248,
  "flag": "🇹🇬",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #006A4E, #FFC72C, #D2143A)",
  "heroSubtitle": "Understand the institutional electoral framework of Togo.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Tonga: {
  "isHot": false,
  "id": "to",
  "name": "Tonga",
  "lat": -21.1789,
  "lng": -175.1982,
  "flag": "🇹🇴",
  "badge": "👑 Constitutional Monarchy",
  "hoverGradient": "linear-gradient(90deg, #C1272D, #FFFFFF, #C1272D)",
  "heroSubtitle": "Understand the institutional electoral framework of Tonga.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Trinidad_and_Tobago: {
  "isHot": false,
  "id": "tt",
  "name": "Trinidad and Tobago",
  "lat": 10.6918,
  "lng": -61.2225,
  "flag": "🇹🇹",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #E00000, #000000, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of Trinidad and Tobago.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Turkmenistan: {
  "isHot": false,
  "id": "tm",
  "name": "Turkmenistan",
  "lat": 38.9697,
  "lng": 59.5563,
  "flag": "🇹🇲",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #009A44, #C8102E, #FFD700)",
  "heroSubtitle": "Understand the institutional electoral framework of Turkmenistan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Tuvalu: {
  "isHot": false,
  "id": "tv",
  "name": "Tuvalu",
  "lat": -7.1095,
  "lng": 177.6493,
  "flag": "🇹🇻",
  "badge": "🔵 Parliamentary Democracy",
  "hoverGradient": "linear-gradient(90deg, #00A3E0, #FFC72C, #C8102E)",
  "heroSubtitle": "Understand the institutional electoral framework of Tuvalu.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Uganda: {
  "isHot": false,
  "id": "ug",
  "name": "Uganda",
  "lat": 1.3733,
  "lng": 32.2903,
  "flag": "🇺🇬",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #000000, #FCD116, #E30A17)",
  "heroSubtitle": "Understand the institutional electoral framework of Uganda.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  United_Arab_Emirates: {
  "isHot": false,
  "id": "ae",
  "name": "United Arab Emirates",
  "lat": 23.4241,
  "lng": 53.8478,
  "flag": "🇦🇪",
  "badge": "👑 Federal Monarchy",
  "hoverGradient": "linear-gradient(90deg, #FF0000, #00732F, #FFFFFF)",
  "heroSubtitle": "Understand the institutional electoral framework of United Arab Emirates.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Uzbekistan: {
  "isHot": false,
  "id": "uz",
  "name": "Uzbekistan",
  "lat": 41.3775,
  "lng": 64.5853,
  "flag": "🇺🇿",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #00C5FF, #FFFFFF, #1EB53A)",
  "heroSubtitle": "Understand the institutional electoral framework of Uzbekistan.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Vanuatu: {
  "isHot": false,
  "id": "vu",
  "name": "Vanuatu",
  "lat": -15.3767,
  "lng": 166.9592,
  "flag": "🇻🇺",
  "badge": "🔵 Parliamentary Republic",
  "hoverGradient": "linear-gradient(90deg, #CE1126, #FCD116, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Vanuatu.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Vatican_City: {
  "isHot": false,
  "id": "va",
  "name": "Vatican City",
  "lat": 41.9029,
  "lng": 12.4534,
  "flag": "🇻🇦",
  "badge": "⚡ Absolute Theocracy",
  "hoverGradient": "linear-gradient(90deg, #FFE000, #FFFFFF, #FFE000)",
  "heroSubtitle": "Understand the institutional electoral framework of Vatican City.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Royal Decree & Council Selection",
      "description": "The monarch or ruling assembly issues royal decrees appointing representatives to advisory councils."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Consultation Process",
      "description": "Regional assemblies submit recommendations for local leadership candidates."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Advisory Elections",
      "description": "Elections are held for partial consultative chambers (where applicable) under strict sovereign oversight."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Sovereign Ratification",
      "description": "The ruling monarch or council reviews and officially ratifies the newly selected leadership panels."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "No, official democratic voting is either non-existent or consultative under the monarchy."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Venezuela: {
  "isHot": false,
  "id": "ve",
  "name": "Venezuela",
  "lat": 6.4238,
  "lng": -66.5897,
  "flag": "🇻🇪",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #FCD116, #003893, #C8102E)",
  "heroSubtitle": "Understand the institutional electoral framework of Venezuela.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Vietnam: {
  "isHot": false,
  "id": "vn",
  "name": "Vietnam",
  "lat": 14.0583,
  "lng": 108.2772,
  "flag": "🇻🇳",
  "badge": "🔴 Single-Party Socialist",
  "hoverGradient": "linear-gradient(90deg, #DA251D, #FFFF00, #DA251D)",
  "heroSubtitle": "Understand the institutional electoral framework of Vietnam.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Yemen: {
  "isHot": false,
  "id": "ye",
  "name": "Yemen",
  "lat": 15.5527,
  "lng": 48.5164,
  "flag": "🇾🇪",
  "badge": "⚡ Transitional Regime",
  "hoverGradient": "linear-gradient(90deg, #CE1126, #FFFFFF, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Yemen.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
},
  Zimbabwe: {
  "isHot": false,
  "id": "zw",
  "name": "Zimbabwe",
  "lat": -19.0154,
  "lng": 29.1549,
  "flag": "🇿🇼",
  "badge": "🔴 Presidential System",
  "hoverGradient": "linear-gradient(90deg, #318A12, #FCD116, #000000)",
  "heroSubtitle": "Understand the institutional electoral framework of Zimbabwe.",
  "timeline": [
    {
      "phase": "Phase 01",
      "color": "#333333",
      "title": "Electoral Registration",
      "description": "Eligible citizens register on the national database, establishing residency and ID validation."
    },
    {
      "phase": "Phase 02",
      "color": "#666666",
      "title": "Candidate Nominations & Campaigns",
      "description": "Registered political parties and independent candidates file papers and launch public campaigns."
    },
    {
      "phase": "Phase 03",
      "color": "#999999",
      "title": "Nationwide Polling",
      "description": "Voters visit designated local booths to securely cast ballots using electronic systems or paper votes."
    },
    {
      "phase": "Phase 04",
      "color": "#333333",
      "title": "Ballot Counting & Results",
      "description": "Votes are calculated under scrutiny by observers, and winning candidates are officially certified."
    }
  ],
  "faqs": [
    {
      "q": "Is voting compulsory in this nation?",
      "a": "In most standard democracies, voting is considered a civic duty but is not strictly compulsory unless specified."
    },
    {
      "q": "How are votes cast securely?",
      "a": "Votes are cast using paper ballots or electronic voting consoles, audited by neutral domestic and international observers."
    },
    {
      "q": "Who manages the electoral process?",
      "a": "The national processes are overseen by an independent, central electoral department or national supreme court."
    }
  ]
}
};