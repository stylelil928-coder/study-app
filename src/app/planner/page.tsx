"use client";

import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/app-shell";

type PlanItem = { id: number; title: string; subject: string; day: string; time: string; duration: string; done: boolean };
const initialItems: PlanItem[] = [
  { id: 1, title: "Cell structure review", subject: "Biology", day: "Mon", time: "09:00", duration: "45 min", done: true },
  { id: 2, title: "Practice problems", subject: "Mathematics", day: "Mon", time: "14:00", duration: "60 min", done: false },
  { id: 3, title: "French Revolution reading", subject: "History", day: "Tue", time: "10:30", duration: "45 min", done: false },
  { id: 4, title: "Flashcard review", subject: "Biology", day: "Thu", time: "11:00", duration: "30 min", done: false },
  { id: 5, title: "Algebra revision", subject: "Mathematics", day: "Fri", time: "13:00", duration: "60 min", done: false },
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function PlannerPage() {
  const [items, setItems] = useState(initialItems);
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState("Mon");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Biology");
  const [day, setDay] = useState("Mon");
  const [time, setTime] = useState("09:00");
  const [duration, setDuration] = useState("45 min");
  const planned = items.filter((item) => item.day === selectedDay);

  const addSession = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setItems((current) => [...current, { id: Date.now(), title: title.trim(), subject, day, time, duration, done: false }]);
    setSelectedDay(day);
    setTitle("");
    setDialogOpen(false);
  };
  const changeWeek = (offset: number) => setWeekOffset((current) => current + offset);
  const weekLabel = weekOffset === 0 ? "This week" : weekOffset > 0 ? `Week +${weekOffset}` : `Week ${weekOffset}`;

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-7 sm:px-6 lg:px-9 lg:py-9">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-[#999aa4]">Make time for what matters</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Study planner</h1>
          <p className="mt-2 text-sm text-[#888994]">Plan focused sessions throughout your week.</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white hover:bg-[#554ce8]" onClick={() => setDialogOpen(true)} type="button"><Plus size={17} /> Plan a session</button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#ededf3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0f0f4] p-4 sm:px-6 sm:py-5">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-[#655cf5]" size={20} />
            <h2 className="font-bold">{weekLabel}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="Previous week" className="flex size-9 items-center justify-center rounded-lg border border-[#e9e9ef] text-[#777984] hover:bg-[#f7f7fb]" onClick={() => changeWeek(-1)} type="button"><ChevronLeft size={18} /></button>
            <button className="rounded-lg border border-[#e9e9ef] px-3 py-2 text-xs font-semibold text-[#777984] hover:bg-[#f7f7fb]" onClick={() => { setWeekOffset(0); setSelectedDay("Mon"); }} type="button">Today</button>
            <button aria-label="Next week" className="flex size-9 items-center justify-center rounded-lg border border-[#e9e9ef] text-[#777984] hover:bg-[#f7f7fb]" onClick={() => changeWeek(1)} type="button"><ChevronRight size={18} /></button>
          </div>
        </div>

        <div aria-label="Choose a day" className="grid grid-cols-7 border-b border-[#f0f0f4]" role="tablist">
          {days.map((item, index) => {
            const count = items.filter((plan) => plan.day === item).length;
            return (
              <button aria-selected={selectedDay === item} className={`border-r border-[#f0f0f4] px-1 py-4 text-center last:border-r-0 sm:py-5 ${selectedDay === item ? "bg-[#f5f4ff]" : "hover:bg-[#fafafe]"}`} key={item} onClick={() => setSelectedDay(item)} role="tab" type="button">
                <span className={`block text-[11px] font-semibold sm:text-xs ${selectedDay === item ? "text-[#655cf5]" : "text-[#999aa4]"}`}>{item}</span>
                <span className={`mx-auto mt-2 flex size-7 items-center justify-center rounded-full text-xs font-bold sm:size-8 ${selectedDay === item ? "bg-[#655cf5] text-white" : "text-[#555660]"}`}>{index + 28 + weekOffset * 7}</span>
                <span className="mt-1 block text-[10px] text-[#999aa4]">{count ? `${count} ${count === 1 ? "session" : "sessions"}` : "—"}</span>
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold">{selectedDay} sessions</h3>
              <p className="mt-1 text-xs text-[#999aa4]">{planned.length} planned {planned.length === 1 ? "session" : "sessions"}</p>
            </div>
            <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-[#655cf5] hover:bg-[#f5f4ff]" onClick={() => { setDay(selectedDay); setDialogOpen(true); }} type="button"><Plus size={15} /> Add</button>
          </div>
          <div className="space-y-3">
            {planned.sort((a, b) => a.time.localeCompare(b.time)).map((item) => (
              <article className={`flex items-center gap-3 rounded-xl border p-3 sm:gap-4 sm:p-4 ${item.done ? "border-[#e8f3ed] bg-[#fbfefc]" : "border-[#ededf3] bg-white"}`} key={item.id}>
                <button aria-label={item.done ? `Mark ${item.title} incomplete` : `Complete ${item.title}`} aria-pressed={item.done} className={`flex size-8 shrink-0 items-center justify-center rounded-full ${item.done ? "bg-[#49a977] text-white" : "border border-[#dedee7] text-transparent hover:border-[#655cf5]"}`} onClick={() => setItems((current) => current.map((plan) => plan.id === item.id ? { ...plan, done: !plan.done } : plan))} type="button"><Check size={16} /></button>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm font-bold ${item.done ? "text-[#9b9ca5] line-through" : ""}`}>{item.title}</p>
                  <p className="mt-1 text-xs text-[#999aa4]">{item.subject}</p>
                </div>
                <span className="hidden items-center gap-1 text-xs font-semibold text-[#777984] sm:flex"><Clock3 size={14} /> {item.time} · {item.duration}</span>
                <button aria-label={`Remove ${item.title}`} className="flex size-8 items-center justify-center rounded-lg text-[#b3b3bd] hover:bg-[#fff3f3] hover:text-[#d66b6b]" onClick={() => setItems((current) => current.filter((plan) => plan.id !== item.id))} type="button"><Trash2 size={15} /></button>
              </article>
            ))}
            {planned.length === 0 && <div className="rounded-xl border border-dashed border-[#dcdce5] py-12 text-center"><p className="text-sm font-semibold">Nothing planned for {selectedDay}</p><p className="mt-1 text-xs text-[#999aa4]">Add a study session to make time for learning.</p></div>}
          </div>
        </div>
      </section>

      {dialogOpen && (
        <Dialog onClose={() => setDialogOpen(false)} title="Plan a study session">
          <form className="space-y-4" onSubmit={addSession}>
            <label className="block text-sm font-semibold">Session title
              <input autoFocus className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Review cell structure" required value={title} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm font-semibold">Subject
                <select className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] bg-white px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setSubject(event.target.value)} value={subject}>{["Biology", "Mathematics", "History", "Physics", "Other"].map((item) => <option key={item}>{item}</option>)}</select>
              </label>
              <label className="text-sm font-semibold">Day
                <select className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] bg-white px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setDay(event.target.value)} value={day}>{days.map((item) => <option key={item}>{item}</option>)}</select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="text-sm font-semibold">Start time
                <input className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setTime(event.target.value)} type="time" value={time} />
              </label>
              <label className="text-sm font-semibold">Duration
                <select className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] bg-white px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setDuration(event.target.value)} value={duration}>{["25 min", "30 min", "45 min", "60 min", "90 min"].map((item) => <option key={item}>{item}</option>)}</select>
              </label>
            </div>
            <button className="w-full rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white hover:bg-[#554ce8]" type="submit">Add to planner</button>
          </form>
        </Dialog>
      )}
    </div>
  );
}
