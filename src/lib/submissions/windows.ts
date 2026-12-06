import { event } from "@/content/event";
import { submissionWindows } from "@/content/forms";
import type { SubmissionKind } from "./types";

/**
 * When each form closes (src/content/forms.ts `submissionWindows`), as epoch milliseconds.
 * Isomorphic. The Server Actions enforce it with the server clock; a form may also use it with
 * the device clock to show the closed message without a round trip (the server still decides).
 */

const FALLBACK = Date.parse(event.endsAt);

function parseWindow(kind: SubmissionKind): number {
  const ms = Date.parse(submissionWindows[kind]);
  if (Number.isNaN(ms)) {
    console.error(`[submissions] submissionWindows.${kind} in src/content/forms.ts is not a valid date; using event.endsAt.`);
    return FALLBACK;
  }
  return ms;
}

export const CLOSES_AT: Readonly<Record<SubmissionKind, number>> = {
  rsvp: parseWindow("rsvp"),
  guess: parseWindow("guess"),
};

/** True while the form takes submissions at `now` (ms). Always false once event.launchOver is set. */
export function isOpen(kind: SubmissionKind, now: number): boolean {
  if (event.launchOver) return false;
  return now < CLOSES_AT[kind];
}
