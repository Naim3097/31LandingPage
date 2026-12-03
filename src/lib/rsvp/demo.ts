/**
 * DEMO ADAPTER — front-end only, no server.
 *
 * Mimics the real RSVP API so the full journey (form → confirmation → QR → pass)
 * can be reviewed before the backend exists. Data lives in this browser's
 * localStorage only. Replace by setting NEXT_PUBLIC_RSVP_MODE=live once the
 * /api endpoints are implemented (see README).
 */
import { event } from "@/content/event";
import { selectableActivities } from "@/content/activities";
import type { ActivityAvailability, RsvpInput, SubmitResult } from "./types";
import { cleanInput, validateRsvp } from "./validation";

const DB_KEY = "31cc-demo-db-v1";

type DemoDb = { counter: number; phones: Record<string, string> };

function readDb(): DemoDb {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw) as DemoDb;
  } catch {
    /* ignore */
  }
  return { counter: 0, phones: {} };
}

function writeDb(db: DemoDb) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch {
    /* ignore */
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function randomToken(bytes = 12) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function demoAvailability(): Promise<ActivityAvailability[]> {
  await wait(150);
  // No capacities are confirmed yet, so every activity is open with no cap.
  return selectableActivities.map((a) => ({ id: a.id, status: "open", capacity: null, remaining: null }));
}

export async function demoSubmit(raw: RsvpInput): Promise<SubmitResult> {
  await wait(650);
  const fieldErrors = validateRsvp(raw);
  if (Object.keys(fieldErrors).length) return { ok: false, error: "VALIDATION", fieldErrors };

  const input = cleanInput(raw);
  if (input.company) {
    // Honeypot filled: pretend success without storing anything.
    return { ok: false, error: "SERVER", message: "Something went wrong. Please try again." };
  }

  const db = readDb();
  if (db.phones[input.phone]) {
    return {
      ok: false,
      error: "DUPLICATE",
      message: "This contact number is already registered.",
    };
  }

  db.counter += 1;
  const registrationId = `${event.registrationIdPrefix}${String(db.counter).padStart(4, "0")}`;
  db.phones[input.phone] = registrationId;
  writeDb(db);

  return {
    ok: true,
    registration: {
      registrationId,
      qrPayload: `31CC1:${registrationId}:${randomToken()}`,
      fullName: input.fullName,
      activityIds: input.activityIds,
      luckyDrawEligible: true,
      createdAt: new Date().toISOString(),
      emailSent: false,
    },
  };
}
