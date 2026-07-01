import { useState, useEffect, useRef } from 'react'
import './index.css'
import './App.css'
import { electionData } from './data/electionData'
import CivicBot from './components/CivicBot'
import VotingSimulator from './components/VotingSimulator'
import ElectionHistory from './components/ElectionHistory'


const uiDict = {
  en: {
    motionOn: "⚪ Rotation On",
    motionOff: "🟢 Rotation Off",
    back: "Back",
    viewTimeline: "View Timeline",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}>Understand the <br/><span className="gradient-text">{name} Election</span> Process</span>,
    readInEnglish: "Read in English",
    faqTitle: (name) => `${name} Voter FAQs`,
    faqSubtitle: "Click on a card below to reveal answers to common queries.",
    selectLanguage: "Select Preferred Language",
    electoralProfile: "Electoral Profile",
    votingAge: "Voting Age",
    compulsory: "Compulsory",
    electoralSystem: "Electoral System",
    frequency: "Frequency",
    upcomingElection: "Upcoming Election",
    electionHistory: "Election History",
    historySubtitle: "View past seat results",
    compareSystemWith: "Compare with another country:",
    selectCountry: "Select Country",
    proceduresTitle: "Key Procedures",
    nextScenario: "Next Scenario",
    score: "Score",
    truthShieldTitle: "Truth Shield",
    spotDisinfo: "Spot the Election Disinformation",
    disinfoSubtitle: "Test your ability to distinguish real election guidelines from seasonal fake news.",
    accuracy: "Accuracy",
    statusActive: "Status: Active Challenge",
    verifiedReal: "Verified Real",
    disinfoFake: "Disinformation / Fake",
    correct: "Correct!",
    incorrect: "Incorrect / Dangerous!",
    realNews: "THIS IS REAL NEWS",
    fakeNews: "THIS IS FAKE NEWS",
    scenario: "Scenario",
    of: "of",
    reset: "Reset",
    compareSystems: "Compare Systems:",
    comparing: "Comparing",
    vs: "vs",
    democracyStats: "Democracy Stats",
    electionCycle: "Election Cycle",
    openBooth: "Open Voting Booth",
    closeBooth: "Close Voting Booth",
    castSimulatedVotes: "Cast simulated votes"
  },
  fr: {
    motionOn: "⚪ Rotation Activée",
    motionOff: "🟢 Rotation Désactivée",
    back: "Retour",
    viewTimeline: "Voir la Chronologie",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}>Comprendre le <br/><span className="gradient-text">processus électoral</span> de la {name}</span>,
    readInEnglish: "Lire en Anglais",
    faqTitle: (name) => `FAQ des Électeurs - ${name}`,
    faqSubtitle: "Cliquez sur une carte ci-dessous pour révéler les réponses aux questions courantes.",
    selectLanguage: "Sélectionner la langue",
    electoralProfile: "Profil Électoral",
    votingAge: "Âge de vote",
    compulsory: "Obligatoire",
    electoralSystem: "Système électoral",
    frequency: "Fréquence",
    upcomingElection: "Prochaine Élection",
    electionHistory: "Historique des élections",
    historySubtitle: "Voir les résultats passés",
    compareSystemWith: "Comparer avec un autre pays :",
    selectCountry: "Sélectionner le pays",
    proceduresTitle: "Procédures Clés",
    nextScenario: "Scénario Suivant",
    score: "Score",
    truthShieldTitle: "Bouclier de Vérité",
    spotDisinfo: "Repérer la désinformation électorale",
    disinfoSubtitle: "Testez votre capacité à distinguer les vraies directives des fausses informations saisonnières.",
    accuracy: "Précision",
    statusActive: "Statut : Défi actif",
    verifiedReal: "Vérifié Réel",
    disinfoFake: "Désinformation / Faux",
    correct: "Correct !",
    incorrect: "Incorrect / Dangereux !",
    realNews: "CECI EST UNE VRAIE NOUVELLE",
    fakeNews: "CECI EST UNE FAUSSE NOUVELLE",
    scenario: "Scénario",
    of: "sur",
    reset: "Réinitialiser",
    compareSystems: "Comparer les systèmes :",
    comparing: "Comparaison de",
    vs: "contre",
    democracyStats: "Statistiques démocratiques",
    electionCycle: "Cycle électoral",
    openBooth: "Ouvrir l'isoloir",
    closeBooth: "Fermer l'isoloir",
    castSimulatedVotes: "Voter virtuellement"
  },
  de: {
    motionOn: "⚪ Rotation Ein",
    motionOff: "🟢 Rotation Aus",
    back: "Zurück",
    viewTimeline: "Zeitachse Anzeigen",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}>Verstehen Sie den <br/><span className="gradient-text">Wahlprozess</span> in {name}</span>,
    readInEnglish: "Auf Englisch Lesen",
    faqTitle: (name) => `${name} Wähler-FAQ`,
    faqSubtitle: "Klicken Sie auf eine Karte unten, um Antworten auf häufige Fragen zu erhalten.",
    selectLanguage: "Bevorzugte Sprache auswählen",
    electoralProfile: "Wahlprofil",
    votingAge: "Wahlalter",
    compulsory: "Pflichtwahl",
    electoralSystem: "Wahlsystem",
    frequency: "Häufigkeit",
    upcomingElection: "Nächste Wahl",
    electionHistory: "Wahlhistorie",
    historySubtitle: "Vergangene Ergebnisse anzeigen",
    compareSystemWith: "Mit anderem Land vergleichen:",
    selectCountry: "Land auswählen",
    proceduresTitle: "Wichtige Verfahren",
    nextScenario: "Nächstes Szenario",
    score: "Punktzahl",
    truthShieldTitle: "Wahrheitsschild",
    spotDisinfo: "Wahl-Desinformation erkennen",
    disinfoSubtitle: "Testen Sie Ihre Fähigkeit, echte Wahlrichtlinien von saisonalen Falschmeldungen zu unterscheiden.",
    accuracy: "Genauigkeit",
    statusActive: "Status: Aktive Herausforderung",
    verifiedReal: "Verifiziert Echt",
    disinfoFake: "Desinformation / Gefälscht",
    correct: "Richtig!",
    incorrect: "Falsch / Gefährlich!",
    realNews: "DIES SIND ECHTE NACHRICHTEN",
    fakeNews: "DIES SIND FALSCHMELDUNGEN",
    scenario: "Szenario",
    of: "von",
    reset: "Zurücksetzen",
    compareSystems: "Systeme vergleichen:",
    comparing: "Vergleich von",
    vs: "gegen",
    democracyStats: "Demokratie-Statistiken",
    electionCycle: "Wahlzyklus",
    openBooth: "Wahlkabine öffnen",
    closeBooth: "Wahlkabine schließen",
    castSimulatedVotes: "Simulierte Stimme abgeben"
  },
  jp: {
    motionOn: "⚪ 回転 オン",
    motionOff: "🟢 回転 オフ",
    back: "戻る",
    viewTimeline: "タイムライン",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span>の <br/>選挙プロセスを理解する</span>,
    readInEnglish: "英語で読む",
    faqTitle: (name) => `${name} 有権者 FAQ`,
    faqSubtitle: "よくある質問の回答を表示するには、下のカードをクリックしてください。",
    selectLanguage: "言語を選択",
    electoralProfile: "選挙プロフィール",
    votingAge: "投票年齢",
    compulsory: "義務投票",
    electoralSystem: "選挙制度",
    frequency: "周期",
    upcomingElection: "次回の選挙",
    electionHistory: "選挙履歴",
    historySubtitle: "過去の議席結果を表示",
    compareSystemWith: "他の国と比較:",
    selectCountry: "国を選択",
    proceduresTitle: "主要な手順",
    nextScenario: "次のシナリオ",
    score: "スコア",
    truthShieldTitle: "真実の盾",
    spotDisinfo: "選挙の虚偽情報を見破る",
    disinfoSubtitle: "公式の選挙ガイドラインと季節的なフェイクニュースを区別する能力をテストします。",
    accuracy: "正確性",
    statusActive: "ステータス：アクティブなチャレンジ",
    verifiedReal: "確認された真実",
    disinfoFake: "虚偽情報 / フェイク",
    correct: "正解！",
    incorrect: "不正解 / 危険！",
    realNews: "これは真実のニュースです",
    fakeNews: "これはフェイクニュースです",
    scenario: "シナリオ",
    of: "/",
    reset: "リセット",
    compareSystems: "システム比較:",
    comparing: "比較中:",
    vs: "対",
    democracyStats: "民主主義の統計",
    electionCycle: "選挙サイクル",
    openBooth: "投票ブースを開く",
    closeBooth: "投票ブースを閉じる",
    castSimulatedVotes: "模擬投票を行う"
  },
  br: {
    motionOn: "⚪ Rotação Lig.",
    motionOff: "🟢 Rotação Des.",
    back: "Voltar",
    viewTimeline: "Ver Linha do Tempo",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}>Entenda o <br/><span className="gradient-text">Processo Eleitoral</span> do {name}</span>,
    faqTitle: (name) => `FAQ do Eleitor - ${name}`,
    faqSubtitle: "Clique em um cartão abaixo para revelar respostas a dúvidas comuns.",
    selectLanguage: "Selecionar Idioma",
    electoralProfile: "Perfil Eleitoral",
    votingAge: "Idade de Votação",
    compulsory: "Obrigatório",
    electoralSystem: "Sistema Eleitoral",
    frequency: "Frequência",
    upcomingElection: "Próxima Eleição",
    electionHistory: "Histórico Eleitoral",
    historySubtitle: "Ver resultados anteriores",
    compareSystemWith: "Comparar com outro país:",
    selectCountry: "Selecionar País",
    proceduresTitle: "Procedimentos Principais",
    nextScenario: "Próximo Cenário",
    score: "Pontuação",
    truthShieldTitle: "Escudo da Verdade",
    spotDisinfo: "Identificar a Desinformação Eleitoral",
    disinfoSubtitle: "Teste sua habilidade em distinguir diretrizes eleitorais reais de notícias falsas sazonais.",
    accuracy: "Precisão",
    statusActive: "Status: Desafio Ativo",
    verifiedReal: "Verdadeiro Verificado",
    disinfoFake: "Desinformação / Falso",
    correct: "Correto!",
    incorrect: "Incorreto / Perigoso!",
    realNews: "ESTA É UMA NOTÍCIA REAL",
    fakeNews: "ESTA É UMA NOTÍCIA FALSA",
    scenario: "Cenário",
    of: "de",
    reset: "Redefinir",
    compareSystems: "Comparar Sistemas:",
    comparing: "Comparando",
    vs: "vs",
    democracyStats: "Estatísticas de Democracia",
    electionCycle: "Ciclo Eleitoral",
    openBooth: "Abrir Cabine de Votação",
    closeBooth: "Fechar Cabine de Votação",
    castSimulatedVotes: "Depositar votos simulados"
  },
  hi: {
    motionOn: "⚪ गति चालू", motionOff: "🟢 गति बंद",
    back: "वापस", viewTimeline: "टाइमलाइन देखें",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span> की <br/>चुनाव प्रक्रिया समझें</span>,
    faqTitle: (name) => `${name} मतदाता FAQ`, faqSubtitle: "सामान्य प्रश्नों के उत्तर देखने के लिए नीचे दिए गए कार्ड पर क्लिक करें।",
    selectLanguage: "पसंदीदा भाषा चुनें",
    electoralProfile: "चुनावी प्रोफाइल",
    votingAge: "मतदान की आयु",
    compulsory: "अनिवार्य",
    electoralSystem: "चुनावी प्रणाली",
    frequency: "आवृत्ति",
    upcomingElection: "आगामी चुनाव",
    electionHistory: "चुनाव इतिहास",
    historySubtitle: "पिछले सीट परिणाम देखें",
    compareSystemWith: "दूसरे देश के साथ तुलना करें:",
    selectCountry: "देश चुनें",
    proceduresTitle: "मुख्य प्रक्रियाएं",
    nextScenario: "अगला परिदृश्य",
    score: "स्कोर",
    truthShieldTitle: "सत्य शील्ड",
    spotDisinfo: "चुनाव दुष्प्रचार को पहचानें",
    disinfoSubtitle: "मौसमी फर्जी खबरों से वास्तविक चुनाव दिशानिर्देशों को अलग करने की अपनी क्षमता का परीक्षण करें।",
    accuracy: "सटीकता",
    statusActive: "स्थिति: सक्रिय चुनौती",
    verifiedReal: "सत्यापित सत्य",
    disinfoFake: "दुष्प्रचार / फर्जी",
    correct: "सही!",
    incorrect: "गलत / खतरनाक!",
    realNews: "यह वास्तविक समाचार है",
    fakeNews: "यह फर्जी खबर है",
    scenario: "परिदृश्य",
    of: "का",
    reset: "रीसेट",
    compareSystems: "प्रणालियों की तुलना करें:",
    comparing: "तुलना",
    vs: "बनाम",
    democracyStats: "लोकतंत्र आँकड़े",
    electionCycle: "चुनाव चक्र",
    openBooth: "वोटिंग बूथ खोलें",
    closeBooth: "वोटिंग बूथ बंद करें",
    castSimulatedVotes: "सिम्युलेटेड वोट डालें"
  },
  bn: {
    motionOn: "⚪ মোশন চালু", motionOff: "🟢 মোশন বন্ধ",
    back: "ফিরে যান", viewTimeline: "টাইমলাইন দেখুন",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span> এর <br/>নির্বাচন প্রক্রিয়া বুঝুন</span>,
    faqTitle: (name) => `${name} ভোটার FAQ`, faqSubtitle: "সাধারণ প্রশ্নের উত্তর দেখতে নিচের কার্ডে ক্লিক করুন।",
    selectLanguage: "পছন্দসই ভাষা নির্বাচন করুন",
    electoralProfile: "নির্বাচনী প্রোফাইল",
    votingAge: "ভোটের বয়স",
    compulsory: "বাধ্যতামূলক",
    electoralSystem: "নির্বাচনী ব্যবস্থা",
    frequency: "ফ্রিকোয়েন্সি",
    upcomingElection: "আসন্ন নির্বাচন",
    electionHistory: "নির্বাচনের ইতিহাস",
    historySubtitle: "পূর্ববর্তী আসনের ফলাফল দেখুন",
    compareSystemWith: "অন্য দেশের সাথে তুলনা করুন:",
    selectCountry: "দেশ নির্বাচন করুন",
    proceduresTitle: "প্রধান প্রক্রিয়াসমূহ",
    nextScenario: "পরবর্তী দৃশ্যপট",
    score: "স্কোর",
    truthShieldTitle: "সত্য ঢাল",
    spotDisinfo: "নির্বাচনী অপপ্রচার চিহ্নিত করুন",
    disinfoSubtitle: "মৌসুমী ভুয়ো খবর থেকে আসল নির্বাচনী নির্দেশিকা আলাদা করার ক্ষমতা পরীক্ষা করুন।",
    accuracy: "নির্ভুলতা",
    statusActive: "অবস্থা: सक्रिय চ্যালেঞ্জ",
    verifiedReal: "যাচাইকৃত সত্য",
    disinfoFake: "অপপ্রচার / ভুয়ো",
    correct: "সঠিক!",
    incorrect: "ভুল / বিপজ্জনক!",
    realNews: "এটি আসল খবর",
    fakeNews: "এটি ভুয়ো খবর",
    scenario: "দৃশ্যপট",
    of: "এর",
    reset: "রিসেট",
    compareSystems: "ব্যবস্থার তুলনা করুন:",
    comparing: "তুলনা করা হচ্ছে",
    vs: "বनाम",
    democracyStats: "গণতন্ত্রের পরিসংখ্যান",
    electionCycle: "নির্বাচনী চক্র",
    openBooth: "ভোটদান বুথ খুলুন",
    closeBooth: "ভোটদান বুথ বন্ধ করুন",
    castSimulatedVotes: "অনুকরণীয় ভোট দিন"
  },
  ta: {
    motionOn: "⚪ இயக்கம் ஆன்", motionOff: "🟢 இயக்கம் ஆஃப்",
    back: "பின்செல்", viewTimeline: "காலக்கோடு",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span> <br/>தேர்தல் செயல்முறையை புரிந்து கொள்ளுங்கள்</span>,
    faqTitle: (name) => `${name} வாக்காளர் FAQ`, faqSubtitle: "பொதுவான கேள்விகளுக்கு பதில்களைக் காண கீழே உள்ள அட்டையைக் கிளிக் செய்க.",
    selectLanguage: "விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்",
    electoralProfile: "தேர்தல் சுயவிவரம்",
    votingAge: "வாக்களிக்கும் வயது",
    compulsory: "கட்டாய வாக்களிப்பு",
    electoralSystem: "தேர்தல் முறைமை",
    frequency: "அதிர்வெண்",
    upcomingElection: "அடுத்த தேர்தல்",
    electionHistory: "தேர்தல் வரலாறு",
    historySubtitle: "கடந்தகால ஆசன முடிவுகளைக் காண்க",
    compareSystemWith: "மற்றொரு நாட்டுடன் ஒப்பிடுக:",
    selectCountry: "நாட்டைத் தேர்ந்தெடுக்கவும்",
    proceduresTitle: "முக்கிய நடைமுறைகள்",
    nextScenario: "அடுத்த சூழ்நிலை",
    score: "மதிப்பெண்",
    truthShieldTitle: "உண்மை கவசம்",
    spotDisinfo: "தேர்தல் தவறான தகவல்களைக் கண்டறிதல்",
    disinfoSubtitle: "பருவகால போலி செய்திகளில் இருந்து உண்மையான தேர்தல் வழிகாட்டுதல்களை வேறுபடுத்தி அறியும் உங்கள் திறனை சோதிக்கவும்.",
    accuracy: "துல்லியம்",
    statusActive: "நிலை: செயலில் உள்ள சவால்",
    verifiedReal: "சரிபார்க்கப்பட்ட உண்மை",
    disinfoFake: "தவறான தகவல் / போலி",
    correct: "சரி!",
    incorrect: "தவறு / ஆபத்தானது!",
    realNews: "இது உண்மையான செய்தி",
    fakeNews: "இது போli செய்தி",
    scenario: "சூழ்நிலை",
    of: "இல்",
    reset: "மீட்டமை",
    compareSystems: "முறைகளை ஒப்பிடுக:",
    comparing: "ஒப்பிடுதல்",
    vs: "எதிர்",
    democracyStats: "ஜனநாயக புள்ளிவிவரங்கள்",
    electionCycle: "தேர்தல் சுழற்சி",
    openBooth: "வாக்குச்சாவடியைத் திறக்கவும்",
    closeBooth: "வாக்குச்சாவடியை மூடவும்",
    castSimulatedVotes: "உருவகப்படுத்தப்பட்ட வாக்குகளை செலுத்துங்கள்"
  },
  mr: {
    motionOn: "⚪ गती चालू", motionOff: "🟢 गती बंद",
    back: "मागे", viewTimeline: "टाइमलाइन पहा",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span> ची <br/>निवडणूक प्रक्रिया समजून घ्या</span>,
    faqTitle: (name) => `${name} मतदार FAQ`, faqSubtitle: "सामान्य प्रश्नांची उत्तरे पाहण्यासाठी खालील कार्डवर क्लिक करा.",
    selectLanguage: "पसंतीची भाषा निवडा",
    electoralProfile: "निवडणूक प्रोफाइल",
    votingAge: "मतदानाचे वय",
    compulsory: "सक्तीचे",
    electoralSystem: "निवडणूक पद्धत",
    frequency: "वारंवारता",
    upcomingElection: "आगामी निवडणूक",
    electionHistory: "निवडणूक इतिहास",
    historySubtitle: "मागील जागांचे निकाल पहा",
    compareSystemWith: "दुसऱ्या देशाशी तुलना करा:",
    selectCountry: "देश निवडा",
    proceduresTitle: "मुख्य प्रक्रिया",
    nextScenario: "पुढील परिस्थिती",
    score: "धावसंख्या",
    truthShieldTitle: "सत्य ढाल",
    spotDisinfo: "निवडणूक चुकीची माहिती ओळखा",
    disinfoSubtitle: "हंगामी बनावट बातम्यांमधून वास्तविक निवडणूक मार्गदर्शक तत्त्वे वेगळे करण्याच्या तुमच्या क्षमतेची चाचणी घ्या.",
    accuracy: "सटीकता",
    statusActive: "स्थिती: सक्रिय आव्हान",
    verifiedReal: "सत्यापित सत्य",
    disinfoFake: "चुकीची माहिती / बनावट",
    correct: "बरोबर!",
    incorrect: "चुकीचे / धोकादायक!",
    realNews: "ही खरी बातमी आहे",
    fakeNews: "ही बनावट बातमी आहे",
    scenario: "परिस्थिती",
    of: "पैकी",
    reset: "पुन्हा सेट करा",
    compareSystems: "पद्धतींची तुलना करा:",
    comparing: "तुलना करणे",
    vs: "विरुद्ध",
    democracyStats: "लोकशाही आकडेवारी",
    electionCycle: "निवडणूक चक्र",
    openBooth: "मतदान केंद्र उघडा",
    closeBooth: "मतदान केंद्र बंद करा",
    castSimulatedVotes: "सिम्युलेटेड मते टाका"
  },
  te: {
    motionOn: "⚪ మోషన్ ఆన్", motionOff: "🟢 మోషన్ ఆఫ్",
    back: "వెనక్కి", viewTimeline: "టైమ్‌లైన్ చూడండి",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span> <br/>ఎన్నికల ప్రక్రియను అర్థం చేసుకోండి</span>,
    faqTitle: (name) => `${name} ఓటరు FAQ`, faqSubtitle: "సాధారణ ప్రశ్నలకు సమాధానాలను వెల్లడించడానికి దిగువ కార్డుపై క్లిక్ చేయండి."
  },
  gu: {
    motionOn: "⚪ ગતિ ચાલુ", motionOff: "🟢 ગતિ બંધ",
    back: "પાછા જાઓ", viewTimeline: "ટાઇમલાઇન જુઓ",
    heroTitle: (name) => <span style={{ textAlign: 'left' }}><span className="gradient-text">{name}</span> ની <br/>ચૂંટણી પ્રક્રિયા સમજો</span>,
    faqTitle: (name) => `${name} મતદાર FAQ`, faqSubtitle: "સામાન્ય પ્રશ્નોના જવાબો માટે નીચેના કાર્ડ પર ક્લિક કરો."
  }
};

const funFacts = [
  "India's general election involves nearly 1 billion eligible voters, making it the largest democratic exercise in human history.",
  "In Estonia, citizens have been able to cast their legally binding votes online from their own computers since 2005.",
  "Brazil's Urna Eletrônica processes millions of votes in hours, virtually eliminating paper ballots.",
  "Australia enforces compulsory voting; if you are registered and do not vote, you may face a fine.",
  "The US Electoral College has 538 electors; a majority of 270 is required to win the presidency."
];

const truthScenarios = [
  {
    text: "\"Electoral Commission announces that voters can now cast their official ballots via SMS or WhatsApp to avoid long queues!\"",
    isReal: false,
    reason: "No major democracy accepts votes via text messages or social media. Official voting is only conducted through designated polling stations, secure mail-in ballots, or certified government portals (e.g. Estonia's online portal). Always verify registration and voting guidelines on official government sites (.gov/.nic)."
  },
  {
    text: "\"Leaked AI voice note reveals a leading presidential candidate admitting to a corruption scandal 24 hours before voting day.\"",
    isReal: false,
    reason: "AI-generated deepfakes and synthetic audio clips spike during the 'campaign silence' window (often 24-48h before the election) when laws prevent candidates from using media to respond. Verify pre-election leaks through trusted, mainstream journalism outlets that perform strict digital forensics."
  },
  {
    text: "\"The official voter results portal is down due to a cyberattack; all ballots cast in the last 2 hours are void and must be re-cast.\"",
    isReal: false,
    reason: "Even if a public results portal goes offline (e.g., due to a DDoS web attack), the actual votes (whether on paper or air-gapped EVMs) are stored securely offline. Public-facing website downtime never affects or voids physical/digital votes."
  },
  {
    text: "\"Voters registered with a valid residential address can legally request a mail-in/absentee ballot if they are out of the country during election day.\"",
    isReal: true,
    reason: "Most modern democracies offer postal or absentee voting for citizens abroad, provided they register and request it before the state deadline."
  },
  {
    text: "\"To increase turnout, the government has declared that any citizen with a fingerprint scan can vote at any polling station in the country, even if not on the local register.\"",
    isReal: false,
    reason: "Voters must vote at their designated constituency polling place where their name is on the electoral roll to prevent double voting."
  },
  {
    text: "\"Indelible semi-permanent ink is applied to the voter's left index finger at the booth to prevent voter duplication.\"",
    isReal: true,
    reason: "Indelible ink is a standard integrity measure used in countries like India, Indonesia, and Malaysia to physically mark voters who have already voted."
  },
  {
    text: "\"Due to high temperatures, voting hours in District A have been extended to midnight by a local mayoral decree.\"",
    isReal: false,
    reason: "Polling hours are strictly defined by federal election laws and commission orders. Local mayors or municipal officers do not have the legal authority to extend voting times."
  },
  {
    text: "\"If you are standing in line at your designated polling station when the official closing time arrives, you are legally entitled to cast your vote.\"",
    isReal: true,
    reason: "In most democracies (such as the US, UK, and India), anyone already in queue when the polls close must be allowed to vote."
  },
  {
    text: "\"Official Bulletin: Citizens who have lost their physical Voter Card are barred from entering the polling station and cannot vote under any circumstances.\"",
    isReal: false,
    reason: "Most countries allow alternative official government IDs (e.g., Passport, Driver's License, Aadhaar card) to verify identity if the Voter Card is missing."
  },
  {
    text: "\"Voters using electronic voting machines (EVMs) in some countries can inspect a paper slip (VVPAT) printed behind glass to verify their vote was recorded correctly.\"",
    isReal: true,
    reason: "The Voter Verified Paper Audit Trail (VVPAT) prints a physical slip for 7 seconds to let the voter confirm the machine registered their vote correctly."
  },
  {
    text: "\"EXCLUSIVE: A new mobile app developed by the Ministry of Elections lets you verify your political alignment by uploading a photo of your marked ballot paper.\"",
    isReal: false,
    reason: "The ballot is strictly secret. Publishing or uploading a photo of your marked ballot is illegal in most democracies to prevent voter coercion and vote buying."
  },
  {
    text: "\"Independent election observers from the UN or non-partisan domestic organizations are legally permitted to watch the counting process to verify results.\"",
    isReal: true,
    reason: "Non-partisan monitoring is a core international standard to guarantee transparency and validate democratic outcomes."
  }
];


// Helper translation functions
const translateUpcomingElection = (electionStr, lang) => {
  if (!electionStr) return "TBD";
  if (electionStr === "TBD") {
    const tbdMap = {
      en: "TBD", fr: "À déterminer", de: "Noch offen", jp: "未定", br: "A definir",
      hi: "तय होना बाकी", bn: "নির্ধারিত হবে", ta: "தீர்மானிக்கப்படும்", mr: "ठरणे बाकी", te: "నిర్ణయించాల్సి ఉంది", gu: "નક્કી થવાનું બાકી"
    };
    return tbdMap[lang] || tbdMap.en;
  }
  if (electionStr === "Non-Electoral") {
    const neMap = {
      en: "Non-Electoral", fr: "Non-électoral", de: "Keine Wahlen", jp: "非選挙制度", br: "Não eleitoral",
      hi: "गैर-चुनावी", bn: "অ-নির্বাচনী", ta: "தேர்தல் அல்லாதது", mr: "बिगर-निवडणूक", te: "ఎన్నికలు లేవు", gu: "બિન-ચૂંટણીકીય"
    };
    return neMap[lang] || neMap.en;
  }
  const terms = {
    "General Election": {
      en: "General Election", fr: "Élections générales", de: "Bundestagswahl", jp: "総選挙", br: "Eleições gerais",
      hi: "आम चुनाव", bn: "সাধারণ निर्वाचन", ta: "பொதுத் தேர்தல்", mr: "सार्वत्रिक निवडणूक", te: "సార్वंत्रिक ఎన్నికలు", gu: "સામાન્ય ચૂંટણી"
    },
    "Presidential Election": {
      en: "Presidential Election", fr: "Élection présidentielle", de: "Präsidentschaftswahl", jp: "大統領選挙", br: "Eleção presidencial",
      hi: "राष्ट्रपति चुनाव", bn: "রাষ্ট্রপতি নির্বাচন", ta: "ஜனாதிपति தேர்தல்", mr: "राष्ट्रपती निवडणूक", te: "అధ్యక్ష ఎన్నికలు", gu: "રાષ્ટ્રપતિ ચૂંટણી"
    },
    "Federal Election": {
      en: "Federal Election", fr: "Élections fédérales", de: "Bundestagswahl", jp: "連邦選挙", br: "Eleições federais",
      hi: "संघीय चुनाव", bn: "ফেডারেল নির্বাচন", ta: "கூட்டாட்சி தேர்தல்", mr: "संघीय निवडणूक", te: "ఫెడరల్ ఎన్నికలు", gu: "ફેડરલ ચૂંટણી"
    },
    "Legislative Election": {
      en: "Legislative Election", fr: "Élections législatives", de: "Parlamentswahl", jp: "立法選挙", br: "Eleições legislativas",
      hi: "विधायी चुनाव", bn: "আইনসভা নির্বাচন", ta: "சட்டமன்றத் தேர்தல்", mr: "कायदेमंडळ निवडणूक", te: "శాసనసభ ఎన్నికలు", gu: "ધારાસભા ચૂંટણી"
    },
    "Parliamentary Election": {
      en: "Parliamentary Election", fr: "Élections législatives", de: "Parlamentswahl", jp: "議会選挙", br: "Eleições parlamentares",
      hi: "संसदीय चुनाव", bn: "সংসদীয় নির্বাচন", ta: "நாடாளுமன்ற தேர்தல்", mr: "संसदीय निवडणूक", te: "పార్लमेंटरी ఎన్నికలు", gu: "સંસદીય ચૂંટણી"
    },
    "National Assembly": {
      en: "National Assembly", fr: "Assemblée nationale", de: "Nationalversammlung", jp: "国民議会選挙", br: "Assembleia Nacional",
      hi: "राष्ट्रीय सभा चुनाव", bn: "জাতীয় परिषद निर्वाचन", ta: "தேசிய சட்டமன்றத் தேர்தல்", mr: "राष्ट्रीय सभा निवडणूक", te: "జాతీయ అసెంब्ली", gu: "રાષ્ટ્રીય સભા ચૂંટણી"
    },
    "Chamber of Deputies Election": {
      en: "Chamber of Deputies Election", fr: "Élection de la Chambre des députés", de: "Abgeordnetenhauswahl", jp: "代議院選挙", br: "Eleição da Câmara dos Deputados",
      hi: "चेम्बर ऑफ डेप्युटीज चुनाव", bn: "চেম্বার অফ डिप्टीज निर्वाचन", ta: "துணைவர்கள் சபை தேர்தல்", mr: "डेप्युटीज चेंबर निवडणूक", te: "ఛాంబర్ ఆఫ్ డిప్యూటీస్ ఎన్నికలు", gu: "ચેમ્બર ઓફ ડેપ્યુટીઝ ચૂંટણી"
    },
    "State Great Khural Election": {
      en: "State Great Khural Election", fr: "Élection du Grand Khoural de l'État", de: "Staatliche Große Chural-Wahl", jp: "国家大会議選挙", br: "Eleição do Grande Khural do Estado",
      hi: "स्टेट ग्रेट खुराल चुनाव", bn: "স্টেট গ্রেট খুराल নির্বাচন", ta: "மாநில பெரும் குரல் தேர்தல்", mr: "स्टेट ग्रेट खुराल निवडणूक", te: "స్టేట్ గ్రేట్ ఖురాల్ ఎన్నికలు", gu: "સ્ટેટ ગ્રેટ ખુરાલ ચૂંટણી"
    },
    "National Council": {
      en: "National Council", fr: "Conseil national", de: "Nationalratswahl", jp: "国民評議会選挙", br: "Conselho Nacional",
      hi: "राष्ट्रीय परिषद चुनाव", bn: "জাতীয় কাউন্সিল निर्वाचन", ta: "தேசிய கவுன்சில் தேர்தல்", mr: "राष्ट्रीय परिषद निवडणूक", te: "జాతీయ మండలి ఎన్నికలు", gu: "રાષ્ટ્રીય પરિષદ ચૂંટણી"
    },
    "General Council": {
      en: "General Council", fr: "Conseil général", de: "Generalratswahl", jp: "総評議会選挙", br: "Conselho Geral",
      hi: "सामान्य परिषद चुनाव", bn: "सामान्य परिषद निवडणूक", ta: "பொதுக் குழு தேர்தல்", mr: "सामान्य परिषद निवडणूक", te: "జనరल కౌన్సిల్ ఎన్నికలు", gu: "સામાન્ય પરિષદ ચૂંટણી"
    },
    "House of Assembly": {
      en: "House of Assembly", fr: "Assemblée", de: "Abgeordnetenhaus", jp: "衆議院選挙", br: "Assembleia de Deputados",
      hi: "विधानसभा चुनाव", bn: "হাউস অব অ্যাসেম্বলি", ta: "சட்டமன்றத் தேர்தல்", mr: "विधानसभा निवडणूक", te: "హౌస్ ఆఫ్ అసెంబ్లీ", gu: "વિધાનસભા ચૂંટણી"
    },
    "Shura Council": {
      en: "Shura Council", fr: "Conseil de la Choura", de: "Schura-Rat", jp: "諮問評議会選挙", br: "Conselho da Shura",
      hi: "शूरा परिषद", bn: "शूरा काउंसिल", ta: "ஷூரா கவுன்சில்", mr: "शुरा परिषद", te: "ஷூரா కౌన్సిల్", gu: "શૂરા પરિષદ"
    },
    "Consultative Assembly": {
      en: "Consultative Assembly", fr: "Assemblée consultative", de: "Beratende Versammlung", jp: "諮問評議会選挙", br: "Assembleia Consultiva",
      hi: "परामर्शदात्री सभा", bn: "পরামর্শমূলক পরিষদ", ta: "ஆலோசனைச் சபை", mr: "सल्लागार सभा", te: "సంప్రదింపుల అసెంబ్ली", gu: "પરામર્શદાત્રી સભા"
    },
    "Federal National Council": {
      en: "Federal National Council", fr: "Conseil national fédéral", de: "Föderaler Nationalrat", jp: "連邦国民評議会", br: "Conselho Nacional Federal",
      hi: "संघीय राष्ट्रीय परिषद", bn: "फेडरेल नेशनल काउंसिल", ta: "கூட்டடைசி राष्ट्रीय கவுன்சில்", mr: "संघीय राष्ट्रीय परिषद", te: "ఫెడరల్ నేషనल కౌన్సిల్", gu: "ફેડરલ નેશનલ કાઉન્સઇલ"
    },
    "Congressional Election": {
      en: "Congressional Election", fr: "Élections du Congrès", de: "Kongresswahl", jp: "議会選挙", br: "Eleição do Congresso",
      hi: "कांग्रेसी चुनाव", bn: "কংগ্রেসীয় নির্বাচন", ta: "நாடாளுமன்றத் தேர்தல்", mr: "काँग्रेसी निवडणूक", te: "కాంగ్రెస్ ఎన్నికలు", gu: "કોંગ્રેસની ચૂંટણી"
    },
    "NPC Session": {
      en: "NPC Session", fr: "Session de l'APN", de: "NVK-Sitzung", jp: "全国人民代表大会セッション", br: "Sessão da APN",
      hi: "एनपीसी सत्र", bn: "एनपিসি অধিবেশন", ta: "தேசிய மக்கள் காங்கிரஸ் அமர்வு", mr: "एनपीसी सत्र", te: "ఎన్పిసి సెషన్", gu: "એનપીસી સત્ર"
    }
  };

  for (const [key, map] of Object.entries(terms)) {
    if (electionStr.includes(key)) {
      const transWord = map[lang] || map.en;
      const rest = electionStr.replace(key, '').trim();
      return transWord + ' ' + rest;
    }
  }
  return electionStr;
};

const translateCompulsory = (status, lang) => {
  if (!status) return "";
  const mappings = {
    "No": { en: "No", fr: "Non", de: "Nein", jp: "いいえ", br: "Não", hi: "नहीं", bn: "না", ta: "இல்லை", mr: "नाही", te: "లేదు", gu: "ના" },
    "Yes": { en: "Yes", fr: "Oui", de: "Ja", jp: "はい", br: "Sim", hi: "हाँ", bn: "হ্যাँ", ta: "ஆம்", mr: "होय", te: "అవును", gu: "હા" },
    "Yes (18-70)": { en: "Yes (18-70)", fr: "Oui (18-70)", de: "Ja (18-70)", jp: "はい (18-70歳)", br: "Sim (18-70 anos)", hi: "हाँ (18-70)", bn: "হ্যাঁ (১৮-৭০)", ta: "ஆம் (18-70)", mr: "होय (18-70)", te: "అవును (18-70)", gu: "હા (18-70)" }
  };
  return mappings[status]?.[lang] || mappings[status]?.en || status;
};

const translateElectoralSystem = (system, lang) => {
  if (!system) return "";
  const mappings = {
    "Presidential (Electoral College)": {
      en: "Presidential (Electoral College)", fr: "Présidentiel (Collège électoral)", de: "Präsidentiell (Wahlmänner)", jp: "大統領制 (選挙人団)", br: "Presidencial (Colégio Eleitoral)",
      hi: "राष्ट्रपति प्रणाली (इलेक्टोरल कॉलेज)", bn: "রাষ্ট্রপতি নির্বাচন পদ্ধতি (ইলেক্টোরাল कॉलेज)", ta: "ஜனாதிபதி (வாக்காளர் குழு)", mr: "अध्यक्षीय (इलेक्टोरल कॉलेज)", te: "అధ్యక్ష తరహా (ఎలక్టోరల్ కాలేజీ)", gu: "રાષ્ટ્રપતિ પ્રણાલી (ઇલેક્ટોરલ કોલેજ)"
    },
    "Parliamentary (FPTP)": {
      en: "Parliamentary (FPTP)", fr: "Parlementaire (scrutin majoritaire à un tour)", de: "Parlamentarisch (Mehrheitswahl)", jp: "議院内閣制 (小選挙区制)", br: "Parlamentar (FPTP)",
      hi: "संसदीय (एफपीटीपी)", bn: "সংসদীয় (এফপিটিপি)", ta: "நாடாளுமன்றம் (முதலில் கடப்பவர் வெற்றி)", mr: "संसदीय (एफपीटीपी)", te: "పార్లమెంటరీ (ఎఫ్‌పిటిపి)", gu: "સંસદીય (એફપીટીપી)"
    },
    "Parliamentary (Preferential)": {
      en: "Parliamentary (Preferential)", fr: "Parlementaire (vote préférentiel)", de: "Parlamentarisch (Präferenzwahl)", jp: "議院内閣制 (優先順位投票制)", br: "Parlamentar (Voto Preferencial)",
      hi: "संसदीय (वरीयता)", bn: "সংসদীয় (পছন্দমূলক)", ta: "நாடாளுமன்றம் (முன்னுரிமை முறை)", mr: "संसदीय (पसंतीक्रम)", te: "పార్లమెంటరీ (ప్రాధాన్యత విధానం)", gu: "સંસદીય (પસંદગીલક્ષी)"
    },
    "Semi-Presidential (Two-Round)": {
      en: "Semi-Presidential (Two-Round)", fr: "Semi-présidentiel (scrutin à deux tours)", de: "Semipräsidentiell (Zwei-Runden)", jp: "半大統領制 (二回投票制)", br: "Semipresidencial (Dois Turnos)",
      hi: "अर्ध-राष्ट्रपति (दो चरण)", bn: "আধা-রাষ্ট্রপতি (দ্বি-পর্যায়)", ta: "அரை-ஜனாதிபதி (இரண்டு சுற்று)", mr: "निम-अध्यक्षीय (दोन फेऱ्या)", te: "సెమీ-అధ్యక్ష తరహా (రెండు రౌండ్లు)", gu: "અર્ધ-રાષ્ટ્રપતિ (બે તબક્કા)"
    },
    "Parliamentary (MMP)": {
      en: "Parliamentary (MMP)", fr: "Parlementaire (proportionnelle mixte)", de: "Parlamentarisch (Personalisiertes Verhältniswahlrecht)", jp: "議院内閣制 (小選挙区比例代表併用制)", br: "Parlamentar (MMP)",
      hi: "संसदीय (एमएमपी)", bn: "সংসদীয় (एमएमपी)", ta: "நாடாளுமன்றம் (எம்எம்பி)", mr: "संसदीय (एमएमपी)", te: "పార్లమెంటరీ (ఎమ్ఎమ్పి)", gu: "સંસદીય (એમએમપી)"
    },
    "Parliamentary (Mixed)": {
      en: "Parliamentary (Mixed)", fr: "Parlementaire (mixte)", de: "Parlamentarisch (Gemischt)", jp: "議院内閣制 (混合制)", br: "Parlamentar (Misto)",
      hi: "संसदीय (मिश्रित)", bn: "সংসদীয় (মিশ্র)", ta: "நாடாளுமன்றம் (கலப்பு)", mr: "संसदीय (मिश्रित)", te: "పార్లమెంటరీ (మిశ్రమ)", gu: "સંસદીય (મિશ્રિત)"
    },
    "Presidential (Two-Round)": {
      en: "Presidential (Two-Round)", fr: "Présidentiel (scrutin à deux tours)", de: "Präsidentiell (Zwei-Runden)", jp: "大統領制 (二回投票制)", br: "Presidencial (Dois Turnos)",
      hi: "राष्ट्रपति प्रणाली (दो चरण)", bn: "राष्ट्रपति निर्वाचन (দ্বি-पर্যায়)", ta: "ஜனாதிபதி (இரண்டு சுற்று)", mr: "अध्यक्षीय (दोन फेऱ्या)", te: "అధ్యక్ష తరహా (రెండు రౌండ్లు)", gu: "રાષ્ટ્રપતિ પ્રણાલી (બે તબક્કા)"
    },
    "Parliamentary (Proportional)": {
      en: "Parliamentary (Proportional)", fr: "Parlementaire (représentation proportionnelle)", de: "Parlamentarisch (Verhältniswahl)", jp: "議院内閣制 (比例代表制)", br: "Parlamentar (Proporcional)",
      hi: "संसदीय (समानुपातिक)", bn: "সংসদীয় (আনুপাতিক)", ta: "நாடாளுமன்றம் (விகிதாசாரம்)", mr: "संसदीय (समानुपातिक)", te: "పార్లమెంటరీ (సమాన నిష్పत्ति)", gu: "સંસદીય (સમાનુપાત)"
    }
  };
  return mappings[system]?.[lang] || mappings[system]?.en || system;
};

const translateFrequency = (freq, lang) => {
  if (!freq) return "";
  const mappings = {
    "Every 4 Years": { en: "Every 4 Years", fr: "Tous les 4 ans", de: "Alle 4 Jahre", jp: "4年ごと", br: "A cada 4 anos", hi: "हर 4 साल में", bn: "प्रति ४ वर्ष पर", ta: "ஒவ்வொரு 4 ஆண்டுகள்", mr: "दर 4 वर्षांनी", te: "ప్రति 4 సంవత్సరాలకు", gu: "દર 4 વર્ષે" },
    "Max 5 Years": { en: "Max 5 Years", fr: "Max 5 ans", de: "Max. 5 Jahre", jp: "最長5年", br: "Máximo 5 anos", hi: "अधिकतम 5 वर्ष", bn: "সর্বোচ্চ ৫ বছর", ta: "அதிகபட்சம் 5 ஆண்டுகள்", mr: "जास्तीत जास्त 5 वर्षे", te: "గరిష్టంగా 5 సంవత్సరాలు", gu: "મહત્તમ 5 વર્ષ" },
    "Max 4 Years": { en: "Max 4 Years", fr: "Max 4 ans", de: "Max. 4 Jahre", jp: "最長4年", br: "Máximo 4 anos", hi: "अधिकतम 4 वर्ष", bn: "সর্বোচ্চ ৪ বছর", ta: "அதிகபட்சம் 4 ஆண்டுகள்", mr: "जास्तीत जास्त 4 वर्षे", te: "గరిష్టంగా 4 సంవత్సరాలు", gu: "મહત્તમ 4 વર્ષ" },
    "Every 3 Years": { en: "Every 3 Years", fr: "Tous les 3 ans", de: "Alle 3 Jahre", jp: "3年ごと", br: "A cada 3 anos", hi: "हर 3 साल में", bn: "প্রতি ৩ বছর পর", ta: "ஒவ்வொரு 3 ஆண்டுகள்", mr: "दर 3 वर्षांनी", te: "ప్రति 3 సంవత్సరాలకు", gu: "દર 3 વર્ષે" },
    "Every 5 Years": { en: "Every 5 Years", fr: "Tous les 5 ans", de: "Alle 5 Jahre", jp: "5年ごと", br: "A cada 5 anos", hi: "हर 5 साल में", bn: "প্রতি ৫ বছর পর", ta: "ஒவ்வொரு 5 ஆண்டுகள்", mr: "दर 5 वर्षांनी", te: "प्रति 5 సంవత్సరాలకు", gu: "દર 5 વર્ષે" },
    "Every 6 Years": { en: "Every 6 Years", fr: "Tous les 6 ans", de: "Alle 6 Jahre", jp: "6年ごと", br: "A cada 6 anos", hi: "हर 6 साल में", bn: "प्रति ৬ বছর পর", ta: "ஒவ்வொரு 6 ஆண்டுகள்", mr: "दर 6 वर्षांनी", te: "प्रति 6 సంవత్సరాలకు", gu: "દર 6 वर्षे" },
    "Every 4-5 Years": { en: "Every 4-5 Years", fr: "Tous les 4-5 ans", de: "Alle 4-5 Jahre", jp: "4〜5年ごと", br: "A cada 4-5 anos", hi: "हर 4-5 साल में", bn: "প্রতি ৪-৫ বছর পর", ta: "ஒவ்வொரு 4-5 ஆண்டுகள்", mr: "दर 4-5 वर्षांनी", te: "ప్రति 4-5 సంవత్సరాలకు", gu: "દર 4-5 વર્ષે" }
  };
  return mappings[freq]?.[lang] || mappings[freq]?.en || freq;
};

const translateBadge = (badge, lang) => {
  if (!badge) return "";
  const emoji = badge.match(/(🔴|🔵|🟢|👑|🗳️|⏳|⚠️|⚡|⚪)/u)?.[0] || "";
  const system = badge.replace(/(🔴|🔵|🟢|👑|🗳️|⏳|⚠️|⚡|⚪)/gu, '').trim();
  const mappings = {
    "Absolute Monarchy": { en: "Absolute Monarchy", fr: "Monarchie absolue", de: "Absolute Monarchie", jp: "絶対君主制", br: "Monarquia Absoluta", hi: "पूर्ण राजशाही", bn: "পরম রাজতন্ত্র", ta: "முழுமையான முடியाட்சி", mr: "हुकूमशाही राजेशाही", te: "పూర్ति రాజరికం", gu: "સંપૂર્ણ રાજાશાહી" },
    "Parliamentary Republic": { en: "Parliamentary Republic", fr: "République parlementaire", de: "Parlamentarische Republik", jp: "議会制共和国", br: "República Parlamentar", hi: "संसदीय गणराज्य", bn: "সংসদীয় প্রজাতন্ত্র", ta: "நாடாளுமன்ற குடியரசு", mr: "संसदीय प्रजासत्ताक", te: "పార్లమెంటరీ रिपब्लिक", gu: "સંસદીય પ્રજાસત્તાક" },
    "Presidential System": { en: "Presidential System", fr: "Régime présidentiel", de: "Präsidentielles System", jp: "大統領制", br: "Sistema Presidencialista", hi: "राष्ट्रपति प्रणाली", bn: "রাষ্ট্রপতি শাসিত শাসনব্যবস্থা", ta: "ஜனாதிபதி முறைமை", mr: "अध्यक्षीय प्रणाली", te: "అధ్యక్ష తరహా విధానం", gu: "રાષ્ટ્રપતિ પ્રણાલી" },
    "Transitional Regime": { en: "Transitional Regime", fr: "Régime de transition", de: "Übergangsregime", jp: "移行期政権", br: "Regime de Transição", hi: "संक्रमणकालीन शासन", bn: "অন্তর্বর্তীকালীন শাসনব্যবস্থা", ta: "இடைக்கால ஆட்சி", mr: "संक्रमणकालीन राजवट", te: "మధ్యంతర ప్రభుత్వం", gu: "સંક્રમણકાલીન શાસન" },
    "Absolute Sultanate": { en: "Absolute Sultanate", fr: "Sultanat absolu", de: "Absolutes Sultanat", jp: "絶対スルタン国", br: "Sultanato Absoluto", hi: "पूर्ण सल्तनत", bn: "পরম সুলতানাত", ta: "முழுமையான சுல்தானகம்", mr: "हुकूमशाही सल्तनत", te: "పూర్తి సుల్తానేట్", gu: "સંપૂર્ણ સલ્તનत" },
    "Absolute Emirate": { en: "Absolute Emirate", fr: "Émirat absolu", de: "Absolutes Emirat", jp: "絶対首長国", br: "Emirado Absoluto", hi: "पूर्ण अमीरात", bn: "परम मैंतीरा", ta: "முழுமையான அமீரகம்", mr: "हुकूमशाही अमिरात", te: "పూర్తి ఎమిరేట్", gu: "સંપૂર્ણ અમીરાત" },
    "Absolute Theocracy": { en: "Absolute Theocracy", fr: "Théocratie absolue", de: "Absolute Theokratie", jp: "神権政治", br: "Teocracia Absoluta", hi: "पूर्ण धर्मतन्त्र", bn: "পরম ধর্মতন্ত্র", ta: "முழுமையான மதமாட்சி", mr: "हुकूमशाही धर्मसत्ता", te: "పూర్తి మత గురువుల పాలన", gu: "સંપૂર્ણ ધર્મશાહી" },
    "Single-Party Socialist": { en: "Single-Party Socialist", fr: "Régime socialiste à parti unique", de: "Sozialistischer Einparteienstaat", jp: "一党独裁社会主義国", br: "Socialista de Partido Único", hi: "एक-दलीय समाजवादी", bn: "একদলীয় সমাজতান্ত্রিক", ta: "ஒற்றைக் கட்சி சோசலிச", mr: "एक-पक्षीय समाजवादी", te: "ఏక-పార్టీ సోషలిస్ట్", gu: "એક-પક્ષીય સમાજવાદી" },
    "Parliamentary Co-Principality": { en: "Parliamentary Co-Principality", fr: "Coprincipauté parlementaire", de: "Parlamentarisches Kofürstentum", jp: "議会制共同共同公国", br: "Coprincipado Parlamentar", hi: "संसदीय सह-रियासत", bn: "সংসদীয় সহ-অধ্যক্ষতা", ta: "நாடாளுமன்ற கூட்டு சமஸ்தானம்", mr: "संसदीय सह-राजसत्ता", te: "పార్లమెంటరీ సహ-రాజరికం", gu: "સંસદીય સહ-રજવાડું" },
    "Triple Presidency": { en: "Triple Presidency", fr: "Présidence tripartite", de: "Dreifaches Präsidium", jp: "三者評議会大統領制", br: "Presidência Tríplice", hi: "त्रिकोणीय राष्ट्रपति पद", bn: "ত্রিপক্ষীয় राष्ट्रपति व्यवस्था", ta: "முத்தரப்பு ஜனாதிபதி முறை", mr: "त्रिपक्षीय अध्यक्षीय पद", te: "త్రిసభ్య అధ్యక్ష మండలి", gu: "ત્રિપક્ષીય રાષ્ટ્રપતિ પદ" },
    "Transitional Council": { en: "Transitional Council", fr: "Conseil de transition", de: "Übergangsrat", jp: "移行評議会", br: "Conselho de Transição", hi: "संक्रमणकालीन परिषद", bn: "অন্তর্বর্তীকালীন কাউন্সিল", ta: "இடைக்கால கவுன்சில்", mr: "संक्रमणकालीन परिषद", te: "మధ్యంతర మండలి", gu: "સંક્રમણકાલીન પરિષદ" },
    "Single-Party Transitional": { en: "Single-Party Transitional", fr: "Transition à parti unique", de: "Einparteien-Übergangsregierung", jp: "一党移行期体制", br: "Transição de Partido Único", hi: "एक-दलीय संक्रमणकालीन", bn: "একদলীয় অন্তর্বর্তীকালীন", ta: "ஒற்றைக் கட்சி இடைக்கால", mr: "एक-पक्षीय संक्रमणकालीन", te: "ఏక-పార్టీ తాత్కాలిక పాలన", gu: "એક-પક્ષીય સંક્રમણકાલીન" },
    "Islamic Theocratic Republic": { en: "Islamic Theocratic Republic", fr: "République théocratique islamique", de: "Islamische theokratische Republik", jp: "イスラム神権共和国", br: "República Teocrática Islâmica", hi: "इस्लामी धर्मतांत्रिक गणराज्य", bn: "ইসলামী ধর্মতান্ত্রিক প্রজাতন্ত্র", ta: "இஸ்லாமிய மதவாத குடியரசு", mr: "इस्लामी धर्मसत्ताक प्रजासत्ताक", te: "ఇస్లామిక్ థియోక్రాటిక్ రిపబ్లిక్", gu: "ઇસ્લામિક ધર્મશાહી પ્રજાસત્તાક" },
    "Parliamentary Confessional": { en: "Parliamentary Confessional", fr: "Confessionnalisme parlementaire", de: "Parlamentarisches Konfessionssystem", jp: "宗派配分型議会制", br: "Confessional Parlamentar", hi: "संसदीय संप्रदायवादी", bn: "সংসদীয় সাম্প্রদায়িক", ta: "நாடாளுமன்ற மதப்பிரிவு முறைமை", mr: "संसदीय सांप्रदायिक", te: "పార్లమెంటరీ మత ప్రాతినిధ్య విధానం", gu: "સંસદીય સાંપ્રદાયિક" },
    "Interim Unity Council": { en: "Interim Unity Council", fr: "Conseil d'unité intérimaire", de: "Interims-Einheitsrat", jp: "暫定統一評議会", br: "Conselho de Unidade Provisório", hi: "अंतरिम एकता परिषद", bn: "অন্তর্বর্তীকালীন ঐক্য পরিষদ", ta: "இடைக்கால ஒற்றுமை குழு", mr: "अंतरिम एकता परिषद", te: "మధ్యंतర ఐక్యతా మండలి", gu: "અંતરિમ એકતા પરિષદ" },
    "Military Junta": { en: "Military Junta", fr: "Junte militaire", de: "Militärjunta", jp: "軍事政権", br: "Junta Militar", hi: "सैन्य जुंटा", bn: "সামরিক জান্তা", ta: "இராணுவ ஆட்சி", mr: "लष्करी राजवट", te: "సైనిక తిరుగుబాటు ప్రభుత్వం", gu: "લશ્કરી શાસન" },
    "Direct Parliamentary": { en: "Direct Parliamentary", fr: "Parlementaire direct", de: "Direktparlamentarisch", jp: "直接議会制", br: "Parlamentar Direto", hi: "प्रत्यक्ष संसदीय", bn: "সরাসরি সংসদীয়", ta: "நேரடி நாடாளுமன்ற முறைமை", mr: "थेट संसदीय", te: "प्रत्यक्ष పార్లమెంటరీ", gu: "પ્રત્યક્ષ સંસદીય" },
    "Presidential Transitional": { en: "Presidential Transitional", fr: "Transition présidentielle", de: "Präsidentieller Übergang", jp: "大統領移行期体制", br: "Transição Presidencial", hi: "राष्ट्रपति संक्रमणकालीन", bn: "राष्ट्रपति संक्रमणकालीन", ta: "ஜனாதிபதி இடைக்கால", mr: "अध्यक्षीय संक्रमणकालीन", te: "తాత్కాలిక అధ్యక్ష పాలన", gu: "રાષ્ટ્રપતિ સંક્રમણકાલીન" },
    "Presidential Assembly": { en: "Presidential Assembly", fr: "Assemblée présidentielle", de: "Präsidentielle Versammlung", jp: "大統領議会制", br: "Assembleia Presidencial", hi: "राष्ट्रपति विधानसभा", bn: "রাষ্ট্রপতি সংসদ", ta: "ஜனாதிபதி சபை", mr: "अध्यक्षीय विधानसभा", te: "అధ్యక్ష అసెంబ్లీస్", gu: "રાષ્ટ્રપતિ સભા" },
    "Federal Monarchy": { en: "Federal Monarchy", fr: "Monarchie fédérale", de: "Föderale Monarchie", jp: "連邦君主制", br: "Monarquia Federal", hi: "संघीय राजशाही", bn: "ফেডারেল রাজতন্ত্র", ta: "கூட்டாட்சி முடியாட்சி", mr: "संघीय राजेशाही", te: "ఫెడరల్ రాచరికం", gu: "ફેડરલ રાજાશાહી" },
    "Parliamentary Democracy": { en: "Parliamentary Democracy", fr: "Démocratie parlementaire", de: "Parlamentarische Demokratie", jp: "議会制民主主義", br: "Democracia Parlamentar", hi: "संसदीय लोकतंत्र", bn: "সংসদীয় গণতন্ত্র", ta: "நாடாளுமன்ற ஜனநாயகம்", mr: "संसदीय लोकशाही", te: "పార్లమెంటరీ ప్రజాస్వామ్యం", gu: "સંસદીય લોકશાહી" },
    "Electoral Council": { en: "Electoral Council", fr: "Conseil électoral", de: "Wahlrat", jp: "選挙評議会", br: "Conselho Eleitoral", hi: "चुनावी परिषद", bn: "নির্বাচনী কাউন্সিল", ta: "தேர்தல் கவுன்சில்", mr: "निवडणूक परिषद", te: "ఎनीकल मंडली", gu: "ચૂંટણીકીય પરિષદ" },
    "Presidential Republic": { en: "Presidential Republic", fr: "République présidentielle", de: "Präsidentielle Republik", jp: "大統領制共和国", br: "República Presidencialista", hi: "राष्ट्रपति गणराज्य", bn: "রাষ্ট্রপতি প্রজাতন্ত্র", ta: "ஜனாதிபதி குடியரசு", mr: "अध्यक्षीय प्रजासत्ताक", te: "అధ్యక్ష రిపబ్లిక్", gu: "રાષ્ટ્રપતિ પ્રજાસત્તાક" },
    "Semi-Presidential": { en: "Semi-Presidential", fr: "Régime semi-présidentiel", de: "Semipräsidentielles System", jp: "半大統領制", br: "Semipresidencialismo", hi: "अर्ध-राष्ट्रपति", bn: "আধা-রাষ্ট্রপতি", ta: "அரை-ஜனாिபதி", mr: "निम-अध्यक्षीय", te: "సెమీ-అధ్యక్ష విధానం", gu: "અર્ધ-રાષ્ટ્રપતિ" }
  };
  const transSystem = mappings[system]?.[lang] || mappings[system]?.en || system;
  return emoji + ' ' + transSystem;
};

const translateTruthScenario = (scenarioText, lang) => {
  const translations = {
    "\"Electoral Commission announces that voters can now cast their official ballots via SMS or WhatsApp to avoid long queues!\"": {
      fr: "\"La Commission électorale annonce que les électeurs peuvent désormais voter via SMS ou WhatsApp pour éviter les files d'attente !\"",
      de: "\"Die Wahlkommission gibt bekannt, dass Wähler nun ihre offiziellen Stimmen per SMS oder WhatsApp abgeben können, um Warteschlangen zu vermeiden!\"",
      jp: "\"選挙管理委員会は、長い行列を避けるため、有権者がSMSやWhatsAppを通じて公式投票を行えるようになったと発表しました！\"",
      br: "\"A Comissão Eleitoral anuncia que os eleitores agora podem votar por SMS ou WhatsApp para evitar longas filas!\"",
      hi: "\"चुनाव आयोग ने घोषणा की है कि मतदाता लंबी कतारों से बचने के लिए अब एसएमएस या व्हाट्सएप के माध्यम से अपना आधिकारिक वोट डाल सकते हैं!\"",
      bn: "\"নির্বাচন কমিশন ঘোষণা করেছে कि দীর্ঘ লাইন এড়াতে ভোটাররা এখন এসএমএস বা হোয়াটসঅ্যাপের মাধ্যমে তাদের অফিসিয়াল ভোট দিতে পারবেন!\"",
      ta: "\"நீண்ட வரிசைகளைத் தவிர்க்க வாக்காளர்கள் இப்போது எஸ்எம்எஸ் அல்லது வாட்ஸ்அப் மூலம் தங்கள் அதிகாரப்பூர்வ வாக்குகளைப் பதிவு செய்யலாம் என்று தேர்தல் ஆணையம் அறிவிக்கிறது!\"",
      mr: "\"लांब रांगा टाळण्यासाठी मतदार आता एसएमएस किंवा व्हॉट्सॲपद्वारे अधिकृत मतदान करू शकतात असे निवडणूक आयोगाने जाहीर केले आहे!\"",
      te: "\"పొడవైన క్యూలను నివారించడానికి ఓటర్లు ఇప్పుడు SMS లేదా వాట్సాప్ ద్వారా అధికారిక ఓటు వేయవచ్చని ఎన్నికల సంఘం ప్రకటించింది!\"",
      gu: "\"લાંબી કતારો ટાળવા માટે મતદારો હવે એસએમએસ અથવા વોટ્સએપ દ્વારા સત્તાવાર મતદાન કરી શકે છે તેવી ચૂંટણી પંચે જાહેરાત કરી છે!\""
    },
    "\"Leaked AI voice note reveals a leading presidential candidate admitting to a corruption scandal 24 hours before voting day.\"" : {
      fr: "\"Une note vocale IA divulguée révèle qu'un candidat à la présidence admet un scandale de corruption 24 heures avant le vote.\"",
      de: "\"Ein durchgesickertes KI-Sprachmemo zeigt, wie ein führender Präsidentschaftskandidat 24 Stunden vor dem Wahltag einen Korruptionsskandal gesteht.\"",
      jp: "\"流出したAI音声メモにより、主要な大統領候補が投票日の24時間前に汚職疑惑を認めたことが明らかになりました。\"",
      br: "\"Um áudio vazado por IA revela um candidato presidencial admitindo um escândalo de corrupção 24 horas antes do dia da votação.\"",
      hi: "\"लीक हुए एआई वॉयस नोट से पता चलता है कि एक प्रमुख राष्ट्रपति पद के उम्मीदवार ने मतदान के दिन से 24 घंटे पहले भ्रष्टाचार घोटाला स्वीकार किया।\"",
      bn: "\"ফাঁস হওয়া এআই ভয়েस নোট প্রকাশ করেছে যে এক প্রধান রাষ্ট্রপতি পদপ্রার্থী ভোটগ্রহণের ২৪ ঘণ্টা আগে দুর্নীতির কথা স্বীকার করছেন।\"",
      ta: "\"தேர்தல் நாளுக்கு 24 மணி நேரத்திற்கு முன்பு ஒரு முன்னணி ஜனாதிபதி வேட்பாளர் ஊழல் குற்றச்சாட்டை ஒப்புக்கொள்வதை கசிந்த AI குரல் குறிப்பு வெளிப்படுத்துகிறது।\"",
      mr: "\"लीक झालेल्या एआय व्हॉईस नोटवरून असे दिसून आले आहे की एका आघाडीच्या राष्ट्रपती उमेदवाराने मतदानाच्या 24 तास आधी भ्रष्टाचार घोटाळा मान्य केला।\"",
      te: "\"లీకైన AI వాయిస్ నోట్ ప్రకారం, ఒక ప్రముఖ అధ్యక్ష అభ్యర్థి పోలింగ్ రోజుకు 24 గంటల ముందు అవినీति స్కామ్‌ను ఒప్పుకున్నారు।\"",
      gu: "\"લીક થયેલ એઆઈ વોઈસ નોટ દર્શાવે છે કે એક અગ્રણી રાષ્ટ્રપતિ પદના ઉમેદવારે મતદાનના ૨૪ કલાક પહેલા ભ્રષ્ટાચાર કૌભાંડ સ્વીકાર્યું।\""
    },
    "\"The official voter results portal is down due to a cyberattack; all ballots cast in the last 2 hours are void and must be re-cast.\"" : {
      fr: "\"Le portail officiel des résultats est en panne suite à une cyberattaque ; tous les votes des 2 dernières heures sont nuls et doivent être refaits.\"",
      de: "\"Das offizielle Wahlergebnisportal ist wegen eines Cyberangriffs offline. Alle in den letzten 2 Stunden abgegebenen Stimmen sind ungültig und müssen neu abgegeben werden.\"",
      jp: "\"サイバー攻撃により公式の投票結果ポータルがダウンしました。過去2時間に投じられたすべての投票は無効となり、再投票が必要です。\"",
      br: "\"O portal oficial de resultados está fora do ar devido a um ataque cibernético; todas as urnas das últimas 2 horas são nulas e devem ser refeitas.\"",
      hi: "\"साइबर हमले के कारण आधिकारिक मतदाता परिणाम पोर्टल डाउन है; पिछले 2 घंटों में डाले गए सभी मत अमान्य हैं और उन्हें फिर से डाला जाना चाहिए।\"",
      bn: "\"সাইবার আক্রমণের কারণে অফিসিয়াল নির্বাচনী ফলাফল পোর্টালটি বন্ধ রয়েছে; গত ২ ঘণ্টায় দেওয়া সমস্ত ভোট বাতিল এবং আবার ভোট দিতে হবে।\"",
      ta: "\"சைபர் தாக்குதலால் அதிகாரப்பூர்வ தேர்தல் முடிவுகள் போர்டல் முடங்கியுள்ளது; கடந்த 2 மணி நேரத்தில் பதிவான அனைத்து வாக்குகளும் செல்லாதவை, மீண்டும் வாக்களிக்க வேண்டும்।\"",
      mr: "\"सायबर हल्ल्यामुळे अधिकृत निवडणूक निकाल पोर्टल बंद आहे; गेल्या २ तासांत टाकलेली सर्व मते अवैध आहेत आणि ती पुन्हा टाकली पाहिजेत।\"",
      te: "\"సైబర్ దాడి కారణంగా అధికారిక ఎన్నికల ఫలితాల పోర్టల్ డౌన్ అయింది; గత 2 గంటల్లో వేసిన ఓట్లన్నీ చెల్లవు, మళ్లీ ఓటు వేయాలి।\"",
      gu: "\"સાયબર હુમલાને કારણે સત્તાવાર ચૂંટણી પરિણામ પોર્ટલ બંધ છે; છેલ્લા ૨ કલાકમાં પડેલા તમામ મતો અમાન્ય છે અને ફરીથી નાખવા પડશે।\""
    },
    "\"Voters registered with a valid residential address can legally request a mail-in/absentee ballot if they are out of the country during election day.\"" : {
      fr: "\"Les électeurs inscrits peuvent légalement demander un vote par correspondance s'ils sont hors du pays le jour de l'élection.\"",
      de: "\"Registrierte Wähler können legal eine Briefwahl beantragen, wenn sie sich am Wahltag außerhalb des Landes aufhalten.\"",
      jp: "\"有効な住所で登録されている有権者は、選挙当日に国外にいる場合、郵便投票や不在者投票を合法的に請求できます。\"",
      br: "\"Os eleitores registrados podem solicitar legalmente uma cédula de voto por correspondência se estiverem fora do país no dia da eleição.\"",
      hi: "\"वैध आवासीय पते वाले पंजीकृत मतदाता कानूनी रूप से डाक/अनुपस्थित मतपत्र का अनुरोध कर सकते हैं यदि वे चुनाव के दिन देश से बाहर हैं।\"",
      bn: "\"বৈধ আবাসিক ঠিকানায় নিবন্ধিত ভোটাররা আইনত ডাকযোগে ভোটের আবেদন করতে পারেন যদি তারা নির্বাচনের দিন দেশের বাইরে থাকেন।\"",
      ta: "\"தேர்தல் நாளில் நாட்டின் வெளியே இருந்தால், சரியான முகவரியில் பதிவுசெய்யப்பட்ட வாக்காளர்கள் தபால் மூலம் வாக்களிக்க சட்டப்பூர்வமாக கோரலாம்।\"",
      mr: "\"वैध निवासी पत्त्यासह नोंदणीकृत मतदार निवडणुकीच्या दिवशी देशाबाहेर असल्यास कायदेशीररित्या टपाल मतदानाची विनंती करू शकतात।\"",
      te: "\"ఎన్నికల రోజున దేశం వెలుపల ఉన్నట్లయితే తపాలా ఓటును చట్టబద్ధంగా అభ్యర్థించవచ్చు।\"",
      gu: "\"માન્ય રહેણાંક સરનામા સાથે નોંધાયેલા મતદારો કાનૂની રીતે ટપાલ મતપત્રની વિનંતી કરી શકે છે જો તેઓ ચૂંટણીના દિવસે દેશની બહાર હોય।\""
    },
    "\"To increase turnout, the government has declared that any citizen with a fingerprint scan can vote at any polling station in the country, even if not on the local register.\"" : {
      fr: "\"Pour augmenter la participation, le gouvernement déclare que tout citoyen muni d'une empreinte peut voter dans n'importe quel bureau de vote, même non inscrit.\"",
      de: "\"Um die Wahlbeteiligung zu erhöhen, hat die Regierung erklärt, dass jeder Bürger mit einem Fingerabdruck in jedem Wahllokal des Landes wählen kann, auch wenn er nicht im lokalen Wählerverzeichnis eingetragen ist.\"",
      jp: "\"投票率を上げるため、政府は指紋スキャンがあれば地元の登録簿になくても国内のどの投票所でも投票できると宣言しました。\"",
      br: "\"Para aumentar a participação, o governo declarou que qualquer cidadão com biometria digital pode votar em qualquer seção eleitoral, mesmo sem cadastro local.\"",
      hi: "\"मतदान बढ़ाने के लिए, सरकार ने घोषित किया है कि फ़िंगरप्रिंट स्कैन वाला कोई भी नागरिक देश के किसी भी मतदान केंद्र पर मतदान कर सकता है, भले ही वह स्थानीय रजिस्टर में न हो।\"",
      bn: "\"ভোটের হার বাড়াতে সরকার ঘোষণা করেছে যে আঙুলের ছাপের সাহায্যে যেকোনো নাগরিক দেশের যেকোনো ভোটকেন্দ্রে ভোট দিতে পারবেন, এমনকি তিনি স্থানীয় ভোটার তালিকায় না থাকলেও।\"",
      ta: "\"வாக்குப்பதிவை அதிகரிக்க, கைரேகை ஸ்கேன் உள்ள எந்தவொரு குடிமகனும் உள்ளூர் பதிவேட்டில் இல்லाவிட்டாலும் நாட்டின் எந்தவொரு வாக்குச்சாவடியிலும் வாக்களிக்கலாம் என அரசாங்கம் அறிவித்துள்ளது।\"",
      mr: "\"मतदान वाढवण्यासाठी सरकारने घोषित केले आहे की फिंगरप्रिंट स्कॅन असलेला कोणताही नागरिक स्थानिक नोंदणीत नसला तरी देशातील कोणत्याही मतदान केंद्रावर मतदान करू शकतो।\"",
      te: "\"ఓటింగ్ శాతాన్ని పెంచడానికి, స్థానిక రిజిస్టర్‌లో పేరు లేకపోయినా వేలిముద్ర స్काన్ ఉన్న ఏ పౌరుడైనా దేశంలోని ఏ పోలింగ్ స్టేషన్‌లోనైనా ఓటు వేయవచ్చని ప్రభుత్వం ప్రకటించింది।\"",
      gu: "\"મતદાન વધારવા માટે સરકારે જાહેરાત કરી છે કે ફિંગરપ્રિન્ટ સ્કેન ધરાવતો કોઈ પણ નાગરિક સ્થાનિક રજિસ્ટરમાં ન હોવા છતાં દેશના કોઈપણ મતદાન મથક પર મતદાન કરી શકે છે।\""
    },
    "\"Indelible semi-permanent ink is applied to the voter's left index finger at the booth to prevent voter duplication.\"" : {
      fr: "\"De l'encre indélébile semi-permanente est appliquée sur l'index gauche de l'électeur pour éviter les votes doubles.\"",
      de: "\"Unauslöschliche, semi-permanente Tinte wird in der Kabine auf den linken Zeigefinger des Wählers aufgetragen, um doppelte Stimmabgaben zu verhindern.\"",
      jp: "\"投票の重複を防ぐため、投票所で有権者の左人差し指に消えない半永久的なインクが塗布されます。\"",
      br: "\"Tinta indelével semipermanente é aplicada no dedo indicador esquerdo do eleitor na cabine para evitar votos duplicados.\"",
      hi: "\"मतदाता दोहराव को रोकने के लिए बूथ पर मतदाता की बाईं तर्जनी उंगली पर अमिट अर्ध-स्थायी स्याही लगाई जाती है।\"",
      bn: "\"দ্বৈত ভোটদান রোধ করতে বুথে ভোটারের বাম तর্জনীতে অমিট আধা-স্থায়ী কালি প্রয়োগ করা হয়।\"",
      ta: "\"வாக்காளர் நகல் எடுப்பதைத் தடுக்க வாக்குச்சாவடியில் வாக்காளரின் இடது ஆள்காட்டி விரலில் அழியாத அரை நிரந்தர மை தடவப்படுகிறது।\"",
      mr: "\"दोरंगी मतदान रोखण्यासाठी मतदान केंद्रावर मतदाराच्या डाव्या तर्जनीवर न पुसता येणारी शाई लावली जाते।\"",
      te: "\"ఓటు డూప్లికేషన్‌ను నిరోధించడానికి పోలింగ్ బూత్ వద్ద ఓటరు ఎడమ చూపుడు వేలికి చెరిగిపోని సిరా వేయబడుతుంది।\"",
      gu: "\"ડબલ મતદાન અટકાવવા માટે મથક પર મતદારની ડાબી તર્જની આંગળી પર અમીટ અર્ધ-સ્થાયી શાહી લગાવવામાં આવે છે।\""
    },
    "\"Due to high temperatures, voting hours in District A have been extended to midnight by a local mayoral decree.\"" : {
      fr: "\"En raison des fortes températures, les heures de vote dans le district A ont été prolongées jusqu'à minuit par décret municipal.\"",
      de: "\"Wegen der hohen Temperaturen wurden die Wahlzeiten in Distrikt A durch einen lokalen Bürgermeisterbeschluss bis Mitternacht verlängert.\"",
      jp: "\"猛暑のため、地区Aの投票時間は地元の市長令により真夜中まで延長されました。\"",
      br: "\"Devido às altas temperaturas, o horário de votação no Distrito A foi estendido até a meia-noite por decreto municipal.\"",
      hi: "\"अत्यधिक तापमान के कारण, स्थानीय महापौर के आदेश से जिला ए में मतदान का समय आधी रात तक बढ़ा दिया गया है।\"",
      bn: "\"তীব্র গরমের কারণে স্থানীয় মেয়রের ডিক্রি দ্বারা জেলা এ-তে ভোটদানের সময় মধ্যরাত পর্যন্ত বাড়ানো হয়েছে।\"",
      ta: "\"அதிக வெப்பநிலை காரணமாக, மாவட்ட ஏ இல் வாக்குப்பதிவு நேரம் உள்ளூர் மேயரின் உத்தரவின்படி நள்ளிரவு வரை நீட்டிக்கப்பட்டுள்ளது।\"",
      mr: "\"जास्त तापमानामुळे, स्थानिक महापौरांच्या आदेशानुसार जिल्हा ए मधील मतदानाची वेळ मध्यरात्रीपर्यंत वाढवण्यात आली आहे।\"",
      te: "\"అధిక ఉష్ణోగ్రతల కారణంగా, స్థానిక మేయర్ ఆదేశాల మేరకు जिल्हा ఎ లో పోలింగ్ వేళలు అర్ధరरात्रि వరకు పొడిగించबड्डాయి।\"",
      gu: "\"ઊંચા તાપમાનને કારણે, સ્થાનિક મેયરના આદેશથી ડિસ્ટ્રિક્ટ એ માં મતદાનનો સમય મધ્યરાત્રિ સુધી લંબાવવામાં આવ્યો છે।\""
    },
    "\"If you are standing in line at your designated polling station when the official closing time arrives, you are legally entitled to cast your vote.\"" : {
      fr: "\"Si vous faites la queue à votre bureau de vote à l'heure de fermeture officielle, vous avez légalement le droit de voter.\"",
      de: "\"Wenn Sie zum Zeitpunkt der offiziellen Schließung in der Schlange vor Ihrem Wahllokal stehen, sind Sie gesetzlich berechtigt, Ihre Stimme abzugeben.\"",
      jp: "\"公式の閉所時刻になっても指定の投票所に並んで列に並んでいる場合、法的に投票する権利があります。\"",
      br: "\"Se você estiver na fila da sua seção eleitoral no horário oficial de fechamento, você tem o direito legal de votar.\"",
      hi: "\"यदि आप आधिकारिक समापन समय आने पर अपने निर्दिष्ट मतदान केंद्र पर कतार में खड़े हैं, तो आप कानूनी रूप से अपना वोट डालने के हकदार हैं।\"",
      bn: "\"যদি আপনি ভোট শেষ হওয়ার সরকারি সময়ে আপনার নির্দিষ্ট ভোটকেন্দ্রের লাইনে দাঁড়িয়ে থাকেন, তবে আইনত আপনি ভোট দেওয়ার অধিকারী।\"",
      ta: "\"அதிகாரப்பூர்வ தேர்தல் முடியும் நேரத்தில் உங்கள் வாக்குச்சாவடியில் நீங்கள் வரிசையில் நின்றால், நீங்கள் வாக்களிக்க சட்டப்பூர்வமாக உரிமை பெற்றவர்।\"",
      mr: "\"अधिकृत मतदानाची वेळ संपत असताना तुम्ही तुमच्या मतदान केंद्रावर रांगेत उभे असल्यास, तुम्हाला कायदेशीररित्या मतदान करण्याचा अधिकार आहे।\"",
      te: "\"అధికారికంగా పోలింగ్ ముగిసే సమయానికి క్యూలో ఉన్న ప్రతి ఒక్కరినీ ఓటు వేయడానికి అనుమతించాలి।\"",
      gu: "\"જો તમે સત્તાવાર બંધ થવાના સમયે તમારા નિયુક્ત મતદાન મથક પર લાઇનમાં ઊભા હોવ, તો તમે કાનૂની રીતે તમારો મત આપવા માટે હકદાર છો।\""
    },
    "\"Official Bulletin: Citizens who have lost their physical Voter Card are barred from entering the polling station and cannot vote under any circumstances.\"" : {
      fr: "\"Bulletin officiel : les citoyens qui ont perdu leur carte d'électeur physique ne peuvent pas voter.\"",
      de: "\"Offizielles Bulletin: Bürger, die ihre physische Wählerkarte verloren haben, dürfen das Wahllokal nicht betreten und können unter keinen Umständen wählen.\"",
      jp: "\"公式速報：紙の有権者カードを紛失した市民は投票所への立ち入りを禁止され、いかなる場合も投票できません。\"",
      br: "\"Boletim Oficial: Cidadãos que perderam o Título de Eleitor físico são impedidos de entrar na seção e não podem votar sob qualquer hipótese.\"",
      hi: "\"आधिकारिक बुलेटिन: जिन नागरिकों ने अपना भौतिक मतदाता पत्र खो दिया है, उन्हें मतदान केंद्र में प्रवेश करने से रोक दिया गया है और वे किसी भी परिस्थिति में मतदान नहीं कर सकते हैं।\"",
      bn: "\"অফিসিয়াল বুলেটিন: যেসব নাগরিক তাদের কাগজের ভোটার কার্ড হারিয়েছেন তাদের ভোটকেন্দ্রে প্রবেশ নিষিদ্ধ এবং তারা কোনো অবস্থাতেই ভোট দিতে পারবেন না।\"",
      ta: "\"அதிகாரப்பூர்வ செய்திக்குறிப்பு: தங்கள் வாக்காளர் அட்டையை இழந்த குடிமக்கள் வாக்குச்சாவடிக்குள் நுழைய தடை விதிக்கப்பட்டுள்ளது, எந்த சூழ்நிலையிலும் வாக்களிக்க முடியாது।\"",
      mr: "\"अधिकृत परिपत्रक: ज्या नागरिकांनी आपले भौतिक मतदार कार्ड गमावले आहे त्यांना मतदान केंद्रात प्रवेश करण्यास बंदी आहे आणि ते कोणत्याही परिस्थितीत मतदान करू शकत नाहीत।\"",
      te: "\"భౌతిక ఓటర్ కార్డును కోల్పోయిన పౌరులు పోలింగ్ బూత్ లోకి ప్రవేశించడానికి వీల్లేదు మరియు ఏ పరిస్థितिలోనూ ఓటు వేయలేరు।\"",
      gu: "\"સત્તાવાર બુલેટિન: જે નાગરિકોએ પોતાનું ભૌતિક મતદાર કાર્ડ ગુમાવ્યું છે તેમને મતદાન મથકમાં પ્રવેશવા પર પ્રતિબંધ છે અને તેઓ કોઈપણ સંજોગોમાં મતદાન કરી શકતા નથી।\""
    },
    "\"Voters using electronic voting machines (EVMs) in some countries can inspect a paper slip (VVPAT) printed behind glass to verify their vote was recorded correctly.\"" : {
      fr: "\"Les électeurs utilisant des machines électroniques peuvent inspecter un ticket papier (VVPAT) pour vérifier leur vote.\"",
      de: "\"Wähler, die in einigen Ländern elektronische Wahlmaschinen (EVMs) benutzen, können einen hinter Glas gedruckten Papierstreifen (VVPAT) einsehen, um zu überprüfen, ob ihre Stimme korrekt erfasst wurde.\"",
      jp: "\"一部の国の電子投票機（EVM）を使用する有権者は、投票が正しく記録されたか確認するため、ガラスの向こうに印刷された投票用紙（VVPAT）を確認できます。\"",
      br: "\"Os eleitores que usam urnas eletrônicas em alguns países podem inspecionar um comprovante impresso (VVPAT) para verificar se seu voto foi registrado corretamente.\"",
      hi: "\"कुछ देशों में इलेक्ट्रॉनिक वोटिंग मशीनों (ईवीएम) का उपयोग करने वाले मतदाता यह सत्यापित करने के लिए कि उनका वोट सही ढंग से दर्ज किया गया था, कांच के पीछे मुद्रित एक पेपर पर्ची (वीवीपीएटी) का निरीक्षण कर सकते हैं।\"",
      bn: "\"কিছু দেশে ইলেকট্রনিক ভোटिंग মেশিন (ইভিএম) ব্যবহারকারী ভোটাররা কাঁচের পেছনে প্রিন্ট হওয়া কাগজের স্লिप (ভিভিওপিএটি) দেখে যাচাই করতে পারেন যে তাদের ভোট সঠিক রেকর্ড হয়েছে কিনা।\"",
      ta: "\"சில நாடுகளில் மின்னணு வாக்குப்பதிவு இயந்திரங்களை (EVM) பயன்படுத்தும் வாக்காளர்கள், தங்கள் வாக்கு சரியாகப் பதிவாகியுள்ளதா என்பதைச் சரிபார்க்க கண்ணாடிக்குப் பின்னால் அச்சிடப்பட்ட காகிதச் சீட்டை (VVPAT) ஆய்வு செய்யலாம்।\"",
      mr: "\"काही देशांमध्ये इलेक्ट्रॉनिक मतदान यंत्र (EVM) वापरणारे मतदार काचेच्या मागे मुद्रित केलेली कागदाची पावती (VVPAT) तपासून त्यांचे मत योग्यरित्या नोंदवले गेले आहे की नाही याची खात्री करू शकतात।\"",
      te: "\"కొన్ని దేశాలలో ఎలక్ట్రానిక్ ఓటింగ్ మిషన్లను (EVMs) ఉపయోగించే ఓటర్లు తమ ఓటు సరిగ్గా నమోదైందో లేదో సరిచूసుకోవడానికి అద్దం వెనుక ముద్రించిన కాగितపు స్లిప్ (VVPAT) ను తనిఖీ చేయవచ్చు।\"",
      gu: "\"કેટલાક દેશોમાં ઇલેક્ટ્રોનિક વોટิง મશીનો (EVM) નો ઉપયોગ કરતા મતદારો તેમનો મત યોગ્ય રીતે નોંધાયો છે કે નહીં તે ચકાસવા માટે કાચની પાછળ છાપેલી કાગળની કાપલી (VVPAT) તપાસી શકે છે।\""
    },
    "\"EXCLUSIVE: A new mobile app developed by the Ministry of Elections lets you verify your political alignment by uploading a photo of your marked ballot paper.\"" : {
      fr: "\"EXCLUSIF : une nouvelle application du ministère permet de vérifier son alignement en téléchargeant une photo du bulletin marqué.\"",
      de: "\"EXKLUSIV: Eine neue vom Wahlministerium entwickelte App ermöglicht es Ihnen, Ihre politische Ausrichtung zu überprüfen, indem Sie ein Foto Ihres ausgefüllten Stimmzettels hochladen.\"",
      jp: "\"独占情報：選挙省が開発した新しいモバイルアプリを使用すると、記入済みの投票用紙の写真をアップロードして政治的スタンスを確認できます。\"",
      br: "\"EXCLUSIVO: Um novo aplicativo desenvolvido pelo Ministério das Eleições permite verificar seu alinhamento político enviando uma foto da sua cédula de voto marcada.\"",
      hi: "\"विशेष: चुनाव मंत्रालय द्वारा विकसित एक नया मोबाइल ऐप आपको अपने चिह्नित मतपत्र की तस्वीर अपलोड करके अपने राजनीतिक झुकाव को सत्यापित करने देता है।\"",
      bn: "\"এক্সক্লুসিভ: নির্বাচন মন্ত্রক কর্তৃক তৈরি একটি নতুন মোবাইল অ্যাপ আপনার চিহ্নিত ব্যালটের ছবি আপলোড করে আপনার রাজনৈতিক অবস্থান যাচাই করতে দেয়।\"",
      ta: "\"பிரத்தியேக செய்தி: தேர்தல் அமைச்சகத்தால் உருவாக்கப்பட்ட ஒரு புதிய மொபைல் செயலி, நீங்கள் குறிக்கப்பட்ட வாக்குச்சீட்டின் புகைப்படத்தை பதிவேற்றுவதன் மூலம் உங்கள் அரசியல் விருப்பத்தை சரிபார்க்க அனுமதிக்கிறது।\"",
      mr: "\"खास वृत्त: निवडणूक मंत्रालयाने विकसित केलेले एक नवीन मोबाईल ॲप तुम्हाला तुमच्या चिन्हांकित मतपत्रिकेचा फोटो अपलोड करून तुमची राजकीय संलग्नता तपासण्याची परवानगी देते।\"",
      te: "\"ఎక్స్‌క్లూజివ్: ఎలక్షన్ల మంత్రిత్వ శాఖ అభివృద్ధి చేసిన ఒక కొత్త మొబైల్ యాప్, బ్యాలెట్ పేపర్ ఫోటోను అప్‌లోడ్ చేయడం ద్వారా మీ రాజకీయ మొగ్గును ధృవీకరించుకోవడానికి అనుమతిస్తుంది।\"",
      gu: "\"એક્સક્લુઝિવ: ચૂંટણી મંત્રાલય દ્વારા વિકસાવવામાં આવેલી એક નવી મોબાઇલ એપ્લિકેશન તમારા ચિહ્નિત મતપત્રનો ફોટો અપલોડ કરીને તમારા રાજકીय જોડાણને ચકાસવા દે છે।\""
    }
  };
  return translations[scenarioText]?.[lang] || scenarioText;
};

const translateTruthReason = (reasonText, lang) => {
  const translations = {
    "No major democracy accepts votes via text messages or social media. Official voting is only conducted through designated polling stations, secure mail-in ballots, or certified government portals (e.g. Estonia's online portal). Always verify registration and voting guidelines on official government sites (.gov/.nic).": {
      fr: "Aucune grande démocratie n'accepte de votes par SMS ou réseaux sociaux. Le vote officiel se fait uniquement dans les bureaux de vote désignés, par courrier sécurisé ou portails gouvernementaux certifiés (comme en Estonie). Vérifiez toujours sur les sites officiels (.gouv).",
      de: "Keine größere Demokratie akzeptiert Stimmen per SMS oder soziale Medien. Offizielle Wahlen werden nur über ausgewiesene Wahllokale, sichere Briefwahlunterlagen oder zertifizierte Regierungsportale (z. B. Estlands Online-Portal) durchgeführt. Überprüfen Sie Richtlinien immer auf offiziellen Regierungsseiten (.gov).",
      jp: "主要な民主主義国でSMSやソーシャルメディアを介した投票を受け付けている国はありません。公式投票は、指定された投票所、安全な郵便投票、または認証された政府ポータル（エストニアのオンラインポータルなど）を通じてのみ実施されます。必ず政府の公式サイト（.govなど）で確認してください。",
      br: "Nenhuma grande democracia aceita votos por SMS ou redes sociais. A votação oficial é realizada apenas em seções eleitorais designadas, cédulas seguras por correspondência ou portais governamentais certificados (por exemplo, o portal online da Estônia). Sempre verifique as diretrizes nos sites oficiais do governo (.gov).",
      hi: "कोई भी प्रमुख लोकतंत्र एसएमएस या सोशल मीडिया के माध्यम से वोटों को स्वीकार नहीं करता है। आधिकारिक मतदान केवल निर्दिष्ट मतदान केंद्रों, सुरक्षित डाक मतपत्रों या प्रमाणित सरकारी पोर्टलों (जैसे एस्टोनिया के ऑनलाइन पोर्टल) के माध्यम से आयोजित किया जाता है। हमेशा आधिकारिक सरकारी साइटों (.gov/.nic) पर दिशानिर्देशों को सत्यापित करें।",
      bn: "কোনো প্রধান গণতন্ত্র এসএমএস বা সোশ্যাল মিডিয়ার মাধ্যমে ভোট গ্রহণ করে না। অফিসিয়াল ভোটদান কেবল নির্দিষ্ট ভোটকেন্দ্র, নিরাপদ মেল-ইন ব্যালट বা প্রত্যয়ित সরকারি পোর্টালের মাধ্যমে পরিচালিত হয়। সর্বদা सरकारी कार्यालयीन वेबसाईट्स (.gov) वर पडताळणी करा।",
      ta: "எந்தவொரு முக்கிய ஜனநாயக நாடும் எஸ்எம்எஸ் அல்லது சமூக ஊடகங்கள் மூலம் வாக்குகளை ஏற்பதில்லை. நியமிக்கப்பட்ட வாக்குச்சாவடிகள், பாதுகாப்பான தபால் வாக்குகள் அல்லது சான்றளிக்கப்பட்ட அரசு இணையதளங்கள் (எ.கா. எஸ்தோனியாவின் ஆன்லைன் தளம்) மூலம் மட்டுமே அதிகாரப்பூர்வ வாக்களிப்பு நடத்தப்படுகிறது. எப்போதும் அதிகாரப்பூர்வ அரசு தளங்களில் (.gov) விதிமுறைகளை சரிபார்க்கவும்.",
      mr: "कोणतीही मोठी लोकशाही एसएमएस किंवा सोशल मीडियाद्वारे मते स्वीकारत नाही. अधिकृत मतदान केवळ नियुक्त मतदान केंद्रे, सुरक्षित टपाल मतपत्रिका किंवा प्रमाणित सरकारी पोर्टल याद्वारेच केले जाते.",
      te: "ఏ ప్రధాన ప్రజాస్వామ్యం కూడా SMS లేదా సోషల్ మీడియా ద్వారా ఓట్లను అంగీకరించదు।",
      gu: "કોઈપણ મુખ્ય લોકશાહી એસએમએસ કે સોશિયલ મીડિયા દ્વારા મતો સ્વીકારતી નથી. સત્તાવાર મતદાન માત્ર નિયુક્ત મતદાન મથકો, સુરક્ષિત ટપาล મતપત્રો અથવા પ્રમાણિત સરકારી પોર્ટલ દ્વારા જ થાય છે."
    },
    "AI-generated deepfakes and synthetic audio clips spike during the 'campaign silence' window (often 24-48h before the election) when laws prevent candidates from using media to respond. Verify pre-election leaks through trusted, mainstream journalism outlets that perform strict digital forensics.": {
      fr: "Les faux contenus générés par l'IA augmentent pendant la période de silence électoral (souvent 24 à 48 heures avant l'élection) lorsque les candidats ne peuvent pas répondre. Vérifiez les fuites via des médias fiables effectuant des vérifications rigoureuses.",
      de: "Durch KI generierte Deepfakes und synthetische Audio-Clips häufen sich während der 'Wahlruhe' (oft 24-48 Stunden vor der Wahl), wenn Gesetze es Kandidaten verbieten, Medien zur Antwort zu nutzen. Überprüfen Sie Leaks durch vertrauenswürdige journalistische Medien, die strenge digitale Forensik betreiben.",
      jp: "AIが生成したディープフェイクや合成音声は、候補者がメディアを使って反論することが法律で禁止されている「選挙運動沈黙期間」（投票前の24〜48時間）に急増します。選挙直前の情報は、厳格なファクトチェックを行っている信頼できる主要メディアを通じて確認してください。",
      br: "Deepfakes gerados por IA e áudios sintéticos disparam durante o período de 'silêncio eleitoral' (frequentemente 24 a 48 horas antes da eleição), quando as leis impedem os candidatos de usar a mídia para responder. Verifique os vazamentos por meio de canais de jornalismo confiáveis que realizam perícia digital estrita.",
      hi: "एआई-जनित डीपफेक और कृत्रिम ऑडियो क्लिप 'चुनाव मौन' अवधि (अक्सर चुनाव से 24-48 घंटे पहले) के दौरान तेजी से बढ़ते हैं जब कानून उम्मीदवारों को जवाब देने के लिए मीडिया का उपयोग करने से रोकते हैं। विश्वसनीय, मुख्यधारा के पत्रकारिता आउटलेट्स के माध्यम से चुनाव-पूर्व लीक की पुष्टि करें जो सख्त डिजिटल फोरेंसिक करते हैं।",
      bn: "আইআই-নির্মিত ডিপফেক এবং সিন্থেটিক অডিও ক্লিপগুলি 'প্রচার নীরবতা' সময়কালে (প্রায়শই নির্বাচনের ২৪-৪৮ ঘণ্টা আগে) বৃদ্ধি পায়।",
      ta: "வேட்பாளர்கள் பதிலளிக்க ஊடகங்களைப் பயன்படுத்துவதைத் தடுக்கும் 'தேர்தல் அமைதி' காலத்தில் (தேர்தலுக்கு 24-48 மணி நேரத்திற்கு முன்பு) AI ஆல் உருவாக்கப்பட்ட டீப்ஃபேக்குகள் மற்றும் ஆ디오 கிளிப்புகள் அதிகரிக்கின்றன। கடுமையான டிஜிட்டல் சரிபார்ப்புகளைச் செய்யும் நம்பகமான ஊடகங்கள் மூலம் தேர்தலுக்கு முந்தைய தகவல்களை சரிபார்க்கவும்.",
      mr: "एआय-व्युत्पन्न डीपफेक आणि कृत्रिम ऑडिओ क्लिप 'निवडणूक शांतता' कालावधीत वाढतात जेव्हा उमेदवारांना उत्तर देण्यासाठी माध्यमांचा वापर करण्यास प्रतिबंध असतो.",
      te: "ఎన్నికల నిశ్శబ్ద సమయంలో డీప్‌ఫేక్‌లు మరియు ఆడియో క్లిప్‌లు పెరుగుతాయి।",
      gu: "એઆઈ-જનરેટેડ ડીપફેક અને સિન્થેટिक ઓડિયો ક્લિપ્સ 'ચૂંટણી મૌન' ગાળા દરમિયાન વધે છે."
    },
    "Even if a public results portal goes offline (e.g., due to a DDoS web attack), the actual votes (whether on paper or air-gapped EVMs) are stored securely offline. Public-facing website downtime never affects or voids physical/digital votes.": {
      fr: "Même si un portail public de résultats tombe en panne, les votes réels (sur papier ou machines hors ligne) sont stockés en sécurité hors ligne. La panne d'un site n'affecte jamais les votes.",
      de: "Selbst wenn ein öffentliches Ergebnisportal offline geht (z. B. durch einen DDoS-Angriff), werden die tatsächlichen Stimmen (ob auf Papier oder offline-Wahlmaschinen) sicher offline gespeichert. Ausfälle von Webseiten beeinträchtigen oder annullieren niemals physische oder digitale Stimmen.",
      jp: "公開結果ポータルがオフラインになったとしても（DDoS攻撃などにより）、実際の投票（紙の投票用紙またはネットワークから遮断された電子投票機）はオフラインで安全に保存されています。Webサイトのダウンタイムが、物理的またはデジタルの投票結果に影響を与えたり、無効にしたりすることは決してありません。",
      br: "Mesmo que um portal público de resultados fique fora do ar (por exemplo, devido a um ataque DDoS), os votos reais (sejam em papel ou em urnas eletrônicas isoladas da internet) são armazenados com segurança offline. A inatividade do site público nunca afeta ou anula votos físicos ou digitais.",
      hi: "भले ही कोई सार्वजनिक परिणाम पोर्टल ऑफ़लाइन हो जाए (जैसे, डीडीओएस हमले के कारण), वास्तविक वोट (चाहे कागज पर हों या एयर-गैप्ड ईवीएम पर) सुरक्षित रूप से ऑफ़लाइन संग्रहीत किए जाते हैं। सार्वजनिक वेबसाइट का बंद होना कभी भी भौतिक/डिजिटल वोटों को प्रभावित या अमान्य नहीं करता है।",
      bn: "এমনকি একটি পাবলিক ফলাফল পোর্টাল অফলাইন হয়ে গেলেও (যেমন, ডিডিওএস ওয়েব আক্রমণের কারণে), প্রকৃত ভোটগুলি (কাগজে বা এয়ার-गैपড ইভিএম-এ) নিরাপদে অফলাইনে সংরক্ষিত থাকে।",
      ta: "பொது முடிவுகள் போர்டல் ஆஃப்லைனில் சென்றாலும் (எ.கா., DDoS இணையத் தாக்குதலால்), உண்மையான வாக்குகள் (காகிதத்திலோ அல்லது இணையத் தொடர்பு இல்லாத EVM-களிலோ) பாதுகாப்பாக ஆஃப்லைனில் சேமிக்கப்படும்।",
      mr: "पोर्टल बंद पडले तरी मते ऑफलाइन सुरक्षित साठवली जातात.",
      te: "ఫలితాల పోర్టల్ ఆఫ్ లైన్ లోకి వెళ్ళినప్పటికీ, అసలు ఓట్లు ఆఫ్ లైన్ లో సురక్షితంగా నిల్వ చేయబడతాయి।",
      gu: "સત્તાવાર પરિણામ પોર્ટલ ઓફલાઈન થઈ જાય તો પણ વાસ્તવिक મતો સૂરક્ષિત રીતે ઓફલાઈન સંગ્રહિત થાય છે."
    },
    "Most modern democracies offer postal or absentee voting for citizens abroad, provided they register and request it before the state deadline.": {
      fr: "La plupart des démocraties modernes proposent le vote postal ou par procuration pour les citoyens à l'étranger s'ils s'enregistrent à temps.",
      de: "Die meisten modernen Demokratien bieten Briefwahl oder Stimmabgabe in Abwesenheit für Bürger im Ausland an, sofern sie sich vor dem staatlichen Stichtag registrieren und diese beantragen.",
      jp: "ほとんどの現代の民主主義国では、国の定めた締め切り日までに登録と請求を行えば、国外にいる市民向けに郵便投票や不在者投票を提供しています。",
      br: "A maioria das democracias modernas oferece voto postal ou em trânsito para cidadãos no exterior, desde que se registrem e o solicitem antes do prazo estadual.",
      hi: "अधिकांश आधुनिक लोकतंत्र विदेश में रहने वाले नागरिकों के लिए डाक या अनुपस्थित मतदान की पेशकश करते हैं, बशर्ते वे राज्य की समय सीमा से पहले पंजीकरण करें और इसका अनुरोध करें।",
      bn: "অধিকাংশ আধুনিক গণতন্ত্র বিদেশের নাগরিকদের জন্য ডাক বা অনুপস্থিত ভোটদানের সুবিধা দেয়, যদি তারা নির্দিষ্ট সময়সীমার আগে নিবন্ধন এবং আবেদন করেন।",
      ta: "பெரும்பாலான நவீன ஜனநாயக நாடுகள் வெளிநாட்டில் உள்ள குடிமக்களுக்கு தபால் அல்லது வராத வாக்களிப்பை வழங்குகின்றன, அவர்கள் மாநில காலக்கெடுவுக்கு முன்பே பதிவு செய்து கோர வேண்டும்.",
      mr: "देशाबाहेर राहणाऱ्या नागरिकांसाठी टपाल मतदानाची सुविधा मिळते.",
      te: "విదేశాల్లో ఉన్న పౌరుల కోసం పోస్టల్ ఓటింగ్ సదుపాయం ఉంటుంది।",
      gu: "મોટાભાગની આધુનિક લોકશાહીઓ વિદેશમાં રહેતા નાગરિકો માટે ટપાલ અથવા ગેરહાજર મતદાનની સુવિધા આપે છે, જો કે તેઓ સમયમર્યાદા પહેલાં નોંધણી કરાવે."
    },
    "Voters must vote at their designated constituency polling place where their name is on the electoral roll to prevent double voting.": {
      fr: "Les électeurs doivent voter dans leur bureau désigné où figure leur nom pour éviter les votes multiples.",
      de: "Wähler müssen in ihrem zugewiesenen Wahlbezirk wählen, in dem ihr Name im Wählerverzeichnis steht, um doppelte Stimmabgaben zu verhindern.",
      jp: "重複投票を防ぐため、有権者は選挙人名簿に名前が載っている指定された選挙区の投票所で投票しなければなりません。",
      br: "Os eleitores devem votar na seção eleitoral designada de seu domicílio eleitoral, onde seu nome consta na folha de votação, para evitar votos duplicados.",
      hi: "दोहरे मतदान को रोकने के लिए मतदाताओं को अपने निर्दिष्ट निर्वाचन क्षेत्र के मतदान केंद्र पर ही मतदान करना होगा जहां उनका नाम मतदाता सूची में है।",
      bn: "দ্বৈত ভোটদান রোধ করতে ভোটারদের তাদের নির্দিষ্ট ভোটকেন্দ্রে ভোট দিতে হবে যেখানে তাদের नाम ভোটার তালিকায় রয়েছে।",
      ta: "இரட்டை வாக்களிப்பைத் தடுக்க வாக்காளர்கள் தங்கள் பெயர் வாக்காளர் பட்டியலில் உள்ள குறிப்பிட்ட தொகுதி வாக்குச்சாவடியில் மட்டுமே வாக்களிக்க வேண்டும்.",
      mr: "मतदारांनी त्यांच्या नियुक्त मतदारसंघातील मतदान केंद्रावरच मतदान करणे आवश्यक आहे.",
      te: "ఓటర్లు తమ పేరు ఉన్న పోలింగ్ కేంద్రంలోనే ఓటు వేయాలి।",
      gu: "મતદારોએ તેમના નિયુક્ત મતવિસ્તારના મતદાન મથક પર જ મતદાન કરવું પડશે જ્યાં તેમનું નામ મતદાર યાદીમાં છે."
    },
    "Indelible ink is a standard integrity measure used in countries like India, Indonesia, and Malaysia to physically mark voters who have already voted.": {
      fr: "L'encre indélébile est une mesure d'intégrité classique en Inde, en Indonésie et en Malaisie pour marquer les personnes ayant déjà voté.",
      de: "Unauslöschliche Tinte ist eine standardmäßige Integritätsmaßnahme, die in Ländern wie Indien, Indonesien und Malaysia verwendet wird, um Wähler, die bereits gewählt haben, physisch zu markieren.",
      jp: "消えないインクは、すでに投票した有権者を物理的にマークするために、インド、インドネシア、マレーシアなどの国で使用されている標準的な不正防止対策です。",
      br: "A tinta indelével é uma medida padrão de integridade usada em países como Índia, Indonésia e Malásia para marcar fisicamente os eleitores que já votaram.",
      hi: "अमिट स्याही एक मानक अखंडता उपाय है जिसका उपयोग भारत, इंडोनेशिया और मलेशिया जैसे देशों में पहले से मतदान कर चुके मतदाताओं को चिह्नित करने के लिए किया जाता है।",
      bn: "অমিট কালি হল একটি সাধারণ সততার পরিমাপ যা ভারত, ইন্দোনেশিয়া এবং মালয়েশিয়ার মতো দেশগুলিতে ইতিমধ্যে ভোট দেওয়া ভোটারদের চিহ্নিত করতে वर्गीकृत।",
      ta: "அழியாத மை என்பது இந்தியா, இந்தோனேசியா மற்றும் மலேசியா போன்ற நாடுகளில் ஏற்கனவே வாக்களித்த வாக்காளர்களை அடையாளப்படுத்த பயன்படுத்தப்படும் ஒரு பாதுகாப்பு நடவடிக்கையாகும்.",
      mr: "न पुसता येणारी शाई आधीच मतदान केलेल्या मतदारांना लावली जाते.",
      te: "చేతి వేలికి వేసే సిరా అనేది ఓటు వేసిన వారిని గుర్తించడానికి ఉపయోగించే కొలత।",
      gu: "અમીટ શાહી એ એક પ્રમાણભૂત સુરક્ષા માપદંડ છે જેનો ઉપયોગ ભારત, ઇન્ડોનેશિયા અને મલેશિયા જેવા દેશોમાં પહેલેથી મતદાન કરી ચૂકેલા મતદારોને ચિહ્નિત કરવા માટે થાય છે."
    },
    "Polling hours are strictly defined by federal election laws and commission orders. Local mayors or municipal officers do not have the legal authority to extend voting times.": {
      fr: "Les heures de vote sont strictement définies par les lois fédérales. Les maires locaux n'ont aucun pouvoir légal pour les prolonger.",
      de: "Die Wahlzeiten sind streng durch Bundeswahlgesetze und Kommissionsbeschlüsse geregelt. Lokale Bürgermeister oder Stadtbeamte haben keine rechtliche Befugnis, die Wahlzeiten zu verlängern.",
      jp: "投票時間は連邦選挙法および選挙管理委員会の命令によって厳密に定義されています。地元の市長や地方自治体の職員には、投票時間を延長する法的権限はありません。",
      br: "O horário de votação é estritamente definido pelas leis eleitorais federais e ordens da comissão. Prefeitos locais ou funcionários municipais não têm autoridade legal para estender o horário de votação.",
      hi: "मतदान का समय संघीय चुनाव कानूनों और आयोग के आदेशों द्वारा सख्ती से परिभाषित किया गया है। स्थानीय महापौरों या नगरपालिका अधिकारियों के पास मतदान का समय बढ़ाने का कानूनी अधिकार नहीं है।",
      bn: "ভোটের সময় ফেডারেল নির্বাচনী আইন এবং কমিশন দ্বারা কঠোরভাবে निर्धारित হয়।",
      ta: "வாக்குப்பதிவு நேரம் மத்திய தேர்தல் சட்டங்கள் மற்றும் ஆணையத்தின் உத்தரவுகளால் கண்டிப்பாக வரையறுக்கப்படுகிறது. வாக்குப்பதிவு நேரத்தை நீட்டிக்க உள்ளூர் மேயர்கள் அல்லது நகராட்சி அதிகாரிகளுக்கு சட்டப்பூர்வ அதிகாரம் இல்லை.",
      mr: "मतदानाच्या वेळा कायद्याने ठरवल्या जातात, स्थानिक महापौर त्यात बदल करू शकत नाहीत.",
      te: "పోలింగ్ వేళలు ఎన్నికల చట్టాల ద్వారా ఖచ్చితంగా నిర్వచించబడతాయి।",
      gu: "મતદાનના કલાકો ચૂંટણી કાયદા અને આયોગના આદેશો દ્વારા સખત રીતે વ્યાખ્યાયિત કરવામાં આવ્યા છે."
    },
    "In most democracies (such as the US, UK, and India), anyone already in queue when the polls close must be allowed to vote.": {
      fr: "Dans la plupart des démocraties (US, UK, Inde), toute personne faisant déjà la queue à la fermeture doit être autorisée à voter.",
      de: "In den meisten Demokratien (wie den USA, Großbritannien und Indien) muss jedem, der bei Schließung der Wahllokale bereits in der Schlange steht, die Stimmabgabe gestattet werden.",
      jp: "ほとんどの民主主義国（米国、英国、インドなど）では、投票所が閉まる時にすでに並んでいる人は誰でも投票することが合法的に認められています。",
      br: "Na maioria das democracias (como EUA, Reino Unido e Índia), qualquer pessoa que já estiver na fila quando a votação fechar deve ter permissão para votar.",
      hi: "अधिकांश लोकतंत्रों (जैसे अमेरिका, ब्रिटेन और भारत) में, मतदान बंद होने के समय जो कोई भी कतार में खड़ा है, उसे वोट डालने की अनुमति दी जानी चाहिए।",
      bn: "অধিকাংশ গণতন্ত্রে (যেমন মার্কিন যুক্তরাষ্ট্র, যুক্তরাজ্য এবং ভারত), ভোটগ্রহণের সময় শেষ হওয়ার সময় যারা লাইনে দাঁড়িয়ে আছেন তাদের ভোট দেওয়ার অনুমতি দিতে হবে।",
      ta: "பெரும்பாலான ஜனநாயக நாடுகளில் (அமெரிக்கா, இங்கிலாந்து மற்றும் இந்தியா போன்றவை), வாக்குப்பதிவு முடியும் நேரத்தில் ஏற்கனவே வரிசையில் நிற்கும் எவரும் வாக்களிக்க அனுமதிக்கப்பட வேண்டும்.",
      mr: "मतदान बंद होण्याची वेळ संपत असताना जे कोणी रांगेत उभे आहेत त्यांना मतदान करण्याची परवानगी दिली पाहिजे.",
      te: "పోలింగ్ ముగిసే సమయానికి క్యూలో ఉన్న ప్రతి ఒక్కరినీ ఓటు వేయడానికి అనుమతించాలి।",
      gu: "મોટાભાગની લોકશાહીઓમાં (જેમ કે યુએસ, યુકે અને ભારત), मतदान बंद थવાના સમયે જે કોઈ લાઇનમાં ઊભું હોય તેને મત આપવા દેવો જ જોઈએ."
    },
    "Most countries allow alternative official government IDs (e.g., Passport, Driver's License, Aadhaar card) to verify identity if the Voter Card is missing.": {
      fr: "La plupart des pays acceptent des pièces d'identité alternatives (passeport, permis) si la carte d'électeur est absente.",
      de: "Die meisten Länder erlauben alternative offizielle Regierungsdokumente (z. B. Reisepass, Führerschein), um die Identität zu überprüfen, wenn die Wählerkarte fehlt.",
      jp: "ほとんどの国では、有権者カードがない場合でも、アイデンティティを確認するために代替の公式政府ID（パスポート, 運転免許証など）を使用できます。",
      br: "A maioria dos países permite documentos oficiais de identidade alternativos (por exemplo, Passaporte, Carteira de Habilitação) para verificar a identidade se o Título de Eleitor estiver ausente.",
      hi: "यदि मतदाता कार्ड गायब है तो अधिकांश देश पहचान सत्यापित करने के लिए वैकल्पिक आधिकारिक सरकारी आईडी (जैसे, पासपोर्ट, ड्राइविंग लाइसेंस) की अनुमति देते हैं।",
      bn: "ভোটার কার্ড না থাকলে পরিচয় যাচাই করার জন্য অধিকাংশ দেশ বিকল্প সরকারি আইডি (যেমন পাসপোর্ট, ড্রাইভিং লাইসেন্স) ব্যবহারের অনুমতি देता है।",
      ta: "வாக்காளர் அட்டை இல்லை என்றால், அடையாளத்தை சரிபார்க்க பெரும்பாலான நாடுகள் மாற்று அரசு அடையாள அட்டைகளை (எ.கா., பாஸ்போர்ட், ஓட்டுநர் உரிமம்) அனுமதிக்கின்றன.",
      mr: "मतदार ओळखपत्र गहाळ झाल्यास इतर अधिकृत ओळखपत्रे चालतात.",
      te: "ఓటరు కార్డు లేనట్లయితే ప్రత్యామ్నాయ ప్రభుత్వ గుర్तिంపు కార్డులను అనుమతిస్తారు।",
      gu: "જો મતદાર કાર્ડ ખોવાઈ ગયું હોય તો મોટાભાગના દેશો ઓળખ ચકાસવા માટે વૈકલ્પિક સત્તાવાર સરકારી આઈડી (દા.ત., પાસપોર્ટ, ડ્રાઇવિંગ લાયસન્સ) ની મંજૂરી આપે છે."
    },
    "The Voter Verified Paper Audit Trail (VVPAT) prints a physical slip for 7 seconds to let the voter confirm the machine registered their vote correctly.": {
      fr: "Le VVPAT imprime un reçu papier pendant 7 secondes pour confirmer le vote enregistré par la machine.",
      de: "Der VVPAT druckt 7 Sekunden lang einen physischen Beleg aus, damit der Wähler bestätigen kann, dass die Maschine seine Stimme korrekt registriert hat.",
      jp: "有権者確認用紙監査証跡（VVPAT）は、機械が自分の投票を正しく登録したか確認できるよう、物理的な票の控えを7秒間印刷します。",
      br: "A urna com comprovante impresso (VVPAT) exibe um comprovante físico por 7 segundos para que o eleitor confirme se a urna registrou seu voto corretamente.",
      hi: "वोटर वेरिफाइड पेपर ऑडिट ट्रेल (वीवीपीएटी) 7 सेकंड के लिए एक भौतिक पर्ची प्रिंट करता है ताकि मतदाता पुष्टि कर सके कि मशीन ने उसका वोट सही ढंग से दर्ज किया है।",
      bn: "ভোটার ভেরিফায়েড পেপার অডিট ট্রেল (ভিভিওপিএটি) ৭ সেকেন্ডের জন্য একটি কাগজের স্লিপ প্রিন্ট করে যাতে ভোটার নিশ্চিত হতে পারেন যে মেশিনটি তার ভোট সঠিকভাবে রেকর্ড করেছে।",
      ta: "வாக்காளர் சரிபார்க்கப்பட்ட காகித தணிக்கை சோதனை (VVPAT) இயந்திரம் தங்கள் வாக்கை சரியாகப் பதிவு செய்துள்ளதா என்பதை வாக்காளர் உறுதிப்படுத்த 7 வினாடிகளுக்கு ஒரு சீட்டை அச்சிடுகிறது.",
      mr: "VVPAT यंत्र ७ सेकंदांसाठी कागदी पावती प्रिंट करते.",
      te: "VVPAT ఓటరు తన ఓటు సరిగ్గా నమోదైందని నిర్धారించుకోవడానికి 7 సెకన్ల పాటు కాగితపు స్లిప్‌ను ముద్రిస్తుంది।",
      gu: "વોટર વેરીફાઇડ পেપર ઓડิต ટ્રેલ (VVPAT) ૭ સેકન્ડ માટે એક ભૌતિક કાપલી પ્રિન્ટ કરે છે જેથી મતદાર ખાતરી કરી શકે કે મશીને તેનો મત સાચો નોંધ્યો છે."
    },
    "The ballot is strictly secret. Publishing or uploading a photo of your marked ballot is illegal in most democracies to prevent voter coercion and vote buying.": {
      fr: "Le vote est strictement secret. Publier une photo de son bulletin est illégal dans la plupart des pays pour éviter l'achat de votes.",
      de: "Die Stimmabgabe ist streng geheim. Das Veröffentlichen oder Hochladen eines Fotos Ihres ausgefüllten Stimmzettels ist in den meisten Demokratien illegal, um Wählernötigung und Stimmenkauf zu verhindern.",
      jp: "投票の秘密は厳格に守られます。有権者への強要や買収を防ぐため、記入済みの投票用紙の写真を公開またはアップロードすることは、ほとんどの民主主義国で違法です。",
      br: "O voto é estritamente secreto. Publicar ou enviar uma foto da sua cédula marcada é ilegal na maioria das democracias para evitar coação de eleitores e compra de votos.",
      hi: "मतदान कड़ाई से गुप्त है। मतदाताओं को जबरदस्ती और वोट खरीदने से रोकने के लिए अधिकांश लोकतंत्रों में आपके चिह्नित मतपत्र की तस्वीर प्रकाशित या अपलोड करना अवैध है।",
      bn: "ভোটদান কঠোরভাবে গোপনীয়। ভোটারদের ভয় দেখানো এবং ভোট কেনাবেচা রোধ করতে আপনার ব্যালটের ছবি প্রকাশ করা বেআইনি।",
      ta: "வாக்களிப்பு முற்றிலும் ரகசியமானது. வாக்காளர் வற்புறுத்தல் மற்றும் வாக்கு வாங்குவதைத் தடுக்க பெரும்பாலான ஜனநாயக நாடுகளில் உங்கள் குறிக்கப்பட்ட வாக்குச்சீட்டின் புகைப்படத்தை வெளியிடுவது அல்லது பதிவேற்றுவது சட்டவிரோதமானது.",
      mr: "मतदान अत्यंत गुप्त आहे. मतपत्रिका किंवा मतदानाचा फोटो काढणे बेकायदेशीर आहे.",
      te: "ఓటింగ్ ఖచ్చితంగా రహస్యమైనది, బ్యాలెట్ పేపర్ ఫోటో తియ్యడం నేరం।",
      gu: "મતદાન સખત રીતે ગુપ્ત છે. મતદારો પર દબાણ અને મત ખરીદી અટકાવવા માટે મોટાભાગની લોકશાહીઓમાં તમારા ચિહ્નિત મતપત્રનો ફોટો પ્રકાશિત કરવો કે અપલોડ કરવો ગેરકાયદેસર છે."
    }
  };
  return translations[reasonText]?.[lang] || reasonText;
};

const translateFunFact = (factText, lang) => {
  const translations = {
    "India's general election involves nearly 1 billion eligible voters, making it the largest democratic exercise in human history.": {
      fr: "L'élection générale en Inde implique près d'un milliard d'électeurs, le plus grand exercice démocratique de l'histoire.",
      de: "Indiens Parlamentswahl umfasst fast 1 Milliarde Wahlberechtigte, was sie zur größten demokratischen Übung der Menschheitsgeschichte macht.",
      jp: "インドの総選挙には約10億人の有権者が関わっており、人類史上最大の民主主義の営みとなっています。",
      br: "A eleição geral da Índia envolve quase 1 bilhão de eleitores elegíveis, tornando-se o maior exercício patrimonial da história humana.",
      hi: "भारत के आम चुनाव में लगभग 1 अरब पात्र मतदाता शामिल हैं, जो इसे मानव इतिहास का सबसे बड़ा लोकतांत्रिक अभ्यास बनाता है।",
      bn: "ভারতের সাধারণ নির্বাচনে প্রায় ১০০ কোটি ভোটার অংশ নেন, যা মানব ইতিহাসের বৃহত্তম গণতান্ত্রিক অনুশীলন।",
      ta: "இந்தியாவின் பொதுத் தேர்தலில் கிட்டத்தட்ட 1 பில்லியன் தகுதியுள்ள வாக்காளர்கள் பங்கேற்கிறார்கள், இது மனித வரலாற்றில் மிகப்பெரிய ஜனநாயக செயல்பாடாகும்.",
      mr: "भारताच्या सार्वत्रिक निवडणुकीत जवळपास १ अब्ज पात्र मतदार सहभागी होतात, ज्यामुळे हा मानवी इतिहासातील सर्वात मोठा लोकशाही सराव बनतो.",
      te: "భారతదేశ సార్వత్రిక ఎన్నికలలో దాదాపు 1 బిలియన్ మంది అర్హులైన ఓటర్లు పాల్గొంటారు, ఇది మానవ చరిత్రలోనే అతిపెద్ద ప్రజాస్వామ్య ప్రక్రియ.",
      gu: "ભારતની સામાન્ય ચૂંટણીમાં લગભગ ૧ અબજ પાત્ર મતદારો સામેલ છે, જે તેને માનવ ઇતિહાસની સૌથી મોટી લોકશાહી કવાયત બનાવે છે."
    },
    "In Estonia, citizens have been able to cast their legally binding votes online from their own computers since 2005.": {
      fr: "En Estonie, les citoyens peuvent voter en ligne de manière légale depuis leur propre ordinateur depuis 2005.",
      de: "In Estland können Bürger seit 2005 ihre rechtsverbindliche Stimme online von ihrem eigenen Computer aus abgeben.",
      jp: "エストニアでは、2005年以来、市民が自宅のコンピューターからオンラインで法的に有効な投票を行うことができます。",
      br: "Na Estônia, os cidadãos podem votar online de forma juridicamente vinculativa em seus próprios computadores desde 2005.",
      hi: "एस्टोनिया में, नागरिक 2005 से अपने कंप्यूटर से ऑनलाइन कानूनी रूप से बाध्यकारी वोट डालने में सक्षम हैं।",
      bn: "এস্তোনিয়ায় ২০০৫ সাল থেকে নাগরিকরা তাদের নিজস্ব কম্পিউটার থেকে অনলাইনে আইনত বাধ্যতামূলূক ভোট দিতে পারছেন।",
      ta: "எஸ்தோனியாவில், குடிமக்கள் 2005 முதல் தங்கள் சொந்த கணினிகளிலிருந்து ஆன்லைனில் சட்டப்பூர்வமாக செல்லுபடியாகும் வாக்குகளைப் பதிவு செய்ய முடிகிறது.",
      mr: "एस्टोनियामध्ये, नागरिक २००५ पासून स्वतःच्या कॉम्प्युटरवरून ऑनलाइन कायदेशीररित्या बंधनकारक मतदान करू शकत आहेत.",
      te: "ఎస్టోనియాలో, పౌరులు 2005 నుండి వారి స్వంత కంప్యూటర్ల నుండి ఆన్‌లైన్‌లో చట్టబద్ధమైన ఓటు వేయగలుగుతున్నారు.",
      gu: "એસ્ટોનિયામાં, નાગરિકો ૨૦૦૫ થી તેમના પોતાના કમ્પ્યુટર પરથી ઓનલાઇન કાનૂની રીતે માન્ય મત આપવા માટે સક્ષમ છે."
    },
    "Brazil's Urna Eletrônica processes millions of votes in hours, virtually eliminating paper ballots.": {
      fr: "L'Urna Eletrônica du Brésil traite des millions de votes en quelques heures, éliminant le papier.",
      de: "Brasiliens Urna Eletrônica verarbeitet Millionen von Stimmen in wenigen Stunden und macht Stimmzettel aus Papier praktisch überflüssig.",
      jp: "ブラジルの電子投票機（ウルナ・エレトロニカ）は、数時間で数百万票を処理し、紙の投票用紙を実質的に排除しています。",
      br: "A Urna Eletrônica do Brasil processa milhões de votos em poucas horas, praticamente eliminando as cédulas de papel.",
      hi: "ब्राजील की उरना एलेक्ट्रोनिका कुछ ही घंटों में लाखों वोटों को संसाधित करती है, जिससे कागजी मतपत्र लगभग समाप्त हो जाते हैं।",
      bn: "ব্রাজিলের উরনা ইলেকট্রনিকা কয়েক ঘণ্টার মধ্যে লাখ লাখ ভোট प्रक्रिया করে, যা কাগজের ব্যালটকে কার্যত দূর করেছে।",
      ta: "பிரேசிலின் மின்னணு வாக்குப்பதிவு இயந்திரம் (Urna Eletrônica) மில்லியன் கணக்கான வாக்குகளை சில மணிநேரங்களில் செயலாக்குகிறது, காகித வாக்குச்சீட்டுகளை முற்றிலும் ஒழித்துக்கட்டுகிறது.",
      mr: "ब्राझीलचे उरना इलेक्ट्रॉनिक अवघ्या काही तासांत लाखो मतांवर प्रक्रिया करते, ज्यामुळे कागदी मतपत्रिका जवळजवळ संपुष्टात आल्या आहेत.",
      te: "బ్రెజిల్ యొక్క ఉర్నా ఎలక్ట్రానిక్ కొన్ని గంటల్లోనే మిలియన్ల ఓట్లను ప్రాసెస్ చేస్తుంది, కాగితపు బ్యాలెట్లను దాదాపుగా తొలగించింది.",
      gu: "બ્રાઝિલનું ઉર્ના ઇલેક્ટ્રોનિકા થોડા જ કલાકોમાં લાખો મતોની પ્રક્રિયા કરે છે, જેનાથી કાગળના મતપત્રો વર્ચ્યુઅલી નાબૂદ થાય છે."
    },
    "Australia enforces compulsory voting; if you are registered and do not vote, you may face a fine.": {
      fr: "L'Australie impose le vote obligatoire ; sans participation, vous risquez une amende.",
      de: "Australien setzt die Wahlpflicht durch. Wenn Sie registriert sind und nicht wählen, müssen Sie mit einer Geldstrafe rechnen.",
      jp: "オーストラリアは義務投票制を実施しています。登録されていて投票しない場合、罰金が科される可能性があります。",
      br: "A Austrália impõe o voto obrigatório; se você for registrado e não votar, poderá enfrentar uma multa.",
      hi: "ऑस्ट्रेलिया अनिवार्य मतदान लागू करता है; यदि आप पंजीकृत हैं और मतदान नहीं करते हैं, तो आपको जुर्माने का सामना करना पड़ सकता है।",
      bn: "অস্ট্রেলিয়া বাধ্যতামূলক ভোটদান কার্যকর করে; আপনি নিবন্ধিত হয়ে ভোট না দিলে আপনাকে জরিমানার মুখোমুখি হতে হতে পারে।",
      ta: "ஆஸ்திரேலியா கட்டாய வாக்களிப்பை அமல்படுத்துகிறது; நீங்கள் பதிவுசெய்து வாக்களிக்கவில்லை என்றால், நீங்கள் அபராதத்தை எதிர்கொள்ள நேரிடலாம்.",
      mr: "ऑस्ट्रेलिया अनिवार्य मतदान लागू करतो; जर तुम्ही नोंदणीकृत असाल आणि मतदान केले नाही, तर तुम्हाला दंडाचा सामना करावा लागू शकतो.",
      te: "ఆస్ట్రేలియా తప్పనిసరి ఓటింగ్‌ను అమలు చేస్తుంది; మీరు నమోదై ఓటు వేయకపోతే, జరిమానా ఎదుర్కోవాల్సి రావచ్చు.",
      gu: "ઓસ્ટ્રેલિયા ફરજياત મતદાન લાગુ કરે છે; જો તમે નોંધાયેલા હોવ અને મતદાન ન કરો તો તમારે દંડનો सामना કરવો પડી શકે છે."
    },
    "The US Electoral College has 538 electors; a majority of 270 is required to win the presidency.": {
      fr: "Le Collège électoral américain compte 538 grands électeurs ; une majorité de 270 est requise.",
      de: "Das US-Wahlmännerkollegium hat 538 Wahlmänner. Eine Mehrheit von 270 ist erforderlich, um die Präsidentschaft zu gewinnen.",
      jp: "米国の選挙人団は538人の選挙人で構成されており、大統領に就任するには過半数の270人が必要です。",
      br: "O Colégio Eleitoral dos EUA tem 538 eleitores; é necessária uma maioria de 270 para vencer a presidência.",
      hi: "अमेरिकी इलेक्टोरल कॉलेज में 538 निर्वाचक हैं; राष्ट्रपति पद जीतने के लिए 270 के बहुमत की आवश्यकता होती है।",
      bn: "মার্কিন ইলেক্টোরাল কলেজে ৫৩৮ জন ভোটার রয়েছেন; राष्ट्रपति পদ জয়ের জন্য ২৭০ জনের সংখ্যাগরিষ্ঠता প্রয়োজন।",
      ta: "அமெரிக்க வாக்காளர் குழுவில் 538 வாக்காளர்கள் உள்ளனர்; ஜனாதிபதி பதவியை வெல்ல 270 பெரும்பான்மை தேவை.",
      mr: "अमेरिकेच्या इलेक्टोरल कॉलेजमध्ये ५३८ मतदार आहेत; राष्ट्रपती पद जिंकण्यासाठी २性の मते लागतात.",
      te: "అమెరికా ఎలక్టోరಲ್ కాలేజీలో 538 మంది ఎలక్టర్లు ఉన్నారు; అధ్యక్ష పీఠాన్ని దక్కించుకోవడానికి 270 మెజారిటీ అవసరం.",
      gu: "યુએસ ઇલેક્ટ્રોરેલ કોલેજમાં ૫૩૮ મતદારો છે; રાષ્ટ્રપતિ પદ જીતવા માટે ૨૭૦ ની બહુમતી જરૂરી છે."
    }
  };
  return translations[factText]?.[lang] || factText;
};

const translateTimelineDetail = (text, lang) => {
  if (!text) return "";
  const translations = {
    // Subtitles
    "Electoral Roll Enrollment & Verification": {
      fr: "Inscription et vérification sur les listes électorales",
      de: "Wählerverzeichnisregistrierung & Überprüfung",
      jp: "選挙人名簿の登録と確認",
      br: "Inscrição e Verificação no Título de Eleitor",
      hi: "मतदाता सूची नामांकन और सत्यापन",
      bn: "ভোটার তালিকাভুক্তি এবং যাচাইকরণ",
      ta: "வாக்காளர் பட்டியல் பதிவு மற்றும் சரிபார்ப்பு",
      mr: "मतदार यादी नोंदणी आणि पडताळणी",
      te: "ఓటరు జాబితా నమోదు & ధృవీకరణ",
      gu: "મતદાર યાદી નોંધણી અને ચકાસણી"
    },
    "Nomination, Campaign Rules & Manifestos": {
      fr: "Nomination, règles de campagne et manifestes",
      de: "Nominierung, Wahlkampfregeln & Manifeste",
      jp: "推薦、選挙運動規則、およびマニフェスト",
      br: "Candidatura, Regras de Campanha e Manifestos",
      hi: "नामांकन, अभियान नियम और घोषणापत्र",
      bn: "মনোনয়ন, প্রচারের নিয়ম এবং ইশতেহার",
      ta: "வேட்புமனு, பிரச்சார விதிகள் மற்றும் தேர்தல் அறிக்கைகள்",
      mr: "नामनिर्देशन, प्रचार नियम आणि जाहीरनामे",
      te: "నామినేషన్, ప్రచార నిబంధనలు & ప్రణాళికలు",
      gu: "નામાંકન, પ્રચાર નિયમો અને જાહેરનામા"
    },
    "Ballot Casting & Polling Protocols": {
      fr: "Vote et protocoles de scrutin",
      de: "Stimmabgabe & Wahlprotokolle",
      jp: "投票の実施と投票所プロトコル",
      br: "Votação e Protocolos de Seção",
      hi: "मतदान और मतदान प्रोटोकॉल",
      bn: "ভোটদান এবং ভোটদান প্রোটোকল",
      ta: "வாக்குப்பதிவு மற்றும் வாக்குச்சாவடி நெறிமுறைகள்",
      mr: "मतदान आणि मतदान प्रक्रिया",
      te: "ఓటు వేయడం & పోలింగ్ ప్రోటోకాల్స్",
      gu: "મતદાન અને મતદાન પ્રોટોકોલ"
    },
    "Ballot Tallying & Representative Declaration": {
      fr: "Dépouillement des votes et déclaration des représentants",
      de: "Stimmzettelzählung & Vertretereerklärung",
      jp: "開票と代表者の宣言",
      br: "Apuração dos Votos e Declaração de Representantes",
      hi: "मतगणना और प्रतिनिधि घोषणा",
      bn: "ভোট গণনা এবং প্রতিনিধি ঘোষণা",
      ta: "வாக்கு எண்ணிக்கை மற்றும் பிரதிநிதி அறிவிப்பு",
      mr: "मतमोजणी आणि प्रतिनिधींची घोषणा",
      te: "ఓట్ల లెక్కింపు & ప్రతినిధుల ప్రకటన",
      gu: "મત ગણતરી અને પ્રતિનિધિઓની જાહેરાત"
    },
    
    // Durations
    "Ongoing / Closes ~3-4 weeks before voting day": {
      fr: "En cours / Clôture ~3-4 semaines avant le jour du vote",
      de: "Laufend / Schließt ca. 3–4 Wochen vor dem Wahltag",
      jp: "継続中 / 投票日の約3〜4週間前に締め切り",
      br: "Contínuo / Encerra ~3-4 semanas antes do dia da votação",
      hi: "सक्रिय / मतदान के दिन से लगभग 3-4 सप्ताह पहले बंद",
      bn: "চলমান / ভোটগ্রহণের প্রায় ৩-৪ সপ্তাহ আগে বন্ধ হয়",
      ta: "செயலில் உள்ளது / வாக்குப்பதிவு நாளுக்கு ~3-4 வாரங்களுக்கு முன்பு முடிவடையும்",
      mr: "सुरू आहे / मतदानाच्या ३-४ आठवडे आधी बंद होते",
      te: "కొనసాగుతోంది / పోలింగ్ రోజుకు 3-4 వారాల ముందు ముగుస్తుంది",
      gu: "ચાલુ છે / મતદાનના ૩-૪ અઠવાડિયા પહેલાં બંધ થાય છે"
    },
    "Starts upon election decree; ends 48h before voting": {
      fr: "Commence dès le décret électoral ; se termine 48h avant le vote",
      de: "Beginnt mit dem Wahlerlass; endet 48 Stunden vor der Wahl",
      jp: "選挙布告とともに開始、投票の48時間前に終了",
      br: "Inicia com o decreto eleitoral; encerra 48h antes da votação",
      hi: "चुनावी आदेश पर शुरू; मतदान से 48 घंटे पहले समाप्त",
      bn: "নির্বাচনী ডিক্রির পর শুরু; ভোটগ্রহণের ৪৮ ঘণ্টা আগে শেষ হয়",
      ta: "தேர்தல் ஆணை வெளியானதும் தொடங்கும்; வாக்குப்பதிவுக்கு 48 மணி நேரத்திற்கு முன் முடியும்",
      mr: "निवडणूक जाहीर झाल्यावर सुरू होते; मतदानाच्या ४८ तास आधी संपते",
      te: "ఎన్నికల నోటిఫికేషన్ తో ప్రారంభం; ఓటింగ్‌కు 48 గంటల ముందు ముగుస్తుంది",
      gu: "ચૂંટણી જાહેરનામું બહાર પડતાં શરૂ થાય છે; મતદાનના ૪૮ કલાક પહેલાં સમાપ્ત થાય છે"
    },
    "Single day (or multi-phase in larger nations)": {
      fr: "Un seul jour (ou plusieurs phases dans les grands pays)",
      de: "Ein einziger Tag (oder mehrere Phasen in größeren Ländern)",
      jp: "単日（大国では複数日程で行われる場合あり）",
      br: "Dia único (ou multi-etapas em países maiores)",
      hi: "एक दिन (या बड़े देशों में बहु-चरण)",
      bn: "একক দিন (বা বৃহৎ দেশগুলিতে বহু-ধাপ বিশিষ্ট)",
      ta: "ஒரே நாள் (அல்லது பெரிய நாடுகளில் பல கட்டங்களாக)",
      mr: "एकच दिवस (किंवा मोठ्या देशांमध्ये अनेक टप्प्यांत)",
      te: "ఒకటి లేదా అంతకంటే ఎక్కువ దశల్లో జరుగుతుంది",
      gu: "એક જ દિવસ (અથવા મોટા દેશોમાં બહુ-તબક્કાવાર)"
    },
    "1 to 7 days post-election (depending on vote method)": {
      fr: "1 à 7 jours après l'élection (selon le mode de scrutin)",
      de: "1 bis 7 Tage nach der Wahl (je nach Abstimmungsmethode)",
      jp: "選挙後1〜7日（投票方法による）",
      br: "1 a 7 dias pós-eleição (dependendo do método de votação)",
      hi: "चुनाव के 1 से 7 दिन बाद (मतदान पद्धति के आधार पर)",
      bn: "নির্বাচন পরবর্তী ১ থেকে ৭ দিন (ভোটের পদ্ধতির ওপর নির্ভর করে)",
      ta: "தேர்தலுக்குப் பின் 1 முதல் 7 நாட்கள் (வாக்களிக்கும் முறையைப் பொறுத்து)",
      mr: "निवडणुकीनंतर १ ते ७ दिवसांत (मतदान पद्धतीनुसार)",
      te: "ఎన్నికల తర్వాత 1 నుండి 7 రోజులు (ఓటింగ్ పద్ధతిని బట్టి)",
      gu: "ચૂંટણી પછી ૧ થી ૭ દિવસમાં (મતદાન પદ્ધતિના આધારે)"
    },

    // Checklist bullets
    "Verification: Proof of citizenship, age, and residency checks are conducted.": {
      fr: "Vérification : contrôle de la citoyenneté, de l'âge et de la résidence.",
      de: "Überprüfung: Staatsbürgerschafts-, Alters- und Wohnsitzprüfungen werden durchgeführt.",
      jp: "検証：市民権、年齢、および居住地のチェックが実施されます。",
      br: "Verificação: São realizados testes de cidadania, idade e residência.",
      hi: "सत्यापन: नागरिकता, आयु और निवास की जांच की जाती है।",
      bn: "যাচাইকরণ: নাগরিকত্ব, বয়স এবং বাসস্থানের পরীক্ষা করা হয়।",
      ta: "சரிபார்ப்பு: குடியுரிமை, வயது மற்றும் வசிப்பிட சோதனைகள் நடத்தப்படுகின்றன.",
      mr: "पडताळणी: नागरिकत्व, वय आणि वास्तव्याची तपासणी केली जाते.",
      te: "ధృవీకరణ: పౌరసత్వం, వయస్సు మరియు నివాస తనిఖీలు నిర్వహించబడతాయి.",
      gu: "ચકાસણી: નાગરિકત્વ, ઉંમર અને રહેઠાણની ચકાસણી કરવામાં આવે છે."
    },
    "Electoral Roll: Draft rolls are published for public scrutiny and correction.": {
      fr: "Listes électorales : publication de projets pour examen public et correction.",
      de: "Wählerverzeichnis: Entwürfe werden zur öffentlichen Einsichtnahme und Korrektur veröffentlicht.",
      jp: "選挙人名簿：有権者の閲覧と訂正のために名簿原案が公開されます。",
      br: "Título de Eleitor: Listas preliminares são publicadas para fiscalização e correções.",
      hi: "मतदाता सूची: सार्वजनिक जांच और सुधार के लिए मसौदा सूची प्रकाशित की जाती है।",
      bn: "ভোটার তালিকা: জনসাধারণের যাচাই এবং সংশোধনের জন্য খসড়া তালিকা প্রকাশ করা হয়।",
      ta: "வாக்காளர் பட்டியல்: பொது ஆய்வு மற்றும் திருத்தத்திற்காக வரைவு பட்டியல்கள் வெளியிடப்படுகின்றன.",
      mr: "मतदार यादी: सार्वजनिक तपासणी आणि दुरुस्तीसाठी मसुदा यादी प्रसिद्ध केली जाते.",
      te: "ఓటరు జాబितా: పబ్లిక్ పరిశీలన మరియు సవరణ కోసం ముసాయిదా రోల్స్ ప్రచురించబడతాయి.",
      gu: "મતદાર યાદી: સાર્વજનિક ચકાસણી અને સુધારણા માટે પ્રારંભિક યાદી પ્રકાશિત કરવામાં આવે છે."
    },
    "Voter Card: Successful registrants receive national/regional biometric voter credentials.": {
      fr: "Carte d'électeur : les inscrits reçoivent des identifiants biométriques nationaux/régionaux.",
      de: "Wählerausweis: Erfolgreich Registrierte erhalten nationale/regionale biometrische Wählernachweise.",
      jp: "投票カード：登録完了者に国または地域のバイオメトリック投票資格証明書が交付されます。",
      br: "Cartão do Eleitor: Registrados aprovados recebem credenciais biométricas nacionais/regionais.",
      hi: "मतदाता कार्ड: सफल पंजीकृत मतदाताओं को राष्ट्रीय/क्षेत्रीय बायोमेट्रिक क्रेडेंशियल प्राप्त होते हैं।",
      bn: "ভোটার কার্ড: সফল নিবন্ধনকারীরা জাতীয়/আঞ্চলিক বায়োমেট্রিক ভোটার পরিচয়পত্র পান।",
      ta: "வாக்காளர் அட்டை: வெற்றிகரமாக பதிவு செய்தவர்கள் தேசிய/பிராந்திய பயோமெட்ரிக் வாக்காளர் சான்றுகளைப் பெறுகிறார்கள்.",
      mr: "मतदार ओळखपत्र: यशस्वी नोंदणीकृत मतदारांना राष्ट्रीय/प्रादेशिक बायोमेट्रिक ओळखपत्र मिळते.",
      te: "ఓటరు కార్డు: విజయవంతంగా నమోదైన వారికి జాతీయ/ప్రాంతీయ బయోమెట్రిక్ ఓటరు ఆధారాలు అందుతాయి.",
      gu: "મતદાર કાર્ડ: સફળતાપૂર્વક નોંધણી કરાવનારને રાષ્ટ્રીય/પ્રાદેશિક બાયોમેટ્રિક ઓળખપત્ર મળે છે."
    },
    "Candidate Filing: Nomination papers, affidavits, and financial deposits are submitted.": {
      fr: "Dépôt des candidatures : soumission des documents de nomination, affidavits et dépôts financiers.",
      de: "Kandidatenregistrierung: Nominierungsunterlagen, eidesstattliche Erklärungen und Kautionen werden eingereicht.",
      jp: "候補者届出：推薦書、宣誓供述書、および供託金が提出されます。",
      br: "Registro de Candidatura: Documentação, declarações e depósitos financeiros são enviados.",
      hi: "उम्मीदवार दाखिल करना: नामांकन पत्र, शपथ पत्र और वित्तीय जमा राशि जमा की जाती है।",
      bn: "প্রার্থী নিবন্ধন: মনোনয়নপত্র, হলফনামা এবং আর্থিক জামানত জমা দেওয়া হয়।",
      ta: "வேட்புமனு தாக்கல்: வேட்புமனுக்கள், வாக்குமூலங்கள் மற்றும் நிதி வைப்புத்தொகை ஆகியவை சமர்ப்பிக்கப்படுகின்றன.",
      mr: "उमेदवारी अर्ज: नामनिर्देशन पत्रे, शपथपत्रे आणि अनामत रक्कम जमा केली जाते.",
      te: "అభ్యర్థి ఫైలింగ్: నామినేషన్ పత్రాలు, అఫిడవిట్లు మరియు ఆర్థిక డిపాజిట్లు సమర్పించబడతాయి.",
      gu: "ઉમેદવારી પત્રક: નામાંકન પત્રો, સોગંદનામા અને નાણાકીય ડિપોઝિટ સબમિટ કરવામાં આવે છે."
    },
    "Regulations: Strict rules on media advertising, public speech, and financing take effect.": {
      fr: "Réglementation : entrée en vigueur de règles strictes sur la publicité, les discours et le financement.",
      de: "Vorschriften: Strikte Regeln für Medienwerbung, öffentliche Reden und Parteispenden treten in Kraft.",
      jp: "規制：メディア広告、公の演説、および資金調達に関する厳格な規則が適用されます。",
      br: "Regulamentações: Entram em vigor regras estritas sobre anúncios, discursos e financiamento.",
      hi: "नियम: मीडिया विज्ञापन, सार्वजनिक भाषण और वित्तपोषण पर सख्त नियम लागू होते हैं।",
      bn: "নিয়মকানুন: মিডিয়া বিজ্ঞাপন, প্রকাশ্য বক্তৃতা এবং অর্থায়নের ওপর কঠোর নিয়ম কার্যকর হয়।",
      ta: "விதிமுறைகள்: ஊடக விளம்பரம், பொதுப் பேச்சு மற்றும் நிதி ஆகியவற்றில் கடுமையான விதிகள் அமலுக்கு வருகின்றன.",
      mr: "नियम: मीडिया जाहिराती, सार्वजनिक भाषणे आणि निवडणूक खर्चावर कडक नियम लागू होतात.",
      te: "నిబంధనలు: మీడియా ప్రకటనలు, బహిరంగ ప్రసంగాలు మరియు నిధులపై కఠినమైన నిబంధనలు అమలులోకి వస్తాయి.",
      gu: "નિયમો: મીડિયા જાહેરાતો, જાહેર ભાષણો અને નાણાકીય વ્યવહારો પર કડક નિયમો લાગુ પડે છે."
    },
    "Manifestos: Parties release detailed policy agendas and developmental commitments.": {
      fr: "Manifestes : les partis publient des programmes politiques détaillés et des engagements.",
      de: "Manifeste: Parteien veröffentlichen detaillierte politische Agenden und Entwicklungsversprechen.",
      jp: "マニフェスト：政党が詳細な政策アジェンダと開発公約を発表します。",
      br: "Manifestos: Os partidos divulgam suas propostas detalhadas e compromissos de governo.",
      hi: "घोषणापत्र: दल विस्तृत नीति एजेंडा और विकास प्रतिबद्धताओं को जारी करते हैं।",
      bn: "ইশতেহার: দলগুলি তাদের নীতি এবং উন্নয়নমূলক অঙ্গীকার প্রকাশ করে।",
      ta: "தேர்தல் அறிக்கை: கட்சிகள் விரிவான கொள்கை திட்டங்களையும் வளர்ச்சி வாக்குறுதிகளையும் வெளியிடுகின்றன.",
      mr: "जाहीरनामा: राजकीय पक्ष त्यांचे सविस्तर धोरणात्मक अजेंडा आणि आश्वासने जाहीर करतात.",
      te: "ప్రణాళికలు: పార్టీలు తమ ఎన్నికల ప్రణాళికలు మరియు అభివృద్ధి హామీలను విడుదల చేస్తాయి.",
      gu: "જાહેરનામા: પક્ષો વિગતવાર નીતિ એજન્ડા અને વિકાસની પ્રતિબદ્ધતાઓ બહાર પાડે છે."
    },
    "Identification: Double-check of voter rolls and credential validation at the booth.": {
      fr: "Identification : double contrôle des listes électorales et validation des informations d'identité.",
      de: "Identifikation: Zweifache Überprüfung der Wählerlisten und Ausweisprüfung in der Kabine.",
      jp: "本人確認：投票ブースでの選挙人名簿との照合および資格証明書の検証を行います。",
      br: "Identificação: Verificação dupla das listas e validação de documentos na cabine.",
      hi: "पहचान: बूथ पर मतदाता सूची की दोहरी जांच और पहचान पत्र का सत्यापन।",
      bn: "পরিচয়পত্র যাচাই: বুথে ভোটার তালিকা এবং পরিচয়পত্রের সত্যতা যাচাই করা হয়।",
      ta: "அடையாளம் காணல்: வாக்குச்சாவடியில் வாக்காளர் பட்டியல்கள் மற்றும் அடையாள அட்டையை இருமுறை சரிபார்த்தல்.",
      mr: "ओळख: मतदान केंद्रावर मतदार यादी आणि ओळखपत्रांची दुहेरी तपासणी केली जाते.",
      te: "గుర్తింపు: పోలింగ్ బూత్ వద్ద ఓటరు జాబితాలు మరియు ఆధారాల ధృవీకరణ.",
      gu: "ઓળખ: મથક પર મતદાર યાદીની બેવડી ચકાસણી અને ઓળખપત્રની માન્યતા."
    },
    "Secure Casting: Votes cast via electronic voting machine, ballot paper, or mail-in system.": {
      fr: "Vote sécurisé : vote par machine électronique, bulletin papier ou vote par correspondance.",
      de: "Sichere Stimmabgabe: Stimmen werden über Wahlmaschinen, Stimmzettel oder Briefwahl abgegeben.",
      jp: "安全な投票：電子投票機、投票用紙、または郵便投票システムを通じて投票が行われます。",
      br: "Votação Segura: Votos são depositados via urna eletrônica, cédula de papel ou voto postal.",
      hi: "सुरक्षित मतदान: इलेक्ट्रॉनिक वोटिंग मशीन, मतपत्र या डाक प्रणाली के माध्यम से मतदान।",
      bn: "নিরাপদ ভোটদান: ইলেকট্রনিক ভোটিং মেশিন, ব্যালট পেপার বা ডাকযোগে ভোট দেওয়া হয়।",
      ta: "பாதுகாப்பான வாக்களிப்பு: மின்னணு வாக்குப்பதிவு இயந்திரம், வாக்குச்சீட்டு அல்லது தபால் முறை மூலம் வாக்கு செலுத்துதல்.",
      mr: "सुरक्षित मतदान: इलेक्ट्रॉनिक मतदान यंत्र, मतपत्रिका किंवा टपाल यंत्रणेद्वारे मतदान.",
      te: "సురక్షిత ఓటింగ్: ఎలక్ట్రానిక్ ఓటింగ్ మెషిన్, బ్యాలెట్ పేపర్ లేదా తపాలా విధానం ద్వారా ఓటు వేయడం.",
      gu: "સુરક્ષિત મતદાન: ઇલેક્ટ્રોનિક વોટિંગ મશીન, મતપત્ર અથવા ટપાલ પદ્ધતિ દ્વારા મતદાન."
    },
    "Integrity Checks: Auditing trails (VVPAT/signatures) and indelible ink markings applied.": {
      fr: "Contrôles d'intégrité : pistes d'audit (VVPAT/signatures) et marquage à l'encre indélébile.",
      de: "Integritätsprüfungen: Prüfpfade (VVPAT/Unterschriften) und Markierungen mit unauslöschlicher Tinte.",
      jp: "不正防止チェック：監査証跡（VVPATや署名など）および消えないインクによるマークが適用されます。",
      br: "Controles de Integridade: Auditoria (VVPAT/assinaturas) e marcação com tinta indelével.",
      hi: "अखंडता जांच: ऑडिट ट्रेल (वीवीपीएटी/हस्ताक्षर) और अमिट स्याही के निशान लगाए जाते हैं।",
      bn: "সততা যাচাই: অডিট ট্রেইল (ভিভিওপিএটি/স্বাক্ষর) এবং অমিট কালির দাগ প্রয়োগ করা হয়।",
      ta: "பாதுகாப்பு சோதனைகள்: தணிக்கை தடயங்கள் (VVPAT/கையெழுத்துக்கள்) மற்றும் அழியாத மை அடையாளங்கள் பயன்படுத்தப்படுகின்றன.",
      mr: "अखंडता तपासणी: ऑडिट ट्रेल (VVPAT/स्वाक्षरी) आणि न पुसता येणारी शाई लावली जाते.",
      te: "సమగ్రత తనిఖీలు: ఆడిట్ ట్రయల్స్ (VVPAT/సంతకాలు) మరియు చెరిగిపోని సిరా గుర్తులు వేయబడతాయి.",
      gu: "અખંડિતતા ચકાસણી: ઓડિટ ટ્રેલ્સ (VVPAT/સહીઓ) અને અમીટ શાહીના નિશાન લગાવવામાં આવે છે."
    },
    "Ballot Security: Secure transport of physical boxes or machines to counting centers.": {
      fr: "Sécurisation des urnes : transport sécurisé des boîtes physiques ou machines vers les centres de dépouillement.",
      de: "Stimmzettelsicherheit: Sicherer Transport von Wahlurnen oder Wahlmaschinen zu den Zählzentren.",
      jp: "投票用紙の安全保管：物理的な投票箱や機械を集計センターへ安全に輸送します。",
      br: "Segurança das Urnas: Transporte seguro de urnas físicas ou eletrônicas para os centros de apuração.",
      hi: "मतपत्र सुरक्षा: मतपेटियों या मशीनों को सुरक्षित रूप से मतगणना केंद्रों तक पहुंचाना।",
      bn: "ব্যালট নিরাপত্তা: ব্যালট বাক্স বা মেশিনগুলিকে নিরাপদে ভোট গণনা কেন্দ্রে পরিবহন করা হয়।",
      ta: "வாக்குச்சீட்டு பாதுகாப்பு: வாக்குப்பெட்டிகள் அல்லது எந்திரங்களை பாதுகாப்பாக வாக்கு எண்ணும் மையங்களுக்கு கொண்டு செல்லுதல்.",
      mr: "सुरक्षितता: मतपेट्या किंवा यंत्रे मोजणी केंद्रांवर सुरक्षितपणे पोहोचवणे.",
      te: "బ్యాలెట్ భద్రత: భౌతిక బ్యాలెట్ పెట్టెలు లేదా యంత్రాలను సురక్షितంగా కౌంటింగ్ కేంద్రాలకు రవాణా చేయడం.",
      gu: "મતપેટી સુરક્ષા: મતપેટીઓ અથવા મશીનોને સુરક્ષિત રીતે ગણતરી કેન્દ્રો પર લઈ જવી."
    },
    "Supervised Count: Official scrutiny of votes in full view of candidate delegates.": {
      fr: "Dépouillement supervisé : contrôle officiel des voix sous les yeux des délégués des candidats.",
      de: "Überwachte Zählung: Offizielle Stimmenauszählung unter Aufsicht der Kandidatenvertreter.",
      jp: "監視下での集計：候補者代理人の立ち会いのもと、公式な開票作業が行われます。",
      br: "Apuração Supervisionada: Fiscalização oficial dos votos sob a presença de delegados dos candidatos.",
      hi: "पर्यवेक्षित मतगणना: उम्मीदवार के प्रतिनिधियों की उपस्थिति में मतों की आधिकारिक जांच।",
      bn: "তত্ত্বাবধানে গণনা: প্রার্থীর প্রতিনিধিদের সামনে ভোটের আনুষ্ঠানিক পরীক্ষা।",
      ta: "கண்காணிக்கப்படும் எண்ணிக்கை: வேட்பாளர் முகவர்களின் முன்னிலையில் வாக்குகளை அதிகாரப்பூர்வமாக ஆய்வு செய்தல்.",
      mr: "पर्यवेक्षित मोजणी: उमेदवारांच्या प्रतिनिधींच्या उपस्थितीत मतांची अधिकृत तपासणी.",
      te: "పర్యవేక్షణలో లెక్కింపు: అభ్యర్థుల ప్రతినిధుల సమక్షంలో ఓట్ల అధికారిక పరిశీలన.",
      gu: "દેખરેખ હેઠળ ગણતરી: ઉમેદવારના પ્રતિનિધિઓની હાજરીમાં મતોની સત્તાવાર તપાસ."
    },
    "Certification: Official publication of seat distributions and winning announcements.": {
      fr: "Certification : publication officielle de la répartition des sièges et annonce des gagnants.",
      de: "Zertifizierung: Offizielle Bekanntgabe der Sitzverteilung und Verkündung der Gewinner.",
      jp: "認定：議席配分の公式発表および当選者の宣言を行います。",
      br: "Certificação: Publicação oficial da distribuição de cadeiras e proclamação dos vencedores.",
      hi: "प्रमाणन: सीटों के वितरण का आधिकारिक प्रकाशन और विजेताओं की घोषणा।",
      bn: "সার্টিফিকেশন: আসন বন্টন এবং বিজয়ীদের নামের আনুষ্ঠানিক প্রকাশ।",
      ta: "சான்றிதழ்: இடப்பங்கீடு மற்றும் வெற்றி பெற்றவர்களின் அதிகாரப்பூர்வ அறிவிப்பு.",
      mr: "प्रमाणपत्र: जागांच्या वाटपाची आणि विजयी उमेदवारांची अधिकृत घोषणा.",
      te: "ధృవీకరణ: సీట్ల పంపిణీ మరియు విజేతల అధికారిక ప్రకటన.",
      gu: "પ્રમાણપત્ર: બેઠકોની વહેંચણી અને વિજેતાઓની સત્તાવાર જાહેરાત."
    }
  };
  return translations[text]?.[lang] || translations[text]?.en || text;
};

const upcomingElections = {
  India: "General Election 2029",
  USA: "Presidential Election 2028",
  UK: "General Election 2029",
  Canada: "Federal Election 2029",
  Australia: "Federal Election 2025",
  France: "Presidential Election 2027",
  Germany: "Bundestag Election 2025",
  Japan: "General Election 2029",
  Brazil: "General Election 2026",
  South_Africa: "General Election 2029",
  South_Korea: "Presidential Election 2027",
  New_Zealand: "General Election 2026",
  Italy: "General Election 2027",
  Mexico: "General Election 2030",
  Argentina: "Presidential Election 2027",
  Indonesia: "General Election 2029",
  Spain: "General Election 2027",
  Portugal: "Legislative Election 2028",
  Netherlands: "General Election 2027",
  Belgium: "Federal Election 2029",
  Sweden: "General Election 2026",
  Norway: "Parliamentary Election 2029",
  Denmark: "Parliamentary Election 2026",
  Finland: "Parliamentary Election 2027",
  Switzerland: "Federal Election 2027",
  Austria: "Legislative Election 2029",
  Ireland: "General Election 2029",
  Poland: "Parliamentary Election 2027",
  Czechia: "Chamber of Deputies Election 2025",
  Greece: "Legislative Election 2027",
  Romania: "Parliamentary Election 2028",
  Bulgaria: "Parliamentary Election 2026",
  Hungary: "Parliamentary Election 2026",
  Croatia: "Parliamentary Election 2028",
  Serbia: "Parliamentary Election 2027",
  Slovakia: "Parliamentary Election 2027",
  Slovenia: "National Assembly Election 2026",
  Lithuania: "Parliamentary Election 2028",
  Latvia: "Parliamentary Election 2026",
  Estonia: "Riigikogu Election 2027",
  Colombia: "Presidential Election 2026",
  Chile: "Presidential Election 2025",
  Peru: "General Election 2026",
  Uruguay: "General Election 2029",
  Costa_Rica: "General Election 2026",
  Panama: "General Election 2029",
  Jamaica: "General Election 2025",
  Ghana: "General Election 2028",
  Nigeria: "General Election 2027",
  Kenya: "General Election 2027",
  Senegal: "Presidential Election 2029",
  Botswana: "General Election 2029",
  Mauritius: "General Election 2029",
  Israel: "Knesset Election 2026",
  Philippines: "Presidential Election 2028",
  Malaysia: "General Election 2027",
  Singapore: "General Election 2025",
  Taiwan: "Presidential Election 2028",
  Mongolia: "State Great Khural Election 2028",
  Cyprus: "Presidential Election 2028",
  Thailand: "General Election 2027",
  Bangladesh: "General Election 2029",
  Nepal: "General Election 2027",
  Sri_Lanka: "General Election 2029",
  Ukraine: "General Election 2029",
  Iceland: "General Election 2028",
  Luxembourg: "General Election 2028",
  Malta: "General Election 2027",
  Ecuador: "General Election 2029",
  Paraguay: "General Election 2028",
  Bolivia: "General Election 2029",
  El_Salvador: "General Election 2029",
  Guatemala: "General Election 2027",
  Honduras: "General Election 2029",
  Morocco: "General Election 2026",
  Tunisia: "General Election 2029",
  Zambia: "General Election 2026",
  Namibia: "General Election 2029",

  Afghanistan: "TBD",
  Albania: "General Election 2025",
  Algeria: "Presidential Election 2029",
  Andorra: "General Election 2027",
  Angola: "General Election 2027",
  Armenia: "Parliamentary Election 2026",
  Azerbaijan: "Presidential Election 2031",
  Bahamas: "General Election 2026",
  Bahrain: "General Election 2026",
  Barbados: "General Election 2027",
  Belarus: "Presidential Election 2030",
  Belize: "General Election 2025",
  Benin: "Presidential Election 2026",
  Bhutan: "National Assembly 2028",
  Bosnia_and_Herzegovina: "General Election 2026",
  Brunei: "Non-Electoral",
  Burkina_Faso: "TBD",
  Burundi: "Presidential Election 2027",
  Cambodia: "General Election 2028",
  Cameroon: "Presidential Election 2025",
  Cape_Verde: "Presidential Election 2026",
  Central_African_Republic: "Presidential Election 2028",
  Chad: "Presidential Election 2029",
  China: "NPC Session 2028",
  Comoros: "Presidential Election 2029",
  Congo: "Presidential Election 2026",
  DR_Congo: "General Election 2028",
  Cuba: "Parliamentary Election 2028",
  Djibouti: "Presidential Election 2026",
  Dominica: "General Election 2027",
  Dominican_Republic: "General Election 2028",
  Egypt: "Presidential Election 2029",
  Equatorial_Guinea: "Presidential Election 2029",
  Eritrea: "TBD",
  Eswatini: "House of Assembly 2028",
  Ethiopia: "General Election 2026",
  Fiji: "General Election 2026",
  Gabon: "General Election 2025",
  Gambia: "Presidential Election 2026",
  Georgia: "Parliamentary Election 2028",
  Grenada: "General Election 2027",
  Guinea: "TBD",
  Guinea_Bissau: "Presidential Election 2029",
  Guyana: "General Election 2025",
  Haiti: "General Election 2026",
  Iran: "Presidential Election 2028",
  Iraq: "Parliamentary Election 2025",
  Ivory_Coast: "Presidential Election 2025",
  Jordan: "General Election 2028",
  Kazakhstan: "Presidential Election 2029",
  Kiribati: "Presidential Election 2028",
  Kuwait: "National Assembly 2028",
  Kyrgyzstan: "Presidential Election 2027",
  Laos: "National Assembly 2026",
  Lebanon: "General Election 2026",
  Lesotho: "General Election 2027",
  Liberia: "General Election 2029",
  Libya: "TBD",
  Liechtenstein: "General Election 2029",
  Madagascar: "Presidential Election 2028",
  Malawi: "General Election 2025",
  Maldives: "Presidential Election 2028",
  Mali: "TBD",
  Mauritania: "Presidential Election 2029",
  Micronesia: "Congressional Election 2025",
  Moldova: "Parliamentary Election 2025",
  Monaco: "National Council 2028",
  Montenegro: "Parliamentary Election 2027",
  Mozambique: "General Election 2029",
  Myanmar: "TBD",
  Nauru: "Parliamentary Election 2025",
  Nicaragua: "General Election 2026",
  Niger: "TBD",
  North_Macedonia: "Parliamentary Election 2028",
  Oman: "Consultative Assembly 2027",
  Pakistan: "General Election 2029",
  Palau: "General Election 2028",
  Papua_New_Guinea: "General Election 2027",
  Qatar: "Shura Council 2025",
  Rwanda: "Presidential Election 2029",
  Saint_Kitts_and_Nevis: "General Election 2027",
  Saint_Lucia: "General Election 2026",
  Saint_Vincent: "General Election 2025",
  Samoa: "General Election 2026",
  San_Marino: "General Council 2029",
  Sao_Tome: "Presidential Election 2026",
  Saudi_Arabia: "Non-Electoral",
  Seychelles: "General Election 2025",
  Sierra_Leone: "General Election 2028",
  Solomon_Islands: "General Election 2028",
  Somalia: "General Election 2026",
  South_Sudan: "General Election 2026",
  Sudan: "TBD",
  Suriname: "General Election 2025",
  Syria: "Presidential Election 2028",
  Tajikistan: "Presidential Election 2027",
  Tanzania: "General Election 2025",
  Togo: "Presidential Election 2025",
  Tonga: "General Election 2025",
  Trinidad_and_Tobago: "General Election 2025",
  Turkmenistan: "Presidential Election 2029",
  Tuvalu: "General Election 2028",
  Uganda: "General Election 2026",
  United_Arab_Emirates: "Federal National Council 2027",
  Uzbekistan: "Presidential Election 2030",
  Vanuatu: "General Election 2026",
  Vatican_City: "Non-Electoral",
  Venezuela: "Presidential Election 2030",
  Vietnam: "National Assembly 2026",
  Yemen: "TBD",
  Zimbabwe: "General Election 2028",};

// Custom hook & component for scroll reveal animations
const Reveal = ({ children, delay = 0, customClass = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`reveal ${customClass} ${isVisible ? 'active' : ''}`}
      style={isVisible ? { transitionDelay: `${delay}s` } : { transitionDelay: '0s' }}
    >
      {children}
    </div>
  );
};

const countryThemeColors = {
  in: "rgba(255, 153, 51, 0.16)",   // India saffron
  us: "rgba(179, 25, 66, 0.15)",    // USA red
  fr: "rgba(0, 35, 149, 0.15)",     // France blue
  jp: "rgba(188, 0, 45, 0.15)",     // Japan red
  gb: "rgba(0, 36, 125, 0.15)",     // UK blue
  de: "rgba(255, 204, 0, 0.15)",    // Germany gold
  ca: "rgba(255, 0, 0, 0.15)",      // Canada red
  br: "rgba(0, 156, 59, 0.15)",      // Brazil green
  au: "rgba(0, 0, 139, 0.15)",      // Australia blue
  za: "rgba(0, 122, 77, 0.15)",     // South Africa green
};

const countryQuickFacts = {
  us: { age: 18, compulsory: "No", system: "Presidential (Electoral College)", frequency: "Every 4 Years" },
  gb: { age: 18, compulsory: "No", system: "Parliamentary (FPTP)", frequency: "Max 5 Years" },
  ca: { age: 18, compulsory: "No", system: "Parliamentary (FPTP)", frequency: "Max 4 Years" },
  au: { age: 18, compulsory: "Yes", system: "Parliamentary (Preferential)", frequency: "Every 3 Years" },
  fr: { age: 18, compulsory: "No", system: "Semi-Presidential (Two-Round)", frequency: "Every 5 Years" },
  de: { age: 18, compulsory: "No", system: "Parliamentary (MMP)", frequency: "Every 4 Years" },
  jp: { age: 18, compulsory: "No", system: "Parliamentary (Mixed)", frequency: "Max 4 Years" },
  in: { age: 18, compulsory: "No", system: "Parliamentary (FPTP)", frequency: "Every 5 Years" },
  br: { age: 16, compulsory: "Yes (18-70)", system: "Presidential (Two-Round)", frequency: "Every 4 Years" },
  kr: { age: 18, compulsory: "No", system: "Presidential (FPTP)", frequency: "Every 5 Years" },
  it: { age: 18, compulsory: "No", system: "Parliamentary (Mixed)", frequency: "Every 5 Years" },
  nz: { age: 18, compulsory: "No", system: "Parliamentary (MMP)", frequency: "Every 3 Years" },
  za: { age: 18, compulsory: "No", system: "Parliamentary (Proportional)", frequency: "Every 5 Years" },
  mx: { age: 18, compulsory: "Yes", system: "Presidential (FPTP)", frequency: "Every 6 Years" },
  ar: { age: 16, compulsory: "Yes (18-70)", system: "Presidential (Two-Round)", frequency: "Every 4 Years" },
  cr: { age: 18, compulsory: "Yes", system: "Presidential (Two-Round)", frequency: "Every 4 Years" },
  default: { age: 18, compulsory: "No", system: "Parliamentary (FPTP)", frequency: "Every 4-5 Years" }
};

const getStageLabel = (index) => {
  const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  return `STAGE ${romanNumerals[index] || (index + 1)}`;
};

const getBadgeLabel = (badge) => {
  if (!badge) return "Electoral Status";
  const b = badge.toLowerCase();
  if (b.includes("election") || b.includes("upcoming") || /\b20\d{2}\b/.test(b)) {
    return "Next Election";
  }
  return "Electoral Status";
};

const seriousGlobalFAQs = [
  {
    q: "How do modern democracies secure electronic voting systems against cyber threats?",
    a: "Democracies employ air-gapped systems (not connected to the internet), strict chain-of-custody protocols, multi-party audits, and physical security seals. Many countries use VVPAT (Voter Verified Paper Audit Trail) to provide a physical paper backup for manual verification."
  },
  {
    q: "What mechanisms prevent gerrymandering and unfair boundary lines?",
    a: "Some nations utilize independent, non-partisan boundary commissions to redraw districts based on geographic integrity and population parity, while others rely on proportional representation systems where district boundaries do not disproportionately favor one party."
  },
  {
    q: "How does campaign financing affect democratic fairness and political equality?",
    a: "Unregulated spending can lead to disproportionate influence by wealthy donors. To counter this, many democracies enforce strict donation caps, require full disclosure of donor identities, or provide public funding to candidates to level the playing field."
  },
  {
    q: "Why do some democracies enforce compulsory voting, and what are the trade-offs?",
    a: "Compulsory voting (like in Australia or Belgium) ensures high voter turnouts and forces parties to appeal to moderate voters. The trade-offs include concerns over individual liberty, casting of 'donkey votes', and the administrative cost of issuing fines."
  },
  {
    q: "How do electoral systems combat systemic misinformation during election periods?",
    a: "Modern frameworks rely on independent fact-checking networks, public awareness campaigns, strict regulations on social media advertising disclosure, and rapid-response electoral units that debunk false claims regarding polling times or locations."
  },
  {
    q: "What role do international observers play in validating election results?",
    a: "Independent global organizations (like the OSCE or UN) monitor campaign fairness, polling day procedures, and ballot counting to verify that the election adheres to democratic standards, publishing unbiased reports that deter fraud."
  },
  {
    q: "How are voter registration systems audited to ensure accuracy and prevent disenfranchisement?",
    a: "Electoral registers are cross-referenced with national civil registries, death databases, and residential records. Public review periods allow citizens to correct errors, and non-partisan bodies conduct pre-election audits to verify validity."
  }
];

const richTimelineDetails = {
  0: {
    icon: "📝",
    subtitle: "Electoral Roll Enrollment & Verification",
    duration: "Ongoing / Closes ~3-4 weeks before voting day",
    bullets: [
      "Verification: Proof of citizenship, age, and residency checks are conducted.",
      "Electoral Roll: Draft rolls are published for public scrutiny and correction.",
      "Voter Card: Successful registrants receive national/regional biometric voter credentials."
    ]
  },
  1: {
    icon: "📢",
    subtitle: "Nomination, Campaign Rules & Manifestos",
    duration: "Starts upon election decree; ends 48h before voting",
    bullets: [
      "Candidate Filing: Nomination papers, affidavits, and financial deposits are submitted.",
      "Regulations: Strict rules on media advertising, public speech, and financing take effect.",
      "Manifestos: Parties release detailed policy agendas and developmental commitments."
    ]
  },
  2: {
    icon: "🗳️",
    subtitle: "Ballot Casting & Polling Protocols",
    duration: "Single day (or multi-phase in larger nations)",
    bullets: [
      "Identification: Double-check of voter rolls and credential validation at the booth.",
      "Secure Casting: Votes cast via electronic voting machine, ballot paper, or mail-in system.",
      "Integrity Checks: Auditing trails (VVPAT/signatures) and indelible ink markings applied."
    ]
  },
  3: {
    icon: "📊",
    subtitle: "Ballot Tallying & Representative Declaration",
    duration: "1 to 7 days post-election (depending on vote method)",
    bullets: [
      "Ballot Security: Secure transport of physical boxes or machines to counting centers.",
      "Supervised Count: Official scrutiny of votes in full view of candidate delegates.",
      "Certification: Official publication of seat distributions and winning announcements."
    ]
  }
};

function App() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLang, setActiveLang] = useState('en');
  const [factIndex, setFactIndex] = useState(0);
  const [livePopulations, setLivePopulations] = useState({});
  const [isLoadingPop, setIsLoadingPop] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageAnimating, setPageAnimating] = useState(false);
  const [compareWithCountry, setCompareWithCountry] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showBooth, setShowBooth] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [shuffledFaqs, setShuffledFaqs] = useState([]);
  const [activeTimelineStep, setActiveTimelineStep] = useState(0);
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(() => Math.floor(Math.random() * truthScenarios.length));
  const [scenarioGuess, setScenarioGuess] = useState(null);
  const [score, setScore] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);

  const handleTruthGuess = (guess, isReal) => {
    const isCorrect = guess === (isReal ? 'real' : 'fake');
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setAttemptedCount((prev) => prev + 1);
    setScenarioGuess(guess);
  };

  const handleNextScenario = () => {
    setScenarioGuess(null);
    setSelectedScenarioIdx((prev) => {
      let nextIdx;
      do {
        nextIdx = Math.floor(Math.random() * truthScenarios.length);
      } while (nextIdx === prev && truthScenarios.length > 1);
      return nextIdx;
    });
  };

  const country = selectedCountry ? electionData[selectedCountry] : null;
  const t = uiDict[activeLang] || uiDict['en'];
  
  const activeTranslation = (country && country.translations && country.translations[activeLang]) ? country.translations[activeLang] : null;

  const heroSubtitle = activeTranslation ? activeTranslation.heroSubtitle : country?.heroSubtitle;
  
  const timelineData = activeTranslation 
    ? activeTranslation.timeline 
    : country?.timeline;
    
  const faqData = activeTranslation ? activeTranslation.faqs : country?.faqs;

  // Comparison Data Definitions
  const compareCountry = compareWithCountry ? electionData[compareWithCountry] : null;
  const activeCompareTranslation = (compareCountry && compareCountry.translations && compareCountry.translations[activeLang]) 
    ? compareCountry.translations[activeLang] 
    : null;
  const compareTimelineData = compareCountry 
    ? (activeCompareTranslation ? activeCompareTranslation.timeline : compareCountry.timeline)
    : [];
  
  const quickFacts = country ? (countryQuickFacts[country.id.toLowerCase()] || countryQuickFacts.default) : null;

  // Monitor scroll for Scroll to Top visibility
  useEffect(() => {
    const handleScrollTopVisibility = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScrollTopVisibility);
    return () => window.removeEventListener('scroll', handleScrollTopVisibility);
  }, []);

  // Ambient Mouse Glow Tracker with requestAnimationFrame Throttling
  useEffect(() => {
    let frameId;
    const handleMouseMove = (e) => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  // Reset page when search query changes to prevent empty page views
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Synchronize HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = activeLang;
  }, [activeLang]);

  // Fetch real-time populations
  useEffect(() => {
    const fetchPopulations = async () => {
      try {
        const codes = Object.values(electionData).map(c => c.id).join(',');
        const response = await fetch(`https://restcountries.com/v3.1/alpha?codes=${codes}`);
        if (!response.ok) {
          throw new Error(`API returned HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("API data is not an array");
        }
        
        const popDict = {};
        data.forEach(c => {
          if (c.cca2) popDict[c.cca2.toLowerCase()] = c.population;
        });
        setLivePopulations(popDict);
      } catch (error) {
        console.error("Failed to fetch live populations:", error);
        const fallbackPopulations = {
          in: 1428627663, us: 339996563, gb: 67736802, ca: 38781291, au: 26177413,
          fr: 67971311, de: 83783902, jp: 125124989, br: 215313498, za: 59893885,
          kr: 51784059, nz: 5124100, it: 58850717, mx: 127504125, ar: 46234830,
          id: 275501339, es: 47781000, pt: 10409713, nl: 17700900, be: 11697557,
          se: 10521556, no: 5457127, dk: 5903037, fi: 5556218, ch: 8815385,
          at: 9041851, ie: 5127100, pl: 36821702, cz: 10827200, gr: 10427000,
          ro: 19038000, bg: 6465000, hu: 9597000, hr: 3855600, rs: 6647000,
          sk: 5431000, si: 2110000, lt: 2833000, lv: 1879000, ee: 1365000
        };
        const popDict = {};
        Object.values(electionData).forEach(country => {
          const code = country.id.toLowerCase();
          popDict[code] = fallbackPopulations[code] || 15000000;
        });
        setLivePopulations(popDict);
      } finally {
        setIsLoadingPop(false);
      }
    };
    fetchPopulations();
  }, []);

  // Rotate fun facts
  useEffect(() => {
    const interval = setInterval(() => {
      setFactIndex(prev => (prev + 1) % funFacts.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleCountrySelect = (countryKey) => {
    setSelectedCountry(countryKey);
    setCompareWithCountry(null);
    setActiveFaq(null);
    setActiveLang('en');
    setShowBooth(false);
    setShowHistory(false);
    setActiveTimelineStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedCountry(null);
    setCompareWithCountry(null);
    setShowBooth(false);
    setShowHistory(false);
  };

  const toggleFaq = (index) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  // Dynamic FAQ Shuffler to pull serious global questions and keep them changing automatically
  useEffect(() => {
    if (!selectedCountry) return;

    const shuffleFaqs = () => {
      const countryFaqs = faqData || [];
      const combined = [...countryFaqs, ...seriousGlobalFAQs];
      const shuffled = [...combined].sort(() => 0.5 - Math.random()).slice(0, 3);
      setShuffledFaqs(shuffled);
      setActiveFaq(null);
    };

    // Initialize immediately
    shuffleFaqs();

    // Auto-rotate questions every 12 seconds
    const interval = setInterval(shuffleFaqs, 12000);
    return () => clearInterval(interval);
  }, [selectedCountry, activeLang, faqData]);

  // Keyboard arrow navigation for timeline stepper
  useEffect(() => {
    if (!selectedCountry || showBooth || compareWithCountry) return;

    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setActiveTimelineStep((prev) => (prev - 1 + 4) % 4);
      } else if (e.key === "ArrowRight") {
        setActiveTimelineStep((prev) => (prev + 1) % 4);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCountry, showBooth, compareWithCountry]);

  const handlePrevStep = () => {
    setActiveTimelineStep((prev) => (prev - 1 + 4) % 4);
  };

  const handleNextStep = () => {
    setActiveTimelineStep((prev) => (prev + 1) % 4);
  };





  const sortedCountries = [...Object.entries(electionData)].sort((a, b) => {
    if (a[1].isHot && !b[1].isHot) return -1;
    if (!a[1].isHot && b[1].isHot) return 1;
    return a[1].name.localeCompare(b[1].name);
  });

  const filteredCountries = sortedCountries.filter(([, country]) => 
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ITEMS_PER_PAGE = 16;
  const isSearching = searchQuery.trim().length > 0;
  
  const displayedCountries = filteredCountries.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const totalPages = Math.ceil(filteredCountries.length / ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setPageAnimating(true);
    setTimeout(() => {
      setCurrentPage(page);
      setPageAnimating(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const calculateTotalVoters = () => {
    if (isLoadingPop) return "Live...";
    
    let totalPop = 0;
    Object.entries(electionData).forEach(([, country]) => {
      totalPop += (livePopulations[country.id.toLowerCase()] || 0);
    });
    
    // Calculate estimated eligible voters (~68% of total population)
    const estimatedVoters = totalPop * 0.68;
    
    if (estimatedVoters >= 1000000000) return (estimatedVoters / 1000000000).toFixed(2) + 'B+';
    if (estimatedVoters >= 1000000) return (estimatedVoters / 1000000).toFixed(1) + 'M+';
    if (estimatedVoters === 0) return "0";
    return estimatedVoters.toLocaleString();
  };

  return (
    <div className="app-container">
      
      {/* Immersive country-specific ambient backdrop glow */}
      {selectedCountry && (
        <div 
          className="country-ambient-glow" 
          style={{ 
            background: `radial-gradient(circle, ${countryThemeColors[country.id.toLowerCase()] || 'rgba(0, 242, 254, 0.12)'} 0%, rgba(0,0,0,0) 70%)` 
          }}
        ></div>
      )}
      
      {/* Dynamic Navbar */}
      <nav className="navbar glass-panel" aria-label="Main Navigation">
        <div className="logo" onClick={handleBack} style={{ cursor: 'pointer' }} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleBack()} aria-label="Go to Home">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" className="w-8 h-8" aria-hidden="true" style={{ marginRight: '4px' }}>
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <linearGradient id="aurora-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F2FE" />
                <stop offset="100%" stopColor="#0072FF" />
              </linearGradient>
              <linearGradient id="aurora-purple" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#863bff" />
                <stop offset="100%" stopColor="#7f00ff" />
              </linearGradient>
              <linearGradient id="neon-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F2FE" />
                <stop offset="100%" stopColor="#863bff" />
              </linearGradient>
            </defs>

            {/* 1. Background Orbital Path (Behind the Box) */}
            <path d="M 5.8 19.5 A 12.5 6.5 35 0 1 24.5 9.5" stroke="url(#aurora-purple)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

            {/* 2. Translucent Isometric Ballot Box */}
            <path d="M 16 25 L 10.5 22.3 L 10.5 15.3 L 16 18 Z" stroke="url(#aurora-purple)" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(134, 59, 255, 0.08)" />
            <path d="M 16 25 L 21.5 22.3 L 21.5 15.3 L 16 18 Z" stroke="url(#aurora-cyan)" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(0, 242, 254, 0.05)" />
            <path d="M 16 18 L 10.5 15.3 L 16 12.6 L 21.5 15.3 Z" stroke="url(#neon-glow)" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(18, 20, 32, 0.95)" />
            <line x1="13.5" y1="14.6" x2="18.5" y2="16.0" stroke="url(#neon-glow)" strokeWidth="1.5" strokeLinecap="round" />

            {/* 3. Ballot Slip & Checkmark entering slot */}
            <path d="M 15 9 L 19 11 L 17.5 15.3 L 13.5 13.3 Z" fill="rgba(0, 242, 254, 0.15)" stroke="#00F2FE" strokeWidth="1" />
            <path d="M 15.2 10.5 L 16.2 11.5 L 17.8 9.8" stroke="#00F2FE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'url(#glow)' }} />

            {/* 4. Foreground Orbital Path (In Front of the Box) */}
            <path d="M 24.5 9.5 A 12.5 6.5 35 0 1 5.8 19.5" stroke="url(#aurora-cyan)" strokeWidth="2.0" strokeLinecap="round" style={{ filter: 'url(#glow)' }} />

            {/* 5. Spherical Globe Node (Planet / Sphere) orbiting the box */}
            <circle cx="23.2" cy="11.0" r="2.5" fill="#0b0d14" stroke="#00F2FE" strokeWidth="1.5" style={{ filter: 'url(#glow)' }} />
            <path d="M 21.7 11.0 H 24.7 M 23.2 9.5 V 12.5" stroke="#00F2FE" strokeWidth="0.6" opacity="0.8" />
          </svg>
          <span><span className="gradient-text">Civic</span>Sphere</span>
        </div>
        
        <div className="nav-controls">
          {selectedCountry && (
            <>
              <button className="btn-secondary" onClick={handleBack} aria-label="Back to Dashboard">
                <span>←</span> {t.back}
              </button>
              <button className="btn-primary" onClick={() => document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' })} aria-label="Jump to Timeline">
                {t.viewTimeline}
              </button>
            </>
          )}
        </div>
      </nav>

      {/* VIEW 1: Dashboard / Landing Page */}
      {!selectedCountry && (
        <div className="country-grid-container">
          <Reveal>
            <h1 className="country-grid-title glow-text">
              Welcome to <span className="gradient-text">CivicSphere</span>
            </h1>
            <p className="country-grid-subtitle">
              Explore the diverse election mechanisms that power the world's largest democracies.
            </p>
          </Reveal>

          <p style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '2rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            🌍 Covering {Object.keys(electionData).length} Democracies in their Native Languages
          </p>

          {/* Interactive Stats & Search Dashboard */}
          <Reveal delay={0.2}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <div className="global-stats-container" style={{ margin: 0 }}>
                <div className="stat-box glass-panel">
                  <span className="stat-number gradient-text">{Object.keys(electionData).length}</span>
                  <span className="stat-label">Democracies</span>
                </div>
                <div className="stat-box glass-panel">
                  <span className="stat-number gradient-text">{calculateTotalVoters()}</span>
                  <span className="stat-label">Estimated Voters</span>
                </div>
              </div>

              <div className="search-container" style={{ margin: 0 }}>
                <input 
                  type="text" 
                  className="search-input glass-panel" 
                  placeholder="🔍 Search for a country..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: '100%', maxWidth: '320px' }}
                />
              </div>
            </div>
          </Reveal>

          {/* Dedicated "Did You Know" Banner */}
          <Reveal delay={0.3}>
            <div className="fact-container glass-panel">
              <div className="fact-header">
                <span className="fact-badge">Beyond the Ballot</span>
                <h2 className="fact-title">Did You Know?</h2>
              </div>
              <p className="fact-text" key={factIndex}>{translateFunFact(funFacts[factIndex], activeLang)}</p>
            </div>
          </Reveal>

          <div 
            className={`country-grid ${pageAnimating ? 'grid-exit' : 'grid-enter'}`}
          >
            {displayedCountries.length > 0 ? (
              displayedCountries.map(([key, country], idx) => (
                <Reveal key={key} delay={(idx % 4) * 0.1}>
                  <div 
                    className="flag-card glass-panel"
                    onClick={() => handleCountrySelect(key)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View election data for ${country.name}`}
                    onKeyDown={(e) => e.key === 'Enter' && handleCountrySelect(key)}
                    style={{ '--card-hover-gradient': country.hoverGradient }}
                  >
                    {country.badge && (
                      <div className="card-badge">{country.badge}</div>
                    )}
                    <img 
                      src={`https://flagcdn.com/w160/${country.id.toLowerCase()}.png`} 
                      alt={`${country.name} Flag`} 
                      className="flag-img"
                    />
                    <div className="country-name">{country.name}</div>
                  </div>
                </Reveal>
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', color: 'var(--text-secondary)', padding: '2rem' }}>
                No countries found matching "{searchQuery}".
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination-container">
              <button 
                className="pagination-btn glass-panel" 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              
              <span className="pagination-info glass-panel">
                Page {currentPage} of {totalPages}
              </span>
              
              <button 
                className="pagination-btn glass-panel" 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}

          {/* Disinformation Awareness Section */}
          <Reveal delay={0.2}>
            <div className="disinfo-challenge-container glass-panel" style={{ marginTop: '4rem', marginBottom: '1rem' }}>
              <div className="disinfo-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem', width: '100%' }}>
                <span className="disinfo-badge">🛡️ {t.truthShieldTitle}</span>
                <h2 className="disinfo-title glow-text" style={{ fontSize: '2rem', marginTop: '0.2rem', marginBottom: '0.4rem', textAlign: 'center' }}>{t.spotDisinfo}</h2>
                <p className="disinfo-subtitle" style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '650px', margin: '0 auto' }}>{t.disinfoSubtitle}</p>
                <div className="disinfo-score-badge glass-panel" style={{ padding: '6px 20px', borderRadius: '20px', display: 'flex', gap: '10px', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>{t.accuracy || 'Accuracy'} ({t.score}):</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent)' }}>{score} / {attemptedCount}</span>
                </div>
              </div>

              <div className="disinfo-content">
                {/* Main Scenario Display Card */}
                {(() => {
                  const sc = truthScenarios[selectedScenarioIdx];
                  return (
                    <div className="disinfo-card glass-panel" style={{ borderLeft: sc.isReal ? '4px solid #10b981' : '4px solid #ff6e6e' }}>
                      <div className="disinfo-card-text">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span className="disinfo-card-lbl">{t.scenario || 'Scenario'} {selectedScenarioIdx + 1} {t.of || 'of'} {truthScenarios.length}</span>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t.statusActive || 'Status: Active Challenge'}</span>
                        </div>
                        <p className="disinfo-quote">{translateTruthScenario(sc.text, activeLang)}</p>
                      </div>

                      {scenarioGuess === null ? (
                        <div className="disinfo-actions">
                          <button
                            className="btn-primary disinfo-btn-real"
                            onClick={() => handleTruthGuess('real', sc.isReal)}
                          >
                            {t.verifiedReal || '✔️ Verified Real'}
                          </button>
                          <button
                            className="btn-secondary disinfo-btn-fake"
                            onClick={() => handleTruthGuess('fake', sc.isReal)}
                          >
                            {t.disinfoFake || '❌ Disinformation / Fake'}
                          </button>
                        </div>
                      ) : (
                        <div className={`disinfo-result-card ${scenarioGuess === (sc.isReal ? 'real' : 'fake') ? 'result-correct' : 'result-incorrect'}`}>
                          <div className="result-header">
                            <span className="result-indicator">
                              {scenarioGuess === (sc.isReal ? 'real' : 'fake') ? (t.correct || '🎉 Correct!') : (t.incorrect || '⚠️ Incorrect / Dangerous!')}
                            </span>
                            <span className="result-badge">
                              {sc.isReal ? (t.realNews || '✔️ THIS IS REAL NEWS') : (t.fakeNews || '❌ THIS IS FAKE NEWS')}
                            </span>
                          </div>
                          <p className="result-reason">{translateTruthReason(sc.reason, activeLang)}</p>
                          <button
                            className="btn-primary"
                            onClick={handleNextScenario}
                            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.9rem', height: 'auto', marginTop: '1.2rem', marginInlineStart: 'auto' }}
                          >
                            {t.nextScenario} ➔
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </Reveal>
        </div>
      )}

      {/* VIEW 2: Country Specific Timeline & FAQ */}
      {selectedCountry && (
        <div key={selectedCountry}>
          {compareCountry ? (
            /* COMPARISON VIEW - Keep original full-width top banner & table side-by-side */
            <>
              <Reveal>
                <section className="hero-section glass-panel">
                  <h1 className="hero-title glow-text" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', justifyContent: 'center' }}>
                    <img 
                      src={`https://flagcdn.com/w320/${country.id.toLowerCase()}.png`} 
                      alt={`${country.name} Flag`} 
                      className="hero-flag-img"
                    />
                    {t.heroTitle(country.name)}
                  </h1>
                  <p className="hero-subtitle">
                    {heroSubtitle}
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', width: '100%', maxWidth: '800px', margin: '0 auto' }}>
                    {country.translations && (
                      <div className="language-selector-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: 0 }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                          {t.selectLanguage}
                        </span>
                        <div className="language-tabs">
                          <button 
                            className={`lang-tab ${activeLang === 'en' ? 'active' : ''}`}
                            onClick={() => setActiveLang('en')}
                          >
                            English
                          </button>
                          {Object.entries(country.translations).map(([langCode, langData]) => (
                            <button 
                              key={langCode}
                              className={`lang-tab ${activeLang === langCode ? 'active' : ''}`}
                              onClick={() => setActiveLang(langCode)}
                            >
                              {langData.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {quickFacts && (
                      <div className="quick-facts-row">
                        <div className="fact-pill glass-panel">
                          <span className="fact-pill-label">{`${t.votingAge}`}</span>
                          <span className="fact-pill-value">{quickFacts.age}+</span>
                        </div>
                        <div className="fact-pill glass-panel">
                          <span className="fact-pill-label">{`${t.compulsory}`}</span>
                          <span className="fact-pill-value">{quickFacts.compulsory}</span>
                        </div>
                        <div className="fact-pill glass-panel">
                          <span className="fact-pill-label">{`${t.electoralSystem}`}</span>
                          <span className="fact-pill-value">{quickFacts.system}</span>
                        </div>
                        <div className="fact-pill glass-panel">
                          <span className="fact-pill-label">{`${t.frequency}`}</span>
                          <span className="fact-pill-value">{quickFacts.frequency}</span>
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', margin: '0.5rem 0' }}>
                      <button 
                        className="btn-primary" 
                        onClick={() => setShowBooth(prev => !prev)}
                        style={{ 
                          background: showBooth ? 'linear-gradient(135deg, rgba(0,242,254,0.4) 0%, rgba(79,172,254,0.4) 100%)' : '',
                          border: showBooth ? '1px solid rgba(0,242,254,0.5)' : ''
                        }}
                      >
                        🗳️ {showBooth ? 'Close Voting Booth' : 'Open Voting Booth'}
                      </button>
                      
                      <button 
                        className="btn-secondary" 
                        onClick={() => setShowHistory(true)}
                      >
                        📜 {t.electionHistory}
                      </button>
                    </div>

                    <div className="compare-selector glass-panel">
                      <span className="compare-label">Compare Systems:</span>
                      <select 
                        value={compareWithCountry || ''} 
                        onChange={(e) => setCompareWithCountry(e.target.value || null)}
                        className="compare-dropdown"
                      >
                        <option value="">-- {t.selectCountry}</option>
                        {Object.entries(electionData)
                          .filter(([key]) => key !== selectedCountry && electionData[key].isHot)
                          .map(([key, c]) => (
                            <option key={key} value={key}>{c.name}</option>
                          ))}
                      </select>
                      {compareWithCountry && (
                        <button className="btn-secondary" onClick={() => setCompareWithCountry(null)} style={{ padding: '6px 12px', fontSize: '0.8rem', height: 'auto' }}>
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </section>
              </Reveal>

              <section className="comparison-container">
                <h2 className="comparison-title glow-text" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  {t.comparing || 'Comparing'} <span className="gradient-text">{country.name}</span> {t.vs || 'vs'} <span className="gradient-text">{compareCountry.name}</span>
                </h2>

                <Reveal>
                  <div className="comparison-table-wrapper glass-panel">
                    <div className="comparison-table-row header-row">
                      <div className="table-col label-col">{t.democracyStats || 'Democracy Stats'}</div>
                      <div className="table-col">{country.name}</div>
                      <div className="table-col">{compareCountry.name}</div>
                    </div>
                    <div className="comparison-table-row">
                      <div className="table-col label-col">{t.votingAge || 'Voting Age'}</div>
                      <div className="table-col val-col">{quickFacts.age}+</div>
                      <div className="table-col val-col">{(countryQuickFacts[compareCountry.id.toLowerCase()] || countryQuickFacts.default).age}+</div>
                    </div>
                    <div className="comparison-table-row">
                      <div className="table-col label-col">{t.compulsory || 'Compulsory Voting'}</div>
                      <div className="table-col val-col">{translateCompulsory(quickFacts.compulsory, activeLang)}</div>
                      <div className="table-col val-col">{translateCompulsory((countryQuickFacts[compareCountry.id.toLowerCase()] || countryQuickFacts.default).compulsory, activeLang)}</div>
                    </div>
                    <div className="comparison-table-row">
                      <div className="table-col label-col">{t.electoralSystem || 'Electoral System'}</div>
                      <div className="table-col val-col">{translateElectoralSystem(quickFacts.system, activeLang)}</div>
                      <div className="table-col val-col">{translateElectoralSystem((countryQuickFacts[compareCountry.id.toLowerCase()] || countryQuickFacts.default).system, activeLang)}</div>
                    </div>
                    <div className="comparison-table-row">
                      <div className="table-col label-col">{t.frequency || 'Election Cycle'}</div>
                      <div className="table-col val-col">{translateFrequency(quickFacts.frequency, activeLang)}</div>
                      <div className="table-col val-col">{translateFrequency((countryQuickFacts[compareCountry.id.toLowerCase()] || countryQuickFacts.default).frequency, activeLang)}</div>
                    </div>
                    <div className="comparison-table-row">
                      <div className="table-col label-col">{t.upcomingElection || 'Upcoming Election'}</div>
                      <div className="table-col val-col" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>
                        📅 {translateUpcomingElection(upcomingElections[selectedCountry], activeLang)}
                      </div>
                      <div className="table-col val-col" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>
                        📅 {translateUpcomingElection(upcomingElections[compareWithCountry], activeLang)}
                      </div>
                    </div>
                  </div>
                </Reveal>

                <div className="comparison-columns">
                  <div className="comparison-column">
                    <div className="comparison-column-header glass-panel">
                      <img src={`https://flagcdn.com/w80/${country.id.toLowerCase()}.png`} alt={country.name} className="comparison-flag" />
                      <h3>{country.name}</h3>
                    </div>
                    {timelineData.map((step, idx) => (
                      <Reveal key={`col1-${idx}`} delay={idx * 0.05}>
                        <div className="comparison-step-card glass-panel">
                          <span className="step-badge">
                            <span className="step-badge-dot"></span>
                            {getStageLabel(idx)}
                          </span>
                          <h4>{step.title}</h4>
                          <p>{step.description}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div className="comparison-column">
                    <div className="comparison-column-header glass-panel">
                      <img src={`https://flagcdn.com/w80/${compareCountry.id.toLowerCase()}.png`} alt={compareCountry.name} className="comparison-flag" />
                      <h3>{compareCountry.name}</h3>
                    </div>
                    {compareTimelineData.map((step, idx) => (
                      <Reveal key={`col2-${idx}`} delay={idx * 0.05}>
                        <div className="comparison-step-card glass-panel">
                          <span className="step-badge">
                            <span className="step-badge-dot"></span>
                            {getStageLabel(idx)}
                          </span>
                          <h4>{step.title}</h4>
                          <p>{step.description}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </section>
            </>
          ) : (
            /* SINGLE COUNTRY VIEW */
            <>
              {/* Center header section (old way) */}
              {!showBooth && (
                <Reveal>
                  <section className="hero-section glass-panel" style={{ marginBottom: '2.5rem' }}>
                    <h1 className="hero-title glow-text" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', justifyContent: 'center' }}>
                      <img 
                        src={`https://flagcdn.com/w320/${country.id.toLowerCase()}.png`} 
                        alt={`${country.name} Flag`} 
                        className="hero-flag-img"
                      />
                      {t.heroTitle(country.name)}
                    </h1>
                    <p className="hero-subtitle">
                      {heroSubtitle}
                    </p>
                    
                    {country.translations && (
                      <div className="language-selector-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '1.5rem 0 0 0' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                          {t.selectLanguage || 'Select Preferred Language'}
                        </span>
                        <div className="language-tabs">
                          <button 
                            className={`lang-tab ${activeLang === 'en' ? 'active' : ''}`}
                            onClick={() => setActiveLang('en')}
                          >
                            English
                          </button>
                          {Object.entries(country.translations).map(([langCode, langData]) => (
                            <button 
                              key={langCode}
                              className={`lang-tab ${activeLang === langCode ? 'active' : ''}`}
                              onClick={() => setActiveLang(langCode)}
                            >
                              {langData.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>
                </Reveal>
              )}

              {/* Grid content section below the header */}
              {showBooth ? (
                <Reveal delay={0.1}>
                  <div style={{ marginBottom: '2.5rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
                    <div style={{ alignSelf: 'center', marginBottom: '2rem' }}>
                      <button 
                        className="btn-primary" 
                        onClick={() => setShowBooth(false)}
                        style={{ border: '1px solid rgba(0, 242, 254, 0.4)', background: 'rgba(0, 242, 254, 0.1)' }}
                      >
                        ← Close Voting Booth
                      </button>
                    </div>
                    <VotingSimulator 
                      key={country.id.toLowerCase()}
                      countryId={country.id.toLowerCase()} 
                      countryName={country.name} 
                      activeLang={activeLang} 
                    />
                  </div>
                </Reveal>
              ) : (
                <div className="country-dashboard-grid">
                {/* Left Column: Sidebar with stats and triggers */}
                <aside className="dashboard-sidebar glass-panel">
                  {/* Vertical Electoral Profile Stack */}
                  {quickFacts && (
                    <div className="sidebar-profile" style={{ borderTop: 'none', paddingTop: 0 }}>
                      <h3 className="profile-title">{t.electoralProfile}</h3>
                      <div className="profile-list">
                        <div className="profile-item">
                          <span className="profile-lbl">{t.votingAge || 'Voting Age'}</span>
                          <span className="profile-val">{quickFacts.age}+</span>
                        </div>
                        <div className="profile-item">
                          <span className="profile-lbl">{t.compulsory || 'Compulsory'}</span>
                          <span className="profile-val">{translateCompulsory(quickFacts.compulsory, activeLang)}</span>
                        </div>
                        <div className="profile-item">
                          <span className="profile-lbl">{t.electoralSystem || 'Electoral System'}</span>
                          <span className="profile-val">{translateElectoralSystem(quickFacts.system, activeLang)}</span>
                        </div>
                        <div className="profile-item">
                          <span className="profile-lbl">{t.frequency || 'Frequency'}</span>
                          <span className="profile-val">{translateFrequency(quickFacts.frequency, activeLang)}</span>
                        </div>
                        {country.badge && (
                          <div className="profile-item" style={{ borderLeft: '3px solid var(--accent)' }}>
                            <span className="profile-lbl">{getBadgeLabel(country.badge)}</span>
                            <span className="profile-val" style={{ color: 'var(--accent)' }}>{translateBadge(country.badge, activeLang).replace(/(🔴|🔵|🟢|👑|🗳️|⏳|⚠️|⚡|⚪)/gu, '').trim()}</span>
                          </div>
                        )}
                        <div className="profile-item" style={{ borderLeft: '3px solid var(--accent)' }}>
                          <span className="profile-lbl">{`${t.upcomingElection}`}</span>
                          <span className="profile-val" style={{ color: 'var(--accent)', fontWeight: 'bold' }}>
                            📅 {translateUpcomingElection(upcomingElections[selectedCountry], activeLang)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Sidebar Actions Card Menu */}
                  <div className="sidebar-actions">
                    <div 
                      className="sidebar-action-card"
                      onClick={() => setShowBooth(prev => !prev)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && setShowBooth(prev => !prev)}
                      style={{
                        borderColor: showBooth ? 'var(--accent)' : '',
                        background: showBooth ? 'rgba(0, 242, 254, 0.04)' : ''
                      }}
                    >
                      <div className="action-card-left">
                        <span className="action-card-icon">🗳️</span>
                        <div className="action-card-text">
                          <span className="action-card-title">{showBooth ? t.closeBooth : t.openBooth}</span>
                          <span className="action-card-subtitle">{t.castSimulatedVotes}</span>
                        </div>
                      </div>
                      <span className="action-card-arrow">→</span>
                    </div>

                    <div 
                      className="sidebar-action-card"
                      onClick={() => setShowHistory(true)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && setShowHistory(true)}
                    >
                      <div className="action-card-left">
                        <span className="action-card-icon">📜</span>
                        <div className="action-card-text">
                          <span className="action-card-title">{t.electionHistory}</span>
                          <span className="action-card-subtitle">{t.historySubtitle}</span>
                        </div>
                      </div>
                      <span className="action-card-arrow">→</span>
                    </div>
                  </div>

                  {/* Comparison Selector inside Sidebar */}
                  <div className="compare-selector-sidebar">
                    <span className="profile-lbl">{t.compareSystemWith}</span>
                    <select 
                      value={compareWithCountry || ''} 
                      onChange={(e) => setCompareWithCountry(e.target.value || null)}
                      className="compare-dropdown"
                      style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', background: 'rgba(0,0,0,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      <option value="">{t.selectCountry}</option>
                      {Object.entries(electionData)
                        .filter(([key]) => key !== selectedCountry && electionData[key].isHot)
                        .map(([key, c]) => (
                          <option key={key} value={key}>{c.name}</option>
                        ))}
                    </select>
                  </div>
                </aside>

                {/* Right Column: Main Content (Rich Timeline) */}
                <div className="dashboard-main" style={{ width: '100%' }}>

                  {/* Interactive Tabbed Stepper Timeline section - Hide when Voting Booth is open */}
                  {!showBooth && (
                    <section id="timeline" style={{ width: '100%' }}>
                      {/* Stepper Tabs */}
                      <div className="timeline-progress-bar-container" style={{ position: 'relative', margin: '2rem 0 3.5rem 0', padding: '0 1rem' }}>
                        <div className="timeline-progress-track" style={{ height: '4px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '2px', position: 'relative', width: '100%' }}>
                          <div 
                            className="timeline-progress-bar-fill" 
                            style={{ 
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              height: '100%',
                              width: `${(activeTimelineStep / 3) * 100}%`,
                              background: 'linear-gradient(90deg, #4FACFE, #00F2FE)',
                              boxShadow: '0 0 12px rgba(0, 242, 254, 0.8), 0 0 4px rgba(0, 242, 254, 0.4)',
                              borderRadius: '2px',
                              transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)' 
                            }}
                          ></div>
                          
                          <div style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            {[0, 1, 2, 3].map((idx) => {
                              const isCompleted = idx <= activeTimelineStep;
                              const isActive = idx === activeTimelineStep;
                              return (
                                <div 
                                  key={idx} 
                                  onClick={() => setActiveTimelineStep(idx)}
                                  style={{ 
                                    width: '22px', 
                                    height: '22px', 
                                    borderRadius: '50%', 
                                    background: isActive ? '#00F2FE' : isCompleted ? '#4FACFE' : 'rgba(20, 25, 35, 1)',
                                    border: `2px solid ${isCompleted ? '#00F2FE' : 'rgba(255, 255, 255, 0.15)'}`,
                                    cursor: 'pointer',
                                    position: 'relative',
                                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                                    boxShadow: isActive ? '0 0 15px #00F2FE, 0 0 5px #00F2FE' : isCompleted ? '0 0 8px rgba(79, 172, 254, 0.5)' : 'none',
                                    transform: isActive ? 'scale(1.2)' : 'scale(1)',
                                    zIndex: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.75rem',
                                    fontWeight: '800',
                                    color: isActive ? '#0b0d14' : '#fff'
                                  }}
                                  title={`Step ${idx + 1}`}
                                >
                                  {idx + 1}
                                  {isActive && (
                                    <span style={{
                                      position: 'absolute',
                                      top: '-6px',
                                      left: '-6px',
                                      right: '-6px',
                                      bottom: '-6px',
                                      borderRadius: '50%',
                                      border: '1px solid #00F2FE',
                                      animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite',
                                    }}></span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                      <div className="timeline-navigation-tabs">
                        {timelineData.map((step, index) => {
                          const rich = richTimelineDetails[index] || {};
                          const isActive = index === activeTimelineStep;
                          return (
                            <button
                              key={index}
                              className={`timeline-nav-tab glass-panel ${isActive ? 'active' : ''}`}
                              onClick={() => setActiveTimelineStep(index)}
                            >
                              <span className="tab-step-num">0{index + 1}</span>
                              <span className="tab-step-icon">{rich.icon}</span>
                              <span className="tab-step-title">{step.title.split('(')[0].trim()}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Active Step Details Panel */}
                      {(() => {
                        const step = timelineData[activeTimelineStep];
                        const rich = richTimelineDetails[activeTimelineStep] || {};
                        if (!step) return null;
                        return (
                          <Reveal key={activeTimelineStep} delay={0.05}>
                            <div className="active-timeline-card-wrapper" style={{ position: 'relative', width: '100%' }}>
                              {/* Left Navigation Arrow */}
                              <button 
                                className="timeline-nav-arrow-btn left-arrow" 
                                onClick={handlePrevStep}
                                aria-label="Previous step"
                              >
                                ◀
                              </button>

                              <div className="active-timeline-card glass-panel">
                                <div className="timeline-rich-header">
                                  {rich.icon && <span className="timeline-rich-icon">{rich.icon}</span>}
                                  <div className="timeline-rich-title-group">
                                    <h3 style={{ marginTop: '0.2rem' }}>{step.title}</h3>
                                    {rich.subtitle && <span className="timeline-rich-subtitle">{translateTimelineDetail(rich.subtitle, activeLang)}</span>}
                                  </div>
                                </div>

                                {rich.duration && (
                                  <div className="timeline-rich-duration">
                                    ⏱️ {activeLang === 'fr' ? 'Durée' : activeLang === 'de' ? 'Dauer' : activeLang === 'jp' ? '期間' : activeLang === 'br' ? 'Duração' : activeLang === 'hi' ? 'समय' : activeLang === 'bn' ? 'সময়কাল' : activeLang === 'ta' ? 'கால அளவு' : activeLang === 'mr' ? 'कालावधी' : activeLang === 'te' ? 'సమయం' : activeLang === 'gu' ? 'સમયગાળો' : 'Timing'}: {translateTimelineDetail(rich.duration, activeLang)}
                                  </div>
                                )}

                                <p className="timeline-rich-description">
                                  {step.description}
                                </p>

                                {rich.bullets && (
                                  <div className="timeline-rich-bullets">
                                    <span className="timeline-rich-bullet-title">{t.proceduresTitle}</span>
                                    {rich.bullets.map((bullet, bIdx) => (
                                      <div key={bIdx} className="timeline-rich-bullet">
                                        <span className="timeline-rich-bullet-dot"></span>
                                        <span>{translateTimelineDetail(bullet, activeLang)}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Right Navigation Arrow */}
                              <button 
                                className="timeline-nav-arrow-btn right-arrow" 
                                onClick={handleNextStep}
                                aria-label="Next step"
                              >
                                ▶
                              </button>
                            </div>
                          </Reveal>
                        );
                      })()}
                    </section>
                  )}
                </div>
              </div>
            )}
          </>
        )}

          {/* Interactive FAQ Assistant */}
          {!showBooth && (
            <Reveal delay={0.2}>
              <section className="assistant-container glass-panel">
              <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>{t.faqTitle(country.name)}</h2>
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>{t.faqSubtitle}</p>

              <div className="faq-grid">
                {shuffledFaqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className={`faq-card glass-panel ${activeFaq === index ? 'active' : ''}`}
                    onClick={() => toggleFaq(index)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={activeFaq === index}
                    onKeyDown={(e) => e.key === 'Enter' && toggleFaq(index)}
                  >
                    <h4 className="faq-question">
                      {faq.q}
                      <span style={{ color: activeFaq === index ? 'var(--text-primary)' : 'inherit', fontSize: '1.2rem' }}>
                        {activeFaq === index ? '−' : '+'}
                      </span>
                    </h4>
                    <div className="faq-answer">
                      {faq.a}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
          )}
        </div>
      )}

      {/* Election History Modal */}
      {selectedCountry && showHistory && (
        <ElectionHistory 
          countryId={country.id.toLowerCase()} 
          countryName={country.name} 
          activeLang={activeLang} 
          onClose={() => setShowHistory(false)} 
        />
      )}

      {/* Floating AI Assistant */}
      <CivicBot />
      
      {/* Floating Scroll to Top Button */}
      {selectedCountry && showScrollTop && (
        <button 
          className="scroll-top-btn glass-panel"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
      
      {/* Branded Footer */}
      <footer className="app-footer glass-panel">
        <div className="footer-content" style={{ justifyContent: 'center', textAlign: 'center', width: '100%' }}>
          <div className="footer-center" style={{ margin: '0 auto' }}>
            <h3><span className="gradient-text">Civic</span>Sphere</h3>
            <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>Global Electoral Systems Dashboard & Simulator</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} CivicSphere. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
