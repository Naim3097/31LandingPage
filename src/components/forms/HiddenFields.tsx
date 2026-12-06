import { formsShared } from "@/content/forms";
import type { SubmissionKind } from "@/lib/submissions/types";
import { HONEYPOT_FIELD, SUBMISSION_ID_FIELD } from "@/lib/submissions/validate";

/**
 * The two fields people never see:
 * - the honeypot (`website`): off-screen, aria-hidden, out of the tab order. Bots fill it; the
 *   server then pretends all went well and stores nothing.
 * - the submission ID: empty on a fresh fill (the browser action makes one), then the echoed one,
 *   so a retry of the same fill is recognised and never adds a second row. Never rendered with a
 *   fixed value on the server: the page is prerendered and every visitor would share it.
 */
export function HiddenFields({ kind, submissionId }: { kind: SubmissionKind; submissionId: string }) {
  return (
    <>
      <div className="form-trap" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>{formsShared.trap}</label>
        <input id={`${kind}-website`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name={SUBMISSION_ID_FIELD} defaultValue={submissionId} />
    </>
  );
}
