import assert from "node:assert/strict";
import test from "node:test";

import { SITE_SHOTS, planShots, scaledHeight, shotPath, sizeProblem } from "./screenshots.ts";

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
