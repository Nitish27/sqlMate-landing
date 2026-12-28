import { enginesWith } from "../engines";
import { shortcuts } from "../shortcuts";
import { Kbd } from "../site/Kbd";

export function AiAndShortcuts() {
  return (
    <section id="shortcuts" className="chapter" aria-label="AI and shortcuts">
      <div className="container ai-shortcuts">
        <div className="chapter-text">
          <h2>AI, if you want it.</h2>
          <p>
            Generate, explain, or fix SQL with your own Gemini, Groq, Claude, or OpenAI key. You see the exact request and where it
            is going before it is sent. Generated SQL never runs by itself.
          </p>
          <p className="chapter-note">
            sqlMate never adds result rows or saved passwords to a request. Your provider may bill you for it. It works on{" "}
            {enginesWith("ai")} connections.
          </p>
        </div>
        <div className="chapter-text">
          <h2>Shortcuts you will use every day.</h2>
          <dl className="shortcut-list">
            {shortcuts.map((shortcut) => (
              <div key={shortcut.id}>
                <dt>
                  <Kbd id={shortcut.id} />
                </dt>
                <dd>
                  {shortcut.label}
                  {shortcut.where && <span className="muted"> {shortcut.where}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
