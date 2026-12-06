"use client";

import { useActionState, useRef, useState } from "react";
import { DonePanel } from "@/components/forms/DonePanel";
import { DoneReserve } from "@/components/forms/DoneReserve";
import { PeopleSelect, TextField } from "@/components/forms/Field";
import { HiddenFields } from "@/components/forms/HiddenFields";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { useFormFocus, useFormView, useSubmitGuard } from "@/components/forms/useFormFocus";
import { fieldCopy, rsvpForm } from "@/content/forms";
import { sendRsvp } from "@/lib/submissions/client";
import { forgetSubmission } from "@/lib/submissions/device";
import { cx } from "@/lib/cx";
import { fillName, idleRsvpState, INPUT_MAX_LENGTH } from "@/lib/submissions/validate";

/**
 * The RSVP (#rsvp), inside the Find us panel under the recap (BackCover.tsx), until doors open.
 * The heading and line, then the site's contact-form fields 2 x 2 from 640px (Name, Mobile number /
 * Email, How many of you?), the yellow button with the privacy line beside it. A confirmation
 * replaces it in place (DonePanel); the panel's own "Add to calendar" link sits above it. Layout:
 * ui.css (Forms) and event.css.
 *
 * The block goes at 10am on 12 December (.until-open), unless the visitor is in it by then (focus
 * in a field, or their confirmation): the server takes RSVPs until 10pm, so what they are typing
 * never disappears under them.
 *
 * "RSVP for someone else" forgets this device's RSVP and contact details, then remounts a clean
 * form (a new key is the only way to reset useActionState) with Name focused.
 *
 * guessOpen: Guess the Pokémon takes guesses (its picture is up), so the confirmation may point
 * to it.
 */
export function RsvpForm({ guessOpen }: { guessOpen: boolean }) {
  const [round, setRound] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const reset = () => {
    forgetSubmission("rsvp", { withContact: true });
    setRound((n) => n + 1);
  };
  return (
    <div id="rsvp" className={cx("rsvp", !engaged && "until-open")} onFocus={engaged ? undefined : () => setEngaged(true)}>
      <RsvpBox key={round} focusFirst={round > 0} onReset={reset} guessOpen={guessOpen} />
    </div>
  );
}

type BoxProps = { focusFirst: boolean; onReset: () => void; guessOpen: boolean };

function RsvpBox({ focusFirst, onReset, guessOpen }: BoxProps) {
  const [state, formAction, pending] = useActionState(sendRsvp, idleRsvpState);
  const { view, entry, open, openAt, memory } = useFormView("rsvp", state);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const guard = useSubmitGuard(state, pending);
  useFormFocus({ state, formRef, titleRef, firstRef, focusFirst });

  if (view === "done" && entry) {
    const copy = entry.status === "duplicate" ? rsvpForm.duplicate : rsvpForm.ok;
    return (
      <div className="form-box" data-form="rsvp" data-view={view}>
        <DonePanel
          kind="rsvp"
          dark
          titleRef={titleRef}
          title={fillName(copy.title, entry.firstName)}
          body={copy.body}
          crossLink={guessOpen && open && !memory.guess && openAt("guess") ? rsvpForm.crossLink : null}
          again={open ? rsvpForm.again : undefined}
          onReset={onReset}
        />
      </div>
    );
  }

  if (view === "closed") {
    return (
      <div className="form-box" data-form="rsvp" data-view={view}>
        <DonePanel kind="rsvp" dark titleRef={titleRef} title={rsvpForm.closed.title} body={rsvpForm.closed.body} />
      </div>
    );
  }

  const values = state.status === "invalid" || state.status === "error" ? state.values : null;
  const errors = state.status === "invalid" ? state.errors : {};
  const contact = memory.contact;
  return (
    <div className="form-box" data-form="rsvp" data-view={view}>
      <div className="form-main">
        <h3 id="rsvp-title" tabIndex={-1} className="type-h3">
          {rsvpForm.title}
        </h3>
        <p className="rsvp-line type-body">{rsvpForm.line}</p>
        <form ref={formRef} action={formAction} noValidate aria-labelledby="rsvp-title" onSubmit={guard}>
          <HiddenFields kind="rsvp" submissionId={values?.submissionId ?? ""} />
          <div className="form-grid form-grid-2">
            <TextField
              id="rsvp-name"
              inputRef={firstRef}
              name="name"
              label={fieldCopy.name.label}
              autoComplete="name"
              autoCapitalize="words"
              autoCorrect="off"
              enterKeyHint="next"
              maxLength={INPUT_MAX_LENGTH.name}
              defaultValue={values?.name ?? contact?.name ?? ""}
              error={errors.name}
            />
            <TextField
              id="rsvp-phone"
              name="phone"
              label={fieldCopy.phone.label}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              maxLength={INPUT_MAX_LENGTH.phone}
              defaultValue={values?.phone ?? contact?.phone ?? ""}
              error={errors.phone}
            />
            <TextField
              id="rsvp-email"
              name="email"
              label={fieldCopy.email.label}
              type="email"
              autoComplete="email"
              enterKeyHint="next"
              maxLength={INPUT_MAX_LENGTH.email}
              defaultValue={values?.email ?? contact?.email ?? ""}
              error={errors.email}
            />
            <PeopleSelect id="rsvp-people" defaultValue={values?.people || "1"} error={errors.people} />
          </div>
          {state.status === "error" && !pending ? (
            <p className="form-alert" role="alert">
              {state.message}
            </p>
          ) : null}
          <div className="form-foot">
            <SubmitButton label={rsvpForm.submit} sending={rsvpForm.sending} pending={pending} />
            <p className="form-note type-small">{rsvpForm.privacy}</p>
          </div>
        </form>
        <p className="form-nojs type-small">{rsvpForm.noScript}</p>
      </div>
      {view === "auto" ? <DoneReserve kind="rsvp" line={rsvpForm.ok.body} more={guessOpen} /> : null}
    </div>
  );
}
