import { PhotoSlot } from "@/components/PhotoSlot";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { discover, shelf } from "@/content/discover";
import { keepTogether } from "./keepTogether";
import { ProductGrid } from "./ProductGrid";

/**
 * Discover (#discover), as a section of 31collectibles.com's home page (brief section 5):
 *
 *   h2 "Raw, graded, sealed."                                   [Shop online]   the site's "View All"
 *   the lead
 *   the singles photo, a wide rounded banner
 *   six product cards, as the site's "New Arrivals" (ProductGrid)
 *   the closing line, then the pull line
 *
 * The lead sits under the heading row rather than inside it, so on phones it keeps the full width
 * instead of the narrow column beside the button. Layout lives in discover.css.
 */
export function Discover() {
  return (
    <section id="discover" aria-labelledby="discover-title" className="discover section">
      <div className="container">
        <SectionHead
          id="discover-title"
          title={discover.title.text}
          className="discover-head"
          action={
            <ButtonLink href={discover.shopLink.href} variant="subtle" external>
              {discover.shopLink.label}
            </ButtonLink>
          }
        />
        <p className="section-sub type-body text-pretty">{keepTogether(discover.lead)}</p>

        <PhotoSlot
          slot={discover.singles}
          sizes="(min-width: 1340px) 1276px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
          className="discover-banner frame"
        />

        <ProductGrid items={shelf} />

        <div className="discover-closing">
          <p className="type-body">{discover.closing}</p>
          <p className="discover-pull type-h3 text-navy">{discover.pull}</p>
        </div>
      </div>
    </section>
  );
}
