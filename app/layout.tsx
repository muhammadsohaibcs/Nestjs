import type { Metadata } from "next";
import Link from "next/link";
import { STUDENT } from "@/lib/student";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecureNotes",
  description: "A small notes app built with Next.js for CSC337",
};

// CSP nonces need dynamic rendering (Next.js docs: Content Security Policy guide)
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">SecureNotes</Link>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/notes">Notes</Link>
            <Link href="/about">About</Link>
            <Link href="/admin">Admin</Link>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          {STUDENT.name} &middot; {STUDENT.regNo} &middot; CSC337 Advanced Web Technologies
        </footer>
      </body>
    </html>
  );
}
