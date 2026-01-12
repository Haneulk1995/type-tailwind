import React, { useEffect, useState } from "react";

const WORDS = [
  "pompompurin",
  "pudding",
  "cafe",
  "cookie",
  "vanilla",
  "sweet",
  "happy",
  "typing",
];

// 🔊 Sound helpers (offline-safe)
const playClick = () => {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  osc.frequency.value = 600;
  osc.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.03);
};

const playSuccess = () => {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  osc.frequency.value = 900;
  osc.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.1);
};

export default function App() {
  const [currentWord, setCurrentWord] = useState("");
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [started, setStarted] = useState(false);
  const [theme, setTheme] = useState("cream"); // cream | strawberry

  const getRandomWord = () =>
    WORDS[Math.floor(Math.random() * WORDS.length)];

  const startGame = () => {
    setStarted(true);
    setScore(0);
    setTime(30);
    setInput("");
    setCurrentWord(getRandomWord());
    playClick();
  };

  useEffect(() => {
    if (!started || time === 0) return;
    const timer = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [started, time]);

  const handleChange = (e) => {
    setInput(e.target.value);
    playClick();

    if (e.target.value === currentWord) {
      setScore((s) => s + 1);
      setInput("");
      setCurrentWord(getRandomWord());
      playSuccess();
    }
  };

  const wpm = Math.round((score * 60) / 30);

  const themeStyles =
    theme === "cream"
      ? {
          bg: "from-[#FFF3C4] via-[#FFE9A8] to-[#FFD966]",
          card: "bg-[#FFFDF6]",
          accent: "text-[#D8A100]",
          button: "bg-[#FFD966] hover:bg-[#F4C430]",
        }
      : {
          bg: "from-[#FFE4E9] via-[#FFD1DC] to-[#FFB7C5]",
          card: "bg-[#FFF5F7]",
          accent: "text-[#E75480]",
          button: "bg-[#FFB7C5] hover:bg-[#FF9EB5]",
        };

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gradient-to-br ${themeStyles.bg} text-[#5A3E1B] px-4`}
    >
      <div
        className={`${themeStyles.card} p-6 sm:p-8 rounded-[2rem] w-[90vw] max-w-[380px]
                    shadow-[0_20px_40px_rgba(180,140,60,0.35)]`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl sm:text-2xl font-bold">
            🍮 Typing Game
          </h1>
          <button
            onClick={() =>
              setTheme(theme === "cream" ? "strawberry" : "cream")
            }
            className="text-sm px-3 py-1 rounded-full bg-white/70 shadow"
          >
            🎨 Theme
          </button>
        </div>

        {/* Mascot */}
        <div className="text-center text-4xl mb-2">
          🐶
        </div>
        <p className="text-center text-sm mb-4 text-[#8B6A3E]">
          PomPomPurin is cheering you on!
        </p>

        {!started || time === 0 ? (
          <div className="text-center space-y-4">
            <p className="text-sm">Your Speed</p>

            <p
              className={`text-3xl sm:text-4xl font-extrabold ${themeStyles.accent}`}
            >
              {wpm} WPM
            </p>

            <button
              onClick={startGame}
              className={`mt-4 w-full ${themeStyles.button}
                         text-[#5A3E1B] px-6 py-3 rounded-full
                         font-semibold shadow-md transition active:scale-95`}
            >
              {time === 0 ? "Restart" : "Start"}
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-between mb-4 text-xs sm:text-sm text-[#8B6A3E]">
              <span>⏱ {time}s</span>
              <span>⭐ {score}</span>
            </div>

            <div className="text-center mb-6">
              <span
                className={`inline-block text-2xl sm:text-3xl font-extrabold tracking-widest ${themeStyles.accent}`}
              >
                {currentWord}
              </span>
            </div>

            <input
              value={input}
              onChange={handleChange}
              autoFocus
              className="w-full p-3 sm:p-4 rounded-full
                         bg-white/80 outline-none text-center
                         text-base sm:text-lg tracking-wide
                         border border-[#E6C87A]
                         focus:ring-2 focus:ring-[#FFD966]/60
                         transition"
              placeholder="Type here 🍯"
            />
          </>
        )}
      </div>
    </div>
  );
}
