// Checks run on the built site (out/) by `npm run check:pages`. Each later task adds its route here.
export const REQUIRED_ROUTES = [
  "index.html",
  "download/index.html",
  "databases/index.html",
  "safety/index.html",
  "support/index.html",
  "privacy/index.html",
  "release-notes/index.html",
  "release-notes/feed.xml",
  "404.html",
  "sitemap.xml",
  "robots.txt",
];

export interface PageCheckOptions {
  /** True until the owner's facts (city, start year) are in: Task 7.2 turns it off. */
  allowPlaceholders: boolean;
}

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

export function checkPage(route: string, html: string, options: PageCheckOptions = { allowPlaceholders: false }): string[] {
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

  if (!options.allowPlaceholders) {
    const placeholders = [...new Set(html.match(/\[(city|year)\]/g) ?? [])];
    if (placeholders.length > 0) problems.push(`${route}: placeholder ${placeholders.join(" ")} still on the page`);
  }

  problems.push(...metadataProblems(route, html));

  return problems;
}
