"use client";

import { downloadLabel } from "../downloadCopy";
import type { DownloadArtifact } from "../downloads";
import { TrackedDownloadLink } from "../TrackedDownloadLink";
import { useDownloads, usePlatform } from "./useDownloads";

export type DownloadLocation = "hero" | "final" | "download-page";

// The Worker counts clicks by source. It knows landing-hero and landing-download, so the final row and
// the download page share landing-download until a new source is confirmed there (design doc, question 5).
const sources: Record<DownloadLocation, string> = { hero: "landing-hero", final: "landing-download", "download-page": "landing-download" };

export const downloadSource = (location: DownloadLocation) => sources[location];

interface DownloadButtonProps {
  location: DownloadLocation;
  onRequested?: (artifact: DownloadArtifact) => void;
}

/** One button for the visitor's platform: macOS, or Windows. Everyone else is offered macOS and the download page. */
export function DownloadButton({ location, onRequested }: DownloadButtonProps) {
  const platform = usePlatform();
  const downloads = useDownloads();
  const artifact = platform === "windows" ? downloads.windows : downloads.macos;
  const label = downloadLabel(platform);
  const statusId = `download-unavailable-${location}`;

  if (!artifact.href) {
    return (
      <span className="download-button">
        <button type="button" className="button" disabled aria-describedby={statusId}>{label}</button>
        <span id={statusId} className="small muted">Download link being updated</span>
      </span>
    );
  }

  return (
    <TrackedDownloadLink
      href={artifact.href}
      version={artifact.version}
      channel={artifact.channel}
      source={sources[location]}
      download
      className="button"
      onClick={() => onRequested?.(artifact)}
    >
      {label}
    </TrackedDownloadLink>
  );
}
