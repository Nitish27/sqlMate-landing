import assert from "node:assert/strict";
import test from "node:test";

import { heroMessage, heroRows, pendingStatements } from "./heroModel.ts";

test("the three edited totals become three UPDATE statements, in row order", () => {
  assert.deepEqual(pendingStatements(heroRows), [
    'UPDATE "public"."orders" SET "total" = 95.00 WHERE "id" = 4817;',
    'UPDATE "public"."orders" SET "total" = 55.00 WHERE "id" = 4819;',
    'UPDATE "public"."orders" SET "total" = 98.40 WHERE "id" = 4821;',
  ]);
});

test("a row without an edit produces no statement", () => {
  assert.deepEqual(pendingStatements(heroRows.filter(({ edited }) => edited === undefined)), []);
});

test("the footer's message for each step", () => {
  assert.equal(heroMessage("pending", 3, "larkspur_staging"), "3 pending changes");
  assert.equal(heroMessage("confirm", 3, "larkspur_staging"), "Run 3 statements on larkspur_staging?");
  assert.equal(heroMessage("done", 3, "larkspur_staging"), "Committed 3 changes to larkspur_staging.");
  assert.equal(heroMessage("discarded", 3, "larkspur_staging"), "Discarded 3 changes. Nothing was written.");
});

test("one change is not plural", () => {
  assert.equal(heroMessage("pending", 1, "larkspur_staging"), "1 pending change");
  assert.equal(heroMessage("confirm", 1, "larkspur_staging"), "Run 1 statement on larkspur_staging?");
});

test("seven rows with unique ids", () => {
  assert.equal(heroRows.length, 7);
  assert.equal(new Set(heroRows.map(({ id }) => id)).size, 7);
});
