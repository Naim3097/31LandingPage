import { Hero } from "@/components/hero/Hero";
import { Activities } from "@/components/sections/Activities";
import { Cafe } from "@/components/sections/Cafe";
import { CollectEmAll } from "@/components/sections/CollectEmAll";
import { Deals } from "@/components/sections/Deals";
import { Rsvp } from "@/components/sections/Rsvp";
import { Upcoming } from "@/components/sections/Upcoming";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyCta } from "@/components/StickyCta";

/**
 * Page flow: what and when (hero) → reasons to come (deals, activities, stamp card)
 * → what the place is like (café) → RSVP → what happens after launch.
 */
export default function LaunchDayPage() {
  return (
    <>
      <a
        href="#rsvp"
        className="sr-only z-[60] rounded-lg bg-sun-500 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to RSVP
      </a>
      <SiteHeader />
      <main className="overflow-x-clip">
        <Hero />
        <Deals />
        <Activities />
        <CollectEmAll />
        <Cafe />
        <Rsvp />
        <Upcoming />
      </main>
      <SiteFooter />
      <StickyCta />
    </>
  );
}
