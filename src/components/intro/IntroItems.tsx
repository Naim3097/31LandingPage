import { Fragment } from "react";
import { PhotoSlot } from "@/components/PhotoSlot";
import type { ImageSlot } from "@/content/assets";

type Item = { readonly numeral: string; readonly leadIn: string; readonly line: string };

/**
 * The five key items in the site's Browse by Category pattern: a round photo (130px, 96px on
 * phones) on the site's #F8F9FB, the lead-in under it as the label (16/24 500 navy, an h3 as on
 * the site) and its line under that (14/20 #606882). One row of five from 1024px; below it a
 * 3 + 2 grid, centred (intro.css). The items describe the shop and lead nowhere, so they are not
 * links and have no hover state.
 *
 * Photos and items pair up by position (the content lists both in the same order). A line that
 * has to wrap breaks between its sentences where it can ("Swap with other collectors." /
 * "Bring the binder."); every word is the content's own.
 */
export function IntroItems({ items, photos }: { items: readonly Item[]; photos: readonly ImageSlot[] }) {
  return (
    <ol role="list" className="intro-items">
      {items.map((item, i) => {
        const photo = photos[i];
        return (
          <li key={item.numeral} className="intro-item">
            {photo ? <PhotoSlot slot={photo} sizes="(min-width: 640px) 130px, 96px" className="intro-circle" /> : null}
            <h3 className="intro-label type-title">{item.leadIn}</h3>
            <p className="intro-line type-small">
              {sentences(item.line).map((sentence, j) => (
                <Fragment key={j}>
                  {j > 0 ? " " : null}
                  <span className="intro-sentence">{sentence}</span>
                </Fragment>
              ))}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/** "No rush. The café’s open." -> ["No rush.", "The café’s open."] */
function sentences(line: string) {
  return line.split(/(?<=[.!?])\s+/);
}
