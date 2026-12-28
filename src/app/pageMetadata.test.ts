import assert from "node:assert/strict";
import test from "node:test";

import { currentRelease } from "./currentRelease.ts";
import { faqs } from "./landingContent.ts";
import { structuredData } from "./landingMetadata.ts";
import { pageMetadata, shareImage } from "./pageMetadata.ts";

test("a page's metadata: short title, its canonical URL, and the sharing image", () => {
  const metadata = pageMetadata({ path: "/download/", title: "Download", description: "Every installer." });
  assert.equal(metadata.title, "Download");
  assert.equal(metadata.description, "Every installer.");
  assert.deepEqual(metadata.alternates, { canonical: "https://sqlmate.io/download/" });
  assert.deepEqual(metadata.openGraph, {
    type: "website",
    siteName: "sqlMate",
    locale: "en_US",
    url: "https://sqlmate.io/download/",
    title: "Download | sqlMate",
    description: "Every installer.",
    images: [shareImage],
  });
  assert.deepEqual(metadata.twitter, { card: "summary_large_image", title: "Download | sqlMate", description: "Every installer.", images: [shareImage.url] });
});

test("the home page keeps its whole title, and pages can carry the feed link", () => {
  const metadata = pageMetadata({ path: "/", title: "sqlMate | Free SQL Client", description: "d", completeTitle: true, feed: true });
  assert.deepEqual(metadata.title, { absolute: "sqlMate | Free SQL Client" });
  assert.equal((metadata.openGraph as { title: string }).title, "sqlMate | Free SQL Client");
  assert.deepEqual(metadata.alternates, {
    canonical: "https://sqlmate.io/",
    types: { "application/rss+xml": [{ url: "/release-notes/feed.xml", title: "sqlMate release notes" }] },
  });
});

test("paths are folders with both slashes", () => {
  for (const path of ["download/", "/download", "/download/index.html"]) {
    assert.throws(() => pageMetadata({ path, title: "t", description: "d" }), /path/);
  }
});

test("the app's structured data: version and date from the release, no rating", () => {
  const app = structuredData.find((entry) => entry["@type"] === "SoftwareApplication") as Record<string, unknown>;
  assert.equal(app.name, "sqlMate");
  assert.equal(app.applicationCategory, "DeveloperApplication");
  assert.equal(app.operatingSystem, "macOS 10.13 or later, Windows (64-bit)");
  assert.equal(app.softwareVersion, currentRelease.version);
  assert.equal(app.datePublished, currentRelease.publishedAt.slice(0, 10));
  assert.equal(app.downloadUrl, "https://sqlmate.io/download/");
  assert.equal(app.license, "https://opensource.org/licenses/MIT");
  assert.deepEqual(app.offers, { "@type": "Offer", price: "0", priceCurrency: "USD" });
  assert.equal(app.screenshot, `https://sqlmate.io${shareImage.url}`);
  assert.equal("aggregateRating" in app, false);

  const faq = structuredData.find((entry) => entry["@type"] === "FAQPage") as { mainEntity: unknown[] };
  assert.equal(faq.mainEntity.length, faqs.length);
});
