"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoSource } from "@/content/assets";
import { cx } from "@/lib/cx";
import { PauseIcon, PlayIcon } from "../Icons";

type Status = "off" | "playing" | "paused";

/**
 * Background video for the hero.
 * - Never blocks the page: the poster <picture> paints first, the video is attached once the browser is idle.
 * - Skipped entirely for prefers-reduced-motion and Save-Data users (poster stays).
 * - Picks the portrait or landscape crop once, at load.
 * - Pauses when scrolled out of view; visitors can pause it themselves.
 */
export function HeroVideo({ landscape, portrait }: { landscape: VideoSource[]; portrait: VideoSource[] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [status, setStatus] = useState<Status>("off");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduceMotion.matches || connection?.saveData) return;

    let attached = false;
    let visible = true;
    const sources = window.matchMedia("(orientation: portrait)").matches ? portrait : landscape;

    const tryPlay = () => {
      if (!attached || userPaused.current || !visible) return;
      video.play().catch(() => {
        /* Autoplay blocked (e.g. Low Power Mode): poster stays visible. */
      });
    };

    const attach = () => {
      if (attached) return;
      attached = true;
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      for (const s of sources) {
        const el = document.createElement("source");
        el.src = s.src;
        el.type = s.type;
        video.appendChild(el);
      }
      video.load();
      tryPlay();
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const idleId = hasIdle ? window.requestIdleCallback(attach, { timeout: 1500 }) : window.setTimeout(attach, 600);

    const onPlaying = () => setStatus("playing");
    const onPause = () => setStatus((s) => (s === "off" ? "off" : "paused"));
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) tryPlay();
        else if (attached) video.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(video);

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        userPaused.current = true;
        video.pause();
      }
    };
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      if (hasIdle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      observer.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
    };
  }, [landscape, portrait]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        className={cx(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          status === "off" ? "opacity-0" : "opacity-100",
        )}
      />
      {status !== "off" ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={status === "playing" ? "Pause background video" : "Play background video"}
          className="absolute top-[calc(var(--header-h)+12px)] right-4 z-20 grid size-9 place-items-center rounded-full bg-ink-950/55 text-white/80 ring-1 ring-white/20 backdrop-blur transition hover:text-white md:top-auto md:right-6 md:bottom-6"
        >
          {status === "playing" ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
        </button>
      ) : null}
    </>
  );
}
