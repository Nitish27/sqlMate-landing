import assert from "node:assert/strict";
import test from "node:test";

import { releases } from "./releaseNotes.ts";
import { formatReleaseDate } from "./formatting.ts";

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

test("0.24.2 is the newest release, and it starts with the usage data switch", () => {
  const [newest] = releases;
  assert.equal(newest.version, "0.24.2");
  assert.equal(newest.sections[0].title, "New");
  assert.equal(newest.sections[0].items[0].title, "Turn usage data off");
});

test("0.24.1's fixes start with the light theme", () => {
  const release = releases.find(({ version }) => version === "0.24.1");
  assert.ok(release);
  assert.equal(release.sections[0].title, "Fixed");
  assert.equal(release.sections[0].items[0].title, "The light theme reaches every dialog");
});

test("0.24.0 introduces MongoDB first", () => {
  const release = releases.find(({ version }) => version === "0.24.0");
  assert.ok(release);
  assert.equal(release.sections[0].title, "New: MongoDB");
});

test("release dates are ISO dates, newest first", () => {
  for (const { version, date } of releases) assert.match(date, /^\d{4}-\d{2}-\d{2}$/, version);
  const dates = releases.map(({ date }) => date);
  assert.deepEqual([...dates].sort().reverse(), dates);
});

test("release dates print as day, month name and year", () => {
  assert.equal(formatReleaseDate("2026-12-26"), "26 December 2026");
  assert.equal(formatReleaseDate("2027-01-05"), "5 January 2027");
  assert.throws(() => formatReleaseDate("December 2026"));
  assert.throws(() => formatReleaseDate("2026-13-01"));
});
