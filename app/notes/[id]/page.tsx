import { notFound } from "next/navigation";
import { getNote } from "@/lib/notes";

export const dynamic = "force-dynamic";

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = getNote(id);
  if (!note) notFound();
  return (
    <>
      <h1>{note.title}</h1>
      <div className="card note-body" dangerouslySetInnerHTML={{ __html: note.content }} />
      <p className="muted">Note #{note.id}</p>
    </>
  );
}
