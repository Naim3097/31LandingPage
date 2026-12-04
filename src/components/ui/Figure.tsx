import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type FigureProps = {
  /** The figure itself, e.g. "50" */
  value: string;
  /** Text on the figure's baseline, e.g. "units at this price." */
  unit?: ReactNode;
  /** Set straight before the figure in the same style, e.g. "RM" for "RM279" (the site writes prices whole) */
  prefix?: string;
  /** Size and colour of the figure, e.g. "text-[56px] text-navy" (type-figure is always applied) */
  numClassName?: string;
  /** Style of the unit, e.g. "type-body" */
  unitClassName?: string;
  className?: string;
  /** Hide the visual figure from assistive tech when a visually hidden sentence carries it */
  hidden?: boolean;
};

/**
 * A large figure (Figtree 600, type-figure) with its unit on the same baseline:
 *
 *   <span class="figure">
 *     <span class="figure-num type-figure">RM279</span>
 *     <span class="figure-unit">units at this price.</span>
 *   </span>
 *
 * Gap between number and unit: --figure-gap (12px). The unit wraps under the number when the
 * line is too narrow.
 */
export function Figure({ value, unit, prefix, numClassName, unitClassName, className, hidden }: FigureProps) {
  return (
    <span className={cx("figure", className)} aria-hidden={hidden || undefined}>
      <span className={cx("figure-num type-figure", numClassName)}>
        {prefix}
        {value}
      </span>
      {unit ? <span className={cx("figure-unit", unitClassName)}>{unit}</span> : null}
    </span>
  );
}
