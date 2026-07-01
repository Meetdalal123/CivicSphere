import fs from 'fs';

const filePath = 'e:/PromptWar/Challenge-3/src/data/electionData.js';
let content = fs.readFileSync(filePath, 'utf8');

const langMap = {
  kr: { code: 'ko', name: '한국어' },
  it: { code: 'it', name: 'Italiano' },
  mx: { code: 'es', name: 'Español' },
  ar: { code: 'es', name: 'Español' },
  id: { code: 'id', name: 'Bahasa Indonesia' },
  za: { code: 'af', name: 'Afrikaans' },
  es: { code: 'es', name: 'Español' },
  pt: { code: 'pt', name: 'Português' },
  nl: { code: 'nl', name: 'Nederlands' },
  be: { code: 'fr', name: 'Français' },
  se: { code: 'sv', name: 'Svenska' },
  no: { code: 'no', name: 'Norsk' },
  dk: { code: 'da', name: 'Dansk' },
  fi: { code: 'fi', name: 'Suomi' },
  ch: { code: 'de', name: 'Deutsch' },
  at: { code: 'de', name: 'Deutsch' },
  ie: { code: 'ga', name: 'Gaeilge' },
  pl: { code: 'pl', name: 'Polski' },
  cz: { code: 'cs', name: 'Čeština' },
  gr: { code: 'el', name: 'Ελληνικά' },
  ro: { code: 'ro', name: 'Română' },
  bg: { code: 'bg', name: 'Български' },
  hu: { code: 'hu', name: 'Magyar' },
  hr: { code: 'hr', name: 'Hrvatski' },
  rs: { code: 'sr', name: 'Српски' },
  sk: { code: 'sk', name: 'Slovenčina' },
  si: { code: 'sl', name: 'Slovenščina' },
  lt: { code: 'lt', name: 'Lietuvių' },
  lv: { code: 'lv', name: 'Latviešu' },
  ee: { code: 'et', name: 'Eesti' },
  co: { code: 'es', name: 'Español' },
  cl: { code: 'es', name: 'Español' },
  pe: { code: 'es', name: 'Español' },
  uy: { code: 'es', name: 'Español' },
  cr: { code: 'es', name: 'Español' },
  pa: { code: 'es', name: 'Español' },
  gh: { code: 'ak', name: 'Akan' },
  ng: { code: 'ha', name: 'Hausa' },
  ke: { code: 'sw', name: 'Kiswahili' },
  sn: { code: 'fr', name: 'Français' },
  bw: { code: 'tn', name: 'Setswana' },
  mu: { code: 'fr', name: 'Français' },
  il: { code: 'he', name: 'עברית' },
  ph: { code: 'tl', name: 'Tagalog' },
  my: { code: 'ms', name: 'Bahasa Melayu' },
  sg: { code: 'zh-CN', name: '中文' },
  tw: { code: 'zh-TW', name: '繁體中文' },
  mn: { code: 'mn', name: 'Монгол' },
  cy: { code: 'el', name: 'Ελληνικά' }
};

const tMap = {
  es: { hero: 'Explora los procesos democráticos de esta nación.', t0: 'Registro de votantes', d0: 'Los ciudadanos elegibles se registran para votar con la autoridad electoral nacional.', t1: 'Período de campaña', d1: 'Los candidatos hacen campaña en todo el país para asegurar el apoyo de los votantes.', t2: 'Día de las elecciones', d2: 'Los votantes depositan sus votos en los colegios electorales designados.', t3: 'Resultados e investidura', d3: 'Se cuentan los votos y los candidatos ganadores asumen el cargo.', q0: '¿Es obligatorio votar?', a0: 'En la mayoría de las democracias estándar, votar se considera un deber cívico pero no es estrictamente obligatorio.', q1: '¿Quién organiza las elecciones?', a1: 'Las elecciones son gestionadas por una comisión electoral nacional independiente.', q2: '¿Cómo se emiten los votos?', a2: 'Los votos se emiten típicamente utilizando papeletas de papel seguras o máquinas de votación electrónica.' },
  fr: { hero: 'Explorez les processus démocratiques de cette nation.', t0: 'Inscription sur les listes électorales', d0: 'Les citoyens éligibles s\'inscrivent pour voter auprès de l\'autorité électorale nationale.', t1: 'Période de campagne', d1: 'Les candidats font campagne à travers le pays pour obtenir le soutien des électeurs.', t2: 'Jour des élections', d2: 'Les électeurs déposent leurs bulletins de vote dans les bureaux de vote désignés.', t3: 'Résultats et investiture', d3: 'Les votes sont comptés et les candidats gagnants prennent leurs fonctions.', q0: 'Le vote est-il obligatoire ?', a0: 'Dans la plupart des démocraties standard, le vote est considéré comme un devoir civique mais n\'est pas strictement obligatoire.', q1: 'Qui organise les élections ?', a1: 'Les élections sont gérées par une commission électorale nationale indépendante.', q2: 'Comment les votes sont-ils exprimés ?', a2: 'Les votes sont généralement exprimés à l\'aide de bulletins en papier sécurisés ou de machines de vote électronique.' },
  de: { hero: 'Entdecken Sie die demokratischen Prozesse dieser Nation.', t0: 'Wählerregistrierung', d0: 'Wahlberechtigte Bürger registrieren sich bei der nationalen Wahlbehörde.', t1: 'Wahlkampfphase', d1: 'Kandidaten führen landesweit Wahlkampf, um die Unterstützung der Wähler zu sichern.', t2: 'Wahltag', d2: 'Die Wähler geben ihre Stimmen in ausgewiesenen Wahllokalen ab.', t3: 'Ergebnisse und Amtseinführung', d3: 'Die Stimmen werden ausgezählt und die siegreichen Kandidaten treten ihr Amt an.', q0: 'Ist das Wählen obligatorisch?', a0: 'In den meisten Standarddemokratien wird Wählen als Bürgerpflicht angesehen, ist aber nicht streng obligatorisch.', q1: 'Wer organisiert die Wahlen?', a1: 'Die Wahlen werden von einer unabhängigen nationalen Wahlkommission geleitet.', q2: 'Wie werden die Stimmen abgegeben?', a2: 'Die Stimmen werden normalerweise mit sicheren Papierstimmzetteln oder elektronischen Wahlmaschinen abgegeben.' },
  ko: { hero: '이 국가의 민주적 절차를 탐구하세요.', t0: '유권자 등록', d0: '자격이 있는 시민은 국가 선거 관리 기관에 유권자 등록을 합니다.', t1: '선거 운동 기간', d1: '후보자들은 유권자의 지지를 확보하기 위해 전국적으로 선거 운동을 벌입니다.', t2: '선거일', d2: '유권자들은 지정된 투표소에서 투표를 합니다.', t3: '결과 및 취임', d3: '투표가 집계되고 당선된 후보자가 취임합니다.', q0: '투표는 의무인가요?', a0: '대부분의 표준 민주주의 국가에서 투표는 시민의 의무로 간주되지만 엄격하게 의무적인 것은 아닙니다.', q1: '선거는 누가 주관하나요?', a1: '선거는 독립적인 국가 선거 위원회에서 관리합니다.', q2: '투표는 어떻게 이루어지나요?', a2: '투표는 일반적으로 안전한 종이 투표용지나 전자 투표기를 사용하여 이루어집니다.' },
  pt: { hero: 'Explore os processos democráticos desta nação.', t0: 'Registro de eleitores', d0: 'Cidadãos elegíveis se registram para votar na autoridade eleitoral nacional.', t1: 'Período de campanha', d1: 'Candidatos fazem campanha por todo o país para garantir o apoio dos eleitores.', t2: 'Dia da Eleição', d2: 'Os eleitores depositam seus votos nas seções eleitorais designadas.', t3: 'Resultados e Posse', d3: 'Os votos são contados e os candidatos vencedores assumem o cargo.', q0: 'O voto é obrigatório?', a0: 'Na maioria das democracias padrão, o voto é considerado um dever cívico, mas não é estritamente obrigatório.', q1: 'Quem organiza as eleições?', a1: 'As eleições são administradas por uma comissão eleitoral nacional independente.', q2: 'Como os votos são depositados?', a2: 'Os votos são geralmente depositados usando cédulas de papel seguras ou urnas eletrônicas.' },
  'zh-CN': { hero: '探索这个国家的民主进程。', t0: '选民登记', d0: '符合条件的公民在国家选举机构进行选民登记。', t1: '竞选期', d1: '候选人在全国范围内开展竞选活动以争取选民的支持。', t2: '选举日', d2: '选民在指定的投票站进行投票。', t3: '结果与就职', d3: '计票结束，获胜的候选人就职。', q0: '投票是强制性的吗？', a0: '在大多数标准的民主国家中，投票被视为一种公民义务，但并非严格的强制性要求。', q1: '谁组织选举？', a1: '选举由一个独立的国家选举委员会管理。', q2: '如何进行投票？', a2: '通常使用安全的纸质选票或电子投票机进行投票。' },
  it: { hero: 'Esplora i processi democratici di questa nazione.', t0: 'Registrazione degli elettori', d0: 'I cittadini aventi diritto si registrano per votare presso l\'autorità elettorale nazionale.', t1: 'Periodo di campagna elettorale', d1: 'I candidati fanno campagna in tutto il paese per assicurarsi il sostegno degli elettori.', t2: 'Giorno delle elezioni', d2: 'Gli elettori esprimono il loro voto nei seggi elettorali designati.', t3: 'Risultati e insediamento', d3: 'I voti vengono contati e i candidati vincenti entrano in carica.', q0: 'Il voto è obbligatorio?', a0: 'Nella maggior parte delle democrazie standard, il voto è considerato un dovere civico ma non è strettamente obbligatorio.', q1: 'Chi organizza le elezioni?', a1: 'Le elezioni sono gestite da una commissione elettorale nazionale indipendente.', q2: 'Come si vota?', a2: 'I voti vengono generalmente espressi utilizzando schede cartacee sicure o macchine per il voto elettronico.' }
};

const fallback = { hero: 'Explore the democratic processes of this nation.', t0: 'Voter Registration', d0: 'Eligible citizens register to vote with the national electoral authority.', t1: 'Campaign Period', d1: 'Candidates campaign across the country to secure voter support.', t2: 'Election Day', d2: 'Voters cast their ballots at designated polling stations.', t3: 'Results & Inauguration', d3: 'Votes are counted and the winning candidates take office.', q0: 'Is voting compulsory?', a0: 'In most standard democracies, voting is considered a civic duty but is not strictly compulsory.', q1: 'Who organizes the elections?', a1: 'Elections are managed by an independent national electoral commission.', q2: 'How are votes cast?', a2: 'Votes are typically cast using secure paper ballots or electronic voting machines.' };

const regex = /  (\w+): \{\n    isHot: (true|false),\n    id: "([a-z]{2})",\n(?:[\s\S]*?faqs: \[([\s\S]*?)\]\n  \},?\n)/g;

let replaced = content.replace(regex, (match, name, isHot, id, faqsInner) => {
  if (['India','USA','UK','Canada','Australia','France','Germany','Japan','Brazil'].includes(name)) return match;
  if (match.includes("translations: {")) return match; // Already injected
  
  const mapping = langMap[id];
  if (!mapping) return match;
  
  const lCode = mapping.code;
  const lName = mapping.name;
  
  let dict = tMap[lCode];
  if (!dict) {
    if (lCode.startsWith('zh')) dict = tMap['zh-CN'];
    else dict = fallback;
  }
  
  const transBlock = `    translations: {\n      "${lCode}": {\n        name: "${lName}",\n        heroSubtitle: "${dict.hero}",\n        timeline: [\n          { phase: "Phase 01", title: "${dict.t0}", description: "${dict.d0}" },\n          { phase: "Phase 02", title: "${dict.t1}", description: "${dict.d1}" },\n          { phase: "Phase 03", title: "${dict.t2}", description: "${dict.d2}" },\n          { phase: "Phase 04", title: "${dict.t3}", description: "${dict.d3}" }\n        ],\n        faqs: [\n          { q: "${dict.q0}", a: "${dict.a0}" },\n          { q: "${dict.q1}", a: "${dict.a1}" },\n          { q: "${dict.q2}", a: "${dict.a2}" }\n        ]\n      }\n    },\n`;
  
  return match.replace(/\n    timeline:/, '\n' + transBlock + '    timeline:');
});

fs.writeFileSync(filePath, replaced);
console.log('SUCCESS: Mass Injection Completed.');
