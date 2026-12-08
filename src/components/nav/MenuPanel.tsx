import { ButtonLink } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import { contentsMenu, contentsEntries } from "@/content/contents";

/** The popover's id: SiteHeader's Menu button opens it with popoverTarget. */
export const MENU_ID = "menu";

/**
 * The phone and tablet menu (below 1024px): the site's plain white panel under the header, a
 * native popover (popover="auto"), so opening, closing, Escape, tapping outside and focus return
 * are the browser's own. MotionDirector closes it when a section link is followed (and focuses that
 * section's heading), when keyboard focus leaves it, and when the layout reaches 1024px.
 *
 * Brief section 1: the section links and the Google Maps / Waze buttons, nothing else.
 * - The section links, in page order: each section's headline (16px 500 navy, as the site's titles)
 *   with its one-line description under it (14px #606882). The descriptions are approved copy
 *   that appears nowhere else on the page, so they stay. No numerals, no rules, no photo.
 *   Offers, Guess the Pokémon and Terms and conditions leave the list after the launch (an
 *   entry's `phase`, .until-after). Find us mentions the RSVP until doors open
 *   (`descriptionUntilOpen`, swapped with .until-open / .from-open).
 * - Then the Google Maps (yellow) and Waze (navy) buttons, the site's button pair. The old
 *   dialog's date and place lines are not repeated here: the footer and the Space section carry
 *   them.
 */
export function MenuPanel() {
  const [maps, waze] = contentsMenu.foot.buttons;

  return (
    <div id={MENU_ID} popover="auto" className="menu-panel">
      <div className="container">
        <nav aria-label={contentsMenu.label}>
          <ul className="menu-list">
            {contentsEntries.map((entry) => (
              <li key={entry.href} className={entry.phase}>
                <a href={entry.href} className="menu-link">
                  <span className="menu-link-title type-title">{entry.headline}</span>
                  <span className="menu-link-desc type-small">
                    {entry.descriptionUntilOpen ? (
                      <>
                        <span className="until-open">
                          <RichText value={entry.descriptionUntilOpen} />
                        </span>
                        <span className="from-open">
                          <RichText value={entry.description} />
                        </span>
                      </>
                    ) : (
                      <RichText value={entry.description} />
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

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
  );
}
