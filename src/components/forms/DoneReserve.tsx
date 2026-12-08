import { cx } from "@/lib/cx";
import type { SubmissionKind } from "@/lib/submissions/types";

const NBSP = " ";

/**
 * An invisible skeleton of the confirmation (DonePanel), with the panel's own classes, so it takes
 * the panel's height. Its line holds the confirmation's own line (`line`, the ok one), so it wraps
 * where the real one does on a phone; the title is a single line. The server HTML carries it next
 * to the form; it shows (invisible) only when the head script found this device's earlier RSVP or
 * guess (html[data-rsvp="done"], html[data-guess="done"]; styles/phase.css). The returning visitor
 * then sees an empty box of the right size, never the form, until the real confirmation replaces
 * both right after hydration.
 * Its cross-link line follows the real one: gone when the device remembers both (phase.css), gone
 * once guesses close at midnight going into 12 December (.until-guess-close: both cross-links
 * show only while guesses are open), and left out when the other form is not taking entries
 * (more=false: the RSVP's link to a guess form still waiting for its picture). The guess's reset
 * button goes at that midnight too: "Enter for someone else" shows only while guesses are open.
 */
export function DoneReserve({ kind, line, more = true }: { kind: SubmissionKind; line: string; more?: boolean }) {
  return (
    <div className="form-reserve" aria-hidden="true" inert>
      <p className="done-title type-h3">{NBSP}</p>
      <p className="done-line type-body">{line}</p>
      {more ? <p className="done-more type-body until-guess-close">{NBSP}</p> : null}
      <div className={cx("done-reset", kind === "guess" && "until-guess-close")}>
        <span className="btn btn-text">{NBSP}</span>
      </div>
    </div>
  );
}
