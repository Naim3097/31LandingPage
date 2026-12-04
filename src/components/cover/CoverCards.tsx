import type { CSSProperties } from "react";
import { Render } from "@/components/ui/Render";
import type { RenderAsset } from "@/content/assets";
import { cover } from "@/content/cover";
import { offers } from "@/content/offers";
import { cx } from "@/lib/cx";

/**
 * The hero's two side cards, in the site's language (its "Raw Cards" / "Sealed Product" cards):
 * pale teal then beige, radius 10px, the title top left in 600 #606882, the launch price at the
 * foot of the text column, the render on the right (under the price on phones). One card per
 * offer, each a link to #offers. The old desktop callout ("RM279" / "30th Celebration ETB.")
 * lives on in the first card: its title is the callout's text (content/cover.ts `cards`).
 *
 * Hidden after the launch with the Offers section they point to (.until-after); cover.css then
 * gives the banner the full width.
 */

const TONES = ["bg-teal", "bg-beige"] as const;

/**
 * The renders' canvases carry transparent margins (the 30th Celebration box is 76% of its
 * canvas, Delta Reign 84%). Scaled from the measured box, both products fill 90% of the
 * image column, so the two cards show them at the same size. Never past 1.25x, so a render
 * stays well under the size its file allows.
 */
function renderScale({ width, box }: RenderAsset) {
  return box ? Math.min(1.25, (0.9 * width) / box.w).toFixed(3) : "1";
}

export function CoverCards() {
  return (
    <div className="cover-cards until-after">
      {offers.map((offer, i) => (
        <a key={offer.id} href={cover.buttons.offers.href} className={cx("cover-card", TONES[i % TONES.length])}>
          {/* The card is a size container: the body lays out by the card's own width */}
          <span className="cover-card-body">
            <span className="cover-card-text">
              <span className="cover-card-title">{cover.cards[offer.id]}</span>{" "}
              {/* The space keeps the link's name "… ETB. RM279"; a flex container drops it from layout */}
              <span className="cover-card-price type-figure">
                {offer.price.currency}
                {offer.price.figure}
              </span>
            </span>
            {/* Decorative: the card's title names the product. Sizes are the scaled widths (cover.css). */}
            <Render
              asset={offer.render}
              alt=""
              eager
              sizes="(min-width: 1024px) 188px, (min-width: 768px) 230px, 155px"
              className="cover-card-render"
              style={{ "--render-scale": renderScale(offer.render) } as CSSProperties}
            />
          </span>
        </a>
      ))}
    </div>
  );
}
