import type { ReactNode } from "react";

/** A brand name, or a hyphenated code such as "OP-18": each stays on one line */
const WHOLE = /(One Piece|Disney Lorcana|\S*-\S*)/;

/**
 * Same words, safer line breaks for Discover's lead and product names: a brand name ("One Piece")
 * or a code ("OP-18") never splits across lines, and "ex" stays with the name before it
 * ("Quaquaval ex").
 */
export function keepTogether(text: string): ReactNode[] {
  return text
    .replace(/ (ex)\b/g, " $1")
    .split(WHOLE)
    .map((part, i) =>
      // split() with a capture group puts every match at an odd index
      i % 2 === 1 ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    );
}
