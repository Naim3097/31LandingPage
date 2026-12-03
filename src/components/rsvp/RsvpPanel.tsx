"use client";

import { useEffect, useRef, useState } from "react";
import { SELECT_ACTIVITY_EVENT, type SelectActivityDetail } from "@/lib/rsvp/selection";
import { savePass } from "@/lib/rsvp/storage";
import type { Registration } from "@/lib/rsvp/types";
import { usePasses } from "@/lib/rsvp/usePasses";
import { Confirmation } from "./Confirmation";
import { RsvpForm } from "./RsvpForm";

/**
 * Shows the RSVP form, or the visitor's saved pass if they've already registered on this device.
 */
export function RsvpPanel() {
  const passes = usePasses();
  const [view, setView] = useState<"auto" | "form">("auto");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [justCreated, setJustCreated] = useState<string | null>(null);
  const [preselect, setPreselect] = useState<string[]>([]);
  const [formKey, setFormKey] = useState(0);
  const anchorRef = useRef<HTMLDivElement>(null);

  const active = passes.find((p) => p.registrationId === activeId) ?? passes[0] ?? null;
  const showPass = view === "auto" && active !== null;

  // If a pass is showing and someone taps "Pre-register" on an activity card,
  // open a fresh form with that activity ticked (e.g. registering a friend).
  useEffect(() => {
    if (!showPass) return;
    const onSelect = (e: Event) => {
      const { id } = (e as CustomEvent<SelectActivityDetail>).detail;
      setPreselect([id]);
      setFormKey((k) => k + 1);
      setView("form");
    };
    window.addEventListener(SELECT_ACTIVITY_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_ACTIVITY_EVENT, onSelect);
  }, [showPass]);

  const handleSuccess = (registration: Registration) => {
    savePass(registration);
    setActiveId(registration.registrationId);
    setJustCreated(registration.registrationId);
    setPreselect([]);
    setView("auto");
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      anchorRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <div id="rsvp-form-anchor" ref={anchorRef} className="scroll-mt-24">
      {showPass && active ? (
        <Confirmation
          registration={active}
          passes={passes}
          onSwitch={(id) => {
            setActiveId(id);
            setJustCreated(null);
          }}
          onRegisterAnother={() => {
            setPreselect([]);
            setFormKey((k) => k + 1);
            setView("form");
          }}
          focusOnMount={justCreated === active.registrationId}
        />
      ) : (
        <RsvpForm
          key={formKey}
          initialSelected={preselect}
          onSuccess={handleSuccess}
          passesCount={passes.length}
          registeringAnother={passes.length > 0}
          onViewPass={() => {
            setJustCreated(null);
            setView("auto");
          }}
        />
      )}
    </div>
  );
}
