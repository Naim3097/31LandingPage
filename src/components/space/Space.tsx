import { bindNumerals } from "@/components/intro/bindNumerals";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SectionHead } from "@/components/ui/SectionHead";
import { spaceSection } from "@/content/space";
import { SpaceGrid } from "./SpaceGrid";

/**
 * The space (#space), brief section 4: a standard section in the site's language. A Server
 * Component: the mode comes from content/assets.ts (VERCEL_ENV is server-side).
 *
 * The h2 and the body (16/24 #606882), then the photos in the site's rounded image style:
 * - real: 31's photos in all four slots, with their captions (SpaceGrid).
 * - standIn: the stand-ins, no captions (previews and local only; production never runs it).
 * - noPhoto: the aperture (hero_seq_4) alone, full width. No pair, no café line.
 */
export function Space() {
  const { mode, slots, apertureNoPhoto, title, body, cafeLine } = spaceSection;

  return (
    <section id="space" aria-labelledby="space-title" className="section">
      <div className="container">
        <SectionHead id="space-title" title={title.text}>
          <p className="section-sub type-body">{bindNumerals(body)}</p>
        </SectionHead>

        {mode === "noPhoto" ? (
          <PhotoSlot
            slot={apertureNoPhoto}
            sizes="(min-width: 1340px) 1276px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
            className="frame space-solo"
          />
        ) : (
          <SpaceGrid slots={slots} cafeLine={cafeLine} />
        )}
      </div>
    </section>
  );
}
