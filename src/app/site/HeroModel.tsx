"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { heroDatabase, heroMessage, heroRows, pendingStatements, type HeroStep } from "../heroModel";

type FocusTarget = "commit" | "run" | "again" | null;

const statements = pendingStatements(heroRows);
const count = statements.length;

/**
 * A working model of sqlMate's pending-changes footer, in the app's own colours. It changes only when the
 * visitor clicks: Commit asks once more (as a connection on Confirm queries & writes does), Run or Discard
 * finish, and "Show the edits again" starts over. Focus always lands on the next control.
 */
export function HeroModel() {
  const [step, setStep] = useState<HeroStep>("pending");
  const focusNext = useRef<FocusTarget>(null);
  const commitRef = useRef<HTMLButtonElement>(null);
  const runRef = useRef<HTMLButtonElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);

  const go = (next: HeroStep, focus: FocusTarget) => {
    focusNext.current = focus;
    setStep(next);
  };

  useEffect(() => {
    const target = { commit: commitRef, run: runRef, again: againRef }[focusNext.current ?? "commit"];
    if (focusNext.current) target.current?.focus();
    focusNext.current = null;
  }, [step]);

  const onConfirmKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      go("pending", "commit");
    }
  };

  const showEdits = step === "pending" || step === "confirm";
  const finished = step === "done" || step === "discarded";

  return (
    <figure className="hero-figure">
      <div className="hero-model">
        <div className="model-tabs" aria-hidden="true">
          <span className="model-tab" data-active="true">orders</span>
          <span className="model-tab">revenue_by_month.sql</span>
        </div>
        <div className="model-toolbar">
          <span className="model-mono">public.orders</span>
          <span>Rows 1 to 7 of 1,284</span>
        </div>
        <div className="model-grid" role="region" aria-label="orders table" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col"><span className="visually-hidden">Row</span></th>
                <th scope="col">id</th>
                <th scope="col">customer</th>
                <th scope="col">service</th>
                <th scope="col">status</th>
                <th scope="col" className="numeric">total</th>
                <th scope="col">notes</th>
              </tr>
            </thead>
            <tbody>
              {heroRows.map((row, index) => {
                const edited = row.edited !== undefined && showEdits;
                const total = row.edited !== undefined && step !== "discarded" ? row.edited : row.total;
                return (
                  <tr key={row.id}>
                    <td className="model-rownum">{index + 1}</td>
                    <td>{row.id}</td>
                    <td>{row.customer}</td>
                    <td>{row.service}</td>
                    <td>{row.status}</td>
                    <td className="numeric" data-edited={edited ? "true" : undefined} title={edited ? `Was ${row.total}` : undefined}>
                      {total}
                      {edited && <span className="visually-hidden">, edited, was {row.total}</span>}
                    </td>
                    <td className={row.notes === null ? "model-null" : undefined}>{row.notes ?? "NULL"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="model-footer">
          {showEdits && (
            <>
              <div className="model-footer-row">
                <strong>{heroMessage("pending", count, heroDatabase)}</strong>
                {step === "pending" ? (
                  <div className="model-actions">
                    <button type="button" className="model-button" onClick={() => go("discarded", "again")}>Discard</button>
                    <button type="button" className="model-button" data-primary="true" ref={commitRef} onClick={() => go("confirm", "run")}>Commit</button>
                  </div>
                ) : (
                  <div className="model-actions" role="alertdialog" aria-label="Confirm changes" aria-describedby="hero-confirm-text" onKeyDown={onConfirmKey}>
                    <span id="hero-confirm-text">{heroMessage("confirm", count, heroDatabase)}</span>
                    <button type="button" className="model-button" onClick={() => go("pending", "commit")}>Cancel</button>
                    <button type="button" className="model-button" data-primary="true" ref={runRef} onClick={() => go("done", "again")}>Run</button>
                  </div>
                )}
              </div>
              <pre className="model-statements"><code>{statements.join("\n")}</code></pre>
            </>
          )}
          {/* Always in the page, so the result is announced; hidden from view until there is one. */}
          <div className="model-footer-row model-done" data-finished={finished ? "true" : undefined}>
            <p role="status">{finished ? heroMessage(step, count, heroDatabase) : ""}</p>
            {finished && (
              <button type="button" className="model-button" ref={againRef} onClick={() => go("pending", "commit")}>Show the edits again</button>
            )}
          </div>
        </div>
        <div className="model-statusbar">
          <span>PostgreSQL 16</span>
          <span>{heroDatabase}</span>
          <span>Confirm queries &amp; writes</span>
        </div>
      </div>
      <figcaption>
        Three edited totals in <code>orders</code> wait in the footer, with the UPDATE statements sqlMate will run. Nothing is
        written until you commit, and this connection asks once more before it runs them. The model above works, but it does
        not talk to a database.
      </figcaption>
    </figure>
  );
}
