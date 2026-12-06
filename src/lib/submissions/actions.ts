"use server";

import { saveSubmission } from "./store";
import { handleGuess, handleRsvp } from "./submit";
import type { GuessState, RsvpState } from "./types";

/**
 * The two Server Actions, shaped for React 19 useActionState:
 *
 *   const [state, formAction, pending] = useActionState(submitRsvp, idleRsvpState);
 *   <form action={formAction}> … </form>
 *
 * The server validates again (authoritative), checks the honeypot and the submission window
 * (server clock, at request time), then saves to the Google Sheet (or the dev store on
 * localhost without the env). Expected failures come back as a state, never as a throw.
 * See src/lib/submissions/types.ts (FormState) for every status.
 */

export async function submitRsvp(_previous: RsvpState, formData: FormData): Promise<RsvpState> {
  return handleRsvp(formData, { now: Date.now(), save: saveSubmission });
}

export async function submitGuess(_previous: GuessState, formData: FormData): Promise<GuessState> {
  return handleGuess(formData, { now: Date.now(), save: saveSubmission });
}
