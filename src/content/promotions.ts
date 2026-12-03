import { media, type MediaAsset } from "./assets";

/**
 * Launch-day deals. All four share one card layout:
 * product → headline figure → supporting line.
 */
export type Deal = {
  id: string;
  name: string;
  image: MediaAsset;
  offer:
    | { kind: "price"; price: number; originalPrice: number; quantity: number }
    | { kind: "percent"; percent: number; appliesTo: string };
};

export const deals: Deal[] = [
  {
    id: "celebration-etb",
    name: "30th Celebration ETB",
    image: media.celebrationEtb,
    offer: { kind: "price", price: 279, originalPrice: 399, quantity: 50 },
  },
  {
    id: "delta-etb",
    name: "Delta ETB",
    image: media.deltaEtb,
    offer: { kind: "price", price: 299, originalPrice: 349, quantity: 10 },
  },
  {
    id: "singles",
    name: "Trading card singles",
    image: media.singles,
    offer: { kind: "percent", percent: 12, appliesTo: "On every single card" },
  },
  {
    id: "fnb",
    name: "Food and drinks",
    image: media.foodAndDrinks,
    offer: { kind: "percent", percent: 50, appliesTo: "On all food and drinks" },
  },
];
