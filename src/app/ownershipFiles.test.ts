import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { OWNERSHIP_FILES, REQUIRED_ROUTES, isPage } from "./builtPages.ts";

const publicFile = (name: string) => new URL(`../../public/${name}`, import.meta.url);

test("VerifiedDR's ownership file is served unchanged from the site root", () => {
  assert.ok(OWNERSHIP_FILES.includes("verifieddr-site-verification.html"));
  const text = readFileSync(publicFile("verifieddr-site-verification.html"), "utf8");
  assert.match(text, /^verifieddr-site-verification=[A-Za-z0-9_-]{20,}\n$/);
});

// The directory re-checks the file, so the listing is lost if a build ever leaves it out.
test("every ownership file must be in the build", () => {
  for (const name of OWNERSHIP_FILES) assert.ok(REQUIRED_ROUTES.includes(name), name);
});

test("ownership files are not checked as pages", () => {
  for (const name of OWNERSHIP_FILES) assert.equal(isPage(name), false, name);
  for (const route of ["index.html", "download/index.html", "404.html"]) assert.equal(isPage(route), true, route);
});
