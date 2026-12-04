import { event } from "./event";

/**
 * Nav, skip link and the fixed header. The phone menu's entries live in contents.ts.
 */
export const nav = {
  /** First element in <body>, links to Find us */
  skipLink: { label: "Skip to event details", href: "#find-us" },
  /** aria-label of the wordmark link (#top) */
  homeLabel: "Back to top: 31 Cafe and Collectibles",
  items: {
    offers: { label: "Offers", href: "#offers" },
    findUs: { label: "Find us", href: "#find-us" },
    /** Text button that opens the phone menu panel (a popover); it reads contentsMenu.close while open */
    menu: { label: "Menu" },
    /** Header text nav from 1024px (structural labels, as the site's text nav) */
    activities: { label: "Activities", href: "#activities" },
    prizes: { label: "Prizes", href: "#prizes" },
    space: { label: "The space", href: "#space" },
  },
  /** Far right of the header's text nav, exactly as on 31collectibles.com. New tab, rel="noopener" */
  explore: { label: "Explore Products", href: `${event.website.url}/shop` },
  /** Desktop only: the header's first row, after the wordmark */
  runningLine: "Official launch · Sat 12.12.2026 · 10am to 10pm",
} as const;
