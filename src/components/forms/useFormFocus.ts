import { useEffect, useRef, type FormEvent, type RefObject } from "react";
import { useDeviceMemory, type DeviceEntry, type DeviceMemory } from "@/lib/submissions/device";
import type { FormState, SubmissionKind } from "@/lib/submissions/types";
import { isOpen } from "@/lib/submissions/windows";
import { useHydrated, useMinute } from "@/lib/useNow";

/**
 * What a form box shows (data-view on .form-box):
 * - auto:   the server HTML and the hydration pass. The form, plus the confirmation's wordless
 *           skeleton that the head script's flag swaps in for a returning visitor (phase.css).
 * - closed: the server said so, or the window has passed on this device's clock (with nothing
 *           remembered).
 * - done:   a confirmation: this submit's ok or duplicate, or the one this device remembers.
 * - form:   the form.
 */
export type FormView = "auto" | "form" | "done" | "closed";

type Entry = Pick<DeviceEntry, "firstName" | "status">;

export function useFormView<F extends string>(kind: SubmissionKind, state: FormState<F>) {
  const memory: DeviceMemory = useDeviceMemory();
  const hydrated = useHydrated();
  const minute = useMinute();
  // On the server and during hydration (minute 0) a form counts as open
  const openAt = (k: SubmissionKind) => minute === 0 || isOpen(k, minute * 60_000);
  const open = openAt(kind);
  const fresh = state.status === "ok" || state.status === "duplicate";
  const entry: Entry | null = fresh ? { firstName: state.firstName, status: state.status } : memory[kind];
  const view: FormView = !hydrated
    ? "auto"
    : state.status === "closed"
      ? "closed"
      : entry
        ? "done"
        : !open
          ? "closed"
          : "form";
  return { view, entry, open, openAt, memory };
}

/**
 * The double-submit guard for the form's onSubmit. React skips a form action whose submit event
 * was default-prevented, so a second press (or Enter in a field) while one is on its way does
 * nothing. The flag covers the moment before `pending` renders; it clears after every result and
 * every pending flip.
 */
export function useSubmitGuard(state: unknown, pending: boolean) {
  const busyRef = useRef(false);
  useEffect(() => {
    busyRef.current = false;
  }, [state, pending]);
  return (event: FormEvent<HTMLFormElement>) => {
    if (pending || busyRef.current) {
      event.preventDefault();
      return;
    }
    busyRef.current = true;
  };
}

type FocusOptions = {
  state: { status: string };
  formRef: RefObject<HTMLFormElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  firstRef: RefObject<HTMLInputElement | null>;
  /** After "for someone else": focus the first field of the fresh form */
  focusFirst: boolean;
};

/**
 * Focus after a submit result, never on load or for a remembered confirmation:
 * - invalid: the first field marked invalid, in the form's order. The browser would only scroll
 *   it into view if it were off screen, which can leave its label (or the input itself) under
 *   the fixed header, so the whole field (label, input, message) is scrolled below the header
 *   (html scroll-padding-top) and only then focused;
 * - ok, duplicate, closed: the confirmation's title, where the form began;
 * - error: focus stays on the button and the role="alert" line is announced.
 */
export function useFormFocus({ state, formRef, titleRef, firstRef, focusFirst }: FocusOptions) {
  useEffect(() => {
    if (state.status === "invalid") {
      const input = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      input?.closest(".field")?.scrollIntoView({ block: "nearest" });
      input?.focus({ preventScroll: true });
    } else if (state.status === "ok" || state.status === "duplicate" || state.status === "closed") {
      titleRef.current?.focus();
    }
  }, [state, formRef, titleRef]);
  useEffect(() => {
    if (focusFirst) firstRef.current?.focus();
  }, [focusFirst, firstRef]);
}
