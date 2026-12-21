import { NextResponse } from "next/server";
import _ from "lodash";
import { listNotes } from "@/lib/notes";

export async function GET() {
  const notes = listNotes();
  return NextResponse.json({ totalNotes: notes.length, owners: _.uniq(notes.map((n) => n.ownerEmail)) });
}
