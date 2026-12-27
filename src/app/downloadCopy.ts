import type { Downloads } from "./downloads.ts";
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

/** The line under a download button. A size or date that is not known is left out. */
export function requirementLine(platform: Platform, downloads: Downloads): string {
  const artifact = platform === "windows" ? downloads.windows : downloads.macos;
  const date = releaseDate(downloads.publishedAt);
  const size = artifact.size === undefined ? "" : `, ${formatFileSize(artifact.size)}`;
  const version = `Version ${artifact.version}${date ? `, released ${date}` : ""}.`;
  if (platform === "windows") {
    return `${version} Installer for 64-bit Windows${size}. It is not code-signed yet, so Windows may warn about an unknown publisher.`;
  }
  return `${version} Universal app for Apple silicon and Intel${size}. Requires macOS ${MACOS_MINIMUM} or later.`;
}
