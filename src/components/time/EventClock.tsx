"use client";

import { useSyncExternalStore } from "react";
import { clock, type ClockVariant } from "@/content/cover";
import { event } from "@/content/event";
import { cx } from "@/lib/cx";
import { daysToLaunch, phaseAt } from "@/lib/time";

const MINUTE = 60_000;

// Minute ticks. The snapshot is the current minute, so React re-renders at most once a minute.
const subscribe = (onTick: () => void) => {
  const id = window.setInterval(onTick, MINUTE);
  return () => window.clearInterval(id);
};
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
// 0 = "render the server default": used on the server and during hydration, so they match.
const getServerSnapshot = () => 0;

// After the launch (event.launchOver) the server renders the after lines, so no-JS visitors and
// crawlers read them too
const serverDefault: Record<ClockVariant, string> = {
  cover: event.launchOver ? clock.cover.after : clock.cover.before,
  event: event.launchOver ? clock.event.after : clock.event.serverDefault,
};

/** The live line for a given minute, in Malaysia time. */
function liveText(variant: ClockVariant, minute: number): string {
  const ms = minute * MINUTE;
  const phase = phaseAt(ms);
  if (variant === "cover") return clock.cover[phase];
  if (phase !== "before") return clock.event[phase];
  const days = daysToLaunch(ms);
  return days <= 1 ? clock.event.tomorrow : clock.event.days.replace("{n}", String(days));
}

/**
 * Time-aware text in Malaysia time (Asia/Kuala_Lumpur), extending the old DaysToGo pattern.
 * - variant "cover": the hero's meta line (before / today / open / after).
 * - variant "event": the Find us panel's standfirst ("Doors open in {n} days.", tomorrow, today, open, after).
 * The server and the hydration pass render the server default; the live text follows right after
 * hydration and then updates on minute ticks. An invisible copy of the server default (a ::after
 * from data-reserve, so it is neither read out nor in the page text) shares the same grid cell,
 * so the box never shrinks when the text changes (no layout shift).
 *
 * Renders <span class="clock"> (display: grid). Put it inside the element that sets the type:
 *   <p className="type-small text-white"><EventClock variant="cover" /></p>
 */
export function EventClock({ variant, className }: { variant: ClockVariant; className?: string }) {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const fallback = serverDefault[variant];
  const text = minute ? liveText(variant, minute) : fallback;
  return (
    <span className={cx("clock", className)} data-reserve={fallback}>
      <span>{text}</span>
    </span>
  );
}
