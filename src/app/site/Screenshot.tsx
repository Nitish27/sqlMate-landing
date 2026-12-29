import { screenshotManifest } from "../screenshotManifest";
import { FORMATS, WIDTHS, scaledHeight, shotPath, type Theme } from "../screenshots";
import { RichText } from "./RichText";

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
