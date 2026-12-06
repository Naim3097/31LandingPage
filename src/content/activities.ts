import { activityPhotos, type ImageSlot } from "./assets";
import { event } from "./event";
import type { Rich } from "./types";

/**
 * Activities (#activities): five listings. Only confirmed details. No timings, rules or
 * judging criteria; the sub says details follow on Instagram.
 */

const instagram = { text: event.instagram.handle, href: event.instagram.url, external: true } as const;
const tiktok = { text: event.tiktok.handle, href: event.tiktok.url, external: true } as const;

export const activitiesSection = {
  title: { text: "Your move." },
  sub: ["All five run on 12.12. Times and details to follow on ", instagram, "."] satisfies Rich,
} as const;

export type LotRow = { name: string; count: number };
export type PrizeRow = { count: number; label: string };

export const liveBidding = {
  id: "live-bidding",
  numeral: "01",
  title: "Live Bidding",
  line: "Bid live on 15 lots.",
  table: {
    /** Visually hidden <caption> */
    caption: "Lots up for bidding",
    rows: [
      { name: "UPC Celebration", count: 4 },
      { name: "Storm Emeralda Box", count: 5 },
      { name: "Selected Booster Boxes", count: 6 },
    ] satisfies LotRow[],
    /** Total row, below a strong rule */
    total: { label: "Total", value: "15 lots", count: 15 },
  },
  photo: activityPhotos.liveBidding as ImageSlot,
} as const;

export const binderAppreciation = {
  id: "binder-appreciation",
  numeral: "02",
  /** The '21' as a large navy figure, 'winners' on its baseline */
  figure: { value: "21", unit: "winners" },
  title: "Binder Appreciation",
  line: "Show us the binder you’re proudest of.",
  /** Prize rows, each with a tick group of `count` ticks */
  prizes: [
    { count: 10, label: "Delta Packs" },
    { count: 10, label: "Pitch Black Packs" },
    { count: 1, label: "Celebration Binder Collection" },
  ] satisfies PrizeRow[],
  takePart: ["To enter, follow, post and tag ", instagram, " on Instagram or ", tiktok, " on TikTok."] satisfies Rich,
  photo: activityPhotos.binder as ImageSlot,
} as const;

export const sipAndFlip = {
  id: "sip-and-flip",
  numeral: "03",
  title: "Sip & Flip",
  subtitle: "Under the Cup",
  copy: "Prizes: 50 Funpacks, 3 Delta Packs, an OP-18 Box and a Celebration Pack.",
  photo: activityPhotos.sipFlip as ImageSlot,
} as const;

export const guessThePokemon = {
  id: "guess-the-pokemon",
  numeral: "04",
  title: "Guess the Pokémon",
  line: "Who’s that Pokémon?",
  prizes: "Prizes: 5 Delta Packs and 7 selected model blokees.",
  /** Links to the Guess the Pokémon section (#guess), right after the Activities band. Gone after 10pm on 12 December */
  takePart: [{ text: "Send your guess", href: "#guess" }, " below."] satisfies Rich,
  photo: activityPhotos.guess as ImageSlot,
} as const;

export const cardBattles = {
  id: "card-battles",
  numeral: "05",
  title: "Card battles and casual play",
  line: "Bring a deck and find a game.",
  /** The section's last words */
  pull: "Good game. Again?",
  photo: activityPhotos.battles as ImageSlot,
} as const;

/** The five activities in order. Prizes keeps their names whole in its source lines (prizes/Unbroken.tsx). */
export const activityIndex = [liveBidding, binderAppreciation, sipAndFlip, guessThePokemon, cardBattles].map((a) => ({
  id: a.id,
  numeral: a.numeral,
  title: a.title,
}));
