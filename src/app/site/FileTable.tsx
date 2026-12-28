"use client";

import type { FileRow } from "../downloadCopy";
import type { DownloadArtifact } from "../downloads";
import { TrackedDownloadLink } from "../TrackedDownloadLink";
import { CopyButton } from "./CopyButton";
import { downloadSource } from "./DownloadButton";

interface FileTableProps {
  caption: string;
  rows: FileRow[];
  onRequested: (artifact: DownloadArtifact) => void;
}

/** Installers with their size and SHA-256. Below 640 px each row becomes a block. */
export function FileTable({ caption, rows, onRequested }: FileTableProps) {
  return (
    <div className="data-table file-table">
      <table>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">File</th>
            <th scope="col">Size</th>
            <th scope="col">SHA-256</th>
            <th scope="col"><span className="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const what = row.kind.toLowerCase();
            return (
              <tr key={row.key}>
                <th scope="row">
                  {row.kind}
                  {row.fileName && <span className="file-name">{row.fileName}</span>}
                </th>
                <td data-label="Size" className={row.size ? "numeric-cell" : "muted"}>{row.size ?? "Not listed"}</td>
                <td data-label="SHA-256">
                  {row.sha256 ? (
                    <code id={`sha-${row.key}`} className="checksum">{row.sha256}</code>
                  ) : (
                    <span className="muted">Not listed. See the GitHub release.</span>
                  )}
                </td>
                <td className="file-actions">
                  {row.sha256 && <CopyButton text={row.sha256} label={`SHA-256 of the ${what}`} targetId={`sha-${row.key}`} />}
                  {row.artifact.href ? (
                    <TrackedDownloadLink
                      href={row.artifact.href}
                      version={row.artifact.version}
                      channel={row.artifact.channel}
                      source={downloadSource("download-page")}
                      download
                      className="button button-small"
                      onClick={() => onRequested(row.artifact)}
                    >
                      Download<span className="visually-hidden"> the {what}</span>
                    </TrackedDownloadLink>
                  ) : (
                    <span className="small muted">Download link being updated</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
