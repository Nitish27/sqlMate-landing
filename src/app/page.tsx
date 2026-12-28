import { AiAndShortcuts } from "./home/AiAndShortcuts";
import { ChapterSections } from "./home/ChapterSections";
import { Engines } from "./home/Engines";
import { Faq } from "./home/Faq";
import { FinalDownload } from "./home/FinalDownload";
import { Hero } from "./home/Hero";
import { LatestRelease } from "./home/LatestRelease";
import { OpenSource } from "./home/OpenSource";
import { Safety } from "./home/Safety";
import { landingMetadata, structuredData } from "./landingMetadata";
import { SiteShell } from "./site/SiteShell";

export const metadata = landingMetadata;

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Engines />
      <ChapterSections />
      <Safety />
      <AiAndShortcuts />
      <LatestRelease />
      <OpenSource />
      <Faq />
      <FinalDownload />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </SiteShell>
  );
}
