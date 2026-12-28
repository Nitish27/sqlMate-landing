import Link from "next/link";

import { alwaysAsks, safetySettings } from "../safety";

/** The three safety settings with the app's labels, then what asks first whatever the setting. On /safety/ the
    note is left out: the page covers it in full. */
export function SafetyTable({ note = true }: { note?: boolean }) {
  return (
    <>
      <div className="data-table">
        <div className="data-table-scroll" role="region" aria-label="Safety settings" tabIndex={0}>
          <table className="safety-table">
            <caption className="visually-hidden">The three safety settings and what each does</caption>
            <thead>
              <tr>
                <th scope="col">Setting</th>
                <th scope="col">Queries</th>
                <th scope="col">Changes</th>
                <th scope="col">A good fit for</th>
              </tr>
            </thead>
            <tbody>
              {safetySettings.map((setting) => (
                <tr key={setting.mode}>
                  <th scope="row">
                    {setting.label}
                    {setting.isDefault && <span className="tag">Default</span>}
                  </th>
                  <td>{setting.queries}</td>
                  <td>{setting.changes}</td>
                  <td className="muted">{setting.goodFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {note && <p className="section-note">
        {alwaysAsks.split(/\b(KEYS)\b/).map((part, index) => (part === "KEYS" ? <code key={index}>KEYS</code> : part))}{" "}
        For stronger protection, connect with a read-only database account.{" "}
        <Link href="/safety/">How the safety settings work</Link>
      </p>}
    </>
  );
}
