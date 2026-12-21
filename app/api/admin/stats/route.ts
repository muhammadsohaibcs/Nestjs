import { NextResponse } from "next/server";
import { listNotes } from "@/lib/notes";

export async function GET() {
  const notes = listNotes();
  return NextResponse.json({ totalNotes: notes.length, owners: [...new Set(notes.map((n) => n.ownerEmail))] });
}
