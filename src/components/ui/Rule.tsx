import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

/**
 * line: #E5E7EB (white at 15% inside .on-dark). strong: #D1D5DB, a slightly stronger rule.
 * light: white at 15%, on a dark panel.
 */
type RuleTone = "line" | "strong" | "light";

const TONE_CLASS: Record<RuleTone, string | false> = {
  line: false,
  strong: "rule-strong",
  light: "rule-light",
};

type RuleProps = {
  tone?: RuleTone;
  className?: string;
  style?: CSSProperties;
};

/** A decorative 1px hairline (aria-hidden). Full width of its box unless sized by className. */
export function Rule({ tone = "line", className, style }: RuleProps) {
  return <span aria-hidden="true" style={style} className={cx("rule", TONE_CLASS[tone], className)} />;
}
