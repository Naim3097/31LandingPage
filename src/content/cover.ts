/**
 * Cover (#top): the hero banner, its side cards and the film control, plus the EventClock
 * strings for both clock instances (the cover meta line and the Find us standfirst).
 */
export const cover = {
  /** The banner's large date, "12.12" with "2026" beside it. aria-hidden: the h1 carries the date */
  date: "12.12",
  year: "2026",
  h1: {
    /** The no-break space ( ) keeps "31" on the line of "Cafe" */
    text: "The official launch of 31 Cafe & Collectibles",
    /** Visually hidden suffix inside the h1 */
    srSuffix: ", Saturday 12 December 2026",
  },
  /** The cover line below 1024px */
  linePhone: "ETBs from RM259. 15 lots to bid on.",
  /** The cover line from 1024px */
  lineDesktop: "15 lots up for live bidding, and prizes to win.",
  /** After 10pm on 12 December both cover lines become this */
  lineAfter: "Mystery Live Bidding is next. Date to be announced.",
  /** The hero banner's small label, the main site's "New Arrival" line (rework brief, section 2) */
  label: "Official Launch",
  /**
   * The hero's two side cards, one per offer, by offer id (rework brief, section 2). The first
   * card's title is the old desktop callout's text, with the offer's price under it; the second
   * names its offer the same way. Each card's price and render come from its offer (offers.ts).
   */
  cards: { celebration: "30th Celebration ETB.", delta: "Delta Reign ETB." },
  buttons: {
    offers: { label: "See the offers", href: "#offers" },
    findUs: { label: "Find us", href: "#find-us" },
  },
  film: {
    pause: { label: "Pause", aria: "Pause the background video" },
    play: { label: "Play", aria: "Play the background video" },
  },
} as const;

/**
 * EventClock strings (Malaysia time). The server renders the default; the live state
 * replaces it after hydration. "{n}" is replaced with the number of days.
 */
export const clock = {
  /**
   * Cover meta line. The server default is `before`. The no-break space ( ) before each "·"
   * only matters below 360px, where the line wraps: the dot stays at the end of the first line.
   */
  cover: {
    before: "Sat 12 Dec, 10am to 10pm · Bandar Sri Damansara",
    today: "Today, 10am to 10pm · Bandar Sri Damansara",
    open: "Open now, until 10pm · Bandar Sri Damansara",
    after: "The launch was 12.12. Thanks to everyone who came.",
  },
  /** Find us standfirst */
  event: {
    serverDefault: "Doors open at 10am.",
    days: "Doors open in {n} days.",
    tomorrow: "Doors open tomorrow at 10am.",
    today: "Doors open at 10am today.",
    open: "We’re open now, until 10pm.",
    after: "Thanks for coming to the launch.",
  },
} as const;

export type ClockVariant = keyof typeof clock;

/**
 * The Find us countdown (components/time/Countdown.tsx), before doors open: the lead over the
 * figures, and the unit beside each figure. 1 reads `one`, every other number `other`.
 */
export const countdown = {
  lead: "Doors open in",
  day: { one: "day", other: "days" },
  hour: { one: "hour", other: "hours" },
  minute: "min",
  second: "sec",
} as const;
