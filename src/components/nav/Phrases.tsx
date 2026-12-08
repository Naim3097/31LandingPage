import { Fragment } from "react";
import { tieCounts } from "@/components/intro/bindNumerals";

/** Phrases up to this many characters never break inside (24 characters of 16px Figtree is
    under 200px, inside the narrowest cell this is used in); longer ones wrap as usual. */
const KEEP_WHOLE = 24;

/**
 * Sets a short meta line (a date, an address, the copyright) so it breaks where a reader
 * pauses: after a comma or a full stop. Short phrases never split, so "12 December 2026",
 * "Bandar Sri Damansara" and "First edition" always stay together.
 * With `lines`, each sentence also starts a new line ("31 Cafe & Collectibles Official Launch."
 * / "Saturday, 12 December 2026, ..."). Pair it with text-balance so a sentence that needs two
 * lines splits evenly.
 *
 * First each numeral is tied to the word after it with a no-break space (tieCounts, in
 * intro/bindNumerals.ts), so "31 Cafe" never splits inside a longer phrase (the footer's event
 * line and © line).
 * The break points stay the same: tieCounts only changes a space that follows a digit, and a
 * phrase ends only at a space that follows a comma or a full stop.
 *
 * The words are the content's own; only the break opportunities change.
 */
export function Phrases({ text, lines = false }: { text: string; lines?: boolean }) {
  const sentences = tieCounts(text)
    .split(/(?<=\.)\s+/)
    .map((sentence) => sentence.split(/(?<=,)\s+/));

  const phrase = (words: string, key: number, first: boolean) => (
    <Fragment key={key}>
      {first ? null : " "}
      {words.length <= KEEP_WHOLE ? <span className="whitespace-nowrap">{words}</span> : words}
    </Fragment>
  );

  if (!lines) return <>{sentences.flat().map((words, i) => phrase(words, i, i === 0))}</>;

  return (
    <>
      {sentences.map((phrases, i) => (
        <Fragment key={i}>
          {/* The space keeps the text whole when copied; between blocks it collapses */}
          {i > 0 ? " " : null}
          <span className="block">{phrases.map((words, j) => phrase(words, j, j === 0))}</span>
        </Fragment>
      ))}
    </>
  );
}
