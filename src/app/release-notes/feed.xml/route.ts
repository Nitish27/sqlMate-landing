import { buildReleaseFeed } from "../../releaseFeed";
import { releases } from "../../releaseNotes";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildReleaseFeed(releases, "https://sqlmate.io"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
