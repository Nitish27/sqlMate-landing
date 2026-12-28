import type { Metadata } from "next";

import { links } from "../site/siteFacts";
import { SiteShell } from "../site/SiteShell";
import { DownloadFiles } from "./DownloadFiles";

const title = "Download sqlMate for macOS and Windows";
const description = "Download sqlMate for macOS or Windows, with each installer's size and SHA-256 checksum. Free and open source.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://sqlmate.io/download/" },
  openGraph: { url: "https://sqlmate.io/download/", title, description },
};

export default function DownloadPage() {
  return (
    <SiteShell>
      <div className="container page download-page">
        <h1>Download sqlMate</h1>
        <DownloadFiles />

        <section className="download-section" aria-labelledby="linux-title">
          <h2 id="linux-title">Linux</h2>
          <p>
            Not yet. Builds are not tested yet. Follow{" "}
            <a href={links.linuxIssue}>the tracking issue<span aria-hidden="true">&nbsp;↗</span></a> to hear when they are ready.
          </p>
        </section>

        <section className="download-section" aria-labelledby="older-title">
          <h2 id="older-title">Older versions</h2>
          <p>
            Every earlier release and its installers are on <a href={links.releases}>GitHub Releases<span aria-hidden="true">&nbsp;↗</span></a>.
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
