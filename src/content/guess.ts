import { guessThePokemon } from "./activities";
import { guessImage } from "./assets";

/**
 * Guess the Pokémon (#guess): the section right after the Activities band, in the site's
 * product-detail layout (the picture tile beside the heading and the form). The form's own words
 * (labels, button, privacy line, confirmations) are in forms.ts; the picture is `guessImage` in
 * assets.ts.
 */
export const guessSection = {
  /** The approved Activity 04 line, as the section's h2: "Who’s that Pokémon?" */
  title: { text: guessThePokemon.line },
  sub: "Name the Pokémon in the picture. Only your first guess counts. Winners are picked and announced at the launch on 12.12.",
  /** Activity 04's prize line: "Prizes: 5 Delta Packs and 7 random model blocks." */
  prizes: guessThePokemon.prizes,
  /** The "?" tile's accessible name while `guessImage` (assets.ts) is null. Never name the Pokémon */
  placeholderLabel: "The Pokémon to guess (picture to come)",
  /** In the form's place until the form takes guesses (see guessesOpen below) */
  waiting: {
    title: "The picture isn’t up yet.",
    body: "Come back here to send your guess.",
  },
} as const;

/**
 * Whether the form takes guesses before the picture is up. false (now): until `guessImage` is set
 * in assets.ts the section shows the "?" tile and `waiting` instead of the form, because only a
 * person's first guess counts and a guess at a "?" would use it up. true: the form shows with the
 * "?" tile (to try the form on a preview before the picture arrives).
 */
export const guessesBeforePicture: boolean = false;

/** The form takes guesses: the picture is up (or guessesBeforePicture). Read by GuessSection and BackCover */
export const guessesOpen = guessImage !== null || guessesBeforePicture;
