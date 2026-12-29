// Usage: npm run screenshots. Reads the captures in screenshots/ (see screenshots/README.md) and writes
// public/screenshots/, public/og.png and src/app/screenshotManifest.ts. Exits 1, writing nothing, if a capture
// is missing, misnamed, or its light and dark versions differ in size.
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import sharp from "sharp";

import {
  CORNER_RADIUS,
  FORMATS,
  SITE_SHOTS,
  WIDTHS,
  planShots,
  shotPath,
  sizeProblem,
  type ShotEntry,
  type Theme,
} from "../src/app/screenshots.ts";

const SOURCE = "screenshots";
const PUBLIC = "public";
const MANIFEST = "src/app/screenshotManifest.ts";

/** The sharing image: shot 01 from the column headers to just above the window's bottom edge, at its full width,
    so the sidebar, the three edited totals and their UPDATE statements are all in it. */
const SHARE = { capture: "01-main-window-light.png", crop: { left: 0, top: 272, width: 2876, height: 1510 }, width: 1200, height: 630 };

function stop(problems: string[]): never {
  console.error(`screenshots: ${problems.length} problem${problems.length === 1 ? "" : "s"}, nothing written`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

const plan = planShots(readdirSync(SOURCE));
if (plan.problems.length > 0) stop(plan.problems);

const found = new Map(plan.shots.map(({ name, themes }) => [name, themes]));
const capture = (shot: string, theme: Theme) => join(SOURCE, `${shot}-${theme}.png`);
const problems: string[] = [];
const sizes = new Map<string, { width: number; height: number }>();

for (const shot of SITE_SHOTS) {
  const themes = found.get(shot) ?? [];
  if (themes.length === 0) problems.push(`${shot}: no capture in ${SOURCE}/`);
  else if (themes.length === 1) console.warn(`${shot}: only a ${themes[0]} capture; the page shows it in both themes`);
  const measured: Partial<Record<Theme, { width: number; height: number }>> = {};
  for (const theme of themes) {
    const { width, height } = await sharp(capture(shot, theme)).metadata();
    measured[theme] = { width, height };
  }
  const problem = sizeProblem(shot, measured);
  if (problem) problems.push(problem);
  const first = measured[themes[0]];
  if (first) sizes.set(shot, first);
}
try {
  statSync(join(SOURCE, SHARE.capture));
} catch {
  problems.push(`${SHARE.capture}: missing, needed for the sharing image`);
}
if (problems.length > 0) stop(problems);

const kilobytes = (path: string) => `${Math.round(statSync(path).size / 1024)} KB`;
rmSync(join(PUBLIC, "screenshots"), { recursive: true, force: true });
mkdirSync(join(PUBLIC, "screenshots"));

/** The capture with the window's rounded corners cut out, so the desktop behind them is gone. sharp converts
    the capture's Display P3 colours to sRGB here and drops its metadata. */
async function windowOnly(path: string): Promise<Buffer> {
  const { width, height } = await sharp(path).metadata();
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${CORNER_RADIUS}"/></svg>`,
  );
  return sharp(path).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

const manifest: Record<string, ShotEntry> = {};
for (const shot of SITE_SHOTS) {
  const { width, height } = sizes.get(shot)!;
  const themes = found.get(shot)!;
  for (const theme of themes) {
    const window = await windowOnly(capture(shot, theme));
    for (const toWidth of WIDTHS) {
      const resized = sharp(window).resize({ width: toWidth });
      for (const format of FORMATS) {
        const path = join(PUBLIC, shotPath(shot, theme, toWidth, format));
        const encoder = format === "avif" ? resized.clone().avif({ quality: 62, effort: 5, chromaSubsampling: "4:4:4" }) : resized.clone().webp({ quality: 84, smartSubsample: true, effort: 5 });
        const info = await encoder.toFile(path);
        console.log(`${path}  ${info.width} × ${info.height}  ${kilobytes(path)}`);
      }
    }
  }
  manifest[shot] = { capture: { width, height }, themes };
}

// The crop takes in the window's two bottom corners. Fill each with the colour just inside it (the sidebar on the
// left, the footer on the right), so the image has square corners and no desktop.
const sharePath = join(PUBLIC, "og.png");
const shareCrop = await sharp(await windowOnly(join(SOURCE, SHARE.capture))).extract(SHARE.crop).png().toBuffer();
const inside = async (left: number) => {
  const { data } = await sharp(shareCrop).extract({ left, top: SHARE.crop.height - 4, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  return `rgb(${data[0]},${data[1]},${data[2]})`;
};
const half = Math.round(SHARE.crop.width / 2);
const behind = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SHARE.crop.width}" height="${SHARE.crop.height}">` +
    `<rect width="${half}" height="${SHARE.crop.height}" fill="${await inside(2 * CORNER_RADIUS)}"/>` +
    `<rect x="${half}" width="${SHARE.crop.width - half}" height="${SHARE.crop.height}" fill="${await inside(SHARE.crop.width - 2 * CORNER_RADIUS)}"/></svg>`,
);
// Two steps: sharp resizes before it composites, so a full-size overlay would no longer fit.
const filled = await sharp(behind).composite([{ input: shareCrop }]).flatten().png().toBuffer();
await sharp(filled).resize(SHARE.width, SHARE.height, { fit: "cover" }).png({ compressionLevel: 9 }).toFile(sharePath);
console.log(`${sharePath}  ${SHARE.width} × ${SHARE.height}  ${kilobytes(sharePath)}`);

const entries = Object.entries(manifest).map(
  ([shot, entry]) => `  "${shot}": { capture: { width: ${entry.capture.width}, height: ${entry.capture.height} }, themes: [${entry.themes.map((theme) => `"${theme}"`).join(", ")}] },`,
);
writeFileSync(
  MANIFEST,
  [
    "// Written by `npm run screenshots` (scripts/convert-screenshots.ts) from the captures in screenshots/. Do not edit by hand.",
    'import type { ShotEntry } from "./screenshots.ts";',
    "",
    "export const screenshotManifest: Record<string, ShotEntry> = {",
    ...entries,
    "};",
    "",
  ].join("\n"),
);
console.log(`${MANIFEST}  ${entries.length} shots`);
