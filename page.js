"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "./globals.css";

/* ---------------- Yanit verisi (orijinal Python mantiginin genisletilmis hali) ---------------- */

const GREETINGS = [
  "merhaba", "selam", "selamlar", "selamun aleykum", "selamun aleyküm", "selamün aleyküm",
  "nasilsin", "nasılsın", "naber", "n'aber", "ne haber", "ne var ne yok", "iyi misin",
  "napiyon", "napıyon", "napiyorsun", "napıyorsun", "ne yapiyorsun", "ne yapıyorsun",
  "ne yapiyosun", "ne yapıyosun", "iyi gunler", "iyi günler", "gunaydin", "günaydın",
  "iyi aksamlar", "iyi akşamlar",
];

const NEGATIVE_WORDS = [
  "kotuyum", "kötüyüm", "kotu", "kötü", "mutsuzum", "mutsuz", "uzgunum", "üzgünüm",
  "uzgun", "üzgün", "kabus", "siddet", "şiddet", "korkuyorum", "korku", "endiseliyim",
  "endişeliyim", "endise", "endişe", "yalnizim", "yalnızım", "biktim", "bıktım",
  "tukendim", "tükendim", "stresliyim", "agliyorum", "ağlıyorum",
];

const POSITIVE_WORDS = [
  "iyiyim", "harika", "mutluyum", "super", "süper", "guzel", "güzel", "keyifliyim",
  "sahane", "şahane", "mukemmel", "mükemmel", "huzurluyum",
];

const GREETING_REPLIES = [
  "Merhaba, ben BlackQuantum Aİ. Size nasıl yardımcı olabilirim?",
  "Selam, ben BlackQuantum Aİ. Bugün ne konuşmak istersin?",
  "Selamun aleyküm, ben BlackQuantum Aİ. Size nasıl yardımcı olabilirim?",
  "Naber? Ben BlackQuantum Aİ. Size nasıl yardımcı olabilirim?",
];

const NEGATIVE_REPLIES = [
  "Bunu duyduğuma üzüldüm. Biraz daha anlatmak ister misin, seni dinliyorum.",
  "Zor bir an gibi görünüyor. Ne olduğunu anlatırsan elimden geleni yapmaya çalışırım.",
  "Yanındayım, anlatmak istersen seni dinlemeye hazırım.",
];

const POSITIVE_REPLIES = [
  "Bunu duymak güzel! Bugün senin için ne yapabilirim?",
  "Harika, bu enerjiyle ne üzerinde çalışmak istersin?",
];

const FALLBACK_REPLIES = [
  "Üzgünüm, ne demek istediğinizi anlayamadım :(",
  "Bunu henüz öğrenmedim, biraz daha farklı anlatabilir misin?",
  "Özür dilerim, ne demek istediğinizi anlayamadım :(",
];

const INTRO_LINES = [
  "merhaba, konuşmak için bir şeyler yaz:",
  "merhaba, sohbet etmek için bir şeyler yaz:",
  "iyi günler, konuşmak için bir şeyler yaz:",
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function normalize(str) {
  return str
    .toLocaleLowerCase("tr")
    .replace(/[?!.,]/g, "")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .trim();
}

function detectMood(rawText) {
  const text = normalize(rawText);
  if (NEGATIVE_WORDS.some((w) => text.includes(normalize(w)))) return "negative";
  if (POSITIVE_WORDS.some((w) => text.includes(normalize(w)))) return "positive";
  if (GREETINGS.some((w) => text.includes(normalize(w)))) return "greeting";
  return "neutral";
}

const MOOD_EMOJI = {
  negative: "😔",
  positive: "🙂",
  greeting: "👋",
  neutral: "🤔",
};

function generateReply(rawText) {
  const mood = detectMood(rawText);
  if (mood === "negative") return { mood, text: pick(NEGATIVE_REPLIES) };
  if (mood === "positive") return { mood, text: pick(POSITIVE_REPLIES) };
  if (mood === "greeting") return { mood, text: pick(GREETING_REPLIES) };
  return { mood, text: pick(FALLBACK_REPLIES) };
}

/* ---------------- Atom / Quantum SVG bilesenleri ---------------- */

function AtomMark({ size = 30 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} fill="none">
      <circle cx="32" cy="32" r="5.5" fill="var(--accent)" />
      <ellipse cx="32" cy="32" rx="28" ry="11" stroke="var(--accent-2)" strokeWidth="2" />
      <ellipse
        cx="32" cy="32" rx="28" ry="11"
        stroke="var(--accent)" strokeWidth="2"
        transform="rotate(60 32 32)"
      />
      <ellipse
        cx="32" cy="32" rx="28" ry="11"
        stroke="var(--accent-3)" strokeWidth="2"
        transform="rotate(120 32 32)"
      />
    </svg>
  );
}

function IntroAtom() {
  return (
    <div className="atom-wrap">
      <div className="orbit orbit-1">
        <span className="electron e1" />
      </div>
      <div className="orbit orbit-2">
        <span className="electron e2" />
      </div>
      <div className="orbit orbit-3">
        <span className="electron e3" />
      </div>
      <div className="nucleus" />
    </div>
  );
}

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 3,
        size: 1.5 + Math.random() * 2.5,
      })),
    []
  );
  return (
    <div className="intro-particles">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- Ana sayfa ---------------- */

export default function Home() {
  const [theme, setTheme] = useState("dark");
  const [introVisible, setIntroVisible] = useState(true);
  const [shellVisible, setShellVisible] = useState(false);
  const [placeholder] = useState(() => pick(INTRO_LINES));
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [botTyping, setBotTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const introTimer = setTimeout(() => setIntroVisible(false), 3600);
    const shellTimer = setTimeout(() => setShellVisible(true), 3700);
    return () => {
      clearTimeout(introTimer);
      clearTimeout(shellTimer);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, botTyping]);

  function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMood = detectMood(text);
    const userMsg = { id: Date.now(), role: "user", text, mood: userMood };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBotTyping(true);

    setTimeout(() => {
      const reply = generateReply(text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "bot", text: reply.text, mood: reply.mood },
      ]);
      setBotTyping(false);
    }, 550 + Math.random() * 500);
  }

  return (
    <main data-theme={theme}>
      <div className={`intro-screen ${!introVisible ? "hidden" : ""}`}>
        <Particles />
        <IntroAtom />
        <div className="intro-title">BlackQuantum Aİ</div>
        <div className="intro-sub">Made in TUNA</div>
      </div>

      <div className={`app-shell ${shellVisible ? "visible" : ""}`}>
        <header className="topbar">
          <div className="brand">
            <AtomMark size={30} />
            <div className="brand-text">
              <span className="brand-name">BlackQuantum Aİ</span>
              <span className="brand-made">Made in TUNA</span>
            </div>
          </div>
          <div className="theme-toggle">
            <button
              type="button"
              className={`theme-btn ${theme === "dark" ? "active" : ""}`}
              onClick={() => setTheme("dark")}
              aria-label="Koyu tema"
            >
              Siyah
            </button>
            <button
              type="button"
              className={`theme-btn ${theme === "light" ? "active" : ""}`}
              onClick={() => setTheme("light")}
              aria-label="Acik tema"
            >
              Beyaz
            </button>
          </div>
        </header>

        <section className="chat-area" ref={scrollRef}>
          {messages.length === 0 && (
            <div className="empty-state">
              <div className="mini-atom">
                <AtomMark size={64} />
              </div>
              <p>{placeholder}</p>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`msg-row ${m.role}`}>
              <div className="avatar">
                {m.role === "bot" ? <AtomMark size={18} /> : <span style={{ fontSize: 14 }}>🙂</span>}
              </div>
              <div className="bubble">
                <span className="mood-emoji">{MOOD_EMOJI[m.mood]}</span>
                {m.text}
              </div>
            </div>
          ))}

          {botTyping && (
            <div className="msg-row bot">
              <div className="avatar">
                <AtomMark size={18} />
              </div>
              <div className="bubble">
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}
        </section>

        <form className="composer" onSubmit={handleSend}>
          <div className="composer-inner">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholder}
              aria-label="Mesajinizi yazin"
            />
            <button type="submit" className="send-btn" disabled={!input.trim()} aria-label="Gonder">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M3 11.5L20 4L13 21L11 13L3 11.5Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
