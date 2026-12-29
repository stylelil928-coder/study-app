"use client";

import { useState, useEffect, useRef } from "react";

type Task = { id: number; title: string; done: boolean; subject: string };
type Flashcard = { q: string; a: string };

const initialTasks: Task[] = [
  { id: 1, title: "Review Calculus Chapter 4", done: true, subject: "Math" },
  { id: 2, title: "Memorize Biology Flashcards", done: true, subject: "Biology" },
  { id: 3, title: "Practice Spanish Vocabulary", done: false, subject: "Spanish" },
  { id: 4, title: "Write History Essay Outline", done: false, subject: "History" },
];

const flashcards: Flashcard[] = [
  { q: "What is the derivative of sin(x)?", a: "cos(x)" },
  { q: "What organelle produces ATP?", a: "Mitochondria" },
  { q: "What does 'buenos días' mean?", a: "Good morning" },
  { q: "When did World War II end?", a: "1945" },
];

function buildGreetings(name: string) {
  return [
    `Hi ${name}! Ready to make today awesome? ✨`,
    `Welcome back, ${name}! Small steps every day add up! 🌟`,
    `Your study buddy is here, ${name}! Let’s crush one goal today! 🚀`,
    `Hello ${name}! You’re smarter than yesterday! 🧠💜`,
  ];
}

/* Cute Axolotl Mascot */
function AxolotlMascot({ className = "", waving = true }: { className?: string; waving?: boolean }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="axoBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="axoBelly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient id="axoGill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff4fa3" />
          <stop offset="100%" stopColor="#ff85c8" />
        </linearGradient>
        <linearGradient id="axoTail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff4fa3" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
        <radialGradient id="eyeShine" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
      </defs>

      <ellipse cx="110" cy="196" rx="48" ry="9" fill="#e2e8f0" opacity="0.75" />

      <path
        d="M66 148 C36 144 24 122 34 106 C48 114 58 126 72 136 Z"
        fill="url(#axoTail)"
        stroke="#7c3aed"
        strokeWidth="3"
        strokeLinejoin="round"
        className="origin-right animate-[wiggle_2.2s_ease-in-out_infinite]"
      />
      <path
        d="M52 122 C62 128 68 138 76 146"
        stroke="#db2777"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.6"
      />

      <g className="origin-right animate-[gillPulse_2.4s_ease-in-out_infinite]">
        <path d="M72 76 C48 58 36 56 22 56 C30 68 44 78 68 86 Z" fill="url(#axoGill)" />
        <path d="M68 88 C42 82 28 88 18 96 C32 102 48 102 70 98 Z" fill="url(#axoGill)" />
        <path d="M72 98 C48 104 36 116 30 128 C46 124 60 114 76 106 Z" fill="url(#axoGill)" />
      </g>

      <g className="origin-left animate-[gillPulse_2.4s_ease-in-out_infinite_0.3s]">
        <path d="M148 76 C172 58 184 56 198 56 C190 68 176 78 152 86 Z" fill="url(#axoGill)" />
        <path d="M152 88 C178 82 192 88 202 96 C188 102 172 102 150 98 Z" fill="url(#axoGill)" />
        <path d="M148 98 C172 104 184 116 190 128 C174 124 160 114 144 106 Z" fill="url(#axoGill)" />
      </g>

      <rect x="78" y="160" width="20" height="30" rx="10" fill="url(#axoBody)" />
      <rect x="122" y="160" width="20" height="30" rx="10" fill="url(#axoBody)" />

      <rect x="72" y="112" width="76" height="62" rx="32" fill="url(#axoBody)" />
      <ellipse cx="110" cy="144" rx="24" ry="22" fill="url(#axoBelly)" opacity="0.85" />

      <g className={waving ? "origin-bottom-right animate-[wave_1s_ease-in-out_infinite]" : ""}>
        <rect
          x="62"
          y="118"
          width="18"
          height="34"
          rx="9"
          fill="url(#axoBody)"
          transform="rotate(20 62 118)"
        />
        <circle cx="68" cy="116" r="10" fill="#8b5cf6" />
        <circle cx="61" cy="109" r="3.5" fill="#c4b5fd" />
        <circle cx="69" cy="107" r="3.5" fill="#c4b5fd" />
        <circle cx="76" cy="111" r="3.5" fill="#c4b5fd" />
      </g>

      <g>
        <rect
          x="140"
          y="118"
          width="18"
          height="32"
          rx="9"
          fill="url(#axoBody)"
          transform="rotate(-18 140 118)"
        />
        <circle cx="148" cy="117" r="10" fill="#8b5cf6" />
        <circle cx="143" cy="110" r="3.5" fill="#c4b5fd" />
        <circle cx="151" cy="109" r="3.5" fill="#c4b5fd" />
      </g>

      <rect x="50" y="42" width="120" height="92" rx="46" fill="url(#axoBody)" />
      <ellipse cx="92" cy="64" rx="26" ry="14" fill="#ffffff" opacity="0.16" />
      <ellipse cx="76" cy="104" rx="11" ry="6" fill="#fb7185" opacity="0.55" />
      <ellipse cx="144" cy="104" rx="11" ry="6" fill="#fb7185" opacity="0.55" />

      <g className="origin-center animate-[blink_4.5s_ease-in-out_infinite]">
        <circle cx="86" cy="88" r="14" fill="#111827" />
        <circle cx="86" cy="88" r="11" fill="url(#eyeShine)" />
        <circle cx="86" cy="88" r="8.5" fill="#0f172a" />
        <path d="M78 92 A9 9 0 0 0 94 92" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="82" cy="83" r="3.2" fill="#ffffff" />
        <circle cx="90" cy="86" r="1.6" fill="#ffffff" />
      </g>

      <g className="origin-center animate-[blink_4.5s_ease-in-out_infinite_0.1s]">
        <circle cx="134" cy="88" r="14" fill="#111827" />
        <circle cx="134" cy="88" r="11" fill="url(#eyeShine)" />
        <circle cx="134" cy="88" r="8.5" fill="#0f172a" />
        <path d="M126 92 A9 9 0 0 0 142 92" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="130" cy="83" r="3.2" fill="#ffffff" />
        <circle cx="138" cy="86" r="1.6" fill="#ffffff" />
      </g>

      <ellipse cx="110" cy="108" rx="7" ry="8" fill="#1e1b4b" />
      <ellipse cx="110" cy="112" rx="4.5" ry="3.5" fill="#fb7185" />
      <circle cx="107" cy="96" r="1.5" fill="#4c1d95" opacity="0.6" />
      <circle cx="113" cy="96" r="1.5" fill="#4c1d95" opacity="0.6" />
    </svg>
  );
}

export default function HomePage() {
  const [userName, setUserName] = useState<string>("");
  const [nameInput, setNameInput] = useState<string>("");
  const [nameLoaded, setNameLoaded] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const [showSplash, setShowSplash] = useState(true);
  const [splashLeaving, setSplashLeaving] = useState(false);
  const [greeting, setGreeting] = useState("Welcome! Let’s get ready to study ✨");

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "doodle" | "flashcards">("dashboard");
  const [notifOpen, setNotifOpen] = useState(false);

  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [studyMinutes, setStudyMinutes] = useState(400);

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState("");

  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [mascotMsg, setMascotMsg] = useState("Tap me for a study tip ✨");
  const [confettiBurst, setConfettiBurst] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [penColor, setPenColor] = useState("#4f46e5");
  const [penSize, setPenSize] = useState(5);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  // Load saved name and voice preference
  useEffect(() => {
    try {
      const savedName = localStorage.getItem("studyhub_user_name")?.trim();
      if (savedName) {
        setUserName(savedName);
        setNameInput(savedName);
      }
      const savedVoice = localStorage.getItem("studyhub_voice");
      if (savedVoice !== null) {
        setVoiceEnabled(savedVoice === "true");
      }
    } catch {}
    setNameLoaded(true);
  }, []);

  // Speak greeting aloud
  const speakHello = (nameToSay: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        `Hello ${nameToSay}! Welcome to Study Hub. Ready to study?`
      );
      utter.rate = 1;
      utter.pitch = 1.15;
      utter.lang = "en-US";
      window.speechSynthesis.speak(utter);
    } catch {}
  };

  // Auto-dismiss splash if user already has a saved name
  useEffect(() => {
    if (!nameLoaded || !showSplash || !userName) return;
    const timer = setTimeout(() => {
      closeSplash();
    }, 3600);
    return () => clearTimeout(timer);
  }, [nameLoaded, showSplash, userName]);

  const closeSplash = () => {
    setSplashLeaving(true);
    setTimeout(() => setShowSplash(false), 420);
  };

  const saveNameAndStart = () => {
    const clean = nameInput.trim();
    if (!clean) return;
    setUserName(clean);
    try {
      localStorage.setItem("studyhub_user_name", clean);
    } catch {}
    const list = buildGreetings(clean);
    setGreeting(list[Math.floor(Math.random() * list.length)]);
    speakHello(clean);
    setTimeout(() => closeSplash(), 1400);
  };

  const openSplash = () => {
    const displayName = userName || "friend";
    const list = buildGreetings(displayName);
    setGreeting(list[Math.floor(Math.random() * list.length)]);
    setSplashLeaving(false);
    setShowSplash(true);
    if (userName) speakHello(userName);
  };

  const toggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    try {
      localStorage.setItem("studyhub_voice", String(next));
    } catch {}
    if (next && userName) speakHello(userName);
  };

  const fireConfetti = () => setConfettiBurst((n) => n + 1);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          setStudyMinutes((m) => m + 25);
          fireConfetti();
          return 25 * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const formatTimer = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id && !t.done) fireConfetti();
        return t.id === id ? { ...t, done: !t.done } : t;
      })
    );
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: newTask.trim(), done: false, subject: "General" },
    ]);
    setNewTask("");
  };

  const doneCount = tasks.filter((t) => t.done).length;

  const tips = [
    "Take a 5-minute stretch break every 25 minutes! 🌿",
    "Quiz yourself instead of re-reading notes. 🧠",
    "Hydrate! Your brain loves water. 💧",
    "Draw a quick mind map to connect ideas. 🎨",
  ];
  const nextTip = () => {
    const t = tips[Math.floor(Math.random() * tips.length)];
    setMascotMsg(t);
  };

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    setDrawing(true);
    const pos = getPos(e);
    lastPos.current = pos;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, penSize / 2, 0, Math.PI * 2);
    ctx.fillStyle = penColor;
    ctx.fill();
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !lastPos.current) return;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penSize;
    ctx.lineCap = "round";
    ctx.stroke();
    lastPos.current = pos;
  };

  const endDraw = () => {
    setDrawing(false);
    lastPos.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const hours = Math.floor(studyMinutes / 60);
  const mins = studyMinutes % 60;
  const weeklyPct = Math.min(100, Math.round((studyMinutes / 480) * 100));
  const displayName = userName || "Friend";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-amber-50 text-slate-800 pb-20 relative overflow-x-hidden">
      <style>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-18deg); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes gillPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.12); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(4deg); }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.5) translateY(24px); }
          70% { transform: scale(1.06) translateY(-4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(120px) rotate(360deg); opacity: 0; }
        }
      `}</style>

      {/* Floating pastel background blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-purple-200/50 blur-3xl animate-[floatSlow_8s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-16 w-64 h-64 rounded-full bg-pink-200/50 blur-3xl animate-[floatSlow_10s_ease-in-out_infinite_1s]" />
        <div className="absolute bottom-10 left-1/4 w-52 h-52 rounded-full bg-amber-200/40 blur-3xl animate-[floatSlow_9s_ease-in-out_infinite_2s]" />
      </div>

      {/* Confetti */}
      {confettiBurst > 0 && (
        <div key={confettiBurst} className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="absolute top-1/3 w-2.5 h-2.5 rounded-sm animate-[confettiFall_1.1s_ease-out_forwards]"
              style={{
                left: `${15 + ((i * 4.2) % 75)}%`,
                backgroundColor: ["#4f46e5", "#ec4899", "#10b981", "#f59e0b", "#8b5cf6"][i % 5],
                animationDelay: `${(i % 5) * 0.05}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Welcome Mascot Splash Overlay */}
      {showSplash && nameLoaded && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-indigo-50 via-white to-pink-50 px-6 transition-all duration-400 ${
            splashLeaving ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
          }`}
        >
          <div className="absolute top-24 left-10 text-2xl animate-bounce">✨</div>
          <div className="absolute top-32 right-12 text-xl animate-pulse">🌟</div>
          <div className="absolute bottom-40 left-12 text-xl animate-bounce">💜</div>
          <div className="absolute bottom-48 right-10 text-2xl animate-pulse">📚</div>

          <div className="animate-[popIn_0.7s_cubic-bezier(0.22,1,0.36,1)_forwards] flex flex-col items-center w-full max-w-sm">
            <div className="w-52 h-52 sm:w-60 sm:h-60 animate-[floatSlow_3.2s_ease-in-out_infinite] drop-shadow-xl">
              <AxolotlMascot className="w-full h-full" waving />
            </div>

            {!userName ? (
              /* First time: Ask for name */
              <div className="mt-4 bg-white px-5 py-5 rounded-3xl shadow-lg border-2 border-indigo-100 w-full text-center">
                <p className="font-extrabold text-indigo-700 text-xl">Hello! 👋</p>
                <p className="text-sm text-slate-600 mt-1">
                  What should your study buddy call you?
                </p>
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveNameAndStart()}
                  placeholder="Type your name..."
                  maxLength={20}
                  className="mt-3 w-full px-4 py-3 rounded-2xl border border-indigo-200 text-center font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <button
                  onClick={saveNameAndStart}
                  disabled={!nameInput.trim()}
                  className="mt-3 w-full py-3 bg-indigo-600 disabled:opacity-40 text-white font-bold rounded-2xl active:scale-95 transition"
                >
                  Say Hello & Enter ✨
                </button>
              </div>
            ) : (
              /* Returning user: Greeting bubble */
              <div
                onClick={closeSplash}
                className="relative mt-4 bg-white px-5 py-4 rounded-3xl shadow-lg border-2 border-indigo-100 max-w-xs text-center cursor-pointer"
              >
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-l-2 border-t-2 border-indigo-100 rotate-45" />
                <p className="font-extrabold text-indigo-700 text-xl">
                  Hello, {displayName}! 👋
                </p>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{greeting}</p>
              </div>
            )}
          </div>

          {userName && (
            <p className="text-xs text-slate-400 mt-8 animate-pulse">
              Tap anywhere to enter StudyHub
            </p>
          )}
        </div>
      )}

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-indigo-50 active:scale-95 transition"
          aria-label="Menu"
        >
          ☰
        </button>

        <div className="flex items-center gap-2">
          <span className="font-bold text-indigo-600 tracking-tight">StudyHub</span>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
            ✨ Lively
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleVoice}
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-indigo-50 active:scale-95 transition text-sm"
            title={voiceEnabled ? "Voice on" : "Voice off"}
          >
            {voiceEnabled ? "🔊" : "🔇"}
          </button>

          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-indigo-50 active:scale-95 transition"
            aria-label="Notifications"
          >
            🔔
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full" />
          </button>

          <button
            onClick={() => setEditingName(!editingName)}
            className="w-10 h-10 rounded-full bg-amber-200 text-amber-900 font-bold flex items-center justify-center active:scale-95 transition"
            title="Change your name"
          >
            {initials}
          </button>
        </div>
      </header>

      {/* Edit Name Bar */}
      {editingName && (
        <div className="mx-4 mt-2 p-3 bg-white rounded-2xl shadow-md border border-indigo-100 flex gap-2 items-center">
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your name"
            maxLength={20}
            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={() => {
              const clean = nameInput.trim();
              if (!clean) return;
              setUserName(clean);
              try {
                localStorage.setItem("studyhub_user_name", clean);
              } catch {}
              setEditingName(false);
              speakHello(clean);
            }}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl"
          >
            Save
          </button>
        </div>
      )}

      {/* Notification popup */}
      {notifOpen && (
        <div className="mx-4 mt-2 p-3 bg-white rounded-2xl shadow-lg border border-indigo-100 text-sm flex justify-between items-center">
          <span>🎯 Daily goal: {weeklyPct}% complete. Keep going, {displayName}!</span>
          <button onClick={() => setNotifOpen(false)} className="text-slate-400 font-bold px-2">
            ✕
          </button>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="mx-4 mt-2 p-3 bg-white rounded-2xl shadow-md border border-slate-100 flex flex-wrap gap-2">
          {(
            [
              ["dashboard", "📊 Dashboard"],
              ["doodle", "🎨 Doodle Pad"],
              ["flashcards", "🃏 Flashcards"],
            ] as const
          ).map(([tab, label]) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setMenuOpen(false);
              }}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-indigo-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <main className="max-w-md mx-auto px-4 pt-5 space-y-5">
        {/* Greeting + Mascot */}
        <section className="bg-white rounded-3xl p-5 shadow-sm border border-indigo-100 flex items-center gap-4">
          <button
            onClick={() => {
              nextTip();
              if (userName) speakHello(userName);
            }}
            className="shrink-0 active:scale-90 transition hover:rotate-3"
            title="Tap for a study tip & voice hello"
          >
            <AxolotlMascot className="w-20 h-20 drop-shadow-sm" waving={false} />
          </button>

          <div>
            <p className="text-xs text-slate-500 font-medium">Monday, December 28</p>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-0.5">
              Good morning, {displayName}!
            </h1>
            <p className="text-xs text-indigo-600 mt-1 font-medium">{mascotMsg}</p>
            <button
              onClick={openSplash}
              className="mt-1 text-[11px] text-purple-600 underline font-semibold"
            >
              Replay buddy hello 👋
            </button>
          </div>
        </section>

        {/* Tab Content */}
        {activeTab === "dashboard" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-amber-100">
                <div className="text-2xl">🔥</div>
                <p className="text-xs text-slate-500 mt-2">Study streak</p>
                <p className="text-2xl font-bold text-slate-900">12 days</p>
                <p className="text-xs text-amber-600 font-medium mt-1">Keep it going!</p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-100">
                <div className="text-2xl">⏱️</div>
                <p className="text-xs text-slate-500 mt-2">Study time</p>
                <p className="text-2xl font-bold text-slate-900">
                  {hours}h {mins}m
                </p>
                <p className="text-xs text-indigo-600 font-medium mt-1">This week</p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100">
                <div className="text-2xl">✅</div>
                <p className="text-xs text-slate-500 mt-2">Tasks done</p>
                <p className="text-2xl font-bold text-slate-900">
                  {doneCount} / {tasks.length}
                </p>
                <p className="text-xs text-emerald-600 font-medium mt-1">
                  {Math.round((doneCount / Math.max(1, tasks.length)) * 100)}% complete
                </p>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-purple-100">
                <div className="text-2xl">🃏</div>
                <p className="text-xs text-slate-500 mt-2">Flashcards</p>
                <p className="text-2xl font-bold text-slate-900">128</p>
                <p className="text-xs text-purple-600 font-medium mt-1">Tap to review</p>
              </div>
            </div>

            <section className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-3xl p-5 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold">
                    Focus Timer
                  </p>
                  <p className="text-4xl font-black mt-1 tabular-nums">{formatTimer()}</p>
                </div>
                <div className="text-5xl animate-bounce">🎧</div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setRunning(!running)}
                  className="flex-1 py-2.5 bg-white text-indigo-700 font-bold rounded-xl active:scale-95 transition"
                >
                  {running ? "⏸ Pause" : "▶ Start"}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setSeconds(25 * 60);
                  }}
                  className="px-4 py-2.5 bg-white/20 text-white font-semibold rounded-xl active:scale-95 transition"
                >
                  ↺ Reset
                </button>
              </div>
            </section>

            <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center">
                <h2 className="font-bold text-slate-800">Weekly goal</h2>
                <span className="text-sm font-bold text-indigo-600">{weeklyPct}%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${weeklyPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Goal: 8h per week — finish a focus session to add +25m!
              </p>
            </section>

            <section className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
              <h2 className="font-bold text-slate-800 mb-3">Upcoming tasks</h2>
              <div className="space-y-2">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition text-left active:scale-[0.99]"
                  >
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                        task.done
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "border-slate-300 text-transparent"
                      }`}
                    >
                      ✓
                    </span>
                    <span
                      className={`flex-1 text-sm font-medium ${
                        task.done ? "line-through text-slate-400" : "text-slate-700"
                      }`}
                    >
                      {task.title}
                    </span>
                    <span className="text-[11px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
                      {task.subject}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2 mt-3">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                  placeholder="Add a new task..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <button
                  onClick={addTask}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl active:scale-95 transition"
                >
                  + Add
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === "doodle" && (
          <section className="bg-white rounded-3xl p-5 shadow-sm border border-indigo-100 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900 text-lg">🎨 Study Doodle Pad</h2>
                <p className="text-xs text-slate-500">
                  Draw diagrams, mind maps, or doodle while thinking!
                </p>
              </div>
              <button
                onClick={clearCanvas}
                className="px-3 py-1.5 bg-rose-100 text-rose-700 rounded-xl text-xs font-bold active:scale-95"
              >
                Clear
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {["#4f46e5", "#ec4899", "#10b981", "#f59e0b", "#0f172a"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setPenColor(c)}
                    className={`w-7 h-7 rounded-full border-2 ${
                      penColor === c ? "border-slate-900 scale-110" : "border-white"
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <div className="flex gap-1">
                {[3, 6, 12].map((size) => (
                  <button
                    key={size}
                    onClick={() => setPenSize(size)}
                    className={`px-2 py-1 rounded-lg text-xs font-bold ${
                      penSize === size
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {size === 3 ? "Thin" : size === 6 ? "Med" : "Thick"}
                  </button>
                ))}
              </div>
            </div>

            <canvas
              ref={canvasRef}
              width={400}
              height={340}
              onPointerDown={startDraw}
              onPointerMove={moveDraw}
              onPointerUp={endDraw}
              onPointerLeave={endDraw}
              className="w-full h-72 bg-slate-50 rounded-2xl border-2 border-dashed border-indigo-200 touch-none cursor-crosshair"
            />
          </section>
        )}

        {activeTab === "flashcards" && (
          <section className="bg-white rounded-3xl p-5 shadow-sm border border-indigo-100 space-y-4 text-center">
            <h2 className="font-bold text-slate-900 text-lg">🃏 Quick Flashcards</h2>
            <p className="text-xs text-slate-500">Tap the card to flip it!</p>

            <button
              onClick={() => setFlipped(!flipped)}
              className="w-full h-52 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6 flex flex-col items-center justify-center shadow-lg active:scale-95 transition"
            >
              <span className="text-xs uppercase tracking-widest text-indigo-200 mb-2">
                {flipped ? "Answer" : "Question"}
              </span>
              <span className="text-xl font-bold">
                {flipped ? flashcards[cardIndex].a : flashcards[cardIndex].q}
              </span>
              <span className="text-xs mt-4 opacity-80">Tap to flip ↻</span>
            </button>

            <div className="flex justify-between gap-2">
              <button
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((i) => (i - 1 + flashcards.length) % flashcards.length);
                }}
                className="flex-1 py-2.5 bg-slate-100 rounded-xl font-bold text-slate-700 active:scale-95"
              >
                ← Previous
              </button>
              <button
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((i) => (i + 1) % flashcards.length);
                }}
                className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl font-bold active:scale-95"
              >
                Next →
              </button>
            </div>
          </section>
        )}

        {/* Bottom Quick Switch Bar */}
        <div className="fixed bottom-3 left-0 right-0 px-4">
          <div className="max-w-md mx-auto bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-1.5 flex gap-1 shadow-lg">
            {(
              [
                ["dashboard", "📊 Home"],
                ["doodle", "🎨 Draw"],
                ["flashcards", "🃏 Cards"],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}