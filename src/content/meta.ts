import { clock, cover } from "./cover";

/**
 * Page metadata (copy-final "Page metadata"): the browser tab, search snippets and link previews.
 * app/layout.tsx reads these, plus the JSON-LD Event built from content/event.ts.
 */
export const meta = {
  title: "31 Cafe & Collectibles Official Launch · 12.12.2026",
  description:
    "Sat 12.12.2026, 10am to 10pm, Menara 8trium, Bandar Sri Damansara. ETBs from RM279, 15 lots up for live bidding, prizes and open tables. Walk in or RSVP.",
  /**
   * Used once event.launchOver is true, so search snippets stop selling the launch-day offers.
   * It is the page's own after-the-launch lines (the cover meta and cover line), so no new words.
   */
  descriptionAfter: `${clock.cover.after} ${cover.lineAfter}`,
  /**
   * The share image (1200 x 630) in /public and its alt text. A new image gets a new file name:
   * WhatsApp, Facebook and the rest cache a preview by the image's URL.
   */
  ogImage: { url: "/og/launch-2.jpg", width: 1200, height: 630, alt: "31 Cafe & Collectibles Official Launch, Saturday 12.12.2026" },
} as const;
