import type { Metadata } from "next";

import { formatReleaseDate } from "../formatting";
import { releases } from "../releaseNotes";
import { CopyButton } from "../site/CopyButton";
import { feedAlternate, links } from "../site/siteFacts";
import { SiteShell } from "../site/SiteShell";
import { NewestDownload } from "./NewestDownload";

const PAGE_URL = "https://sqlmate.io/release-notes/";
const title = "Release notes";
const description = "What is new, improved and fixed in each sqlMate release, newest first, with what each release does not do yet.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["sqlMate release notes", "sqlMate changelog", "sqlMate new features", "SQL client updates"],
  alternates: { canonical: PAGE_URL, types: feedAlternate },
  openGraph: {
    url: PAGE_URL,
    title: `${title} | sqlMate`,
    description,
    images: [{ url: "/app-icon.png", width: 512, height: 512, alt: "sqlMate app icon" }],
  },
  twitter: { title: `${title} | sqlMate`, description, images: ["/app-icon.png"] },
};

/** Text between backticks is code. */
const withCode = (text: string) => text.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));

/** Item titles are written without a full stop; on the page they run into the text. */
const runIn = (itemTitle: string) => (/[.?!]$/.test(itemTitle) ? itemTitle : `${itemTitle}.`);

export default function ReleaseNotesPage() {
  const newest = releases[0];
  const oldest = releases[releases.length - 1];
  return (
    <SiteShell>
      <div className="container page release-page">
        <header className="page-header">
          <h1>Release notes</h1>
          <p className="lead muted">
            Every sqlMate release, newest first, with what it does not do yet. When an update is ready, the app tells you and
            shows its notes. New releases also arrive in the <a href={links.feed}>RSS feed</a>.
          </p>
        </header>

        <div className="release-layout">
          <nav className="version-rail" aria-label="Versions">
            <ol>
              {releases.map(({ version, date }) => (
                <li key={version}>
                  <a href={`#v${version}`}>
                    <span className="version-rail-number">{version}</span>{" "}
                    <span className="version-rail-date">{formatReleaseDate(date)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="release-list">
            {releases.map(({ version, date, summary, sections }) => (
              <article key={version} id={`v${version}`} className="release-entry" aria-labelledby={`v${version}-title`}>
                <div className="release-entry-head">
                  <h2 id={`v${version}-title`}>sqlMate {version}</h2>
                  <div className="release-entry-copy">
                    <CopyButton
                      text={`${PAGE_URL}#v${version}`}
                      label={`the link to sqlMate ${version}`}
                      idleText="Copy link"
                      hiddenText={`to sqlMate ${version}`}
                    />
                  </div>
                </div>
                <p className="release-entry-date"><time dateTime={date}>{formatReleaseDate(date)}</time></p>
                <p className="release-entry-summary">{withCode(summary)}</p>

                {sections.map(({ title: sectionTitle, intro, items, outro }) => (
                  <section key={sectionTitle} className="release-entry-section">
                    <h3>{sectionTitle}</h3>
                    {intro && <p>{withCode(intro)}</p>}
                    <ul>
                      {items.map((item) => (
                        <li key={item.text}>
                          {item.title && <><strong>{runIn(item.title)}</strong>{" "}</>}
                          {withCode(item.text)}
                        </li>
                      ))}
                    </ul>
                    {outro && <p>{withCode(outro)}</p>}
                  </section>
                ))}

                {version === newest.version && <NewestDownload version={version} />}
              </article>
            ))}

            <p className="release-older muted">
              Releases before {oldest.version} are on{" "}
              <a href={links.releases}>GitHub Releases<span aria-hidden="true">&nbsp;↗</span></a>.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
