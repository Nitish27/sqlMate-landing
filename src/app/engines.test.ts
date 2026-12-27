import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { currentRelease } from "./currentRelease.ts";
import { checkedAgainst, engineSummary, engines, engineDisplayName, fullSqlEngineList } from "./engines.ts";
import { faqs } from "./landingContent.ts";

test("nine engines with unique ids", () => {
  assert.equal(engines.length, 9);
  assert.equal(new Set(engines.map(({ id }) => id)).size, engines.length);
});

test("the summary counts full support and previews", () => {
  assert.equal(
    engineSummary("0.24.0"),
    "9 engines: 7 with full support, 2 read-only previews. Checked against sqlMate 0.24.0.",
  );
});

test("Redis is shown with Valkey, the others under their own name", () => {
  assert.equal(engineDisplayName(engines.find(({ id }) => id === "redis")!), "Redis and Valkey");
  assert.equal(engineDisplayName(engines.find(({ id }) => id === "mongodb")!), "MongoDB");
});

test("every preview says it is read-only, and only previews do", () => {
  for (const engine of engines) {
    const saysReadOnly = engine.limits.some((limit) => /read-only/i.test(limit));
    assert.equal(saysReadOnly, engine.support === "preview", engine.name);
  }
});

test("the structure editor is not needed only where there is no schema", () => {
  for (const engine of engines) {
    assert.equal(engine.structureEditor === "not-needed", engine.family !== "sql", engine.name);
  }
});

test("the full-support SQL list uses a serial comma", () => {
  assert.equal(fullSqlEngineList(), "PostgreSQL, MySQL, MariaDB, SQLite, and DuckDB");
});

test("the databases FAQ names every engine and keeps the previews read-only", () => {
  const answer = faqs.find(({ question }) => question === "Which databases can I connect to?")?.answer;
  assert.ok(answer);
  assert.ok(answer.startsWith(`sqlMate supports ${fullSqlEngineList()}.`), answer);
  for (const engine of engines) {
    assert.ok(answer.includes(engine.name), `${engine.name} missing from the FAQ`);
    if (engine.alsoCovers) assert.ok(answer.includes(engine.alsoCovers), `${engine.alsoCovers} missing from the FAQ`);
  }
  assert.match(answer, /read-only previews/);
});

test("the table was checked against the release the site offers", () => {
  assert.equal(
    checkedAgainst,
    currentRelease.version,
    `engines.ts was checked against sqlMate ${checkedAgainst}, but the site offers ${currentRelease.version}. ` +
      "Check each row against that release (the next test does the flags), then update checkedAgainst.",
  );
});

const appEngines = new URL("../../../sqlMate/src/shared/engines.json", import.meta.url);

test(
  "each row matches the app's own engine flags",
  { skip: existsSync(appEngines) ? false : "the sqlMate repository is not checked out next to the site" },
  () => {
    const flags = JSON.parse(readFileSync(appEngines, "utf8")) as Record<
      string,
      { model: string; writes: boolean; compare: boolean; ai: boolean }
    >;
    for (const engine of engines) {
      const app = flags[engine.appId];
      assert.ok(app, `${engine.appId} is not in the app's engines.json`);
      assert.equal(engine.compare, app.compare, `${engine.name}: compare`);
      assert.equal(engine.ai, app.ai, `${engine.name}: AI`);
      assert.equal(engine.support === "preview", !app.writes, `${engine.name}: support`);
      const family = { sql: "sql", keyValue: "key-value", document: "document" }[app.model];
      assert.equal(engine.family, family, `${engine.name}: family`);
    }
    // Every engine the app knows has a row.
    for (const appId of Object.keys(flags)) {
      assert.ok(engines.some((engine) => engine.appId === appId), `${appId} has no row`);
    }
  },
);
