// Usage: npm run check:pages   (after npm run build). Exits 1 and lists every problem found in out/.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { REQUIRED_ROUTES, checkPage } from "../src/app/builtPages.ts";

// The owner's city and start year are not in yet; Task 7.2 sets this to false.
const allowPlaceholders = true;

const outDir = process.argv[2] ?? "out";
if (!existsSync(outDir)) {
  console.error(`check:pages: ${outDir}/ does not exist; run npm run build first`);
  process.exit(1);
}

const htmlFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  if (entry.isDirectory()) return entry.name === "_next" ? [] : htmlFiles(path);
  return entry.name.endsWith(".html") ? [path] : [];
});

const problems = [
  ...REQUIRED_ROUTES.filter((route) => !existsSync(join(outDir, route))).map((route) => `${route}: missing from ${outDir}/`),
  ...htmlFiles(outDir).flatMap((file) => checkPage(relative(outDir, file), readFileSync(file, "utf8"), { allowPlaceholders })),
];

if (problems.length > 0) {
  console.error(`check:pages: ${problems.length} problem${problems.length === 1 ? "" : "s"}`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`check:pages: ${htmlFiles(outDir).length} pages checked, no problems`);
