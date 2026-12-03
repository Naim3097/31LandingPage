/**
 * RSVP data access used by the landing page.
 *
 *  - "demo" (default): local-only adapter in ./demo.ts — nothing leaves the browser.
 *  - "live": calls the backend endpoints described in README → "Connecting the backend".
 *
 * Switch with NEXT_PUBLIC_RSVP_MODE=live
 */
import type { ActivityAvailability, FieldErrors, Registration, RsvpInput, SubmitResult } from "./types";
import { cleanInput, validateRsvp } from "./validation";

export const RSVP_MODE: "demo" | "live" = process.env.NEXT_PUBLIC_RSVP_MODE === "live" ? "live" : "demo";
export const isDemoMode = RSVP_MODE === "demo";

const API_BASE = process.env.NEXT_PUBLIC_RSVP_API_BASE ?? "/api";
const TIMEOUT_MS = 15000;

async function request(path: string, init?: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json", ...init?.headers },
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAvailability(): Promise<ActivityAvailability[]> {
  if (isDemoMode) {
    const { demoAvailability } = await import("./demo");
    return demoAvailability();
  }
  const res = await request("/activities", { method: "GET", cache: "no-store" });
  if (!res.ok) throw new Error(`Availability request failed (${res.status})`);
  const data = (await res.json()) as { activities: ActivityAvailability[] };
  return data.activities;
}

export async function submitRsvp(raw: RsvpInput, idempotencyKey: string): Promise<SubmitResult> {
  // Client-side check for fast feedback. The backend must validate again.
  const fieldErrors = validateRsvp(raw);
  if (Object.keys(fieldErrors).length) return { ok: false, error: "VALIDATION", fieldErrors };

  if (isDemoMode) {
    const { demoSubmit } = await import("./demo");
    return demoSubmit(raw);
  }

  let res: Response;
  try {
    res = await request("/rsvp", {
      method: "POST",
      headers: { "Idempotency-Key": idempotencyKey },
      body: JSON.stringify(cleanInput(raw)),
    });
  } catch {
    return { ok: false, error: "NETWORK", message: "We couldn't reach the server. Check your connection and try again." };
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await res.json()) as Record<string, unknown>;
  } catch {
    /* non-JSON error page */
  }

  if (res.ok && body.registration) return { ok: true, registration: body.registration as Registration };

  switch (body.error) {
    case "VALIDATION":
      return { ok: false, error: "VALIDATION", fieldErrors: (body.fieldErrors as FieldErrors) ?? {} };
    case "DUPLICATE":
      return { ok: false, error: "DUPLICATE", message: String(body.message ?? "This contact number is already registered.") };
    case "ACTIVITY_FULL":
      return {
        ok: false,
        error: "ACTIVITY_FULL",
        activityIds: (body.activityIds as string[]) ?? [],
        message: String(body.message ?? "Some activities just filled up."),
      };
  }
  if (res.status === 429) return { ok: false, error: "RATE_LIMITED", message: "Too many attempts. Please wait a minute and try again." };
  return { ok: false, error: "SERVER", message: "Something went wrong on our side. Please try again." };
}
