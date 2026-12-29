/**
 * The site's screenshots. Captures of the app go in screenshots/ (not committed) as NN-name-light.png and
 * NN-name-dark.png; `npm run screenshots` turns the ones listed here into AVIF and WebP files in
 * public/screenshots/ and records their sizes in screenshotManifest.ts. The shot list, with what each capture
 * shows, is sqlMate's marketing-demo/larkspur/SHOTS.md.
 */

export type Theme = "light" | "dark";

export const THEMES: readonly Theme[] = ["light", "dark"];
export const WIDTHS = [1200, 2400] as const;
export const FORMATS = ["avif", "webp"] as const;

/** The shots the site shows. The converter makes files for these and no others. */
export const SITE_SHOTS = [
  // The home page's chapters.
  "16-bulk-import",
  "04-quick-open",
  "05-structure-editor",
  "08-schema-compare",
  "09-data-compare",
  "12-redis-keys",
  "13-mongodb-document",
  "14-duckdb-query",
  // The Safety page's topics.
  "06-confirm-prompt",
  "16-ssh-host-key",
  "07-sensitive-data",
  // The Databases page's sections.
  "14-duckdb-parquet",
];

/**
 * The radius the converter cuts the window's corners to, in capture pixels. macOS draws the window with a
 * rounded corner about 33 pixels across in a Retina capture; a circle of 36 sits just inside it, so none of the
 * desktop behind the corner is left.
 */
export const CORNER_RADIUS = 36;

/** A capture shown on a page, with its alt text and caption. Its size comes from screenshotManifest.ts. */
export interface ShotImage {
  shot: string;
  alt: string;
  caption: string;
}

/** What the converter records for each shot: the size of the capture and the themes it was taken in. */
export interface ShotEntry {
  capture: { width: number; height: number };
  themes: Theme[];
}

export const shotPath = (shot: string, theme: Theme, width: number, format: string) => `/screenshots/${shot}-${theme}-${width}.${format}`;

/** The height of an image scaled to `toWidth`, as the converter writes it. */
export const scaledHeight = (width: number, height: number, toWidth: number) => Math.round((height * toWidth) / width);

const SHOT_FILE = /^(\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*)-(light|dark)\.png$/;

export interface ShotPlan {
  shots: { name: string; themes: Theme[] }[];
  /** Files that are not captures, such as notes or a folder of alternates. */
  skipped: string[];
  /** Names that start like a capture but break the pattern: probably a typo, so the converter stops. */
  problems: string[];
}

/** Sorts the files in screenshots/ into shots, refused names and files to skip. */
export function planShots(files: string[]): ShotPlan {
  const themes = new Map<string, Set<Theme>>();
  const skipped: string[] = [];
  const problems: string[] = [];
  for (const file of files) {
    const match = SHOT_FILE.exec(file);
    if (match) {
      const [, name, theme] = match;
      themes.set(name, (themes.get(name) ?? new Set()).add(theme as Theme));
    } else if (/^\d/.test(file)) {
      problems.push(`${file}: not named NN-name-light.png or NN-name-dark.png (lowercase, hyphens)`);
    } else {
      skipped.push(file);
    }
  }
  const shots = [...themes]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, found]) => ({ name, themes: THEMES.filter((theme) => found.has(theme)) }));
  return { shots, skipped, problems };
}

type Size = { width: number; height: number };

/** A light and a dark capture of one shot share a size, so one width and height fit both. */
export function sizeProblem(shot: string, sizes: Partial<Record<Theme, Size>>): string | null {
  const { light, dark } = sizes;
  if (!light || !dark || (light.width === dark.width && light.height === dark.height)) return null;
  return `${shot}: light is ${light.width} × ${light.height}, dark is ${dark.width} × ${dark.height}`;
}
