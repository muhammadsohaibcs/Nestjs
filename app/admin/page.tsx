import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { noteCount } from "@/lib/notes";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Authorization is re-checked here; proxy.ts alone is not trusted.
  const jar = await cookies();
  if (!verifySession(jar.get(SESSION_COOKIE)?.value)) redirect("/login");
  return (
    <>
      <h1>Admin dashboard</h1>
      <div className="card">
        <p>Total notes: <strong>{noteCount()}</strong></p>
        <p className="muted">Stats API: <code>/api/admin/stats</code></p>
      </div>
    </>
  );
}
