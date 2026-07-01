import fs from 'fs';

const boilerplate = {
  badge: "⚪ Standard Democracy",
  hoverGradient: "linear-gradient(90deg, #333333, #888888, #CCCCCC)",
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
};

const newCountries = [
  { id: "es", name: "Spain", lat: 40.4637, lng: -3.7492 },
  { id: "pt", name: "Portugal", lat: 39.3999, lng: -8.2245 },
  { id: "nl", name: "Netherlands", lat: 52.1326, lng: 5.2913 },
  { id: "be", name: "Belgium", lat: 50.5039, lng: 4.4699 },
  { id: "se", name: "Sweden", lat: 60.1282, lng: 18.6435 },
  { id: "no", name: "Norway", lat: 60.472, lng: 8.4689 },
  { id: "dk", name: "Denmark", lat: 56.2639, lng: 9.5018 },
  { id: "fi", name: "Finland", lat: 61.9241, lng: 25.7482 },
  { id: "ch", name: "Switzerland", lat: 46.8182, lng: 8.2275 },
  { id: "at", name: "Austria", lat: 47.5162, lng: 14.5501 },
  { id: "ie", name: "Ireland", lat: 53.4129, lng: -8.2439 },
  { id: "pl", name: "Poland", lat: 51.9194, lng: 19.1451 },
  { id: "cz", name: "Czechia", lat: 49.8175, lng: 15.473 },
  { id: "gr", name: "Greece", lat: 39.0742, lng: 21.8243 },
  { id: "ro", name: "Romania", lat: 45.9432, lng: 24.9668 },
  { id: "bg", name: "Bulgaria", lat: 42.7339, lng: 25.4858 },
  { id: "hu", name: "Hungary", lat: 47.1625, lng: 19.5033 },
  { id: "hr", name: "Croatia", lat: 45.1, lng: 15.2 },
  { id: "rs", name: "Serbia", lat: 44.0165, lng: 21.0059 },
  { id: "sk", name: "Slovakia", lat: 48.669, lng: 19.699 },
  { id: "si", name: "Slovenia", lat: 46.1512, lng: 14.9955 },
  { id: "lt", name: "Lithuania", lat: 55.1694, lng: 23.8813 },
  { id: "lv", name: "Latvia", lat: 56.8796, lng: 24.6032 },
  { id: "ee", name: "Estonia", lat: 58.5953, lng: 25.0136 },
  { id: "co", name: "Colombia", lat: 4.5709, lng: -74.2973 },
  { id: "cl", name: "Chile", lat: -35.6751, lng: -71.543 },
  { id: "pe", name: "Peru", lat: -9.19, lng: -75.0152 },
  { id: "uy", name: "Uruguay", lat: -32.5228, lng: -55.7658 },
  { id: "cr", name: "Costa Rica", lat: 9.7489, lng: -83.7534 },
  { id: "pa", name: "Panama", lat: 8.538, lng: -80.7821 },
  { id: "jm", name: "Jamaica", lat: 18.1096, lng: -77.2975 },
  { id: "gh", name: "Ghana", lat: 7.9465, lng: -1.0232 },
  { id: "ng", name: "Nigeria", lat: 9.082, lng: 8.6753 },
  { id: "ke", name: "Kenya", lat: -0.0236, lng: 37.9062 },
  { id: "sn", name: "Senegal", lat: 14.4974, lng: -14.4524 },
  { id: "bw", name: "Botswana", lat: -22.3285, lng: 24.6849 },
  { id: "mu", name: "Mauritius", lat: -20.3484, lng: 57.5522 },
  { id: "il", name: "Israel", lat: 31.0461, lng: 34.8516 },
  { id: "ph", name: "Philippines", lat: 12.8797, lng: 121.774 },
  { id: "my", name: "Malaysia", lat: 4.2105, lng: 101.9758 },
  { id: "sg", name: "Singapore", lat: 1.3521, lng: 103.8198 },
  { id: "tw", name: "Taiwan", lat: 23.6978, lng: 120.9605 },
  { id: "mn", name: "Mongolia", lat: 46.8625, lng: 103.8467 },
  { id: "cy", name: "Cyprus", lat: 35.1264, lng: 33.4299 }
];

const filePath = 'e:/PromptWar/Challenge-3/src/data/electionData.js';
let content = fs.readFileSync(filePath, 'utf8');

// Insert isHot: true into existing countries safely
const existingKeys = [
  "India", "USA", "UK", "Canada", "Australia", "France", "Germany", "Japan", 
  "Brazil", "South_Africa", "South_Korea", "New_Zealand", "Italy", "Mexico", 
  "Argentina", "Indonesia"
];

existingKeys.forEach(key => {
  if (!content.includes(`${key}: {\n    isHot:`)) {
    content = content.replace(`${key}: {\n    id:`, `${key}: {\n    isHot: true,\n    id:`);
  }
});

let appendStr = "";
newCountries.forEach(c => {
  appendStr += `  ${c.name.replace(/\s+/g, '_')}: {
    isHot: false,
    id: "${c.id}",
    name: "${c.name}",
    lat: ${c.lat}, lng: ${c.lng},
    flag: "🌐",
    badge: "${boilerplate.badge}",
    hoverGradient: "${boilerplate.hoverGradient}",
    heroSubtitle: "${boilerplate.heroSubtitle}",
    timeline: ${JSON.stringify(boilerplate.timeline, null, 6)},
    faqs: ${JSON.stringify(boilerplate.faqs, null, 6)}
  },\n`;
});

// VERY SAFE REPLACEMENT OF THE END OF THE FILE
// We know the file currently ends exactly like this:
//     ]
//   }
// };
const targetString = '    ]\n  }\n};';
const replacementString = '    ]\n  },\n' + appendStr.trim().replace(/,\s*$/, '') + '\n};';

if (content.includes(targetString)) {
  content = content.replace(targetString, replacementString);
  fs.writeFileSync(filePath, content);
  console.log("SUCCESSFULLY APPENDED!");
} else {
  console.log("COULD NOT FIND TARGET END STRING!");
}
