import { screenshotManifest } from "../screenshotManifest";
import { FORMATS, WIDTHS, scaledHeight, shotPath, type Theme } from "../screenshots";
import { RichText } from "./RichText";

// How wide each layout shows its images (globals.css: a 1200 px container, gutters of about 4vw, a 5:7 split from
// 960 px, pairs and columns from 880 px, the topic pages' 68ch text column from 960 px), so the browser fetches the
// 1200 or the 2400 file to suit.
export const SHOT_SIZES = {
  split: "(min-width: 1280px) 672px, (min-width: 960px) 54vw, 92vw",
  pair: "(min-width: 1280px) 584px, (min-width: 880px) 45vw, 92vw",
  column: "(min-width: 1280px) 379px, (min-width: 880px) 29vw, 92vw",
  topic: "(min-width: 960px) 685px, 92vw",
};

interface ScreenshotProps {
  /** A shot from screenshots.ts, such as "04-quick-open". */
  shot: string;
  alt: string;
  caption: string;
  /** How wide the image is shown, for the browser to pick a file: the <img> sizes attribute. */
  sizes: string;
}

/**
 * A capture of the app with its caption. Each theme's capture is a <picture> offering AVIF, then WebP, at two
 * widths; CSS shows the one for the theme, and the hidden one, a lazy image that is not displayed, is not
 * fetched. With no capture it renders nothing, so the chapter is text only.
 */
export function Screenshot({ shot, alt, caption, sizes }: ScreenshotProps) {
  const entry = screenshotManifest[shot];
  if (!entry) return null;
  const width = WIDTHS[0];
  const height = scaledHeight(entry.capture.width, entry.capture.height, width);
  const picture = (theme: Theme, className?: string) => (
    <picture key={theme} className={className}>
      {FORMATS.map((format) => (
        <source
          key={format}
          type={`image/${format}`}
          srcSet={WIDTHS.map((w) => `${shotPath(shot, theme, w, format)} ${w}w`).join(", ")}
          sizes={sizes}
        />
      ))}
      <img src={shotPath(shot, theme, width, "webp")} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </picture>
  );
  return (
    <figure className="shot">
      {entry.themes.length === 2 ? [picture("light", "shot-light"), picture("dark", "shot-dark")] : picture(entry.themes[0])}
      <figcaption>
        <RichText text={caption} />
      </figcaption>
    </figure>
  );
}
