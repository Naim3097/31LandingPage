import { event } from "./event";
import type { Rich } from "./types";

/**
 * Terms and conditions (#terms): the client's approved T&C wording (8 Dec 2026). It may say
 * "while stocks last" and give per-person limits: the only place on the page that does. The words
 * stay as approved. The order follows the page: General terms, then the offers in the Offers
 * section's order, then the activities in the cards' order (01 to 04).
 *
 * Every entry has its own id (terms-etb, terms-rip-rush, ...), so the offers and the activity
 * cards link straight to their terms. An item's `phase` "until-open": it leaves at 10am on
 * 12 December with the RSVP (styles/phase.css).
 */

export type TermsItem = { lead?: string; text: Rich; phase?: "until-open" };
export type TermsEntry = { id: `terms-${string}`; name: string; lines: readonly Rich[] };
export type TermsGroup = { id: `terms-${string}`; title: string; entries: readonly TermsEntry[] };
export type TermsGeneral = { id: `terms-${string}`; title: string; items: readonly TermsItem[] };

/** The handles as inline links, new tab (never instagram.com/31collectibles, no dot) */
const instagram = { text: event.instagram.handle, href: event.instagram.url, external: true } as const;
const tiktok = { text: event.tiktok.handle, href: event.tiktok.url, external: true } as const;

export const termsSection = {
  title: { text: "Terms and conditions." },
  intro: "These terms apply to every offer and activity on Saturday, 12 December 2026.",
} as const;

/** General terms: each item's lead-in, then its text (two items have no lead-in) */
export const generalTerms: TermsGeneral = {
  id: "terms-general",
  title: "General terms",
  items: [
    { lead: "Walk-in only.", text: ["Every deal is for purchases made in store on the day. No online orders."] },
    {
      lead: "Be there to win.",
      text: [
        "Every activity is in person. Prizes and winning bids go only to people in the store. If a winner isn’t there, the prize passes to the next in line.",
      ],
    },
    { lead: "RSVP if you can.", text: ["Walk-ins are welcome. An RSVP helps us plan the day."], phase: "until-open" },
    {
      lead: "Follow to claim.",
      text: ["To claim a prize or a winning bid, follow ", instagram, " on Instagram or ", tiktok, " on TikTok."],
    },
    {
      lead: "Post your win.",
      text: ["Post your prize or winning bid and tag us, then show our staff your follow and your post when you collect."],
    },
    { text: ["Limits are per person, as shown on each deal."] },
    { text: ["No camping and no scalping."] },
    {
      lead: "While stocks last.",
      text: [
        "The ETBs and Bid Battle items come out at random times throughout the day, so there’s a fair chance whenever you visit.",
      ],
    },
  ],
};

/** Offer terms, in the Offers section’s order: the two ETBs (one entry), then the four deals */
export const offerTerms: TermsGroup = {
  id: "terms-offers",
  title: "Offer terms",
  entries: [
    {
      id: "terms-etb",
      name: "ETB 30th Celebration",
      lines: [
        ["30th Celebration Elite Trainer Box at RM279 (usual RM399). 50 units."],
        ["Delta Reign Elite Trainer Box at RM259 (usual RM349). 20 units."],
        ["Limit: 1 of each per person."],
        ["Sold in drops at random times throughout the day."],
        ["12.12 only, in store, while stocks last."],
      ],
    },
    {
      id: "terms-binder-filler",
      name: "Binder Filler",
      lines: [
        ["12% off all raw (ungraded) Pokémon single cards."],
        ["No limit per person."],
        ["All day on 12.12, 10am to 10pm, in store."],
      ],
    },
    {
      id: "terms-bico",
      name: "BICO’s Half-Price Menu",
      lines: [["50% off all food and drinks."], ["No limit per person."], ["All day on 12.12, 10am to 10pm, in store."]],
    },
    {
      id: "terms-rip-rush",
      name: "RM20 Rip Rush",
      lines: [
        ["Sleeved booster packs at RM20 each (usual RM25)."],
        ["Sets: Perfect Order, Chaos Rising, Pitch Black and Delta Reign."],
        ["Limit: up to 15 packs per set per person."],
        ["All day on 12.12, in store, while stocks last."],
      ],
    },
    {
      id: "terms-pirates-haul",
      name: "Pirate’s Haul",
      lines: [
        ["One Piece Card Game Japanese booster boxes, EB-05 and OP-18, at RM269 per box (usual RM330)."],
        ["Limit: 2 boxes per set per person, so up to 4 boxes: 2 EB-05 and 2 OP-18."],
        ["12.12 only, in store, while stocks last."],
      ],
    },
  ],
};

/** Activity terms, in the cards’ order (01 to 04). Card battles and casual play has no terms */
export const activityTerms: TermsGroup = {
  id: "terms-activities",
  title: "Activity terms",
  entries: [
    {
      id: "terms-bid-battle",
      name: "Bid Battle",
      lines: [
        ["Live bidding in store on 12.12."],
        ["Open bidding. Bid any amount, on as many items as you like. The highest bid takes the item."],
        [
          "15 lots: 4 Ultra Premium Collection (30th Celebration), 5 Storm Emeralda booster boxes and 6 mystery booster boxes.",
        ],
        ["Items come up at random times throughout the day."],
      ],
    },
    {
      id: "terms-binder-flex",
      name: "Binder Flex",
      lines: [
        ["Bring your binder on 12.12 and show us the one you’re proudest of."],
        ["To enter, follow, post and tag ", instagram, " on Instagram or ", tiktok, " on TikTok."],
        ["31 winners."],
        [
          "Prizes: 10 Delta Reign packs, 10 Pitch Black packs, 10 Pokémon fun packs and 1 30th Celebration Binder Collection.",
        ],
      ],
    },
    {
      id: "terms-sip-and-flip",
      name: "Sip & Flip: Lucky Cup",
      lines: [
        ["Buy any hot drink on 12.12 and check under the cup for a winner tag."],
        ["55 winners."],
        ["Prizes: 50 Pokémon fun packs, 3 Delta Reign packs, 1 OP-18 box and 1 Pokémon 30th Celebration pack."],
      ],
    },
    {
      id: "terms-guess-the-pokemon",
      name: "Guess the Pokémon",
      lines: [
        [{ text: "Send your guess", href: "#guess" }, " on this page by Friday, 11 December 2026, 11:59pm."],
        ["Only your first guess counts."],
        ["The 12 fastest correct answers win."],
        [
          "Winners are announced in store at the launch on 12.12. If a winner isn’t in store, the prize goes to the next correct answer in line.",
        ],
        ["Prizes: 5 Delta Reign packs and 7 selected Blokees models."],
      ],
    },
  ],
};
