import { illustrativePhotos } from "./assets";
import { event } from "./event";

/**
 * Footer, in the site's footer language: four columns (the wordmark with the event line and the
 * address; Visit; Follow; About this page), then the bottom bar with the © line and Back to top.
 * No icons.
 */

export const colophon = {
  /** Column headings (structural labels, as the site's footer headings) */
  headings: { visit: "Visit", follow: "Follow", about: "About this page" },
  eventLine: "31 Cafe & Collectibles Official Launch. Saturday, 12 December 2026, 10am to 10pm.",
  address: "Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur.",
  /** The Visit column (Add to calendar, event.calendar, follows them) and the Follow column */
  visit: [event.maps, event.waze],
  follow: [event.website, event.instagram, event.tiktok],
  /** The About this page column; the last line (the © line) sits in the bottom bar */
  finePrint: [
    "Pokémon, One Piece Card Game and Disney Lorcana are trademarks of their respective owners.",
    ...(illustrativePhotos ? ["Some photographs are illustrative."] : []),
    "© 2026 31 Cafe & Collectibles. First edition, 12.12.2026.",
  ],
  backLink: { label: "Back to top", href: "#top" },
} as const;
