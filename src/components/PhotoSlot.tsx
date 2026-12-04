import { getImageProps } from "next/image";
import type { CSSProperties, ElementType } from "react";
import type { ImageSlot } from "@/content/assets";
import { cx } from "@/lib/cx";

type PhotoSlotProps = {
  slot: ImageSlot;
  /** Required: the slot's rendered width, e.g. "(min-width: 1024px) 30vw, 78vw" */
  sizes: string;
  /** Default 75. The event backdrop uses 60. Allowed: 60, 70, 75, 85 */
  quality?: number;
  /** Load eagerly with high priority (above the fold only; every slot on this page is lazy) */
  eager?: boolean;
  /** Fill the nearest positioned ancestor instead of keeping the aspect ratio (aperture, backdrop) */
  fill?: boolean;
  /** Override the slot's alt, e.g. "" where the photo is decorative */
  alt?: string;
  /** Classes for the frame: "frame" for the site's rounded corners, layout utilities */
  className?: string;
  /** Classes for the <img> */
  imgClassName?: string;
  style?: CSSProperties;
  as?: ElementType;
};

/**
 * A photo slot (replaces MediaSlot): a fixed aspect-ratio frame holding a next/image
 * (getImageProps, `fill`), cropped with object-fit: cover at the slot's focal point.
 * Phone and desktop aspects and focal points come from content/assets.ts through CSS custom
 * properties, so 31's own photos drop in with no layout change. Never a placeholder frame
 * or label: until it loads, the page shows through.
 *
 * Art direction: a slot with `desktopSrc` serves it from 1024px through <picture>. When the
 * desktop file is a different photograph (`desktopAlt`), two <img>s are rendered instead and
 * CSS shows one per breakpoint (lazy, so the hidden one is never fetched).
 *
 * Frame: <div class="slot" style="--ar-p; --ar-d; --fp-p; --fp-d"> + img. It clips; add
 * className="frame" for the site's 10px rounded corners (6px inside a .card). Captions are
 * separate: <SlotCaption>.
 */
export function PhotoSlot({
  slot,
  sizes,
  quality = 75,
  eager = false,
  fill = false,
  alt,
  className,
  imgClassName,
  style,
  as: Tag = "div",
}: PhotoSlotProps) {
  const vars = {
    "--ar-p": slot.aspect.phone,
    "--ar-d": slot.aspect.desktop,
    "--fp-p": slot.focal.phone,
    "--fp-d": slot.focal.desktop,
    ...style,
  } as CSSProperties;

  const common = {
    fill: true,
    sizes,
    quality,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    ...(eager ? { fetchPriority: "high" as const } : {}),
  };
  const phoneAlt = alt ?? slot.alt;
  const desktopAlt = alt ?? slot.desktopAlt ?? slot.alt;

  let media;
  if (slot.desktopSrc && desktopAlt !== phoneAlt && !eager) {
    const phone = getImageProps({ ...common, src: slot.src, alt: phoneAlt }).props;
    const desktop = getImageProps({ ...common, src: slot.desktopSrc, alt: desktopAlt }).props;
    media = (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...phone} className={cx("slot-phone", imgClassName)} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...desktop} className={cx("slot-desktop", imgClassName)} />
      </>
    );
  } else if (slot.desktopSrc) {
    const desktopSrcSet = getImageProps({ ...common, src: slot.desktopSrc, alt: phoneAlt }).props.srcSet;
    const img = getImageProps({ ...common, src: slot.src, alt: phoneAlt }).props;
    media = (
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes={sizes} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
        <img {...img} className={imgClassName} />
      </picture>
    );
  } else {
    const img = getImageProps({ ...common, src: slot.src, alt: phoneAlt }).props;
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- alt comes from getImageProps
    media = <img {...img} className={imgClassName} />;
  }

  return (
    <Tag className={cx("slot", fill && "slot-fill", className)} style={vars}>
      {media}
    </Tag>
  );
}

/**
 * The caption for a slot: small text (type-small, #606882) under or beside the photo.
 * Renders nothing for a stand-in (stand-ins are never captioned) or a slot without a caption.
 */
export function SlotCaption({ slot, className, as: Tag = "p" }: { slot: ImageSlot; className?: string; as?: ElementType }) {
  if (slot.standIn || !slot.caption) return null;
  return <Tag className={cx("type-small", className)}>{slot.caption}</Tag>;
}
