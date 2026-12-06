import { binderPrizeImage, renders } from "./assets";
import { event } from "./event";

/**
 * Prizes (#prizes): the prize ledger and the coda. Totals from the prize lists confirmed so far.
 * The 15 lots are never counted as prizes. No grand total until 31 confirms (`prizeTotalConfirmed`).
 */

export type LedgerRow = { figure: string; value: number; item: string; source: string };
export type LedgerItem = { item: string; source: string };

/** Flip to true only when 31 confirms the Sip & Flip and Guess the Pokémon totals. */
export const prizeTotalConfirmed = false;

export const prizesSection = {
  title: { text: "What’s on the table." },
  sub: "Every prize confirmed so far, added up.",
  /** Held, off by default. Replaces `sub` only when prizeTotalConfirmed is true */
  subConfirmed: "88 prizes across three activities, plus 15 lots to bid on.",
} as const;

/** Use this, not prizesSection.sub, so the held line follows the flag */
export const prizesSub = prizeTotalConfirmed ? prizesSection.subConfirmed : prizesSection.sub;

export const ledger: readonly LedgerRow[] = [
  { figure: "50", value: 50, item: "Funpacks", source: "Sip & Flip" },
  { figure: "18", value: 18, item: "Delta Packs", source: "Binder Appreciation 10 · Sip & Flip 3 · Guess the Pokémon 5" },
  { figure: "10", value: 10, item: "Pitch Black Packs", source: "Binder Appreciation" },
  { figure: "7", value: 7, item: "Selected model blokees", source: "Guess the Pokémon" },
];

/** The row where words replace the figure */
export const oneOfEach = {
  words: "One of each",
  items: [
    { item: "Celebration Binder Collection", source: "Binder Appreciation" },
    { item: "OP-18 Box", source: "Sip & Flip" },
    { item: "Celebration Pack", source: "Sip & Flip" },
  ] satisfies LedgerItem[],
  /** The binder render beside the row, or null when binderPrizeImage is off */
  render: binderPrizeImage ? renders.binderCollection : null,
} as const;

/** Below the strong rule. No breakdown. */
export const lots = { figure: "15", value: 15, item: "Lots up for live bidding." } as const;

export const prizesFootnote =
  "Totals from the prize lists confirmed so far. Sip & Flip and Guess the Pokémon totals are still being finalised.";

export const coda = {
  title: { text: "The next lot is a mystery." },
  copy: "After launch day: Mystery Live Bidding, with at least one mystery item to bid on. Date to be announced.",
  /** The site's "View All" style buttons: the label, then the handle. New tab. No icons */
  links: [
    { label: event.instagram.label, handle: event.instagram.handle, url: event.instagram.url },
    { label: event.tiktok.label, handle: event.tiktok.handle, url: event.tiktok.url },
  ],
} as const;
