import { event } from "./event";

/**
 * Nav, skip link and the fixed header. The phone menu's entries live in contents.ts.
 * phase "until-after": the link leaves the header's text nav after 10pm on 12 December, as the
 * matching menu entry does (styles/phase.css): Offers, Guess the Pokémon and T&C.
 */
export const nav = {
  /** First element in <body>, links to Find us */
  skipLink: { label: "Skip to event details", href: "#find-us" },
  /** aria-label of the wordmark link (#top) */
  homeLabel: "Back to top: 31 Cafe and Collectibles",
  items: {
    offers: { label: "Offers", href: "#offers", phase: "until-after" },
    /** The header's yellow button from 10am on 12 December (and a text nav link) */
    findUs: { label: "Find us", href: "#find-us" },
    /** The header's yellow button until doors open (10am on 12 December): the RSVP in Find us */
    rsvp: { label: "RSVP", href: "#rsvp" },
    /** Text button that opens the phone menu panel (a popover); it reads contentsMenu.close while open */
    menu: { label: "Menu" },
    /** Header text nav from 1024px (structural labels, as the site's text nav) */
    activities: { label: "Activities", href: "#activities" },
    guess: { label: "Guess the Pokémon", href: "#guess", phase: "until-after" },
    prizes: { label: "Prizes", href: "#prizes" },
    space: { label: "The space", href: "#space" },
    /** The terms and conditions (#terms), last in the text nav. The label is exactly "T&C" */
    terms: { label: "T&C", href: "#terms", phase: "until-after" },
  },
  /** Far right of the header's text nav, exactly as on 31collectibles.com. New tab, rel="noopener" */
  explore: { label: "Explore Products", href: `${event.website.url}/shop` },
  /** Desktop only: the header's first row, after the wordmark */
  runningLine: "Official launch · Sat 12.12.2026 · 10am to 10pm",
} as const;
