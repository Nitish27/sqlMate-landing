import type { Metadata } from "next";

import { SiteShell } from "../site/SiteShell";
import { links } from "../site/siteFacts";

const pageTitle = "Privacy Policy";
const pageDescription = "Read how sqlMate handles locally stored settings and credentials, direct database connections, optional AI requests, and limited first-party usage telemetry.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "sqlMate privacy policy",
    "database client privacy",
    "macOS app privacy policy",
    "Windows app privacy policy",
  ],
  alternates: {
    canonical: "https://sqlmate.io/privacy/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: "https://sqlmate.io/privacy/",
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

const updatedOn = "27 December 2026";

export default function PrivacyPage() {
  return (
    <SiteShell>
      <article className="container page">
        <header className="page-header">
          <h1>Privacy policy</h1>
          <p className="lead">
            This policy explains how the sqlMate desktop app and website handle information when you use sqlMate on macOS or Windows.
          </p>
          <p className="small muted">Last updated: {updatedOn}</p>
        </header>

        <div className="page-body">
          <section aria-labelledby="stored-locally">
            <h2 id="stored-locally">1. Information sqlMate stores locally</h2>
            <p>
              sqlMate stores saved connection settings, query history, and user interface state locally on your device
              to make the app easier to use across sessions. Database passwords, when saved, are stored through the
              operating system credential store instead of plain text storage.
            </p>
          </section>

          <section aria-labelledby="connections">
            <h2 id="connections">2. Database connections</h2>
            <p>
              sqlMate connects directly from your device to the databases you choose, including PostgreSQL, MySQL,
              MariaDB, SQLite, DuckDB, Redis, MongoDB, SQL Server, and ClickHouse. Your database traffic is not
              proxied through sqlMate-operated servers.
            </p>
          </section>

          <section aria-labelledby="ai">
            <h2 id="ai">3. AI-assisted SQL</h2>
            <p>
              If you choose to use AI-assisted SQL features, the prompt you enter and related context needed to generate
              SQL may be sent to the configured AI provider. This only happens when you actively use the AI feature.
            </p>
          </section>

          <section aria-labelledby="files">
            <h2 id="files">4. Files you select</h2>
            <p>
              sqlMate can access files you explicitly choose, such as SQLite databases, import files, SSL certificates,
              and SSH keys. These files are used to provide app functionality and are not uploaded by default to sqlMate-operated servers.
            </p>
          </section>

          <section aria-labelledby="tracking">
            <h2 id="tracking">5. Tracking and advertising</h2>
            <p>
              sqlMate does not use third-party advertising SDKs and does not sell your personal information.
              The desktop app is not designed for cross-app tracking. The sqlMate website and desktop app may
              collect limited first-party telemetry such as download-button clicks, anonymous installation identifiers,
              app version, platform, and activity timestamps to understand product usage. This telemetry is not used
              for advertising and does not include database contents, query text, or saved hostnames.
            </p>
            <p>
              If you voluntarily sign up for product updates on the website, we collect the email address and
              personal or organization usage preference you provide, along with the download platform and version.
              Signing up is optional and is not required to download or use sqlMate.
            </p>
          </section>

          <section aria-labelledby="contact">
            <h2 id="contact">6. Contact</h2>
            <p>
              If you have privacy questions about sqlMate, please contact the project through{" "}
              <a href={links.issues}>GitHub Issues<span aria-hidden="true"> ↗</span></a>.
            </p>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
