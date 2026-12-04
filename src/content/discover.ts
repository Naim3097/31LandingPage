import { renders, singlesPhoto, type RenderAsset } from "./assets";
import { event } from "./event";

/** Discover (#discover): six from the shelves, honest that it is a sample. */

export type ShelfItem = { numeral: string; name: string; render: RenderAsset };

export const discover = {
  title: { text: "Raw, graded, sealed." },
  lead: "Pokémon singles and slabs, and sealed from single packs up to premium collections. One Piece and Disney Lorcana too.",
  closing: "Six from the shelves, not the whole range.",
  pull: "Bring a want list.",
  singles: singlesPhoto,
  /** The heading row's action, as the site's "View All" (a structural label). New tab, rel="noopener" */
  shopLink: { label: "Shop online", href: `${event.website.url}/shop` },
} as const;

/**
 * The shelf, in reading order. Below 1024px it is two per row, so similar shapes pair up: the
 * two booster boxes, the two wide boxes (ETB and premium collection), then the deck and the tin.
 * From 1024px it is three per row: the boxes first, then the collections.
 */
export const shelf: readonly ShelfItem[] = [
  { numeral: "1", name: "Chaos Rising Booster Box", render: renders.boosterBox },
  { numeral: "2", name: "One Piece OP-18 Booster Box, Japanese", render: renders.onePiece },
  { numeral: "3", name: "Ascended Heroes Elite Trainer Box", render: renders.etb },
  { numeral: "4", name: "Paldean Fates: Quaquaval ex Premium Collection", render: renders.premium },
  { numeral: "5", name: "Mega Battle Deck: Mega Gengar ex", render: renders.battleDeck },
  { numeral: "6", name: "30th Celebration Tin: Greninja", render: renders.tin },
];
