import { media, type MediaAsset } from "./assets";

/**
 * Launch-day activities. Only details confirmed in the brief are listed.
 * Timings, final rules and capacities are still to be confirmed, so the cards say so
 * plainly instead of inventing them.
 *
 * `id` is the key the RSVP backend stores for contest selections. Keep it stable.
 */

export type Activity = {
  id: string;
  title: string;
  /** Shown in brackets after the title in lists, e.g. "Under the Cup" */
  subtitle?: string;
  /** One sentence: what it is */
  description: string;
  itemsLabel: string;
  items: { label: string; qty: number }[];
  /** Short total shown next to the list label */
  total: string;
  /** How to take part, including anything still to be confirmed */
  howToJoin: string;
  /** Can be pre-selected in the RSVP form */
  selectable: boolean;
  image: MediaAsset;
};

export const activities: Activity[] = [
  {
    id: "live-bidding",
    title: "Live Bidding",
    description: "Bid live for sealed boxes on the day.",
    itemsLabel: "Up for bidding",
    items: [
      { label: "UPC Celebration", qty: 4 },
      { label: "Storm Emeralda Box", qty: 5 },
      { label: "Random Booster Boxes", qty: 6 },
    ],
    total: "15 lots",
    howToJoin: "Bidding format and timing will be announced before the day.",
    selectable: true,
    image: media.liveBidding,
  },
  {
    id: "binder-appreciation",
    title: "Binder Appreciation",
    description: "Show the community what you collect.",
    itemsLabel: "Prizes",
    items: [
      { label: "Delta Packs", qty: 10 },
      { label: "Pitch Black Packs", qty: 10 },
      { label: "Celebration Binder Collection", qty: 1 },
    ],
    total: "21 winners",
    howToJoin: "Follow, post and tag us on Instagram or TikTok. Final requirements to be confirmed.",
    selectable: true,
    image: media.binderAppreciation,
  },
  {
    id: "sip-and-flip",
    title: "Sip & Flip",
    subtitle: "Under the Cup",
    description: "Flip your cup to see what's underneath.",
    itemsLabel: "Prizes",
    items: [
      { label: "Funpacks", qty: 50 },
      { label: "Delta Packs", qty: 3 },
      { label: "OP18 Box", qty: 1 },
      { label: "Celebration Pack", qty: 1 },
    ],
    total: "Total to be confirmed",
    howToJoin: "Details will be announced before the day.",
    selectable: true,
    image: media.sipAndFlip,
  },
  {
    id: "guess-the-pokemon",
    title: "Guess the Pokémon",
    description: "Put your Pokémon knowledge to the test.",
    itemsLabel: "Prizes",
    items: [
      { label: "Delta Packs", qty: 5 },
      { label: "Random model blocks", qty: 7 },
    ],
    total: "About 12 prizes",
    howToJoin: "Follow, post and tag us on Instagram or TikTok. Final requirements to be confirmed.",
    selectable: true,
    image: media.guessThePokemon,
  },
];

export const selectableActivities = activities.filter((a) => a.selectable);

export const activityTitle = (id: string) => {
  const a = activities.find((x) => x.id === id);
  if (!a) return id;
  return a.subtitle ? `${a.title} (${a.subtitle})` : a.title;
};
