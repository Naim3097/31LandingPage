import Image from "next/image";
import { brandLogo } from "@/content/assets";
import { cx } from "@/lib/cx";

/**
 * Brand wordmark. Uses the official logo file when `brandLogo` is set in
 * content/assets.ts (needs a light version for dark backgrounds); otherwise
 * renders a text wordmark in the brand colours.
 */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  if (brandLogo) {
    return (
      <Image
        src={brandLogo.src}
        alt="31 Cafe and Collectibles"
        width={brandLogo.width}
        height={brandLogo.height}
        className={cx(size === "lg" ? "h-12 w-auto" : "h-9 w-auto", className)}
        loading="eager"
      />
    );
  }

  return (
    <span className={cx("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cx(
          "inline-block -skew-x-[9deg] font-display leading-none font-extrabold tracking-[-0.06em] text-sun-500 [font-stretch:112%]",
          size === "lg" ? "text-[3rem]" : "text-[2.05rem]",
        )}
      >
        31
      </span>
      <span
        className={cx(
          "flex flex-col font-display leading-[1.02] font-extrabold tracking-[0.01em] text-white uppercase [font-stretch:104%]",
          size === "lg" ? "text-[0.95rem]" : "text-[0.66rem]",
        )}
      >
        <span>
          Cafe <span className="text-sun-500">&amp;</span>
        </span>
        <span>Collectibles</span>
      </span>
    </span>
  );
}
