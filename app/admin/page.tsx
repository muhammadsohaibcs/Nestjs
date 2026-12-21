import { listNotes } from "@/lib/notes";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const notes = listNotes();
  return (
    <>
      <h1>Admin dashboard</h1>
      <div className="card">
        <p>Total notes: <strong>{notes.length}</strong></p>
        <p className="muted">Stats API: <code>/api/admin/stats</code></p>
      </div>
    </>
  );
}
