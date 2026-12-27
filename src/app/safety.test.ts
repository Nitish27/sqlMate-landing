import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { alwaysAsks, defaultSetting, safetySettings } from "./safety.ts";

test("three settings, in the app's order, with one default", () => {
  assert.deepEqual(safetySettings.map(({ mode }) => mode), ["Safe", "Alert", "Silent"]);
  assert.deepEqual(safetySettings.map(({ label }) => label), [
    "Read-only",
    "Confirm queries & writes",
    "No confirmation",
  ]);
  assert.equal(defaultSetting.label, "Confirm queries & writes");
});

test("under the default, SQL is shown before it runs", () => {
  assert.match(defaultSetting.queries, /SQL is shown to you before it runs/);
  assert.match(defaultSetting.changes, /shown to you first/i);
});

test("read-only blocks changes and allows one SELECT at a time", () => {
  const readOnly = safetySettings.find(({ mode }) => mode === "Safe")!;
  assert.match(readOnly.queries, /one SELECT at a time/);
  assert.equal(readOnly.changes, "Blocked.");
});

test("the always-ask list covers drops, Redis deletes and KEYS, and MongoDB removals", () => {
  assert.match(alwaysAsks, /dropping a column, index, foreign key, or primary key/);
  assert.match(alwaysAsks, /deleting Redis keys/);
  assert.match(alwaysAsks, /KEYS/);
  assert.match(alwaysAsks, /deleting documents, truncating or dropping a collection, and dropping a database/);
});

const appLabels = new URL("../../../sqlMate/src/utils/connectionClarity.ts", import.meta.url);

test(
  "labels match the app's own",
  { skip: existsSync(appLabels) ? false : "the sqlMate repository is not checked out next to the site" },
  () => {
    const source = readFileSync(appLabels, "utf8");
    for (const { mode, label } of safetySettings) {
      assert.ok(source.includes(`${mode}: '${label}'`), `${mode} is not labelled "${label}" in the app`);
    }
  },
);
