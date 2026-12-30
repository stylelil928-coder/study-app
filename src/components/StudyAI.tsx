"use client";

import { useState, useRef, useEffect } from "react";

type Msg = { role: "user" | "ai"; text: string };

export default function StudyAI({ userName }: { userName: string }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: `Hi ${userName}! 🧠 I’m your StudyBuddy AI. Ask me to explain a topic, make flashcards, or plan your study session!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const askAI = async (customPrompt?: string, mode = "general") => {
    const text = (customPrompt ?? input).trim();
    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/study-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text, userName, mode }),
      });

      const data = await res.json();
      const reply =
        data.reply || data.error || "Hmm, I couldn’t answer that right now.";

      setMessages((prev) => [...prev, { role: "ai", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Connection error. Check your internet and try again! 🌐",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1.1;
    window.speechSynthesis.speak(utter);
  };

  const quickPrompts = [
    {
      label: "Explain a topic",
      prompt: "Explain photosynthesis in simple terms for a student.",
      mode: "explain",
    },
    {
      label: "Make 3 flashcards",
      prompt: "Make 3 quick flashcards about the French Revolution.",
      mode: "flashcards",
    },
    {
      label: "1-hour study plan",
      prompt: "Give me a 1-hour study plan for math and biology.",
      mode: "plan",
    },
    {
      label: "Motivate me",
      prompt: "Give me a short motivational boost for studying.",
      mode: "motivation",
    },
  ];

  return (
    <section className="bg-white rounded-3xl p-4 shadow-sm border border-indigo-100 flex flex-col h-[70vh]">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h2 className="font-bold text-slate-900 text-lg">🧠 AI Study Tutor</h2>
          <p className="text-xs text-slate-500">
            Personalized help for {userName}
          </p>
        </div>
        <span className="text-[11px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
          Gemini
        </span>
      </div>

      {/* Quick prompt chips */}
      <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
        {quickPrompts.map((q) => (
          <button
            key={q.label}
            onClick={() => askAI(q.prompt, q.mode)}
            disabled={loading}
            className="shrink-0 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100 active:scale-95 disabled:opacity-50"
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto space-y-3 py-2 pr-1">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-indigo-600 text-white rounded-br-md"
                  : "bg-slate-100 text-slate-800 rounded-bl-md"
              }`}
            >
              {m.text}
              {m.role === "ai" && (
                <button
                  onClick={() => speak(m.text)}
                  className="block mt-1 text-[11px] text-indigo-600 font-semibold hover:underline"
                >
                  🔊 Read aloud
                </button>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 text-slate-500 rounded-2xl px-4 py-2.5 text-sm animate-pulse">
              StudyBuddy is thinking... ✨
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input box */}
      <div className="flex gap-2 pt-3 border-t border-slate-100">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && askAI()}
          placeholder="Ask anything about your studies..."
          className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={() => askAI()}
          disabled={loading || !input.trim()}
          className="px-4 py-2.5 bg-indigo-600 disabled:opacity-40 text-white text-sm font-bold rounded-xl active:scale-95 transition"
        >
          Send
        </button>
      </div>
    </section>
  );
}