// Checks run on the built site (out/) by `npm run check:pages`. Each later task adds its route here.

/**
 * Files other sites fetch to confirm we own sqlmate.io. Each sits in public/ exactly as the site gave it, must
 * stay online to stay verified, and is not a page: the page checks below do not apply to it.
 */
export const OWNERSHIP_FILES = [
  // VerifiedDR (domain rating and directory listings).
  "verifieddr-site-verification.html",
];

/** Whether a built .html file is one of the site's pages, as opposed to an ownership file. */
export const isPage = (route: string) => !OWNERSHIP_FILES.includes(route);

export const REQUIRED_ROUTES = [
  "index.html",
  "download/index.html",
  "databases/index.html",
  "safety/index.html",
  "support/index.html",
  "privacy/index.html",
  "code-signing/index.html",
  "release-notes/index.html",
  "release-notes/feed.xml",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  ...OWNERSHIP_FILES,
];

const SITE_URL = "https://sqlmate.io";

const tags = (html: string, name: string) => html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];
const attribute = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const meta = (html: string, key: "name" | "property", value: string) =>
  tags(html, "meta").find((tag) => attribute(tag, key) === value)?.match(/\scontent="([^"]*)"/)?.[1];

/** A page search engines may index needs its own canonical URL (folder form, with the trailing slash), a
    description, a title naming sqlMate, and the sharing image. */
function metadataProblems(route: string, html: string): string[] {
  if (meta(html, "name", "robots")?.includes("noindex")) return [];
  const expected = `${SITE_URL}/${route.replace(/(^|\/)index\.html$/, "$1")}`;
  const canonical = tags(html, "link").find((tag) => attribute(tag, "rel") === "canonical");
  const href = canonical && attribute(canonical, "href");
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "";
  return [
    href === expected ? null : `${route}: canonical is ${href ?? "missing"}, expected ${expected}`,
    meta(html, "name", "description") ? null : `${route}: no meta description`,
    meta(html, "property", "og:url") === expected ? null : `${route}: og:url is ${meta(html, "property", "og:url") ?? "missing"}, expected ${expected}`,
    meta(html, "property", "og:image") ? null : `${route}: no og:image`,
    /sqlMate/.test(title) ? null : `${route}: title "${title}" does not name sqlMate`,
  ].filter((problem): problem is string => problem !== null);
}

/** Every image file on this site that a page's <img> and <source> elements name, in src or srcset, once each. */
export function localImages(html: string): string[] {
  const paths = new Set<string>();
  for (const tag of [...tags(html, "img"), ...tags(html, "source")]) {
    const src = attribute(tag, "src");
    const srcset = attribute(tag, "srcset") ?? attribute(tag, "srcSet");
    const candidates = [src, ...(srcset?.split(",").map((entry) => entry.trim().split(/\s+/)[0]) ?? [])];
    for (const path of candidates) if (path?.startsWith("/") && !path.startsWith("//")) paths.add(path);
  }
  return [...paths];
}

export function checkPage(route: string, html: string): string[] {
  const problems: string[] = [];

  const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (headings !== 1) problems.push(`${route}: ${headings} <h1> elements, expected 1`);

  if (/fonts\.(googleapis|gstatic)\.com/.test(html)) problems.push(`${route}: requests Google Fonts`);

  for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
    const missing = ["alt", "width", "height"].filter((name) => !new RegExp(`\\s${name}=`).test(tag));
    if (missing.length > 0) problems.push(`${route}: <img> without ${missing.join(", ")}: ${tag.slice(0, 100)}`);
  }

  // \b before "_" fails, so installer names such as SqlMate_0.24.0_universal.dmg pass.
  const misspelled = html.match(/\bSqlMate\b/g)?.length ?? 0;
  if (misspelled > 0) problems.push(`${route}: "SqlMate" appears ${misspelled} times; write sqlMate`);

  const placeholders = [...new Set(html.match(/\[(city|year|your name)\]/gi) ?? [])];
  if (placeholders.length > 0) problems.push(`${route}: placeholder ${placeholders.join(" ")} still on the page`);

  problems.push(...metadataProblems(route, html));

  return problems;
}
