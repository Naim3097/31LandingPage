import { event } from "./event";
import type { Rich } from "./types";

/**
 * The phone and tablet menu (components/nav/MenuPanel.tsx): the site's plain white panel under
 * the header, a native popover opened by the header's Menu button (below 1024px). Each entry is a
 * section link, its headline over its one-line description. Following an entry closes the panel,
 * scrolls to the section and focuses its h2 (MotionDirector does this).
 */

export type ContentsEntry = {
  /** The entry's place in the page order (01 to 09). The site's plain menu shows no numbers. */
  numeral: string;
  headline: string;
  description: Rich;
  /** Shown instead of `description` until doors open (10am on 12 December) */
  descriptionUntilOpen?: Rich;
  href: `#${string}`;
  /** "until-after": the entry leaves the menu at 10pm on 12 December (styles/phase.css) */
  phase?: "until-after";
};

export const contentsEntries: readonly ContentsEntry[] = [
  { numeral: "01", headline: "For people who sleeve everything.", description: ["A card shop you can stay in."], href: "#intro" },
  { numeral: "02", headline: "Stay for a few rounds.", description: ["The space, on Level 1 of Menara 8trium."], href: "#space" },
  { numeral: "03", headline: "Raw, graded, sealed.", description: ["Pokémon, One Piece and Disney Lorcana."], href: "#discover" },
  {
    numeral: "04",
    headline: "Seventy ETBs. One day.",
    description: ["Plus deals on singles, the café, packs and boxes."],
    href: "#offers",
    phase: "until-after",
  },
  { numeral: "05", headline: "Your move.", description: ["Bid Battle, prizes to win and casual play."], href: "#activities" },
  {
    numeral: "06",
    headline: "Who’s that Pokémon?",
    description: ["Guess the Pokémon. Winners on 12.12."],
    href: "#guess",
    phase: "until-after",
  },
  { numeral: "07", headline: "What’s on the table.", description: ["Every prize, added up."], href: "#prizes" },
  {
    numeral: "08",
    headline: "Twelve hours of cards.",
    description: ["Saturday 12.12, 10am to 10pm, and directions."],
    descriptionUntilOpen: ["Saturday 12.12, 10am to 10pm, directions and RSVP."],
    href: "#find-us",
  },
  {
    numeral: "09",
    headline: "Terms and conditions.",
    description: ["Limits, timings and how to claim a prize."],
    href: "#terms",
    phase: "until-after",
  },
];

export const contentsMenu = {
  /** The accessible name of the menu's nav and of the header's text nav */
  label: "Contents",
  /** The Menu button's label while the panel is open */
  close: "Close",
  foot: {
    /** The old Contents dialog's foot lines: the date and the place. The menu panel does not repeat them (brief section 1: links and the two buttons); the footer and the Space section carry the same lines. */
    lines: ["Saturday, 12 December 2026, 10am to 10pm.", "Level 1, Menara 8trium, Bandar Sri Damansara."],
    /** Google Maps (yellow) and Waze (navy), side by side. New tab, rel="noopener" */
    buttons: [event.maps, event.waze],
  },
} as const;
