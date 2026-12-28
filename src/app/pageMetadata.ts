import type { Metadata } from "next";

export const SITE_URL = "https://sqlmate.io";

/** What a shared link shows, on every page, until Plan 8's first screenshot replaces it. */
export const shareImage = {
  url: "/features/schema-compare.webp",
  width: 1598,
  height: 984,
  alt: "sqlMate Schema Compare showing the differences between two versions of a fictional shop database",
};

const feedAlternate = { "application/rss+xml": [{ url: "/release-notes/feed.xml", title: "sqlMate release notes" }] };

interface PageMetadataOptions {
  /** The page's folder, with both slashes: "/download/". */
  path: string;
  /** A short title; the layout's template adds " | sqlMate" unless completeTitle is set. */
  title: string;
  description: string;
  completeTitle?: boolean;
  /** Adds the release notes feed link. */
  feed?: boolean;
  keywords?: string[];
}

/**
 * Everything a page sets for search and sharing. Next.js replaces the layout's openGraph, twitter and alternates
 * with a page's own rather than merging them, so every page sets all three here.
 */
export function pageMetadata({ path, title, description, completeTitle = false, feed = false, keywords }: PageMetadataOptions): Metadata {
  if (!/^\/([a-z0-9-]+\/)*$/.test(path)) throw new Error(`Page path must be a folder with both slashes, such as /download/: ${path}`);
  const url = `${SITE_URL}${path}`;
  const fullTitle = completeTitle ? title : `${title} | sqlMate`;
  return {
    title: completeTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url, ...(feed ? { types: feedAlternate } : {}) },
    openGraph: { type: "website", siteName: "sqlMate", locale: "en_US", url, title: fullTitle, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage.url] },
  };
}
