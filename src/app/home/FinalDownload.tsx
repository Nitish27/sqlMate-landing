"use client";

import { DownloadPanel } from "../site/DownloadPanel";
import { useDownloads, usePlatform } from "../site/useDownloads";

export function FinalDownload() {
  const downloads = useDownloads();
  const platform = usePlatform();
  const version = platform === "windows" ? downloads.windows.version : downloads.macos.version;
  return (
    <section className="aside-section final-download" aria-labelledby="final-download-title">
      <div className="container">
        <h2 id="final-download-title">Download sqlMate {version}</h2>
        <DownloadPanel location="final" />
      </div>
    </section>
  );
}
