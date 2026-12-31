import Image from "next/image";
import Link from "next/link";

import { featuredOn } from "../featuredOn";

import { links, maker, releaseLine } from "./siteFacts";
import { ThemeControl } from "./ThemeControl";

const Away = () => <span aria-hidden="true"> ↗</span>;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-grid">
        <nav aria-labelledby="footer-product">
          <h2 id="footer-product">Product</h2>
          <ul>
            <li><Link href="/download/">Download</Link></li>
            <li><Link href="/databases/">Databases</Link></li>
            <li><Link href="/safety/">Safety</Link></li>
            <li><Link href="/#shortcuts">Shortcuts</Link></li>
            <li><Link href="/release-notes/">Release notes</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-help">
          <h2 id="footer-help">Help</h2>
          <ul>
            <li><Link href="/support/">Support</Link></li>
            <li><a href={links.newIssue}>Report a bug<Away /></a></li>
            <li><Link href="/privacy/">Privacy</Link></li>
            <li><Link href="/code-signing/">Code signing policy</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="footer-project">
          <h2 id="footer-project">Project</h2>
          <ul>
            <li><a href={links.github}>Source on GitHub<Away /></a></li>
            <li><a href={links.license}>MIT License<Away /></a></li>
          </ul>
        </nav>
        <div className="site-colophon">
          <p>
            sqlMate is made by <a href={maker.github}>{maker.name}</a>. Open source under the MIT License.
          </p>
          <p><Link href="/release-notes/">{releaseLine}</Link></p>
          <ul className="site-badges" aria-label="sqlMate is listed on">
            {featuredOn.map(({ href, alt, images, width, height }) => (
              <li key={href}>
                <a href={href}>
                  {images.light === images.dark ? (
                    <Image src={images.light} alt={alt} width={width} height={height} unoptimized />
                  ) : (
                    <>
                      <Image className="badge-light" src={images.light} alt={alt} width={width} height={height} unoptimized />
                      <Image className="badge-dark" src={images.dark} alt={alt} width={width} height={height} unoptimized />
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <ThemeControl />
        </div>
      </div>
    </footer>
  );
}
