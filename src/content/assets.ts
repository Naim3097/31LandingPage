/**
 * Every image, render and video on the page.
 *
 * Image slots
 * - `aspect` is a CSS aspect-ratio ("4 / 5"). `desktop` applies from 1024px; tablets use `phone`.
 * - `focal` is an object-position ("44% 46%"), per breakpoint the same way.
 * - `desktopSrc` is an art-directed file for 1024px and up (served through <picture>).
 *   `desktopAlt` is set only when the desktop file is a different photograph.
 * - `standIn: true` marks stock photography standing in for 31's own. A caption renders only
 *   when `standIn` is false, and stand-ins are never captioned, described or alt-texted as 31's.
 * - To drop in 31's own photo: replace `src` (and `desktopSrc`), update `alt`, set
 *   `standIn: false` and add a `caption` approved by 31. The slot keeps its aspect, so nothing moves.
 *
 * Product renders are never graded and never mirrored. `box` is the product's own rectangle inside
 * the file (opaque pixels, measured from the exported files), so a layout can align the box itself
 * rather than the transparent canvas: as fractions, left = x / width, right = (x + w) / width.
 */

export type SlotAspect = { phone: string; desktop?: string };
export type SlotFocal = { phone: string; desktop?: string };

export type ImageSlot = {
  src: string;
  desktopSrc?: string;
  alt: string;
  desktopAlt?: string;
  aspect: SlotAspect;
  focal: SlotFocal;
  caption?: string;
  standIn: boolean;
};

export type RenderAsset = {
  src: string;
  alt: string;
  /** Intrinsic file size in px */
  width: number;
  height: number;
  /** The product's rectangle inside the file, in file px (x, y from the top-left) */
  box?: { x: number; y: number; w: number; h: number };
  /** Which side of the box the render shows */
  facing?: "left" | "right";
};

export type VideoSource = { src: string; type: string };
export type HeroOrientation = { sources: readonly VideoSource[]; poster: string };
export type HeroMedia = { portrait: HeroOrientation; landscape: HeroOrientation };

/* ------------------------------------------------------------------ cover */

/**
 * The cover film (M1): three slides of the BICO mascot, dissolving one into the next. Posters are
 * frame 0 of each film (the first slide), served through getImageProps.
 */
export const heroMedia: HeroMedia = {
  portrait: {
    sources: [
      { src: "/media/hero/film-portrait.webm", type: 'video/webm; codecs="av01.0.05M.08"' },
      { src: "/media/hero/film-portrait.mp4", type: 'video/mp4; codecs="avc1.640028"' },
    ],
    poster: "/media/hero/poster-portrait.png",
  },
  landscape: {
    sources: [
      { src: "/media/hero/film-landscape.webm", type: 'video/webm; codecs="av01.0.05M.08"' },
      { src: "/media/hero/film-landscape.mp4", type: 'video/mp4; codecs="avc1.640028"' },
    ],
    poster: "/media/hero/poster-landscape.png",
  },
};

/* ------------------------------------------------------------------ brand */

/**
 * 31's official logo file, as in 31collectibles.com's header (words in black on white), for the
 * header and the footer: { src: "/media/brand/logo.webp", width, height }. null = the outlined SVG
 * wordmark drawn to the same size (Logo.tsx).
 */
export const brandLogo: { src: string; width: number; height: number } | null = null;

/* ------------------------------------------------------------------ flags */

/**
 * Show the 30th Celebration Binder Collection render in Prizes (the 'One of each' row). On since
 * 8 Dec 2026, when 31 confirmed the Binder Flex prize is this product (spec 4.8 and section 5 kept
 * it off until then). false takes the render out again.
 */
export const binderPrizeImage = true;

/** Footer fine print "Some photographs are illustrative." Switch off once 31's own photos replace the stock. */
export const illustrativePhotos = true;

/* ------------------------------------------------------------------ intro: the five items */

const plate = (name: string, alt: string): ImageSlot => ({
  src: `/media/intro/${name}.jpg`,
  alt,
  aspect: { phone: "1 / 1" },
  focal: { phone: "50% 50%" },
  standIn: false,
});

/** 31's five illustrations (black and yellow), in the items' order, cropped round in the intro. Exported square at 800x800. */
export const introPlates: readonly ImageSlot[] = [
  plate("collect", "Illustration: a card, a graded slab and a sealed box"),
  plate("play", "Illustration: two players holding cards across a playmat marked 31"),
  plate("trade", "Illustration: two hands swapping cards"),
  plate("discover", "Illustration: cards fanning out of a torn-open booster pack"),
  plate("stay", "Illustration: a takeaway coffee cup marked 31 on a café table"),
];

/* ------------------------------------------------------------------ space: the photo essay */

export type SpaceMode = "real" | "standIn" | "noPhoto";
export type SpaceSlots = {
  aperture: ImageSlot;
  pairBack: ImageSlot;
  pairFront: ImageSlot;
  cafe: ImageSlot;
};

/**
 * 31's own photos, slot for slot (supplied 6 Dec 2026). No captions yet: add a `caption` to a
 * slot once 31 approves one. Set this back to null to fall back to the stand-ins below.
 */
const spaceReal: SpaceSlots | null = {
  aperture: {
    src: "/media/space/main-phone.jpg",
    desktopSrc: "/media/space/main-desktop.jpg",
    alt: "Charmander, Gengar and Squirtle figures in a mossy display by the shop window",
    aspect: { phone: "35 / 33", desktop: "851 / 536" },
    focal: { phone: "52% 58%", desktop: "50% 55%" },
    standIn: false,
  },
  pairBack: {
    src: "/media/space/pair-bag-phone.jpg",
    desktopSrc: "/media/space/pair-bag-desktop.jpg",
    alt: "A 31 Cafe & Collectibles paper bag on the counter",
    aspect: { phone: "3 / 2", desktop: "4 / 5" },
    focal: { phone: "61% 50%", desktop: "50% 50%" },
    standIn: false,
  },
  pairFront: {
    src: "/media/space/pair-pastry.jpg",
    alt: "A croissant on a steel plate in the café's pastry case",
    aspect: { phone: "4 / 5" },
    focal: { phone: "50% 35%" },
    standIn: false,
  },
  cafe: {
    src: "/media/space/cafe-drinks.jpg",
    alt: "Chocolate sauce being poured into a row of iced drinks in 31 cups",
    aspect: { phone: "3 / 2" },
    focal: { phone: "50% 60%" },
    standIn: false,
  },
};

const spaceStandIns: SpaceSlots = {
  aperture: {
    src: "/media/space/aperture-standin-phone.jpg",
    alt: "Backlit shelves and a glass display case in a dark room",
    desktopSrc: "/media/space/aperture-standin-desktop.jpg",
    desktopAlt: "Framed trading cards on a dark wall",
    aspect: { phone: "23 / 50", desktop: "16 / 9" },
    focal: { phone: "60% 60%", desktop: "45% 45%" },
    standIn: true,
  },
  pairBack: {
    src: "/media/space/pair-back-phone.jpg",
    alt: "Framed trading cards on a dark wall",
    desktopSrc: "/media/space/pair-back-desktop.jpg",
    desktopAlt: "Backlit shelves and a glass display case in a dark room",
    aspect: { phone: "3 / 2", desktop: "4 / 5" },
    focal: { phone: "50% 50%", desktop: "50% 50%" },
    standIn: true,
  },
  pairFront: {
    src: "/media/space/pair-front.jpg",
    alt: "A curved timber counter under lit shelving",
    aspect: { phone: "4 / 5" },
    focal: { phone: "50% 55%" },
    standIn: true,
  },
  cafe: {
    src: "/media/space/cafe-phone.jpg",
    alt: "A dark wooden coffee bar under brass lanterns",
    desktopSrc: "/media/space/cafe-desktop.jpg",
    aspect: { phone: "3 / 2", desktop: "16 / 9" },
    focal: { phone: "50% 45%", desktop: "50% 45%" },
    standIn: true,
  },
};

/** noPhoto mode: headline, body and this aperture only (hero_seq_4). */
const apertureNoPhoto: ImageSlot = {
  src: "/media/space/aperture-nophoto-phone.jpg",
  alt: "Fingertips resting on a stack of yellow-sleeved cards on a wooden table",
  desktopSrc: "/media/space/aperture-nophoto-desktop.jpg",
  aspect: { phone: "16 / 25", desktop: "16 / 9" },
  focal: { phone: "47% 62%", desktop: "42% 60%" },
  standIn: true,
};

/**
 * Show the stock stand-ins on the live site too, until 31's own photos are in (the agency's call,
 * 4 Dec 2026). The footer's "Some photographs are illustrative." covers them. Set false to have
 * production run `noPhoto` (headline, body and the single aperture photo) instead.
 */
const standInsLive: boolean = true;

const vercelEnv = process.env.VERCEL_ENV ?? process.env.NEXT_PUBLIC_VERCEL_ENV;

/**
 * Space section mode (spec 4.4): `real` whenever 31's photos are set. Otherwise `standIn`, on the
 * live site too while `standInsLive` is on; with it off, production runs `noPhoto`.
 * Read this in a Server Component: VERCEL_ENV is a server-side variable.
 */
export const space: { mode: SpaceMode; slots: SpaceSlots; apertureNoPhoto: ImageSlot } = {
  mode: spaceReal ? "real" : vercelEnv === "production" && !standInsLive ? "noPhoto" : "standIn",
  slots: spaceReal ?? spaceStandIns,
  apertureNoPhoto,
};

/* ------------------------------------------------------------------ discover: the singles photo and the shelf */

export const singlesPhoto: ImageSlot = {
  src: "/media/discover/singles.jpg",
  alt: "Three Japanese Pokémon cards fanned on dark wood, one a gold secret rare",
  aspect: { phone: "1 / 1" },
  focal: { phone: "39% 60%" },
  standIn: true,
};

const product = (file: string, alt: string, box?: RenderAsset["box"], facing?: RenderAsset["facing"]): RenderAsset => ({
  src: `/media/products/${file}`,
  alt,
  width: 800,
  height: 800,
  ...(box ? { box } : {}),
  ...(facing ? { facing } : {}),
});

/**
 * 31's own shop renders, 800x800 with alpha (the Delta Reign box 604x575), shown contained in the
 * site's product tiles. `box` rectangles were measured from the exported files (opaque pixels).
 */
export const renders = {
  /** Shelf 1 */
  boosterBox: product("booster-box.webp", "Chaos Rising Booster Box", { x: 104, y: 0, w: 597, h: 800 }),
  /** Shelf 2 */
  onePiece: product("one-piece-op18.webp", "One Piece OP-18 Booster Box, Japanese", { x: 176, y: 29, w: 450, h: 742 }),
  /** Shelf 3 */
  etb: product("etb-ascended-heroes.webp", "Ascended Heroes Elite Trainer Box", { x: 91, y: 112, w: 615, h: 576 }),
  /** Shelf 4. The box fills the canvas width */
  premium: product("premium-quaquaval.webp", "Paldean Fates: Quaquaval ex Premium Collection", { x: 0, y: 32, w: 800, h: 738 }),
  /** Shelf 5 */
  battleDeck: product("battle-deck-gengar.webp", "Mega Battle Deck: Mega Gengar ex", { x: 89, y: 42, w: 615, h: 722 }),
  /** Shelf 6. 320 CSS px or less */
  tin: product("tin-greninja.webp", "30th Celebration Tin: Greninja", { x: 181, y: 110, w: 439, h: 576 }),
  /** Offers, offer 1, and the first hero card. Faces left. The canvas is never shown over 400 CSS px */
  celebrationEtb: product("etb-30th-celebration.webp", "30th Celebration Elite Trainer Box", { x: 97, y: 114, w: 606, h: 572 }, "left"),
  /**
   * Offers, offer 2, and the second hero card: the Delta cutout padded 8% (604x575, no square
   * canvas). Faces right. About 221px wide on phone and 284px on desktop, never more.
   */
  deltaEtb: {
    src: "/media/products/etb-delta-reign.png",
    alt: "Delta Reign Elite Trainer Box with Mega Rayquaza on the front",
    width: 604,
    height: 575,
    box: { x: 49, y: 47, w: 506, h: 482 },
    facing: "right",
  },
  /** Prizes, the small tile in the 'One of each' row. Rendered only while binderPrizeImage is true */
  binderCollection: product("binder-collection.png", "30th Celebration Binder Collection", { x: 161, y: 114, w: 478, h: 574 }),
} as const satisfies Record<string, RenderAsset>;

/* ------------------------------------------------------------------ activities */

export const activityPhotos = {
  bidBattle: {
    src: "/media/activities/bidding.jpg",
    alt: "Booster boxes and a mystery box on gold podiums, bidding paddles raised in front",
    aspect: { phone: "3 / 2" },
    focal: { phone: "50% 50%" },
    standIn: false,
  },
  binder: {
    src: "/media/activities/binder-open.jpg",
    alt: "An open binder of Pokémon cards standing on a wooden table, against yellow",
    aspect: { phone: "3 / 2" },
    focal: { phone: "50% 50%" },
    standIn: false,
  },
  // Stock: Sip & Flip: Lucky Cup is hot drinks only, and 31's own sip-flip-cups.jpg (iced drinks,
  // kept on disk) shows the wrong drink. Swap in 31's photo of its own hot drink when it comes
  sipFlip: {
    src: "/media/activities/sip-flip-hot.jpg",
    alt: "A latte with heart latte art in a white cup on a dark table",
    aspect: { phone: "3 / 2" },
    focal: { phone: "50% 40%" },
    standIn: true,
  },
  guess: {
    // The same file as the Guess the Pokémon picture (guessImage). The alt must not give the answer away
    src: "/media/guess/pokemon.jpg",
    alt: "Three Pokémon silhouettes on yellow, each marked with a question mark",
    aspect: { phone: "3 / 2" },
    focal: { phone: "50% 50%" },
    standIn: false,
  },
  battles: {
    src: "/media/activities/battles-tables.jpg",
    alt: "Players at café tables with yellow chairs, mid-game under a 31 Cafe & Collectibles screen",
    aspect: { phone: "3 / 2" },
    focal: { phone: "50% 50%" },
    standIn: false,
  },
} as const satisfies Record<string, ImageSlot>;

/* ------------------------------------------------------------------ guess the pokémon */

/**
 * The Guess the Pokémon picture (#guess), shown whole in the section's tile (contained, any
 * aspect). null shows the "?" placeholder tile, on localhost, previews and the live site alike,
 * and the guess form waits for the picture (guessesBeforePicture in guess.ts).
 * To add it: put the file at public/media/guess/pokemon.png (never name the file after the
 * answer), then set e.g.
 *   { src: "/media/guess/pokemon.png", alt: "The Pokémon to guess", width: 1200, height: 1200 }
 * with the file's real pixel size. Keep the alt as it is: it must not give the answer away.
 * Export the file without metadata (e.g. Export As with Metadata: None, or exiftool -all=), and
 * never name a layer or the document after the answer: the original is public at its URL.
 */
export const guessImage: RenderAsset | null = {
  src: "/media/guess/pokemon.jpg",
  alt: "The Pokémon to guess",
  width: 1785,
  height: 1350,
};

/* ------------------------------------------------------------------ event (back cover) */

/** Decorative: blur and darkening are baked in. Serve small (540w phone, 1280w desktop) at quality 60, lazy. */
export const eventBackdrop: ImageSlot = {
  src: "/media/event/backdrop-phone.jpg",
  desktopSrc: "/media/event/backdrop-desktop.jpg",
  alt: "",
  aspect: { phone: "9 / 16", desktop: "16 / 9" },
  focal: { phone: "50% 80%", desktop: "50% 80%" },
  standIn: true,
};
