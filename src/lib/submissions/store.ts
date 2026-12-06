import "server-only";
import { sendToSheet } from "./sheets";
import type { StoreOutcome, Submission } from "./types";

/**
 * Where submissions go, decided per request from the environment (server only, never NEXT_PUBLIC_):
 * - SHEETS_WEBHOOK_URL and SHEETS_WEBHOOK_SECRET set: the Google Sheet (localhost, preview and
 *   production alike).
 * - SHEETS_WEBHOOK_URL not set, not production (next dev): web/.data/submissions.json.
 * - Otherwise: nothing is saved, the visitor gets the retry message and the server log names the
 *   missing variable.
 */
export async function saveSubmission(submission: Submission): Promise<StoreOutcome> {
  const url = process.env.SHEETS_WEBHOOK_URL?.trim();
  const secret = process.env.SHEETS_WEBHOOK_SECRET?.trim();

  if (url && secret) return sendToSheet(submission, { url, secret });

  if (!url && process.env.NODE_ENV !== "production") {
    // Loaded only in development; production builds drop this branch
    const { saveToDevStore } = await import("./dev-store");
    return saveToDevStore(submission);
  }

  const missing = url ? "SHEETS_WEBHOOK_SECRET" : "SHEETS_WEBHOOK_URL";
  console.error(
    `[submissions] ${missing} is not set, so ${submission.kind} ${submission.submissionId} was not saved. ` +
      "Set SHEETS_WEBHOOK_URL and SHEETS_WEBHOOK_SECRET (Vercel: Production and Preview; locally: web/.env.local) and redeploy.",
  );
  return { ok: false, reason: "config" };
}
