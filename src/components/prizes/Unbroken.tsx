import { Fragment } from "react";
import { activityIndex } from "@/content/activities";

/**
 * The names of the four activities with prizes or lots, kept on one line (all five but 'Card
 * battles and casual play', which is never named in a prize line)
 */
const NAMES = activityIndex.filter((activity) => activity.id !== "card-battles").map((activity) => activity.title);
const NAME_PATTERN = new RegExp(`(${NAMES.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);

type UnbrokenProps = {
  text: string;
  /** Break only after this mark (" · " or ", "), keeping every part between marks on one line */
  separator?: string;
};

/**
 * Plain content text with better line breaks; the words themselves are unchanged.
 * - With a separator: each part stays whole and lines break only after a mark, which stays with
 *   the part before it ("Binder Flex 10 ·" / "Sip & Flip: Lucky Cup 3 · Guess the Pokémon 5";
 *   "Level 1, Menara 8trium," / "Bandar Sri Damansara," / "52200 Kuala Lumpur").
 * - Without: activity names never break across lines ("Sip & Flip: Lucky Cup", "Bid Battle").
 */
export function Unbroken({ text, separator }: UnbrokenProps) {
  if (separator && text.includes(separator)) {
    const join = separator.replace(/^ /, " ");
    return (
      <>
        {text.split(separator).map((part, i) => (
          <Fragment key={i}>
            {i > 0 ? join : null}
            <span className="whitespace-nowrap">{part}</span>
          </Fragment>
        ))}
      </>
    );
  }
  return (
    <>
      {text.split(NAME_PATTERN).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
