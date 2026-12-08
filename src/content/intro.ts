import { introPlates } from "./assets";

/** Intro (#intro): the h2, the lead and the body, then the five items (the site's Browse by Category pattern). */
export const intro = {
  title: { text: "For people who sleeve everything." },
  lead: "Play, collect, trade, or just talk cards over a drink. 31 Cafe & Collectibles is a TCG and collectibles spot with a café, in Bandar Sri Damansara.",
  body: "In September we were vendors at the Hong Kong Trading Card Show. On 12 December we open our own doors.",
  /** The five items: the lead-in is the label under each photo, the line sits under it. The numerals order them (not shown). */
  key: [
    { numeral: "I", leadIn: "Collect.", line: "Singles, graded slabs, sealed boxes." },
    { numeral: "II", leadIn: "Play.", line: "Sit down with a deck and an opponent." },
    { numeral: "III", leadIn: "Trade.", line: "Swap with other collectors. Bring the binder." },
    { numeral: "IV", leadIn: "Discover.", line: "New sets and chase cards to hunt." },
    { numeral: "V", leadIn: "Stay.", line: "No rush. The café’s open." },
  ],
  /** The items' photos, in the same order as the key */
  plates: introPlates,
} as const;
