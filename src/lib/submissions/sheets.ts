import "server-only";
import type { StoreFailure, StoreOutcome, StoreResult, Submission } from "./types";

/**
 * Sends one submission to the Google Sheet's Apps Script web app (web/apps-script/Code.gs).
 *
 * - POST JSON { secret, kind, submissionId, name, phone, email, people? | answer? }.
 * - Apps Script answers a POST with a 302 to script.googleusercontent.com, where a GET returns
 *   the JSON, so redirects are followed (fetch turns the 302 into a GET, as Google expects).
 * - 10s for the whole exchange. A network failure (no connection, reset) is retried once within
 *   that time: the submissionId makes a repeat harmless (the sheet answers "replayed").
 * - The answer is checked, not trusted: Google can answer 200 with an HTML error page.
 * - Logs never carry personal data: kind, submissionId, result, HTTP status at most.
 */

export const SHEETS_TIMEOUT_MS = 10_000;
// Only retry if at least this much of the 10s is left
const RETRY_MIN_REMAINING_MS = 1_500;

export type SheetsConfig = {
  url: string;
  secret: string;
  timeoutMs?: number;
  /** For tests */
  fetch?: typeof fetch;
};

const RESULTS: ReadonlySet<string> = new Set<StoreResult>(["created", "replayed", "duplicate"]);
const ERRORS: ReadonlySet<string> = new Set<StoreFailure>(["unauthorized", "invalid", "server"]);

/** A failure before any answer arrived */
class Transport extends Error {
  reason: "timeout" | "network";
  constructor(reason: "timeout" | "network") {
    super(reason);
    this.reason = reason;
  }
}

export async function sendToSheet(submission: Submission, config: SheetsConfig): Promise<StoreOutcome> {
  const doFetch = config.fetch ?? fetch;
  const started = Date.now();
  const deadline = started + (config.timeoutMs ?? SHEETS_TIMEOUT_MS);
  const body = JSON.stringify({ secret: config.secret, ...submission });
  const tag = `${submission.kind} ${submission.submissionId}`;

  for (let attempt = 1; ; attempt++) {
    try {
      return await exchange(doFetch, config.url, body, deadline - Date.now(), tag);
    } catch (error) {
      const reason = error instanceof Transport ? error.reason : "network";
      const remaining = deadline - Date.now();
      if (reason === "network" && attempt === 1 && remaining > RETRY_MIN_REMAINING_MS) {
        console.warn(`[submissions] sheet ${tag}: network error, retrying`);
        continue;
      }
      console.error(`[submissions] sheet ${tag}: ${reason} after ${Date.now() - started}ms`);
      return { ok: false, reason };
    }
  }
}

async function exchange(
  doFetch: typeof fetch,
  url: string,
  body: string,
  budgetMs: number,
  tag: string,
): Promise<StoreOutcome> {
  const signal = AbortSignal.timeout(Math.max(1, budgetMs));
  let response: Response;
  let text: string;
  try {
    response = await doFetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      redirect: "follow",
      signal,
    });
    text = await response.text();
  } catch (error) {
    throw new Transport(signal.aborted || isAbort(error) ? "timeout" : "network");
  }

  const type = response.headers.get("content-type") ?? "unknown type";
  if (!response.ok) {
    console.error(`[submissions] sheet ${tag}: HTTP ${response.status} (${type})`);
    return { ok: false, reason: "server" };
  }

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    // Typically Google's HTML page: the script threw, the deployment is not public, or the URL is wrong
    console.error(`[submissions] sheet ${tag}: HTTP ${response.status} but not JSON (${type})`);
    return { ok: false, reason: "bad-response" };
  }

  if (isRecord(json) && json.ok === true && typeof json.result === "string" && RESULTS.has(json.result)) {
    return { ok: true, result: json.result as StoreResult };
  }
  if (isRecord(json) && json.ok === false && typeof json.error === "string" && ERRORS.has(json.error)) {
    console.error(`[submissions] sheet ${tag}: ${json.error}`);
    return { ok: false, reason: json.error as StoreFailure };
  }
  console.error(`[submissions] sheet ${tag}: unexpected JSON`);
  return { ok: false, reason: "bad-response" };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAbort(error: unknown): boolean {
  return error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
}
