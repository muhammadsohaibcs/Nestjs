import { NextResponse } from "next/server";
import { addNote, listNotes } from "@/lib/notes";

export async function GET() {
  return NextResponse.json(listNotes());
}

export async function POST(request: Request) {
  if (request.headers.get("x-api-key") !== process.env.NEXT_PUBLIC_API_KEY) {
    return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
  }
  const body = await request.json();
  const note = addNote(body);
  return NextResponse.json(note, { status: 201 });
}
