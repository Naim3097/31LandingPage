import { SectionHead } from "@/components/ui/SectionHead";
import { intro } from "@/content/intro";
import { bindNumerals } from "./bindNumerals";
import { IntroItems } from "./IntroItems";

/**
 * Intro (#intro), brief section 3: a standard section in the site's language.
 *
 * The h2 (navy, the site's section h2), the lead and the second paragraph (16/24 #606882, about
 * 640px wide), then the five key items in the site's Browse by Category pattern (IntroItems).
 * Like that section on the site, it follows the hero with 30px of top padding (60px below).
 * Spacing lives in intro.css.
 */
export function Intro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="section pt-7.5">
      <div className="container">
        <SectionHead id="intro-title" title={intro.title.text}>
          <p className="section-sub type-body">{bindNumerals(intro.lead)}</p>
          <p className="intro-body type-body measure">{bindNumerals(intro.body)}</p>
        </SectionHead>

        <IntroItems items={intro.key} photos={intro.plates} />
      </div>
    </section>
  );
}
