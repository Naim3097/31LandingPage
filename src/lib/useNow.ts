import { useSyncExternalStore } from "react";
import { DOORS_OPEN } from "@/lib/time";

/**
 * Clock hooks ("use client" components only), through useSyncExternalStore: the server and the hydration
 * pass always read 0 (or false), so they render the same stable fallback, and the live value
 * follows right after hydration. No setState in effects.
 */

const SECOND = 1000;
const MINUTE = 60_000;

/**
 * Second ticks aligned just after the clock's second boundary (so a tick never lands a few ms
 * early and shows the same second twice). It stops scheduling once doors are open: the countdown
 * is gone from then.
 */
const subscribeSecond = (onTick: () => void) => {
  let id = 0;
  const delay = () => SECOND + 10 - (Date.now() % SECOND);
  const next = () => {
    onTick();
    if (Date.now() < DOORS_OPEN) id = window.setTimeout(next, delay());
  };
  id = window.setTimeout(next, delay());
  return () => window.clearTimeout(id);
};

/**
 * Minute ticks aligned just after the clock's minute boundary (as subscribeSecond), so a window
 * that closes on the minute (submissionWindows.guess, midnight going into 12 December) closes the
 * forms within milliseconds of it, not up to a minute late depending on when the page loaded.
 * The snapshot is the current minute.
 */
const subscribeMinute = (onTick: () => void) => {
  let id = 0;
  const delay = () => MINUTE + 10 - (Date.now() % MINUTE);
  const next = () => {
    onTick();
    id = window.setTimeout(next, delay());
  };
  id = window.setTimeout(next, delay());
  return () => window.clearTimeout(id);
};

const noSubscription = () => () => {};

const currentSecond = () => Math.floor(Date.now() / SECOND);
const currentMinute = () => Math.floor(Date.now() / MINUTE);
const zero = () => 0;

/** The current second since the epoch; 0 on the server and during hydration */
export function useSecond(): number {
  return useSyncExternalStore(subscribeSecond, currentSecond, zero);
}

/** The current minute since the epoch; 0 on the server and during hydration */
export function useMinute(): number {
  return useSyncExternalStore(subscribeMinute, currentMinute, zero);
}

/** false on the server and during hydration, true from the first client render after it */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
}
