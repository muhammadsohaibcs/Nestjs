import seed from "@/data/notes.json";

export type Note = {
  id: string;
  title: string;
  content: string;
  ownerEmail: string;
  internalNote: string;
};

// Data transfer object: the only shape allowed to reach the browser.
export type NoteSummary = { id: string; title: string };
export type NoteView = { id: string; title: string; content: string };

const globalStore = globalThis as unknown as { __notes?: Note[] };
const notes: Note[] = (globalStore.__notes ??= [...(seed as Note[])]);

export function listNoteSummaries(): NoteSummary[] {
  return notes.map(({ id, title }) => ({ id, title }));
}

export function getNoteView(id: string): NoteView | undefined {
  const n = notes.find((x) => x.id === id);
  return n && { id: n.id, title: n.title, content: n.content };
}

export function noteCount(): number {
  return notes.length;
}

export function ownerList(): string[] {
  return Array.from(new Set(notes.map((n) => n.ownerEmail)));
}

export function addNote(data: { title: string; content: string }, ownerEmail: string): NoteView {
  const note: Note = { id: String(notes.length + 1), ...data, ownerEmail, internalNote: "" };
  notes.push(note);
  return { id: note.id, title: note.title, content: note.content };
}
