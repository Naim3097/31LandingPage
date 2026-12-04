import Image from "next/image";
import type { CSSProperties } from "react";
import type { RenderAsset } from "@/content/assets";
import { cx } from "@/lib/cx";

type RenderProps = {
  asset: RenderAsset;
  /** Required: how wide the render shows, e.g. "(min-width: 1024px) 383px, 298px" */
  sizes: string;
  /** 75 for renders */
  quality?: number;
  /** Lazy unless it is above the fold */
  eager?: boolean;
  /** Override the asset's alt (its product name), e.g. "" when the name sits right beside it */
  alt?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * A product render from 31's shop (alpha canvas) through next/image, served as AVIF/WebP.
 * Never graded, never mirrored, never shown larger than its file allows (the 30th Celebration
 * canvas at 400 CSS px or less; the Delta Reign box at 221px phone / 284px desktop).
 * Placed straight inside a .tile it is contained and centred, as on the site's product cards;
 * elsewhere its width comes from className and its height follows the file.
 */
export function Render({ asset, sizes, quality = 75, eager = false, alt, className, style }: RenderProps) {
  return (
    <Image
      src={asset.src}
      alt={alt ?? asset.alt}
      width={asset.width}
      height={asset.height}
      sizes={sizes}
      quality={quality}
      loading={eager ? "eager" : "lazy"}
      className={cx("render", className)}
      style={style}
    />
  );
}
