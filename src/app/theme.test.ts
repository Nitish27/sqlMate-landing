import assert from "node:assert/strict";
import test from "node:test";

import { THEME_KEY, choiceLabel, nextChoice, readChoice, resolveTheme, themeScript } from "./theme.ts";

test("a stored choice is read back, and anything else means System", () => {
  assert.equal(readChoice("light"), "light");
  assert.equal(readChoice("dark"), "dark");
  assert.equal(readChoice("system"), "system");
  assert.equal(readChoice(null), "system");
  assert.equal(readChoice("blue"), "system");
});

test("System follows the computer; Light and Dark do not", () => {
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("light", false), "light");
  assert.equal(resolveTheme("dark", true), "dark");
  assert.equal(resolveTheme("dark", false), "dark");
});

test("the header button cycles Light, Dark, System and back", () => {
  assert.equal(nextChoice("light"), "dark");
  assert.equal(nextChoice("dark"), "system");
  assert.equal(nextChoice("system"), "light");
});

test("each label names the current theme and what a click does", () => {
  assert.equal(choiceLabel("light"), "Theme: light. Switch to dark");
  assert.equal(choiceLabel("dark"), "Theme: dark. Switch to match your system");
  assert.equal(choiceLabel("system"), "Theme: matches your system. Switch to light");
});

test("the script that runs before paint reads the same key and knows all three choices", () => {
  assert.ok(themeScript.includes(`'${THEME_KEY}'`));
  for (const choice of ["light", "dark", "system"]) assert.ok(themeScript.includes(`'${choice}'`), choice);
  assert.ok(themeScript.includes("prefers-color-scheme: dark"));
  assert.ok(themeScript.includes("themeChoice"));
});
