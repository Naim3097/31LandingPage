import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type SectionHeadProps = {
  /** The h2's id, for the section's aria-labelledby (e.g. "offers-title") */
  id: string;
  /** The heading text, from content (e.g. offersSection.title.text) */
  title: ReactNode;
  /** Right end of the row: a subtle ButtonLink, as the site's "View All" */
  action?: ReactNode;
  /** Under the h2, in the same column: the section's sub line (<p className="section-sub">) */
  children?: ReactNode;
  className?: string;
  /** Extra classes for the h2, e.g. "text-white" on a dark panel */
  titleClassName?: string;
};

/**
 * The site's section heading row: the h2 (type-h2, navy) on the left, an optional action on the
 * right, vertically centred, 28px above the content.
 *
 *   <SectionHead id="discover-title" title={discover.title.text}
 *     action={<ButtonLink href={shopUrl} variant="subtle" external>Shop online</ButtonLink>} />
 *
 * The h2 carries tabIndex={-1} so the menu can move focus to it.
 */
export function SectionHead({ id, title, action, children, className, titleClassName }: SectionHeadProps) {
  return (
    <div className={cx("section-head", className)}>
      <div className="section-head-text">
        <h2 id={id} tabIndex={-1} className={cx("type-h2", titleClassName)}>
          {title}
        </h2>
        {children}
      </div>
      {action ? <div className="section-head-action">{action}</div> : null}
    </div>
  );
}
