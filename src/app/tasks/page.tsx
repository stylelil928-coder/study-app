"use client";

import { CalendarDays, Check, Circle, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

type Task = { id: number; title: string; subject: string; due: string; done: boolean };
const initialTasks: Task[] = [
  { id: 1, title: "Review Biology chapter 8", subject: "Biology", due: "Today", done: false },
  { id: 2, title: "Complete Math practice set", subject: "Mathematics", due: "Tomorrow", done: false },
  { id: 3, title: "Prepare History flashcards", subject: "History", due: "Dec 30", done: false },
  { id: 4, title: "Read about cell division", subject: "Biology", due: "Yesterday", done: true },
  { id: 5, title: "Revise algebra notes", subject: "Mathematics", due: "Dec 26", done: true },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState<"All" | "To do" | "Completed">("All");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Biology");
  const [due, setDue] = useState("");
  const doneCount = tasks.filter((task) => task.done).length;
  const visibleTasks = useMemo(() => tasks.filter((task) =>
    filter === "All" || (filter === "Completed" ? task.done : !task.done),
  ), [filter, tasks]);

  const addTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTasks((current) => [{ id: Date.now(), title: title.trim(), subject, due: due || "No due date", done: false }, ...current]);
    setTitle("");
    setDue("");
    setFilter("All");
  };
  const toggleTask = (id: number) => setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));

  return (
    <div className="mx-auto max-w-[1050px] px-5 py-7 sm:px-6 lg:px-9 lg:py-9">
      <div className="mb-7">
        <p className="mb-1 text-sm font-medium text-[#999aa4]">Stay on top of your learning</p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Task tracker</h1>
        <p className="mt-2 text-sm text-[#888994]">{doneCount} of {tasks.length} tasks completed</p>
      </div>

      <form className="mb-6 grid gap-3 rounded-2xl border border-[#ededf3] bg-white p-4 sm:grid-cols-[1fr_170px_160px_auto] sm:items-end sm:p-5" onSubmit={addTask}>
        <label className="text-sm font-semibold">New task
          <input className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setTitle(event.target.value)} placeholder="What do you need to study?" required value={title} />
        </label>
        <label className="text-sm font-semibold">Subject
          <select className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] bg-white px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setSubject(event.target.value)} value={subject}>
            {["Biology", "Mathematics", "History", "Physics", "Other"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Due date
          <input className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setDue(event.target.value)} type="date" value={due} />
        </label>
        <button className="flex items-center justify-center gap-2 rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white hover:bg-[#554ce8]" type="submit"><Plus size={17} /> Add task</button>
      </form>

      <section className="rounded-2xl border border-[#ededf3] bg-white p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">Your tasks</h2>
          <div aria-label="Filter tasks" className="flex rounded-xl bg-[#f5f5f9] p-1" role="group">
            {(["All", "To do", "Completed"] as const).map((item) => (
              <button aria-pressed={filter === item} className={`rounded-lg px-3 py-2 text-xs font-semibold ${filter === item ? "bg-white text-[#5c54df] shadow-sm" : "text-[#858691]"}`} key={item} onClick={() => setFilter(item)} type="button">{item}</button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {visibleTasks.map((task) => (
            <div className="flex items-center gap-3 rounded-xl border border-[#f0f0f4] p-3 sm:p-4" key={task.id}>
              <button aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} aria-pressed={task.done} className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${task.done ? "border-[#49a977] bg-[#49a977] text-white" : "border-[#d4d4de] text-transparent hover:border-[#655cf5]"}`} onClick={() => toggleTask(task.id)} type="button">
                {task.done ? <Check size={14} /> : <Circle size={14} />}
              </button>
              <div className="min-w-0 flex-1">
                <p className={`truncate text-sm font-semibold ${task.done ? "text-[#a1a2aa] line-through" : "text-[#33343a]"}`}>{task.title}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#999aa4]">{task.subject}<span>·</span><span className="inline-flex items-center gap-1"><CalendarDays size={13} />{task.due}</span></p>
              </div>
              <span className={`hidden rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-block ${task.done ? "bg-[#e8f7f0] text-[#398e66]" : "bg-[#fff4e7] text-[#bf8231]"}`}>{task.done ? "Done" : "In progress"}</span>
              <button aria-label={`Delete ${task.title}`} className="flex size-9 items-center justify-center rounded-lg text-[#b3b3bd] hover:bg-[#fff3f3] hover:text-[#d66b6b]" onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))} type="button"><Trash2 size={16} /></button>
            </div>
          ))}
          {visibleTasks.length === 0 && <p className="py-12 text-center text-sm text-[#999aa4]">No tasks in this view. Add one above.</p>}
        </div>
      </section>
    </div>
  );
}
