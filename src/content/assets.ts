/**
 * Every photo and video on the page is listed here.
 *
 * To add a real visual:
 *   1. Put the file in /public (e.g. /public/photos/cafe-interior.jpg). Any size JPG/PNG/WebP;
 *      it is resized and served as AVIF/WebP automatically.
 *   2. Set `src` to its path. Images are cropped to fill their slot, so keep the subject centred.
 *
 * While `src` is null the slot shows a neutral frame with `label`, so the team can see
 * which photo belongs where.
 */

export type MediaAsset = {
  src: string | null;
  /** Describes the photo for screen readers */
  alt: string;
  /** What to shoot / supply for this slot (shown until a photo is added) */
  label: string;
};

export type VideoSource = { src: string; type: string };

export type HeroMedia = {
  /** 16:9 crop for desktops and tablets in landscape */
  landscape: { sources: VideoSource[]; poster: string | null };
  /** 9:16 crop for phones */
  portrait: { sources: VideoSource[]; poster: string | null };
};

const slot = (label: string, alt: string): MediaAsset => ({ src: null, alt, label });

/**
 * Hero background video. null = typographic hero with no footage.
 * Example once footage is ready (see README for the export commands):
 *
 * export const heroMedia: HeroMedia | null = {
 *   landscape: {
 *     sources: [
 *       { src: "/media/hero/hero-landscape.webm", type: 'video/webm; codecs="vp9"' },
 *       { src: "/media/hero/hero-landscape.mp4", type: "video/mp4" },
 *     ],
 *     poster: "/media/hero/hero-landscape-poster.webp",
 *   },
 *   portrait: { ...same with hero-portrait files },
 * };
 */
export const heroMedia: HeroMedia | null = null;

/** Official logo for dark backgrounds. Leave null to use the built-in text wordmark. */
export const brandLogo: { src: string; width: number; height: number } | null = null;

export const media = {
  // Launch-day deals
  celebrationEtb: slot("Product photo: 30th Celebration ETB", "30th Celebration Elite Trainer Box"),
  deltaEtb: slot("Product photo: Delta ETB", "Delta Elite Trainer Box"),
  singles: slot("Photo: single cards display", "Trading card singles on display"),
  foodAndDrinks: slot("Photo: café food and drinks", "Food and drinks at 31 Cafe and Collectibles"),

  // Activities
  liveBidding: slot("Photo: boxes up for bidding", "Sealed boxes up for live bidding"),
  binderAppreciation: slot("Photo: a collector's binder", "An open card binder"),
  sipAndFlip: slot("Photo: Sip & Flip cups and prizes", "Cups and card packs for Sip & Flip"),
  guessThePokemon: slot("Photo: Guess the Pokémon prizes", "Prizes for Guess the Pokémon"),

  // Collect 'Em All
  specialDrinks: slot("Photo: the 8 special drinks or the stamp card", "The special drinks and stamp card"),
} satisfies Record<string, MediaAsset>;

/** "A café for collectors" gallery. The first photo is shown largest. */
export const cafeGallery: MediaAsset[] = [
  slot("Café photo: wide shot of the space", "Inside 31 Cafe and Collectibles"),
  slot("Café photo: drinks bar", "The drinks bar"),
  slot("Café photo: sealed product wall", "Sealed products on display"),
  slot("Café photo: singles showcase", "Single cards in the showcase"),
  slot("Café photo: tables and seating", "Tables and seating"),
];
