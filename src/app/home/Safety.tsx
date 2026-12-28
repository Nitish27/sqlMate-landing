import { SafetyTable } from "../site/SafetyTable";

export function Safety() {
  return (
    <section id="safety" className="band" aria-labelledby="safety-title">
      <div className="container band-inner">
        <h2 id="safety-title">Every connection has a safety setting.</h2>
        <p className="band-intro">
          New connections that can write start on <strong>Confirm queries &amp; writes</strong>. Change it for each connection in
          its settings. Opening a table, or browsing keys and documents, works in every setting.
        </p>
        <SafetyTable />
      </div>
    </section>
  );
}
