import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

/** Call at the top of every protected Route Handler. Returns a 401 response, or null if allowed. */
export function requireAdmin(request: NextRequest): NextResponse | null {
  if (!verifySession(request.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  return null;
}

/** Reject cross-site form posts: the Origin header must match this host. */
export function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  return origin === null || new URL(origin).host === request.headers.get("host");
}
