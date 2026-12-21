import { NextResponse, type NextRequest } from "next/server";
import { addNote, listNoteSummaries } from "@/lib/notes";
import { requireAdmin, sameOrigin } from "@/lib/auth";
import { noteSchema } from "@/lib/validation";

export async function GET() {
  return NextResponse.json(listNoteSummaries());
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const denied = requireAdmin(request);
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body must be valid JSON" }, { status: 400 });
  }
  const parsed = noteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })) },
      { status: 400 },
    );
  }
  return NextResponse.json(addNote(parsed.data, "admin@securenotes.test"), { status: 201 });
}
