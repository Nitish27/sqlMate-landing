import assert from "node:assert/strict";
import test from "node:test";

import { releases } from "./releaseNotes.ts";

const toNumbers = (version: string) => version.split(".").map(Number);

test("releases are listed newest first, each with its own version", () => {
  for (const { version } of releases) assert.match(version, /^\d+\.\d+\.\d+$/);
  const sorted = [...releases].sort((a, b) => {
    const [first, second] = [toNumbers(a.version), toNumbers(b.version)];
    const index = first.findIndex((part, position) => part !== second[position]);
    return index === -1 ? 0 : second[index] - first[index];
  });
  assert.deepEqual(releases, sorted);
  assert.equal(new Set(releases.map(({ version }) => version)).size, releases.length);
});

test("every code marker in the release notes is closed", () => {
  for (const { version, sections } of releases) {
    for (const { title, intro = "", items, outro = "" } of sections) {
      for (const text of [intro, outro, ...items.map((item) => item.text)]) {
        assert.equal(text.split("`").length % 2, 1, `${version}, ${title}: ${text}`);
      }
    }
  }
});

test("0.21.0 warns about the data problems of earlier versions first", () => {
  const release = releases.find(({ version }) => version === "0.21.0");
  assert.ok(release);
  assert.equal(release.sections[0].title, "Please check your data");
});

test("0.24.0 is the newest release and introduces MongoDB first", () => {
  const [newest] = releases;
  assert.equal(newest.version, "0.24.0");
  assert.equal(newest.sections[0].title, "New: MongoDB");
});
