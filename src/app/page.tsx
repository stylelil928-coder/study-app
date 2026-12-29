"use client";

import {
  ChevronRight,
  Clock3,
  FileText,
  Flame,
  Library,
  Pause,
  Play,
  RotateCcw,
  ClipboardCheck,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Dialog } from "@/components/app-shell";

const stats = [
  { label: "Study streak", value: "12 days", detail: "Keep it going!", color: "#e69a38", bg: "#fff3df", Icon: Flame, description: "You’ve studied 12 days in a row. One more session today keeps your streak alive." },
  { label: "Study time", value: "6h 40m", detail: "This week", color: "#655cf5", bg: "#ececff", Icon: Clock3, description: "You’ve studied for 6 hours and 40 minutes this week. Your weekly goal is 15 hours." },
  { label: "Tasks done", value: "18 / 24", detail: "75% complete", color: "#43a879", bg: "#e8f7f0", Icon: ClipboardCheck, description: "You’ve completed 18 of 24 study tasks. Keep going to finish your list." },
  { label: "Flashcards", value: "128", detail: "Reviewed today", color: "#e56b64", bg: "#ffeceb", Icon: Library, description: "128 flashcards are in your collection. Open your deck to keep practicing." },
];

export default function Home() {
  const [dialog, setDialog] = useState<{ title: string; body: string } | null>(null);
  const [sessionOpen, setSessionOpen] = useState(false);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [period, setPeriod] = useState("This week");
  const [selectedDay, setSelectedDay] = useState("Thu");

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const openSession = () => {
    setDialog(null);
    setSessionOpen(true);
  };
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainingSeconds = (seconds % 60).toString().padStart(2, "0");

  return (
    <>
      <div className="mx-auto max-w-[1180px] px-5 py-7 sm:px-6 lg:px-9 lg:py-9">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-medium text-[#999aa4]">Monday, December 28</p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Good morning, Alex!</h1>
          </div>
          <button className="rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(101,92,245,.18)] hover:bg-[#554ce8]" onClick={openSession} type="button">
            Start studying
          </button>
        </div>

        <section aria-label="Study overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ Icon, ...stat }) => (
            <button
              className="rounded-2xl border border-[#ededf3] bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-[#d8d5ff] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[#655cf5]"
              key={stat.label}
              onClick={() => setDialog({ title: stat.label, body: stat.description })}
              type="button"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl" style={{ backgroundColor: stat.bg, color: stat.color }}>
                  <Icon size={21} strokeWidth={2.2} />
                </span>
                <ChevronRight className="text-[#c8c8cf]" size={18} />
              </div>
              <p className="text-sm font-medium text-[#9697a1]">{stat.label}</p>
              <p className="mt-1 text-[26px] font-bold tracking-tight">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold" style={{ color: stat.color }}>{stat.detail}</p>
            </button>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_.75fr]">
          <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-bold">Study activity</h2>
                <p className="mt-1 text-sm text-[#999aa4]">Your learning {period.toLowerCase()}</p>
              </div>
              <select aria-label="Activity period" className="rounded-lg border border-[#e9e9ef] bg-white px-3 py-2 text-xs font-semibold text-[#777984] outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setPeriod(event.target.value)} value={period}>
                <option>This week</option>
                <option>Last week</option>
                <option>This month</option>
              </select>
            </div>
            <div className="flex h-[210px] items-end justify-between gap-2 border-b border-[#eeeef3] px-1">
              {[44, 68, 52, 82, 64, 38, 76].map((height, index) => {
                const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index];
                return (
                  <button aria-label={`${day}: ${height / 10} study hours`} aria-pressed={selectedDay === day} className="flex h-full flex-1 items-end justify-center rounded-t-lg focus-visible:outline-2 focus-visible:outline-[#655cf5]" key={day} onClick={() => { setSelectedDay(day); setDialog({ title: `${day} study activity`, body: `You studied ${height / 10} hours on ${day}. Select another day to view its activity.` }); }} type="button">
                    <span className={`w-full max-w-[42px] rounded-t-lg transition hover:opacity-80 ${selectedDay === day ? "bg-[#655cf5]" : "bg-[#dddafc]"}`} style={{ height: `${height}%` }} />
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex justify-between px-1 text-xs font-medium text-[#a1a2aa]">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}
            </div>
          </div>

          <button className="rounded-2xl border border-[#ededf3] bg-white p-5 text-left transition hover:border-[#d8d5ff] hover:shadow-lg sm:p-6" onClick={() => setDialog({ title: "Weekly goal", body: "You’ve completed 12 of your 15 planned study hours this week. Three more hours will complete your goal." })} type="button">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-bold">Weekly goal</h2>
                <p className="mt-1 text-sm text-[#999aa4]">12 of 15 hours</p>
              </div>
              <ChevronRight className="text-[#655cf5]" size={19} />
            </div>
            <div className="flex h-[210px] items-center justify-center">
              <div className="flex size-[150px] items-center justify-center rounded-full" style={{ background: "conic-gradient(#655cf5 0deg 288deg, #efeff7 288deg 360deg)" }}>
                <div className="flex size-[112px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-bold">80%</span>
                  <span className="mt-1 text-xs font-semibold text-[#999aa4]">complete</span>
                </div>
              </div>
            </div>
          </button>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold">Upcoming tasks</h2>
              <Link className="text-xs font-bold text-[#655cf5]" href="/tasks">View all</Link>
            </div>
            <div className="space-y-3">
              {[
                ["Review Biology chapter 8", "Today, 4:00 PM", "#49a977"],
                ["Complete Math practice set", "Tomorrow, 10:00 AM", "#655cf5"],
                ["Prepare History flashcards", "Dec 30, 2:00 PM", "#e39c45"],
              ].map(([task, time, color]) => (
                <Link className="flex items-center gap-3 rounded-xl border border-[#f0f0f4] p-3 transition hover:border-[#d8d5ff] hover:bg-[#fbfbff]" href="/tasks" key={task}>
                  <span className="size-3 shrink-0 rounded-full border-[3px]" style={{ borderColor: color }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{task}</span>
                    <span className="mt-1 block text-xs text-[#a0a1a9]">{time}</span>
                  </span>
                  <ChevronRight className="text-[#c5c5cd]" size={17} />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold">Recent notes</h2>
              <Link className="text-xs font-bold text-[#655cf5]" href="/notes">View all</Link>
            </div>
            <div className="space-y-3">
              {[
                ["Cell structure", "Biology", "Edited 2h ago", "#ecf7f1", "#49a977"],
                ["Quadratic equations", "Mathematics", "Edited yesterday", "#efefff", "#655cf5"],
                ["French Revolution", "History", "Edited Dec 26", "#fff4e7", "#df9842"],
              ].map(([title, subject, edited, bg, color]) => (
                <Link className="flex items-center gap-3 rounded-xl border border-[#f0f0f4] p-3 transition hover:border-[#d8d5ff] hover:bg-[#fbfbff]" href="/notes" key={title}>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: bg, color }}>
                    <FileText size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{title}</span>
                    <span className="mt-1 block text-xs text-[#a0a1a9]">{subject} · {edited}</span>
                  </span>
                  <ChevronRight className="text-[#c5c5cd]" size={17} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {dialog && (
        <Dialog onClose={() => setDialog(null)} title={dialog.title}>
          <p className="mb-5 text-sm leading-6 text-[#777984]">{dialog.body}</p>
          <button className="w-full rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white" onClick={() => dialog.title === "Flashcards" ? window.location.assign("/flashcards") : dialog.title === "Tasks done" ? window.location.assign("/tasks") : setDialog(null)} type="button">
            {dialog.title === "Flashcards" ? "Open flashcards" : dialog.title === "Tasks done" ? "Open task tracker" : "Got it"}
          </button>
        </Dialog>
      )}

      {sessionOpen && (
        <Dialog onClose={() => { setSessionOpen(false); setRunning(false); }} title="Focus session">
          <p className="text-center text-sm text-[#777984]">A focused 25-minute study session</p>
          <p aria-live="polite" className="my-5 text-center text-5xl font-bold tabular-nums tracking-tight">{minutes}:{remainingSeconds}</p>
          {seconds === 0 && <p className="mb-4 text-center text-sm font-semibold text-[#43a879]">Session complete. Great work!</p>}
          <div className="flex gap-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white" onClick={() => setRunning((active) => !active)} type="button">
              {running ? <Pause size={17} /> : <Play size={17} />}
              {running ? "Pause" : seconds === 0 ? "Start again" : "Start"}
            </button>
            <button aria-label="Reset timer" className="flex size-12 items-center justify-center rounded-xl border border-[#e9e9ef] text-[#777984]" onClick={() => { setRunning(false); setSeconds(25 * 60); }} type="button">
              <RotateCcw size={18} />
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
