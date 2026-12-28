import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { chapters, chapterText } from "./home/chapters.ts";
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

test("every image is in public/ at the size the page declares", () => {
  for (const chapter of chapters) {
    for (const image of chapter.images ?? []) {
      const file = new URL(`../../public${image.src}`, import.meta.url);
      assert.ok(existsSync(file), `${chapter.id}: ${image.src} is missing`);
      assert.deepEqual(webpSize(readFileSync(file)), { width: image.width, height: image.height }, image.src);
      assert.ok(image.alt.length >= 40, `${image.src}: alt text too short`);
      assert.ok(image.caption.length > 0, `${image.src}: no caption`);
    }
  }
});

test("each layout has what it needs", () => {
  for (const chapter of chapters) {
    const images = chapter.images?.length ?? 0;
    if (chapter.layout === "pair") assert.equal(images, 2, chapter.id);
    if (chapter.layout === "split") assert.ok(images <= 1, chapter.id);
    if (chapter.layout === "code") assert.ok(chapter.code, chapter.id);
    if (chapter.layout === "three-columns") assert.equal(chapter.columns?.length, 3, chapter.id);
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
