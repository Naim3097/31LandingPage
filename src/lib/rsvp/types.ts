/**
 * RSVP contract shared by the landing page and the (future) backend.
 * See README → "Connecting the backend" for the HTTP shape of these types.
 */

export type RsvpInput = {
  fullName: string;
  phone: string;
  email: string;
  activityIds: string[];
  /** Honeypot — must be empty. Bots tend to fill every field. */
  company: string;
};

export type RsvpField = "fullName" | "phone" | "email" | "activityIds";
export type FieldErrors = Partial<Record<RsvpField, string>>;

export type Registration = {
  /** Unique, human-friendly reference, e.g. "31-12026-0088" */
  registrationId: string;
  /** Opaque value encoded into the QR code (issued by the backend) */
  qrPayload: string;
  fullName: string;
  activityIds: string[];
  /** Every successful RSVP gets one lucky draw entry */
  luckyDrawEligible: boolean;
  createdAt: string;
  /** Backend sets this when a confirmation email was sent */
  emailSent?: boolean;
};

export type ActivityAvailability = {
  id: string;
  status: "open" | "full" | "closed";
  /** null when no cap is configured */
  capacity: number | null;
  remaining: number | null;
};

export type SubmitResult =
  | { ok: true; registration: Registration }
  | { ok: false; error: "VALIDATION"; fieldErrors: FieldErrors }
  | { ok: false; error: "DUPLICATE"; message: string }
  | { ok: false; error: "ACTIVITY_FULL"; activityIds: string[]; message: string }
  | { ok: false; error: "RATE_LIMITED" | "NETWORK" | "SERVER"; message: string };
