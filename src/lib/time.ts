import { event } from "@/content/event";
import { DEVICE_STORAGE_KEY } from "@/lib/submissions/storage-key";

/**
 * Launch timing, as absolute instants. Malaysia (Asia/Kuala_Lumpur) is UTC+8 all year with
 * no daylight saving, so fixed offsets are exact.
 *
 * Phases (also written to <html data-phase> by the head script and kept current by MotionDirector):
 * - before: until 12 Dec 2026 00:00 MYT
 * - today:  12 Dec, 00:00 to 10:00
 * - open:   12 Dec, 10:00 to 22:00
 * - after:  from 12 Dec 22:00
 */
export type Phase = "before" | "today" | "open" | "after";

const HOUR = 3_600_000;
export const DAY = 86_400_000;
const MYT_OFFSET = 8 * HOUR;

/** 12 Dec 2026 00:00 MYT */
export const LAUNCH_DAY_START = Date.parse(`${event.date}T00:00:00+08:00`);
/** 12 Dec 2026 10:00 MYT */
export const DOORS_OPEN = Date.parse(event.startsAt);
/** 12 Dec 2026 22:00 MYT */
export const DOORS_CLOSE = Date.parse(event.endsAt);

/** The phase boundaries in order, for scheduling the next switch */
export const PHASE_BOUNDARIES = [LAUNCH_DAY_START, DOORS_OPEN, DOORS_CLOSE] as const;

export function phaseAt(ms: number): Phase {
  // Set after the launch (content/event.ts): every clock reads "after", whatever the device time
  if (event.launchOver) return "after";
  if (ms < LAUNCH_DAY_START) return "before";
  if (ms < DOORS_OPEN) return "today";
  if (ms < DOORS_CLOSE) return "open";
  return "after";
}

/** Whole Malaysia calendar days from `ms` until launch day: 8 on Fri 4 Dec, 1 on 11 Dec, 0 on the day. */
export function daysToLaunch(ms: number): number {
  const startOfDay = Math.floor((ms + MYT_OFFSET) / DAY) * DAY - MYT_OFFSET;
  return Math.round((LAUNCH_DAY_START - startOfDay) / DAY);
}

export type CountdownParts = { days: number; hours: number; minutes: number; seconds: number };

/**
 * The time left from `ms` until `target` (both absolute instants), in whole seconds split into
 * days (24-hour blocks, not calendar days), hours, minutes and seconds. Zero once it has passed.
 * The Find us countdown (components/time/Countdown.tsx) uses it with DOORS_OPEN, so the visitor's
 * own time zone never matters.
 */
export function partsUntil(target: number, ms: number): CountdownParts {
  let left = Math.max(0, Math.floor((target - ms) / 1000));
  const days = Math.floor(left / 86_400);
  left -= days * 86_400;
  const hours = Math.floor(left / 3_600);
  left -= hours * 3_600;
  const minutes = Math.floor(left / 60);
  return { days, hours, minutes, seconds: left - minutes * 60 };
}

/**
 * Inline <head> script, runs before first paint:
 * - <html data-phase="before|today|open|after"> from the current time, so CSS can swap
 *   time-aware text (.when-*, .until-after, .until-open, .from-open; styles/phase.css) with no
 *   hydration mismatch. Without JS there is no attribute, which reads as "before". Once
 *   event.launchOver is set, the server renders data-phase="after" and the script keeps it.
 * - <html data-rsvp="done"> and <html data-guess="done"> when this device remembers an RSVP or a
 *   guess (lib/submissions/device.ts, one localStorage entry). The forms' server HTML then shows
 *   a reserved, invisible box instead of the form until the confirmation replaces it right after
 *   hydration, so a returning visitor never sees the form flash. Blocked storage is ignored.
 */
const phaseExpression = event.launchOver
  ? `"after"`
  : `t<${LAUNCH_DAY_START}?"before":t<${DOORS_OPEN}?"today":t<${DOORS_CLOSE}?"open":"after"`;

const storageKey = JSON.stringify(DEVICE_STORAGE_KEY);

export const headScript =
  `(function(){var d=document.documentElement,t=Date.now();d.setAttribute("data-phase",${phaseExpression});` +
  `try{var s=JSON.parse(localStorage.getItem(${storageKey})||"null");` +
  `if(s&&s.rsvp)d.setAttribute("data-rsvp","done");if(s&&s.guess)d.setAttribute("data-guess","done")}catch(e){}})();`;
