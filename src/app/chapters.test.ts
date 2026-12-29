import assert from "node:assert/strict";
import test from "node:test";

import { chapters, chapterText } from "./home/chapters.ts";
import { shortcuts } from "./shortcuts.ts";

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
