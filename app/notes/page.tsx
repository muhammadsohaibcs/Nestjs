import { listNoteSummaries } from "@/lib/notes";
import NoteSearch from "@/components/NoteSearch";
import NoteForm from "@/components/NoteForm";

export const dynamic = "force-dynamic"; // always read the latest notes

export default function NotesPage() {
  const notes = listNoteSummaries(); // only id + title cross the Server/Client boundary
  return (
    <>
      <h1>Notes</h1>
      <NoteSearch notes={notes} />
      <NoteForm />
    </>
  );
}
