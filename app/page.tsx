import Link from "next/link";
import { listNotes } from "@/lib/notes";

export const dynamic = "force-dynamic";

export default function Home() {
  const count = listNotes().length;
  return (
    <>
      <h1>SecureNotes</h1>
      <p>A small notes application built with the Next.js App Router for CSC337.</p>
      <div className="card">
        <p><strong>{count}</strong> notes stored on the server.</p>
        <Link href="/notes">Browse notes &rarr;</Link>
      </div>
    </>
  );
}
