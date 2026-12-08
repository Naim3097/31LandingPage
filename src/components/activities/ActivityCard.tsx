import type { ReactNode } from "react";
import { PhotoSlot } from "@/components/PhotoSlot";
import type { ImageSlot } from "@/content/assets";
import { activitiesSection } from "@/content/activities";

/**
 * The photo's rendered width in the site's News grid: one column below 640px (card padding 20px),
 * two from 640px and three from 1024px (card padding 30px), container content 1276px at most.
 */
const PHOTO_SIZES =
  "(min-width: 1340px) 346px, (min-width: 1024px) calc((100vw - 304px) / 3), (min-width: 768px) calc((100vw - 214px) / 2), (min-width: 640px) calc((100vw - 190px) / 2), calc(100vw - 80px)";

type ActivityCardProps = {
  /** Element id, from content (e.g. "bid-battle") */
  id: string;
  /** "01" to "05": the card's meta line */
  numeral: string;
  title: string;
  photo: ImageSlot;
  /** The card's entry in the terms and conditions (e.g. "#terms-bid-battle") and the card's name */
  terms?: { href: string; name: string };
  /** The card's line and facts */
  children: ReactNode;
};

/**
 * One activity as the site's News page blog card (.card: white, radius 6px, 20px / 30px padding,
 * the 1px card shadow) on the grey band. The site's rhythm: a 3:2 photo in a 6px frame, 16px,
 * the meta line (here the listing number, yellow 14/22 500), 12px, the title (type-card-title),
 * then the text. The cards in one grid row share its height.
 *
 * With `terms`, the card ends on a "Terms" link to its entry in the T&C (#terms-…), pinned to the
 * card's bottom, so in a grid row the links share one line. Its visually hidden suffix names the
 * card ("Terms for Bid Battle"). It goes at 10pm on 12 December with the T&C (.until-after).
 */
export function ActivityCard({ id, numeral, title, photo, terms, children }: ActivityCardProps) {
  const { label, hiddenFor } = activitiesSection.termsLink;
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="act-card card">
      <PhotoSlot slot={photo} sizes={PHOTO_SIZES} className="act-photo frame" />
      <p aria-hidden="true" className="act-meta type-small font-medium text-yellow">
        {numeral}
      </p>
      <h3 id={`${id}-title`} className="type-card-title">
        {title}
      </h3>
      {children}
      {terms ? (
        <p className="act-terms type-note until-after">
          <a href={terms.href} className="link-inline">
            {label}
            <span className="sr-only">
              {hiddenFor}
              {terms.name}
            </span>
          </a>
        </p>
      ) : null}
    </article>
  );
}
