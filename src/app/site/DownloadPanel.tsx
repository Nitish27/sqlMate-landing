"use client";

import Link from "next/link";
import { useState } from "react";

import { requirementLine } from "../downloadCopy";
import type { DownloadArtifact } from "../downloads";
import { DownloadButton, downloadSource, type DownloadLocation } from "./DownloadButton";
import { DownloadStatus } from "./DownloadStatus";
import { useDownloads, usePlatform } from "./useDownloads";

/** The download button, the link to every download, what the visitor is getting, and what happens after the click. */
export function DownloadPanel({ location }: { location: Exclude<DownloadLocation, "download-page"> }) {
  const [requested, setRequested] = useState<DownloadArtifact | null>(null);
  const platform = usePlatform();
  const downloads = useDownloads();

  return (
    <div className="download-panel">
      <div className="download-row">
        <DownloadButton location={location} onRequested={setRequested} />
        <Link href="/download/">{platform === "windows" ? "macOS" : "Windows"}, older versions and checksums</Link>
      </div>
      <p className="requirement-line">
        {requirementLine(platform, downloads)} <Link href="/release-notes/">Release notes</Link>
      </p>
      <DownloadStatus requested={requested} source={downloadSource(location)} />
    </div>
  );
}
