import { useSyncExternalStore } from "react";
import { DEVICE_STORAGE_KEY } from "./storage-key";
import type { Contact, SubmissionKind } from "./types";

/**
 * "Remember on this device": whether this browser already RSVP'd or guessed (to show the
 * confirmation again on return) and the visitor's name, mobile and email (to prefill the other
 * form). One localStorage entry. Client only: use it from "use client" components.
 *
 * Read it with useDeviceMemory() (useSyncExternalStore): the server and the hydration pass see
 * the empty memory, the stored one follows right after, so there is no hydration mismatch and
 * no setState in an effect. Writes notify every subscriber in this tab, and other tabs through
 * the storage event. If localStorage is unavailable (blocked, private mode quota) the memory
 * lives for the page's lifetime only.
 */

/** The localStorage key (storage-key.ts, React-free so the head script can read it too) */
export { DEVICE_STORAGE_KEY };

export type DeviceEntry = { firstName: string; status: "ok" | "duplicate"; at: number };
export type DeviceMemory = {
  /** Name, mobile (E.164) and email from the last successful submission on this device */
  contact: Contact | null;
  rsvp: DeviceEntry | null;
  guess: DeviceEntry | null;
};

const EMPTY: DeviceMemory = { contact: null, rsvp: null, guess: null };

const listeners = new Set<() => void>();
// Used when localStorage throws (blocked storage, quota): the memory then lasts for this page only
let storageWorks = true;
let fallbackRaw: string | null = null;
let cachedRaw: string | null | undefined;
let cached: DeviceMemory = EMPTY;

function readRaw(): string | null {
  if (!storageWorks) return fallbackRaw;
  try {
    return window.localStorage.getItem(DEVICE_STORAGE_KEY);
  } catch {
    storageWorks = false;
    return fallbackRaw;
  }
}

function writeRaw(raw: string | null) {
  fallbackRaw = raw;
  if (storageWorks) {
    try {
      if (raw === null) window.localStorage.removeItem(DEVICE_STORAGE_KEY);
      else window.localStorage.setItem(DEVICE_STORAGE_KEY, raw);
    } catch {
      storageWorks = false;
    }
  }
  listeners.forEach((listener) => listener());
}

const isString = (value: unknown): value is string => typeof value === "string";

function parseContact(value: unknown): Contact | null {
  if (typeof value !== "object" || value === null) return null;
  const { name, phone, email } = value as Record<string, unknown>;
  return isString(name) && isString(phone) && isString(email) ? { name, phone, email } : null;
}

function parseEntry(value: unknown): DeviceEntry | null {
  if (typeof value !== "object" || value === null) return null;
  const { firstName, status, at } = value as Record<string, unknown>;
  if (!isString(firstName) || (status !== "ok" && status !== "duplicate")) return null;
  return { firstName, status, at: typeof at === "number" ? at : 0 };
}

function parse(raw: string | null): DeviceMemory {
  if (!raw) return EMPTY;
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    return { contact: parseContact(data.contact), rsvp: parseEntry(data.rsvp), guess: parseEntry(data.guess) };
  } catch {
    return EMPTY;
  }
}

/** useSyncExternalStore: the current memory (the same object until the stored value changes) */
export function getDeviceSnapshot(): DeviceMemory {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw);
  }
  return cached;
}

/** useSyncExternalStore: the server and the hydration pass see nothing remembered */
export function getDeviceServerSnapshot(): DeviceMemory {
  return EMPTY;
}

/** useSyncExternalStore: changes in this tab and in other tabs */
export function subscribeDevice(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === DEVICE_STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** The remembered state, in a client component */
export function useDeviceMemory(): DeviceMemory {
  return useSyncExternalStore(subscribeDevice, getDeviceSnapshot, getDeviceServerSnapshot);
}

function update(change: (memory: DeviceMemory) => DeviceMemory) {
  const next = change(getDeviceSnapshot());
  const empty = !next.contact && !next.rsvp && !next.guess;
  writeRaw(empty ? null : JSON.stringify(next));
}

/**
 * After an `ok` or `duplicate` state: remember that this device has done `kind`, and the
 * visitor's details for prefilling. Call it from the action wrapper or an event handler, not
 * during render.
 */
export function rememberSubmission(
  kind: SubmissionKind,
  state: { status: "ok" | "duplicate"; firstName: string; contact: Contact },
) {
  const entry: DeviceEntry = { firstName: state.firstName, status: state.status, at: Date.now() };
  update((memory) => ({ ...memory, contact: state.contact, [kind]: entry }));
}

/** "Enter for someone else": forget that this device has done `kind` (the contact stays unless `withContact`) */
export function forgetSubmission(kind: SubmissionKind, options: { withContact?: boolean } = {}) {
  update((memory) => ({ ...memory, [kind]: null, contact: options.withContact ? null : memory.contact }));
}

/** Forget everything this device remembers */
export function forgetDevice() {
  writeRaw(null);
}
