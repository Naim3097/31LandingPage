import Image from "next/image";
import type { MediaAsset } from "@/content/assets";
import { cx } from "@/lib/cx";

/**
 * A photo slot. Shows the real photo once `asset.src` is set in content/assets.ts,
 * otherwise a neutral frame naming the photo that belongs there.
 * The slot's size comes from `className` (e.g. an aspect ratio), so every card in a
 * row keeps the same image height whatever photo is supplied.
 */
export function MediaSlot({
  asset,
  sizes,
  className,
}: {
  asset: MediaAsset;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cx("relative overflow-hidden bg-ink-700", className)}>
      {asset.src ? (
        <Image src={asset.src} alt={asset.alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_100%_0%,rgb(124_58_237/0.14),transparent_55%),radial-gradient(90%_80%_at_0%_100%,rgb(249_184_9/0.06),transparent_60%)]" />
          <div className="absolute inset-3 rounded-[10px] border border-dashed border-white/[0.13]" />
          <p className="absolute right-6 bottom-5 left-6 text-[0.8125rem] leading-snug font-medium text-white/40">{asset.label}</p>
        </div>
      )}
    </div>
  );
}
