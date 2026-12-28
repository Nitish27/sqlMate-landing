import assert from "node:assert/strict";
import test from "node:test";

import { currentRelease } from "./currentRelease.ts";
import { getDownloads, getDownloadsFromManifest } from "./downloads.ts";

const release = {
  version: "0.24.0",
  publishedAt: "2026-12-26T12:28:10Z",
  files: {
    macos: { size: 78091523, sha256: "a".repeat(64) },
    windows: { size: 22815044, sha256: "b".repeat(64) },
    windowsMsi: { size: 32866304, sha256: "c".repeat(64) },
  },
};

const manifest = (version: string, extra: Record<string, unknown> = {}) => ({
  version,
  macos: `https://sqlmate.io/downloads/SqlMate_${version}_universal.dmg`,
  windows: `https://sqlmate.io/downloads/SqlMate_${version}_x64-setup.exe`,
  windowsMsi: `https://sqlmate.io/downloads/SqlMate_${version}_x64_en-US.msi`,
  ...extra,
});

const files = {
  macos: { size: 80000000, sha256: "d".repeat(64) },
  windows: { size: 23000000, sha256: "e".repeat(64) },
  windowsMsi: { size: 33000000, sha256: "f".repeat(64) },
};

test("Windows downloads never fall back to a Mac installer", () => {
  const downloads = getDownloads({}, release);

  assert.equal(downloads.windows.href, "https://github.com/Nitish27/sqlMate/releases/download/v0.24.0/SqlMate_0.24.0_x64-setup.exe");
  assert.equal(downloads.windows.version, "0.24.0");
  assert.equal(downloads.windowsMsi.href, "https://github.com/Nitish27/sqlMate/releases/download/v0.24.0/SqlMate_0.24.0_x64_en-US.msi");
  assert.equal(downloads.macos.href, "https://github.com/Nitish27/sqlMate/releases/download/v0.24.0/SqlMate_0.24.0_universal.dmg");
});

test("the default links, sizes, checksums and date come from the checked-in release", () => {
  const downloads = getDownloads({});
  const { version } = currentRelease;

  assert.equal(downloads.macos.href, `https://github.com/Nitish27/sqlMate/releases/download/v${version}/SqlMate_${version}_universal.dmg`);
  assert.equal(downloads.macos.version, version);
  assert.equal(downloads.macos.size, currentRelease.files.macos.size);
  assert.equal(downloads.windows.sha256, currentRelease.files.windows.sha256);
  assert.equal(downloads.windowsMsi.size, currentRelease.files.windowsMsi.size);
  assert.equal(downloads.publishedAt, currentRelease.publishedAt);
});

test("hosted Windows installers retain their platform, format, and version", () => {
  const downloads = getDownloads({
    NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL: " https://sqlmate.io/downloads/sqlmate-setup.exe ",
    NEXT_PUBLIC_WINDOWS_MSI_URL: "https://sqlmate.io/downloads/sqlmate.msi",
    NEXT_PUBLIC_WINDOWS_VERSION: "0.6.0",
  }, release);

  assert.equal(downloads.windows.href, "https://sqlmate.io/downloads/sqlmate-setup.exe");
  assert.equal(downloads.windows.channel, "exe");
  assert.equal(downloads.windowsMsi.channel, "msi");
  assert.equal(downloads.windows.version, "0.6.0");
});

test("an overridden link drops the size and checksum of that file only", () => {
  const downloads = getDownloads({ NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL: "https://sqlmate.io/downloads/other-setup.exe" }, release);

  assert.equal(downloads.windows.size, undefined);
  assert.equal(downloads.windows.sha256, undefined);
  assert.equal(downloads.macos.size, release.files.macos.size);
  assert.equal(downloads.windowsMsi.sha256, release.files.windowsMsi.sha256);
});

test("public GitHub release asset URLs are used without rewriting filenames", () => {
  const href = "https://github.com/example/sqlmate-releases/releases/download/v0.6.0/SqlMate_0.6.0_universal.dmg";
  const downloads = getDownloads({ NEXT_PUBLIC_MAC_DOWNLOAD_URL: href, NEXT_PUBLIC_MAC_VERSION: "0.6.0" }, release);

  assert.equal(downloads.macos.href, href);
  assert.equal(downloads.macos.version, "0.6.0");
});

test("published website manifest replaces both installer links and telemetry versions", () => {
  const fallback = getDownloads({}, release);
  const result = getDownloadsFromManifest(manifest("0.25.0"), fallback);

  assert.equal(result.macos.version, "0.25.0");
  assert.equal(result.macos.href, "https://sqlmate.io/downloads/SqlMate_0.25.0_universal.dmg");
  assert.equal(result.windows.href, "https://sqlmate.io/downloads/SqlMate_0.25.0_x64-setup.exe");
  assert.equal(result.windowsMsi.href, "https://sqlmate.io/downloads/SqlMate_0.25.0_x64_en-US.msi");
});

test("a newer manifest without file details shows no sizes, checksums or date", () => {
  const result = getDownloadsFromManifest(manifest("0.25.0"), getDownloads({}, release));

  assert.deepEqual(result.macos, { href: "https://sqlmate.io/downloads/SqlMate_0.25.0_universal.dmg", version: "0.25.0", channel: "dmg" });
  assert.equal(result.windows.size, undefined);
  assert.equal(result.publishedAt, undefined);
});

test("a manifest of the same release without file details keeps the checked-in ones", () => {
  const result = getDownloadsFromManifest(manifest("0.24.0"), getDownloads({}, release));

  assert.equal(result.macos.href, "https://sqlmate.io/downloads/SqlMate_0.24.0_universal.dmg");
  assert.equal(result.macos.size, release.files.macos.size);
  assert.equal(result.windows.sha256, release.files.windows.sha256);
  assert.equal(result.publishedAt, release.publishedAt);
});

test("a manifest with file details gives each file its size, checksum and the release date", () => {
  const result = getDownloadsFromManifest(manifest("0.25.0", { publishedAt: "2027-01-10T09:00:00Z", files }), getDownloads({}, release));

  assert.deepEqual(result.macos, {
    href: "https://sqlmate.io/downloads/SqlMate_0.25.0_universal.dmg",
    version: "0.25.0",
    channel: "dmg",
    size: 80000000,
    sha256: "d".repeat(64),
  });
  assert.equal(result.windowsMsi.size, 33000000);
  assert.equal(result.publishedAt, "2027-01-10T09:00:00Z");
});

test("invalid file details are dropped and the links are kept", () => {
  const result = getDownloadsFromManifest(manifest("0.25.0", {
    publishedAt: "soon",
    files: {
      macos: { size: 0, sha256: "xyz" },
      windows: { size: 1.5, sha256: "E".repeat(64) },
      windowsMsi: "33 MB",
    },
  }), getDownloads({}, release));

  assert.deepEqual(result.macos, { href: "https://sqlmate.io/downloads/SqlMate_0.25.0_universal.dmg", version: "0.25.0", channel: "dmg" });
  assert.deepEqual(result.windows, { href: "https://sqlmate.io/downloads/SqlMate_0.25.0_x64-setup.exe", version: "0.25.0", channel: "exe" });
  assert.equal(result.windowsMsi.size, undefined);
  assert.equal(result.publishedAt, undefined);
});

test("invalid or incomplete manifests keep the working fallback links", () => {
  const fallback = getDownloads({}, release);
  assert.deepEqual(getDownloadsFromManifest(null, fallback), fallback);
  assert.deepEqual(getDownloadsFromManifest({ version: "0.25.0", macos: "javascript:alert(1)" }, fallback), fallback);
  assert.deepEqual(getDownloadsFromManifest({
    version: "0.25.0",
    macos: "https://sqlmate.io/downloads/SqlMate_0.25.0_universal.dmg",
    windows: "https://evil.example/downloads/SqlMate_0.25.0_x64-setup.exe",
    windowsMsi: "https://sqlmate.io/downloads/SqlMate_0.25.0_x64_en-US.msi",
  }, fallback), fallback);
});

test("a stale Hostinger manifest cannot downgrade the current fallback release", () => {
  const fallback = getDownloads({}, release);
  const result = getDownloadsFromManifest(manifest("0.7.0", { files }), fallback);
  assert.deepEqual(result, fallback);
});
