import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

import { chapters, chapterImages, chapterText } from "./home/chapters.ts";
import { screenshotManifest } from "./screenshotManifest.ts";
import { FORMATS, SITE_SHOTS, WIDTHS, scaledHeight, shotPath } from "./screenshots.ts";
import { shortcuts } from "./shortcuts.ts";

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

test("each chapter shows only the site's shots, and every site shot is shown", () => {
  const used = chapters.flatMap(chapterImages).map(({ shot }) => shot);
  for (const shot of used) assert.ok(SITE_SHOTS.includes(shot), `${shot} is not in SITE_SHOTS`);
  assert.deepEqual([...new Set(used)].sort(), [...SITE_SHOTS].sort());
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

test("every image has alt text and a caption", () => {
  for (const chapter of chapters) {
    for (const image of chapterImages(chapter)) {
      assert.ok(image.alt.length >= 40, `${image.shot}: alt text too short`);
      assert.ok(image.caption.length > 0, `${image.shot}: no caption`);
    }
  }
});

test("each layout has what it needs", () => {
  for (const chapter of chapters) {
    const images = chapter.images?.length ?? 0;
    if (chapter.layout === "pair") assert.equal(images, 2, chapter.id);
    if (chapter.layout === "split") assert.ok(images <= 1, chapter.id);
    if (chapter.layout === "three-columns") {
      assert.equal(chapter.columns?.length, 3, chapter.id);
      const withImage = chapter.columns?.filter(({ image }) => image).length;
      assert.ok(withImage === 0 || withImage === 3, `${chapter.id}: every column has an image, or none does`);
    }
  }
});

test("every key in the text is a real shortcut", () => {
  const ids = new Set(shortcuts.map(({ id }) => id));
  for (const chapter of chapters) {
    for (const [, id] of chapterText(chapter).matchAll(/\{\{key:([a-z-]+)\}\}/g)) {
      assert.ok(ids.has(id), `${chapter.id}: unknown shortcut ${id}`);
    }
  }
});

test("no stand-in from the preview ships", () => {
  for (const chapter of chapters) assert.doesNotMatch(chapterText(chapter), /\bdrawn\b|screenshot \d|\[(city|year|your name)\]/i, chapter.id);
});
