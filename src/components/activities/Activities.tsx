import { RichText } from "@/components/ui/RichText";
import { SectionHead } from "@/components/ui/SectionHead";
import { activitiesSection } from "@/content/activities";
import { BidBattle } from "./BidBattle";
import { BinderFlex } from "./BinderFlex";
import { CardBattles } from "./CardBattles";
import { GuessThePokemon } from "./GuessThePokemon";
import { SipAndFlip } from "./SipAndFlip";

/**
 * Activities (#activities) in the site's News page language: the grey band (80px top and bottom)
 * with the h2 and the sub, then the five activities as white blog cards in the News grid
 * (one column, two from 640px, three from 1024px; 30px across, 40px down), in reading order
 * 01 to 05. Prizes and lots are stated plainly; the rules are in the terms and conditions
 * (#terms), which the sub links and cards 01 to 04 link entry by entry. The sub's link goes at
 * 10pm on 12 December with the T&C (.until-after), leaving "All five run on 12.12."
 */
export function Activities() {
  const { sub } = activitiesSection;
  return (
    <section id="activities" aria-labelledby="activities-title" className="activities section-band">
      <div className="container">
        <SectionHead id="activities-title" title={activitiesSection.title.text}>
          <p className="section-sub type-note">
            {sub.lead}
            <span className="until-after">
              <RichText value={sub.terms} />
            </span>
          </p>
        </SectionHead>
        <div className="grid grid-cols-1 gap-x-7.5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <BidBattle />
          <BinderFlex />
          <SipAndFlip />
          <GuessThePokemon />
          <CardBattles />
        </div>
      </div>
    </section>
  );
}
