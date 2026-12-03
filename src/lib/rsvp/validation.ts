import type { FieldErrors, RsvpInput } from "./types";

/** Email is optional for now. Flip to true if the team decides it's required. */
export const EMAIL_REQUIRED = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Normalises a phone number to E.164-ish digits with a leading "+".
 * Malaysian local numbers ("012-345 6789") become "+60123456789".
 * Returns null when the number can't be valid.
 */
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/[^\d\s()+\-.]/.test(trimmed)) return null;
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");

  // Malaysian mobile, local format: 01X-XXX XXXX(X)
  if (!hasPlus && digits.startsWith("01")) {
    return digits.length >= 10 && digits.length <= 11 ? `+6${digits}` : null;
  }
  // Malaysian with country code: +60 1X... / 60 1X...
  if (digits.startsWith("601")) {
    return digits.length >= 11 && digits.length <= 12 ? `+${digits}` : null;
  }
  // Other international numbers must include "+"
  if (hasPlus) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  return null;
}

export function validateRsvp(input: RsvpInput): FieldErrors {
  const errors: FieldErrors = {};
  const name = input.fullName.trim().replace(/\s+/g, " ");

  if (name.length < 2) errors.fullName = "Please enter your full name.";
  else if (name.length > 80) errors.fullName = "That name is a bit long. Please keep it under 80 characters.";

  if (!input.phone.trim()) errors.phone = "Please enter your contact number.";
  else if (!normalizePhone(input.phone)) errors.phone = "Please enter a valid number, e.g. 012-345 6789.";

  const email = input.email.trim();
  if (EMAIL_REQUIRED && !email) errors.email = "Please enter your email address.";
  else if (email && (!EMAIL_RE.test(email) || email.length > 120)) errors.email = "Please enter a valid email address.";

  return errors;
}

export function cleanInput(input: RsvpInput): RsvpInput {
  return {
    fullName: input.fullName.trim().replace(/\s+/g, " "),
    phone: normalizePhone(input.phone) ?? input.phone.trim(),
    email: input.email.trim().toLowerCase(),
    activityIds: [...new Set(input.activityIds)],
    company: input.company,
  };
}
