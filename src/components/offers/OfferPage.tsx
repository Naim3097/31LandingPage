import type { CSSProperties } from "react";
import { Figure } from "@/components/ui/Figure";
import { Render } from "@/components/ui/Render";
import { Tally } from "@/components/ui/Tally";
import { offersSection, type Offer } from "@/content/offers";

/**
 * Canvas widths for the box heights in offers.css (210px below 1024px, 270px from 1024px), so
 * both boxes stand the same height. The caps hold: the 30th Celebration canvas 294 / 378px
 * (400px or less); the Delta Reign box 221 / 283px wide (221px phone, 284px desktop).
 */
const RENDER_SIZES: Record<Offer["id"], string> = {
  celebration: "(min-width: 1024px) 378px, 294px",
  delta: "(min-width: 1024px) 338px, 263px",
};

/**
 * One offer, in the language of the site's product page: the big image tile, the set tag, the
 * title, the price, then the details.
 *
 *   tile with the render (never mirrored, never over its cap)
 *   tag "Launch day only"
 *   h3 the product name
 *   RM279  RM399 (struck)            aria-hidden: the visually hidden srPrices says both
 *   You save RM120, or 30%
 *   the detail line
 *   50 units at this price.
 *   the tally (static, aria-hidden)
 *   the foot line, under a hairline; Terms at its right goes to #terms-etb (both ETBs' entry)
 *
 * The DOM leads with the h3 and the hidden price sentence, so assistive tech hears the name
 * first; grid rows put the tile and the tag back above it (offers.css).
 */
export function OfferPage({ offer }: { offer: Offer }) {
  const box = offer.render.box ?? { x: 0, y: 0, w: offer.render.width, h: offer.render.height };
  // Canvas width per px of box height: the render is sized by its box, not its canvas
  const renderVars = { "--k-cw": offer.render.width / box.h } as CSSProperties;
  const nameId = `offer-${offer.id}-name`;

  return (
    <article aria-labelledby={nameId} className="offer">
      <h3 id={nameId} className="offer-name">
        {offer.name}
      </h3>
      <p className="sr-only">{offer.srPrices}</p>

      <div className="tile offer-tile">
        <Render asset={offer.render} sizes={RENDER_SIZES[offer.id]} className="offer-render" style={renderVars} />
      </div>

      <p className="offer-tag">
        <span className="tag">{offersSection.tag}</span>
      </p>

      <p className="offer-price">
        <Figure
          hidden
          prefix={offer.price.currency}
          value={offer.price.figure}
          unit={<s>{offer.normalPrice.text}</s>}
          numClassName="offer-now text-navy"
          unitClassName="offer-was"
        />
      </p>
      <p className="offer-saving">{offer.saving.text}</p>

      <p className="offer-detail type-body">{offer.detail}</p>

      <p className="offer-units">
        <Figure
          value={offer.units.figure}
          unit={offer.units.line}
          numClassName="offer-units-num text-navy"
          unitClassName="type-body"
        />
      </p>
      <Tally count={offer.units.count} perRow={offer.units.perRow} className="offer-tally" />

      <p className="offer-foot type-small">
        <span className="until-after">{offer.foot.during}</span>
        <span className="when-after">{offer.foot.after}</span>
        <a href={offersSection.terms.etbHref} className="link-inline offer-terms">
          {offersSection.terms.label}
          <span className="sr-only">
            {offersSection.terms.hiddenFor}
            {offer.name}
          </span>
        </a>
      </p>
    </article>
  );
}
