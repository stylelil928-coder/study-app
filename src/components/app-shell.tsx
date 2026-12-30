"use client";

import {
  Bell,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Library,
  Menu,
  Search,
  Settings,
  X,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/notes", label: "Notes", Icon: FileText },
  { href: "/flashcards", label: "Flashcards", Icon: Library },
  { href: "/tasks", label: "Task tracker", Icon: ClipboardCheck },
  { href: "/planner", label: "Study planner", Icon: CalendarDays },
  { href: "/ai", label: "AI Tutor", Icon: Sparkles },
];

export function Dialog({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17182b]/40 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="dialog-title"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        role="dialog"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold" id="dialog-title">{title}</h2>
          <button
            aria-label="Close dialog"
            className="flex size-9 items-center justify-center rounded-lg text-[#777984] hover:bg-[#f4f4f8]"
            onClick={onClose}
            type="button"
          >
            <X size={19} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notice, setNotice] = useState("Your Biology review is due today.");
  const [search, setSearch] = useState("");

  const navLink = (item: (typeof links)[number], mobile = false) => {
    const active = pathname === item.href;
    const activeClass = mobile ? "text-[#5c54df]" : "bg-[#efefff] text-[#5c54df]";
    const inactiveClass = mobile ? "text-[#858691]" : "text-[#777984] hover:bg-[#f7f7fb] hover:text-[#35363b]";
    const sizeClass = mobile
      ? "flex min-w-[62px] flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] font-semibold"
      : "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition";
    return (
      <Link
        aria-current={active ? "page" : undefined}
        className={`${sizeClass} ${active ? activeClass : inactiveClass}`}
        href={item.href}
        key={item.href}
        onClick={() => setMenuOpen(false)}
      >
        <item.Icon size={mobile ? 19 : 19} strokeWidth={2} />
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-[#202125]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[248px] flex-col border-r border-[#ececf2] bg-white px-5 py-6 lg:flex">
        <Link className="mb-9 flex items-center gap-3 px-2" href="/">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#655cf5] text-white shadow-[0_8px_20px_rgba(101,92,245,.24)]">
            <BookOpen size={21} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-bold tracking-tight">StudyHub</span>
        </Link>
        <nav aria-label="Main navigation" className="space-y-1.5">
          {links.map((item) => navLink(item))}
        </nav>
        <div className="mt-auto">
          <button
            className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[#777984] hover:bg-[#f7f7fb]"
            onClick={() => setSettingsOpen(true)}
            type="button"
          >
            <Settings size={19} /> Settings
          </button>
          <div className="mt-4 flex items-center gap-3 border-t border-[#efeff4] px-2 pt-5">
            <div className="flex size-10 items-center justify-center rounded-full bg-[#ffd7b8] text-sm font-bold text-[#9a5b2c]">AM</div>
            <div>
              <p className="text-sm font-bold">Alex Morgan</p>
              <p className="text-xs text-[#9a9ba4]">Student</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="pb-20 lg:ml-[248px] lg:pb-0">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[#ececf2] bg-white/95 px-4 backdrop-blur sm:h-[76px] sm:px-6 lg:px-9">
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex size-10 items-center justify-center rounded-xl border border-[#e9e9ef] text-[#777984] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="relative hidden max-w-[420px] flex-1 md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a2a3ab]" size={18} />
            <input
              aria-label="Search pages"
              className="w-full rounded-xl bg-[#f6f6fa] py-3 pl-11 pr-4 text-sm outline-none ring-[#655cf5] placeholder:text-[#a2a3ab] focus:ring-2"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your study space..."
              value={search}
            />
            {search && (
              <div className="absolute left-0 right-0 top-full z-40 mt-2 rounded-xl border border-[#ededf3] bg-white p-2 shadow-lg">
                {links.filter((item) => item.label.toLowerCase().includes(search.toLowerCase())).map((item) => (
                  <Link className="flex items-center gap-2 rounded-lg p-2 text-sm hover:bg-[#f7f7fb]" href={item.href} key={item.href} onClick={() => setSearch("")}>
                    <item.Icon size={17} /> {item.label}
                  </Link>
                ))}
                {links.every((item) => !item.label.toLowerCase().includes(search.toLowerCase())) && (
                  <p className="p-2 text-sm text-[#999aa4]">No matching pages</p>
                )}
              </div>
            )}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="relative">
              <button
                aria-expanded={notificationsOpen}
                aria-label="Notifications"
                className="relative flex size-10 items-center justify-center rounded-xl border border-[#e9e9ef] text-[#777984] hover:bg-[#f7f7fb]"
                onClick={() => setNotificationsOpen((open) => !open)}
                type="button"
              >
                <Bell size={18} />
                {notice && <span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#ff7b73]" />}
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 top-full z-40 mt-3 w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-[#ededf3] bg-white p-4 shadow-xl">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="font-bold">Notifications</h2>
                    {notice && <button className="text-xs font-semibold text-[#655cf5]" onClick={() => setNotice("")} type="button">Mark read</button>}
                  </div>
                  {notice ? (
                    <div className="rounded-xl bg-[#f7f7fc] p-3 text-sm">{notice}<p className="mt-1 text-xs text-[#999aa4]">A moment ago</p></div>
                  ) : <p className="py-3 text-sm text-[#999aa4]">You’re all caught up.</p>}
                </div>
              )}
            </div>
            <div className="flex size-10 items-center justify-center rounded-full bg-[#ffd7b8] text-sm font-bold text-[#9a5b2c] lg:hidden">AM</div>
          </div>
        </header>

        {menuOpen && (
          <div className="fixed inset-0 top-[68px] z-20 bg-black/20 lg:hidden" onClick={() => setMenuOpen(false)}>
            <nav aria-label="Mobile navigation" className="w-[min(300px,85vw)] space-y-1 bg-white p-4 shadow-xl" onClick={(event) => event.stopPropagation()}>
              {links.map((item) => navLink(item))}
              <button className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-[#777984]" onClick={() => { setMenuOpen(false); setSettingsOpen(true); }} type="button">
                <Settings size={19} /> Settings
              </button>
            </nav>
          </div>
        )}

        {children}
      </main>

      <nav aria-label="Mobile tabs" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-[#ececf2] bg-white px-2 pb-[env(safe-area-inset-bottom)] pt-1 lg:hidden">
        {links.map((item) => navLink(item, true))}
      </nav>

      {settingsOpen && (
        <Dialog onClose={() => setSettingsOpen(false)} title="Settings">
          <p className="mb-5 text-sm text-[#777984]">Your study preferences are ready to customize.</p>
          <label className="flex items-center justify-between rounded-xl bg-[#f7f7fb] p-3 text-sm font-medium">
            Daily study reminder
            <input aria-label="Daily study reminder" defaultChecked className="size-4 accent-[#655cf5]" type="checkbox" />
          </label>
          <button className="mt-5 w-full rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white" onClick={() => setSettingsOpen(false)} type="button">Done</button>
        </Dialog>
      )}
    </div>
  );
}
