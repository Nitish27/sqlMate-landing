export interface RailItem {
  href: string;
  title: string;
  note?: string;
}

/** The list of a page's sections beside its text: sticky from 960 px, columns above the text on narrower screens. */
export function PageRail({ label, items }: { label: string; items: RailItem[] }) {
  return (
    <nav className="page-rail" aria-label={label}>
      <ol>
        {items.map(({ href, title, note }) => (
          <li key={href}>
            <a href={href}>
              <span className="page-rail-title">{title}</span>
              {note && <>{" "}<span className="page-rail-note">{note}</span></>}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
