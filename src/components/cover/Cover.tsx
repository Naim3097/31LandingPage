import { getImageProps } from "next/image";
import { EventClock } from "@/components/time/EventClock";
import { ButtonLink } from "@/components/ui/Button";
import { heroMedia } from "@/content/assets";
import { cover } from "@/content/cover";
import { event } from "@/content/event";
import { CoverCards } from "./CoverCards";
import { CoverFeatures, Phrases } from "./CoverFeatures";
import { FILM_PORTRAIT_QUERY } from "./film";
import { HeroVideo } from "./HeroVideo";

/**
 * The hero (#top), in the layout of the main site's home hero:
 * - The banner: rounded 10px, about two thirds wide, the film behind a dark left-to-right
 *   gradient, the copy on the left: the label (the site's "New Arrival" line, in yellow), the
 *   white h1, the impactful "12.12" with "2026" beside it, the cover line, the EventClock meta
 *   line and the two pill buttons. The film's Pause/Play control sits in a corner.
 * - The two side cards (CoverCards), one per offer, pale teal and beige.
 * - The feature row under it (CoverFeatures): date, hours, where, entry.
 * Phones and tablets: the banner full width, the two cards side by side under it.
 *
 * Layers inside the banner, bottom to top: the poster <picture> (the LCP image), the film,
 * the gradient, the copy, the control (z-index in cover.css). HeroVideo comes last in the DOM
 * so the control follows the buttons in the focus order.
 *
 * After 10pm on 12 December (html[data-phase="after"], set before first paint) the cover line
 * and the buttons swap through the phase classes, the side cards hide with the Offers section
 * and the banner takes the full width; EventClock switches the meta line.
 */
export function Cover() {
  return (
    <section id="top" aria-labelledby="cover-title" className="cover">
      <div className="container">
        <div className="cover-grid">
          <div className="cover-banner on-dark">
            <CoverPoster />
            <span aria-hidden="true" className="cover-media cover-scrim" />

            <div className="cover-copy">
              <p className="cover-label">{cover.label}</p>
              <h1 id="cover-title" tabIndex={-1} className="cover-h1 type-h1">
                {cover.h1.text}
                <span className="sr-only">{cover.h1.srSuffix}</span>
              </h1>
              {/* The h1 carries the date for assistive tech */}
              <p aria-hidden="true" className="cover-date">
                <span className="cover-date-day">{cover.date}</span>
                <span className="cover-date-year">{cover.year}</span>
              </p>
              <p className="cover-line">
                <span className="until-after lg:hidden">
                  <Phrases text={cover.linePhone} />
                </span>
                <span className="until-after hidden lg:inline">
                  <Phrases text={cover.lineDesktop} />
                </span>
                <span className="when-after">
                  <Phrases text={cover.lineAfter} />
                </span>
              </p>
              <p className="cover-meta">
                <EventClock variant="cover" />
              </p>
              <div className="cover-actions">
                <ButtonLink href={cover.buttons.offers.href} pill className="until-after">
                  {cover.buttons.offers.label}
                </ButtonLink>
                <ButtonLink href={cover.buttons.findUs.href} pill variant="outline-white" className="until-after">
                  {cover.buttons.findUs.label}
                </ButtonLink>
                {/* After the launch: "Find us" alone, in the primary style */}
                <ButtonLink href={cover.buttons.findUs.href} pill className="when-after">
                  {cover.buttons.findUs.label}
                </ButtonLink>
              </div>
            </div>

            <HeroVideo media={heroMedia} labels={cover.film} />
          </div>

          <CoverCards />
        </div>

        <CoverFeatures />
      </div>
    </section>
  );
}

/**
 * Frame 0 of the film, per master, through getImageProps in a <picture>: the portrait source
 * wins on narrow phones (FILM_PORTRAIT_QUERY, the same rule HeroVideo uses). Eager with high
 * fetch priority at quality 60: it is the LCP image. Portrait sizes are the banner's width (the
 * container's, less its 20px padding each side), so 3x phones get the 1080w file: reduced-motion
 * and Save-Data visitors keep this poster for good. Landscape sizes follow the banner: two
 * thirds of the row from 1024px, or the whole row once the server renders the after state (the
 * side cards are gone). Decorative, so the alt is empty.
 */
function CoverPoster() {
  const common = { alt: "", fill: true, quality: 60, loading: "eager", fetchPriority: "high" } as const;
  const portrait = getImageProps({ ...common, src: heroMedia.portrait.poster, sizes: "calc(100vw - 40px)" }).props;
  const landscape = getImageProps({
    ...common,
    src: heroMedia.landscape.poster,
    sizes: event.launchOver
      ? "(min-width: 1340px) 1276px, 100vw"
      : "(min-width: 1340px) 851px, (min-width: 1024px) 64vw, 100vw",
  }).props;
  return (
    <picture className="cover-media cover-poster">
      <source media={FILM_PORTRAIT_QUERY} srcSet={portrait.srcSet} sizes={portrait.sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt ("") comes from getImageProps */}
      <img {...landscape} className="cover-poster-img" />
    </picture>
  );
}
