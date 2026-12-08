import { Logo } from "@/components/Logo";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { contentsMenu } from "@/content/contents";
import { event } from "@/content/event";
import { nav } from "@/content/nav";
import { MENU_ID, MenuPanel } from "./MenuPanel";

/** The header's text nav (from 1024px), in this order, as the site's "Trading Cards, Popular, ..." */
const SECTIONS = [
  nav.items.offers,
  nav.items.activities,
  nav.items.guess,
  nav.items.prizes,
  nav.items.space,
  nav.items.findUs,
  nav.items.terms,
];

/**
 * The site's header (brief section 1): white, fixed, no shadow, never hides. Layout: nav.css.
 *
 * - Row 1 (64px, 90px from 1024px): the wordmark left (it links to #top). Phone and tablet: the
 *   yellow button and the Menu button right. From 1024px: the running line after the wordmark
 *   (where the site has its category and search controls), and 31collectibles.com with the yellow
 *   button right. The yellow button reads RSVP (#rsvp, in Find us) until doors open at 10am on
 *   12 December (.until-open), then Find us (.from-open).
 * - Row 2 (47px, 71px from 1024px) between #EEEEEE hairlines: from 1024px the text nav (Offers,
 *   Activities, Guess the Pokémon, Prizes, The space, Find us, T&C); Explore Products at the far
 *   right at every width.
 * - The Menu button opens MenuPanel (a native popover) and reads "Close" while it is open.
 * - After 10pm on 12 December (html[data-phase="after"]) Offers, Guess the Pokémon and T&C leave
 *   the nav (their `phase` in nav.ts, .until-after).
 *
 * The rows add up to --header-h (111px / 161px, tokens.css): main is padded by it and in-page
 * links stop under it.
 */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-main">
        <a href="#top" aria-label={nav.homeLabel} className="header-home">
          <Logo decorative />
        </a>
        <p className="header-running">{nav.runningLine}</p>
        <div className="header-actions">
          <a href={event.website.url} target="_blank" rel="noopener" className="link header-site">
            {event.website.label}
          </a>
          <ButtonLink href={nav.items.rsvp.href} size="sm" className="header-find until-open">
            {nav.items.rsvp.label}
          </ButtonLink>
          <ButtonLink href={nav.items.findUs.href} size="sm" className="header-find from-open">
            {nav.items.findUs.label}
          </ButtonLink>
          <button
            type="button"
            popoverTarget={MENU_ID}
            aria-controls={MENU_ID}
            className={buttonClass({ variant: "text" }, "header-toggle")}
          >
            <span className="header-toggle-menu">{nav.items.menu.label}</span>
            <span className="header-toggle-close">{contentsMenu.close}</span>
          </button>
        </div>
      </div>

      <div className="header-row">
        <div className="container header-row-inner">
          <nav aria-label={contentsMenu.label} className="header-nav">
            <ul className="header-nav-list">
              {SECTIONS.map((item) => (
                <li key={item.href} className={"phase" in item ? item.phase : undefined}>
                  <a href={item.href} className="link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={nav.explore.href} target="_blank" rel="noopener" className="link">
            {nav.explore.label}
          </a>
        </div>
      </div>

      <MenuPanel />
    </header>
  );
}
