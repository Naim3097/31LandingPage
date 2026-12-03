import { deals, type Deal } from "@/content/promotions";
import { MediaSlot } from "../MediaSlot";
import { CtaRow, Section, SectionHeader } from "../Section";

function DealCard({ deal }: { deal: Deal }) {
  const { offer } = deal;
  return (
    <article aria-labelledby={`deal-${deal.id}`} className="card flex flex-col overflow-hidden">
      <MediaSlot asset={deal.image} className="aspect-[4/3]" sizes="(min-width: 640px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <h3 id={`deal-${deal.id}`} className="type-h3">
          {deal.name}
        </h3>
        {offer.kind === "price" ? (
          <>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
              <span className="type-figure text-[2.75rem] text-sun-500 md:text-[3.25rem]">
                <span className="sr-only">Launch price </span>RM{offer.price}
              </span>
              <s className="text-lg leading-none font-medium text-dim">
                <span className="sr-only">Usual price </span>RM{offer.originalPrice}
              </s>
            </p>
            <p className="mt-3 type-small">
              Save RM{offer.originalPrice - offer.price} · {offer.quantity} units available
            </p>
          </>
        ) : (
          <>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
              <span className="type-figure text-[2.75rem] text-sun-500 md:text-[3.25rem]">{offer.percent}% off</span>
            </p>
            <p className="mt-3 type-small">{offer.appliesTo}</p>
          </>
        )}
      </div>
    </article>
  );
}

export function Deals() {
  return (
    <Section id="deals" labelledBy="deals-title">
      <SectionHeader
        id="deals-title"
        title="Launch-day deals"
        intro="These prices are for 12 December only. ETB stock is limited, so come early."
      />
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
        {deals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>
      <CtaRow text="Coming for the deals? RSVP and you're in the lucky draw too." />
    </Section>
  );
}
