import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * primary: yellow, white text (the site's "Buy now", "Subscribe", "Purchase Now").
 * navy: navy, white text (the site's "Add to Cart").
 * subtle: #F8F9FB, 1px #E5E7EB border, navy text; navy with white text on hover (the site's "View All").
 * white / outline-white: for the hero film and the event panel.
 * text: no fill or padding, 44px tall, inherits its colour, yellow on hover.
 */
export type ButtonVariant = "primary" | "navy" | "subtle" | "white" | "outline-white" | "text";

/** md (default): 48px, 500 16/24. sm: 44px, 500 14/22, the "View All" size (the default for subtle). */
export type ButtonSize = "sm" | "md";

export type ButtonStyle = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** The hero's pill: radius 9999px, 400 14/24, 35px sides. The hero only, as on the site. */
  pill?: boolean;
  /** Full width */
  block?: boolean;
};

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  navy: "btn-navy",
  subtle: "btn-subtle",
  white: "btn-white",
  "outline-white": "btn-outline-white",
  text: "btn-text",
};

/**
 * Class string for a button-styled element, for <button> or anything that is not a plain link:
 *   <button type="button" className={buttonClass({ variant: "subtle" })}>Menu</button>
 */
export function buttonClass({ variant = "primary", size, pill = false, block = false }: ButtonStyle = {}, className?: string) {
  const resolved = size ?? (variant === "subtle" ? "sm" : "md");
  return cx("btn", VARIANT_CLASS[variant], resolved === "sm" && "btn-sm", pill && "btn-pill", block && "btn-block", className);
}

type ButtonLinkProps = ButtonStyle &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    /** Opens in a new tab with rel="noopener" (Google Maps, Waze, the shop) */
    external?: boolean;
    className?: string;
    children: ReactNode;
  };

/** A link styled as a button. Text only: never an icon or arrow. */
export function ButtonLink({ href, variant, size, pill, block, external, className, children, ...rest }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClass({ variant, size, pill, block }, className)}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
