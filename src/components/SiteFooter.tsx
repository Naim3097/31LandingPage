import { event } from "@/content/event";
import { Logo } from "./Logo";

export function SiteFooter() {
  const location = event.venue.address ?? event.venue.area;
  const venue = [event.venue.name, location].filter(Boolean).join(", ");

  return (
    <footer className="border-t border-line bg-ink-950 pt-14 pb-32 md:pb-14">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-xs type-small">A café and trading card spot for collectors, players and anyone who loves the hobby.</p>
        </div>

        <div>
          <h2 className="type-label">Launch Day</h2>
          <ul className="mt-3 space-y-2 text-[0.9375rem] text-white">
            <li>
              {event.dateLong}
              {event.hours ? `, ${event.hours}` : ""}
            </li>
            <li>
              {event.venue.mapUrl ? (
                <a href={event.venue.mapUrl} target="_blank" rel="noopener" className="text-link">
                  {venue}
                </a>
              ) : (
                venue
              )}
            </li>
            <li>Walk-ins welcome</li>
          </ul>
        </div>

        <div>
          <h2 className="type-label">Stay in touch</h2>
          <ul className="mt-3 space-y-2 text-[0.9375rem]">
            <li>
              <a href={event.website} className="text-link">
                31collectibles.com
              </a>
            </li>
            {event.socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener" className="text-link">
                  {s.label} {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x mt-12">
        <div className="space-y-1 border-t border-line pt-6 type-label font-medium">
          <p>
            © {event.copyrightYear} 31 Collectibles. All rights reserved. {event.luckyDrawNote}
          </p>
          <p>Pokémon and other card game names are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
