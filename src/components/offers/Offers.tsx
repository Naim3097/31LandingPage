import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { deals, offers, offersSection } from "@/content/offers";
import { DealCard } from "./DealCard";
import { OfferPage } from "./OfferPage";

/**
 * Offers (#offers), the price section (brief section 6): a white section, as the site's product
 * page, with Activities' grey band after it. The h2 and its sub, the two ETBs in the product
 * page's language (#F6F7FB image tiles; side by side from 768px, stacked on phones), then the
 * four deals, text-led on the same grey (stacked on phones, 2 x 2 from 768px, 4 across from
 * 1280px), then the closing line and Find us. Each of the six links to its own T&C entry
 * ("Terms" in its foot). No auction words anywhere in this section.
 *
 * After 10pm on 12 December the whole section is hidden (.until-after), Terms links and all.
 * Layout lives in offers.css.
 */
export function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="offers section until-after">
      <div className="container">
        <SectionHead id="offers-title" title={offersSection.title.text}>
          <p className="section-sub type-note text-pretty">{offersSection.sub}</p>
        </SectionHead>

        <div className="offers-grid">
          {offers.map((offer) => (
            <OfferPage key={offer.id} offer={offer} />
          ))}
        </div>

        <div className="deals">
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>

        <div className="offers-closing">
          <p className="type-h3 text-navy">
            <span className="until-after">{offersSection.closing.during}</span>
            <span className="when-after">{offersSection.closing.after}</span>
          </p>
          <ButtonLink href={offersSection.button.href}>{offersSection.button.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
