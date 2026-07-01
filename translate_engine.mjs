import fs from 'fs';
import { electionData } from './src/data/electionData.js';

// Language mapping: country ID -> target language code and native name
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

// Exclude countries that naturally use English primarily or already have translations
const exclude = ['us', 'gb', 'ca', 'au', 'nz', 'jm', 'in', 'fr', 'de', 'jp', 'br'];

async function translateText(text, targetLang) {
  if (!text) return text;
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();
    return data[0].map(s => s[0]).join('');
  } catch (e) {
    console.error(`Translation failed for: ${text}`, e.message);
    return text;
  }
}

async function run() {
  console.log("Starting translation engine...");
  
  for (const [key, country] of Object.entries(electionData)) {
    if (exclude.includes(country.id.toLowerCase())) continue;
    
    // If it already has translations, skip it (unless we want to overwrite)
    if (country.translations && Object.keys(country.translations).length > 0) continue;
    
    const mapping = langMap[country.id.toLowerCase()];
    if (!mapping) {
      console.log(`Skipping ${country.name} - no mapping found.`);
      continue;
    }
    
    console.log(`Translating ${country.name} to ${mapping.name} (${mapping.code})...`);
    
    // Translate Subtitle
    const transSubtitle = await translateText(country.heroSubtitle, mapping.code);
    
    // Translate Timeline
    const transTimeline = [];
    for (const phase of country.timeline) {
      transTimeline.push({
        phase: phase.phase, // phase number stays same
        title: await translateText(phase.title, mapping.code),
        description: await translateText(phase.description, mapping.code)
      });
    }
    
    // Translate FAQs
    const transFaqs = [];
    for (const faq of country.faqs) {
      transFaqs.push({
        q: await translateText(faq.q, mapping.code),
        a: await translateText(faq.a, mapping.code)
      });
    }
    
    // Build translations object
    country.translations = {
      [mapping.code]: {
        name: mapping.name,
        heroSubtitle: transSubtitle,
        timeline: transTimeline,
        faqs: transFaqs
      }
    };
    
    // Slight delay to avoid rate limits
    await new Promise(r => setTimeout(r, 200));
  }
  
  console.log("Translations complete! Writing to file...");
  
  // Re-serialize the file
  const fileContent = `export const electionData = ${JSON.stringify(electionData, null, 2)};\n`;
  fs.writeFileSync('./src/data/electionData.js', fileContent);
  console.log("Successfully overwrote electionData.js with translated data!");
}

run();
