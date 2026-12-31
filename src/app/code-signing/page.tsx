import Link from "next/link";
import { Fragment } from "react";

import { creditParts, firstSignedVersion, signingStatus, teamRoles, windowsFiles } from "../codeSigning";
import { pageMetadata } from "../pageMetadata";
import { SiteShell } from "../site/SiteShell";
import { links } from "../site/siteFacts";

const pageDescription = "sqlMate's code signing policy for Windows: the files it covers, how they are built, and who approves each signing request.";

export const metadata = pageMetadata({ path: "/code-signing/", title: "Code signing policy", description: pageDescription });

const Away = () => <span aria-hidden="true"> ↗</span>;

export default function CodeSigningPage() {
  return (
    <SiteShell>
      <article className="container page">
        <header className="page-header">
          <h1>Code signing policy</h1>
          <p className="lead">
            {creditParts.map(({ text, href }) => (
              <Fragment key={text}>{href ? <a href={href}>{text}<Away /></a> : text}</Fragment>
            ))}
          </p>
        </header>

        <div className="page-body">
          <section aria-labelledby="files">
            <h2 id="files">What this covers</h2>
            <p>The files of each Windows release:</p>
            <ul>
              {windowsFiles.map(({ name, what }) => (
                <li key={name}><code>{name}</code>, {what}</li>
              ))}
            </ul>
            <p>
              {signingStatus(firstSignedVersion)} On signed files, Windows shows SignPath Foundation as the publisher,
              because the certificate is issued to SignPath Foundation.
            </p>
            <p>The uninstaller that the setup program installs is not covered yet.</p>
            <p>
              On macOS, the app is signed and notarized by Apple, apart from this policy. See{" "}
              <a href={`${links.github}#download`}>Download in the README<Away /></a>.
            </p>
          </section>

          <section aria-labelledby="build">
            <h2 id="build">How the files are built</h2>
            <p>
              GitHub Actions builds them from the public source code in the{" "}
              <a href={links.github}>sqlMate repository<Away /></a>, on runners that GitHub hosts, with the{" "}
              <a href={`${links.github}/blob/main/.github/workflows/release-windows.yml`}>release-windows workflow<Away /></a>.
              The workflow sends the files to SignPath, and a person approves each signing request there before anything
              is signed.
            </p>
            <p>A release sends two requests: the app first, then both installers with the signed app inside.</p>
          </section>

          <section aria-labelledby="team">
            <h2 id="team">Team roles</h2>
            <p>sqlMate has one maintainer, who holds both roles.</p>
            <ul>
              {teamRoles.map(({ role, does, members }) => (
                <li key={role}>
                  <strong>{role}</strong>:{" "}
                  {members.map(({ name, href }) => <a key={name} href={href}>{name}<Away /></a>)}. They {does}.
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="privacy">
            <h2 id="privacy">Privacy</h2>
            <p>
              sqlMate sends limited usage data, on by default, and you can turn it off. The{" "}
              <Link href="/privacy/">privacy policy</Link> says what is sent, where it goes, and how to turn it off.
            </p>
          </section>
        </div>
      </article>
    </SiteShell>
  );
}
