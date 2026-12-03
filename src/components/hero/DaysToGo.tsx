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

/** Today's date in Malaysia as YYYY-MM-DD, whatever the visitor's own time zone. */
const malaysiaDate = (ms: number) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuala_Lumpur", year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);

/** " · 9 days to go" → " · Tomorrow" → " · Today" → nothing once the day has passed. */
export function DaysToGo({ date, separator = " · " }: { date: string; separator?: string }) {
  const nowMinute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!nowMinute) return null;

  const days = Math.round((Date.parse(date) - Date.parse(malaysiaDate(nowMinute * MINUTE))) / DAY);
  let text: string | null = null;
  if (days > 1) text = `${days} days to go`;
  else if (days === 1) text = "Tomorrow";
  else if (days === 0) text = "Today";

  return text ? (
    <>
      {separator}
      {text}
    </>
  ) : null;
}
