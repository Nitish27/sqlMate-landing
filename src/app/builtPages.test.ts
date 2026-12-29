import assert from "node:assert/strict";
import test from "node:test";

import { checkPage, localImages } from "./builtPages.ts";

// Marked noindex, so these pages skip the metadata rule; the tests at the end cover it.
const page = (body: string) => `<!DOCTYPE html><html><head><title>t</title><meta name="robots" content="noindex"/></head><body>${body}</body></html>`;
const ok = page('<h1>Title</h1><img alt="" width="24" height="24" src="/a.svg"><p>sqlMate</p>');

test("a page with one heading, complete images and the right spelling passes", () => {
  assert.deepEqual(checkPage("index.html", ok), []);
});

test("a page needs exactly one h1", () => {
  assert.match(checkPage("a.html", page("<p>none</p>")).join(), /0 <h1>/);
  assert.match(checkPage("a.html", page("<h1>a</h1><h1 class='x'>b</h1>")).join(), /2 <h1>/);
});

test("Google Fonts are refused", () => {
  assert.match(checkPage("a.html", page('<h1>a</h1><link href="https://fonts.googleapis.com/css2?family=Geist">')).join(), /Google Fonts/);
  assert.match(checkPage("a.html", page('<h1>a</h1><link href="https://fonts.gstatic.com/s/x.woff2">')).join(), /Google Fonts/);
});

test("every image has alt text, width and height", () => {
  const problems = checkPage("a.html", page('<h1>a</h1><img src="/x.png" width="10">')).join();
  assert.match(problems, /alt/);
  assert.match(problems, /height/);
  assert.doesNotMatch(problems, /width,/);
});

test("the name is spelled sqlMate, except in installer file names", () => {
  assert.match(checkPage("a.html", page("<h1>SqlMate</h1>")).join(), /SqlMate/);
  assert.deepEqual(checkPage("a.html", page('<h1>a</h1><a href="/SqlMate_0.24.0_universal.dmg">x</a>')), []);
});

test("placeholders always fail the check", () => {
  const html = page("<h1>a</h1><p>Made by Nitish in [city] since [year].</p>");
  assert.match(checkPage("a.html", html).join(), /placeholder \[city\] \[year\]/);
});

const indexable = (url: string, title = "Download | sqlMate") =>
  `<!DOCTYPE html><html><head><title>${title}</title><meta name="description" content="Download sqlMate."/>` +
  `<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/>` +
  `<meta property="og:image" content="https://sqlmate.io/og.png"/></head><body><h1>a</h1></body></html>`;

test("an indexed page has its own canonical URL, a description, a title and a sharing image", () => {
  assert.deepEqual(checkPage("download/index.html", indexable("https://sqlmate.io/download/")), []);
  assert.deepEqual(checkPage("index.html", indexable("https://sqlmate.io/", "sqlMate | Free SQL Client for macOS & Windows")), []);

  const bare = checkPage("download/index.html", "<!DOCTYPE html><html><head></head><body><h1>a</h1></body></html>").join("\n");
  for (const missing of ["canonical", "description", "og:image", "og:url", "title"]) assert.match(bare, new RegExp(missing));

  assert.match(checkPage("download/index.html", indexable("https://sqlmate.io/safety/")).join(), /canonical .*expected https:\/\/sqlmate\.io\/download\//);
  assert.match(checkPage("download/index.html", indexable("https://sqlmate.io/download")).join(), /canonical/);
  assert.match(checkPage("download/index.html", indexable("https://sqlmate.io/download/", "Download")).join(), /title/);
});

test("every local image a page names, in src and srcset, is listed once", () => {
  const html =
    '<picture><source type="image/avif" srcset="/screenshots/a-light-1200.avif 1200w, /screenshots/a-light-2400.avif 2400w" sizes="100vw"/>' +
    '<img src="/screenshots/a-light-1200.webp" alt="a" width="1200" height="751"/></picture>' +
    '<img src="https://example.com/x.png" alt="" width="1" height="1"><img src="/screenshots/a-light-1200.webp" alt="" width="1" height="1">' +
    '<link rel="icon" href="/app-icon.png"><img srcSet="/b.webp 1x, /b@2x.webp 2x" src="/b.webp" alt="" width="1" height="1">';
  assert.deepEqual(localImages(html).sort(), [
    "/b.webp",
    "/b@2x.webp",
    "/screenshots/a-light-1200.avif",
    "/screenshots/a-light-1200.webp",
    "/screenshots/a-light-2400.avif",
  ]);
});
