"use client";

import Link from "next/link";

import { formatFileSize } from "../formatting";
import { useDownloads } from "../site/useDownloads";

/** The newest release's download line. Left out when the download data is for another version. */
export function NewestDownload({ version }: { version: string }) {
  const { macos, windows } = useDownloads();
  if (macos.version !== version || windows.version !== version) return null;
  const sizes = [
    macos.size ? `macOS ${formatFileSize(macos.size)}` : null,
    windows.size ? `Windows ${formatFileSize(windows.size)}` : null,
  ].filter(Boolean);
  return (
    <p className="release-entry-download">
      <Link href="/download/">Download {version}</Link>
      {sizes.length ? `: ${sizes.join(", ")}.` : " for macOS and Windows."} The download page lists every file with its
      SHA-256 checksum.
    </p>
  );
}
