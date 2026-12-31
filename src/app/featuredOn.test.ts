import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { featuredOn } from "./featuredOn.ts";

const publicFile = (path: string) => new URL(`../../public${path}`, import.meta.url);

test("every directory whose free listing requires a link is linked", () => {
  assert.ok(featuredOn.some(({ href }) => href === "https://twelve.tools"));
  assert.ok(featuredOn.some(({ href }) => href === "https://nicklaunches.com/products/sqlmate/"));
  assert.ok(featuredOn.some(({ href }) => href === "https://shiporsleep.com/"));
  assert.ok(featuredOn.some(({ href }) => href === "https://neeed.directory"));
  assert.ok(featuredOn.some(({ href }) => href === "https://vibecodinglist.com/projects/sqlmate?utm_source=vcl_badge&utm_medium=builder_site&utm_campaign=listed_badge&utm_content=sqlmate"));
});

test("each badge links to its site over https and has an image for each theme", () => {
  for (const badge of featuredOn) {
    assert.equal(new URL(badge.href).protocol, "https:", badge.name);
    assert.ok(badge.name.length > 0);
    for (const path of Object.values(badge.images)) {
      assert.match(path, /^\/badges\/[a-z0-9-]+\.(?:svg|png)$/, `${badge.name}: ${path}`);
      assert.ok(existsSync(publicFile(path)), `${badge.name}: public${path} is missing`);
    }
  }
});

test("each badge's alt text says what its image says", () => {
  const alt = Object.fromEntries(featuredOn.map(({ name, alt }) => [name, alt]));
  assert.equal(alt["Twelve Tools"], "Featured on Twelve Tools");
  assert.equal(alt["Nick Launches"], "Featured on Nick Launches");
  assert.equal(alt["ShipOrSleep"], "Listed on ShipOrSleep");
  assert.equal(alt["neeed"], "Featured on neeed");
  assert.equal(alt["VibeCodingList"], "Featured on VibeCodingList");
});

test("the badges share one height, so they sit in a line", () => {
  assert.deepEqual(new Set(featuredOn.map(({ height }) => height)).size, 1, featuredOn.map(({ name, height }) => `${name}: ${height}`).join(", "));
});

const PNG_SIGNATURE = "89504e470d0a1a0a";

/** An SVG's viewBox size, or a PNG's pixel size from its header. */
const imageSize = (path: string): [number, number] => {
  const bytes = readFileSync(publicFile(path));
  if (path.endsWith(".png")) {
    assert.equal(bytes.subarray(0, 8).toString("hex"), PNG_SIGNATURE, `${path} is not a PNG`);
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  }
  const viewBox = bytes.toString("utf8").match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(viewBox, `${path} has no viewBox`);
  return [Number(viewBox[1]), Number(viewBox[2])];
};

test("each badge is shown at its image's own shape", () => {
  for (const badge of featuredOn) {
    for (const path of Object.values(badge.images)) {
      const [width, height] = imageSize(path);
      const ratio = width / height;
      assert.ok(Math.abs(badge.width / badge.height - ratio) / ratio < 0.02, `${path}: ${badge.width}×${badge.height} vs ${width}×${height}`);
    }
  }
});

// One image can serve both themes only if it brings its own background, so it reads on light and dark alike.
test("a badge with one image for both themes draws its own filled background", () => {
  for (const badge of featuredOn.filter(({ images }) => images.light === images.dark)) {
    const svg = readFileSync(publicFile(badge.images.light), "utf8");
    const firstShape = svg.match(/<(rect|path|circle)\b[^>]*>/)?.[0] ?? "";
    assert.match(firstShape, /^<rect\b/, `${badge.name}: the first shape is not a background rect`);
    const [badgeWidth, badgeHeight] = imageSize(badge.images.light);
    const size = (name: string) => Number(firstShape.match(new RegExp(`\\b${name}="([\\d.]+)"`))?.[1] ?? 0);
    assert.ok(size("width") >= badgeWidth - 2 && size("height") >= badgeHeight - 2, `${badge.name}: the background does not cover the badge`);
    assert.match(firstShape, /\bfill="#(?:[0-9a-f]{3}|[0-9a-f]{6})"/i, `${badge.name}: the background has no solid fill`);
  }
});

// A badge is someone else's file served from sqlmate.io; opened on its own, an SVG can run script. A PNG can't.
test("badge files hold no script, event handlers or outside references", () => {
  for (const badge of featuredOn) {
    for (const path of Object.values(badge.images)) {
      if (path.endsWith(".png")) continue;
      const svg = readFileSync(publicFile(path), "utf8");
      // Links may point inside the file or hold an embedded picture, never anywhere else.
      assert.doesNotMatch(svg, /<script|<foreignObject|\son[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#|data:image\/(?:png|jpeg|gif|webp);base64,)/i, path);
      assert.doesNotMatch(svg, /@import|url\(\s*["']?(?!#)/i, path);
    }
  }
});
