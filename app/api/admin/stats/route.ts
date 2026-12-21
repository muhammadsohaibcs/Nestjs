import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { noteCount, ownerList } from "@/lib/notes";

export async function GET(request: NextRequest) {
  const denied = requireAdmin(request); // checked here even though proxy.ts also guards pages
  if (denied) return denied;
  return NextResponse.json({ totalNotes: noteCount(), owners: ownerList() });
}
