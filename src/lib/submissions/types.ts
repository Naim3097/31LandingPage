/**
 * Shapes shared by the forms (client), the Server Actions and the stores. Types only.
 */

export type SubmissionKind = "rsvp" | "guess";

/** The visible fields of each form, as named in the FormData */
export type RsvpField = "name" | "phone" | "email" | "people";
export type GuessField = "name" | "phone" | "email" | "answer";

/**
 * What the visitor typed, as raw strings, plus the submissionId to reuse on a retry.
 * Echoed back on `invalid` and `error` so the form keeps every value.
 */
export type FormValues<F extends string> = Record<F, string> & { submissionId: string };
export type RsvpValues = FormValues<RsvpField>;
export type GuessValues = FormValues<GuessField>;

/** One message per field that needs a fix (from src/content/forms.ts) */
export type FieldErrors<F extends string> = Partial<Record<F, string>>;

/** The visitor's details as saved (normalised), returned on ok / duplicate so the device can remember them */
export type Contact = { name: string; phone: string; email: string };

/**
 * The state a form's useActionState holds. Start with `{ status: "idle" }`.
 * - invalid:   field errors, and the values to keep in the fields
 * - ok:        saved (or the same submission was already saved: a retry). Show the confirmation
 * - duplicate: this mobile or email already has an entry. RSVP: show it as a confirmation.
 *              Guess: "you’ve already entered", the first entry stands
 * - closed:    the window has passed (forms.ts submissionWindows)
 * - error:     network, backend or configuration failure. Show `message`, keep `values`, allow a retry
 *              with the same values.submissionId
 */
export type FormState<F extends string> =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors<F>; values: FormValues<F> }
  | { status: "ok"; firstName: string; contact: Contact }
  | { status: "duplicate"; firstName: string; contact: Contact }
  | { status: "closed" }
  | { status: "error"; message: string; values: FormValues<F> };

export type RsvpState = FormState<RsvpField>;
export type GuessState = FormState<GuessField>;
export type FormStatus = FormState<string>["status"];

/** A validated, normalised submission, as sent to the Google Sheet (plus the secret) or the dev store */
export type RsvpSubmission = {
  kind: "rsvp";
  submissionId: string;
  name: string;
  /** E.164, e.g. +60123456789 */
  phone: string;
  /** Lower-case */
  email: string;
  /** 1 to 6, including the visitor */
  people: number;
};
export type GuessSubmission = {
  kind: "guess";
  submissionId: string;
  name: string;
  phone: string;
  email: string;
  /** Up to 60 characters, as typed (cleaned) */
  answer: string;
};
export type Submission = RsvpSubmission | GuessSubmission;

/** What a store did with a submission */
export type StoreResult = "created" | "replayed" | "duplicate";
/** Why a store could not save it */
export type StoreFailure =
  | "config" // the env variables are missing (production)
  | "unauthorized" // the sheet rejected the secret
  | "invalid" // the sheet rejected the data
  | "server" // the sheet or the dev store failed, or an HTTP error
  | "timeout" // no answer within 10s
  | "network" // could not reach the sheet
  | "bad-response"; // an answer that is not the sheet's JSON (e.g. Google's HTML error page)
export type StoreOutcome = { ok: true; result: StoreResult } | { ok: false; reason: StoreFailure };
