import { useState, useEffect } from 'react';
import './VotingSimulator.css';
import { secureStorage } from '../utils/security.js';

// Web Audio API Sound Synthesizer disabled for professionalism
const playBeep = () => {};

// Local Parties database for all countries in CivicSphere
const getLocalParties = (countryId, countryName) => {
  switch (countryId) {
    case 'in': // India — 2024 General Election (NDA won)
      return [
        { id: 'bjp', name: 'Bharatiya Janata Party / NDA', symbol: '🪷', candidate: 'Narendra Modi' },
        { id: 'inc', name: 'Indian National Congress / INDIA Alliance', symbol: '✋', candidate: 'Rahul Gandhi' },
        { id: 'sp', name: 'Samajwadi Party (SP)', symbol: '🚲', candidate: 'Akhilesh Yadav' },
        { id: 'bsp', name: 'Bahujan Samaj Party (BSP)', symbol: '🐘', candidate: 'Mayawati' }
      ];
    case 'us': // USA — 2024 Presidential Election (Trump won)
      return [
        { id: 'rep', name: 'Republican Party', candidate: 'Donald J. Trump / JD Vance', code: 'Republican' },
        { id: 'dem', name: 'Democratic Party', candidate: 'Kamala Harris / Tim Walz', code: 'Democrat' },
        { id: 'lib', name: 'Libertarian Party', candidate: 'Chase Oliver', code: 'Libertarian' },
        { id: 'grn', name: 'Green Party', candidate: 'Jill Stein', code: 'Green' }
      ];
    case 'gb': // UK — 2024 General Election (Labour won)
      return [
        { id: 'lab', name: 'Labour Party', candidate: 'Keir Starmer (PM)' },
        { id: 'con', name: 'Conservative Party', candidate: 'Rishi Sunak' },
        { id: 'ld', name: 'Liberal Democrats', candidate: 'Ed Davey' },
        { id: 'ref', name: 'Reform UK', candidate: 'Nigel Farage' }
      ];
    case 'ca': // Canada — 2025 Federal Election (Liberal won)
      return [
        { id: 'lib', name: 'Liberal Party of Canada', candidate: 'Mark Carney (PM)' },
        { id: 'con', name: 'Conservative Party of Canada', candidate: 'Pierre Poilievre' },
        { id: 'ndp', name: 'New Democratic Party (NDP)', candidate: 'Jagmeet Singh' },
        { id: 'bq', name: 'Bloc Québécois', candidate: 'Yves-François Blanchet' }
      ];
    case 'au': // Australia — 2025 Federal Election (ALP won)
      return [
        { id: 'alp', name: 'Australian Labor Party (ALP)', candidate: 'Anthony Albanese (PM)' },
        { id: 'lib', name: 'Liberal / National Coalition', candidate: 'Peter Dutton' },
        { id: 'grn', name: 'Australian Greens', candidate: 'Adam Bandt' },
        { id: 'ind', name: 'Teal Independents', candidate: 'Zoe Daniel' }
      ];
    case 'fr': // France — 2024 Legislative (NFP largest bloc)
      return [
        { id: 'nfp', name: 'Nouveau Front Populaire (NFP)', candidate: 'Lucie Castets' },
        { id: 'ens', name: 'Ensemble (Renaissance — Macron)', candidate: 'Gabriel Attal' },
        { id: 'rn', name: 'Rassemblement National (RN)', candidate: 'Marine Le Pen' },
        { id: 'lr', name: 'Les Républicains (LR)', candidate: 'Éric Ciotti' }
      ];
    case 'de': // Germany — 2025 Federal Election (CDU/CSU won)
      return [
        { id: 'cdu', name: 'CDU/CSU (Christian Democrats)', candidate: 'Friedrich Merz (Chancellor)' },
        { id: 'spd', name: 'SPD (Social Democrats)', candidate: 'Olaf Scholz' },
        { id: 'afd', name: 'AfD (Alternative für Deutschland)', candidate: 'Alice Weidel' },
        { id: 'grn', name: 'Bündnis 90/Die Grünen (Greens)', candidate: 'Robert Habeck' }
      ];
    case 'nz': // New Zealand — 2023 Election (National-led coalition)
      return [
        { id: 'nat', name: 'National Party', candidate: 'Christopher Luxon (PM)' },
        { id: 'lab', name: 'New Zealand Labour Party', candidate: 'Chris Hipkins' },
        { id: 'grn', name: 'Green Party of Aotearoa', candidate: 'Chlöe Swarbrick' },
        { id: 'act', name: 'ACT New Zealand', candidate: 'David Seymour' }
      ];
    case 'jp': // Japan — 2024 (LDP led by Ishiba)
      return [
        { id: 'ldp', name: 'Liberal Democratic Party (LDP)', candidate: 'Shigeru Ishiba (PM)' },
        { id: 'cdp', name: 'Constitutional Democratic Party (CDP)', candidate: 'Yoshihiko Noda' },
        { id: 'komei', name: 'Komeito (Clean Government)', candidate: 'Keiichi Ishii' },
        { id: 'jcp', name: 'Japanese Communist Party (JCP)', candidate: 'Tomoko Tamura' }
      ];
    case 'br': // Brazil — 2022 Presidential (Lula won)
      return [
        { id: 'pt', name: 'Luiz Inácio Lula da Silva (PT)', code: '13' },
        { id: 'pl', name: 'Jair Bolsonaro (PL)', code: '22' },
        { id: 'novo', name: 'Simone Tebet (MDB)', code: '15' },
        { id: 'pdt', name: 'Ciro Gomes (PDT)', code: '12' }
      ];
    case 'za': // South Africa — 2024 General Election (GNU formed)
      return [
        { id: 'anc', name: 'African National Congress (ANC)', candidate: 'Cyril Ramaphosa (President)' },
        { id: 'da', name: 'Democratic Alliance (DA)', candidate: 'John Steenhuisen' },
        { id: 'mk', name: 'uMkhonto weSizwe (MK Party)', candidate: 'Jacob Zuma' },
        { id: 'eff', name: 'Economic Freedom Fighters (EFF)', candidate: 'Julius Malema' }
      ];
    case 'kr': // South Korea — 2024 Legislative Election
      return [
        { id: 'dp', name: 'Democratic Party of Korea (DP)', candidate: 'Lee Jae-myung' },
        { id: 'ppp', name: 'People Power Party (PPP)', candidate: 'Han Dong-hoon' },
        { id: 'rkp', name: 'Rebuilding Korea Party', candidate: 'Cho Kuk' },
        { id: 'rp', name: 'New Reform Party', candidate: 'Lee Jun-seok' }
      ];
    case 'it': // Italy — 2022 General Election (FdI-led coalition)
      return [
        { id: 'fdi', name: 'Fratelli d\'Italia (FdI)', candidate: 'Giorgia Meloni (PM)' },
        { id: 'pd', name: 'Partito Democratico (PD)', candidate: 'Elly Schlein' },
        { id: 'm5s', name: 'Movimento 5 Stelle (M5S)', candidate: 'Giuseppe Conte' },
        { id: 'lega', name: 'Lega / Carroccio', candidate: 'Matteo Salvini' }
      ];
    case 'mx': // Mexico — 2024 Presidential Election (MORENA won)
      return [
        { id: 'mor', name: 'MORENA / Sigamos Haciendo Historia', candidate: 'Claudia Sheinbaum (President)' },
        { id: 'pan', name: 'PAN / Fuerza y Corazón por México', candidate: 'Xóchitl Gálvez' },
        { id: 'mc', name: 'Movimiento Ciudadano', candidate: 'Jorge Álvarez Máynez' },
        { id: 'pri', name: 'Partido Revolucionario Institucional (PRI)', candidate: 'Alejandro Moreno' }
      ];
    case 'ar': // Argentina — 2023 Presidential Election (LLA won)
      return [
        { id: 'lla', name: 'La Libertad Avanza (LLA)', candidate: 'Javier Milei (President)' },
        { id: 'uxp', name: 'Unión por la Patria (UxP)', candidate: 'Sergio Massa' },
        { id: 'jxc', name: 'Juntos por el Cambio (JxC)', candidate: 'Patricia Bullrich' },
        { id: 'fit', name: 'Frente de Izquierda (FIT-U)', candidate: 'Myriam Bregman' }
      ];
    case 'tw': // Taiwan — 2024 Presidential Election (DPP won)
      return [
        { id: 'dpp', name: 'Democratic Progressive Party (DPP)', candidate: 'Lai Ching-te (President)' },
        { id: 'kmt', name: 'Kuomintang (KMT)', candidate: 'Hou Yu-ih' },
        { id: 'tpp', name: 'Taiwan People\'s Party (TPP)', candidate: 'Ko Wen-je' },
        { id: 'tsp', name: 'Taiwan Statebuilding Party', candidate: 'Wang Hsing-huan' }
      ];
    case 'mn': // Mongolia — 2024 Parliamentary Election (MPP won)
      return [
        { id: 'mpp', name: 'Mongolian People\'s Party (MPP)', candidate: 'Luvsannamsrain Oyun-Erdene (PM)' },
        { id: 'dp', name: 'Democratic Party (DP)', candidate: 'Erdene Gantulga' },
        { id: 'hun', name: 'HUN Party', candidate: 'Tserenpuntsag Munkhbaatar' },
        { id: 'nc', name: 'National Coalition', candidate: 'Luvsan-Ish Gantömör' }
      ];
    case 'cy': // Cyprus — 2024 Parliamentary Election
      return [
        { id: 'disy', name: 'Democratic Rally (DISY)', candidate: 'Annita Demetriou' },
        { id: 'akel', name: 'Progressive Party of Working People (AKEL)', candidate: 'Stefanos Stefanou' },
        { id: 'diko', name: 'Democratic Party (DIKO)', candidate: 'Nicolas Papadopoulos' },
        { id: 'edek', name: 'Movement for Social Democracy (EDEK)', candidate: 'Marinos Sizopoulos' }
      ];
    default:
      return [
        { id: 'prog', name: `${countryName} Democratic Alliance`, candidate: 'A. Osei-Bonsu', code: '10' },
        { id: 'cons', name: `${countryName} Conservative Coalition`, candidate: 'B. Nakamura', code: '20' },
        { id: 'cent', name: `${countryName} Centre Party`, candidate: 'C. Al-Hassan', code: '30' },
        { id: 'grn', name: `${countryName} Green Federation`, candidate: 'D. Petrov', code: '40' }
      ];
  }
};

export default function VotingSimulator({ countryId, countryName, activeLang = 'en' }) {
  
  const simUiDict = {
    en: {
      simTitle: "Simulate Voting Booth", selectState: "Select State / Province:", confirmAge: "Confirm Nationality & Age",
      confirmAgeCheck: "I confirm that I am a citizen and of legal voting age.", ageCheckTitle: "Age Verification Check",
      verifyEligibility: "Please verify your eligibility above to proceed.", voterIdOpt: "Enter Voter ID (optional):",
      registerBtn: "Register & Open Voting Console", verifiedStatus: "Voter identity successfully verified",
      urnaTitle: "Urna Eletrônica Simulation", urnaPressKeys: "Press the candidate's number keys, then click CONFIRM (Green)",
      whiteBtn: "WHITE (Branco)", correctBtn: "CORRECT (Corrige)", confirmBtn: "CONFIRM (Confirma)",
      insertBallot: "Insert ballot into electronic scanner", scanningBallot: "Scanning ballot...",
      ballotBoxTitle: "Paper Ballot", ballotBoxInstruction: "Place a single 'X' in the box of the candidate of your choice.",
      foldDrop: "Fold and drop ballot into the ballot box", droppingBallot: "Dropping ballot in box...",
      prefTitle: "Ballot Paper - House of Representatives", prefInstruction: "You must number the candidates from 1 to 4 in order of preference. Do not leave any box blank.",
      propTitle: "Proportional Representation Ballot", propInstruction: "Select your preferred party list below. Seats are allocated proportionally.",
      selectList: "Select Party List:", castListVote: "Cast Vote for Party List", castingVote: "Casting vote...",
      monarchyTitle: "Consultation Form", monarchyInstruction: "Since this is a consultative system, please select the regional representative you wish to recommend to the Council.",
      recommendCandidate: "Submit Consultative Recommendation", submittingRec: "Submitting recommendation...",
      writeIn: "Write-in Candidate:", writeInPlaceholder: "Write candidate name...",
      integrityChecks: "Election Integrity & Audits", doubleVotePrev: "Double Vote Prevention", doubleVoteDetail: "Voter index marked. Indelible ink applied to prevent duplicate voting.",
      auditTrail: "Public Audit Trail", auditTrailDetail: "Encrypted vote hashes broadcast to public audit nodes.",
      vvpatSlip: "VVPAT Slip Printed", vvpatDetail: "Inspecting the physical verification slip behind the glass...",
      castSuccessful: "Vote cast successfully!", scanCompleted: "Scanning completed! Vote successfully cast.",
      advisoryRegistered: "Recommendation successfully registered."
    },
    fr: {
      simTitle: "Simuler l'isoloir", selectState: "Sélectionner l'État / la Province:", confirmAge: "Confirmer la nationalité et l'âge",
      confirmAgeCheck: "Je confirme que je suis citoyen et que j'ai l'âge légal pour voter.", ageCheckTitle: "Vérification de l'âge",
      verifyEligibility: "Veuillez vérifier votre éligibilité ci-dessus pour continuer.", voterIdOpt: "Saisir l'ID d'électeur (facultatif):",
      registerBtn: "S'inscrire et ouvrir la console de vote", verifiedStatus: "Identité de l'électeur vérifiée avec succès",
      urnaTitle: "Simulation d'Urna Eletrônica", urnaPressKeys: "Appuyez sur les touches numériques du candidat, puis cliquez sur CONFIRMER",
      whiteBtn: "BLANC", correctBtn: "CORRIGER", confirmBtn: "CONFIRMER",
      insertBallot: "Insérer le bulletin dans le scanner électronique", scanningBallot: "Numérisation du bulletin...",
      ballotBoxTitle: "Bulletin de vote", ballotBoxInstruction: "Placez un seul 'X' dans la case du candidat de votre choix.",
      foldDrop: "Plier et déposer le bulletin dans l'urne", droppingBallot: "Dépôt du bulletin dans l'urne...",
      prefTitle: "Bulletin de vote - Chambre des représentants", prefInstruction: "Vous devez numéroter les candidats de 1 à 4 par ordre de préférence. Ne laissez aucune case vide.",
      propTitle: "Scrutin de liste proportionnelle", propInstruction: "Sélectionnez votre liste de parti préférée ci-dessous. Les sièges sont attribués proportionnellement.",
      selectList: "Sélectionner la liste du parti:", castListVote: "Voter pour la liste de parti", castingVote: "Vote en cours...",
      monarchyTitle: "Formulaire de consultation", monarchyInstruction: "S'agissant d'un système consultatif, veuillez sélectionner le représentant régional que vous souhaitez recommander au Conseil.",
      recommendCandidate: "Soumettre la recommandation consultative", submittingRec: "Soumission de la recommandation...",
      writeIn: "Candidat libre:", writeInPlaceholder: "Écrire le nom...",
      integrityChecks: "Contrôles d'intégrité électorale", doubleVotePrev: "Prévention du double vote", doubleVoteDetail: "Index de l'électeur marqué. Encre indélébile appliquée pour éviter le vote multiple.",
      auditTrail: "Piste d'audit publique", auditTrailDetail: "Hachages de vote cryptés diffusés aux nœuds d'audit publics.",
      vvpatSlip: "Bandelette VVPAT imprimée", vvpatDetail: "Inspection de la bandelette de vérification physique derrière la vitre...",
      castSuccessful: "Vote enregistré avec succès !", scanCompleted: "Numérisation terminée ! Vote enregistré avec succès.",
      advisoryRegistered: "Recommandation consultative enregistrée avec succès."
    },
    de: {
      simTitle: "Wahlkabine simulieren", selectState: "Bundesland / Provinz auswählen:", confirmAge: "Nationalität und Alter bestätigen",
      confirmAgeCheck: "Ich bestätige, dass ich Staatsbürger und wahlberechtigt bin.", ageCheckTitle: "Altersprüfung",
      verifyEligibility: "Bitte überprüfen Sie oben Ihre Berechtigung, um fortzufahren.", voterIdOpt: "Wählernummer eingeben (optional):",
      registerBtn: "Registrieren & Wahlkonsole öffnen", verifiedStatus: "Wähleridentität erfolgreich verifiziert",
      urnaTitle: "Urna Eletrônica Simulation", urnaPressKeys: "Kandidatennummer eingeben, dann BESTÄTIGEN (Grün) klicken",
      whiteBtn: "WEISS", correctBtn: "KORRIGIEREN", confirmBtn: "BESTÄTIGEN",
      insertBallot: "Stimmzettel in elektronischen Scanner einführen", scanningBallot: "Stimmzettel wird gescannt...",
      ballotBoxTitle: "Stimmzettel", ballotBoxInstruction: "Setzen Sie ein einzelnes 'X' in das Kästchen des Kandidaten Ihrer Wahl.",
      foldDrop: "Stimmzettel falten und in die Wahlurne werfen", droppingBallot: "Stimmzettel wird eingeworfen...",
      prefTitle: "Stimmzettel - Repräsentantenhaus", prefInstruction: "Nummerieren Sie die Kandidaten von 1 bis 4 nach Ihrer Präferenz. Lassen Sie kein Feld leer.",
      propTitle: "Verhältniswahl-Stimmzettel", propInstruction: "Wählen Sie unten Ihre bevorzugte Parteiliste. Die Sitze werden proportional verteilt.",
      selectList: "Parteiliste auswählen:", castListVote: "Stimme für Parteiliste abgeben", castingVote: "Stimme wird abgegeben...",
      monarchyTitle: "Konsultationsformular", monarchyInstruction: "Da es sich um ein beratendes System handelt, wählen Sie bitte den regionalen Vertreter aus, den Sie dem Rat empfehlen möchten.",
      recommendCandidate: "Empfehlung einreichen", submittingRec: "Empfehlung wird eingereicht...",
      writeIn: "Freier Kandidat:", writeInPlaceholder: "Kandidatenname schreiben...",
      integrityChecks: "Wahlprüfung & Integrität", doubleVotePrev: "Verhinderung von Mehrfachstimmabgabe", doubleVoteDetail: "Wählerverzeichnis markiert. Unauslöschliche Tinte aufgetragen.",
      auditTrail: "Öffentlicher Prüfpfad", auditTrailDetail: "Verschlüsselte Stimmen-Hashes an Prüfknoten gesendet.",
      vvpatSlip: "VVPAT-Beleg gedruckt", vvpatDetail: "Prüfung des physischen Kontrollbelegs hinter Glas...",
      castSuccessful: "Stimme erfolgreich abgegeben!", scanCompleted: "Scannen beendet! Stimme erfolgreich abgegeben.",
      advisoryRegistered: "Empfehlung erfolgreich registriert."
    },
    jp: {
      simTitle: "模擬投票ブース", selectState: "地域 / 都道府県を選択:", confirmAge: "国籍と年齢の確認",
      confirmAgeCheck: "私は市民であり、法定投票年齢に達していることを確認します。", ageCheckTitle: "年齢確認チェック",
      verifyEligibility: "続行するには、上記の資格を確認してください。", voterIdOpt: "有権者IDを入力（任意）:",
      registerBtn: "登録して投票コンソールを開く", verifiedStatus: "有権者アイデンティティが正常に確認されました",
      urnaTitle: "電子投票機（ウルナ）シミュレーション", urnaPressKeys: "候補者の番号キーを押し、確定（緑）をクリックします",
      whiteBtn: "白票", correctBtn: "訂正", confirmBtn: "確定",
      insertBallot: "投票用紙を電子スキャナーに挿入する", scanningBallot: "投票用紙をスキャン中...",
      ballotBoxTitle: "投票用紙", ballotBoxInstruction: "投票したい候補者のボックスの中に「X」を1つだけ記入してください。",
      foldDrop: "投票用紙を折って投票箱に入れる", droppingBallot: "投票用紙を投票箱に入れています...",
      prefTitle: "投票用紙 - 衆議院", prefInstruction: "好みの順に候補者に1、2、3、4の番号を記入してください。空欄を残さないでください。",
      propTitle: "比例代表投票用紙", propInstruction: "以下の選択肢から希望の政党名簿を選択してください。議席は比例配分されます。",
      selectList: "政党名簿を選択:", castListVote: "政党名簿に投票する", castingVote: "投票中...",
      monarchyTitle: "諮問フォーム", monarchyInstruction: "これは諮問機関です。評議会に推薦したい地域の代表候補者を選択してください。",
      recommendCandidate: "諮問推薦を提出する", submittingRec: "推薦を提出中...",
      writeIn: "書き込み候補:", writeInPlaceholder: "候補者名を入力...",
      integrityChecks: "選挙の整合性チェック", doubleVotePrev: "二重投票の防止", doubleVoteDetail: "有権者インデックスがマークされました。重複投票を防ぐために消えないインクが塗布されます。",
      auditTrail: "公開監査証跡", auditTrailDetail: "暗号化された投票ハッシュが公開監査ノードにブロードキャストされます。",
      vvpatSlip: "VVPATスリップが印刷されました", vvpatDetail: "ガラスの向こうの物理的な確認スリップを検査しています...",
      castSuccessful: "投票が正常に完了しました！", scanCompleted: "スキャン完了！投票が正常に送信されました。",
      advisoryRegistered: "諮問推薦が正常に登録されました。"
    },
    br: {
      simTitle: "Simular Cabine de Votação", selectState: "Selecionar Estado / Província:", confirmAge: "Confirmar Nacionalidade e Idade",
      confirmAgeCheck: "Confirmo que sou cidadão e tenho a idade legal para votar.", ageCheckTitle: "Verificação de Idade",
      verifyEligibility: "Por favor, verifique sua elegibilidade acima para prosseguir.", voterIdOpt: "Inserir Título de Eleitor (opcional):",
      registerBtn: "Registrar e Abrir Console de Votação", verifiedStatus: "Identidade do eleitor verificada com sucesso",
      urnaTitle: "Simulação de Urna Eletrônica", urnaPressKeys: "Digite o número do candidato e clique em CONFIRMAR (Verde)",
      whiteBtn: "BRANCO", correctBtn: "CORRIGE", confirmBtn: "CONFIRMA",
      insertBallot: "Inserir Cédula no Scanner Eletrônico", scanningBallot: "Escaneando cédula...",
      ballotBoxTitle: "Cédula de Voto", ballotBoxInstruction: "Marque um único 'X' na caixa do candidato de sua escolha.",
      foldDrop: "Dobrar e Depositar Cédula na Urna", droppingBallot: "Depositando cédula na urna...",
      prefTitle: "Cédula de Voto - Câmara dos Deputados", prefInstruction: "Ordene os candidatos de 1 a 4 conforme sua preferência. Não deixe nenhuma caixa em branco.",
      propTitle: "Cédula Proporcional de Lista", propInstruction: "Selecione a lista de partido de sua preferência abaixo. As cadeiras são distribuídas proporcionalmente.",
      selectList: "Selecionar Lista de Partido:", castListVote: "Votar na Lista do Partido", castingVote: "Votando...",
      monarchyTitle: "Formulário de Consulta", monarchyInstruction: "Como um sistema consultivo, selecione o candidato representante regional que deseja recomendar ao Conselho.",
      recommendCandidate: "Enviar Recomendação Consultiva", submittingRec: "Enviando recomendação...",
      writeIn: "Candidato por escrito:", writeInPlaceholder: "Escreva o nome do candidato...",
      integrityChecks: "Verificações de Integridade Eleitoral", doubleVotePrev: "Prevenção de Voto Duplo", doubleVoteDetail: "Índice do eleitor marcado. Tinta indelével aplicada para evitar voto repetido.",
      auditTrail: "Trilha de Auditoria Pública", auditTrailDetail: "Hashes de votos criptografados transmitidos para nós de auditoria pública.",
      vvpatSlip: "Comprovante VVPAT Impresso", vvpatDetail: "Inspecionando o comprovante físico de verificação atrás do vidro...",
      castSuccessful: "Voto depositado com sucesso!", scanCompleted: "Escaneamento concluído! Voto depositado com sucesso.",
      advisoryRegistered: "Recomendação registrada com sucesso."
    },
    hi: {
      simTitle: "वोटिंग बूथ का अनुकरण करें", selectState: "राज्य / प्रांत चुनें:", confirmAge: "राष्ट्रीयता और आयु की पुष्टि करें",
      confirmAgeCheck: "मैं पुष्टि करता हूं कि मैं नागरिक हूं और मतदान की कानूनी आयु से ऊपर हूं।", ageCheckTitle: "आयु सत्यापन जांच",
      verifyEligibility: "आगे बढ़ने के लिए कृपया ऊपर अपनी पात्रता सत्यापित करें।", voterIdOpt: "वोटर आईडी दर्ज करें (वैकल्पिक):",
      registerBtn: "पंजीकरण करें और वोटिंग कंसोल खोलें", verifiedStatus: "मतदाता पहचान सफलतापूर्वक सत्यापित",
      urnaTitle: "इलेक्ट्रॉनिक वोटिंग मशीन सिमुलेशन", urnaPressKeys: "उम्मीदवार का नंबर दबाएं, फिर पुष्टि (हरा बटन) पर क्लिक करें",
      whiteBtn: "सफेद (खाली)", correctBtn: "सुधारें", confirmBtn: "पुष्टि करें",
      insertBallot: "मतपत्र को इलेक्ट्रॉनिक स्कैनर में डालें", scanningBallot: "मतपत्र को स्कैन किया जा रहा है...",
      ballotBoxTitle: "मतपत्र", ballotBoxInstruction: "जिस उम्मीदवार को आप वोट देना चाहते हैं उसके बॉक्स के अंदर एक 'X' लगाएं।",
      foldDrop: "मतपत्र को मोड़कर मतपेटी में डालें", droppingBallot: "मतपेटी में मतपत्र डाला जा रहा है...",
      prefTitle: "मतपत्र - हाउस ऑफ रिप्रेजेंटेटिव्स", prefInstruction: "आपको अपनी पसंद के क्रम में उम्मीदवारों को 1, 2, 3 और 4 नंबर देने होंगे। किसी भी बॉक्स को खाली न छोड़ें।",
      propTitle: "समानुपातिक सूची मतपत्र", propInstruction: "नीचे दिए गए विकल्पों में से अपनी पसंदीदा पार्टी सूची चुनें। सीटें समानुपातिक रूप से आवंटित की जाती हैं।",
      selectList: "पार्टी सूची चुनें:", castListVote: "पार्टी सूची का मत डालें", castingVote: "वोट डाला जा रहा है...",
      monarchyTitle: "परामर्श प्रपत्र", monarchyInstruction: "एक सलाहकार प्रणाली के रूप में, कृपया उस क्षेत्रीय प्रतिनिधि उम्मीदवार का चयन करें जिसे आप परिषद को सिफारिश करना चाहते हैं।",
      recommendCandidate: "सलाहकार सिफारिश जमा करें", submittingRec: "सिफारिश सबमिट की जा रही है...",
      writeIn: "पसंदीदा उम्मीदवार का नाम लिखें:", writeInPlaceholder: "उम्मीदवार का नाम लिखें...",
      integrityChecks: "चुनावी अखंडता जांच", doubleVotePrev: "दोहरे मतदान की रोकथाम", doubleVoteDetail: "मतदाता सूची में निशान लगाया गया। दोबारा मतदान रोकने के लिए अमिट स्याही लगाई गई।",
      auditTrail: "सार्वजनिक ऑडिट ट्रेल", auditTrailDetail: "सार्वजनिक ऑडिट नोड्स पर प्रसारित एन्क्रिप्टेड वोट हैश।",
      vvpatSlip: "वीवीपीएटी पर्ची मुद्रित", vvpatDetail: "कांच के पीछे भौतिक सत्यापन पर्ची का निरीक्षण किया जा रहा है...",
      castSuccessful: "वोट सफलतापूर्वक डाला गया!", scanCompleted: "स्कैनिंग पूरी हुई! वोट सफलतापूर्वक डाला गया।",
      advisoryRegistered: "सलाहकार सिफारिश सफलतापूर्वक पंजीकृत की गई।"
    }
  };

  // Fallback for remaining languages Hi, Bn, Ta, Mr, Te, Gu (share Hi dictionary values as default translation or map to en)
  const lang = simUiDict[activeLang] ? activeLang : 'en';
  const t = simUiDict[lang];

  // Map Country to Electoral System Mode
  let mode = 'fptp_paper';
  if (countryId === 'in') mode = 'evm_vvpat';
  else if (countryId === 'us') mode = 'us_bubble';
  else if (countryId === 'au') mode = 'au_preferential';
  else if (['fr', 'ar'].includes(countryId)) mode = 'fr_envelope';
  else if (countryId === 'br') mode = 'br_urna';
  else if (['de', 'nz', 'it', 'jp'].includes(countryId)) mode = 'mmp_dual';

  // Country flag color themes
  const countryThemes = {
    in: { primary: '#FF9933', glow: '#138808', accent: '#000080' },
    us: { primary: '#3C3B6E', glow: '#B22234', accent: '#ffffff' },
    gb: { primary: '#00247D', glow: '#CF142B', accent: '#ffffff' },
    ca: { primary: '#FF0000', glow: '#FF0000', accent: '#ffffff' },
    au: { primary: '#00008B', glow: '#FFCC00', accent: '#ffffff' },
    fr: { primary: '#0055A5', glow: '#EF4135', accent: '#ffffff' },
    de: { primary: '#000000', glow: '#DD0000', accent: '#FFCC00' },
    nz: { primary: '#00247D', glow: '#CC142B', accent: '#ffffff' },
    jp: { primary: '#BC002D', glow: '#ffffff', accent: '#BC002D' },
    br: { primary: '#009739', glow: '#FEDD00', accent: '#002776' },
    za: { primary: '#007A4D', glow: '#E23D28', accent: '#FFB612' },
    kr: { primary: '#0A2540', glow: '#CD2E3A', accent: '#000000' },
    it: { primary: '#009246', glow: '#F14436', accent: '#ffffff' },
    mx: { primary: '#006847', glow: '#CE1126', accent: '#ffffff' },
    ar: { primary: '#75AADB', glow: '#FCBF49', accent: '#ffffff' },
    tw: { primary: '#000095', glow: '#FE3030', accent: '#ffffff' },
    mn: { primary: '#E31C25', glow: '#0066B2', accent: '#FADE15' },
    cy: { primary: '#D47600', glow: '#4A6F28', accent: '#ffffff' }
  };

  const currentTheme = countryThemes[countryId] || {
    primary: '#2a2f4a',
    glow: '#00f2fe',
    accent: '#7f00ff'
  };

  const dynamicStyle = {
    '--brand-border': currentTheme.primary,
    '--brand-glow': currentTheme.glow,
    '--brand-accent': currentTheme.accent
  };



  // -------------------------------------------------------------
  // STATES
  // -------------------------------------------------------------
  const [voted, setVoted] = useState(false);
  const [votedPartyId, setVotedPartyId] = useState(null); // tracks the exact party id voted for
  const [statusMsg, setStatusMsg] = useState('');
  const [tallies, setTallies] = useState(null); // reactive tally state for live chart
  
  // EVM
  const [evmSelected, setEvmSelected] = useState(null);
  const [vvpatSlip, setVvpatSlip] = useState(null);
  const [vvpatFalling, setVvpatFalling] = useState(false);

  // US Bubble
  const [usPresidentSelection, setUsPresidentSelection] = useState('');
  const [usWriteIn, setUsWriteIn] = useState('');
  const [scanning, setScanning] = useState(false);

  // Standard paper ballot (UK, Canada, South Africa, South Korea, Mexico, etc.)
  const [paperSelect, setPaperSelect] = useState(null);
  const [folding, setFolding] = useState(false);

  // Australia Preferential
  const [ranks, setRanks] = useState({
    candidateA: '',
    candidateB: '',
    candidateC: '',
    candidateD: ''
  });

  // France Envelope
  const [selectedBulletin, setSelectedBulletin] = useState(null);
  const [bulletinInEnvelope, setBulletinInEnvelope] = useState(false);
  const [envelopeDropped, setEnvelopeDropped] = useState(false);

  // Brazil Urna
  const [urnaDigits, setUrnaDigits] = useState('');
  const [urnaCandidate, setUrnaCandidate] = useState(null);

  // MMP Dual column (Germany, New Zealand, Japan, Italy)
  const [mmpConst, setMmpConst] = useState(null);
  const [mmpParty, setMmpParty] = useState(null);

  // Reset states when switching country
  useEffect(() => {
    const timer = setTimeout(() => {
      setVoted(false);
      setVotedPartyId(null);
      setTallies(null);
      setStatusMsg('');
      setEvmSelected(null);
      setVvpatSlip(null);
      setVvpatFalling(false);
      setUsPresidentSelection('');
      setUsWriteIn('');
      setScanning(false);
      setPaperSelect(null);
      setFolding(false);
      setRanks({ candidateA: '', candidateB: '', candidateC: '', candidateD: '' });
      setSelectedBulletin(null);
      setBulletinInEnvelope(false);
      setEnvelopeDropped(false);
      setUrnaDigits('');
      setUrnaCandidate(null);
      setMmpConst(null);
      setMmpParty(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [countryId]);

  // -------------------------------------------------------------
  // SIMULATION ACTIONS
  // -------------------------------------------------------------
  const localParties = getLocalParties(countryId, countryName);

  const getSeededTallies = () => {
    const key = `civicsphere_tally_v2_${countryId}`;
    const stored = secureStorage.getItem(key);
    if (stored) {
      return stored;
    }
    // Realistic seed percentages per country (most-recent major election results)
    const seeds = {
      in:   { bjp: 36, inc: 21, sp: 9, bsp: 4 },
      us:   { rep: 50, dem: 48, lib: 1, grn: 1 },
      gb:   { lab: 34, con: 24, ld: 12, ref: 18 },
      ca:   { lib: 44, con: 41, ndp: 6, bq: 6 },
      au:   { alp: 35, lib: 31, grn: 12, ind: 7 },
      fr:   { nfp: 28, ens: 21, rn: 33, lr: 7 },
      de:   { cdu: 29, spd: 16, afd: 21, grn: 12 },
      nz:   { nat: 39, lab: 27, grn: 12, act: 9 },
      jp:   { ldp: 46, cdp: 24, komei: 14, jcp: 7 },
      br:   { pt: 35, pl: 43, novo: 11, pdt: 7 },
      za:   { anc: 40, da: 22, mk: 15, eff: 10 },
      kr:   { dp: 52, ppp: 37, rkp: 6, rp: 3 },
      it:   { fdi: 26, pd: 19, m5s: 16, lega: 9 },
      mx:   { mor: 60, pan: 28, mc: 7, pri: 3 },
      ar:   { lla: 30, uxp: 37, jxc: 24, fit: 6 },
      tw:   { dpp: 40, kmt: 33, tpp: 22, tsp: 3 },
      mn:   { mpp: 62, dp: 24, hun: 7, nc: 4 },
      cy:   { disy: 27, akel: 23, diko: 16, edek: 10 }
    };
    const base = seeds[countryId];
    const initial = {};
    localParties.forEach((p, idx) => {
      // Scale to ~1000 simulated votes so one real vote is visible
      const pct = base ? (base[p.id] ?? 5) : (25 - idx * 3);
      initial[p.id] = Math.round(pct * 10);
    });
    return initial;
  };

  const recordVoteInTally = (partyId) => {
    const key = `civicsphere_tally_v2_${countryId}`;
    const current = getSeededTallies();
    if (current[partyId] !== undefined) {
      current[partyId] += 1;
    } else {
      current[partyId] = 1;
    }
    secureStorage.setItem(key, current);
    setTallies({ ...current }); // trigger re-render immediately
    return partyId;
  };



  // 1. India EVM
  const handleEvmClick = (candId, candName, candSymbol) => {
    if (voted || evmSelected) return;
    setEvmSelected(candId);
    playBeep('evm');
    setVvpatSlip({ name: candName, symbol: candSymbol });
    
    setTimeout(() => {
      setVvpatFalling(true);
    }, 3500);

    setTimeout(() => {
      recordVoteInTally(candId);
      setVotedPartyId(candId);
      setVoted(true);
      setStatusMsg(`Vote successfully recorded for ${candName}. In Indian general elections, the VVPAT prints your selection for 7 seconds so you can verify your electronic ballot was counted accurately, before it drops into the sealed ballot container.`);
    }, 5500);
  };

  // 2. US Bubble Scanner
  const handleUsScan = () => {
    if (!usPresidentSelection && !usWriteIn) {
      alert("Please select a candidate or write one in first.");
      return;
    }
    playBeep('scan');
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      const choiceParty = localParties.find(p => p.id === usPresidentSelection);
      const choice = usPresidentSelection === 'writein' ? usWriteIn : choiceParty?.candidate || choiceParty?.name;
      recordVoteInTally(usPresidentSelection);
      setVotedPartyId(usPresidentSelection);
      setVoted(true);
      setStatusMsg(`US Optical Ballot scanned! Your vote for "${choice}" has been verified. If a dispute or recount is triggered in a close state, these physical ballots provide the authoritative paper audit trail for certification.`);
    }, 2500);
  };

  // 3. FPTP / PR Standard Paper (UK, Canada, South Africa, South Korea, Mexico, Taiwan, Mongolia, Cyprus)
  const handleFoldDrop = () => {
    if (paperSelect === null) {
      alert("Please mark one candidate box with an X first.");
      return;
    }
    setFolding(true);
    setTimeout(() => {
      setFolding(false);
      const chosen = localParties.find(p => p.id === paperSelect);
      recordVoteInTally(paperSelect);
      setVotedPartyId(paperSelect);
      setVoted(true);
      const systemDetail = ['za'].includes(countryId)
        ? `In South Africa's PR system, you vote for a party list. Total seats in the National Assembly are divided proportionally by national vote share.`
        : `In First-Past-The-Post, the candidate with the most votes in this constituency wins the seat — no majority needed.`;
      setStatusMsg(`Ballot folded and dropped into the official urn! You voted for ${chosen.candidate || chosen.name}. ${systemDetail}`);
    }, 2000);
  };

  // 4. Australia Preferential
  const handleRankChange = (candId, rankVal) => {
    setRanks(prev => ({ ...prev, [candId]: rankVal }));
  };

  const handleAuSubmit = () => {
    const values = Object.values(ranks);
    const hasEmpty = values.some(v => v === '');
    if (hasEmpty) {
      alert("Informal Vote! Under Australian House of Representatives constitutional law, you MUST rank ALL candidates in order of preference (1 to 4) for your ballot to be valid.");
      return;
    }
    
    const uniqueValues = new Set(values);
    if (uniqueValues.size !== 4) {
      alert("Invalid Ranks! You must give each candidate a unique rank (no duplicates).");
      return;
    }

    let pref1 = '';
    Object.entries(ranks).forEach(([candKey, rankVal]) => {
      if (rankVal === '1') {
        const idx = candKey.charCodeAt(candKey.length - 1) - 65; // 'A' -> 0, 'B' -> 1
        pref1 = localParties[idx].id;
      }
    });

    recordVoteInTally(pref1);
    setVotedPartyId(pref1);
    setVoted(true);
    setStatusMsg("Preferential Ballot submitted! In Australia's Alternative Vote (Instant-Runoff) system, if your #1 candidate is eliminated (fewest first-preference votes), your ballot transfers to your #2 preference — ensuring the eventual winner has broad support.");
  };

  // 5. France / Argentina Envelope method
  const handleEnvelopeDrop = () => {
    if (!bulletinInEnvelope) {
      alert("Fold the paper and slide it into the envelope first!");
      return;
    }
    playBeep('bell');
    setEnvelopeDropped(true);
    setTimeout(() => {
      recordVoteInTally(selectedBulletin);
      setVotedPartyId(selectedBulletin);
      setVoted(true);
      const phrase = countryId === 'fr' ? '"A voté !" (You have voted!)' : '"¡Voto emitido!" (Vote cast!)';
      const chosenParty = localParties.find(p => p.id === selectedBulletin);
      setStatusMsg(`${phrase} declared by polling officers for ${chosenParty?.candidate || chosenParty?.name}. Sealed envelopes prevent ballot identification during counting, ensuring absolute voter secrecy.`);
    }, 1800);
  };

  // 6. Brazil Urna Eletrônica Keypad
  const handleUrnaKey = (key) => {
    if (voted) return;
    playBeep('keypress');

    if (key === 'CORRIGE') {
      setUrnaDigits('');
      setUrnaCandidate(null);
      return;
    }

    if (key === 'BRANCO') {
      setUrnaDigits('BRANCO');
      setUrnaCandidate({ id: 'branco', name: 'VOTO EM BRANCO (Blank)', num: '' });
      return;
    }

    if (key === 'CONFIRMA') {
      if (urnaDigits.length === 2 || urnaDigits === 'BRANCO') {
        playBeep('urna');
        const choiceId = urnaCandidate ? urnaCandidate.id : 'nulo';
        recordVoteInTally(choiceId);
        setVotedPartyId(choiceId);
        setVoted(true);
        setStatusMsg(`FIM! Electronic ballot securely recorded. Brazil's Urna Eletrônica processes 150+ million votes, uploading encrypted tallies to the Superior Electoral Court (TSE) within hours of polls closing.`);
      } else {
        alert("Please enter a valid 2-digit candidate number first.");
      }
      return;
    }

    if (urnaDigits.length >= 2 || urnaDigits === 'BRANCO') return;
    const newDigits = urnaDigits + key;
    setUrnaDigits(newDigits);

    const match = localParties.find(p => p.code === newDigits);
    if (match) {
      setUrnaCandidate({ id: match.id, name: match.name, num: match.code, party: match.name });
    } else if (newDigits.length === 2) {
      setUrnaCandidate({ id: 'nulo', name: 'NULO / LEGENDA (Null Ballot)', num: newDigits, party: 'None' });
    }
  };

  // 7. Germany / MMP Dual Columns
  const handleMmpSubmit = () => {
    if (!mmpConst || !mmpParty) {
      alert("Incomplete ballot! Germany/NZ MMP requires two votes: cast one local candidate vote (Erststimme) and one party list vote (Zweitstimme).");
      return;
    }
    recordVoteInTally(mmpParty);
    setVotedPartyId(mmpParty);
    setVoted(true);
    setStatusMsg(`Dual MMP ballots cast! Your Erststimme (local candidate vote) ensures regional accountability; your Zweitstimme (party list vote) determines the proportional seat allocation. Überhangmandate (overhang seats) are added when a party wins more local seats than their proportional share.`);
  };

  const handleDownloadReceipt = () => {
    playBeep('keypress');
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    
    // Clear Canvas
    ctx.fillStyle = '#0b0d14';
    ctx.fillRect(0, 0, 600, 400);

    // Card Outline Border
    ctx.strokeStyle = '#00F2FE';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 560, 360);

    // Inner Border
    ctx.strokeStyle = '#1a1d2e';
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 30, 540, 340);

    // Title header
    ctx.font = 'bold 24px Arial';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText('CIVICSPHERE PARTICIPATION RECORD', 50, 70);

    ctx.font = '12px Courier New';
    ctx.fillStyle = '#00F2FE';
    ctx.fillText('SYSTEM AUDIT REPORT // VERIFIED OFFICIAL', 50, 95);

    // Draw Separator Line
    ctx.strokeStyle = '#2a2f4a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(50, 115);
    ctx.lineTo(550, 115);
    ctx.stroke();

    // Details mapping
    ctx.font = '14px Arial';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Electoral Jurisdiction:', 50, 150);
    ctx.fillText('Voting Hardware System:', 50, 185);
    ctx.fillText('Record Date/Time:', 50, 220);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(countryName, 250, 150);
    ctx.fillText(mode.toUpperCase().replace('_', ' '), 250, 185);
    ctx.fillText(new Date().toISOString(), 250, 220);

    // Footer divider
    ctx.strokeStyle = '#2a2f4a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(50, 260);
    ctx.lineTo(550, 260);
    ctx.stroke();

    // Cryptographic SHA Hash at Bottom
    ctx.font = 'bold 11px Courier New';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('SHA-256 SYSTEM SIGNATURE REFERENCE:', 50, 290);
    
    const verificationCode = `CS-${Math.random().toString(36).substr(2, 9).toUpperCase()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    ctx.fillStyle = '#00F2FE';
    ctx.fillText(verificationCode, 50, 315);
    
    // Trigger download
    const link = document.createElement('a');
    link.download = `CivicSphere_${countryName.replace(/\s+/g, '_')}_BallotReceipt.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  // -------------------------------------------------------------
  // RENDER INTERFACES
  // -------------------------------------------------------------

  return (
    <div style={dynamicStyle} className="w-full max-w-[900px] mx-auto p-6 bg-[#121420]/80 border border-brand-border/60 rounded-xl relative flex flex-col min-h-[580px] text-slate-100 font-sans backdrop-blur-xl">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-glow/40"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-brand-glow/40"></div>
      
      {/* Section Meta Bar */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-brand-border/30">
        <div>
          <span className="text-[10px] font-mono text-brand-glow uppercase tracking-widest font-bold">Terminal 01 // Virtual Simulator</span>
          <h3 className="text-xl font-bold font-outfit tracking-wide mt-0.5">{countryName} Polling Booth</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-brand-glow/10 text-brand-glow border border-brand-glow/20 uppercase font-bold" id="region-badge">{countryName}</span>
        </div>
      </div>

      <div className="flex-grow flex flex-col justify-center items-center py-4">
        
        {/* VOTED SUCCESS SCREEN or ACTIVE BALLOT */}
        {voted ? (
          <div className="w-full max-w-[550px] bg-[#0e101a] border border-[#22c55e]/30 rounded-xl p-6 flex flex-col items-center justify-center text-center animate-fade">
            <div className="w-12 h-12 bg-[#22c55e]/10 text-[#22c55e] rounded-full flex items-center justify-center text-2xl mb-4 font-bold shadow-[0_0_15px_rgba(34,197,94,0.2)]">✓</div>
            <h4 className="text-lg font-bold font-outfit text-white mb-2">Ballot Cast Successfully!</h4>
            <p className="text-xs text-slate-400 mb-6 max-w-md leading-relaxed">{statusMsg}</p>

            {/* Live Simulation Tally Chart — reactive via tallies state */}
            <div className="w-full border-t border-brand-border/20 pt-4">
              <h5 className="text-xs font-outfit uppercase tracking-wider text-brand-glow mb-2 flex items-center gap-2">
                📊 Live Simulated Election Results
                <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>LIVE
                </span>
              </h5>
              <p className="text-[10px] text-slate-500 mb-3 font-mono">Based on real election data · Your vote has been counted ↑</p>
              <div className="space-y-3 text-left max-w-md mx-auto">
                {(() => {
                  // Use reactive tallies state — guaranteed fresh after recordVoteInTally
                  const liveTallies = tallies || getSeededTallies();
                  const rawCounts = localParties.map(p => liveTallies[p.id] || 0);
                  const totalVotes = rawCounts.reduce((a, b) => a + b, 0);
                  // Compute percentages with rounding fix
                  let pcts = rawCounts.map(c => totalVotes > 0 ? (c / totalVotes) * 100 : 0);
                  const rounded = pcts.map(p => Math.floor(p));
                  const remainders = pcts.map((p, i) => ({ idx: i, rem: p - rounded[i] }));
                  const deficit = 100 - rounded.reduce((a, b) => a + b, 0);
                  remainders.sort((a, b) => b.rem - a.rem).slice(0, deficit).forEach(r => { rounded[r.idx] += 1; });

                  return localParties.map((p, pIdx) => {
                    const percent = rounded[pIdx];
                    const isUserChoice = votedPartyId === p.id;

                    return (
                      <div key={p.id} className="flex flex-col gap-1">
                        <div className="flex justify-between text-[11px] font-mono">
                          <span className={`flex items-center gap-1.5 ${isUserChoice ? 'text-brand-glow font-bold' : 'text-slate-300'}`}>
                            {p.symbol ? <span>{p.symbol}</span> : <span className="text-slate-500">🗳</span>}
                            <span>{p.name}</span>
                            {isUserChoice && <span className="text-emerald-400 text-[9px] font-bold bg-emerald-500/10 px-1 rounded">YOUR VOTE</span>}
                          </span>
                          <span className={`font-bold tabular-nums ${isUserChoice ? 'text-brand-glow' : 'text-slate-400'}`}>{percent}%</span>
                        </div>
                        {p.candidate && (
                          <div className="text-[9px] text-slate-500 font-mono ml-5 mb-0.5">{p.candidate}</div>
                        )}
                        <div className="w-full h-2 bg-[#1a1d2e] rounded-full overflow-hidden border border-brand-border/20">
                          <div
                            className={`h-full rounded-full transition-all duration-[1500ms] ease-out ${
                              isUserChoice
                                ? 'bg-gradient-to-r from-brand-glow to-brand-accent shadow-[0_0_8px_var(--brand-glow)]'
                                : 'bg-slate-700'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <div className="text-[9px] text-slate-600 font-mono text-right">{(liveTallies[p.id] || 0).toLocaleString()} votes</div>
                      </div>
                    );
                  });
                })()}
              </div>
              <p className="text-[9px] text-slate-600 font-mono mt-3 text-center">Simulation uses real {new Date().getFullYear() - 1}–{new Date().getFullYear()} electoral baselines · Results persist in your browser</p>
            </div>

            <div className="flex gap-3 mt-6 flex-wrap justify-center">
              <button className="px-4 py-2 bg-brand-border/60 hover:bg-brand-border text-white text-xs font-mono rounded transition-all cursor-pointer" onClick={() => setVoted(false)}>
                RESET BOOTH
              </button>
              <button className="px-4 py-2 bg-brand-glow/15 border border-brand-glow/40 hover:bg-brand-glow/25 text-brand-glow text-xs font-mono font-bold rounded transition-all flex items-center gap-1.5 cursor-pointer" onClick={handleDownloadReceipt}>
                📥 DOWNLOAD RECEIPT
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full flex justify-center">
            
            {/* 1. INDIA EVM VVPAT */}
            {mode === 'evm_vvpat' && (
              <div className="w-full max-w-[500px] bg-slate-900 border border-brand-border/80 rounded-lg p-5 flex flex-col gap-4 font-sans relative overflow-hidden">
                {/* VVPAT Printer Window */}
                <div className="h-24 bg-[#0a0a0c] border border-slate-950 rounded relative overflow-hidden flex flex-col justify-end items-center">
                  <div className="absolute top-1 left-2 text-[8px] font-mono text-slate-500">VVPAT MONITOR SLIP</div>
                  <div className="w-[140px] h-[75px] bg-[#1a1c24] border border-slate-800 rounded flex flex-col items-center justify-center relative overflow-hidden">
                    {vvpatSlip ? (
                      <div className={`absolute w-[120px] h-[60px] bg-slate-50 rounded shadow p-1 flex flex-col justify-between text-[7px] text-slate-900 font-bold font-mono border-t-2 border-brand-glow transform transition-all duration-1000 ${vvpatFalling ? 'translate-y-[110%] opacity-0' : 'translate-y-0 opacity-100'}`}>
                        <div className="border-b border-slate-300 pb-0.5 uppercase">CivicSphere India VVPAT</div>
                        <div className="text-center text-xs">{vvpatSlip.name}</div>
                        <div className="text-right text-[8px] text-slate-500">[SYM: {vvpatSlip.symbol}]</div>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-500 font-mono">Printer Idle</span>
                    )}
                  </div>
                </div>

                {/* EVM Ballot Panel */}
                <div className="bg-[#1f233a] border border-brand-border rounded p-4 flex flex-col gap-2 relative">
                  <div className="flex justify-between items-center bg-[#151726] border border-brand-border/60 rounded px-3 py-1 mb-2 text-xs font-mono text-slate-400">
                    <span>SYSTEM BALLOT ACTIVE</span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <span className={`h-2 w-2 rounded-full ${evmSelected ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'}`}></span>
                      LED READOUT
                    </span>
                  </div>

                  {localParties.map((cand, idx) => {
                    return (
                      <div key={cand.id} className="flex items-center justify-between bg-[#151726] border border-brand-border/40 hover:border-brand-border rounded p-2.5 transition-all text-xs">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-slate-500 font-bold">{String(idx+1).padStart(2, '0')}</span>
                          <div className="font-semibold text-slate-200 font-sans">{cand.name}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 text-center font-mono font-bold bg-[#1e223b] text-slate-400 rounded px-1.5 py-0.5 border border-brand-border/40">{cand.symbol || '🗳️'}</div>
                          <button 
                            disabled={evmSelected !== null}
                            onClick={() => handleEvmClick(cand.id, cand.name, cand.symbol || '🗳️')}
                            className="w-9 h-6 bg-[#0051a8] hover:bg-brand-glow/85 border border-[#00f2fe]/40 rounded flex items-center justify-center transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] disabled:opacity-50"
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-300"></span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. USA BUBBLE SHEET SCANNER */}
            {mode === 'us_bubble' && (
              <div className="w-full max-w-[460px] bg-[#121420] border border-brand-border/80 rounded-lg p-5 font-sans flex flex-col gap-4 relative overflow-hidden">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center border-b border-brand-border/40 pb-2">STATE GENERAL ELECTION OFFICIAL BALLOT</div>
                
                <div className="relative bg-slate-900 border border-brand-border/40 rounded p-4 flex flex-col gap-4 overflow-hidden">
                  {/* Laser sweeping line */}
                  {scanning && <div className="absolute left-0 right-0 h-0.5 bg-red-500 shadow-[0_0_8px_#ef4444] pointer-events-none z-10 laser-line"></div>}
                  
                  <div className="text-xs text-slate-400 font-mono italic">Instructions: Select one bubble to fill the optical mark targets.</div>
                  
                  <div className="flex flex-col gap-3">
                    {localParties.map(p => (
                      <label key={p.id} className="flex items-center gap-3 bg-[#181a29] border border-brand-border/30 hover:border-brand-glow/40 p-3 rounded cursor-pointer transition-all">
                        <input 
                          type="radio" 
                          name="president" 
                          value={p.id}
                          checked={usPresidentSelection === p.id}
                          onChange={(e) => setUsPresidentSelection(e.target.value)}
                          className="sr-only peer"
                        />
                        <div className="w-5 h-5 rounded-full border border-brand-border/80 flex items-center justify-center peer-checked:bg-brand-glow peer-checked:border-brand-glow transition-all">
                          <div className="w-2.5 h-2.5 rounded-full bg-slate-950"></div>
                        </div>
                        <div className="flex flex-col">
                          <span class="text-xs font-semibold text-slate-200">{p.name}</span>
                          <span class="text-[10px] text-slate-500">{p.candidate || 'National Candidate'}</span>
                        </div>
                      </label>
                    ))}

                    <label className="flex items-center gap-3 bg-[#181a29] border border-brand-border/30 hover:border-brand-glow/40 p-3 rounded cursor-pointer transition-all">
                      <input 
                        type="radio" 
                        name="president" 
                        value="writein"
                        checked={usPresidentSelection === 'writein'}
                        onChange={(e) => setUsPresidentSelection(e.target.value)}
                        className="sr-only peer"
                      />
                      <div className="w-5 h-5 rounded-full border border-brand-border/80 flex items-center justify-center peer-checked:bg-brand-glow peer-checked:border-brand-glow transition-all">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-950"></div>
                      </div>
                      <div className="flex flex-col flex-grow">
                        <span class="text-xs font-semibold text-slate-200">Write-in candidate</span>
                        <input 
                          type="text" 
                          placeholder={t.writeInPlaceholder} 
                          value={usWriteIn}
                          onChange={(e) => {
                            setUsPresidentSelection('writein');
                            setUsWriteIn(e.target.value);
                          }}
                          className="w-full bg-slate-950 border border-brand-border rounded text-xs px-2 py-1 mt-1 text-slate-100 focus:outline-none focus:border-brand-glow"
                        />
                      </div>
                    </label>
                  </div>
                </div>
                
                <button 
                  disabled={scanning}
                  onClick={handleUsScan}
                  className="w-full bg-[#1b1e36] hover:bg-brand-glow/20 border border-brand-glow/30 hover:border-brand-glow text-slate-200 py-3 rounded text-xs font-mono font-bold tracking-wider transition-all uppercase cursor-pointer"
                >
                  {scanning ? 'SCANNING BALLOT...' : 'CAST BALLOT'}
                </button>
              </div>
            )}

            {/* 3. STANDARD PAPER BALLOT (UK, Canada, South Africa, South Korea, Mexico, etc.) */}
            {mode === 'fptp_paper' && (
              <div className="w-full max-w-[460px] bg-slate-900 border border-brand-border/80 rounded-lg p-5 font-sans flex flex-col gap-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center border-b border-brand-border/30 pb-2">{countryName} Ballot Paper</div>
                <div class="text-xs text-slate-400 font-mono italic">Instructions: Click a party row to mark your ballot with an 'X' symbol.</div>
                
                <div className="flex flex-col gap-2.5">
                  {localParties.map(p => (
                    <div 
                      key={p.id} 
                      className={`flex items-center justify-between border p-3 rounded cursor-pointer transition-all ${paperSelect === p.id ? 'border-brand-glow bg-brand-glow/5' : 'border-brand-border/40 bg-[#121420] hover:border-brand-border'}`}
                      onClick={() => setPaperSelect(p.id)}
                    >
                      <div className="flex flex-col">
                        <strong className="text-xs font-semibold text-slate-200">{p.name}</strong>
                        {p.candidate && <span className="text-[10px] text-slate-500">Representative: {p.candidate}</span>}
                      </div>
                      <div className="w-8 h-8 border border-brand-border/80 flex items-center justify-center font-bold text-brand-glow text-lg bg-[#0e101a] rounded">
                        {paperSelect === p.id ? 'X' : ''}
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  disabled={folding}
                  onClick={handleFoldDrop}
                  className="w-full bg-[#1b1e36] hover:bg-brand-glow/20 border border-brand-glow/30 hover:border-brand-glow text-slate-200 py-3 rounded text-xs font-mono font-bold tracking-wider transition-all uppercase cursor-pointer"
                >
                  {folding ? 'FOLDING BALLOT...' : 'CAST PAPER BALLOT'}
                </button>
              </div>
            )}

            {/* 4. AUSTRALIA PREFERENTIAL BALLOT */}
            {mode === 'au_preferential' && (
              <div className="w-full max-w-[480px] bg-slate-900 border border-brand-border/80 rounded-lg p-5 font-sans text-xs flex flex-col gap-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center border-b border-brand-border/30 pb-2">HOUSE OF REPRESENTATIVES PREFERENTIAL CARD</div>
                <div class="text-xs text-slate-400 font-mono italic">Instructions: Assign numbers 1 to 4 to indicate candidate preferences. All must be ranked.</div>
                
                <div className="flex flex-col gap-2">
                  {localParties.map((c, idx) => {
                    const idKey = `candidate${String.fromCharCode(65 + idx)}`; // candidateA, B, C, D
                    return (
                      <div key={c.id} className="flex items-center gap-3 bg-[#131627] border border-brand-border/40 p-3 rounded">
                        <select 
                          value={ranks[idKey]} 
                          onChange={(e) => handleRankChange(idKey, e.target.value)}
                          className="bg-[#0b0d14] border border-brand-border text-brand-glow text-xs font-mono font-bold rounded p-1.5 focus:outline-none w-12 cursor-pointer text-center"
                        >
                          <option value=""></option>
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                        </select>
                        <div className="flex-grow">
                          <span className="text-slate-200 font-semibold text-xs">{c.name}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button 
                  onClick={handleAuSubmit}
                  className="w-full bg-[#1b1e36] hover:bg-brand-glow/20 border border-brand-glow/30 hover:border-brand-glow text-slate-200 py-3 rounded text-xs font-mono font-bold tracking-wider transition-all uppercase cursor-pointer"
                >
                  VALIDATE & SUBMIT PREFERENCES
                </button>
              </div>
            )}

            {/* 5. FRANCE / ARGENTINA ENVELOPE METHOD */}
            {mode === 'fr_envelope' && (
              <div className="w-full max-w-[500px] bg-[#121420] border border-brand-border/80 rounded-lg p-5 font-sans text-xs flex flex-col gap-4 items-center">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center border-b border-brand-border/30 pb-2 w-full">PROCEED TO THE BALLOT BOX // ISOLOIR</div>
                
                <div className="w-full flex justify-around items-center my-2 gap-4">
                  {/* Bulletins list */}
                  <div className="flex flex-col gap-2 w-1/2">
                    <span className="text-[10px] text-slate-400 font-mono uppercase font-bold">1. Select Candidate Slip</span>
                    {localParties.map(b => (
                      <div 
                        key={b.id}
                        onClick={() => {
                          setSelectedBulletin(b);
                          setBulletinInEnvelope(false);
                        }}
                        className={`bg-[#1d2138] border p-2 rounded cursor-pointer font-medium text-[10px] select-none shadow transition-all ${selectedBulletin?.id === b.id ? 'border-brand-glow bg-brand-glow/10 text-brand-glow' : 'border-brand-border/60 hover:border-brand-glow text-slate-200'}`}
                      >
                        📄 {b.name}
                      </div>
                    ))}
                  </div>

                  {/* Envelope slot & Box area */}
                  <div className="w-1/2 flex flex-col gap-4 items-center">
                    <span className="text-[10px] text-slate-400 font-mono uppercase font-bold text-center">2. Assemble & Cast</span>
                    
                    {/* Envelope */}
                    <div 
                      onClick={() => {
                        if (selectedBulletin && !bulletinInEnvelope) {
                          setBulletinInEnvelope(true);
                        }
                      }}
                      className={`w-[120px] h-[75px] rounded shadow-md flex items-center justify-center font-bold text-slate-900 border-2 relative select-none cursor-pointer transition-all ${bulletinInEnvelope ? 'bg-[#dca44e] border-amber-900' : 'bg-[#dfac5c] border-dashed border-slate-700'}`}
                    >
                      <span className="text-[8px] uppercase tracking-wide">{bulletinInEnvelope ? 'SEALED BALLOT' : 'Empty Envelope'}</span>
                    </div>

                    {/* Ballot Box */}
                    <div className="w-[140px] h-[90px] bg-sky-200/10 border-2 border-brand-glow/40 rounded flex flex-col items-center justify-center relative shadow-lg">
                      <div className="w-20 h-1.5 bg-[#0a0a0c] border border-brand-border rounded absolute -top-1"></div>
                      <span className="text-[9px] text-brand-glow/70 font-mono uppercase font-bold tracking-wider">URNÉ GLASS BOX</span>
                      {bulletinInEnvelope ? (
                        <button 
                          disabled={envelopeDropped}
                          onClick={handleEnvelopeDrop}
                          className="mt-2 px-2 py-1 bg-brand-glow/20 border border-brand-glow/40 text-brand-glow text-[9px] font-bold rounded cursor-pointer"
                        >
                          {envelopeDropped ? 'CASTING...' : 'DROP ENVELOPE'}
                        </button>
                      ) : (
                        <span className="text-[8px] text-slate-500 italic mt-1 text-center">Seal envelope first</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. BRAZIL URNA ELETRÔNICA */}
            {mode === 'br_urna' && (
              <div className="w-full max-w-[620px] bg-slate-900 border border-brand-border/80 rounded-lg overflow-hidden flex flex-col md:flex-row gap-4 p-4 font-mono text-xs text-slate-100">
                {/* Left: Urna Screen */}
                <div className="flex-grow md:w-3/5 bg-[#0e101a] border border-slate-950 rounded p-4 text-slate-300 flex flex-col justify-between min-h-[260px] relative">
                  <div>
                    <div className="text-[10px] text-slate-500 mb-2">JUSTIÇA ELEITORAL</div>
                    {urnaDigits === 'BRANCO' ? (
                      <div className="text-center text-sm font-bold text-slate-100 my-10 uppercase tracking-widest animate-pulse">VOTO EM BRANCO</div>
                    ) : (
                      <div>
                        <div className="text-xs font-bold text-slate-100 uppercase">Presidente</div>
                        <div className="flex items-center gap-2 my-4">
                          <span className="text-slate-400">Número:</span>
                          <div className="flex gap-1">
                            {[0, 1].map(i => {
                              const digit = urnaDigits[i] || "";
                              return <span key={i} className="inline-block w-6 h-8 border border-brand-border text-center leading-8 font-bold text-lg bg-[#141626] text-white rounded">{digit}</span>;
                            })}
                          </div>
                        </div>

                        {urnaCandidate && (
                          <div className="text-xs text-slate-200 mt-2 font-bold font-sans">
                            <div>Nome: {urnaCandidate.name}</div>
                            <div className="text-xs text-slate-400 font-sans mt-0.5">Partido: {urnaCandidate.party || 'N/A'}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-brand-border/20 pt-2 text-[9px] text-slate-500 flex justify-between">
                    <span>CONFIRMA: Verde</span>
                    <span>CORRIGE: Laranja</span>
                  </div>
                </div>

                {/* Right: Urna Keypad */}
                <div className="md:w-2/5 bg-[#202334] rounded border border-brand-border p-3 flex flex-col gap-3 justify-center select-none shadow-md">
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", ""].map((k, idx) => {
                      if (k === "") return <div key={idx} className="visibility-hidden pointer-events-none"></div>;
                      return (
                        <button 
                          key={k} 
                          onClick={() => handleUrnaKey(k)}
                          className="w-full py-3 bg-[#131521] hover:bg-[#181a29] border border-brand-border/80 active:bg-brand-border/30 text-white rounded-md font-bold text-lg transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] cursor-pointer"
                        >
                          {k}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 text-[8px] font-sans font-bold uppercase tracking-tighter mt-1">
                    <button className="py-3 bg-white text-slate-900 border border-slate-300 hover:bg-slate-200 rounded transition-all cursor-pointer font-bold" onClick={() => handleUrnaKey('BRANCO')}>
                      BRANCO
                    </button>
                    <button className="py-3 bg-amber-600 text-white hover:bg-amber-700 rounded transition-all cursor-pointer font-bold" onClick={() => handleUrnaKey('CORRIGE')}>
                      CORRIGE
                    </button>
                    <button className="py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] cursor-pointer text-[9px]" onClick={() => handleUrnaKey('CONFIRMA')}>
                      CONFIRMA
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 7. GERMANY / NEW ZEALAND / JAPAN / ITALY DUAL MMP BALLOT */}
            {mode === 'mmp_dual' && (
              <div className="w-full max-w-[550px] bg-slate-900 border border-brand-border/80 rounded-lg p-4 font-sans text-xs flex flex-col gap-4">
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center border-b border-brand-border/30 pb-2">PARLAMENTARY BALLOT // BUNDESTAGSWAHL</div>
                
                <div className="grid grid-cols-2 gap-4">
                  {/* Column 1: Local MP */}
                  <div className="bg-[#131627] border border-brand-border/40 rounded p-3">
                    <h4 className="font-bold text-center text-slate-200 mb-2 border-b border-brand-border/20 pb-1 uppercase font-outfit text-[10px] tracking-wider">Erststimme<br/><span className="text-[9px] text-slate-500 font-mono lowercase">local constituency</span></h4>
                    <div className="flex flex-col gap-2">
                      {localParties.map(c => (
                        <label key={c.id} className="flex items-center gap-2 bg-[#1b1e36]/40 p-2 rounded border border-brand-border/20 cursor-pointer hover:border-brand-border">
                          <input 
                            type="radio" 
                            name="mmp_local" 
                            checked={mmpConst === c.id}
                            onChange={() => setMmpConst(c.id)}
                            className="accent-brand-glow cursor-pointer"
                          />
                          <span className="text-[10px] text-slate-300 font-medium">{c.candidate || `${c.name} Rep`}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Party List */}
                  <div className="bg-[#131627] border border-brand-border/40 rounded p-3">
                    <h4 className="font-bold text-center text-slate-200 mb-2 border-b border-brand-border/20 pb-1 uppercase font-outfit text-[10px] tracking-wider">Zweitstimme<br/><span class="text-[9px] text-slate-500 font-mono lowercase">party list ratio</span></h4>
                    <div className="flex flex-col gap-2">
                      {localParties.map(p => (
                        <label key={p.id} className="flex items-center gap-2 bg-[#1b1e36]/40 p-2 rounded border border-brand-border/20 cursor-pointer hover:border-brand-border">
                          <input 
                            type="radio" 
                            name="mmp_party" 
                            checked={mmpParty === p.id}
                            onChange={() => setMmpParty(p.id)}
                            className="accent-brand-glow cursor-pointer"
                          />
                          <span className="text-[10px] text-slate-300 font-medium">{p.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleMmpSubmit}
                  className="w-full bg-[#1b1e36] hover:bg-brand-glow/20 border border-brand-glow/30 hover:border-brand-glow text-slate-200 py-3 rounded text-xs font-mono font-bold tracking-wider transition-all uppercase cursor-pointer"
                >
                  Cast MMP Votes (Erststimme + Zweitstimme)
                </button>
              </div>
            )}

          </div>
        )}

      </div>


    </div>
  );
}

