import {
  Bell,
  BookOpen,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  FileText,
  Flame,
  LayoutDashboard,
  Library,
  Menu,
  Search,
  Settings,
  StickyNote,
  TimerReset,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export default function Home() {
  const navItems: Array<[LucideIcon, string, boolean]> = [
    [LayoutDashboard, "Dashboard", true],
    [StickyNote, "Notes", false],
    [Library, "Flashcards", false],
    [ClipboardCheck, "Task Tracker", false],
    [CircleHelp, "Quiz Generator", false],
  ];

  const stats: Array<[LucideIcon, string, string, string, string, string]> = [
    [TimerReset, "Study streak", "12 days", "#fff3df", "#e69a38", "Keep it going!"],
    [Clock3, "Study time", "6h 40m", "#ececff", "#655cf5", "This week"],
    [ClipboardCheck, "Tasks done", "18 / 24", "#e8f7f0", "#43a879", "75% complete"],
    [Flame, "Flashcards", "128", "#ffeceb", "#e56b64", "Reviewed today"],
  ];

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-[#202125]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[248px] flex-col border-r border-[#ececf2] bg-white px-5 py-6 lg:flex">
        <div className="mb-9 flex items-center gap-3 px-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#655cf5] text-white shadow-[0_8px_20px_rgba(101,92,245,.24)]">
            <BookOpen size={21} strokeWidth={2.2} />
          </div>
          <span className="text-xl font-bold tracking-tight">StudyHub</span>
        </div>

        <nav className="space-y-1.5">
          {navItems.map(([Icon, label, active]) => (
            <a
              key={String(label)}
              href="#"
              className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${
                active
                  ? "bg-[#efefff] text-[#5c54df]"
                  : "text-[#777984] hover:bg-[#f7f7fb] hover:text-[#35363b]"
              }`}
            >
              <Icon size={19} strokeWidth={2} />
              {String(label)}
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-1.5">
          <a href="#" className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[#777984] hover:bg-[#f7f7fb]">
            <Settings size={19} />
            Settings
          </a>
          <div className="mt-4 flex items-center gap-3 border-t border-[#efeff4] px-2 pt-5">
            <div className="flex size-10 items-center justify-center rounded-full bg-[#ffd7b8] text-sm font-bold text-[#9a5b2c]">AM</div>
            <div className="min-w-0">
              <p className="text-sm font-bold">Alex Morgan</p>
              <p className="text-xs text-[#9a9ba4]">Student</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="lg:ml-[248px]">
        <header className="flex h-[76px] items-center justify-between border-b border-[#ececf2] bg-white px-5 lg:px-9">
          <button className="flex size-10 items-center justify-center rounded-xl border border-[#e9e9ef] lg:hidden" aria-label="Open menu">
            <Menu size={20} />
          </button>
          <div className="hidden max-w-[420px] flex-1 items-center gap-3 rounded-xl bg-[#f6f6fa] px-4 py-3 text-[#a2a3ab] md:flex">
            <Search size={18} />
            <span className="text-sm">Search your study space...</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative flex size-10 items-center justify-center rounded-xl border border-[#e9e9ef] text-[#777984]" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#ff7b73]" />
            </button>
            <div className="flex size-10 items-center justify-center rounded-full bg-[#ffd7b8] text-sm font-bold text-[#9a5b2c] lg:hidden">AM</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1180px] px-5 py-7 lg:px-9 lg:py-9">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="mb-1 text-sm font-medium text-[#999aa4]">Monday, December 28</p>
              <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Good morning, Alex!</h1>
            </div>
            <button className="hidden rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(101,92,245,.18)] sm:block">
              Start studying
            </button>
          </div>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(([Icon, label, value, bg, color, detail]) => (
              <article key={String(label)} className="rounded-2xl border border-[#ededf3] bg-white p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl" style={{ backgroundColor: String(bg), color: String(color) }}>
                    <Icon size={21} strokeWidth={2.2} />
                  </div>
                  <ChevronRight size={18} className="text-[#c8c8cf]" />
                </div>
                <p className="text-sm font-medium text-[#9697a1]">{String(label)}</p>
                <p className="mt-1 text-[26px] font-bold tracking-tight">{String(value)}</p>
                <p className="mt-2 text-xs font-semibold" style={{ color: String(color) }}>{String(detail)}</p>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_.75fr]">
            <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Study activity</h2>
                  <p className="mt-1 text-sm text-[#999aa4]">Your learning this week</p>
                </div>
                <button className="rounded-lg border border-[#e9e9ef] px-3 py-2 text-xs font-semibold text-[#777984]">This week</button>
              </div>
              <div className="flex h-[210px] items-end justify-between gap-2 border-b border-[#eeeef3] px-1">
                {[44, 68, 52, 82, 64, 38, 76].map((height, index) => (
                  <div key={index} className="flex h-full flex-1 items-end justify-center">
                    <div
                      className={`w-full max-w-[42px] rounded-t-lg ${index === 3 ? "bg-[#655cf5]" : "bg-[#dddafc]"}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex justify-between px-1 text-xs font-medium text-[#a1a2aa]">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}
              </div>
            </div>

            <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Weekly goal</h2>
                  <p className="mt-1 text-sm text-[#999aa4]">12 of 15 hours</p>
                </div>
                <button className="text-[#655cf5]" aria-label="View goal"><ChevronRight size={19} /></button>
              </div>
              <div className="flex h-[210px] items-center justify-center">
                <div
                  className="flex size-[150px] items-center justify-center rounded-full"
                  style={{ background: "conic-gradient(#655cf5 0deg 288deg, #efeff7 288deg 360deg)" }}
                >
                  <div className="flex size-[112px] flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-3xl font-bold">80%</span>
                    <span className="mt-1 text-xs font-semibold text-[#999aa4]">complete</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-bold">Upcoming tasks</h2>
                <button className="text-xs font-bold text-[#655cf5]">View all</button>
              </div>
              <div className="space-y-3">
                {[
                  ["Review Biology chapter 8", "Today, 4:00 PM", "#49a977"],
                  ["Complete Math practice set", "Tomorrow, 10:00 AM", "#655cf5"],
                  ["Prepare History flashcards", "Dec 30, 2:00 PM", "#e39c45"],
                ].map(([task, time, color]) => (
                  <div key={task} className="flex items-center gap-3 rounded-xl border border-[#f0f0f4] p-3">
                    <span className="size-3 shrink-0 rounded-full border-[3px]" style={{ borderColor: color }} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{task}</p>
                      <p className="mt-1 text-xs text-[#a0a1a9]">{time}</p>
                    </div>
                    <ChevronRight size={17} className="text-[#c5c5cd]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-bold">Recent notes</h2>
                <button className="text-xs font-bold text-[#655cf5]">View all</button>
              </div>
              <div className="space-y-3">
                {[
                  ["Cell structure", "Biology", "Edited 2h ago", "#ecf7f1", "#49a977"],
                  ["Quadratic equations", "Mathematics", "Edited yesterday", "#efefff", "#655cf5"],
                  ["French Revolution", "History", "Edited Dec 26", "#fff4e7", "#df9842"],
                ].map(([title, subject, edited, bg, color]) => (
                  <div key={title} className="flex items-center gap-3 rounded-xl border border-[#f0f0f4] p-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: bg, color }}>
                      <FileText size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{title}</p>
                      <p className="mt-1 text-xs text-[#a0a1a9]">{subject} · {edited}</p>
                    </div>
                    <ChevronRight size={17} className="text-[#c5c5cd]" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
