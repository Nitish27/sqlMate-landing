import { SiteShell } from "../site/SiteShell";
import { links } from "../site/siteFacts";
import { pageMetadata } from "../pageMetadata";

const pageDescription = "Read how sqlMate handles locally stored settings and credentials, direct database connections, optional AI requests, and limited usage data you can turn off.";

export const metadata = pageMetadata({ path: "/privacy/", title: "Privacy policy", description: pageDescription });

const updatedOn = "31 December 2026";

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
              The desktop app is not designed for cross-app tracking.
            </p>
            <p>
              When the desktop app starts, and every three minutes while it runs, it sends sqlMate&rsquo;s own telemetry
              service a random installation ID, the app version, your operating system, and how the app was installed.
              The service records when each installation was first and last seen. This usage data is not used for
              advertising and never includes database contents, query results, query text, hostnames, usernames, or
              passwords.
            </p>
            <p>
              From version 0.24.2 you can turn usage data off in <strong>Preferences &gt; Privacy</strong>. sqlMate also
              sends none when <code>DO_NOT_TRACK=1</code> is set in the environment it starts with, or in its per-user{" "}
              <code>.env</code> file (on macOS, <code>~/Library/Application Support/com.sqlmate.db/.env</code>; on
              Windows, <code>%APPDATA%\com.sqlmate.db\.env</code>), read when sqlMate starts.
            </p>
            <p>
              The website records which download button was clicked, for which installer and version.
            </p>
            <p>
              The telemetry service keeps no IP addresses, and nothing derived from them. It runs on Cloudflare Workers,
              so Cloudflare sees the IP address of each connection, as any host does; the service does not log requests.
              Its code, including what it stores, is public in{" "}
              <a href={`${links.github}-telemetry#what-is-stored`}>sqlMate-telemetry<span aria-hidden="true"> ↗</span></a>.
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
