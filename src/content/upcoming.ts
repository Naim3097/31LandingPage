import { media } from "./assets";

export type UpcomingPromo = {
  id: string;
  title: string;
  details: { label: string; value: string }[];
};

/** Post-launch promotions (secondary section, kept visually quiet). */
export const upcomingPromos: UpcomingPromo[] = [
  {
    id: "mystery-live-bidding",
    title: "Mystery Live Bidding",
    details: [
      { label: "Date", value: "To be announced" },
      { label: "Items", value: "At least 1 random mystery item" },
    ],
  },
  {
    id: "31st-prize",
    title: "31st Prize & Year-End Promotion",
    details: [
      { label: "How it works", value: "Mystery prizes through a draw" },
      { label: "Minimum spend", value: "RM100 per receipt" },
      { label: "Runs for", value: "About 30 to 60 days" },
      { label: "Promotion dates", value: "Every 31st calendar day" },
      { label: "How to join", value: "Follow, post and tag us on Instagram or TikTok (to be confirmed)" },
    ],
  },
];

/** Collect 'Em All drink stamp promotion */
export const stampPromo = {
  total: 8,
  image: media.specialDrinks,
  steps: [
    { title: "Collect", body: "Collect special drink stamps at the café." },
    { title: "Complete the set", body: "Get all 8 special drink stamps." },
    { title: "Redeem", body: "Claim free drinks or one random TCG pack." },
  ],
};

/** "A café for collectors" section copy */
export const cafeIntro =
  "31 is a café and trading card spot in one. Grab a drink, browse the cards and meet other collectors.";
