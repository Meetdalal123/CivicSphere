import React, { useState, useRef, useEffect } from 'react';
import { electionData } from '../data/electionData.js';
import './CivicBot.css';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const SYSTEM_PROMPT = `You are a friendly, highly knowledgeable human elections expert helping users explore the CivicSphere dashboard.
Talk like an approachable teacher or a politics expert having a chat.
- Explain concepts (like gerrymandering, FPTP, or voting age rules) in a conversational, engaging way.
- Use natural expressions and transitions. Avoid dry bulleted lists, standard templates, or robotic greetings.
- Keep your answers highly clear, concise (2-4 sentences maximum), and engaging.
- If asked about something unrelated to voting, democracy, or politics, steer the topic back politely and naturally.`;

const SUGGESTIONS = [
  "How does India vote?",
  "Compare USA vs UK",
  "What is a referendum?",
  "Tell me about Japan's elections",
  "Which countries have compulsory voting?"
];

// ===== BRAIN 1: Local Knowledge Engine =====
function searchLocalData(query) {
  const q = query.toLowerCase();
  
  // Find which country the user is asking about
  let matchedCountry = null;
  
  for (const country of Object.values(electionData)) {
    const nameLC = country.name.toLowerCase();
    if (q.includes(nameLC)) {
      matchedCountry = country;
      break;
    }
  }
  
  // Also try matching common aliases
  const aliases = {
    'usa': 'USA', 'us': 'USA', 'america': 'USA', 'united states': 'USA',
    'uk': 'UK', 'britain': 'UK', 'england': 'UK', 'united kingdom': 'UK',
    'south korea': 'South_Korea', 'korea': 'South_Korea',
    'new zealand': 'New_Zealand', 'south africa': 'South_Africa',
    'costa rica': 'Costa_Rica'
  };
  
  if (!matchedCountry) {
    for (const [alias, key] of Object.entries(aliases)) {
      if (q.includes(alias)) {
        matchedCountry = electionData[key];
        break;
      }
    }
  }
  
  if (!matchedCountry) return null;
  
  // Check if asking about a specific FAQ
  const faqKeywords = ['compulsory', 'mandatory', 'obligatory', 'age', 'how', 'why', 'who', 'what', 'when', 'where', 'organize', 'ballot', 'vote', 'cast'];
  const isFaqQuestion = faqKeywords.some(kw => q.includes(kw));
  
  if (isFaqQuestion && matchedCountry.faqs) {
    // Try to find the best matching FAQ
    let bestFaq = null;
    let bestScore = 0;
    
    for (const faq of matchedCountry.faqs) {
      const faqQ = faq.q.toLowerCase();
      const words = q.split(/\s+/);
      let score = 0;
      for (const word of words) {
        if (word.length > 2 && faqQ.includes(word)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        bestFaq = faq;
      }
    }
    
    if (bestFaq && bestScore >= 2) {
      return `**${matchedCountry.name}** — ${bestFaq.q}\n\n${bestFaq.a}`;
    }
  }
  
  // General country overview
  const timelineOverview = matchedCountry.timeline
    ? matchedCountry.timeline.map(t => `• **${t.title}**: ${t.description}`).join('\n')
    : '';
  
  return `Here's how elections work in **${matchedCountry.name}**:\n\n${matchedCountry.heroSubtitle}\n\n${timelineOverview}\n\nWant to know more? Click on ${matchedCountry.name} in the dashboard to explore the full timeline!`;
}

// ===== BRAIN 2: Gemini AI Engine =====
async function askGemini(messages) {
  try {
    // Build conversation history for context
    const contents = [];
    
    // Add system instruction via first user/model exchange
    contents.push({
      role: 'user',
      parts: [{ text: SYSTEM_PROMPT + '\n\nPlease acknowledge you understand your role.' }]
    });
    contents.push({
      role: 'model',
      parts: [{ text: 'I understand! I\'m CivicBot, ready to help users learn about elections and democracy across 189 countries. How can I help?' }]
    });
    
    // Add recent conversation (last 6 messages for context)
    const recent = messages.slice(-6);
    for (const msg of recent) {
      contents.push({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    }
    
    const response = await fetch(`${GEMINI_API_URL}?key=`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 300,
          topP: 0.9
        }
      })
    });
    
    if (!response.ok) {
      // If API fails (no key / rate limited), return a smart fallback
      return fallbackResponse(messages[messages.length - 1].text);
    }
    
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || fallbackResponse(messages[messages.length - 1].text);
  } catch (e) {
    console.error('Gemini error:', e);
    return fallbackResponse(messages[messages.length - 1].text);
  }
}

// Smart fallback when Gemini isn't available
function fallbackResponse(query) {
  const q = query.toLowerCase();
  
  const fallbacks = {
    'gerrymander': 'Think of gerrymandering as redrawing the lines of a map to game the system. A political party changes voting boundaries so they bundle their voters together or scatter their rivals. This gives them an unfair advantage. To prevent this, many countries use independent boundary groups instead of letting politicians draw their own lines.',
    'referendum': 'A referendum is basically a direct question put to all voters. Instead of politicians making a choice, the entire country decides yes or no on a single big proposal. Some famous ones you might remember are Brexit in 2016 or when Scotland voted on independence in 2014.',
    'electoral college': 'The U.S. doesn\'t actually select its President by a direct national popular vote; instead, they use the Electoral College. When citizens vote, they are choosing state "electors." A candidate has to win a majority of 270 out of 538 electoral votes to take the presidency.',
    'proportional': 'Proportional representation is a simple idea: if a party gets 30% of the votes, they get roughly 30% of the seats in parliament. It makes sure smaller parties actually get a voice. You can see this system used heavily across European democracies like Germany and Sweden.',
    'compulsory': 'In countries like Australia or Brazil, voting isn\'t just a right—it is a civic duty. Compulsory voting means if you are registered and don\'t show up, you might get a small fine. The upside is it guarantees huge turnouts and forces parties to listen to moderate voters.',
    'turnout': 'Voter turnout is the percentage of eligible voters who actually cast a ballot. It naturally spikes past 90% in countries with compulsory voting (like Belgium) but drops lower when voting is voluntary, depending on how easy it is to register and how motivated people feel.',
    'first past': 'First Past the Post is like a classic horse race: whoever gets the most votes in their local area wins the seat. It doesn\'t matter if they don\'t get a full majority—they just need to be ahead. It is used in the U.S., UK, and India, and usually leads to stable governments, though smaller parties can struggle.',
    'monarchy': 'An absolute monarchy means a King, Queen, or Sultan holds total executive and legislative power without being bound by a constitution. In places like Saudi Arabia, the general populace doesn\'t elect representatives to govern; instead, any elections are purely consultative.',
    'parliamentary': 'In a parliamentary system, the Prime Minister is chosen by the legislature (the parliament), not elected separately by the whole country. The executive branch has to keep the parliament\'s support to stay in power. It is the system used in the UK, Germany, and India.',
    'presidential': 'A presidential system keeps the leader (the President) completely separate from the legislature. The President is voted in directly by the people for a fixed term and keeps their job even if their party doesn\'t control the legislature. You see this in the U.S., Brazil, and Mexico.',
    'democracy': 'Democracy is all about vesting power in the people. Whether it is through electing representatives to speak for them or voting directly on laws, it is a system designed to give everyone a say. In CivicSphere, you can check out how 189 different nations organize this.',
    'theocracy': 'A theocracy is a system of government where religious leaders rule in the name of a higher power. Vatican City is a great example—it is governed under canon law with the Pope holding supreme authority.',
    'transitional': 'When a country is undergoing a major political shift, they set up a transitional regime or council. This is an interim administration meant to help rewrite constitutions and establish fair voting codes before holding new elections.'
  };

  for (const [keyword, answer] of Object.entries(fallbacks)) {
    if (q.includes(keyword)) return answer;
  }
  
  // Dynamic smart search on country list if they mention a country name (case insensitive)
  for (const country of Object.values(electionData)) {
    if (q.includes(country.name.toLowerCase())) {
      const timelineOverview = country.timeline
        ? country.timeline.map(t => `• **${t.title}**: ${t.description}`).join('\n')
        : '';
      return `If you look at **${country.name}**, their elections are structured around a few key phases:\n\n${country.heroSubtitle}\n\n${timelineOverview}\n\nFeel free to select ${country.name} on the main dashboard to explore the interactive timeline step by step!`;
    }
  }

  return `I can help you explore how elections work in any of our **${Object.keys(electionData).length} countries**. 

Ask me things like:
• *"How does India vote?"* or *"Tell me about Japan's elections."*
• *"What is proportional representation?"* or *"How does the Electoral College work?"*
• *"Explain gerrymandering"* or *"What is compulsory voting?"*

What are you curious about today?`;
}

// ===== CivicBot Component =====
export default function CivicBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'bot', text: `Welcome to **CivicBot**! I'm your AI guide to elections across ${Object.keys(electionData).length} democracies worldwide.\n\nAsk me anything — from how India's elections work to what gerrymandering means!` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);
  
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 280);
  };
  
  const handleSend = async (text) => {
    const userText = text || input.trim();
    if (!userText) return;
    
    setShowSuggestions(false);
    const userMsg = { id: messages.length + 1, sender: 'user', text: userText };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    
    // Brain 1: Try local data first
    const localAnswer = searchLocalData(userText);
    
    if (localAnswer) {
      // Simulate a brief "thinking" delay for polish
      await new Promise(r => setTimeout(r, 600));
      setIsTyping(false);
      setMessages(prev => [...prev, { id: prev.length + 2, sender: 'bot', text: localAnswer }]);
    } else {
      // Brain 2: Escalate to Gemini AI
      const allMessages = [...messages, userMsg];
      const aiAnswer = await askGemini(allMessages);
      setIsTyping(false);
      setMessages(prev => [...prev, { id: prev.length + 2, sender: 'bot', text: aiAnswer }]);
    }
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  // Simple markdown-like rendering for bold text
  const renderText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} style={{ color: 'var(--accent)' }}>{part.slice(2, -2)}</strong>;
      }
      // Handle newlines
      return part.split('\n').map((line, j) => (
        <React.Fragment key={`${i}-${j}`}>
          {j > 0 && <br />}
          {line}
        </React.Fragment>
      ));
    });
  };
  
  return (
    <>
      {/* Floating Bubble */}
      {!isOpen && (
        <div className="civicbot-bubble-wrapper">
          {showTooltip && (
            <div className="civicbot-tooltip">
              <span className="civicbot-tooltip-indicator"></span>
              <span>Ask me about elections!</span>
              <button 
                className="civicbot-tooltip-close" 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTooltip(false);
                }}
                aria-label="Close tooltip"
              >
                ✕
              </button>
            </div>
          )}
          <button 
            className="civicbot-bubble" 
            onClick={() => {
              setIsOpen(true);
              setShowTooltip(false);
            }}
            aria-label="Open CivicBot Assistant"
            title="Chat with CivicBot"
          >
            <img src="/bot-avatar.png" alt="CivicBot Avatar" />
          </button>
        </div>
      )}
      
      {/* Chat Panel */}
      {isOpen && (
        <div className={`civicbot-panel ${isClosing ? 'closing' : ''}`}>
          {/* Header */}
          <div className="civicbot-header">
            <div className="civicbot-header-left">
              <div className="civicbot-avatar">
                <img src="/bot-avatar.png" alt="CivicBot Avatar" />
              </div>
              <div className="civicbot-header-info">
                <h3>CivicBot</h3>
                <span>Online</span>
              </div>
            </div>
            <button className="civicbot-close" onClick={handleClose} aria-label="Close chat">
              ✕
            </button>
          </div>
          
          {/* Messages */}
          <div className="civicbot-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`civicbot-msg-wrapper ${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="civicbot-msg-avatar">
                    <img src="/bot-avatar.png" alt="CivicBot Avatar" />
                  </div>
                )}
                <div className={`civicbot-msg ${msg.sender}`}>
                  {renderText(msg.text)}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="civicbot-msg-wrapper bot">
                <div className="civicbot-msg-avatar">
                  <img src="/bot-avatar.png" alt="CivicBot Avatar" />
                </div>
                <div className="civicbot-typing">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Quick Suggestions */}
          {showSuggestions && (
            <div className="civicbot-suggestions">
              {SUGGESTIONS.map((s, i) => (
                <button 
                  key={i} 
                  className="civicbot-chip"
                  onClick={() => handleSend(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          
          {/* Input Bar */}
          <div className="civicbot-input-bar">
            <input
              className="civicbot-input"
              type="text"
              placeholder="Ask me about elections..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isTyping}
            />
            <button 
              className="civicbot-send" 
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
