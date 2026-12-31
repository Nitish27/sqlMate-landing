// Usage: npm run check:pages   (after npm run build). Exits 1 and lists every problem found in out/.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { REQUIRED_ROUTES, checkPage, isPage, localImages } from "../src/app/builtPages.ts";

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
// Ownership files are .html too, but not pages.
const pages = htmlFiles(outDir).filter((file) => isPage(relative(outDir, file)));

const problems = [
  ...REQUIRED_ROUTES.filter((route) => !existsSync(join(outDir, route))).map((route) => `${route}: missing from ${outDir}/`),
  ...pages.flatMap((file) => {
    const route = relative(outDir, file);
    const html = readFileSync(file, "utf8");
    const missing = localImages(html).filter((path) => !existsSync(join(outDir, decodeURI(path))));
    return [...checkPage(route, html), ...missing.map((path) => `${route}: names ${path}, which is not in ${outDir}/`)];
  }),
];

if (problems.length > 0) {
  console.error(`check:pages: ${problems.length} problem${problems.length === 1 ? "" : "s"}`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`check:pages: ${pages.length} pages checked, no problems`);
