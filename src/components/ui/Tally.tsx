import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

type TallyProps = {
  /** Number of ticks */
  count: number;
  /** Ticks per row (50 units: 25). Defaults to one row */
  perRow?: number;
  /** Right-align the rows */
  align?: "start" | "end";
  /** Geometry: phone below 1024px and desktop from 1024px (auto), or pinned to one at every width */
  size?: "auto" | "phone" | "desktop";
  className?: string;
};

/**
 * Unit tally: n static ticks in rows, every fifth tick taller, aria-hidden (the figure beside it
 * carries the number). #606882 (the navy at 70% on white); white at 88% inside .on-dark.
 * Phone geometry: 2 x 14px ticks, fifth 22px, 8px pitch (25 ticks = 194px wide).
 * Desktop geometry: 2 x 20px, fifth 28px, 10px pitch. Rows sit 8px apart.
 */
export function Tally({ count, perRow = count, align = "start", size = "auto", className }: TallyProps) {
  const step = Math.max(1, perRow);
  const rows: number[] = [];
  for (let left = count; left > 0; left -= step) rows.push(Math.min(step, left));
  return (
    <span
      aria-hidden="true"
      data-align={align === "end" ? "end" : undefined}
      className={cx("tally", size === "phone" && "tally-phone", size === "desktop" && "tally-desktop", className)}
    >
      {rows.map((n, i) => (
        <span key={i} className="tally-row" style={{ "--n": n } as CSSProperties} />
      ))}
    </span>
  );
}
