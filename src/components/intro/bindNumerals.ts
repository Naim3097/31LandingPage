/** A no-break space */
const NBSP = " ";

/**
 * Ties every numeral to the word beside it with a no-break space, so "31 Collectibles",
 * "12 December", "Level 1" and "Menara 8trium" never split across two lines. The place name
 * "Bandar Sri Damansara" is kept whole the same way. The words are the content's own; only the
 * spaces between them change.
 */
export function bindNumerals(text: string) {
  return text
    .replace(/(\d) (?=\p{L})/gu, `$1${NBSP}`)
    .replace(/(\p{L}) (?=\d)/gu, `$1${NBSP}`)
    .replace(/Bandar Sri Damansara/g, ["Bandar", "Sri", "Damansara"].join(NBSP));
}
