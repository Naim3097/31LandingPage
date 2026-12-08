/**
 * Event facts. Every value here is confirmed (see the brief and 31's own listings):
 * - Google Maps listing "31 Cafe & Collectibles", incl. the owner's "Opening Promo 12/12, 10:00 am – 10:00 pm" post
 * - Instagram @31.collectibles and TikTok @31collectibles, both linking to 31collectibles.com
 * Note: instagram.com/31collectibles (no dot) is an unrelated account. Never link it.
 */

export type ExternalLink = { label: string; url: string };
export type SocialLink = { label: "Instagram" | "TikTok"; handle: string; url: string };

export const event = {
  brand: "31 Cafe & Collectibles",
  name: "31 Cafe & Collectibles Official Launch",
  /** ISO calendar date, Malaysia time */
  date: "2026-12-12",
  /** Start and end with the Malaysia offset (UTC+8, no daylight saving) */
  startsAt: "2026-12-12T10:00:00+08:00",
  endsAt: "2026-12-12T22:00:00+08:00",
  timeZone: "Asia/Kuala_Lumpur",
  /** "12.12.2026" */
  dateDisplay: "12.12.2026",
  /** "Saturday, 12 December 2026" */
  dateLong: "Saturday, 12 December 2026",
  hours: "10am to 10pm",
  venue: {
    /** The place's own name (Google Maps, JSON-LD) */
    name: "31 Cafe & Collectibles",
    address: "Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur",
    /** Address parts for structured data */
    streetAddress: "Level 1, Menara 8trium",
    locality: "Bandar Sri Damansara",
    postalCode: "52200",
    region: "Kuala Lumpur",
    country: "MY",
    /** Short form for tight lines */
    short: "Bandar Sri Damansara",
  },
  /** Opens the Google Maps listing (address, photos, Directions) */
  maps: { label: "Google Maps", url: "https://maps.google.com/?cid=2068037741066211509" },
  /** Starts Waze navigation to the venue */
  waze: { label: "Waze", url: "https://waze.com/ul?ll=3.197978%2C101.6098385&navigate=yes&zoom=17" },
  website: { label: "31collectibles.com", url: "https://www.31collectibles.com" },
  instagram: { label: "Instagram", handle: "@31.collectibles", url: "https://www.instagram.com/31.collectibles/" },
  tiktok: { label: "TikTok", handle: "@31collectibles", url: "https://www.tiktok.com/@31collectibles" },
  /** Static calendar file in /public */
  calendar: { label: "Add to calendar", url: "/launch.ics" },
  /**
   * The after state (spec 4.11). From 10pm on 12 December the head script switches every visitor's
   * page to it on their device clock. On Sunday 13 December set this to true and redeploy: the
   * server then renders the after state too (html[data-phase="after"]), so visitors without JS,
   * crawlers and link previews see it, the clock lines default to their after text and the meta
   * description switches to content/meta.ts `descriptionAfter`.
   */
  launchOver: false as boolean,
} as const satisfies {
  maps: ExternalLink;
  waze: ExternalLink;
  website: ExternalLink;
  instagram: SocialLink;
  tiktok: SocialLink;
  [key: string]: unknown;
};
