import { Unbroken } from "@/components/prizes/Unbroken";
import { backCover } from "@/content/backcover";

/**
 * The event details on the dark panel, in the site's information-table language: a <dl> of
 * term / value rows between white 15% hairlines (.rows inside .on-dark), with a line above and
 * below. Term 14px white at 72%, value 16px 500 white. The website value is a link (new tab,
 * rel="noopener") whose target is 44px tall without changing the row. Layout: event.css.
 */
export function EventDetails() {
  return (
    <dl className="event-details rows">
      {backCover.details.map((row) => (
        <div key={row.term} className="event-row">
          <dt className="event-term">{row.term}</dt>
          <dd className="event-value">
            {row.href ? (
              <a href={row.href} target="_blank" rel="noopener" className="event-link">
                {row.value}
              </a>
            ) : (
              <Unbroken text={row.value} separator=", " />
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
