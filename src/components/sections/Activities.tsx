import { activities, type Activity } from "@/content/activities";
import { MediaSlot } from "../MediaSlot";
import { Section, SectionHeader } from "../Section";
import { SelectActivityButton } from "../SelectActivityButton";
import { SocialText } from "../Social";

/**
 * All four cards share one structure. From tablet up, each card spans five rows of the
 * parent grid (CSS subgrid), so photos, titles, prize lists, "How to join" and buttons line
 * up across the row and every card is the same height. On phones they stack naturally.
 */
function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article
      aria-labelledby={`activity-${activity.id}`}
      className="card flex flex-col overflow-hidden sm:row-span-5 sm:grid sm:grid-rows-subgrid sm:gap-0"
    >
      <MediaSlot asset={activity.image} className="aspect-[16/10]" sizes="(min-width: 1280px) 290px, (min-width: 640px) 50vw, 100vw" />

      {/* From tablet up, each block reserves room for the longest card so every row matches */}
      <div className="px-5 pt-5 sm:min-h-[7.6rem] md:px-6 md:pt-6 md:min-h-[8.1rem]">
        <h3 id={`activity-${activity.id}`} className="type-h3">
          {activity.title}
          {activity.subtitle ? <span className="block text-[0.9375rem] font-semibold text-dim">{activity.subtitle}</span> : null}
        </h3>
        <p className="mt-2 type-small">{activity.description}</p>
      </div>

      <div className="mx-5 mt-5 border-t border-line pt-4 md:mx-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="type-label">{activity.itemsLabel}</p>
          <p className="type-label text-mist">{activity.total}</p>
        </div>
        <ul className="mt-2.5 space-y-1.5 sm:min-h-[6.75rem]">
          {activity.items.map((item) => (
            <li key={item.label} className="flex items-baseline justify-between gap-3 text-[0.9375rem] leading-normal">
              <span className="text-white">{item.label}</span>
              <span className="font-semibold text-sun-400 tabular-nums">×{item.qty}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-5 mt-4 border-t border-line pt-4 md:mx-6">
        <p className="type-label">How to join</p>
        <p className="mt-1 type-small sm:min-h-[4.8em]">
          <SocialText text={activity.howToJoin} />
        </p>
      </div>

      <div className="p-5 md:px-6 md:pb-6">
        {activity.selectable ? <SelectActivityButton id={activity.id} title={activity.title} /> : null}
      </div>
    </article>
  );
}

export function Activities() {
  return (
    <Section id="activities" tone="alt" labelledBy="activities-title">
      <SectionHeader
        id="activities-title"
        title="Activities and giveaways"
        intro="Four ways to join in on the day. Pre-register for the ones you want when you RSVP. It's optional, and you can pick more than one."
      />
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {activities.map((a) => (
          <ActivityCard key={a.id} activity={a} />
        ))}
      </div>
      <p className="mt-8 type-small">Timings and final rules for each activity will be shared before the day.</p>
    </Section>
  );
}
