import { ButtonLink } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import { contentsMenu, contentsEntries } from "@/content/contents";
import { nav } from "@/content/nav";
import { Phrases } from "./Phrases";

/** The popover's id: SiteHeader's Menu button opens it with popoverTarget. */
export const MENU_ID = "menu";

/**
 * The phone and tablet menu (below 1024px): the site's plain white panel under the header, a
 * native popover (popover="auto"), so opening, closing, Escape, tapping outside and focus return
 * are the browser's own. MotionDirector closes it when a section link is followed (and focuses that
 * section's heading) and when the layout reaches 1024px.
 *
 * - The section links, in page order: each section's headline (16px 500 navy, as the site's titles)
 *   with its one-line description under it (14px #606882). No numerals, no rules, no photo.
 *   Offers leaves the list after the launch (.until-after).
 * - Then, under a hairline, the date and the place, and the Google Maps (yellow) and Waze (navy)
 *   buttons, the site's button pair.
 */
export function MenuPanel() {
  const [maps, waze] = contentsMenu.foot.buttons;
  const [dateLine, placeLine] = contentsMenu.foot.lines;

  return (
    <div id={MENU_ID} popover="auto" className="menu-panel">
      <div className="container">
        <nav aria-label={contentsMenu.label}>
          <ul className="menu-list">
            {contentsEntries.map((entry) => (
              <li key={entry.href} className={entry.href === nav.items.offers.href ? "until-after" : undefined}>
                <a href={entry.href} className="menu-link">
                  <span className="menu-link-title type-title">{entry.headline}</span>
                  <span className="menu-link-desc type-small">
                    <RichText value={entry.description} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-foot">
          <p className="type-small font-medium text-navy">
            <Phrases text={dateLine} />
          </p>
          <p className="type-small">
            <Phrases text={placeLine} />
          </p>
          <div className="menu-buttons">
            <ButtonLink href={maps.url} external>
              {maps.label}
            </ButtonLink>
            <ButtonLink href={waze.url} external variant="navy">
              {waze.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
