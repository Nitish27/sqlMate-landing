import assert from "node:assert/strict";
import test from "node:test";

import { firstSentence, latestRelease } from "./latestRelease.ts";
import { releases } from "./releaseNotes.ts";

test("the first sentence ends at the first full stop followed by a space", () => {
  assert.equal(firstSentence("Choose MongoDB, or paste a `mongodb://` URL. sqlMate works with 4.4."), "Choose MongoDB, or paste a `mongodb://` URL.");
  assert.equal(firstSentence("One sentence only."), "One sentence only.");
});

test("the newest release, its date, and its first three items", () => {
  const latest = latestRelease(releases);
  assert.equal(latest.version, releases[0].version);
  assert.equal(latest.date, "30 December 2026");
  assert.equal(latest.summary, releases[0].summary);
  assert.equal(latest.items.length, 3);
  assert.deepEqual(latest.items[0], {
    title: "The light theme reaches every dialog",
    text: "Dialogs, pickers and panels that stayed dark in the light theme, or showed text too pale to read on white, now take their colours from the theme.",
  });
});

test("it counts the releases in the newest one's month", () => {
  const fixture = [
    { version: "1.2.0", date: "2027-01-03", summary: "s", sections: [{ title: "t", items: [{ text: "a." }] }] },
    { version: "1.1.0", date: "2026-12-30", summary: "s", sections: [] },
  ];
  assert.deepEqual([latestRelease(fixture).monthCount, latestRelease(fixture).month], [1, "January 2027"]);
  assert.equal(latestRelease(releases).month, "December 2026");
  assert.equal(latestRelease(releases).monthCount, releases.filter(({ date }) => date.startsWith("2026-12")).length);
});
