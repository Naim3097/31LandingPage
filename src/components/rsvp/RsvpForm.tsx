"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { activityTitle, selectableActivities } from "@/content/activities";
import { cx } from "@/lib/cx";
import { fetchAvailability, isDemoMode, submitRsvp } from "@/lib/rsvp/api";
import { SELECT_ACTIVITY_EVENT, type SelectActivityDetail } from "@/lib/rsvp/selection";
import type { ActivityAvailability, FieldErrors, Registration, RsvpField } from "@/lib/rsvp/types";
import { EMAIL_REQUIRED, validateRsvp } from "@/lib/rsvp/validation";

type Values = { fullName: string; phone: string; email: string; company: string };
type Banner = { tone: "error" | "warn"; title: string; body?: string };

const FIELD_ORDER: RsvpField[] = ["fullName", "phone", "email", "activityIds"];

function uid() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

const labelClass = "mb-1.5 block text-[0.9375rem] font-semibold text-white";
const inputClass =
  "w-full rounded-xl border border-line-strong bg-ink-950/60 px-4 py-3.5 text-base text-white transition-colors placeholder:text-white/30 focus:border-sun-500 focus:outline-none aria-[invalid=true]:border-red-400";
const errorClass = "mt-1.5 text-sm font-medium text-red-300";

export function RsvpForm({
  initialSelected,
  onSuccess,
  passesCount,
  onViewPass,
  registeringAnother,
}: {
  initialSelected: string[];
  onSuccess: (registration: Registration) => void;
  passesCount: number;
  onViewPass: () => void;
  registeringAnother: boolean;
}) {
  const [values, setValues] = useState<Values>({ fullName: "", phone: "", email: "", company: "" });
  const [selected, setSelected] = useState<string[]>(initialSelected);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [banner, setBanner] = useState<Banner | null>(null);
  const [availability, setAvailability] = useState<Record<string, ActivityAvailability>>({});
  const [availabilityState, setAvailabilityState] = useState<"loading" | "ready" | "error">("loading");
  const [flash, setFlash] = useState<string | null>(null);

  const idempotencyKey = useRef<string | null>(null);
  const availabilityRef = useRef(availability);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const activitiesRef = useRef<HTMLFieldSetElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    availabilityRef.current = availability;
  }, [availability]);

  useEffect(() => {
    let alive = true;
    fetchAvailability()
      .then((list) => {
        if (!alive) return;
        setAvailability(Object.fromEntries(list.map((a) => [a.id, a])));
        setAvailabilityState("ready");
      })
      .catch(() => {
        if (alive) setAvailabilityState("error");
      });
    return () => {
      alive = false;
    };
  }, []);

  // "Pre-register" buttons on the activity cards
  useEffect(() => {
    let timer: number | undefined;
    const onSelect = (e: Event) => {
      const { id } = (e as CustomEvent<SelectActivityDetail>).detail;
      const a = availabilityRef.current[id];
      if (a && a.status !== "open") {
        setBanner({ tone: "warn", title: `${activityTitle(id)} is fully booked`, body: "You can still RSVP and join the other activities." });
        return;
      }
      setSelected((s) => (s.includes(id) ? s : [...s, id]));
      setFlash(id);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFlash(null), 1800);
    };
    window.addEventListener(SELECT_ACTIVITY_EVENT, onSelect);
    return () => {
      window.removeEventListener(SELECT_ACTIVITY_EVENT, onSelect);
      window.clearTimeout(timer);
    };
  }, []);

  const update = (field: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (field !== "company" && errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const toggleActivity = (id: string) => {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  const focusFirstError = (fe: FieldErrors) => {
    const first = FIELD_ORDER.find((f) => fe[f]);
    const target = { fullName: nameRef, phone: phoneRef, email: emailRef, activityIds: activitiesRef }[first ?? "fullName"];
    if (first) target.current?.focus();
  };

  const showBanner = (b: Banner) => {
    setBanner(b);
    requestAnimationFrame(() => bannerRef.current?.focus());
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setBanner(null);

    const input = { ...values, activityIds: selected };
    const fe = validateRsvp(input);
    if (Object.keys(fe).length) {
      setErrors(fe);
      focusFirstError(fe);
      return;
    }

    setSubmitting(true);
    idempotencyKey.current ??= uid();
    const result = await submitRsvp(input, idempotencyKey.current);
    setSubmitting(false);

    if (result.ok) {
      idempotencyKey.current = null;
      onSuccess(result.registration);
      return;
    }

    switch (result.error) {
      case "VALIDATION":
        setErrors(result.fieldErrors);
        focusFirstError(result.fieldErrors);
        break;
      case "DUPLICATE":
        idempotencyKey.current = null;
        showBanner({
          tone: "warn",
          title: "This number is already registered",
          body: "Your pass is saved in the browser you used to RSVP. Can't find it? Just give your contact number at check-in and our team will look you up.",
        });
        break;
      case "ACTIVITY_FULL": {
        const names = result.activityIds.map(activityTitle).join(", ");
        setAvailability((prev) => {
          const next = { ...prev };
          for (const id of result.activityIds) next[id] = { id, status: "full", capacity: prev[id]?.capacity ?? null, remaining: 0 };
          return next;
        });
        setSelected((s) => s.filter((id) => !result.activityIds.includes(id)));
        showBanner({ tone: "warn", title: `${names || "An activity"} just filled up`, body: "We've unticked it for you. Submit again to confirm your RSVP." });
        break;
      }
      default:
        showBanner({ tone: "error", title: "Your RSVP didn't go through", body: result.message });
    }
  };

  const describe = (field: RsvpField, hintId?: string) =>
    [errors[field] ? `${field}-error` : null, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="rsvp-form-title" className="relative card p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 id="rsvp-form-title" className="type-h3">
            {registeringAnother ? "Register another person" : "Your details"}
          </h3>
          <p className="mt-1 type-label font-medium">Email is optional. Everything else is required.</p>
        </div>
        {passesCount > 0 ? (
          <button type="button" onClick={onViewPass} className="shrink-0 text-link text-[0.9375rem]">
            View my pass
          </button>
        ) : null}
      </div>

      {banner ? (
        <div
          ref={bannerRef}
          tabIndex={-1}
          role="alert"
          className={cx("mt-6 border-l-2 pl-4 outline-none", banner.tone === "error" ? "border-red-400" : "border-sun-500")}
        >
          <p className="font-semibold text-white">{banner.title}</p>
          {banner.body ? <p className="mt-1 type-small">{banner.body}</p> : null}
        </div>
      ) : null}

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="rsvp-name" className={labelClass}>
            Full name
          </label>
          <input
            ref={nameRef}
            id="rsvp-name"
            name="name"
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="next"
            maxLength={80}
            required
            value={values.fullName}
            onChange={update("fullName")}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describe("fullName")}
            className={inputClass}
          />
          {errors.fullName ? (
            <p id="fullName-error" className={errorClass}>
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="rsvp-phone" className={labelClass}>
            Contact number
          </label>
          <input
            ref={phoneRef}
            id="rsvp-phone"
            name="tel"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            maxLength={20}
            required
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describe("phone", "phone-hint")}
            className={inputClass}
            placeholder="012-345 6789"
          />
          {errors.phone ? (
            <p id="phone-error" className={errorClass}>
              {errors.phone}
            </p>
          ) : null}
          <p id="phone-hint" className="mt-1.5 type-label font-medium">
            So our team can find your RSVP if you lose your pass.
          </p>
        </div>

        <div>
          <label htmlFor="rsvp-email" className={labelClass}>
            Email {EMAIL_REQUIRED ? null : <span className="font-normal text-dim">(optional)</span>}
          </label>
          <input
            ref={emailRef}
            id="rsvp-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="done"
            maxLength={120}
            required={EMAIL_REQUIRED}
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe("email")}
            className={inputClass}
          />
          {errors.email ? (
            <p id="email-error" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </div>

        {/* Honeypot: hidden from people, tempting for bots */}
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor="rsvp-company">Company</label>
          <input id="rsvp-company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={update("company")} />
        </div>

        <fieldset ref={activitiesRef} tabIndex={-1} className="outline-none">
          <legend className="text-[0.9375rem] font-semibold text-white">
            Activities <span className="font-normal text-dim">(optional)</span>
          </legend>
          <p className="mt-1 type-label font-medium">Pick any you&apos;d like to join, or skip this to just attend.</p>
          <div className="mt-3 space-y-2">
            {selectableActivities.map((a) => {
              const av = availability[a.id];
              const unavailable = Boolean(av && av.status !== "open");
              const checked = selected.includes(a.id);
              let status: string | null = null;
              if (av?.status === "full") status = "Full";
              else if (av?.status === "closed") status = "Closed";
              else if (av?.remaining != null) status = `${av.remaining} spot${av.remaining === 1 ? "" : "s"} left`;
              return (
                <label
                  key={a.id}
                  className={cx(
                    "flex min-h-[3.25rem] items-center gap-3 rounded-xl border px-4 py-3 transition-colors",
                    unavailable ? "cursor-not-allowed border-line opacity-50" : "cursor-pointer",
                    !unavailable && (checked || flash === a.id) && "border-sun-500/70 bg-sun-500/[0.06]",
                    !unavailable && !checked && flash !== a.id && "border-line hover:border-line-strong",
                  )}
                >
                  <input
                    type="checkbox"
                    className="size-[1.125rem] shrink-0 accent-sun-500"
                    name="activities"
                    value={a.id}
                    checked={checked}
                    disabled={unavailable}
                    onChange={() => toggleActivity(a.id)}
                  />
                  <span className="min-w-0 flex-1 text-[0.9375rem] font-semibold text-white">{activityTitle(a.id)}</span>
                  {status ? <span className="shrink-0 type-label">{status}</span> : null}
                </label>
              );
            })}
          </div>
          {availabilityState === "error" ? (
            <p className="mt-2 type-label font-medium">We couldn&apos;t check live availability. Your activity spots will be confirmed when you submit.</p>
          ) : null}
        </fieldset>

        <p className="border-t border-line pt-5 text-[0.9375rem] text-white">Every RSVP gets one lucky draw entry automatically.</p>

        <button type="submit" disabled={submitting} className="btn btn-lg btn-primary w-full">
          {submitting ? "Sending your RSVP…" : "Confirm RSVP"}
        </button>

        <p className="type-label font-medium">We use your details to manage your RSVP, activity entries and the lucky draw.</p>

        {isDemoMode ? (
          <p className="border-l-2 border-sun-500/60 pl-3 type-label font-medium">
            Preview mode: RSVPs are saved in this browser only until the registration system is connected.
          </p>
        ) : null}
      </div>
    </form>
  );
}
