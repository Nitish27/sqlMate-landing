import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { databaseSections, sectionForEngine } from "./databaseDetails.ts";
import { engines } from "./engines.ts";
import { GITHUB_URL } from "./landingContent.ts";
import { safetyTopics } from "./safetyTopics.ts";

const readme = new URL("../../../sqlMate/README.md", import.meta.url);
const smoke = new URL("../../../sqlMate/smoke/README.md", import.meta.url);
const nextDoor = (file: URL) => (existsSync(file) ? false : "the sqlMate repository is not checked out next to the site");

/** GitHub's anchor for a heading: lower case, spaces to hyphens, most punctuation dropped. */
const anchor = (heading: string) => heading.trim().toLowerCase().replace(/[^\w\- ]/g, "").replace(/ /g, "-");

const allSources = [
  ...databaseSections.flatMap(({ id, sources }) => sources.map((source) => ({ page: `databases#${id}`, ...source }))),
  ...safetyTopics.flatMap(({ id, sources }) => sources.map((source) => ({ page: `safety#${id}`, ...source }))),
];

test("every engine has one section on /databases/, at the design's anchors", () => {
  assert.deepEqual(
    databaseSections.map(({ id }) => id),
    ["postgresql", "mysql", "sqlite", "duckdb", "redis", "mongodb", "sql-server", "clickhouse"],
  );
  const covered = databaseSections.flatMap(({ engineIds }) => engineIds);
  assert.deepEqual([...covered].sort(), engines.map(({ id }) => id).sort());
  assert.equal(new Set(covered).size, covered.length);
  assert.equal(sectionForEngine("mariadb"), "mysql");
  for (const section of databaseSections) {
    const support = new Set(section.engineIds.map((id) => engines.find((engine) => engine.id === id)!.support));
    assert.equal(support.size, 1, `${section.id} mixes full support and previews`);
    assert.equal(section.status, support.has("full") ? "Full support" : "Read-only preview", section.id);
  }
});

test("the Safety page covers the topics in the design", () => {
  assert.deepEqual(
    safetyTopics.map(({ id }) => id),
    ["settings", "always-asks", "nothing-runs-by-itself", "ssh", "keychain", "masking", "ai", "network"],
  );
  for (const topic of safetyTopics) assert.ok(topic.sources.length > 0, `${topic.id} has no source`);
});

test("every README link names a heading the README has", { skip: nextDoor(readme) }, () => {
  const headings = new Set(
    readFileSync(readme, "utf8").split("\n").filter((line) => /^#{1,6} /.test(line)).map((line) => anchor(line.replace(/^#+ /, ""))),
  );
  for (const { page, href } of allSources.filter(({ href }) => href.startsWith(`${GITHUB_URL}#`))) {
    const name = href.slice(href.indexOf("#") + 1);
    assert.ok(headings.has(name), `${page} links to #${name}, which the README does not have`);
  }
});

test("release-check versions are the ones the smoke gate starts", { skip: nextDoor(smoke) }, () => {
  const text = readFileSync(smoke, "utf8");
  const checks = databaseSections.flatMap(({ id, releaseChecks = [] }) => releaseChecks.map((check) => ({ id, check })));
  assert.ok(checks.length >= 6);
  for (const { id, check } of checks) assert.ok(text.includes(check), `${id}: "${check}" is not in smoke/README.md`);
});
