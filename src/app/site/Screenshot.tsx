import { RichText } from "./RichText";

interface ScreenshotProps {
  /** The light-theme capture, or the only one. */
  src?: string;
  /** A dark-theme capture of the same screen, shown in dark theme. */
  darkSrc?: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

/**
 * A capture of the app with its caption. With a light and a dark capture, CSS shows the one for the theme
 * (a hidden lazy image is not fetched). With no capture at all it renders nothing: the chapter is text only.
 */
export function Screenshot({ src, darkSrc, alt, width, height, caption }: ScreenshotProps) {
  if (!src && !darkSrc) return null;
  const image = (path: string, className?: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- a static export with unoptimized images; next/image adds nothing here
    <img className={className} src={path} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
  );
  return (
    <figure className="shot">
      {src && darkSrc ? (
        <>
          {image(src, "shot-light")}
          {image(darkSrc, "shot-dark")}
        </>
      ) : (
        image((src ?? darkSrc)!)
      )}
      <figcaption>
        <RichText text={caption} />
      </figcaption>
    </figure>
  );
}
