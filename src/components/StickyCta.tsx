"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";
import { usePasses } from "@/lib/rsvp/usePasses";

/** Mobile-only RSVP button: appears after the hero, hides while the RSVP section is on screen. */
export function StickyCta() {
  const [show, setShow] = useState(false);
  const passes = usePasses();

  useEffect(() => {
    const hero = document.getElementById("top");
    const rsvp = document.getElementById("rsvp");
    if (!hero || !rsvp) return;
    let heroVisible = true;
    let rsvpVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === hero) heroVisible = e.isIntersecting;
          if (e.target === rsvp) rsvpVisible = e.isIntersecting;
        }
        setShow(!heroVisible && !rsvpVisible);
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(hero);
    observer.observe(rsvp);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      className={cx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-950/90 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] backdrop-blur-md transition-transform duration-300 ease-out md:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <a href="#rsvp" className="btn btn-primary w-full">
        {passes.length ? "View my pass" : "RSVP for launch day"}
      </a>
    </div>
  );
}
