import { Logo } from "@/components/Logo";
import { Phrases } from "@/components/nav/Phrases";
import { colophon } from "@/content/colophon";
import { event } from "@/content/event";

/** A footer link to another site: a new tab, rel="noopener" */
const external = { target: "_blank", rel: "noopener" } as const;

/**
 * The site's footer (brief section 10). Layout: footer.css.
 *
 * - White, four columns from 1024px (two from 640px, one on phones): the wordmark with the event
 *   line and the address; Visit (Google Maps, Waze, Add to calendar); Follow (31collectibles.com,
 *   Instagram, TikTok); About this page (the fine print). Headings 22px 500 navy, 30px above the
 *   links; links 16px #606882, yellow on hover.
 * - Then the bottom bar on #F8F9FB: the © line left (navy, as the site's), Back to top right.
 * - After 10pm on 12 December (html[data-phase="after"]) Add to calendar is hidden (.until-after),
 *   as in Find us.
 *
 * The event line (one sentence per line) and the address only break between phrases, so
 * "12 December 2026" and "Bandar Sri Damansara" never split.
 */
export function Colophon() {
  // The fine print's last line is the © line: it sits in the bottom bar, as on the site
  const finePrint = colophon.finePrint.slice(0, -1);
  const copyright = colophon.finePrint[colophon.finePrint.length - 1];

  return (
    <footer className="site-footer">
      <div className="container footer-cols">
        <div className="footer-about">
          <Logo className="footer-logo" />
          <p>
            <Phrases text={colophon.eventLine} lines />
          </p>
          <p className="footer-address">
            <Phrases text={colophon.address} />
          </p>
        </div>

        <div>
          <h2 className="footer-heading">{colophon.headings.visit}</h2>
          <ul className="footer-links">
            {colophon.visit.map((link) => (
              <li key={link.url}>
                <a href={link.url} {...external} className="link">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="until-after">
              <a href={event.calendar.url} className="link">
                {event.calendar.label}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">{colophon.headings.follow}</h2>
          <ul className="footer-links">
            {colophon.follow.map((link) => (
              <li key={link.url}>
                <a href={link.url} {...external} className="link">
                  {"handle" in link ? `${link.label} ${link.handle}` : link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">{colophon.headings.about}</h2>
          <div className="footer-fine">
            {finePrint.map((line) => (
              <p key={line} className="type-small">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <p className="footer-copy">
            <Phrases text={copyright} />
          </p>
          <a href={colophon.backLink.href} className="link footer-back">
            {colophon.backLink.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
