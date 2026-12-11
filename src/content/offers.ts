import { renders, type RenderAsset } from "./assets";
import type { PhasedText } from "./types";

/**
 * Offers (#offers): the price page. Launch day only. No auction words (lot, bid, hammer)
 * anywhere in this section, no "while units last", no per-customer limits. Limits and "while
 * stocks last" live only in the T&C (#terms), which each offer's foot links to ("Terms").
 *
 * Two Elite Trainer Boxes (`offers`, with renders), then four text-led deals (`deals`).
 */

export type Offer = {
  id: "celebration" | "delta";
  /** The h3 */
  name: string;
  /** Visually hidden sentence that carries the prices for assistive tech; the visual parts are aria-hidden */
  srPrices: string;
  /** Launch price: "RM" and the figure, set whole as one figure ("RM279"), as the site writes prices */
  price: { currency: "RM"; figure: string; value: number };
  /** The struck normal price */
  normalPrice: { text: string; value: number };
  saving: { text: string; amount: number; percent: number };
  detail: string;
  /** Units figure with its line on the baseline; `count` and `perRow` drive the tally */
  units: { figure: string; line: string; count: number; perRow: number };
  /** Foot line under a hairline. `after` shows once the event has ended */
  foot: PhasedText;
  render: RenderAsset;
};

/**
 * One of the four deals under the ETBs: no image, no tag, no tally, no saving line. Its foot
 * links to its own T&C entry, `#terms-{id}`.
 */
export type Deal = {
  id: "binder-filler" | "bico" | "rip-rush" | "pirates-haul";
  /** The h3 */
  name: string;
  /**
   * The deal as the figure: a percentage with its unit ("12%" "off"), or a price set whole
   * ("RM20") with the struck normal price beside it. A price is aria-hidden and `srPrices`, a
   * visually hidden sentence, carries both prices (the ETBs' pattern); a percentage reads as it is.
   */
  figure:
    | { kind: "percent"; value: string; unit: string }
    | {
        kind: "price";
        currency: "RM";
        figure: string;
        value: number;
        normalPrice: { text: string; value: number };
        srPrices: string;
      };
  /** What the deal covers */
  detail: string;
  /** The sets it covers, a second line under the detail */
  sets?: string;
};

export const offersSection = {
  title: { text: "Seventy ETBs. One day." },
  sub: "Two Elite Trainer Boxes and four more offers, marked down for the launch.",
  /** The pill tag over each offer's name, as the product page's set tag (the foot line's own words) */
  tag: "Launch day only",
  /** The deals' foot line, under a hairline (the ETBs keep their own, longer foot) */
  dealFoot: "Launch day only",
  /** The link at the right of every foot row to that offer's T&C entry. Both ETBs share one entry */
  terms: { label: "Terms", hiddenFor: " for ", etbHref: "#terms-etb" },
  closing: { during: "Doors open at 10am.", after: "Launch-day prices ended on 12.12.2026." } satisfies PhasedText,
  button: { label: "Find us", href: "#find-us" },
} as const;

const foot: PhasedText = { during: "Launch day only · Saturday 12.12.2026", after: "Ended 12.12.2026" };

export const offers: readonly Offer[] = [
  {
    id: "celebration",
    name: "30th Celebration Elite Trainer Box",
    srPrices: "Normal price RM399, launch-day price RM279.",
    price: { currency: "RM", figure: "279", value: 279 },
    normalPrice: { text: "RM399", value: 399 },
    saving: { text: "You save RM120, or 30%", amount: 120, percent: 30 },
    detail: "Nine 30th Celebration booster packs inside.",
    units: { figure: "50", line: "units at this price.", count: 50, perRow: 25 },
    foot,
    render: renders.celebrationEtb,
  },
  {
    id: "delta",
    name: "Delta Reign Elite Trainer Box",
    srPrices: "Normal price RM349, launch-day price RM259.",
    price: { currency: "RM", figure: "259", value: 259 },
    normalPrice: { text: "RM349", value: 349 },
    /** RM90 off RM349 is 25.8%: rounded down, so the saving is never overstated */
    saving: { text: "You save RM90, or 25%", amount: 90, percent: 25 },
    detail: "The Mega Rayquaza box from Mega Evolution: Delta Reign.",
    units: { figure: "20", line: "units at this price.", count: 20, perRow: 10 },
    foot,
    render: renders.deltaEtb,
  },
];

/** The four deals, in this order: cards, food, packs, boxes (the T&C's Offer terms follow it) */
export const deals: readonly Deal[] = [
  {
    id: "binder-filler",
    name: "Binder Filler",
    figure: { kind: "percent", value: "12%", unit: "off" },
    detail: "All raw (ungraded) Pokémon single cards.",
  },
  {
    id: "bico",
    name: "BICO’s Half-Price Menu",
    figure: { kind: "percent", value: "50%", unit: "off" },
    detail: "All food and drinks.",
  },
  {
    id: "rip-rush",
    name: "RM20 Rip Rush",
    figure: {
      kind: "price",
      currency: "RM",
      figure: "20",
      value: 20,
      normalPrice: { text: "RM25", value: 25 },
      srPrices: "Normal price RM25, launch-day price RM20.",
    },
    detail: "Each sleeved booster pack.",
    sets: "Sets: Perfect Order, Chaos Rising, Pitch Black and Delta Reign.",
  },
  {
    id: "pirates-haul",
    name: "Pirate’s Haul",
    figure: {
      kind: "price",
      currency: "RM",
      figure: "269",
      value: 269,
      normalPrice: { text: "RM330", value: 330 },
      srPrices: "Normal price RM330, launch-day price RM269.",
    },
    detail: "Each One Piece Card Game Japanese booster box.",
    sets: "Sets: EB-05 and OP-18.",
  },
];
