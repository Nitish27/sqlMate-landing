/** Directories that list sqlMate, shown as badges in the footer. Add one entry per directory. */
export interface FeaturedBadge {
  name: string;
  href: string;
  /** The words on the badge image, for screen readers. */
  alt: string;
  /**
   * Copies of the directory's own badge (SVG or PNG) in public/badges/, so visitors' browsers never fetch from its site.
   * The same file for both themes is shown once, whatever the theme.
   */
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
    // Its free listing requires this badge on the home page, and checks for it.
    name: "Nick Launches",
    href: "https://nicklaunches.com/products/sqlmate/",
    alt: "Featured on Nick Launches",
    images: { light: "/badges/nick-launches-light.png", dark: "/badges/nick-launches-dark.png" },
    width: 171,
    height: 40,
  },
  {
    // Its free listing requires this link. It has no dark badge; this one brings its own light background.
    name: "ShipOrSleep",
    href: "https://shiporsleep.com/",
    alt: "Listed on ShipOrSleep",
    images: { light: "/badges/shiporsleep.svg", dark: "/badges/shiporsleep.svg" },
    width: 136,
    height: 40,
  },
  {
    // Its free listing requires this link.
    name: "neeed",
    href: "https://neeed.directory",
    alt: "Featured on neeed",
    images: { light: "/badges/neeed-light.svg", dark: "/badges/neeed-dark.svg" },
    width: 126,
    height: 40,
  },
  {
    // Its free listing requires this link; the tracking tags are its own, so its stats credit the badge.
    name: "VibeCodingList",
    href: "https://vibecodinglist.com/projects/sqlmate?utm_source=vcl_badge&utm_medium=builder_site&utm_campaign=listed_badge&utm_content=sqlmate",
    alt: "Featured on VibeCodingList",
    images: { light: "/badges/vibecodinglist-light.png", dark: "/badges/vibecodinglist-dark.png" },
    width: 157,
    height: 40,
  },
];
