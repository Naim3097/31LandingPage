import { stampPromo } from "@/content/upcoming";
import { MediaSlot } from "../MediaSlot";
import { Section, SectionHeader } from "../Section";

export function CollectEmAll() {
  return (
    <Section id="collect" labelledBy="collect-title">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <SectionHeader
            id="collect-title"
            title={<>Collect &rsquo;em all</>}
            intro={`Our drink stamp card. Collect all ${stampPromo.total} special drink stamps and redeem free drinks or one random TCG pack.`}
            className="mb-0 md:mb-0"
          />
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {stampPromo.steps.map((step, i) => (
              <li key={step.title} className="flex items-baseline gap-5 py-4">
                <span className="w-5 shrink-0 type-figure text-2xl text-sun-500">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-white">{step.title}</span>
                  <span className="block type-small">{step.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <MediaSlot asset={stampPromo.image} className="aspect-[4/5] rounded-2xl" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
    </Section>
  );
}
