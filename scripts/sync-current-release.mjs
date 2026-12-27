// Refreshes src/app/currentRelease.ts from the live download manifest. Run after each release:
//   npm run sync-release              (reads https://sqlmate.io/downloads/website-downloads.json)
//   npm run sync-release -- --from <file>   (reads a local copy instead)
import { readFileSync, writeFileSync } from "node:fs";

import { currentRelease } from "../src/app/currentRelease.ts";
import { compareVersions, readReleaseManifest } from "../src/app/downloads.ts";

const MANIFEST_URL = "https://sqlmate.io/downloads/website-downloads.json";
const target = new URL("../src/app/currentRelease.ts", import.meta.url);
const keys = ["macos", "windows", "windowsMsi"];

function fail(message) {
  console.error(`sync-release: ${message}`);
  process.exit(1);
}

async function loadManifest(args) {
  const from = args.indexOf("--from");
  if (from !== -1) {
    const path = args[from + 1];
    if (!path) fail("--from needs a file path");
    return JSON.parse(readFileSync(path, "utf8"));
  }
  const response = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) fail(`${MANIFEST_URL} answered ${response.status}`);
  return response.json();
}

function render(release) {
  const file = (key) => `    ${key}: { size: ${release.files[key].size}, sha256: ${JSON.stringify(release.files[key].sha256)} },`;
  return [
    "// Written by `npm run sync-release` from https://sqlmate.io/downloads/website-downloads.json. Do not edit by hand.",
    "export const currentRelease = {",
    `  version: ${JSON.stringify(release.version)},`,
    `  publishedAt: ${JSON.stringify(release.publishedAt)},`,
    "  files: {",
    ...keys.map(file),
    "  },",
    "} as const;",
    "",
  ].join("\n");
}

const release = readReleaseManifest(await loadManifest(process.argv.slice(2)));
if (!release) fail("the manifest is not valid (version or links); keep the current file");
if (keys.some((key) => !release.files[key].size || !release.files[key].sha256)) {
  fail("the manifest has no file sizes or checksums; keep the current file");
}
if (!release.publishedAt) fail("the manifest has no publish time; keep the current file");
if (compareVersions(release.version, currentRelease.version) < 0) {
  fail(`the manifest describes ${release.version}, older than the checked-in ${currentRelease.version}`);
}

const text = render(release);
if (readFileSync(target, "utf8") === text) {
  console.log(`currentRelease.ts already describes ${release.version}`);
} else {
  writeFileSync(target, text);
  console.log(`currentRelease.ts now describes ${release.version}`);
}
