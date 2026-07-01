# 🗳️ CivicSphere: Global Election Portal & Interactive Ballot Simulator

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B736FF?style=for-the-badge&logo=vite&logoColor=FFD62B)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)

**CivicSphere** is an immersive, premium educational portal built to demystify global democratic systems. Users can explore the electoral pipelines of over **189 countries** in native languages, interact with virtual polling stations, inspect historical election seat tallies, and obtain official participation receipts.

Designed with a high-end, responsive, glassmorphic **"Midnight Aurora"** aesthetic to serve as a flagship addition to your developer portfolio and LinkedIn profile.

---

## 🚀 Key Features

*   **🌍 Multi-Language Native Tongue Mode**: Complete interface localization for countries like France, Japan, Germany, and Brazil. Translates the entire context dynamically, ensuring full accessibility.
*   **🗳️ 1-Click Interactive Polling Booths**: Custom-engineered voting systems matching specific national guidelines:
    *   **India**: EVM Control and Balloting Unit with active red LEDs, synchronized beeps, and a functioning **VVPAT slip printer animation**.
    *   **Brazil**: Grey electronic *Urna Eletrônica* numeric pad allowing code entries (`13`, `22`, `30`) with screen feedback and the signature double beep.
    *   **USA**: Digital bubble-in sheet with optical scan simulation featuring an animated red laser-line sweep.
    *   **Germany & New Zealand**: Dual-ballot MMP (*Erststimme* + *Zweitstimme*) column choices.
    *   **Australia**: Preferential voting validator ensuring all candidates are sequentially ranked (1 to 4).
    *   **France & Argentina**: Envelope folding and glass box slot drop mechanics with poll officer voice confirmation (*"A voté!"*).
*   **📜 Past Elections & Party Performance Database**: Historical seat counts, vote margins, and summaries detailing the progress/achievements and criticisms/failures of competing coalitions for all 60 countries.
*   **📥 Canvas-Generated Voting Receipts**: Once a ballot is cast, the browser dynamically renders a certificate (with a randomized verification key) onto an HTML5 canvas and downloads a `.png` receipt for the user.
*   **🎵 Custom Sound Synthesis**: Bypasses external asset latency by dynamically generating square/sine waveforms using the browser's native **Web Audio API** (creating retro clicks, EVM long tones, and Brazil's double chirp).

---

## 🛠️ Technical Highlights

1.  **Web Audio API Wave Synthesis**: Utilizes oscillator and gain nodes to generate retro audio feedback, ensuring instant sound responses with zero external CDN dependency.
2.  **HTML5 Canvas Drawing**: Custom graphics pipeline drawing gradients, glowing outlines, and formatted verification text directly to canvas buffers for export.
3.  **Proportional Multi-Slider Normalization**: Multi-state mathematical logic ensuring dragged popular vote shares redistribute proportionally across opposing candidates to guarantee a perfect 100% sum.
4.  **Premium CSS Glassmorphism**: Complete styling using CSS custom properties (variables), backdrop-filter blurs, radial aurora background lighting, and scroll-reveal transitions.

---

## 📦 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16 or higher recommended).

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Meetdalal123/CivicSphere.git
   cd CivicSphere
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```
3. Launch the local development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

---

## 🎨 Visual Identity (Midnight Aurora)
*   **Background**: Deep Charcoal Slate (`#0b0d14`)
*   **Accent Color**: Icy Cyan (`#00F2FE`)
*   **Ambient Glows**: Dual radial cyan-to-blue gradients mimicking the aurora borealis.
*   **Typography**: *Outfit* for headings, *Inter* for readable paragraphs.
