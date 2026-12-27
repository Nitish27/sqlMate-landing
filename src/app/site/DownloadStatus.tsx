"use client";

import type { DownloadArtifact } from "../downloads";
import { UpdatesSignup } from "./UpdatesSignup";

interface DownloadStatusProps {
  requested: DownloadArtifact | null;
  source: string;
}

/**
 * After a click: a line that the download started, then the optional email form, closed.
 * The status line is always in the page, empty until then, so screen readers announce the change.
 */
export function DownloadStatus({ requested, source }: DownloadStatusProps) {
  return (
    <div className="download-status" data-active={requested ? "true" : undefined}>
      <p role="status">{requested ? "Installer requested. Check your browser\u2019s downloads." : ""}</p>
      {requested && (
        <details className="download-signup">
          <summary>Email me release notes <span className="muted">(optional)</span></summary>
          <UpdatesSignup artifact={requested} source={source} />
        </details>
      )}
    </div>
  );
}
