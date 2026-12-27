"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Brand } from "./Brand";
import { CloseIcon, MenuIcon } from "./icons";
import { GITHUB_URL } from "./siteFacts";
import { ThemeButton } from "./ThemeButton";

const navigation = [
  { href: "/databases/", label: "Databases" },
  { href: "/safety/", label: "Safety" },
  { href: "/release-notes/", label: "Release notes" },
  { href: "/support/", label: "Support" },
];

const withoutTrailingSlash = (path: string) => path.replace(/\/+$/, "") || "/";

export function SiteHeader() {
  const pathname = withoutTrailingSlash(usePathname() ?? "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header-row">
        <Brand />
        <nav id="site-navigation" className="site-nav" aria-label="Main" data-open={menuOpen}>
          <ul>
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} aria-current={pathname === withoutTrailingSlash(href) ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={GITHUB_URL}>GitHub<span aria-hidden="true">&nbsp;↗</span></a>
            </li>
          </ul>
        </nav>
        <div className="site-header-actions">
          <ThemeButton />
          <Link href="/download/" className="button site-header-download">Download</Link>
          <button
            ref={menuButton}
            type="button"
            className="icon-button site-menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
