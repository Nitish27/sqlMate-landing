import { currentRelease } from "../currentRelease";
import { formatReleaseDate } from "../formatting";
import { GITHUB_URL } from "../landingContent";

export { GITHUB_URL };

export const links = {
  github: GITHUB_URL,
  issues: `${GITHUB_URL}/issues`,
  newIssue: `${GITHUB_URL}/issues/new`,
  license: `${GITHUB_URL}/blob/main/LICENSE`,
  releases: `${GITHUB_URL}/releases`,
  /** Opened 2026-12-28 for the download page's "Not yet" note. */
  linuxIssue: `${GITHUB_URL}/issues/84`,
  feed: "/release-notes/feed.xml",
};

/** For metadata.alternates.types. Pages set it themselves: a page's alternates replace the layout's. */
export const feedAlternate = { "application/rss+xml": [{ url: "/release-notes/feed.xml", title: "sqlMate release notes" }] };

/** Who signs the site. City and start year come from the owner before launch (the built-page check refuses the placeholders from Task 7.2). */
export const maker = {
  name: "Nitish",
  github: "https://github.com/Nitish27",
  city: "[city]",
  since: "[year]",
};

export const releaseLine = `Version ${currentRelease.version}, released ${formatReleaseDate(currentRelease.publishedAt.slice(0, 10))}.`;
