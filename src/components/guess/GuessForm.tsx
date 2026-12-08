"use client";

import { useActionState, useRef, useState } from "react";
import { DonePanel } from "@/components/forms/DonePanel";
import { DoneReserve } from "@/components/forms/DoneReserve";
import { TextField } from "@/components/forms/Field";
import { HiddenFields } from "@/components/forms/HiddenFields";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { useFormFocus, useFormView, useSubmitGuard } from "@/components/forms/useFormFocus";
import { fieldCopy, guessForm } from "@/content/forms";
import { sendGuess } from "@/lib/submissions/client";
import { forgetSubmission } from "@/lib/submissions/device";
import { fillName, idleGuessState, INPUT_MAX_LENGTH } from "@/lib/submissions/validate";

/**
 * The Guess the Pokémon form, beside the tile (GuessSection.tsx): Your guess and Name full width,
 * Mobile number and Email side by side from 640px (one column at 768 to 1023px), then the yellow
 * button with the privacy line beside it. It is labelled by the section's h2. A confirmation
 * replaces it in place (DonePanel); after `submissionWindows.guess` (11:59pm on Friday 11
 * December) it reads "Guesses are closed."
 *
 * The server HTML (view "auto") is the form, so it also carries that closed message as a static
 * panel (.form-closed .from-guess-close), which takes the form's place at first paint from the
 * deadline on (styles/phase.css). Hydration then swaps in the same panel. A device that remembers
 * its guess gets the invisible reserve instead (DoneReserve), then its confirmation.
 *
 * "Enter for someone else" forgets this device's guess and contact details, then remounts a clean
 * form with Your guess focused. GuessSection renders this only once the form takes guesses (the
 * picture is up, or guessesBeforePicture in guess.ts).
 */
export function GuessForm() {
  const [round, setRound] = useState(0);
  const reset = () => {
    forgetSubmission("guess", { withContact: true });
    setRound((n) => n + 1);
  };
  return <GuessBox key={round} focusFirst={round > 0} onReset={reset} />;
}

function GuessBox({ focusFirst, onReset }: { focusFirst: boolean; onReset: () => void }) {
  const [state, formAction, pending] = useActionState(sendGuess, idleGuessState);
  const { view, entry, open, memory } = useFormView("guess", state);
  const formRef = useRef<HTMLFormElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const guard = useSubmitGuard(state, pending);
  useFormFocus({ state, formRef, titleRef, firstRef, focusFirst });

  if (view === "done" && entry) {
    const copy = entry.status === "duplicate" ? guessForm.duplicate : guessForm.ok;
    return (
      <div className="form-box" data-form="guess" data-view={view}>
        <DonePanel
          kind="guess"
          titleRef={titleRef}
          title={fillName(copy.title, entry.firstName)}
          body={copy.body}
          crossLink={open && !memory.rsvp ? guessForm.crossLink : null}
          again={open ? guessForm.again : undefined}
          onReset={onReset}
        />
      </div>
    );
  }

  if (view === "closed") {
    return (
      <div className="form-box" data-form="guess" data-view={view}>
        <DonePanel kind="guess" titleRef={titleRef} title={guessForm.closed.title} body={guessForm.closed.body} />
      </div>
    );
  }

  const values = state.status === "invalid" || state.status === "error" ? state.values : null;
  const errors = state.status === "invalid" ? state.errors : {};
  const contact = memory.contact;
  return (
    <div className="form-box" data-form="guess" data-view={view}>
      <div className="form-main">
        <form ref={formRef} action={formAction} noValidate aria-labelledby="guess-title" onSubmit={guard}>
          <HiddenFields kind="guess" submissionId={values?.submissionId ?? ""} />
          <div className="form-grid form-grid-2">
            <TextField
              id="guess-answer"
              inputRef={firstRef}
              name="answer"
              label={fieldCopy.answer.label}
              full
              autoComplete="off"
              autoCapitalize="words"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              maxLength={INPUT_MAX_LENGTH.answer}
              defaultValue={values?.answer ?? ""}
              error={errors.answer}
            />
            <TextField
              id="guess-name"
              name="name"
              label={fieldCopy.name.label}
              full
              autoComplete="name"
              autoCapitalize="words"
              autoCorrect="off"
              enterKeyHint="next"
              maxLength={INPUT_MAX_LENGTH.name}
              defaultValue={values?.name ?? contact?.name ?? ""}
              error={errors.name}
            />
            <TextField
              id="guess-phone"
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
              id="guess-email"
              name="email"
              label={fieldCopy.email.label}
              type="email"
              autoComplete="email"
              enterKeyHint="send"
              maxLength={INPUT_MAX_LENGTH.email}
              defaultValue={values?.email ?? contact?.email ?? ""}
              error={errors.email}
            />
          </div>
          {state.status === "error" && !pending ? (
            <p className="form-alert" role="alert">
              {state.message}
            </p>
          ) : null}
          <div className="form-foot">
            <SubmitButton label={guessForm.submit} sending={guessForm.sending} pending={pending} />
            <p className="form-note type-small">{guessForm.privacy}</p>
          </div>
        </form>
        <p className="form-nojs type-small">{guessForm.noScript}</p>
      </div>
      {view === "auto" ? (
        <>
          <div className="form-closed from-guess-close">
            <DonePanel kind="guess" title={guessForm.closed.title} body={guessForm.closed.body} />
          </div>
          <DoneReserve kind="guess" line={guessForm.ok.body} />
        </>
      ) : null}
    </div>
  );
}
