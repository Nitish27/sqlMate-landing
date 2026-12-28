import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "./site/SiteShell";

// Next.js marks this page noindex itself; a robots entry here would add a second tag.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="container page">
        <header className="page-header">
          <h1>This page does not exist.</h1>
          <p className="lead muted">The link may be old, or the address may have a typo.</p>
        </header>
        <ul className="page-links">
          <li><Link href="/">sqlMate home</Link></li>
          <li><Link href="/download/">Download sqlMate</Link></li>
          <li><Link href="/release-notes/">Release notes</Link></li>
        </ul>
      </div>
    </SiteShell>
  );
}
