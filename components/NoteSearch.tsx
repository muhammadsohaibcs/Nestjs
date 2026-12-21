"use client";

import Link from "next/link";
import { useState } from "react";
import type { NoteSummary } from "@/lib/notes";

export default function NoteSearch({ notes }: { notes: NoteSummary[] }) {
  const [query, setQuery] = useState("");
  const shown = notes.filter((n) => n.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <input
        placeholder="Search notes by title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search notes"
      />
      {shown.map((n) => (
        <div className="card" key={n.id}>
          <Link href={`/notes/${n.id}`}>{n.title}</Link>
        </div>
      ))}
      {shown.length === 0 && <p className="muted">No notes match your search.</p>}
    </>
  );
}
