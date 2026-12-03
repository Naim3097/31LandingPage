"use client";

import { useMemo, useSyncExternalStore } from "react";
import { parsePasses, readPassesRaw, subscribePasses } from "./storage";

/** Passes saved on this device, newest first. Empty during SSR. */
export function usePasses() {
  const raw = useSyncExternalStore(subscribePasses, readPassesRaw, () => null);
  return useMemo(() => parsePasses(raw), [raw]);
}
