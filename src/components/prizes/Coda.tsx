import { ButtonLink } from "@/components/ui/Button";
import { coda } from "@/content/prizes";

/**
 * The coda: one reason to come back after the launch, as a small rounded card on #F8F9FB.
 * The h3 and the copy, then Instagram and TikTok as the site's "View All" buttons (label, then
 * the handle), new tab. Text and links side by side from 1024px, stacked below. Layout: prizes.css.
 */
export function Coda() {
  return (
    <div className="coda">
      <div className="coda-text">
        <h3 className="type-h3">{coda.title.text}</h3>
        <p className="coda-copy type-body">{coda.copy}</p>
      </div>
      <ul className="coda-links">
        {coda.links.map((link) => (
          <li key={link.url}>
            <ButtonLink href={link.url} external variant="subtle" block>
              <span>{link.label}</span>
              <span className="coda-handle">{link.handle}</span>
            </ButtonLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
