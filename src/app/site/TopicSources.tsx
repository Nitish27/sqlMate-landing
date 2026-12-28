import type { TopicSource } from "../databaseDetails";

/** Where a section's statements come from. Links that leave the site carry ↗. */
export function TopicSources({ sources }: { sources: TopicSource[] }) {
  return (
    <p className="topic-sources">
      {sources.length > 1 ? "Sources: " : "Source: "}
      {sources.map(({ label, href }, index) => (
        <span key={href + label}>
          {index > 0 && "; "}
          <a href={href}>
            {label}
            {href.startsWith("http") && <span aria-hidden="true">&nbsp;↗</span>}
          </a>
        </span>
      ))}
      .
    </p>
  );
}
