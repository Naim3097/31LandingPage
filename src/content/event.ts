/**
 * Event-wide copy and settings.
 * Anything marked "TBC" is intentionally empty until the 31 team confirms it;
 * the page hides those details automatically.
 */

export type SocialLink = { label: string; handle: string; url: string };

export type EventConfig = {
  brand: string;
  name: string;
  /** ISO calendar date of the event */
  date: string;
  dateDisplay: string;
  dateLong: string;
  weekday: string;
  /**
   * Used for the "days to go" line. The opening time isn't confirmed, so this is the
   * start of 12 Dec, Malaysia time.
   */
  countdownTarget: string;
  /** e.g. "11am to 9pm". TBC → null */
  hours: string | null;
  /** One line under the date in the hero */
  tagline: string;
  /** Supporting line under the tagline */
  heroLead: string;
  venue: {
    name: string;
    /** City / area, e.g. "Kuala Lumpur". TBC → null */
    area: string | null;
    /** Full street address. TBC → null */
    address: string | null;
    /** Google Maps link. TBC → null */
    mapUrl: string | null;
  };
  website: string;
  /** Instagram / TikTok accounts used for contest entries. TBC → empty list */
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
  countdownTarget: "2026-12-12T00:00:00+08:00",
  hours: null,
  tagline: "Deals, live bidding and giveaways, all in one day.",
  heroLead: "RSVP now and you're automatically entered into the lucky draw.",
  venue: {
    name: "31 Cafe and Collectibles",
    area: null,
    address: null,
    mapUrl: null,
  },
  website: "https://www.31collectibles.com",
  socials: [
    // { label: "Instagram", handle: "@yourhandle", url: "https://www.instagram.com/yourhandle" },
    // { label: "TikTok", handle: "@yourhandle", url: "https://www.tiktok.com/@yourhandle" },
  ],
  luckyDrawNote: "Lucky draw prizes are subject to final terms and conditions.",
  registrationIdPrefix: "31-12026-",
  copyrightYear: 2026,
};
