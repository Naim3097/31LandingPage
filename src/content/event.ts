/**
 * Event-wide copy and settings.
 *
 * Venue, launch-day hours and social accounts come from 31's own listings:
 * - Google Maps listing "31 Cafe & Collectibles" (links to 31collectibles.com),
 *   incl. the owner's "Opening Promo 12/12, 10:00 am – 10:00 pm" post
 * - Instagram @31.collectibles ("31 Cafe & Collectibles", links to 31collectibles.com)
 * - TikTok @31collectibles ("Pokemon | One Piece | Lorcana")
 * Note: instagram.com/31collectibles (no dot) is a different, US-based account.
 */

export type SocialLink = { label: "Instagram" | "TikTok"; handle: string; url: string };

export type EventConfig = {
  brand: string;
  name: string;
  /** ISO calendar date of the event (Malaysia time) */
  date: string;
  dateDisplay: string;
  dateLong: string;
  weekday: string;
  /** e.g. "10am to 10pm". Unknown → null */
  hours: string | null;
  /** Start and end for the calendar file. Unknown → null (all-day event) */
  startsAt: string | null;
  endsAt: string | null;
  /** One line under the date in the hero */
  tagline: string;
  /** Supporting line under the tagline */
  heroLead: string;
  venue: {
    name: string;
    /** Short form for tight spaces, e.g. "Menara 8trium, Bandar Sri Damansara" */
    short: string;
    /** Full street address */
    address: string;
    /** Opens the Google Maps listing (address, photos, Directions button) */
    mapUrl: string;
    /** Starts Waze navigation to the venue */
    wazeUrl: string;
  };
  website: string;
  socials: SocialLink[];
  luckyDrawNote: string;
  /** Registration ID prefix used by the demo adapter; the real backend issues IDs. */
  registrationIdPrefix: string;
  copyrightYear: number;
};

export const event: EventConfig = {
  brand: "31 Cafe and Collectibles",
  name: "31 Cafe and Collectibles Launch Day",
  date: "2026-12-12",
  dateDisplay: "12.12.2026",
  dateLong: "Saturday, 12 December 2026",
  weekday: "Saturday",
  hours: "10am to 10pm",
  startsAt: "2026-12-12T10:00:00+08:00",
  endsAt: "2026-12-12T22:00:00+08:00",
  tagline: "Deals, live bidding and giveaways, all in one day.",
  heroLead: "RSVP now and you're automatically entered into the lucky draw.",
  venue: {
    name: "31 Cafe and Collectibles",
    short: "Menara 8trium, Bandar Sri Damansara",
    address: "Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur",
    mapUrl: "https://maps.google.com/?cid=2068037741066211509",
    wazeUrl: "https://waze.com/ul?ll=3.197978%2C101.6098385&navigate=yes&zoom=17",
  },
  website: "https://www.31collectibles.com",
  socials: [
    { label: "Instagram", handle: "@31.collectibles", url: "https://www.instagram.com/31.collectibles/" },
    { label: "TikTok", handle: "@31collectibles", url: "https://www.tiktok.com/@31collectibles" },
  ],
  luckyDrawNote: "Lucky draw prizes are subject to final terms and conditions.",
  registrationIdPrefix: "31-12026-",
  copyrightYear: 2026,
};
