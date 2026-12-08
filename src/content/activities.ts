import { activityPhotos, type ImageSlot } from "./assets";
import { event } from "./event";
import type { Rich } from "./types";

/**
 * Activities (#activities): five listings, with only what 31 has confirmed. No timings, rules or
 * judging criteria here: they are in the terms and conditions (terms.ts, #terms). The sub links
 * the T&C, and cards 01 to 04 each end on a "Terms" link to their own entry there. Both go at
 * 10pm on 12 December, with the T&C section.
 */

const instagram = { text: event.instagram.handle, href: event.instagram.url, external: true } as const;
const tiktok = { text: event.tiktok.handle, href: event.tiktok.url, external: true } as const;

export const activitiesSection = {
  title: { text: "Your move." },
  /**
   * The lead, then the T&C link. The link part goes at 10pm on 12 December (.until-after), with
   * the section it points to, so the after page reads "All five run on 12.12."
   */
  sub: {
    lead: "All five run on 12.12.",
    terms: [" The terms for each one are in the ", { text: "Terms and conditions", href: "#terms" }, " below."] satisfies Rich,
  },
  /** The last line of cards 01 to 04: "Terms", with " for " and the card's title visually hidden */
  termsLink: { label: "Terms", hiddenFor: " for " },
} as const;

export type LotRow = { name: string; count: number };
export type PrizeRow = { count: number; label: string };

export const bidBattle = {
  id: "bid-battle",
  numeral: "01",
  title: "Bid Battle",
  line: "Bid live on 15 lots.",
  table: {
    /** Visually hidden <caption> */
    caption: "Lots up for bidding",
    /** The lots as the T&C names them */
    rows: [
      { name: "Ultra Premium Collection (30th Celebration)", count: 4 },
      { name: "Storm Emeralda booster boxes", count: 5 },
      { name: "Mystery booster boxes", count: 6 },
    ] satisfies LotRow[],
    /** Total row, below a strong rule */
    total: { label: "Total", value: "15 lots", count: 15 },
  },
  /** Its entry in the terms and conditions (terms.ts) */
  terms: "#terms-bid-battle",
  photo: activityPhotos.bidBattle as ImageSlot,
} as const;

export const binderFlex = {
  id: "binder-flex",
  numeral: "02",
  /** The '31' as a large navy figure, 'winners' on its baseline */
  figure: { value: "31", unit: "winners" },
  title: "Binder Flex",
  line: "Show us the binder you’re proudest of.",
  /** Prize rows, each with a tick group of `count` ticks */
  prizes: [
    { count: 10, label: "Delta Reign packs" },
    { count: 10, label: "Pitch Black packs" },
    { count: 10, label: "Pokémon fun packs" },
    { count: 1, label: "30th Celebration Binder Collection" },
  ] satisfies PrizeRow[],
  takePart: ["To enter, follow, post and tag ", instagram, " on Instagram or ", tiktok, " on TikTok."] satisfies Rich,
  terms: "#terms-binder-flex",
  photo: activityPhotos.binder as ImageSlot,
} as const;

export const sipAndFlip = {
  id: "sip-and-flip",
  numeral: "03",
  title: "Sip & Flip: Lucky Cup",
  line: "Buy any hot drink and check under the cup for a winner tag.",
  /** The '55' as card 02's figure */
  figure: { value: "55", unit: "winners" },
  /** The no-break spaces ( ) keep each "1" with "OP-18" and "Pokémon" */
  prizes: "Prizes: 50 Pokémon fun packs, 3 Delta Reign packs, 1 OP-18 box and 1 Pokémon 30th Celebration pack.",
  terms: "#terms-sip-and-flip",
  photo: activityPhotos.sipFlip as ImageSlot,
} as const;

export const guessThePokemon = {
  id: "guess-the-pokemon",
  numeral: "04",
  title: "Guess the Pokémon",
  line: "Who’s that Pokémon?",
  /** The '12' as card 02's figure */
  figure: { value: "12", unit: "winners" },
  prizes: "Prizes: 5 Delta Reign packs and 7 selected Blokees models.",
  /**
   * Links to the Guess the Pokémon section (#guess), right after the Activities band. Gone once
   * guesses close, at midnight going into 12 December (.until-guess-close)
   */
  takePart: [{ text: "Send your guess", href: "#guess" }, " below."] satisfies Rich,
  terms: "#terms-guess-the-pokemon",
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
export const activityIndex = [bidBattle, binderFlex, sipAndFlip, guessThePokemon, cardBattles].map((a) => ({
  id: a.id,
  numeral: a.numeral,
  title: a.title,
}));
