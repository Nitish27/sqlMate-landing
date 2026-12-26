import assert from "node:assert/strict";
import test from "node:test";

import { faqs, featureHighlights } from "./landingContent.ts";

test("feature highlights describe shipped discovery and inspection workflows", () => {
  assert.deepEqual(featureHighlights.map(({ id }) => id), [
    "quick-open",
    "compare",
    "relationships",
    "inspect",
  ]);
  const copy = featureHighlights.map(({ description }) => description).join(" ");
  assert.match(copy, /saved queries/i);
  assert.match(copy, /read-only/i);
  assert.match(copy, /foreign keys/i);
  assert.match(copy, /sensitive values/i);
});

test("comparison FAQ does not imply a full-table diff or write capability", () => {
  const answer = faqs.find(({ question }) => question === "Can I compare two databases?")?.answer;
  assert.ok(answer);
  assert.match(answer, /same engine/i);
  assert.match(answer, /up to 200/i);
  assert.match(answer, /read-only/i);
  assert.match(answer, /not a full-table comparison/i);
});

test("TablePlus alternative FAQ describes supported capabilities without claiming parity", () => {
  const answer = faqs.find(({ question }) => question === "Is sqlMate a TablePlus alternative?")?.answer;
  assert.ok(answer);
  assert.match(answer, /free, open-source/i);
  assert.match(answer, /PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, Redis, and MongoDB/);
  assert.match(answer, /Features differ between apps/);
});

test("databases FAQ names Redis, Valkey and MongoDB and keeps the previews read-only", () => {
  const answer = faqs.find(({ question }) => question === "Which databases can I connect to?")?.answer;
  assert.ok(answer);
  assert.match(answer, /Redis 6\.0 and later/);
  assert.match(answer, /Valkey/);
  assert.match(answer, /MongoDB 4\.4 and later/);
  assert.match(answer, /SQL Server and ClickHouse are available as read-only previews/);
});

test("AI FAQ describes supported providers and reviewed requests", () => {
  const answer = faqs.find(({ question }) => question === "How does optional AI work?")?.answer;

  assert.ok(answer);
  for (const provider of ["Gemini", "Groq", "Claude", "OpenAI"]) {
    assert.ok(answer.includes(provider));
  }
  assert.match(answer, /your own.*API key/i);
  assert.match(answer, /review.*before sending/i);
});
