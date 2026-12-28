import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { findCopyProblems } from "./copyRules.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
// These files name the mistakes they look for.
const rulesFiles = ["copyRules.ts", "builtPages.ts"];

const sources = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  if (entry.isDirectory()) return sources(path);
  return /\.tsx?$/.test(entry.name) && !entry.name.endsWith(".test.ts") && !rulesFiles.includes(entry.name) ? [path] : [];
});

test("the rules catch what they are meant to catch", () => {
  assert.equal(findCopyProblems("SqlMate is free").length, 1);
  assert.equal(findCopyProblems("SqlMate-operated servers").length, 1);
  assert.equal(findCopyProblems("SqlMate_0.24.0_universal.dmg").length, 0);
  assert.equal(findCopyProblems("Open PostgreSQL, MySQL,\n  or SQLite").length, 1);
  assert.equal(findCopyProblems("a native sql editor").length, 1);
  assert.equal(findCopyProblems("Seamless sync").length, 1);
  assert.equal(findCopyProblems("sqlMate supports PostgreSQL, MySQL, MariaDB, SQLite, and DuckDB").length, 0);
  assert.equal(findCopyProblems("01 / NAVIGATE").length, 1);
  assert.equal(findCopyProblems("Powerful yet intuitive").length, 1);
  assert.equal(findCopyProblems("Data Compare checks up to 200 rows / side").length, 0);
  assert.equal(findCopyProblems('city: "[city]", since: "[year]"').length, 2);
  assert.equal(findCopyProblems("an array [cities] of years").length, 0);
});

test("site copy follows the copy rules", () => {
  const problems = sources(root).flatMap((file) =>
    findCopyProblems(readFileSync(file, "utf8")).map(({ rule, match }) => `${relative(root, file)}: ${rule}: "${match}"`));
  assert.deepEqual(problems, []);
});
