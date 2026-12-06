import { fieldCopy } from "@/content/forms";
import type {
  Contact,
  FieldErrors,
  GuessField,
  GuessState,
  GuessSubmission,
  GuessValues,
  RsvpField,
  RsvpState,
  RsvpSubmission,
  RsvpValues,
} from "./types";

/**
 * Shared validation for the RSVP and Guess the Pokémon forms. Isomorphic: no server-only
 * imports, so the forms use it in the browser (inline errors before sending) and the Server
 * Actions use it again on the server, which is authoritative. Same rules, same messages
 * (src/content/forms.ts) on both sides.
 *
 * Every field is trimmed, control characters become spaces, invisible format characters
 * (zero-width spaces, bidi overrides) are removed and runs of spaces collapse to one.
 */

/* ----------------------------------------------------------------------------- form shape */

/** The hidden honeypot field. People never see or fill it; bots do. Filled: pretend ok, store nothing. */
export const HONEYPOT_FIELD = "website";
/** The hidden field with the client-generated UUID that makes retries idempotent */
export const SUBMISSION_ID_FIELD = "submissionId";

/** Field order on each form (and the order to look for the first invalid field in) */
export const RSVP_FIELDS = ["name", "phone", "email", "people"] as const satisfies readonly RsvpField[];
export const GUESS_FIELDS = ["answer", "name", "phone", "email"] as const satisfies readonly GuessField[];

export const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  answer: { min: 1, max: 60 },
  people: { min: 1, max: 6, default: 1 },
  /** Digits in the E.164 number, country code included */
  phoneDigits: { min: 8, max: 15 },
} as const;

/** maxLength for the inputs (phone allows spaces, hyphens and brackets around 15 digits) */
export const INPUT_MAX_LENGTH = { name: 80, phone: 24, email: 254, answer: 60 } as const;

/** People options for a select or stepper: [1, 2, 3, 4, 5, 6] */
export const PEOPLE_OPTIONS: readonly number[] = Array.from(
  { length: LIMITS.people.max - LIMITS.people.min + 1 },
  (_, i) => LIMITS.people.min + i,
);

/** The useActionState initial states */
export const idleRsvpState: RsvpState = { status: "idle" };
export const idleGuessState: GuessState = { status: "idle" };

/* ------------------------------------------------------------------------------- cleaning */

// C0 and C1 controls (incl. tab, CR, LF, DEL) and the Unicode line and paragraph separators
const CONTROL = /[\p{Cc}\u2028\u2029]/gu;
// Zero-width space, LRM/RLM, bidi embeddings/overrides/isolates, word joiner, BOM. ZWJ and ZWNJ stay (some scripts need them)
const INVISIBLE = /[\u200B\u200E\u200F\u202A-\u202E\u2060\u2066-\u2069\uFEFF]/g;
const LETTER = /\p{L}/u;

/** Trim, NFC, control characters to spaces, invisible characters removed, spaces collapsed. */
export function cleanText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.normalize("NFC").replace(CONTROL, " ").replace(INVISIBLE, "").replace(/\s+/g, " ").trim();
}

/** Length in code points, so an accented or CJK character counts once */
export function textLength(value: string): number {
  return Array.from(value).length;
}

/* --------------------------------------------------------------------------------- fields */

/** Either the cleaned value or the message to show under the field */
export type Check<T> = { ok: true; value: T } | { ok: false; error: string };

const pass = <T>(value: T): Check<T> => ({ ok: true, value });
const fail = <T>(error: string): Check<T> => ({ ok: false, error });

export function checkName(raw: unknown): Check<string> {
  const value = cleanText(raw);
  const m = fieldCopy.name.errors;
  if (!value) return fail(m.required);
  const length = textLength(value);
  if (length < LIMITS.name.min) return fail(m.short);
  if (length > LIMITS.name.max) return fail(m.long);
  if (!LETTER.test(value)) return fail(m.letters);
  return pass(value);
}

export type PhoneProblem = "required" | "invalid" | "malaysia";

/**
 * A Malaysian or international mobile number in E.164 ("+60123456789"), or why not.
 * Malaysian: 012-345 6789, 0123456789, 011-2345 6789, +60 12-345 6789, 60123456789, 123456789,
 * and +60 012-345 6789 (the stray 0 is dropped). The national number must be a mobile: 1, then
 * 8 or 9 digits. International: +<country><number>, or 00<country><number>. 8 to 15 digits.
 * Spaces, hyphens and dashes, dots, slashes and brackets are ignored; full-width digits are accepted.
 */
export function normalizePhone(raw: unknown): { ok: true; e164: string } | { ok: false; problem: PhoneProblem } {
  const text = typeof raw === "string" ? cleanText(raw.normalize("NFKC")) : "";
  if (!text) return { ok: false, problem: "required" };
  // Only digits, one leading +, and separators
  if (!/^\+?[\d\s().\-/\u2010-\u2015]+$/.test(text)) return { ok: false, problem: "invalid" };
  const digits = text.replace(/\D/g, "");
  let international: string;
  if (text.startsWith("+")) international = digits;
  else if (digits.startsWith("00")) international = digits.slice(2);
  else if (digits.startsWith("60") && (digits.length === 11 || digits.length === 12)) international = digits;
  else if (digits.startsWith("0")) international = `60${digits.slice(1)}`;
  else if (digits.startsWith("1") && (digits.length === 9 || digits.length === 10)) international = `60${digits}`;
  else return { ok: false, problem: "invalid" };
  // "+60 012-345 6789": drop the trunk 0 after the country code
  if (international.startsWith("600")) international = `60${international.slice(3)}`;
  if (!/^[1-9]\d*$/.test(international)) return { ok: false, problem: "invalid" };
  if (international.length < LIMITS.phoneDigits.min || international.length > LIMITS.phoneDigits.max) {
    return { ok: false, problem: "invalid" };
  }
  if (international.startsWith("60") && !/^601\d{8,9}$/.test(international)) return { ok: false, problem: "malaysia" };
  return { ok: true, e164: `+${international}` };
}

export function checkPhone(raw: unknown): Check<string> {
  const result = normalizePhone(raw);
  return result.ok ? pass(result.e164) : fail(fieldCopy.phone.errors[result.problem]);
}

const EMAIL_LOCAL = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const EMAIL_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const EMAIL_TLD = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/;

/** Lower-case, spaces removed. Duplicates are matched on this. */
export function normalizeEmail(raw: unknown): string {
  return cleanText(raw).replace(/\s/g, "").toLowerCase();
}

export function checkEmail(raw: unknown): Check<string> {
  const value = normalizeEmail(raw);
  const m = fieldCopy.email.errors;
  if (!value) return fail(m.required);
  if (value.length > LIMITS.email.max) return fail(m.long);
  const at = value.lastIndexOf("@");
  if (at < 1) return fail(m.invalid);
  const local = value.slice(0, at);
  const labels = value.slice(at + 1).split(".");
  const valid =
    local.length <= 64 &&
    EMAIL_LOCAL.test(local) &&
    labels.length >= 2 &&
    labels.every((label) => EMAIL_LABEL.test(label)) &&
    EMAIL_TLD.test(labels[labels.length - 1]);
  return valid ? pass(value) : fail(m.invalid);
}

/** Whole number 1 to 6. Empty or missing reads as the default, 1. */
export function checkPeople(raw: unknown): Check<number> {
  const value = cleanText(raw);
  if (!value) return pass(LIMITS.people.default);
  const n = /^\d{1,2}$/.test(value) ? Number(value) : NaN;
  return n >= LIMITS.people.min && n <= LIMITS.people.max ? pass(n) : fail(fieldCopy.people.errors.range);
}

export function checkAnswer(raw: unknown): Check<string> {
  const value = cleanText(raw);
  const m = fieldCopy.answer.errors;
  if (textLength(value) < LIMITS.answer.min) return fail(m.required);
  if (textLength(value) > LIMITS.answer.max) return fail(m.long);
  return pass(value);
}

/** Check one field by name, e.g. on blur. Returns the message, or null when it is fine. */
export function fieldError(field: RsvpField | GuessField, raw: unknown): string | null {
  const checks = { name: checkName, phone: checkPhone, email: checkEmail, people: checkPeople, answer: checkAnswer };
  const result = checks[field](raw);
  return result.ok ? null : result.error;
}

/* ---------------------------------------------------------------------------------- forms */

export type Validation<F extends string, T> = { ok: true; data: T } | { ok: false; errors: FieldErrors<F> };

/** Validate the RSVP fields. `data` is normalised and ready to save (without kind and submissionId). */
export function validateRsvp(values: Partial<Record<RsvpField, unknown>>): Validation<
  RsvpField,
  Omit<RsvpSubmission, "kind" | "submissionId">
> {
  const name = checkName(values.name);
  const phone = checkPhone(values.phone);
  const email = checkEmail(values.email);
  const people = checkPeople(values.people);
  if (name.ok && phone.ok && email.ok && people.ok) {
    return { ok: true, data: { name: name.value, phone: phone.value, email: email.value, people: people.value } };
  }
  const errors: FieldErrors<RsvpField> = {};
  if (!name.ok) errors.name = name.error;
  if (!phone.ok) errors.phone = phone.error;
  if (!email.ok) errors.email = email.error;
  if (!people.ok) errors.people = people.error;
  return { ok: false, errors };
}

/** Validate the Guess fields. */
export function validateGuess(values: Partial<Record<GuessField, unknown>>): Validation<
  GuessField,
  Omit<GuessSubmission, "kind" | "submissionId">
> {
  const answer = checkAnswer(values.answer);
  const name = checkName(values.name);
  const phone = checkPhone(values.phone);
  const email = checkEmail(values.email);
  if (answer.ok && name.ok && phone.ok && email.ok) {
    return { ok: true, data: { name: name.value, phone: phone.value, email: email.value, answer: answer.value } };
  }
  const errors: FieldErrors<GuessField> = {};
  if (!answer.ok) errors.answer = answer.error;
  if (!name.ok) errors.name = name.error;
  if (!phone.ok) errors.phone = phone.error;
  if (!email.ok) errors.email = email.error;
  return { ok: false, errors };
}

/* --------------------------------------------------------------------------------- FormData */

// Echoed values are capped so a huge post is never sent back whole
const ECHO_MAX = 300;

function formString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.slice(0, ECHO_MAX) : "";
}

/** The raw RSVP values from a form post (strings as typed, for echoing back) */
export function readRsvpForm(formData: FormData): RsvpValues {
  return {
    name: formString(formData, "name"),
    phone: formString(formData, "phone"),
    email: formString(formData, "email"),
    people: formString(formData, "people"),
    submissionId: formString(formData, SUBMISSION_ID_FIELD),
  };
}

/** The raw Guess values from a form post */
export function readGuessForm(formData: FormData): GuessValues {
  return {
    answer: formString(formData, "answer"),
    name: formString(formData, "name"),
    phone: formString(formData, "phone"),
    email: formString(formData, "email"),
    submissionId: formString(formData, SUBMISSION_ID_FIELD),
  };
}

/** True when the honeypot has anything in it */
export function honeypotFilled(formData: FormData): boolean {
  const value = formData.get(HONEYPOT_FIELD);
  return typeof value === "string" ? value.trim() !== "" : value !== null;
}

/* -------------------------------------------------------------------------------- helpers */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isSubmissionId(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

/**
 * A fresh UUID v4 for a new fill of a form. Generate it in the browser after mount (never in
 * render on the server: a prerendered id would be shared by every visitor). Works on plain-http
 * LAN addresses too, where crypto.randomUUID is missing.
 */
export function newSubmissionId(): string {
  const c = globalThis.crypto;
  if (typeof c?.randomUUID === "function") return c.randomUUID();
  const bytes = new Uint8Array(16);
  c.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const HONORIFICS = new Set([
  "mr", "mrs", "ms", "mdm", "madam", "miss", "dr", "prof", "sir",
  "encik", "en", "puan", "pn", "cik", "tuan", "hj", "haji", "hjh", "hajah",
]);

/** The first word of a name, skipping a leading title ("Encik", "Dr."). Falls back to the whole name. */
export function firstNameOf(name: string): string {
  const words = cleanText(name).split(" ").filter(Boolean);
  const first = words.find((word) => !HONORIFICS.has(word.toLowerCase().replace(/\.$/, ""))) ?? words[0] ?? "";
  const trimmed = first.replace(/[,;:]+$/, "");
  return Array.from(trimmed).slice(0, 40).join("");
}

/**
 * "You’re on the list, {name}." → "You’re on the list, Aisyah." A replacer function, so a name
 * with "$&" or "$`" in it is put in as typed, never read as a replacement pattern.
 */
export function fillName(template: string, firstName: string): string {
  return template.replace("{name}", () => firstName);
}

/** "{n} people" → "3 people" */
export function fillCount(template: string, n: number): string {
  return template.replace("{n}", () => String(n));
}

/** The contact details to remember on the device after a successful submission */
export function contactOf(data: { name: string; phone: string; email: string }): Contact {
  return { name: data.name, phone: data.phone, email: data.email };
}
