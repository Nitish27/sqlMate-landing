/** Directories that list sqlMate, shown as badges in the footer. Add one entry per directory. */
export interface FeaturedBadge {
  name: string;
  href: string;
  /** The words on the badge image, for screen readers. */
  alt: string;
  /** Copies of the directory's own badge in public/badges/, so visitors' browsers never fetch from its site. */
  images: { light: string; dark: string };
  width: number;
  height: number;
}

export const featuredOn: FeaturedBadge[] = [
  {
    // Its free listing requires this link on the home page or in the footer.
    name: "Twelve Tools",
    href: "https://twelve.tools",
    alt: "Featured on Twelve Tools",
    images: { light: "/badges/twelve-tools-light.svg", dark: "/badges/twelve-tools-dark.svg" },
    width: 148,
    height: 40,
  },
  {
    // Its free launch requires a badge or link on the home page or in the footer.
    name: "Fazier",
    href: "https://fazier.com/launches/sqlmate.io",
    alt: "Launched on Fazier",
    images: { light: "/badges/fazier-light.svg", dark: "/badges/fazier-dark.svg" },
    // Drawn at 103×44; shown at Twelve Tools' 40 px height so the row lines up.
    width: 94,
    height: 40,
  },
];
