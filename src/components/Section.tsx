import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/** Every content section uses the same vertical rhythm. `alt` sections alternate the background. */
export function Section({
  id,
  labelledBy,
  tone = "base",
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  tone?: "base" | "alt";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx("py-20 md:py-28", tone === "alt" ? "bg-ink-900" : "bg-ink-950", className)}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeader({
  id,
  title,
  intro,
  className,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("mb-10 max-w-2xl md:mb-14", className)}>
      <h2 id={id} className="type-h2">
        {title}
      </h2>
      {intro ? <p className="mt-4 type-lead">{intro}</p> : null}
    </div>
  );
}

/** Closing line of a section that hands the visitor to the RSVP form. */
export function CtaRow({ text }: { text: string }) {
  return (
    <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-16">
      <p className="text-lg leading-snug font-semibold text-white">{text}</p>
      <a href="#rsvp" className="btn btn-primary w-full shrink-0 sm:w-auto">
        RSVP for launch day
      </a>
    </div>
  );
}
