import type { Ref } from "react";
import { buttonClass } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import type { Rich } from "@/content/types";
import { cx } from "@/lib/cx";
import type { SubmissionKind } from "@/lib/submissions/types";

type DonePanelProps = {
  kind: SubmissionKind;
  /** On the Find us panel (white text); otherwise on white (navy title and reset) */
  dark?: boolean;
  title: string;
  body: string;
  /** A line linking to the other form, while this device has not done it */
  crossLink?: Rich | null;
  /** The "for someone else" text button: only while the form still takes entries */
  again?: string;
  onReset?: () => void;
  titleRef?: Ref<HTMLHeadingElement>;
};

/**
 * The confirmation (and the closed or waiting message) in the form's place: the title (an h3
 * that takes focus after a submit, tabIndex -1), the line under it, the cross-link to the other
 * form and the reset text button. It takes its natural height. The RSVP's confirmation has no
 * calendar button of its own: it sits in the Find us panel, under the panel's "Add to calendar"
 * link. Both forms pass their cross-link only while guesses are open (until midnight going into
 * 12 December, `submissionWindows.guess`); the guess's also carries .until-open, the RSVP's own
 * limit.
 */
export function DonePanel({ kind, dark = false, title, body, crossLink, again, onReset, titleRef }: DonePanelProps) {
  return (
    <div className="form-done">
      <h3 ref={titleRef} tabIndex={-1} className={cx("done-title type-h3", !dark && "text-navy")}>
        {title}
      </h3>
      <p className="done-line type-body">{body}</p>
      {crossLink ? (
        <p className={cx("done-more type-body", kind === "guess" && "until-open")}>
          <RichText value={crossLink} />
        </p>
      ) : null}
      {again && onReset ? (
        <div className="done-reset">
          <button type="button" className={buttonClass({ variant: "text" }, dark ? undefined : "text-navy")} onClick={onReset}>
            {again}
          </button>
        </div>
      ) : null}
    </div>
  );
}
