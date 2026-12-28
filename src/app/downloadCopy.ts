import type { DownloadArtifact, Downloads } from "./downloads.ts";
import { formatFileSize, formatReleaseDate } from "./formatting.ts";
import type { Platform } from "./platform.ts";

/** LSMinimumSystemVersion in the v0.24.0 app bundle. Check it again when the app's Tauri config changes. */
export const MACOS_MINIMUM = "10.13";

export const downloadLabel = (platform: Platform) => (platform === "windows" ? "Download for Windows" : "Download for macOS");

function releaseDate(publishedAt: string | undefined): string | null {
  if (!publishedAt) return null;
  try {
    return formatReleaseDate(publishedAt.slice(0, 10));
  } catch {
    return null;
  }
}

/** "Version 0.24.0, released 26 December 2026." The date is left out when it is not known. */
export function versionSentence(version: string, publishedAt: string | undefined): string {
  const date = releaseDate(publishedAt);
  return `Version ${version}${date ? `, released ${date}` : ""}.`;
}

/** The line under a download button. A size or date that is not known is left out. */
export function requirementLine(platform: Platform, downloads: Downloads): string {
  const artifact = platform === "windows" ? downloads.windows : downloads.macos;
  const size = artifact.size === undefined ? "" : `, ${formatFileSize(artifact.size)}`;
  const version = versionSentence(artifact.version, downloads.publishedAt);
  if (platform === "windows") {
    return `${version} Installer for 64-bit Windows${size}. It is not code-signed yet, so Windows may warn about an unknown publisher.`;
  }
  return `${version} Universal app for Apple silicon and Intel${size}. Requires macOS ${MACOS_MINIMUM} or later.`;
}

export interface FileRow {
  key: "macos" | "windows" | "windowsMsi";
  kind: string;
  /** The installer's file name, from its link; null when there is no link. */
  fileName: string | null;
  artifact: DownloadArtifact;
  /** Shown only when known for the file at the link; null otherwise. */
  size: string | null;
  sha256: string | null;
}

const fileName = (href: string | null) => {
  if (!href) return null;
  try {
    return decodeURIComponent(new URL(href).pathname.split("/").pop() || "") || null;
  } catch {
    return null;
  }
};

const row = (key: FileRow["key"], kind: string, artifact: DownloadArtifact): FileRow => ({
  key,
  kind,
  fileName: fileName(artifact.href),
  artifact,
  size: artifact.size === undefined ? null : formatFileSize(artifact.size),
  sha256: artifact.sha256 ?? null,
});

/** The download page's tables: one macOS file, two Windows files. */
export const fileRows = (downloads: Downloads) => ({
  macos: [row("macos", "Disk image", downloads.macos)],
  windows: [row("windows", "Setup program", downloads.windows), row("windowsMsi", "MSI package", downloads.windowsMsi)],
});

/** Commands that print a downloaded file's SHA-256: Terminal on macOS, PowerShell on Windows. */
export function checkCommands(downloads: Downloads) {
  const mac = fileName(downloads.macos.href);
  const windows = fileName(downloads.windows.href);
  return {
    macos: mac ? `shasum -a 256 ~/Downloads/${mac}` : null,
    windows: windows ? `Get-FileHash $HOME\\Downloads\\${windows}` : null,
  };
}
