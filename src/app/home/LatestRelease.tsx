import Link from "next/link";

import { latestRelease } from "../latestRelease";
import { releases } from "../releaseNotes";
import { RichText } from "../site/RichText";

export function LatestRelease() {
  const latest = latestRelease(releases);
  const count = latest.monthCount === 1 ? "One release" : `${latest.monthCount} releases`;
  return (
    <section className="aside-section" aria-labelledby="latest-release-title">
      <div className="container aside-grid">
        <div className="aside-heading">
          <h2 id="latest-release-title">Latest release.</h2>
          <p className="muted">
            {count} in {latest.month}. Every change, with its limits, is in the <Link href="/release-notes/">release notes</Link>.
          </p>
        </div>
        <div className="aside-body">
          <h3>sqlMate {latest.version}</h3>
          <p className="small muted">{latest.date}</p>
          <p className="release-summary">{latest.summary}</p>
          <ul className="release-items">
            {latest.items.map(({ title, text }) => (
              <li key={text}>
                {title && <strong>{title}. </strong>}
                <RichText text={text} />
              </li>
            ))}
          </ul>
          <p className="release-more">
            <Link href={`/release-notes/#v${latest.version}`}>Read the {latest.version} notes</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
