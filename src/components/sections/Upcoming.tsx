import { event } from "@/content/event";
import { upcomingPromos } from "@/content/upcoming";
import { cx } from "@/lib/cx";
import { Section, SectionHeader } from "../Section";

/** Post-launch promotions: one quiet panel so it never competes with launch day. */
export function Upcoming() {
  const follow = event.socials.length
    ? `Follow ${event.socials.map((s) => `${s.handle} on ${s.label}`).join(" and ")} for dates and details.`
    : "Follow us on Instagram and TikTok for dates and details.";

  return (
    <Section id="whats-next" tone="alt" labelledBy="next-title">
      <SectionHeader id="next-title" title="After launch day" intro={`Two more promotions are lined up. ${follow}`} />
      <div className="card grid md:grid-cols-2">
        {upcomingPromos.map((promo, i) => (
          <article
            key={promo.id}
            aria-labelledby={`up-${promo.id}`}
            className={cx("p-6 md:p-8", i > 0 && "border-t border-line md:border-t-0 md:border-l")}
          >
            <h3 id={`up-${promo.id}`} className="type-h3">
              {promo.title}
            </h3>
            <dl className="mt-4 divide-y divide-line">
              {promo.details.map((d) => (
                <div key={d.label} className="grid gap-0.5 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="type-label">{d.label}</dt>
                  <dd className="text-[0.9375rem] text-white">{d.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </Section>
  );
}
