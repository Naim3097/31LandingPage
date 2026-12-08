import { KeepTogether } from "@/components/activities/KeepTogether";
import { Figure } from "@/components/ui/Figure";
import { offersSection, type Deal } from "@/content/offers";

/**
 * One of the four deals under the ETBs: text-led, on the ETB tile's grey, the deal itself as
 * the figure where the ETBs have their render.
 *
 *   h3 the deal's name
 *   12% off                          a percentage reads as it is
 *   RM20  RM25 (struck)              a price is aria-hidden: the visually hidden srPrices says both
 *   the detail line, then the sets line (if any)
 *   Launch day only          Terms   the foot, under a hairline; Terms goes to #terms-{id}
 *
 * Side by side, the deals share four rows (subgrid, offers.css), so names, figures and feet
 * line up across a row. Hyphenated words ("Half-Price", "EB-05", "OP-18") never break.
 */
export function DealCard({ deal }: { deal: Deal }) {
  const nameId = `deal-${deal.id}-name`;
  const { figure } = deal;

  return (
    <article aria-labelledby={nameId} className="deal">
      <h3 id={nameId} className="deal-name">
        <KeepTogether text={deal.name} />
      </h3>
      {figure.kind === "price" ? <p className="sr-only">{figure.srPrices}</p> : null}

      <p className="deal-price">
        {figure.kind === "price" ? (
          <Figure
            hidden
            prefix={figure.currency}
            value={figure.figure}
            unit={<s>{figure.normalPrice.text}</s>}
            numClassName="deal-now text-navy"
            unitClassName="deal-unit"
          />
        ) : (
          <Figure value={figure.value} unit={figure.unit} numClassName="deal-now text-navy" unitClassName="deal-unit" />
        )}
      </p>

      <div className="deal-body">
        <p className="deal-detail type-body">
          <KeepTogether text={deal.detail} />
        </p>
        {deal.sets ? (
          <p className="deal-sets type-body">
            <KeepTogether text={deal.sets} />
          </p>
        ) : null}
      </div>

      <p className="deal-foot type-small">
        <span>{offersSection.dealFoot}</span>
        <a href={`#terms-${deal.id}`} className="link-inline offer-terms">
          {offersSection.terms.label}
          <span className="sr-only">
            {offersSection.terms.hiddenFor}
            {deal.name}
          </span>
        </a>
      </p>
    </article>
  );
}
