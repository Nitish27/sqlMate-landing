import { RichText } from "../site/RichText";
import { Screenshot } from "../site/Screenshot";
import { chapters, type Chapter } from "./chapters";

function Text({ chapter }: { chapter: Chapter }) {
  return (
    <>
      {chapter.paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <RichText text={paragraph} />
        </p>
      ))}
      {chapter.notes?.map((note) => (
        <p key={note} className="chapter-note">
          <RichText text={note} />
        </p>
      ))}
    </>
  );
}

function ChapterBody({ chapter }: { chapter: Chapter }) {
  const heading = <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>;
  const image = chapter.images?.[0];

  if (chapter.layout === "pair") {
    return (
      <>
        <div className="chapter-text chapter-intro">
          {heading}
          <Text chapter={chapter} />
        </div>
        <div className="chapter-pair">
          {chapter.images?.map((shot) => <Screenshot key={shot.src} {...shot} />)}
        </div>
      </>
    );
  }

  if (chapter.layout === "three-columns") {
    return (
      <>
        {heading}
        <div className="chapter-columns">
          {chapter.columns?.map((column) => (
            <div key={column.title} className="chapter-column">
              <h3>{column.title}</h3>
              <p>
                <RichText text={column.text} />
              </p>
              <p className="chapter-note">{column.limit}</p>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (chapter.layout === "code" && chapter.code) {
    return (
      <div className="chapter-split">
        <div className="chapter-text">
          {heading}
          <Text chapter={chapter} />
        </div>
        <figure className="chapter-code">
          <div className="code-panel">
            <div className="code-panel-head">
              <span>{chapter.code.title}</span>
              <span className="muted">{chapter.code.detail}</span>
            </div>
            <pre>
              <code>{chapter.code.text}</code>
            </pre>
          </div>
          <figcaption>{chapter.code.caption}</figcaption>
        </figure>
      </div>
    );
  }

  // split: text beside its image, or, with no image yet, the heading beside the text.
  if (!image) {
    return (
      <div className="chapter-split chapter-split-text">
        {heading}
        <div className="chapter-text">
          <Text chapter={chapter} />
        </div>
      </div>
    );
  }
  return (
    <div className="chapter-split" data-media-first={chapter.mediaFirst ? "true" : undefined}>
      <div className="chapter-text">
        {heading}
        <Text chapter={chapter} />
      </div>
      <Screenshot {...image} />
    </div>
  );
}

/** Home blocks 4 to 8, in the order of chapters.ts. */
export function ChapterSections() {
  return (
    <>
      {chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className="chapter" data-layout={chapter.layout} aria-labelledby={`${chapter.id}-title`}>
          <div className="container">
            <ChapterBody chapter={chapter} />
          </div>
        </section>
      ))}
    </>
  );
}
