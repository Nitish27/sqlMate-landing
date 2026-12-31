import type { MetadataRoute } from "next";

import { releases } from "./releaseNotes";

export const dynamic = "force-static";

const baseUrl = "https://sqlmate.io";
const latestRelease = new Date(`${releases[0].date}T00:00:00.000Z`);
// The support and privacy text last changed on this day.
const pagesChanged = new Date("2026-12-27T00:00:00.000Z");
// The code signing policy's text last changed on this day.
const codeSigningChanged = new Date("2026-12-31T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      lastModified: latestRelease,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/download/`,
      lastModified: latestRelease,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/release-notes/`,
      lastModified: latestRelease,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/databases/`,
      lastModified: latestRelease,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/safety/`,
      lastModified: latestRelease,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/support/`,
      lastModified: pagesChanged,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: pagesChanged,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/code-signing/`,
      lastModified: codeSigningChanged,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
