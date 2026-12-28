import assert from "node:assert/strict";
import test from "node:test";

import { buildReleaseFeed } from "./releaseFeed.ts";
import { releases } from "./releaseNotes.ts";

const SITE = "https://sqlmate.io";

const items = (feed: string) => [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => match[1]);
const field = (item: string, name: string) => new RegExp(`<${name}>([\\s\\S]*?)</${name}>`).exec(item)?.[1];

test("the feed has one item per release, newest first, each linking to its notes", () => {
  const feed = buildReleaseFeed(releases, SITE);
  assert.match(feed, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<rss version="2\.0"/);
  assert.match(feed, /<title>sqlMate release notes<\/title>/);
  assert.match(feed, /<link>https:\/\/sqlmate\.io\/release-notes\/<\/link>/);

  const found = items(feed);
  assert.deepEqual(found.map((item) => field(item, "title")), releases.map(({ version }) => `sqlMate ${version}`));
  assert.ok(found.length >= 4);
  for (const [index, item] of found.entries()) {
    const permalink = `${SITE}/release-notes/#v${releases[index].version}`;
    assert.equal(field(item, "link"), permalink);
    assert.match(item, new RegExp(`<guid isPermaLink="true">${permalink.replaceAll(".", "\\.")}</guid>`));
  }
});

test("the date of 0.24.0 is written in RFC 822 form", () => {
  const item = items(buildReleaseFeed(releases, SITE)).find((entry) => field(entry, "title") === "sqlMate 0.24.0");
  assert.equal(field(item ?? "", "pubDate"), "Sat, 26 Dec 2026 12:00:00 GMT");
});

test("text is escaped, so a summary cannot break the XML", () => {
  const feed = buildReleaseFeed(
    [{ version: "9.9.9", date: "2027-01-02", summary: `Tom & Jerry's <code>"x"</code> > y` }],
    SITE,
  );
  assert.equal(
    field(items(feed)[0], "description"),
    "Tom &amp; Jerry&apos;s &lt;code&gt;&quot;x&quot;&lt;/code&gt; &gt; y",
  );
  assert.doesNotMatch(feed, /<code>/);
});
