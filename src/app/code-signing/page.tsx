import Link from "next/link";

import { windowsFiles } from "../codeSigning";
import { pageMetadata } from "../pageMetadata";
import { SiteShell } from "../site/SiteShell";
import { links } from "../site/siteFacts";

const pageDescription =
  "Which sqlMate downloads are code-signed: the macOS app is signed and notarized by Apple, and the Windows files are not code-signed yet.";

export const metadata = pageMetadata({ path: "/code-signing/", title: "Code signing", description: pageDescription });

const Away = () => <span aria-hidden="true"> ↗</span>;

export default function CodeSigningPage() {
  return (
    <SiteShell>
      <article className="container page">
        <header className="page-header">
          <h1>Code signing</h1>
          <p className="lead">The macOS app is signed and notarized by Apple. The Windows files are not code-signed yet.</p>
        </header>

        <div className="page-body">
          <section aria-labelledby="windows">
            <h2 id="windows">Windows</h2>
            <p>Each Windows release has these files:</p>
            <ul>
              {windowsFiles.map(({ name, what }) => (
                <li key={name}><code>{name}</code>, {what}</li>
              ))}
            </ul>
            <p>
              They are not code-signed yet, so Microsoft Defender SmartScreen may say &ldquo;Windows protected your PC&rdquo;, and
              Windows may warn about an unknown publisher. If you downloaded the installer from the{" "}
              <Link href="/download/">download page</Link> or from{" "}
              <a href={links.releases}>GitHub Releases<Away /></a>, choose <strong>More info</strong>, then <strong>Run anyway</strong>.
            </p>
            <p>
              To make sure a file is the one published, follow <Link href="/download/#check-title">Check a download</Link> on the
              download page.
            </p>
          </section>

          <section aria-labelledby="build">
            <h2 id="build">How the Windows files are built</h2>
            <p>
              GitHub Actions builds them from the public source code in the{" "}
              <a href={links.github}>sqlMate repository<Away /></a>, on runners that GitHub hosts, with the{" "}
              <a href={`${links.github}/blob/main/.github/workflows/release-windows.yml`}>release-windows workflow<Away /></a>.
            </p>
          </section>

          <section aria-labelledby="macos">
            <h2 id="macos">macOS</h2>
            <p>
              The app is signed and notarized by Apple. See{" "}
              <a href={`${links.github}#download`}>Download in the README<Away /></a>.
            </p>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
