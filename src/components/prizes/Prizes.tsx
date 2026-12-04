import { SectionHead } from "@/components/ui/SectionHead";
import { prizesSection, prizesSub } from "@/content/prizes";
import { Coda } from "./Coda";
import { Ledger } from "./Ledger";

/**
 * Prizes (#prizes), brief section 8: a standard white section. The h2 and the sub, then the prize
 * ledger as a clean table (the lots under their own rule, the footnote), then the coda card.
 */
export function Prizes() {
  return (
    <section id="prizes" aria-labelledby="prizes-title" className="section">
      <div className="container">
        <SectionHead id="prizes-title" title={prizesSection.title.text}>
          <p className="section-sub type-body">{prizesSub}</p>
        </SectionHead>
        <Ledger />
        <Coda />
      </div>
    </section>
  );
}
