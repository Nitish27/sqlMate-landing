import { databaseSections, sectionForEngine } from "../databaseDetails";
import { joinNames } from "../engines";
import { GITHUB_URL } from "../landingContent";
import { EngineTable } from "../site/EngineTable";
import { PageRail } from "../site/PageRail";
import { RichText } from "../site/RichText";
import { SHOT_SIZES, Screenshot } from "../site/Screenshot";
import { SiteShell } from "../site/SiteShell";
import { TopicItems } from "../site/TopicItems";
import { TopicSources } from "../site/TopicSources";
import { pageMetadata } from "../pageMetadata";

const title = "Databases";
const description =
  "What works in sqlMate on PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, Redis, MongoDB, SQL Server and ClickHouse, what does not yet, and which versions each release is checked against.";

export const metadata = pageMetadata({ path: "/databases/", title, description });

const smokeReadme = { label: "Release checks (smoke/README.md)", href: `${GITHUB_URL}/blob/main/smoke/README.md` };

export default function DatabasesPage() {
  return (
    <SiteShell>
      <div className="container page topic-page">
        <header className="page-header">
          <h1>Databases</h1>
          <p className="lead muted">
            What works on each database sqlMate connects to, what does not yet, and which server versions each release is
            checked against.
          </p>
        </header>

        <EngineTable rowHref={(engineId) => `#${sectionForEngine(engineId)}`} pageLink={false} />

        <div className="rail-layout topic-layout">
          <PageRail label="Engines" items={databaseSections.map(({ id, title: name, status }) => ({ href: `#${id}`, title: name, note: status }))} />

          <div className="topic-list">
            {databaseSections.map((section) => (
              <section key={section.id} id={section.id} className="topic" aria-labelledby={`${section.id}-title`}>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                <p className="topic-status">
                  {section.status}.
                  {section.releaseChecks && ` Release checks run against ${joinNames(section.releaseChecks)}.`}
                </p>
                <p className="topic-intro"><RichText text={section.intro} /></p>
                {section.image && <Screenshot {...section.image} sizes={SHOT_SIZES.topic} />}
                <h3>What works</h3>
                <TopicItems items={section.works} />
                {section.notYet.length > 0 && (
                  <>
                    <h3>Limits</h3>
                    <TopicItems items={section.notYet} />
                  </>
                )}
                <TopicSources sources={section.releaseChecks ? [...section.sources, smokeReadme] : section.sources} />
              </section>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
