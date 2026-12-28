import type { Metadata } from "next";

import { safetyTopics } from "../safetyTopics";
import { PageRail } from "../site/PageRail";
import { RichText } from "../site/RichText";
import { SafetyTable } from "../site/SafetyTable";
import { SiteShell } from "../site/SiteShell";
import { TopicItems } from "../site/TopicItems";
import { TopicSources } from "../site/TopicSources";

const PAGE_URL = "https://sqlmate.io/safety/";
const title = "Safety";
const description =
  "How sqlMate asks before it changes a database, what always asks, how it handles SSH host keys, passwords and sensitive data, and everything it sends.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: { url: PAGE_URL, title: `${title} | sqlMate`, description },
};

export default function SafetyPage() {
  return (
    <SiteShell>
      <div className="container page topic-page">
        <header className="page-header">
          <h1>Safety</h1>
          <p className="lead muted">
            What sqlMate does before it changes a database, what always asks first, and what leaves your computer.
          </p>
        </header>

        <SafetyTable note={false} />

        <div className="rail-layout topic-layout">
          <PageRail label="Topics" items={safetyTopics.map(({ id, title: name }) => ({ href: `#${id}`, title: name }))} />

          <div className="topic-list">
            {safetyTopics.map((topic) => (
              <section key={topic.id} id={topic.id} className="topic" aria-labelledby={`${topic.id}-title`}>
                <h2 id={`${topic.id}-title`}>{topic.title}</h2>
                <p className="topic-intro"><RichText text={topic.intro} /></p>
                <TopicItems items={topic.items} />
                <TopicSources sources={topic.sources} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
