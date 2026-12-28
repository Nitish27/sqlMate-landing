import { WorkflowSection } from "./landing/WorkflowSection";
import { FeatureHighlights } from "./landing/FeatureHighlights";
import { DownloadSection } from "./landing/DownloadSection";
import { FaqSection } from "./landing/FaqSection";
import { landingMetadata, structuredData } from "./landingMetadata";
import { AiAndShortcuts } from "./home/AiAndShortcuts";
import { ChapterSections } from "./home/ChapterSections";
import { Engines } from "./home/Engines";
import { Hero } from "./home/Hero";
import { Safety } from "./home/Safety";
import { SiteShell } from "./site/SiteShell";
import "./landing/landing.css";

export const metadata = landingMetadata;

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Engines />
      <ChapterSections />
      <Safety />
      <AiAndShortcuts />
      {/* Today's sections, in their old style, until Plan 5 replaces them. */}
      <div className="landing-page">
        <WorkflowSection />
        <FeatureHighlights />
        <DownloadSection />
        <FaqSection />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </SiteShell>
  );
}
