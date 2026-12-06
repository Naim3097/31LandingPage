"use client";

import { countdown } from "@/content/cover";
import { cx } from "@/lib/cx";
import { DOORS_OPEN, partsUntil } from "@/lib/time";
import { useSecond } from "@/lib/useNow";

const pad = (n: number) => String(n).padStart(2, "0");

type PartProps = { num: string; unit: string; reserve: string; className?: string };

/**
 * One figure and its unit on the figure's baseline. The unit uses the .clock grid trick: an
 * invisible copy of the longer word (data-reserve) shares its cell, so "day" and "days" take the
 * same width and nothing beside it moves.
 */
function Part({ num, unit, reserve, className }: PartProps) {
  return (
    <span className={cx("count-part", className)}>
      <span className="count-num type-figure">{num}</span>
      <span className="count-unit clock" data-reserve={reserve}>
        <span>{unit}</span>
      </span>
    </span>
  );
}

/**
 * The Find us countdown to doors open (12 December 2026, 10am Malaysia time), under the "Doors
 * open in" lead: days, hours, minutes and seconds as white figures (Figtree 600, tabular), each
 * unit on its figure's baseline. DOORS_OPEN is an absolute instant, so the visitor's own time
 * zone never matters. Days are 24-hour blocks; on launch day (0 days) the days part goes.
 *
 * The server and the hydration pass render placeholder figures, kept invisible (data-live
 * "false") so the row's box is reserved; the live figures follow right after hydration and tick
 * every second. aria-hidden: the EventClock line in the standfirst ("Doors open in 6 days.") stays
 * in the page, visually hidden, as its static summary, so nothing is announced every second.
 * Shown only in the before and today phases, and the seconds go under reduced motion (event.css).
 * The parts sit in two pairs so a row too narrow for all four breaks 2 + 2, never 3 + 1.
 */
export function Countdown() {
  const second = useSecond();
  const live = second !== 0;
  const { days, hours, minutes, seconds } = live
    ? partsUntil(DOORS_OPEN, second * 1000)
    : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return (
    <p className="count" aria-hidden="true" data-live={live ? "true" : "false"}>
      <span className="count-pair">
        {!live || days > 0 ? (
          <Part
            num={String(days)}
            unit={days === 1 ? countdown.day.one : countdown.day.other}
            reserve={countdown.day.other}
          />
        ) : null}
        <Part num={pad(hours)} unit={hours === 1 ? countdown.hour.one : countdown.hour.other} reserve={countdown.hour.other} />
      </span>
      <span className="count-pair">
        <Part num={pad(minutes)} unit={countdown.minute} reserve={countdown.minute} />
        <Part num={pad(seconds)} unit={countdown.second} reserve={countdown.second} className="count-sec" />
      </span>
    </p>
  );
}
