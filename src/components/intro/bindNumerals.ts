/** A no-break space */
const NBSP = " ";

/**
 * Ties each numeral to the word after it with a no-break space, so a count never ends a line
 * apart from what it counts ("7 selected Blokees models", "31 Cafe"). The first rule of
 * bindNumerals below; Phrases (the footer's lines), the prize lines of cards 03 and 04, and the
 * Guess the Pokémon section's sub and prize line use it on its own. Only the spaces change.
 */
export function tieCounts(text: string) {
  return text.replace(/(\d) (?=\p{L})/gu, `$1${NBSP}`);
}

/**
 * Ties every numeral to the word beside it with a no-break space, so "31 Cafe",
 * "12 December", "Level 1" and "Menara 8trium" never split across two lines. The place name
 * "Bandar Sri Damansara" is kept whole the same way. The words are the content's own; only the
 * spaces between them change.
 */
export function bindNumerals(text: string) {
  return tieCounts(text)
    .replace(/(\p{L}) (?=\d)/gu, `$1${NBSP}`)
    .replace(/Bandar Sri Damansara/g, ["Bandar", "Sri", "Damansara"].join(NBSP));
}
