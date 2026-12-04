"use client";

import { useEffect } from "react";
import { PHASE_BOUNDARIES, phaseAt } from "@/lib/time";

/** The width at which the phone menu gives way to the desktop nav (Tailwind's lg). */
const DESKTOP = "(min-width: 1024px)";

/**
 * The page's runtime island. Mount it once, last inside <main>. It renders nothing and only runs
 * after hydration, so React never sees the attributes it writes. No libraries, no scroll
 * listeners, no animation: the page has no scroll motion, as on 31collectibles.com.
 *
 * 1. Phase: keeps <html data-phase> current across the launch-day boundaries (the head script
 *    sets it before first paint).
 * 2. Menu: the phone menu is a native popover (`<div id="menu" popover>` opened by
 *    `<button popoverTarget="menu">`), so opening, closing, Escape, clicking outside and focus
 *    return are the browser's own. This adds what the browser does not do:
 *    - an in-page link (#offers) inside an open popover closes it, scrolls to the section
 *      (under the fixed header) and moves focus to the section's heading;
 *    - keyboard focus leaving an open popover (Tab past its last item) closes it, unless focus
 *      goes back to the button that opens it, so focus never lands on something under the panel;
 *    - any open popover closes when the layout reaches 1024px, where the desktop nav shows.
 */
export function MotionDirector() {
  useEffect(() => {
    const doc = document;
    const html = doc.documentElement;
    const cleanups: Array<() => void> = [];

    // 1. Phase
    let phaseTimer = 0;
    const setPhase = () => {
      const now = Date.now();
      html.setAttribute("data-phase", phaseAt(now));
      const next = PHASE_BOUNDARIES.find((t) => t > now);
      if (next) phaseTimer = window.setTimeout(setPhase, Math.min(next - now + 1000, 2147483647));
    };
    setPhase();
    cleanups.push(() => window.clearTimeout(phaseTimer));

    // 2. Menu: in-page links inside a popover
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("a[href^='#']");
      const host = link?.closest<HTMLElement>("[popover]");
      if (!link || !host || link.hash.length < 2) return;
      const section = doc.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!section) return;
      event.preventDefault();
      close(host);
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      section.scrollIntoView({ block: "start" });
      const heading = section.matches("h1, h2, h3") ? section : section.querySelector<HTMLElement>("h1, h2");
      const focusTarget = heading ?? section;
      if (!focusTarget.hasAttribute("tabindex")) focusTarget.setAttribute("tabindex", "-1");
      focusTarget.focus({ preventScroll: true });
    };
    doc.addEventListener("click", onClick);
    cleanups.push(() => doc.removeEventListener("click", onClick));

    // 2. Menu: focus moving out of an open popover closes it (its invoker excepted). With no
    // next element (the window lost focus, or a click on plain text) it stays open: the
    // browser's light dismiss already handles clicks outside.
    const onFocusOut = (event: FocusEvent) => {
      const host = event.target instanceof Element ? event.target.closest<HTMLElement>("[popover]") : null;
      const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
      if (!host || !next || host.contains(next)) return;
      if (next.closest(`[popovertarget="${host.id}"]`)) return;
      close(host);
    };
    doc.addEventListener("focusout", onFocusOut);
    cleanups.push(() => doc.removeEventListener("focusout", onFocusOut));

    // 2. Menu: close on reaching the desktop layout
    const wide = window.matchMedia(DESKTOP);
    const onWide = () => {
      if (wide.matches) doc.querySelectorAll<HTMLElement>("[popover]").forEach(close);
    };
    wide.addEventListener("change", onWide);
    cleanups.push(() => wide.removeEventListener("change", onWide));

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}

/** Closes a popover; a no-op when it is already closed. */
function close(host: HTMLElement) {
  try {
    host.hidePopover();
  } catch {
    // Already hidden (older engines throw instead of ignoring it)
  }
}
