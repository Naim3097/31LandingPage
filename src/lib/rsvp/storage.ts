import type { Registration } from "./types";

/**
 * Keeps the visitor's passes on their own device so they can reopen them later
 * without downloading anything (e.g. one phone registering a group of friends).
 * Stores only what the pass displays — no phone number or email.
 */
const PASSES_KEY = "31cc-launch-passes-v1";
const CHANGE_EVENT = "31cc:passes-change";

export function readPassesRaw(): string | null {
  try {
    return localStorage.getItem(PASSES_KEY);
  } catch {
    return null;
  }
}

export function parsePasses(raw: string | null): Registration[] {
  if (!raw) return [];
  try {
    const list = JSON.parse(raw) as Registration[];
    return Array.isArray(list)
      ? list.filter((r) => typeof r?.registrationId === "string" && typeof r?.qrPayload === "string")
      : [];
  } catch {
    return [];
  }
}

export function savePass(registration: Registration) {
  const list = parsePasses(readPassesRaw()).filter((r) => r.registrationId !== registration.registrationId);
  list.unshift(registration);
  try {
    localStorage.setItem(PASSES_KEY, JSON.stringify(list.slice(0, 10)));
  } catch {
    // Private mode / storage full: the on-screen pass still works.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribePasses(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === PASSES_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}
