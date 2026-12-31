import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { featuredOn } from "./featuredOn.ts";

const publicFile = (path: string) => new URL(`../../public${path}`, import.meta.url);

test("Twelve Tools and Nick Launches are linked, as their free listings require", () => {
  assert.ok(featuredOn.some(({ href }) => href === "https://twelve.tools"));
  assert.ok(featuredOn.some(({ href }) => href === "https://nicklaunches.com/products/sqlmate/"));
});

test("each badge links to its site over https and has a light and a dark image", () => {
  for (const badge of featuredOn) {
    assert.equal(new URL(badge.href).protocol, "https:", badge.name);
    assert.ok(badge.name.length > 0);
    for (const path of Object.values(badge.images)) {
      assert.match(path, /^\/badges\/[a-z0-9-]+\.(?:svg|png)$/, `${badge.name}: ${path}`);
      assert.ok(existsSync(publicFile(path)), `${badge.name}: public${path} is missing`);
    }
    assert.notEqual(badge.images.light, badge.images.dark, badge.name);
  }
});

test("each badge's alt text says what its image says", () => {
  const alt = Object.fromEntries(featuredOn.map(({ name, alt }) => [name, alt]));
  assert.equal(alt["Twelve Tools"], "Featured on Twelve Tools");
  assert.equal(alt["Nick Launches"], "Featured on Nick Launches");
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

// A badge is someone else's file served from sqlmate.io; opened on its own, an SVG can run script. A PNG can't.
test("badge files hold no script, event handlers or outside references", () => {
  for (const badge of featuredOn) {
    for (const path of Object.values(badge.images)) {
      if (path.endsWith(".png")) continue;
      const svg = readFileSync(publicFile(path), "utf8");
      assert.doesNotMatch(svg, /<script|<foreignObject|\son[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)/i, path);
    }
  }
});
