import { cafeGallery } from "@/content/assets";
import { cafeIntro } from "@/content/upcoming";
import { MediaSlot } from "../MediaSlot";
import { CtaRow, Section, SectionHeader } from "../Section";

/** Real photos of the café. One large shot plus four supporting shots. */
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
      <CtaRow text="See it for yourself on 12.12." />
    </Section>
  );
}
