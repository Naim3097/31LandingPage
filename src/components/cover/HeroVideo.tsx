"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroMedia } from "@/content/assets";
import { cx } from "@/lib/cx";
import { FILM_PORTRAIT_QUERY } from "./film";

type FilmLabel = { readonly label: string; readonly aria: string };
type FilmLabels = { readonly pause: FilmLabel; readonly play: FilmLabel };

/** off: no film yet (waiting, skipped, blocked or missing): no control. Otherwise the control shows. */
type Status = "off" | "playing" | "paused";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** The visitor's own pause holds for the rest of the tab session (reloads included). */
const PAUSED_KEY = "cover-film-paused";

function readStoredPause() {
  try {
    return window.sessionStorage.getItem(PAUSED_KEY) === "1";
  } catch {
    return false;
  }
}

function storePause(paused: boolean) {
  try {
    if (paused) window.sessionStorage.setItem(PAUSED_KEY, "1");
    else window.sessionStorage.removeItem(PAUSED_KEY);
  } catch {
    /* Storage blocked: the choice still holds for this page view. */
  }
}

/**
 * The hero banner's film. Renders the <video> layer and its text Pause/Play control.
 * - Never competes with the poster: sources attach after `load` plus idle (requestIdleCallback with a
 *   2000ms timeout, or 600ms where it is missing), and the video has no preload and no poster.
 * - Skipped for reduced motion, Save-Data and 2g / slow-2g: the poster stays and no control shows.
 * - The master is chosen once, by FILM_PORTRAIT_QUERY (film.ts), the rule the poster <picture>
 *   uses too, so the film always matches the poster's crop.
 * - Replaces the poster on `playing`; an IntersectionObserver pauses it off-screen.
 * - A visitor's pause sticks: the observer never resumes it, and it holds across reloads in the tab.
 * - Missing files or blocked autoplay (iOS Low Power Mode) leave the poster and no control.
 */
export function HeroVideo({ media, labels }: { media: HeroMedia; labels: FilmLabels }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const resume = useRef<() => void>(() => {});
  const [status, setStatus] = useState<Status>("off");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    const slowNetwork = connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g";
    if (reduceMotion.matches || connection?.saveData || slowNetwork) return;

    const { sources } = window.matchMedia(FILM_PORTRAIT_QUERY).matches ? media.portrait : media.landscape;
    let attached = false;
    let onScreen = true;

    const play = () => {
      if (!attached || userPaused.current || !onScreen) return;
      // Rejects when autoplay is blocked or no source loads: the poster simply stays.
      video.play().catch(() => {});
    };

    const attach = () => {
      if (attached) return;
      attached = true;
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      for (const { src, type } of sources) {
        const source = document.createElement("source");
        source.src = src;
        source.type = type;
        video.append(source);
      }
      video.load();
      play();
    };

    resume.current = () => {
      attach();
      play();
    };

    const start = () => {
      if (readStoredPause()) {
        // Paused earlier in this tab: offer Play, fetch nothing until it is pressed.
        userPaused.current = true;
        setStatus("paused");
        return;
      }
      attach();
    };

    let idleId = 0;
    let timerId = 0;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(start, { timeout: 2000 });
      } else {
        timerId = window.setTimeout(start, 600);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    const onPlaying = () => {
      setShown(true);
      setStatus("playing");
    };
    const onPause = () => setStatus((current) => (current === "off" ? current : "paused"));
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) play();
      else if (attached && !video.paused) video.pause();
    });
    observer.observe(video);

    const onMotionChange = () => {
      if (!reduceMotion.matches) return;
      userPaused.current = true;
      video.pause();
    };
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      window.clearTimeout(timerId);
      observer.disconnect();
      reduceMotion.removeEventListener("change", onMotionChange);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
    };
  }, [media]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (status === "playing") {
      userPaused.current = true;
      storePause(true);
      video.pause();
    } else {
      userPaused.current = false;
      storePause(false);
      resume.current();
    }
  };

  const control = status === "playing" ? labels.pause : labels.play;

  return (
    <>
      <video
        ref={videoRef}
        className={cx("cover-media cover-film", shown && "is-shown")}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        disableRemotePlayback
      />
      {status !== "off" ? (
        <button type="button" className="cover-film-toggle" aria-label={control.aria} onClick={toggle}>
          {control.label}
        </button>
      ) : null}
    </>
  );
}
