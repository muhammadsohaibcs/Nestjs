import seed from "@/data/notes.json";

export type Note = {
  id: string;
  title: string;
  content: string;
  ownerEmail: string;
  internalNote: string;
};

// In-memory store, seeded from a JSON file (resets when the server restarts).
const globalStore = globalThis as unknown as { __notes?: Note[] };
const notes: Note[] = (globalStore.__notes ??= [...(seed as Note[])]);

export function listNotes(): Note[] {
  return notes;
}

export function getNote(id: string): Note | undefined {
  return notes.find((n) => n.id === id);
}

export function addNote(data: Partial<Note>): Note {
  const note = { id: String(notes.length + 1), ...data } as Note;
  notes.push(note);
  return note;
}
