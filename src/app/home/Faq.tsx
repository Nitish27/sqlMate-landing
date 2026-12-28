import { faqs } from "../landingContent";

/** Native disclosure widgets: they open without JavaScript, and find-in-page searches the answers. */
export function Faq() {
  return (
    <section id="faq" className="aside-section" aria-labelledby="faq-title">
      <div className="container aside-grid">
        <h2 id="faq-title" className="aside-heading">Questions people ask.</h2>
        <div className="aside-body faq-list">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="faq-item">
              <summary>
                <svg className="faq-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M4 2l4 4-4 4" />
                </svg>
                {question}
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
