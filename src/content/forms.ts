import { event } from "./event";
import type { Rich } from "./types";

/**
 * The RSVP (in Find us, #rsvp) and Guess the Pokémon (#guess) forms: field labels, error
 * messages, the form headings and lines, the button and sending labels, the privacy lines, every
 * result message, the cross-links, the no-JS lines, and when each form closes.
 *
 * Both the forms in the browser and the Server Actions (src/lib/submissions) read these, so a
 * visitor sees the same words whichever side catches a problem. Errors are full sentences that
 * say what to do. "{name}" is replaced with the visitor's first name, "{n}" with a number.
 * " " is a no-break space (it keeps "012-345 6789" on one line).
 *
 * The correct Guess the Pokémon answer is never here: it lives only in the Google Sheet
 * (Settings tab), so it never reaches the browser. The Guess section's own words are in guess.ts.
 */

/**
 * When each form stops taking submissions, Malaysia time with the +08:00 offset. The server
 * enforces both; after them a submission gets the `closed` message below.
 * - rsvp: when the doors close, 10pm on 12 December (event.endsAt). The page itself hides the
 *   RSVP at 10am, when the doors open (the .until-open phase class).
 * - guess: midnight going into 12 December, so guesses run up to 11:59pm on Friday 11 December
 *   (as the Guess section's sub and the T&C say); the server rejects anything after. The time is
 *   exactly the start of the `today` phase, which the .until-guess-close and .from-guess-close
 *   phase classes rely on (styles/phase.css): the form gives way to "Guesses are closed." at first
 *   paint and card 04's link to it goes. If this ever moves off midnight, those two rules must
 *   move with it.
 *   The deadline is written in these places; change them together: this value; GUESS_DEADLINE in
 *   apps-script/Code.gs (only guesses sent before it can win: paste the new Code.gs into the
 *   sheet's Apps Script, Save, then 31 Launch > Set up sheet); the "11:59pm on Friday 11 December"
 *   wording in Code.gs (its header and the Settings how-to line); guessSection.sub in guess.ts; the
 *   Guess the Pokémon line in terms.ts; and the two phase.css rules above if it moves off midnight.
 *   The README's "The deadline is in two places" has the same list.
 */
export const submissionWindows = {
  rsvp: event.endsAt,
  guess: "2026-12-12T00:00:00+08:00",
} as const;

/** Labels and errors for each field. Both forms share name, mobile and email. */
export const fieldCopy = {
  name: {
    label: "Name",
    errors: {
      required: "Enter your name.",
      short: "Enter at least 2 characters.",
      long: "Use 80 characters or fewer.",
      letters: "Enter your name in letters.",
    },
  },
  phone: {
    label: "Mobile number",
    errors: {
      required: "Enter your mobile number.",
      invalid: "Enter a mobile number like 012-345 6789 or +65 9123 4567.",
      malaysia: "Malaysian mobile numbers start with 01, like 012-345 6789.",
    },
  },
  email: {
    label: "Email",
    errors: {
      required: "Enter your email.",
      invalid: "Enter an email like name@example.com.",
      long: "Use 254 characters or fewer.",
    },
  },
  people: {
    label: "How many of you?",
    /** Option labels for the select: 1 reads `one`, 2 to 6 read `other` */
    option: { one: "Just me", other: "{n} people" },
    errors: {
      range: "Choose 1 to 6.",
    },
  },
  answer: {
    label: "Your guess",
    errors: {
      required: "Enter the Pokémon’s name.",
      long: "Use 60 characters or fewer.",
    },
  },
} as const;

/** Shared by both forms */
export const formsShared = {
  /** The honeypot field's off-screen label (never visible; people never fill it, bots do) */
  trap: "Leave this empty.",
} as const;

/** The RSVP form, in the Find us panel (#rsvp), until doors open. */
export const rsvpForm = {
  /** The block's heading (h3, under the Find us h2) and the line under it */
  title: "Tell us you’re coming.",
  line: "It helps us plan the day. You can still walk in.",
  submit: "Count me in",
  /** The button while the RSVP is on its way */
  sending: "Sending…",
  /** One line beside the button (Malaysia PDPA) */
  privacy: "We only use your details for the launch.",
  /** Network or backend failure. What the visitor typed stays in the form */
  error: "We couldn’t send that just now. Your details are still here, so try again.",
  /** The page was opened before the latest deployment, so the server no longer knows its form */
  reload: "This page has been updated since you opened it. Reload the page to send your RSVP.",
  /** The confirmation sits in the Find us panel, under its own "Add to calendar" link */
  ok: {
    title: "You’re on the list, {name}.",
    body: "See you on Saturday 12.12, any time from 10am to 10pm.",
  },
  /** Shown as a confirmation: the same person already RSVP'd (same mobile or email) */
  duplicate: {
    title: "You’re already on the list, {name}.",
    body: "We have your RSVP. See you on 12.12.",
  },
  closed: {
    title: "RSVPs are closed.",
    body: "The launch ended at 10pm on 12.12.",
  },
  /** Under a confirmation, while this device has not guessed yet and guesses are open (to 11:59pm on 11 December) */
  crossLink: ["Made your guess yet? ", { text: "Guess the Pokémon", href: "#guess" }, "."] satisfies Rich,
  /** A text button under a confirmation: it clears the form (and the remembered details) for another person */
  again: "RSVP for someone else",
  /** Shown instead of the form when JavaScript is off */
  noScript: "To RSVP, turn on JavaScript in your browser. You can still walk in.",
} as const;

/** The Guess the Pokémon form (#guess). */
export const guessForm = {
  submit: "Send my guess",
  sending: "Sending…",
  privacy: "We only use your details for Guess the Pokémon and the launch.",
  error: "We couldn’t send that just now. Your guess is still here, so try again.",
  reload: "This page has been updated since you opened it. Reload the page to send your guess.",
  ok: {
    title: "Your guess is in, {name}.",
    body: "Good luck.",
  },
  /** One guess per person (same mobile or email): the first entry stands */
  duplicate: {
    title: "You’ve already entered, {name}.",
    body: "Your first guess stands.",
  },
  closed: {
    title: "Guesses are closed.",
    body: "Winners are announced at the launch on 12.12.",
  },
  /** Under a confirmation, while this device has not RSVP'd and guesses are open (to 11:59pm on 11 December) */
  crossLink: ["Coming on 12.12? ", { text: "RSVP for the launch", href: "#rsvp" }, "."] satisfies Rich,
  again: "Enter for someone else",
  noScript: "To send a guess, turn on JavaScript in your browser.",
} as const;
