import type { ReactNode } from "react";
import { PhotoSlot } from "@/components/PhotoSlot";
import type { ImageSlot } from "@/content/assets";

/**
 * The photo's rendered width in the site's News grid: one column below 640px (card padding 20px),
 * two from 640px and three from 1024px (card padding 30px), container content 1276px at most.
 */
const PHOTO_SIZES =
  "(min-width: 1340px) 346px, (min-width: 1024px) calc((100vw - 304px) / 3), (min-width: 768px) calc((100vw - 214px) / 2), (min-width: 640px) calc((100vw - 190px) / 2), calc(100vw - 80px)";

type ActivityCardProps = {
  /** Element id, from content (e.g. "live-bidding") */
  id: string;
  /** "01" to "05": the card's meta line */
  numeral: string;
  title: string;
  /** A line under the title, in the same heading group (Sip & Flip's "Under the Cup") */
  subtitle?: string;
  photo: ImageSlot;
  /** The card's line and facts */
  children: ReactNode;
};

/**
 * One activity as the site's News page blog card (.card: white, radius 6px, 20px / 30px padding,
 * the 1px card shadow) on the grey band. The site's rhythm: a 3:2 photo in a 6px frame, 16px,
 * the meta line (here the listing number, yellow 14/22 500), 12px, the title (type-card-title),
 * then the text. The cards in one grid row share its height.
 */
export function ActivityCard({ id, numeral, title, subtitle, photo, children }: ActivityCardProps) {
  const heading = (
    <h3 id={`${id}-title`} className="type-card-title">
      {title}
    </h3>
  );
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="act-card card">
      <PhotoSlot slot={photo} sizes={PHOTO_SIZES} className="act-photo frame" />
      <p aria-hidden="true" className="act-meta type-small font-medium text-yellow">
        {numeral}
      </p>
      {subtitle ? (
        <hgroup>
          {heading}
          <p className="act-subtitle type-title text-navy">{subtitle}</p>
        </hgroup>
      ) : (
        heading
      )}
      {children}
    </article>
  );
}
