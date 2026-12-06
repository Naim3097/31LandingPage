import "server-only";
import { guessForm, rsvpForm } from "@/content/forms";
import type {
  Contact,
  FormState,
  FormValues,
  GuessField,
  GuessState,
  GuessSubmission,
  RsvpField,
  RsvpState,
  RsvpSubmission,
  StoreOutcome,
  Submission,
  SubmissionKind,
} from "./types";
import {
  contactOf,
  firstNameOf,
  honeypotFilled,
  isSubmissionId,
  newSubmissionId,
  readGuessForm,
  readRsvpForm,
  validateGuess,
  validateRsvp,
  type Validation,
} from "./validate";
import { isOpen } from "./windows";

/**
 * What the Server Actions do, with the clock and the store passed in (actions.ts passes
 * Date.now() and the real store; tests pass their own). Not an action itself, so nothing here
 * is reachable from the browser except through actions.ts.
 *
 * Order: window closed → `closed`; invalid → `invalid` (values kept); honeypot filled →
 * pretend `ok`, store nothing; then the store: created / replayed → `ok`, duplicate →
 * `duplicate`, any failure → `error` (values kept, same submissionId for the retry).
 * Expected failures never throw.
 */

export type SubmitDeps = {
  /** Epoch ms used for the window check */
  now: number;
  save: (submission: Submission) => Promise<StoreOutcome>;
};

type Spec<F extends string, D extends Contact> = {
  kind: SubmissionKind;
  read: (formData: FormData) => FormValues<F>;
  validate: (values: FormValues<F>) => Validation<F, D>;
  toSubmission: (data: D, submissionId: string) => Submission;
  errorMessage: string;
};

const rsvpSpec: Spec<RsvpField, Omit<RsvpSubmission, "kind" | "submissionId">> = {
  kind: "rsvp",
  read: readRsvpForm,
  validate: validateRsvp,
  toSubmission: (data, submissionId) => ({ kind: "rsvp", submissionId, ...data }),
  errorMessage: rsvpForm.error,
};

const guessSpec: Spec<GuessField, Omit<GuessSubmission, "kind" | "submissionId">> = {
  kind: "guess",
  read: readGuessForm,
  validate: validateGuess,
  toSubmission: (data, submissionId) => ({ kind: "guess", submissionId, ...data }),
  errorMessage: guessForm.error,
};

export function handleRsvp(formData: FormData, deps: SubmitDeps): Promise<RsvpState> {
  return handle(rsvpSpec, formData, deps);
}

export function handleGuess(formData: FormData, deps: SubmitDeps): Promise<GuessState> {
  return handle(guessSpec, formData, deps);
}

async function handle<F extends string, D extends Contact>(
  spec: Spec<F, D>,
  formData: FormData,
  deps: SubmitDeps,
): Promise<FormState<F>> {
  const { kind } = spec;
  if (!isOpen(kind, deps.now)) {
    log(kind, "-", "closed");
    return { status: "closed" };
  }
  if (!(formData instanceof FormData)) {
    log(kind, "-", "not a form post");
    return { status: "error", message: spec.errorMessage, values: emptyValues(spec) };
  }

  const typed = spec.read(formData);
  // No id (no JS yet, or an odd client): make one, and send it back for the retry
  const submissionId = isSubmissionId(typed.submissionId) ? typed.submissionId.toLowerCase() : newSubmissionId();
  const values: FormValues<F> = { ...typed, submissionId };

  const checked = spec.validate(values);
  if (!checked.ok) {
    log(kind, submissionId, "invalid");
    return { status: "invalid", errors: checked.errors, values };
  }

  const firstName = firstNameOf(checked.data.name);
  const contact = contactOf(checked.data);

  if (honeypotFilled(formData)) {
    log(kind, submissionId, "honeypot");
    return { status: "ok", firstName, contact };
  }

  let outcome: StoreOutcome;
  try {
    outcome = await deps.save(spec.toSubmission(checked.data, submissionId));
  } catch (error) {
    // Name and code only: messages can carry paths or data
    const name = error instanceof Error ? error.name : typeof error;
    const code = typeof error === "object" && error && "code" in error ? ` ${String(error.code)}` : "";
    console.error(`[submissions] ${kind} ${submissionId}: store threw ${name}${code}`);
    outcome = { ok: false, reason: "server" };
  }

  log(kind, submissionId, outcome.ok ? outcome.result : `failed (${outcome.reason})`);
  if (!outcome.ok) return { status: "error", message: spec.errorMessage, values };
  if (outcome.result === "duplicate") return { status: "duplicate", firstName, contact };
  return { status: "ok", firstName, contact };
}

function emptyValues<F extends string, D extends Contact>(spec: Spec<F, D>): FormValues<F> {
  return spec.read(new FormData());
}

function log(kind: SubmissionKind, submissionId: string, result: string) {
  console.info(`[submissions] ${kind} ${submissionId} ${result}`);
}
