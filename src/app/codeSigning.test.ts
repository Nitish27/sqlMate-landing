import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

import { REQUIRED_ROUTES } from "./builtPages.ts";
import { windowsFiles } from "./codeSigning.ts";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const page = source("./code-signing/page.tsx");
const downloadPage = source("./download/DownloadFiles.tsx");

/** The clauses of a page's source, tags removed, that are about the Windows files and say they are signed. */
const windowsSignedClaims = (text: string) =>
  text
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .split(/[.;:]\s|,\s(?:and|but)\s/)
    .filter((clause) => /Windows|installer|setup|MSI/.test(clause) && /\b(are|is) (code-)?signed\b/.test(clause));

test("the signed-claim check finds a claim about the Windows files and lets the macOS one pass", () => {
  const found = windowsSignedClaims("<p>Windows releases from 0.25.0 are signed.</p>");
  assert.equal(found.length, 1);
  assert.match(found[0], /Windows releases from 0\.25\.0 are signed/);
  assert.equal(windowsSignedClaims("The setup program is code-signed. ").length, 1);
  assert.deepEqual(windowsSignedClaims("The macOS app is signed, and the Windows files are not code-signed yet."), []);
});

test("no page names SignPath: it declined the project, so nothing may suggest it signs the files", () => {
  const files = readdirSync(new URL("./", import.meta.url), { recursive: true, encoding: "utf8" }).filter(
    (name) => /\.tsx?$/.test(name) && !name.endsWith(".test.ts"),
  );
  assert.ok(files.length > 20, "the scan found the site's source files");
  const naming = files.filter((name) => /signpath/i.test(source(`./${name}`)));
  assert.deepEqual(naming, []);
});

test("the page says the Windows files are not code-signed yet, and names each one", () => {
  assert.match(page, /The Windows files are not code-signed yet\./);
  assert.match(page, /windowsFiles\.map/);
  assert.deepEqual(
    windowsFiles.map(({ name }) => name),
    ["sqlmate-db.exe", "SqlMate_<version>_x64-setup.exe", "SqlMate_<version>_x64_en-US.msi"],
  );
});

test("the page tells Windows users how to get past the warning and how to check a download", () => {
  const text = page.replace(/\s+/g, " ");
  assert.match(text, /choose <strong>More info<\/strong>, then <strong>Run anyway<\/strong>/);
  assert.match(text, /<Link href="\/download\/#check-title">Check a download<\/Link>/);
});

test("neither the page nor the download page says the Windows files are signed", () => {
  // The macOS line ("signed and notarized by Apple") is not about the Windows files.
  assert.deepEqual(windowsSignedClaims(page), []);
  assert.deepEqual(windowsSignedClaims(downloadPage), []);
  assert.match(page, /The macOS app is signed and notarized by Apple\./);
});

test("the footer links to the page as Code signing, so every page reaches it", () => {
  assert.match(source("./site/SiteFooter.tsx"), /<Link href="\/code-signing\/">Code signing<\/Link>/);
});

test("the page is built, checked and listed in the sitemap", () => {
  assert.ok(REQUIRED_ROUTES.includes("code-signing/index.html"));
  assert.match(source("./sitemap.ts"), /\$\{baseUrl\}\/code-signing\//);
  assert.match(source("./sitemap.ts"), /const codeSigningChanged = new Date\("2027-01-01T00:00:00\.000Z"\);/);
});
