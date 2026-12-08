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
  /** Its closing time is `submissionWindows.guess` (forms.ts); that comment lists every place the deadline appears. Change them together */
  sub: "Name the Pokémon in the picture. Only your first guess counts. The 12 fastest correct answers win. Guesses close on Friday 11 December, 11:59pm. Winners are announced at the launch on 12.12.",
  /** Activity 04's prize line: "Prizes: 5 Delta Reign packs and 7 selected Blokees models." */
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
 * Whether the form takes guesses before the picture is up. true (now, the agency's call on 6 Dec
 * 2026): the form shows with the "?" tile until `guessImage` is set in assets.ts. Only a person's
 * first guess counts, so a guess sent before the picture uses it up. false: until the picture is
 * set the section shows the "?" tile and `waiting` instead of the form.
 */
export const guessesBeforePicture: boolean = true;

/**
 * The form takes guesses: the picture is up (or guessesBeforePicture). Read by GuessSection and
 * BackCover. The deadline (`submissionWindows.guess` in forms.ts) still applies on top of it.
 */
export const guessesOpen = guessImage !== null || guessesBeforePicture;
