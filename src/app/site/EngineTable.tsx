import Link from "next/link";

import { checkedAgainst, engineDisplayName, engineSummary, engines } from "../engines";

const structureWords = { yes: "Yes", no: "No", "not-needed": "Not needed" } as const;

function Cell({ yes, children }: { yes: boolean; children: string }) {
  return <td className={yes ? undefined : "muted"}>{children}</td>;
}

interface EngineTableProps {
  /** On /databases/, each engine name links to its section. */
  rowHref?: (engineId: string) => string;
  /** The link to /databases/ under the table; left out on that page. */
  pageLink?: boolean;
}

/** Every engine and which tools work on it, in words. Below 640 px it scrolls inside its own box. */
export function EngineTable({ rowHref, pageLink = true }: EngineTableProps) {
  return (
    <div className="data-table">
      <div className="data-table-scroll" role="region" aria-label="Engines and their tools" tabIndex={0}>
        <table className="engine-table">
          <caption className="visually-hidden">Databases sqlMate {checkedAgainst} connects to, and which tools work on each</caption>
          <thead>
            <tr>
              <th scope="col">Engine</th>
              <th scope="col">Kind</th>
              <th scope="col">Support</th>
              <th scope="col">Structure editor</th>
              <th scope="col">Compare and map</th>
              <th scope="col">AI assistant</th>
            </tr>
          </thead>
          <tbody>
            {engines.map((engine) => (
              <tr key={engine.id}>
                <th scope="row">{rowHref ? <a href={rowHref(engine.id)}>{engineDisplayName(engine)}</a> : engineDisplayName(engine)}</th>
                <td className="muted">{engine.kind}</td>
                <td>{engine.support === "full" ? "Full" : "Read-only preview"}</td>
                <Cell yes={engine.structureEditor === "yes"}>{structureWords[engine.structureEditor]}</Cell>
                <Cell yes={engine.compare}>{engine.compare ? "Yes" : "No"}</Cell>
                <Cell yes={engine.ai}>{engine.ai ? "Yes" : "No"}</Cell>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="data-table-foot">
        <span>{engineSummary(checkedAgainst)}</span>
        {pageLink && <Link href="/databases/">Every engine and its limits</Link>}
      </p>
    </div>
  );
}
