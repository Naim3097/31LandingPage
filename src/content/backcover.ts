import { eventBackdrop } from "./assets";
import { event } from "./event";

/**
 * Find us (#find-us): the event panel. The standfirst is <EventClock variant="event" />
 * (strings in cover.ts, `clock.event`), with the countdown under it until doors open (cover.ts,
 * `countdown`). The RSVP block's words are in forms.ts (`rsvpForm`).
 */
export type DetailRow = {
  term: string;
  value: string;
  /** Shown instead of `value` until doors open (10am on 12 December), while the RSVP is on the page */
  valueUntilOpen?: string;
  href?: string;
};

export const backCover = {
  title: { text: "Twelve hours of cards." },
  details: [
    { term: "Event", value: "31 Cafe & Collectibles Official Launch" },
    { term: "Date", value: "Saturday, 12 December 2026" },
    { term: "Hours", value: "10am to 10pm" },
    { term: "Where", value: "Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur" },
    { term: "Entry", value: "Walk in. Nothing to book.", valueUntilOpen: "Walk in. RSVP if you can." },
    { term: "Online", value: event.website.label, href: event.website.url },
  ] satisfies DetailRow[],
  /** Google Maps is the yellow button, Waze the white outline one. Both new tab, rel="noopener" */
  buttons: [event.maps, event.waze],
  /** A white text link after the buttons */
  calendar: event.calendar,
  recap: "On the day: ETBs from RM279, 15 lots to bid on, prizes to win and tables to play at.",
  /** The closing figure, aria-hidden, in yellow */
  closingDate: "12.12",
  backdrop: eventBackdrop,
} as const;
