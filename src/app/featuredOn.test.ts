import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { featuredOn } from "./featuredOn.ts";

const publicFile = (path: string) => new URL(`../../public${path}`, import.meta.url);

test("Twelve Tools is linked, as its free listing requires", () => {
  assert.ok(featuredOn.some(({ href }) => href === "https://twelve.tools"));
});

test("Fazier is linked to sqlMate's launch page", () => {
  assert.ok(featuredOn.some(({ href }) => href === "https://fazier.com/launches/sqlmate.io"));
});

test("each badge links to its site over https and has a light and a dark image", () => {
  for (const badge of featuredOn) {
    assert.equal(new URL(badge.href).protocol, "https:", badge.name);
    assert.ok(badge.name.length > 0);
    for (const path of Object.values(badge.images)) {
      assert.match(path, /^\/badges\/[a-z0-9-]+\.svg$/, `${badge.name}: ${path}`);
      assert.ok(existsSync(publicFile(path)), `${badge.name}: public${path} is missing`);
    }
    assert.notEqual(badge.images.light, badge.images.dark, badge.name);
  }
});

test("each badge's alt text says what its image says", () => {
  const alt = Object.fromEntries(featuredOn.map(({ name, alt }) => [name, alt]));
  assert.equal(alt["Twelve Tools"], "Featured on Twelve Tools");
  assert.equal(alt["Fazier"], "Launched on Fazier");
});

test("the badges share one height, so they sit in a line", () => {
  assert.deepEqual(new Set(featuredOn.map(({ height }) => height)).size, 1, featuredOn.map(({ name, height }) => `${name}: ${height}`).join(", "));
});

test("each badge is shown at its image's own shape", () => {
  for (const badge of featuredOn) {
    for (const path of Object.values(badge.images)) {
      const viewBox = readFileSync(publicFile(path), "utf8").match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
      assert.ok(viewBox, `${path} has no viewBox`);
      const ratio = Number(viewBox[1]) / Number(viewBox[2]);
      assert.ok(Math.abs(badge.width / badge.height - ratio) / ratio < 0.02, `${path}: ${badge.width}×${badge.height} vs ${viewBox[1]}×${viewBox[2]}`);
    }
  }
});

// A badge is someone else's file served from sqlmate.io; opened on its own, an SVG can run script.
test("badge files hold no script, event handlers or outside references", () => {
  for (const badge of featuredOn) {
    for (const path of Object.values(badge.images)) {
      const svg = readFileSync(publicFile(path), "utf8");
      assert.doesNotMatch(svg, /<script|<foreignObject|\son[a-z]+\s*=|(?:xlink:)?href\s*=\s*["'](?!#)/i, path);
    }
  }
});
