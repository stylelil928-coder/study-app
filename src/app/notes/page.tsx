"use client";

import { FilePlus2, FileText, Pencil, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Dialog } from "@/components/app-shell";

type Note = { id: number; title: string; subject: string; body: string; updated: string };

const initialNotes: Note[] = [
  { id: 1, title: "Cell structure", subject: "Biology", body: "The cell membrane controls what enters and leaves the cell. The nucleus contains DNA and directs cell activity. Mitochondria release energy through cellular respiration.", updated: "Today" },
  { id: 2, title: "Quadratic equations", subject: "Mathematics", body: "Standard form: ax² + bx + c = 0. The quadratic formula is x = (-b ± √(b² - 4ac)) / 2a. The discriminant tells us how many real roots the equation has.", updated: "Yesterday" },
  { id: 3, title: "French Revolution", subject: "History", body: "Key causes included social inequality, financial crisis, and Enlightenment ideas. The Estates-General met in 1789, followed by the storming of the Bastille on July 14.", updated: "Dec 26" },
  { id: 4, title: "Kinematics formulas", subject: "Physics", body: "For constant acceleration: v = u + at, s = ut + ½at², and v² = u² + 2as. Define a positive direction before substituting values.", updated: "Dec 24" },
];

export default function NotesPage() {
  const [notes, setNotes] = useState(initialNotes);
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All subjects");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [noteSubject, setNoteSubject] = useState("Biology");
  const [body, setBody] = useState("");

  const visibleNotes = useMemo(() => notes.filter((note) =>
    (subject === "All subjects" || note.subject === subject)
    && `${note.title} ${note.subject} ${note.body}`.toLowerCase().includes(query.toLowerCase()),
  ), [notes, query, subject]);
  const selectedNote = notes.find((note) => note.id === selectedId);

  const openNew = () => {
    setEditing(null);
    setTitle("");
    setNoteSubject("Biology");
    setBody("");
    setEditorOpen(true);
  };
  const openEdit = (note: Note) => {
    setEditing(note);
    setTitle(note.title);
    setNoteSubject(note.subject);
    setBody(note.body);
    setEditorOpen(true);
  };
  const saveNote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const saved: Note = { id: editing?.id ?? Date.now(), title: title.trim(), subject: noteSubject, body: body.trim(), updated: "Just now" };
    setNotes((current) => editing ? current.map((note) => note.id === editing.id ? saved : note) : [saved, ...current]);
    setSelectedId(saved.id);
    setEditing(null);
    setEditorOpen(false);
  };

  return (
    <div className="mx-auto max-w-[1180px] px-5 py-7 sm:px-6 lg:px-9 lg:py-9">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-[#999aa4]">Your study library</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Notes</h1>
          <p className="mt-2 text-sm text-[#888994]">{notes.length} notes across your subjects</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-[#655cf5] px-4 py-3 text-sm font-bold text-white hover:bg-[#554ce8]" onClick={openNew} type="button">
          <FilePlus2 size={17} /> New note
        </button>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <label className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a2a3ab]" size={17} />
          <input aria-label="Search notes" className="w-full rounded-xl border border-[#ececf2] bg-white py-3 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setQuery(event.target.value)} placeholder="Search notes..." value={query} />
        </label>
        <select aria-label="Filter by subject" className="rounded-xl border border-[#ececf2] bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setSubject(event.target.value)} value={subject}>
          {["All subjects", "Biology", "Mathematics", "History", "Physics"].map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(260px,.8fr)_minmax(0,1.5fr)]">
        <section aria-label="Note list" className="space-y-3">
          {visibleNotes.map((note) => (
            <button className={`w-full rounded-2xl border p-4 text-left transition ${selectedId === note.id ? "border-[#c9c5ff] bg-[#f7f6ff]" : "border-[#ededf3] bg-white hover:border-[#d8d5ff]"}`} key={note.id} onClick={() => setSelectedId(note.id)} type="button">
              <span className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#efefff] text-[#655cf5]"><FileText size={18} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{note.title}</span>
                  <span className="mt-1 block text-xs text-[#8d8e98]">{note.subject} · {note.updated}</span>
                  <span className="mt-2 line-clamp-2 block text-xs leading-5 text-[#999aa4]">{note.body}</span>
                </span>
              </span>
            </button>
          ))}
          {visibleNotes.length === 0 && <p className="rounded-2xl border border-dashed border-[#dcdce5] bg-white p-6 text-center text-sm text-[#999aa4]">No notes match this search.</p>}
        </section>

        <article className="min-h-[400px] rounded-2xl border border-[#ededf3] bg-white p-5 sm:p-7">
          {selectedNote ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f0f0f4] pb-5">
                <div>
                  <span className="rounded-full bg-[#efefff] px-3 py-1 text-xs font-semibold text-[#655cf5]">{selectedNote.subject}</span>
                  <h2 className="mt-4 text-xl font-bold">{selectedNote.title}</h2>
                  <p className="mt-1 text-xs text-[#999aa4]">Updated {selectedNote.updated}</p>
                </div>
                <div className="flex gap-2">
                  <button aria-label="Edit note" className="flex size-9 items-center justify-center rounded-lg border border-[#ededf3] text-[#777984] hover:bg-[#f7f7fb]" onClick={() => openEdit(selectedNote)} type="button"><Pencil size={16} /></button>
                  <button aria-label="Delete note" className="flex size-9 items-center justify-center rounded-lg border border-[#ededf3] text-[#d66b6b] hover:bg-[#fff3f3]" onClick={() => { setNotes((current) => current.filter((note) => note.id !== selectedNote.id)); setSelectedId(notes.find((note) => note.id !== selectedNote.id)?.id ?? null); }} type="button"><Trash2 size={16} /></button>
                </div>
              </div>
              <p className="whitespace-pre-wrap pt-5 text-sm leading-7 text-[#555660]">{selectedNote.body}</p>
            </>
          ) : (
            <div className="flex h-full min-h-[350px] flex-col items-center justify-center text-center">
              <FileText className="mb-3 text-[#b8b8c5]" size={30} />
              <h2 className="font-bold">Choose a note</h2>
              <p className="mt-1 text-sm text-[#999aa4]">Select a note or create a new one to get started.</p>
            </div>
          )}
        </article>
      </div>

      {editorOpen && (
        <Dialog onClose={() => setEditorOpen(false)} title={editing ? "Edit note" : "Create a note"}>
          <form className="space-y-4" onSubmit={saveNote}>
            <label className="block text-sm font-semibold">Title
              <input autoFocus className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Cell structure" required value={title} />
            </label>
            <label className="block text-sm font-semibold">Subject
              <select className="mt-1.5 w-full rounded-xl border border-[#e8e8ef] bg-white px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setNoteSubject(event.target.value)} value={noteSubject}>
                {["Biology", "Mathematics", "History", "Physics"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block text-sm font-semibold">Notes
              <textarea className="mt-1.5 min-h-32 w-full resize-y rounded-xl border border-[#e8e8ef] px-3 py-2.5 font-normal outline-none focus:ring-2 focus:ring-[#655cf5]" onChange={(event) => setBody(event.target.value)} placeholder="Write your notes here..." required value={body} />
            </label>
            <div className="flex justify-end gap-2 pt-1">
              <button className="rounded-xl border border-[#e8e8ef] px-4 py-2.5 text-sm font-semibold" onClick={() => setEditorOpen(false)} type="button">Cancel</button>
              <button className="rounded-xl bg-[#655cf5] px-4 py-2.5 text-sm font-bold text-white" type="submit">Save note</button>
            </div>
          </form>
        </Dialog>
      )}
    </div>
  );
}
