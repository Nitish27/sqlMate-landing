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

/** Who signs the site, in the footer credit. */
export const maker = {
  name: "Nitish",
  github: "https://github.com/Nitish27",
};

export const releaseLine = `Version ${currentRelease.version}, released ${formatReleaseDate(currentRelease.publishedAt.slice(0, 10))}.`;
