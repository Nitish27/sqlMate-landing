import { EngineTable } from "../site/EngineTable";

// "Nine" and "Seven" follow engines.ts; engines.test.ts fails if the count changes.
export function Engines() {
  return (
    <section id="databases" className="band" aria-labelledby="databases-title">
      <div className="container band-inner">
        <h2 id="databases-title">Nine engines, and what works on each.</h2>
        <p className="band-intro">
          Seven have full support. SQL Server and ClickHouse are read-only previews: browse tables and run bounded SELECT queries.
        </p>
        <EngineTable />
      </div>
    </section>
  );
}
