import { Activities } from "@/components/activities/Activities";
import { Cover } from "@/components/cover/Cover";
import { Discover } from "@/components/discover/Discover";
import { BackCover } from "@/components/event/BackCover";
import { Colophon } from "@/components/footer/Colophon";
import { GuessSection } from "@/components/guess/GuessSection";
import { Intro } from "@/components/intro/Intro";
import { MotionDirector } from "@/components/motion/MotionDirector";
import { SiteHeader } from "@/components/nav/SiteHeader";
import { Offers } from "@/components/offers/Offers";
import { Prizes } from "@/components/prizes/Prizes";
import { Space } from "@/components/space/Space";
import { Terms } from "@/components/terms/Terms";
import { nav } from "@/content/nav";

/**
 * The launch page, in the order of the page: the skip link, the fixed header, then
 * hero (#top), intro, the space, discover, offers, activities, Guess the Pokémon (#guess),
 * prizes, Find us (#find-us, with the countdown and the RSVP, #rsvp), the terms and conditions
 * (#terms), then the footer.
 * MotionDirector (the phase clock and the menu's link handling) mounts last inside <main>.
 */
export default function LaunchPage() {
  return (
    <>
      <a href={nav.skipLink.href} className="skip-link">
        {nav.skipLink.label}
      </a>
      <SiteHeader />
      <main>
        <Cover />
        <Intro />
        <Space />
        <Discover />
        <Offers />
        <Activities />
        <GuessSection />
        <Prizes />
        <BackCover />
        <Terms />
        <MotionDirector />
      </main>
      <Colophon />
    </>
  );
}
