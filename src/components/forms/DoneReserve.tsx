import { cx } from "@/lib/cx";
import type { SubmissionKind } from "@/lib/submissions/types";

const NBSP = " ";

/**
 * An invisible skeleton of the confirmation (DonePanel), with the panel's own classes, so it takes
 * the panel's height. Its line holds the confirmation's own line (`line`, the ok one), so it wraps
 * where the real one does on a phone; the title is a single line. The server HTML carries it next to the form; it shows (invisible) only
 * when the head script found this device's earlier RSVP or guess (html[data-rsvp="done"],
 * html[data-guess="done"]; styles/phase.css). The returning visitor then sees an empty box of the
 * right size, never the form, until the real confirmation replaces both right after hydration.
 * Its cross-link line follows the real one: gone when the device remembers both (phase.css), for
 * the guess gone from 10am (.until-open), and left out when the other form is not taking entries
 * (more=false: the RSVP's link to a guess form still waiting for its picture).
 */
export function DoneReserve({ kind, line, more = true }: { kind: SubmissionKind; line: string; more?: boolean }) {
  return (
    <div className="form-reserve" aria-hidden="true" inert>
      <p className="done-title type-h3">{NBSP}</p>
      <p className="done-line type-body">{line}</p>
      {more ? <p className={cx("done-more type-body", kind === "guess" && "until-open")}>{NBSP}</p> : null}
      <div className="done-reset">
        <span className="btn btn-text">{NBSP}</span>
      </div>
    </div>
  );
}
