/** The fields of a release the feed uses. */
export interface FeedRelease {
  version: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
}

const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const escapeXml = (text: string) => text.replace(/[&<>"']/g, (character) => entities[character]);

/** Midday UTC, so the date reads the same in every time zone: "Sat, 26 Dec 2026 12:00:00 GMT". */
const rfc822 = (date: string) => new Date(`${date}T12:00:00Z`).toUTCString();

/** RSS 2.0 for /release-notes/feed.xml, one item per release in the order given (newest first). */
export function buildReleaseFeed(releases: readonly FeedRelease[], siteUrl: string): string {
  const page = `${siteUrl}/release-notes/`;
  const items = releases.map(({ version, date, summary }) => {
    const permalink = `${page}#v${version}`;
    return [
      "    <item>",
      `      <title>${escapeXml(`sqlMate ${version}`)}</title>`,
      `      <link>${escapeXml(permalink)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(permalink)}</guid>`,
      `      <pubDate>${rfc822(date)}</pubDate>`,
      // Backticks mark code on the page; a feed reader shows plain text.
      `      <description>${escapeXml(summary.replaceAll("`", ""))}</description>`,
      "    </item>",
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>sqlMate release notes</title>",
    `    <link>${escapeXml(page)}</link>`,
    `    <atom:link href="${escapeXml(`${page}feed.xml`)}" rel="self" type="application/rss+xml"/>`,
    "    <description>What is new, improved and fixed in each sqlMate release.</description>",
    "    <language>en</language>",
    ...(releases[0] ? [`    <lastBuildDate>${rfc822(releases[0].date)}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
