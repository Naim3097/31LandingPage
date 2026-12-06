import { Fragment, type ReactElement, type ReactNode } from "react";
import { backCover, type DetailRow } from "@/content/backcover";
import { event } from "@/content/event";

/**
 * The feature row under the hero, in the site's pattern (its "Fast Shipping / Daily Updates /
 * Secure Payments / Price History" row): four items, each a 40px outline icon in navy beside a
 * title (18/28 500 navy) and a short grey line (14/20).
 *
 * The four event facts already on the page, with the Find us panel's own terms as the titles:
 * Date, Hours, Where, Entry. "Where" is the short address (street and locality, without the
 * postcode) so it stays a two-line feature line, as the brief lists it. Entry has a before-doors
 * version ("Walk in. RSVP if you can.") that gives way to its value at 10am (.until-open /
 * .from-open), as in the Find us panel.
 */

type Fact = { term: string; value: string; valueUntilOpen?: string; icon: ReactElement };
type Draft = { term?: string; value?: string; valueUntilOpen?: string; icon: ReactElement };

/** A row of the Find us details, by its term. */
function detail(term: string): DetailRow | undefined {
  const rows: readonly DetailRow[] = backCover.details;
  return rows.find((row) => row.term === term);
}

const drafts: Draft[] = [
  { term: detail("Date")?.term, value: event.dateLong, icon: <CalendarIcon /> },
  { term: detail("Hours")?.term, value: event.hours, icon: <ClockIcon /> },
  {
    term: detail("Where")?.term,
    value: `${event.venue.streetAddress}, ${event.venue.locality}`,
    icon: <PinIcon />,
  },
  {
    term: detail("Entry")?.term,
    value: detail("Entry")?.value,
    valueUntilOpen: detail("Entry")?.valueUntilOpen,
    icon: <DoorIcon />,
  },
];

/** Only the facts whose term and value exist in content */
const facts = drafts.filter((fact): fact is Fact => Boolean(fact.term && fact.value));

export function CoverFeatures() {
  return (
    <ul className="cover-features">
      {facts.map((fact) => (
        <li key={fact.term} className="cover-feature">
          {fact.icon}
          <div className="cover-feature-text">
            <p className="type-h3 text-navy">{fact.term}</p>
            <p className="type-small">
              {fact.valueUntilOpen ? (
                <>
                  <span className="until-open">
                    <Phrases text={fact.valueUntilOpen} />
                  </span>
                  <span className="from-open">
                    <Phrases text={fact.value} />
                  </span>
                </>
              ) : (
                <Phrases text={fact.value} />
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Wraps only between phrases: after a comma ("Level 1, Menara 8trium," / "Bandar Sri
 * Damansara") or a full stop ("Walk in." / "Nothing to book."), never inside a name.
 */
export function Phrases({ text }: { text: string }) {
  return text.split(/(?<=[,.])\s+/).map((phrase, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      <span className="cover-phrase">{phrase}</span>
    </Fragment>
  ));
}

/* ---------- Icons: the site's outline style (24px grid, 1.5 stroke, round ends), drawn here ---------- */

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="cover-feature-icon"
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function CalendarIcon() {
  return (
    <Icon>
      <rect x="2.75" y="4.5" width="18.5" height="16.75" rx="4" />
      <path d="M7.5 2.75v3.5M16.5 2.75v3.5M2.75 9.75h18.5" />
      <path d="M7.75 14h.01M12 14h.01M16.25 14h.01M7.75 17.5h.01M12 17.5h.01" />
    </Icon>
  );
}

function ClockIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 7.5V12l2.75 2.75" />
    </Icon>
  );
}

function PinIcon() {
  return (
    <Icon>
      <path d="M12 21.25s7.25-6.1 7.25-11.5a7.25 7.25 0 1 0-14.5 0c0 5.4 7.25 11.5 7.25 11.5Z" />
      <circle cx="12" cy="9.75" r="2.75" />
    </Icon>
  );
}

function DoorIcon() {
  return (
    <Icon>
      <path d="M5.75 21.25V5.25a2.5 2.5 0 0 1 2.5-2.5h7.5a2.5 2.5 0 0 1 2.5 2.5v16" />
      <path d="M3.25 21.25h17.5M14.75 11.5v1.75" />
    </Icon>
  );
}
