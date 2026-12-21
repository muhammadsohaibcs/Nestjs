import { listNotes } from "@/lib/notes";
import NoteSearch from "@/components/NoteSearch";
import NoteForm from "@/components/NoteForm";

export const dynamic = "force-dynamic"; // always read the latest notes

export default function NotesPage() {
  const notes = listNotes(); // Server Component loads the data
  return (
    <>
      <h1>Notes</h1>
      <NoteSearch notes={notes} />
      <NoteForm />
    </>
  );
}
