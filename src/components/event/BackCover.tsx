import { PhotoSlot } from "@/components/PhotoSlot";
import { Unbroken } from "@/components/prizes/Unbroken";
import { EventClock } from "@/components/time/EventClock";
import { ButtonLink } from "@/components/ui/Button";
import { backCover } from "@/content/backcover";
import { EventDetails } from "./EventDetails";

/**
 * Find us (#find-us), brief section 9: the site's newsletter banner, larger. A rounded 12px panel
 * with the blurred backdrop (blur and darkening baked into the file) under a dark navy overlay.
 *
 * Left: the white h2, the EventClock standfirst and, at the bottom, the closing '12.12' (yellow,
 * Figtree 600, shown whole). Right: the details, the yellow Google Maps button, the Waze outline
 * button, 'Add to calendar' (a white text link) and the recap. Phone and tablet: one column in
 * the same panel, the closing '12.12' last. After 10pm on 12 December (html[data-phase="after"])
 * 'Add to calendar' and the recap are hidden (.until-after). Layout: event.css.
 */
export function BackCover() {
  const [maps, waze] = backCover.buttons;
  return (
    <section id="find-us" aria-labelledby="find-us-title" className="section">
      <div className="container">
        <div className="event-panel on-dark">
          <PhotoSlot
            slot={backCover.backdrop}
            fill
            quality={60}
            sizes="(min-width: 1024px) 1280px, 540px"
            className="event-backdrop"
          />
          <div className="event-body">
            <div className="event-head">
              <h2 id="find-us-title" tabIndex={-1} className="event-title">
                {backCover.title.text}
              </h2>
              <p className="event-standfirst type-body">
                <EventClock variant="event" />
              </p>
            </div>

            <div className="event-info">
              <EventDetails />
              <div className="event-actions">
                <ButtonLink href={maps.url} external>
                  {maps.label}
                </ButtonLink>
                <ButtonLink href={waze.url} external variant="outline-white">
                  {waze.label}
                </ButtonLink>
                <a href={backCover.calendar.url} className="link event-calendar until-after">
                  {backCover.calendar.label}
                </a>
              </div>
              <p className="event-recap type-small until-after">
                <Unbroken text={backCover.recap} separator=", " />
              </p>
            </div>

            <p aria-hidden="true" className="event-close type-figure">
              {backCover.closingDate}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
