"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;
const DAY = 86_400_000;

const subscribe = (onTick: () => void) => {
  const id = window.setInterval(onTick, MINUTE);
  return () => window.clearInterval(id);
};
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
const getServerSnapshot = () => 0;

/** " · 9 days to go" → " · Happening today" → nothing once the day has passed. */
export function DaysToGo({ target, separator = " · " }: { target: string; separator?: string }) {
  const nowMinute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!nowMinute) return null;

  const diff = new Date(target).getTime() - nowMinute * MINUTE;
  let text: string | null = null;
  if (diff > 0) {
    const days = Math.ceil(diff / DAY);
    text = days === 1 ? "1 day to go" : `${days} days to go`;
  } else if (diff > -DAY) {
    text = "Happening today";
  }

  return text ? (
    <>
      {separator}
      {text}
    </>
  ) : null;
}
