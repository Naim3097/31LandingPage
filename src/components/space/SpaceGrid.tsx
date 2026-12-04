import { PhotoSlot, SlotCaption } from "@/components/PhotoSlot";
import type { SpaceSlots } from "@/content/assets";

/** Rendered widths (space.css): from 768px the aperture is 851 of 1276px, the pair photos
 *  (405 - 20) / 2 and the café photo 405; below 768px the aperture and the café photo run the
 *  container's width and the pair photos half of it.
 *  `pairWide` is the back photo of the pair: its phone file is 3:2, so the 4:5 tile below 768px
 *  (and the about 3:4 cell from 768px) crops it from a picture almost twice the tile's width
 *  (1.875 x the tile below 768px, 1.5 x the cell's height above it); its desktop file is 4:5,
 *  drawn at the 258px cell height from 1340px (206px wide). */
const SIZES = {
  main: "(min-width: 1340px) 851px, (min-width: 768px) 63vw, calc(100vw - 40px)",
  pair: "(min-width: 1340px) 193px, (min-width: 768px) 14vw, calc(50vw - 26px)",
  pairWide: "(min-width: 1340px) 206px, (min-width: 1024px) 15vw, (min-width: 768px) 28vw, calc(94vw - 49px)",
  cafe: "(min-width: 1340px) 405px, (min-width: 768px) 30vw, calc(100vw - 40px)",
} as const;

/**
 * The photos of the space (standIn and real modes) in a grid that mirrors the hero's
 * proportions, each in the site's rounded frame (radius 10px).
 *
 * From 768px (where the site's hero becomes its bento): the aperture photo large on the left, as
 * the hero banner; the right column holds two rows, as the hero's two side cards: the pair side
 * by side on top, the café photo below, and the café line under the café photo. Below 768px:
 * the same order in one column, the pair side by side. Layout in space.css.
 *
 * Captions (SlotCaption) render in real mode only, under their photo; stand-ins never get one.
 * The café line is the section's copy, not a caption, so it is plain text beside the photo.
 */
export function SpaceGrid({ slots, cafeLine }: { slots: SpaceSlots; cafeLine: string }) {
  return (
    <div className="space-grid">
      <PhotoSlot slot={slots.aperture} sizes={SIZES.main} className="frame space-main" />
      <SlotCaption slot={slots.aperture} className="space-main-caption" />

      <div className="space-pair">
        {[slots.pairBack, slots.pairFront].map((slot) => (
          <div key={slot.src} className="space-pair-tile">
            <PhotoSlot
              slot={slot}
              sizes={slot === slots.pairBack ? SIZES.pairWide : SIZES.pair}
              className="frame space-pair-photo"
            />
            <SlotCaption slot={slot} className="space-caption" />
          </div>
        ))}
      </div>

      <PhotoSlot slot={slots.cafe} sizes={SIZES.cafe} className="frame space-cafe" />
      <div className="space-cafe-text">
        <p className="type-h3 text-navy">{cafeLine}</p>
        <SlotCaption slot={slots.cafe} className="space-caption" />
      </div>
    </div>
  );
}
