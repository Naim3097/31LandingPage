import { getImageProps } from "next/image";
import { heroMedia, type HeroMedia } from "@/content/assets";
import { event } from "@/content/event";
import { DaysToGo } from "./DaysToGo";
import { HeroVideo } from "./HeroVideo";

/** Footage backdrop: poster paints first, video fades in when ready, overlays keep text readable. */
function HeroFootage({ media }: { media: HeroMedia }) {
  const common = { alt: "", sizes: "100vw", fill: true, quality: 75 } as const;
  const portraitSrcSet = media.portrait.poster ? getImageProps({ ...common, src: media.portrait.poster }).props.srcSet : undefined;
  const landscape = media.landscape.poster
    ? getImageProps({ ...common, src: media.landscape.poster, loading: "eager", fetchPriority: "high" }).props
    : null;

  return (
    <>
      {landscape ? (
        <picture>
          {portraitSrcSet ? <source media="(orientation: portrait)" srcSet={portraitSrcSet} /> : null}
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes from getImageProps (decorative poster) */}
          <img {...landscape} className="object-cover" />
        </picture>
      ) : null}
      <HeroVideo landscape={media.landscape.sources} portrait={media.portrait.sources} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-ink-950 from-30% via-ink-950/70 to-transparent md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink-950/95 via-ink-950/55 to-transparent md:block" />
      </div>
    </>
  );
}

/** Used until footage is supplied: brand light and a large outlined "31". */
function HeroGraphic() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_18%,rgb(124_58_237/0.26),transparent_70%),radial-gradient(45%_40%_at_100%_100%,rgb(249_184_9/0.1),transparent_70%)]" />
      <span className="absolute top-[11%] right-[-0.06em] -skew-x-[8deg] font-display text-[clamp(16rem,66vw,40rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.11)] md:top-1/2 md:-translate-y-1/2">
        31
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950">
      {heroMedia ? <HeroFootage media={heroMedia} /> : <HeroGraphic />}

      <div className="relative z-10 container-x flex flex-1 flex-col justify-end pt-28 pb-14 md:justify-center md:pb-20">
        <div className="max-w-[38rem]">
          <h1 id="hero-title" className="type-display">
            <span className="sr-only">{event.brand} </span>Launch Day
          </h1>
          <p className="mt-3 type-figure text-[clamp(2.6rem,11vw,4.75rem)] text-sun-500">
            <time dateTime={event.date}>{event.dateDisplay}</time>
          </p>

          <p className="mt-8 text-xl leading-snug font-semibold text-white md:text-2xl">{event.tagline}</p>
          <p className="mt-2 type-lead">{event.heroLead}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#rsvp" className="btn btn-lg btn-primary">
              RSVP now
            </a>
            <a href="#deals" className="btn btn-lg btn-secondary">
              See the deals
            </a>
          </div>

          <div className="mt-6 space-y-1 type-label">
            <p>
              {event.dateLong}
              {event.hours ? `, ${event.hours}` : ""}
              <DaysToGo date={event.date} />
            </p>
            <p>
              {event.venue.short} ·{" "}
              <a href="#visit" className="underline decoration-white/30 underline-offset-4 hover:text-white">
                Directions
              </a>{" "}
              · Walk-ins welcome
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
