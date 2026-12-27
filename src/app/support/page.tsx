import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "../site/SiteShell";
import { links } from "../site/siteFacts";

const pageTitle = "Support & Setup Help";
const pageDescription = "Get help with sqlMate for macOS and Windows. Report bugs, ask setup or database connection questions, and request features through GitHub Issues.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "sqlMate support",
    "sqlMate help",
    "database client support",
    "macOS SQL client support",
    "Windows SQL client support",
  ],
  alternates: {
    canonical: "https://sqlmate.io/support/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: "https://sqlmate.io/support/",
    title: `${pageTitle} | sqlMate`,
    description: pageDescription,
    images: [
      {
        url: "/app-icon.png",
        width: 512,
        height: 512,
        alt: "sqlMate app icon",
      },
    ],
  },
  twitter: {
    title: `${pageTitle} | sqlMate`,
    description: pageDescription,
    images: ["/app-icon.png"],
  },
};

export default function SupportPage() {
  return (
    <SiteShell>
      <article className="container page">
        <header className="page-header">
          <h1>Get help</h1>
          <p className="lead">
            sqlMate is an open-source database client for macOS and Windows. It supports PostgreSQL, MySQL, MariaDB,
            SQLite, DuckDB, Redis, and MongoDB, with read-only previews of SQL Server and ClickHouse. Questions, bugs
            and feature requests all go to the issue tracker on GitHub, so the details stay in one place.
          </p>
        </header>

        <div className="page-body">
          <section aria-labelledby="report-a-bug">
            <h2 id="report-a-bug">Report a bug</h2>
            <p>Found a crash, a connection problem or something that behaves unexpectedly? Open an issue and include:</p>
            <ul>
              <li>your operating system and its version (macOS or Windows)</li>
              <li>your sqlMate version</li>
              <li>the database you were connected to, and its version</li>
              <li>what you did, what you expected, and what happened instead</li>
              <li>the exact error message, and a screenshot if you can</li>
            </ul>
            <p><a href={links.newIssue}>Open an issue on GitHub<span aria-hidden="true"> ↗</span></a></p>
          </section>

          <section aria-labelledby="connection-problems">
            <h2 id="connection-problems">Connection problems</h2>
            <p>
              Mention which database you were connecting to (and its version), and whether SSH tunneling or SSL was
              enabled. Leave out passwords, keys and host names you do not want to share: the issue tracker is public.
            </p>
          </section>

          <section aria-labelledby="questions">
            <h2 id="questions">Questions and feature requests</h2>
            <p>
              Ask setup questions and suggest features in the same place. You can also{" "}
              <a href={links.issues}>search the existing issues<span aria-hidden="true"> ↗</span></a> first, or read the{" "}
              <a href={links.github}>README on GitHub<span aria-hidden="true"> ↗</span></a>.
            </p>
          </section>

          <section aria-labelledby="more">
            <h2 id="more">More</h2>
            <ul className="page-links">
              <li><Link href="/release-notes/">Release notes</Link></li>
              <li><Link href="/privacy/">Privacy policy</Link></li>
            </ul>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
