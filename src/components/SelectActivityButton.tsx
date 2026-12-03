"use client";

import { requestActivitySelection } from "@/lib/rsvp/selection";

/** Ticks the activity in the RSVP form and jumps there. */
export function SelectActivityButton({ id, title }: { id: string; title: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        requestActivitySelection(id);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("rsvp-form-anchor")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }}
      className="btn btn-secondary w-full"
      aria-label={`Pre-register for ${title} in the RSVP form`}
    >
      Pre-register
    </button>
  );
}
