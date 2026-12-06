import Image from "next/image";
import { guessImage } from "@/content/assets";
import { guessSection } from "@/content/guess";

/** The tile's rendered width: half the container from 1024px, 5fr of it from 768px, full width below */
const SIZES =
  "(min-width: 1340px) 558px, (min-width: 1024px) calc(50vw - 112px), (min-width: 768px) calc((100vw - 96px) * 5 / 12 - 48px), calc(100vw - 88px)";

/**
 * The picture to guess, in the site's product image tile (#F6F7FB, radius 8px), shown whole
 * (contained). Until `guessImage` is set in assets.ts the tile holds a large navy "?" instead,
 * everywhere (localhost, previews, the live site). Lazy: it sits below the fold. Neither the
 * file name nor the alt may give the answer away.
 */
export function GuessTile() {
  if (!guessImage) {
    return (
      <div className="guess-tile tile" role="img" aria-label={guessSection.placeholderLabel}>
        <span aria-hidden="true" className="guess-mark type-figure">
          ?
        </span>
      </div>
    );
  }
  return (
    <div className="guess-tile tile">
      <Image
        src={guessImage.src}
        alt={guessImage.alt}
        width={guessImage.width}
        height={guessImage.height}
        sizes={SIZES}
        loading="lazy"
      />
    </div>
  );
}
