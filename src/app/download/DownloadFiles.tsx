"use client";

import Link from "next/link";
import { useState } from "react";

import { checkCommands, fileRows, MACOS_MINIMUM, versionSentence } from "../downloadCopy";
import type { DownloadArtifact } from "../downloads";
import { CopyButton } from "../site/CopyButton";
import { downloadSource } from "../site/DownloadButton";
import { DownloadStatus } from "../site/DownloadStatus";
import { FileTable } from "../site/FileTable";
import { useDownloads } from "../site/useDownloads";

/** Everything on /download/ that comes from the download data, which can change once the live manifest loads. */
export function DownloadFiles() {
  const downloads = useDownloads();
  const [requested, setRequested] = useState<DownloadArtifact | null>(null);
  const rows = fileRows(downloads);
  const commands = checkCommands(downloads);

  return (
    <>
      <p className="lead muted">
        {versionSentence(downloads.macos.version, downloads.publishedAt)} <Link href="/release-notes/">Release notes</Link>
      </p>
      <DownloadStatus requested={requested} source={downloadSource("download-page")} />

      <section className="download-section" aria-labelledby="macos-title">
        <h2 id="macos-title">macOS</h2>
        <p>One universal app for Apple silicon and Intel. Requires macOS {MACOS_MINIMUM} or later. The app is signed and notarized by Apple.</p>
        <FileTable caption="The macOS installer" rows={rows.macos} onRequested={setRequested} />
        <p className="muted small-note">
          Open the disk image and drag sqlMate to Applications. When an update is ready, sqlMate tells you and shows its release notes.
        </p>
      </section>

      <section className="download-section" aria-labelledby="windows-title">
        <h2 id="windows-title">Windows</h2>
        <p>For 64-bit Windows. Most people want the setup program. The MSI is for managed installs.</p>
        <FileTable caption="The Windows installers" rows={rows.windows} onRequested={setRequested} />
        <div className="notice">
          <p className="notice-title">Windows may warn about an unknown publisher</p>
          <p>
            The installers are not code-signed yet, so Microsoft Defender SmartScreen may say &ldquo;Windows protected your PC&rdquo;. If you
            downloaded the installer from this page or from GitHub Releases, choose <strong>More info</strong>, then <strong>Run anyway</strong>.
          </p>
          <p>
            Windows code signing will be provided free by the SignPath Foundation, starting with the first release after they set up
            the project. See the <Link href="/code-signing/">code signing policy</Link>.
          </p>
        </div>
      </section>

      {(commands.macos || commands.windows) && (
        <section className="download-section" aria-labelledby="check-title">
          <h2 id="check-title">Check a download</h2>
          <p>Run the command for your system, then compare what it prints with the SHA-256 in the table above.</p>
          {commands.macos && (
            <div className="command">
              <p className="command-label">macOS Terminal</p>
              <div className="command-row">
                <pre id="command-macos"><code>{commands.macos}</code></pre>
                <CopyButton text={commands.macos} label="the macOS command" targetId="command-macos" />
              </div>
            </div>
          )}
          {commands.windows && (
            <div className="command">
              <p className="command-label">Windows PowerShell</p>
              <div className="command-row">
                <pre id="command-windows"><code>{commands.windows}</code></pre>
                <CopyButton text={commands.windows} label="the PowerShell command" targetId="command-windows" />
              </div>
              <p className="muted small-note">PowerShell prints the hash in capital letters. It is the same value.</p>
            </div>
          )}
        </section>
      )}
    </>
  );
}
