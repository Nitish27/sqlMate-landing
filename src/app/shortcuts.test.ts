import assert from "node:assert/strict";
import test from "node:test";

import { shortcutById, shortcuts, spokenKeys } from "./shortcuts.ts";

test("ids and labels are unique", () => {
  assert.equal(new Set(shortcuts.map(({ id }) => id)).size, shortcuts.length);
  assert.equal(new Set(shortcuts.map(({ label }) => label)).size, shortcuts.length);
});

test("macOS keys use symbols, Windows keys use words", () => {
  for (const { id, mac, windows } of shortcuts) {
    assert.ok(!mac.some((key) => key === "Ctrl" || key === "Cmd"), `${id}: macOS list names Ctrl or Cmd`);
    assert.ok(!windows.some((key) => /[⌘⇧⌥↩]/.test(key)), `${id}: Windows list uses a symbol`);
  }
});

test("Windows has the same keys as macOS, in its own modifier order", () => {
  for (const { id, mac, windows } of shortcuts) {
    assert.equal(windows.length, mac.length, id);
    assert.equal(windows.at(-1), { "↩": "Enter" }[mac.at(-1)!] ?? mac.at(-1), `${id}: last key`);
  }
});

test("screen readers hear the key names", () => {
  assert.equal(spokenKeys(["⇧", "⌘", "T"]), "Shift Command T");
  assert.equal(spokenKeys(["Ctrl", "Enter"]), "Control Enter");
});

test("the app's shortcuts are all there", () => {
  assert.deepEqual(shortcutById("quick-open").mac, ["⌘", "P"]);
  assert.deepEqual(shortcutById("reopen-tab").windows, ["Ctrl", "Shift", "T"]);
  assert.deepEqual(shortcutById("run-statement").windows, ["Ctrl", "Enter"]);
  assert.throws(() => shortcutById("nope"), /No shortcut "nope"/);
});
