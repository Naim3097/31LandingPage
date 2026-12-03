import { cafeGallery } from "@/content/assets";
import { event } from "@/content/event";
import { cafeIntro } from "@/content/upcoming";
import { MediaSlot } from "../MediaSlot";
import { CtaRow, Section, SectionHeader } from "../Section";
import { SocialHandleLinks } from "../Social";

/** Real photos of the café, then where to find it. */
export function Cafe() {
  const [feature, ...rest] = cafeGallery;
  return (
    <Section id="cafe" tone="alt" labelledBy="cafe-title">
      <SectionHeader id="cafe-title" title="A café for collectors" intro={cafeIntro} />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        <MediaSlot
          asset={feature}
          className="col-span-2 aspect-[4/3] rounded-2xl md:row-span-2 md:aspect-auto"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        {rest.map((asset) => (
          <MediaSlot key={asset.label} asset={asset} className="aspect-square rounded-2xl" sizes="(min-width: 768px) 25vw, 50vw" />
        ))}
      </div>

      <div id="visit" aria-labelledby="visit-title" className="mt-10 card scroll-mt-24 md:mt-14">
        <div className="grid gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:gap-10 md:p-8">
          <div>
            <h3 id="visit-title" className="type-h3">
              Find us
            </h3>
            <address className="mt-3 text-[1.0625rem] leading-relaxed text-white not-italic">{event.venue.address}</address>
            <p className="mt-2 type-small">
              Launch day: {event.dateLong}
              {event.hours ? `, ${event.hours}` : ""}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
              <a href={event.venue.mapUrl} target="_blank" rel="noopener" className="btn btn-secondary">
                Google Maps
              </a>
              <a href={event.venue.wazeUrl} target="_blank" rel="noopener" className="btn btn-secondary">
                Waze
              </a>
            </div>
          </div>
          <div className="border-t border-line pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <p className="type-label">Follow the countdown</p>
            <SocialHandleLinks className="mt-3" />
          </div>
        </div>
      </div>

      <CtaRow text="See it for yourself on 12.12." />
    </Section>
  );
}
