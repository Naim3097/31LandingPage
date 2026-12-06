"use client";

import { unstable_isUnrecognizedActionError } from "next/navigation";
import { guessForm, rsvpForm } from "@/content/forms";
import { submitGuess, submitRsvp } from "./actions";
import { rememberSubmission } from "./device";
import type { FormState, GuessField, GuessState, RsvpField, RsvpState, SubmissionKind, FormValues } from "./types";
import {
  isSubmissionId,
  newSubmissionId,
  readGuessForm,
  readRsvpForm,
  SUBMISSION_ID_FIELD,
  validateGuess,
  validateRsvp,
  type Validation,
} from "./validate";

/**
 * The form actions to give useActionState (client components only):
 *
 *   const [state, formAction, pending] = useActionState(sendRsvp, idleRsvpState);
 *
 * Each one, in the browser:
 * 1. gives the fill a submissionId if the hidden field is empty. A retry of the same fill reuses
 *    the one the state echoes back, so a repeat is recognised as the same submission. A retry
 *    after an error with anything changed gets a new one: the first try may have been saved (a
 *    slow sheet), and the sheet must not answer "replayed" for details it never stored;
 * 2. validates with the shared rules and returns `invalid` at once, without a round trip;
 * 3. calls the Server Action (which validates again and decides). It passes an idle state as the
 *    previous one: the server never reads it, and the real one carries the visitor's details;
 * 4. turns a thrown call (offline, a dropped connection) into the `error` state with the values
 *    kept, instead of an error boundary. A page left open across a new deployment (its action
 *    no longer exists on the server) gets its own message, to reload;
 * 5. after `ok` or `duplicate`, remembers it on this device (device.ts) for the return visit and
 *    for prefilling the other form.
 *
 * After `ok` or `duplicate` the confirmation has replaced the form, so a call that still comes
 * (two taps before the page was interactive, which React queues and replays) returns that result
 * instead of sending the same details again.
 */

type ServerAction<F extends string> = (previous: FormState<F>, formData: FormData) => Promise<FormState<F>>;

/** True when any field other than the submission ID differs between two fills */
function changed<F extends string>(a: FormValues<F>, b: FormValues<F>): boolean {
  return (Object.keys(a) as (keyof FormValues<F>)[]).some((key) => key !== SUBMISSION_ID_FIELD && a[key] !== b[key]);
}

export function createClientAction<F extends string>(
  kind: SubmissionKind,
  serverAction: ServerAction<F>,
  read: (formData: FormData) => FormValues<F>,
  validate: (values: FormValues<F>) => Validation<F, unknown>,
  errorMessage: string,
  /** For a page older than the deployment it posts to. Defaults to errorMessage */
  reloadMessage: string = errorMessage,
): ServerAction<F> {
  return async (previous, formData) => {
    if (previous.status === "ok" || previous.status === "duplicate") return previous;
    if (!isSubmissionId(formData.get(SUBMISSION_ID_FIELD))) {
      formData.set(SUBMISSION_ID_FIELD, newSubmissionId());
    } else if (previous.status === "error" && changed(read(formData), previous.values)) {
      formData.set(SUBMISSION_ID_FIELD, newSubmissionId());
    }
    const values = read(formData);
    const checked = validate(values);
    if (!checked.ok) return { status: "invalid", errors: checked.errors, values };
    let state: FormState<F>;
    try {
      state = await serverAction({ status: "idle" }, formData);
    } catch (error) {
      return { status: "error", message: unstable_isUnrecognizedActionError(error) ? reloadMessage : errorMessage, values };
    }
    if (state.status === "ok" || state.status === "duplicate") rememberSubmission(kind, state);
    return state;
  };
}

export const sendRsvp: (previous: RsvpState, formData: FormData) => Promise<RsvpState> = createClientAction<RsvpField>(
  "rsvp",
  submitRsvp,
  readRsvpForm,
  validateRsvp,
  rsvpForm.error,
  rsvpForm.reload,
);

export const sendGuess: (previous: GuessState, formData: FormData) => Promise<GuessState> = createClientAction<GuessField>(
  "guess",
  submitGuess,
  readGuessForm,
  validateGuess,
  guessForm.error,
  guessForm.reload,
);
