import { RsvpPanel } from "../rsvp/RsvpPanel";
import { Section, SectionHeader } from "../Section";

const perks = [
  { title: "Lucky draw entry.", body: "Added automatically. There's nothing else to sign up for." },
  { title: "Activity pre-registration.", body: "Optional. Choose as many as you like." },
  { title: "A digital pass.", body: "Your QR code and registration ID for check-in. Nothing to print." },
];

export function Rsvp() {
  return (
    <Section id="rsvp" labelledBy="rsvp-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeader
            id="rsvp-title"
            title="RSVP for launch day"
            intro="It takes under a minute. Here's what you get:"
            className="mb-6 md:mb-8"
          />
          <ul className="space-y-3 text-[1.0625rem] leading-relaxed">
            {perks.map((p) => (
              <li key={p.title} className="flex gap-3.5">
                <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-sun-500" />
                <span>
                  <span className="font-semibold text-white">{p.title}</span> <span className="text-mist">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-line pt-6 type-small">
            Walking in instead? You&apos;re welcome. Our team can register you at the door.
          </p>
        </div>

        <RsvpPanel />
      </div>
    </Section>
  );
}
