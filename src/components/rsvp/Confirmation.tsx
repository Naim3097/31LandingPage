"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { activityTitle } from "@/content/activities";
import { event } from "@/content/event";
import { isDemoMode } from "@/lib/rsvp/api";
import { downloadBlob, downloadIcs, renderPassPng } from "@/lib/rsvp/pass-files";
import type { Registration } from "@/lib/rsvp/types";
import { QrCode } from "./QrCode";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.8125rem] font-semibold text-ink-600/60">{label}</dt>
      <dd className="mt-0.5 text-[0.9375rem] font-semibold text-ink-950">{children}</dd>
    </div>
  );
}

export function Confirmation({
  registration,
  passes,
  onSwitch,
  onRegisterAnother,
  focusOnMount,
}: {
  registration: Registration;
  passes: Registration[];
  onSwitch: (id: string) => void;
  onRegisterAnother: () => void;
  focusOnMount: boolean;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus({ preventScroll: true });
  }, [focusOnMount, registration.registrationId]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const notify = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const savePassImage = async () => {
    setBusy(true);
    try {
      const blob = await renderPassPng(registration);
      const filename = `31-launch-day-pass-${registration.registrationId}.png`;
      const file = new File([blob], filename, { type: "image/png" });
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (isTouch && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: "31 Launch Day pass" });
        } catch {
          /* share sheet dismissed */
        }
      } else {
        downloadBlob(blob, filename);
        notify("Pass saved to your downloads");
      }
    } catch {
      notify("Couldn't create the image here. A screenshot works just as well.");
    } finally {
      setBusy(false);
    }
  };

  const shareEvent = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    const text = `I'm going to ${event.name} on ${event.dateDisplay}. RSVP here:`;
    if (navigator.share) {
      try {
        await navigator.share({ title: event.name, text, url });
      } catch {
        /* dismissed */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      notify("Link copied. Send it to your friends.");
    } catch {
      notify(url);
    }
  };

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(registration.registrationId);
      notify("Registration ID copied");
    } catch {
      /* clipboard blocked; the ID is visible on screen */
    }
  };

  const acts = registration.activityIds;

  return (
    <div>
      <div className="card overflow-hidden" role="region" aria-labelledby="pass-title">
        <div className="px-5 pt-6 pb-6 sm:px-8 sm:pt-8">
          <p className="text-[0.9375rem] font-semibold text-emerald-300">RSVP confirmed</p>
          <h3
            id="pass-title"
            ref={headingRef}
            tabIndex={-1}
            className="mt-2 font-display text-[2rem] leading-none font-extrabold uppercase outline-none [font-stretch:104%] sm:text-[2.5rem]"
          >
            You&apos;re officially on the list!
          </h3>
          <p className="mt-4 type-small">
            Your RSVP automatically qualifies you for our lucky draw. Keep your registration ID or QR code handy for verification during the event.
          </p>
        </div>

        <div className="mx-5 rounded-xl bg-white sm:mx-8">
          <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-6">
            <div className="mx-auto w-[min(14rem,62vw)] sm:w-44">
              <QrCode value={registration.qrPayload} label={`QR code for registration ${registration.registrationId}`} className="aspect-square w-full" />
              <p className="mt-2 text-center text-[0.8125rem] font-medium text-ink-600/60">Scan at check-in</p>
            </div>
            <dl className="min-w-0 space-y-3.5">
              <Row label="Registration ID">
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="type-figure text-[1.75rem] text-ink-950 sm:text-[2rem]">{registration.registrationId}</span>
                  <button
                    type="button"
                    onClick={copyId}
                    className="rounded-md border border-ink-950/15 px-2.5 py-1 text-[0.8125rem] font-semibold text-ink-700 transition-colors hover:bg-ink-950/5"
                  >
                    Copy
                  </button>
                </span>
              </Row>
              <Row label="Name">
                <span className="break-words">{registration.fullName}</span>
              </Row>
              <Row label="Event">
                {event.name}
                <span className="block font-medium text-ink-600/80">
                  {event.dateLong}
                  {event.hours ? `, ${event.hours}` : ""}
                </span>
                <span className="block font-medium text-ink-600/80">{event.venue.short}</span>
              </Row>
              <Row label="Activities">{acts.length ? acts.map(activityTitle).join(", ") : "None selected, just attending"}</Row>
              <Row label="Lucky draw">{registration.luckyDrawEligible ? "Eligible, 1 entry" : "Not eligible"}</Row>
            </dl>
          </div>
        </div>

        <div className="grid gap-2 px-5 pt-5 sm:grid-cols-3 sm:px-8 sm:pt-6">
          <button type="button" onClick={savePassImage} disabled={busy} className="btn btn-secondary">
            {busy ? "Preparing…" : "Save pass"}
          </button>
          <button type="button" onClick={() => downloadIcs(registration)} className="btn btn-secondary">
            Add to calendar
          </button>
          <button type="button" onClick={shareEvent} className="btn btn-secondary">
            Invite a friend
          </button>
        </div>

        <div className="space-y-2 px-5 pt-5 pb-6 sm:px-8 sm:pb-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-2">
            <p className="text-[0.9375rem] text-mist">Getting there</p>
            <div className="flex gap-2">
              <a href={event.venue.mapUrl} target="_blank" rel="noopener" className="btn btn-sm btn-secondary">
                Google Maps
              </a>
              <a href={event.venue.wazeUrl} target="_blank" rel="noopener" className="btn btn-sm btn-secondary">
                Waze
              </a>
            </div>
          </div>
          <p className="type-label font-medium">
            No need to print or download anything. This pass stays saved in this browser, or just bring your registration ID.
          </p>
          {registration.emailSent ? <p className="type-label font-medium text-emerald-300">We&apos;ve also emailed this confirmation to you.</p> : null}
          {isDemoMode ? (
            <p className="border-l-2 border-sun-500/60 pl-3 type-label font-medium">
              Preview mode: this RSVP is saved on this device only and hasn&apos;t been sent to 31 Cafe and Collectibles.
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={onRegisterAnother} className="btn btn-secondary self-start">
          Register another person
        </button>
        {passes.length > 1 ? (
          <label className="flex items-center gap-3 type-label">
            Passes on this device
            <select
              value={registration.registrationId}
              onChange={(e) => onSwitch(e.target.value)}
              className="rounded-lg border border-line-strong bg-ink-950 px-3 py-2 text-sm font-medium text-white"
            >
              {passes.map((p) => (
                <option key={p.registrationId} value={p.registrationId}>
                  {p.fullName} ({p.registrationId})
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
      <p className="mt-4 type-label font-medium">{event.luckyDrawNote}</p>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8">
        {toast ? (
          <p className="pointer-events-auto rounded-lg border border-line-strong bg-ink-950/95 px-4 py-2.5 text-sm font-medium text-white shadow-xl">
            {toast}
          </p>
        ) : null}
      </div>
    </div>
  );
}
