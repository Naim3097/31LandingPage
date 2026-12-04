import { Fragment } from "react";

/** A word with a hyphen inside it, e.g. "OP-18" */
const HYPHENATED = /(\S*\w-\w\S*)/;

/**
 * Renders a plain content string unchanged, but keeps hyphenated words on one line, so a
 * narrow column never breaks "OP-18" into "OP-" / "18". The text itself is not altered.
 */
export function KeepTogether({ text }: { text: string }) {
  return (
    <>
      {text.split(HYPHENATED).map((part, i) =>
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
