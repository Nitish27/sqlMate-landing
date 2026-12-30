import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

import { databaseSections } from "./databaseDetails.ts";
import { chapters, chapterImages } from "./home/chapters.ts";
import { safetyTopics } from "./safetyTopics.ts";
import { screenshotManifest } from "./screenshotManifest.ts";
import { FORMATS, SITE_SHOTS, WIDTHS, planShots, scaledHeight, shotPath, sizeProblem } from "./screenshots.ts";

test("captures named NN-name-light.png or NN-name-dark.png become shots, light first", () => {
  const plan = planShots(["04-quick-open-dark.png", "04-quick-open-light.png", "12-redis-keys-light.png", "16-ssh-host-key-dark.png"]);
  assert.deepEqual(plan.shots, [
    { name: "04-quick-open", themes: ["light", "dark"] },
    { name: "12-redis-keys", themes: ["light"] },
    { name: "16-ssh-host-key", themes: ["dark"] },
  ]);
  assert.deepEqual(plan.problems, []);
  assert.deepEqual(plan.skipped, []);
});

test("a name that starts like a shot but breaks the pattern is refused", () => {
  const plan = planShots(["04-quick-open-Light.png", "05-structure.png", "06-confirm-prompt-light.jpg", "7-sensitive-data-light.png", "08-schema compare-light.png"]);
  assert.deepEqual(plan.shots, []);
  assert.equal(plan.problems.length, 5);
  for (const name of ["04-quick-open-Light.png", "05-structure.png", "06-confirm-prompt-light.jpg", "7-sensitive-data-light.png", "08-schema compare-light.png"]) {
    assert.ok(plan.problems.some((problem) => problem.startsWith(name)), name);
  }
  assert.deepEqual(plan.skipped, []);
});

test("other files are skipped, not converted", () => {
  const plan = planShots([".DS_Store", "README.md", "Screenshot 2026-12-28 at 11.48.54 PM.png", "alternates"]);
  assert.deepEqual(plan.shots, []);
  assert.deepEqual(plan.problems, []);
  assert.equal(plan.skipped.length, 4);
});

test("a light and dark capture of one shot must be the same size", () => {
  assert.equal(sizeProblem("04-quick-open", { light: { width: 2876, height: 1800 }, dark: { width: 2876, height: 1800 } }), null);
  assert.equal(sizeProblem("04-quick-open", { light: { width: 2876, height: 1800 } }), null);
  assert.match(sizeProblem("04-quick-open", { light: { width: 2876, height: 1800 }, dark: { width: 2882, height: 1808 } }) ?? "", /04-quick-open: light is 2876 × 1800, dark is 2882 × 1808/);
});

test("file paths and scaled heights", () => {
  assert.equal(shotPath("04-quick-open", "dark", 2400, "avif"), "/screenshots/04-quick-open-dark-2400.avif");
  assert.equal(scaledHeight(2876, 1800, 1200), 751);
  assert.equal(scaledHeight(2876, 1800, 2400), 1502);
});

test("the site's shots are unique and well named", () => {
  assert.equal(new Set(SITE_SHOTS).size, SITE_SHOTS.length);
  for (const shot of SITE_SHOTS) assert.match(shot, /^\d{2}-[a-z0-9]+(-[a-z0-9]+)*$/);
});

/** Width and height of a WebP file (VP8, VP8L or VP8X). */
function webpSize(bytes: Buffer): { width: number; height: number } {
  assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  const chunk = bytes.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { width: bytes.readUIntLE(24, 3) + 1, height: bytes.readUIntLE(27, 3) + 1 };
  if (chunk === "VP8L") {
    const bits = bytes.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  assert.equal(chunk, "VP8 ");
  return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
}

/** Width and height of an AVIF file, from its first image spatial extents ("ispe") box. */
function avifSize(bytes: Buffer): { width: number; height: number } {
  assert.equal(bytes.toString("ascii", 4, 12), "ftypavif");
  const box = bytes.indexOf("ispe");
  assert.ok(box > 0, "no ispe box");
  return { width: bytes.readUInt32BE(box + 8), height: bytes.readUInt32BE(box + 12) };
}

const publicFile = (path: string) => new URL(`../../public${path}`, import.meta.url);

/** Every capture a page shows: the home chapters, the Safety topics and the Databases sections. */
const shown = [
  ...chapters.flatMap(chapterImages),
  ...safetyTopics.flatMap(({ image }) => (image ? [image] : [])),
  ...databaseSections.flatMap(({ image }) => (image ? [image] : [])),
];

test("pages show only the site's shots, and every site shot is shown", () => {
  for (const { shot } of shown) assert.ok(SITE_SHOTS.includes(shot), `${shot} is not in SITE_SHOTS`);
  assert.deepEqual([...new Set(shown.map(({ shot }) => shot))].sort(), [...SITE_SHOTS].sort());
});

test("every image on a page has alt text and a caption", () => {
  for (const image of shown) {
    assert.ok(image.alt.length >= 40, `${image.shot}: alt text too short`);
    assert.ok(image.caption.length > 0, `${image.shot}: no caption`);
  }
});

test("every site shot was converted, in both themes", () => {
  assert.deepEqual(Object.keys(screenshotManifest).sort(), [...SITE_SHOTS].sort());
  for (const [shot, entry] of Object.entries(screenshotManifest)) assert.deepEqual(entry.themes, ["light", "dark"], shot);
});

test("every converted file is in public/ at its size, and nothing else is", () => {
  const expected = new Set<string>();
  for (const [shot, { capture, themes }] of Object.entries(screenshotManifest)) {
    for (const theme of themes) {
      for (const width of WIDTHS) {
        const size = { width, height: scaledHeight(capture.width, capture.height, width) };
        for (const format of FORMATS) {
          const path = shotPath(shot, theme, width, format);
          expected.add(path);
          assert.ok(existsSync(publicFile(path)), `${path} is missing`);
          const bytes = readFileSync(publicFile(path));
          assert.deepEqual(format === "avif" ? avifSize(bytes) : webpSize(bytes), size, path);
        }
      }
    }
  }
  const present = readdirSync(publicFile("/screenshots")).map((name) => `/screenshots/${name}`);
  assert.deepEqual(present.filter((path) => !expected.has(path)), []);
});

// LiteSpeed on Hostinger sends .avif as text/plain unless told otherwise.
test("the server is told each screenshot format's content type", () => {
  const htaccess = new URL("../../public/.htaccess", import.meta.url);
  assert.ok(existsSync(htaccess), "public/.htaccess is missing");
  const types = new Map(
    [...readFileSync(htaccess, "utf8").matchAll(/^\s*AddType\s+(\S+)\s+(.+)$/gim)].flatMap(([, type, extensions]) =>
      extensions.trim().split(/\s+/).map((extension) => [extension.replace(/^\./, ""), type] as const)),
  );
  for (const format of FORMATS) assert.equal(types.get(format), `image/${format}`, format);
});
