import { RichText } from "../site/RichText";
import { Screenshot } from "../site/Screenshot";
import { chapters, type Chapter } from "./chapters";

// How wide each layout shows its images (globals.css: a 1200 px container, gutters of about 4vw, a 5:7 split from
// 960 px, pairs and columns from 880 px), so the browser fetches the 1200 or the 2400 file to suit.
const SIZES = {
  split: "(min-width: 1280px) 672px, (min-width: 960px) 54vw, 92vw",
  pair: "(min-width: 1280px) 584px, (min-width: 880px) 45vw, 92vw",
  column: "(min-width: 1280px) 379px, (min-width: 880px) 29vw, 92vw",
};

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
          {chapter.images?.map((image) => <Screenshot key={image.shot} {...image} sizes={SIZES.pair} />)}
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
              {column.image && <Screenshot {...column.image} sizes={SIZES.column} />}
            </div>
          ))}
        </div>
      </>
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
      <Screenshot {...image} sizes={SIZES.split} />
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
