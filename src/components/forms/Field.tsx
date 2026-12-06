import type { InputHTMLAttributes, KeyboardEvent, ReactNode, Ref } from "react";
import { KeepTogether } from "@/components/activities/KeepTogether";
import { fieldCopy } from "@/content/forms";
import { cx } from "@/lib/cx";
import { fillCount, PEOPLE_OPTIONS } from "@/lib/submissions/validate";

/**
 * The site's contact-form field (styles/ui.css, Forms): the label always visible above the input
 * (16/24 #606882, white on the dark panel), a 48px input on #F8F9FB with a 1px #E5E7EB border,
 * radius 6px, 16px text (no zoom on iPhone), and the message under it when the field needs a
 * fix. No placeholders, no asterisks, no help lines: every field is required.
 *
 * With an error the input gets aria-invalid="true" and aria-describedby pointing at the message;
 * without one neither attribute is there. Messages keep hyphenated numbers whole ("012-345").
 */

type FieldShellProps = { id: string; label: string; error?: string; full?: boolean; children: ReactNode };

function FieldShell({ id, label, error, full, children }: FieldShellProps) {
  return (
    <div className={cx("field", full && "field-full")}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error">
          <KeepTogether text={error} />
        </p>
      ) : null}
    </div>
  );
}

/** The input's invalid state, tied to its message */
const invalidProps = (id: string, error?: string) =>
  error ? ({ "aria-invalid": true, "aria-describedby": `${id}-error` } as const) : {};

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className" | "children"> & {
  id: string;
  name: string;
  label: string;
  error?: string;
  /** Spans both columns of a .form-grid-2 */
  full?: boolean;
  inputRef?: Ref<HTMLInputElement>;
};

/**
 * enterKeyHint="next" only relabels the phone keyboard's return key: pressing it (or Enter) would
 * still send the form, before the fields below are filled. So Enter moves to the next field
 * instead, the way the key says. Not while an input method is composing, and not with a modifier.
 */
function focusNextOnEnter(event: KeyboardEvent<HTMLInputElement>) {
  if (event.key !== "Enter" || event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }
  const field = event.currentTarget;
  const controls = Array.from(field.form?.elements ?? []).filter(
    (el): el is HTMLInputElement | HTMLSelectElement =>
      (el instanceof HTMLInputElement && el.type !== "hidden" && el.tabIndex >= 0) || el instanceof HTMLSelectElement,
  );
  const next = controls[controls.indexOf(field) + 1];
  if (!next) return;
  event.preventDefault();
  next.focus();
}

/** A text, tel or email field. Uncontrolled: pass defaultValue. */
export function TextField({ id, label, error, full, inputRef, ...input }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} full={full}>
      <input
        ref={inputRef}
        id={id}
        className="input"
        required
        onKeyDown={input.enterKeyHint === "next" ? focusNextOnEnter : undefined}
        {...input}
        {...invalidProps(id, error)}
      />
    </FieldShell>
  );
}

type PeopleSelectProps = {
  id: string;
  /** The number to show selected ("1" to "6") */
  defaultValue: string;
  error?: string;
};

/**
 * "How many of you?": a native select styled as the site's input, 1 ("Just me") to 6
 * ("6 people"). Uncontrolled with a key on its value: React resets a form after each action, and
 * a select only keeps the visitor's choice through that reset when it is its default, so the
 * select remounts with the echoed value as its default (values.people).
 */
export function PeopleSelect({ id, defaultValue, error }: PeopleSelectProps) {
  const copy = fieldCopy.people;
  return (
    <FieldShell id={id} label={copy.label} error={error}>
      <select key={defaultValue} id={id} name="people" className="input" defaultValue={defaultValue} {...invalidProps(id, error)}>
        {PEOPLE_OPTIONS.map((n) => (
          <option key={n} value={n}>
            {n === 1 ? copy.option.one : fillCount(copy.option.other, n)}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
