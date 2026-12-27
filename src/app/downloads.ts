import { currentRelease } from "./currentRelease.ts";

export interface DownloadArtifact {
  href: string | null;
  version: string;
  channel: "dmg" | "exe" | "msi";
  /** Bytes. Only present when it describes the file at href. */
  size?: number;
  /** Lowercase hex SHA-256. Only present when it describes the file at href. */
  sha256?: string;
}

export interface Downloads {
  macos: DownloadArtifact;
  windows: DownloadArtifact;
  windowsMsi: DownloadArtifact;
  /** ISO time the release was published. */
  publishedAt?: string;
}

interface FileDetails {
  size?: number;
  sha256?: string;
}

/** The shape of currentRelease.ts. */
export interface ReleaseDetails {
  version: string;
  publishedAt?: string;
  files: Record<FileKey, FileDetails>;
}

interface DownloadEnvironment {
  NEXT_PUBLIC_MAC_DOWNLOAD_URL?: string;
  NEXT_PUBLIC_MAC_VERSION?: string;
  NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL?: string;
  NEXT_PUBLIC_WINDOWS_MSI_URL?: string;
  NEXT_PUBLIC_WINDOWS_VERSION?: string;
}

type FileKey = "macos" | "windows" | "windowsMsi";

const fileKeys: FileKey[] = ["macos", "windows", "windowsMsi"];
const fileSuffix: Record<FileKey, string> = { macos: "universal.dmg", windows: "x64-setup.exe", windowsMsi: "x64_en-US.msi" };
const channels: Record<FileKey, DownloadArtifact["channel"]> = { macos: "dmg", windows: "exe", windowsMsi: "msi" };

const isVersion = (value: unknown): value is string => typeof value === "string" && /^\d+\.\d+\.\d+$/.test(value);

/** Negative when a is older than b, 0 when equal, positive when newer. Both must be x.y.z. */
export function compareVersions(a: string, b: string): number {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let index = 0; index < 3; index += 1) {
    if (left[index] !== right[index]) return left[index] - right[index];
  }
  return 0;
}

/** Keeps only a valid size and checksum; anything else is dropped, never shown. */
function readFileDetails(value: unknown): FileDetails {
  if (!value || typeof value !== "object") return {};
  const { size, sha256 } = value as Record<string, unknown>;
  const details: FileDetails = {};
  if (typeof size === "number" && Number.isSafeInteger(size) && size > 0) details.size = size;
  if (typeof sha256 === "string" && /^[a-f0-9]{64}$/.test(sha256)) details.sha256 = sha256;
  return details;
}

const readTime = (value: unknown) => typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : undefined;

export interface ReleaseManifest extends ReleaseDetails {
  urls: Record<FileKey, string>;
}

/**
 * Reads website-downloads.json. Returns null unless the version is x.y.z and the three links are the
 * exact versioned files on sqlmate.io. Optional sizes, checksums and the publish time are kept only when valid.
 */
export function readReleaseManifest(manifest: unknown): ReleaseManifest | null {
  if (!manifest || typeof manifest !== "object") return null;
  const values = manifest as Record<string, unknown>;
  const version = values.version;
  if (!isVersion(version)) return null;

  const base = `https://sqlmate.io/downloads/SqlMate_${version}_`;
  if (fileKeys.some((key) => values[key] !== `${base}${fileSuffix[key]}`)) return null;

  const files = values.files && typeof values.files === "object" ? values.files as Record<string, unknown> : {};
  const publishedAt = readTime(values.publishedAt);
  return {
    version,
    ...(publishedAt ? { publishedAt } : {}),
    urls: { macos: `${base}${fileSuffix.macos}`, windows: `${base}${fileSuffix.windows}`, windowsMsi: `${base}${fileSuffix.windowsMsi}` },
    files: { macos: readFileDetails(files.macos), windows: readFileDetails(files.windows), windowsMsi: readFileDetails(files.windowsMsi) },
  };
}

const githubUrl = (version: string, key: FileKey) =>
  `https://github.com/Nitish27/sqlMate/releases/download/v${version}/SqlMate_${version}_${fileSuffix[key]}`;

/**
 * The links used before the manifest arrives: the GitHub release of the checked-in version, with its sizes and
 * checksums (the copies on sqlmate.io are the same bytes). A NEXT_PUBLIC_* URL replaces its file and drops its details.
 */
export function getDownloads(environment: DownloadEnvironment, release: ReleaseDetails = currentRelease): Downloads {
  const artifact = (key: FileKey, override: string | undefined, version: string): DownloadArtifact => {
    const href = override?.trim();
    if (href) return { href, version, channel: channels[key] };
    return { href: githubUrl(release.version, key), version, channel: channels[key], ...readFileDetails(release.files[key]) };
  };
  const macVersion = environment.NEXT_PUBLIC_MAC_VERSION?.trim() || release.version;
  const windowsVersion = environment.NEXT_PUBLIC_WINDOWS_VERSION?.trim() || release.version;
  const publishedAt = readTime(release.publishedAt);

  return {
    macos: artifact("macos", environment.NEXT_PUBLIC_MAC_DOWNLOAD_URL, macVersion),
    windows: artifact("windows", environment.NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL, windowsVersion),
    windowsMsi: artifact("windowsMsi", environment.NEXT_PUBLIC_WINDOWS_MSI_URL, windowsVersion),
    ...(publishedAt ? { publishedAt } : {}),
  };
}

export function getDownloadsFromManifest(manifest: unknown, fallback: Downloads): Downloads {
  const release = readReleaseManifest(manifest);
  if (!release) return fallback;

  const currentVersion = fallback.macos.version;
  if (isVersion(currentVersion) && compareVersions(release.version, currentVersion) < 0) return fallback;

  // Same release: the checked-in details describe the same files, so an older manifest without them keeps them.
  const sameRelease = release.version === currentVersion;
  const artifact = (key: FileKey): DownloadArtifact => ({
    href: release.urls[key],
    version: release.version,
    channel: channels[key],
    ...(sameRelease ? readFileDetails(fallback[key]) : {}),
    ...release.files[key],
  });
  const publishedAt = release.publishedAt ?? (sameRelease ? fallback.publishedAt : undefined);

  return {
    macos: artifact("macos"),
    windows: artifact("windows"),
    windowsMsi: artifact("windowsMsi"),
    ...(publishedAt ? { publishedAt } : {}),
  };
}

export const downloads = getDownloads({
  NEXT_PUBLIC_MAC_DOWNLOAD_URL: process.env.NEXT_PUBLIC_MAC_DOWNLOAD_URL,
  NEXT_PUBLIC_MAC_VERSION: process.env.NEXT_PUBLIC_MAC_VERSION,
  NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL: process.env.NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL,
  NEXT_PUBLIC_WINDOWS_MSI_URL: process.env.NEXT_PUBLIC_WINDOWS_MSI_URL,
  NEXT_PUBLIC_WINDOWS_VERSION: process.env.NEXT_PUBLIC_WINDOWS_VERSION,
});
