import { renders, type RenderAsset } from "./assets";
import type { PhasedText } from "./types";

/**
 * Offers (#offers): the price page. Launch day only. No auction words (lot, bid, hammer)
 * anywhere in this section, no "while units last", no per-customer limits.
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

export const offersSection = {
  title: { text: "Sixty ETBs. One day." },
  sub: "Two Elite Trainer Boxes, marked down for the launch.",
  /** The pill tag over each offer's name, as the product page's set tag (the foot line's own words) */
  tag: "Launch day only",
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
    srPrices: "Normal price RM349, launch-day price RM299.",
    price: { currency: "RM", figure: "299", value: 299 },
    normalPrice: { text: "RM349", value: 349 },
    saving: { text: "You save RM50, or 14%", amount: 50, percent: 14 },
    detail: "The Mega Rayquaza box from Mega Evolution: Delta Reign.",
    units: { figure: "10", line: "units at this price.", count: 10, perRow: 10 },
    foot,
    render: renders.deltaEtb,
  },
];
