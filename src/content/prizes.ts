import { binderPrizeImage, renders } from "./assets";
import { event } from "./event";

/**
 * Prizes (#prizes): the prize ledger and the coda. Every prize on the activity cards, added up:
 * Binder Flex 31, Sip & Flip: Lucky Cup 55 and Guess the Pokémon 12, so 98 in the ledger
 * (60 + 18 + 10 + 7, and one each of three). The 15 lots are never counted as prizes. No grand
 * total on the page (`prizeTotalConfirmed`).
 */

export type LedgerRow = { figure: string; value: number; item: string; source: string };
export type LedgerItem = { item: string; source: string };

/**
 * Off: 31 chose "Every prize, added up." as the sub (8 Dec 2026). true shows the held grand total
 * (`subConfirmed`, which matches the ledger) instead.
 */
export const prizeTotalConfirmed = false;

export const prizesSection = {
  title: { text: "What’s on the table." },
  sub: "Every prize, added up.",
  /** Held, off by default. Replaces `sub` only when prizeTotalConfirmed is true */
  subConfirmed: "98 prizes across three activities, plus 15 lots to bid on.",
} as const;

/** Use this, not prizesSection.sub, so the held line follows the flag */
export const prizesSub = prizeTotalConfirmed ? prizesSection.subConfirmed : prizesSection.sub;

export const ledger: readonly LedgerRow[] = [
  { figure: "60", value: 60, item: "Funpacks", source: "Sip & Flip: Lucky Cup 50 · Binder Flex 10" },
  { figure: "18", value: 18, item: "Delta Packs", source: "Binder Flex 10 · Sip & Flip: Lucky Cup 3 · Guess the Pokémon 5" },
  { figure: "10", value: 10, item: "Pitch Black Packs", source: "Binder Flex" },
  { figure: "7", value: 7, item: "Selected model Blokees", source: "Guess the Pokémon" },
];

/** The row where words replace the figure */
export const oneOfEach = {
  words: "One of each",
  items: [
    { item: "30th Celebration Binder Collection", source: "Binder Flex" },
    { item: "OP-18 Box", source: "Sip & Flip: Lucky Cup" },
    { item: "Celebration Pack", source: "Sip & Flip: Lucky Cup" },
  ] satisfies LedgerItem[],
  /** The binder render beside the row, or null when binderPrizeImage is off */
  render: binderPrizeImage ? renders.binderCollection : null,
} as const;

/** Below the strong rule. No breakdown. */
export const lots = { figure: "15", value: 15, item: "Lots up for live bidding." } as const;

export const coda = {
  title: { text: "The next lot is a mystery." },
  copy: "After launch day: Mystery Live Bidding, with at least one mystery item to bid on. Date to be announced.",
  /** The site's "View All" style buttons: the label, then the handle. New tab. No icons */
  links: [
    { label: event.instagram.label, handle: event.instagram.handle, url: event.instagram.url },
    { label: event.tiktok.label, handle: event.tiktok.handle, url: event.tiktok.url },
  ],
} as const;
