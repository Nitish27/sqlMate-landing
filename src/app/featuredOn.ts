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
    name: "Turbo0",
    href: "https://turbo0.com/item/sqlmate",
    alt: "Listed on Turbo0",
    images: { light: "/badges/turbo0-light.svg", dark: "/badges/turbo0-dark.svg" },
    // Drawn at 481.56×160.97; shown at the row's 40 px height.
    width: 120,
    height: 40,
  },
];
