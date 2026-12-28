import { formatReleaseDate } from "./formatting.ts";

interface ReleaseLike {
  version: string;
  date: string;
  summary: string;
  sections: { title: string; items: { title?: string; text: string }[] }[];
}

/** Up to the first full stop that is followed by a space, or the whole text. */
export function firstSentence(text: string): string {
  const end = text.search(/\.\s/);
  return end === -1 ? text : text.slice(0, end + 1);
}

/** The home page's "Latest release" block: the newest release, shortened, and how many came out that month. */
export function latestRelease(releases: ReleaseLike[]) {
  const [newest] = releases;
  const yearMonth = newest.date.slice(0, 7);
  const items = (newest.sections[0]?.items ?? []).slice(0, 3).map(({ title, text }) => ({ title, text: firstSentence(text) }));
  return {
    version: newest.version,
    date: formatReleaseDate(newest.date),
    summary: newest.summary,
    items,
    month: formatReleaseDate(`${yearMonth}-01`).replace(/^1 /, ""),
    monthCount: releases.filter(({ date }) => date.startsWith(yearMonth)).length,
  };
}
