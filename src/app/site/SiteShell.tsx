import type { ReactNode } from "react";

import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Every redesigned page: skip link, header, main content, footer. Its root carries the site's tokens (.site). */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main" className="site-main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
