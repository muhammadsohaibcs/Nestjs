"use client";

import { useState } from "react";

export default function NoteForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.NEXT_PUBLIC_API_KEY ?? "",
      },
      body: JSON.stringify({ title, content }),
    });
    setMsg(res.ok ? "Note saved. Reload the list to see it." : `Error ${res.status}`);
    if (res.ok) { setTitle(""); setContent(""); }
  }

  return (
    <form onSubmit={submit} className="card">
      <h2>New note</h2>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Content (basic HTML allowed)" rows={4} value={content} onChange={(e) => setContent(e.target.value)} />
      <button type="submit">Save note</button>
      {msg && <p className="muted">{msg}</p>}
    </form>
  );
}
