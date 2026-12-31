import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { REQUIRED_ROUTES } from "./builtPages.ts";
import { CREDIT, creditParts, signingStatus, teamRoles } from "./codeSigning.ts";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const page = source("./code-signing/page.tsx");

test("the credit is SignPath Foundation's wording, word for word", () => {
  assert.equal(CREDIT, "Free code signing provided by SignPath.io, certificate by SignPath Foundation");
  assert.equal(creditParts.map(({ text }) => text).join(""), CREDIT);
});

test("the credit links SignPath.io and SignPath Foundation to their sites", () => {
  assert.deepEqual(
    creditParts.filter(({ href }) => href),
    [
      { text: "SignPath.io", href: "https://signpath.io" },
      { text: "SignPath Foundation", href: "https://signpath.org" },
    ],
  );
  assert.match(page, /creditParts\.map/);
});

test("the footer links to the policy, so every page names it, the home and download pages too", () => {
  assert.match(source("./site/SiteFooter.tsx"), /<Link href="\/code-signing\/">Code signing policy<\/Link>/);
});

test("the download page names SignPath Foundation for Windows code signing, as SignPath's application asks", () => {
  const downloadPage = source("./download/DownloadFiles.tsx").replace(/\s+/g, " ");
  assert.match(
    downloadPage,
    /Windows code signing will be provided free by the SignPath Foundation, starting with the first release after they set up the project\. See the <Link href="\/code-signing\/">code signing policy<\/Link>\./,
  );
});

test("the page is built, checked and listed in the sitemap", () => {
  assert.ok(REQUIRED_ROUTES.includes("code-signing/index.html"));
  assert.match(source("./sitemap.ts"), /\$\{baseUrl\}\/code-signing\//);
});

test("before the first signed release, nothing says the files are signed", () => {
  const before = signingStatus(null);
  assert.match(before, /^Signing starts with the first Windows release after SignPath Foundation sets up the project\./);
  assert.doesNotMatch(before, /\b(are|is) signed\b/);
  assert.equal(signingStatus("0.25.0"), "Windows releases from 0.25.0 are signed.");
  assert.match(page, /signingStatus\(firstSignedVersion\)/);
  // The macOS line ("signed and notarized by Apple") and "before anything is signed" are not about the Windows files.
  const windowsClaims = page
    .replace(/<[^>]*>/g, " ")
    .split(/\.\s/)
    .filter((sentence) => /Windows|installer|setup|MSI/.test(sentence) && /\b(are|is) signed\b/.test(sentence));
  assert.deepEqual(windowsClaims, []);
});

test("the team roles are SignPath's two, each held by the maintainer", () => {
  assert.deepEqual(teamRoles.map(({ role }) => role), ["Committers and reviewers", "Approvers"]);
  for (const { members } of teamRoles) {
    assert.deepEqual(members, [{ name: "Nitish27", href: "https://github.com/Nitish27" }]);
  }
});

test("the page points to the privacy policy for usage data", () => {
  assert.match(page, /<Link href="\/privacy\/">privacy policy<\/Link>/);
});
