import { Fragment } from "react";
import { KeepTogether } from "@/components/activities/KeepTogether";
import { bindNumerals } from "@/components/intro/bindNumerals";
import { RichText } from "@/components/ui/RichText";
import { SectionHead } from "@/components/ui/SectionHead";
import { activityTerms, generalTerms, offerTerms, termsSection } from "@/content/terms";
import type { Rich } from "@/content/types";
import { cx } from "@/lib/cx";

/** A terms line: plain words with each numeral tied to the word beside it ("11 December",
 *  "15 lots", as in the Intro) and hyphenated words kept whole ("EB-05", "OP-18"); links as
 *  RichText (the handles open in a new tab). "Send your guess" stays in-page and links to #guess
 *  only while guesses are open: from midnight going into 12 December it is plain text in the
 *  line's colour (.until-guess-close / .from-guess-close), as card 04's link goes then. */
function TermsText({ value }: { value: Rich }) {
  return (
    <>
      {value.map((part, i) =>
        typeof part === "string" ? (
          <KeepTogether key={i} text={bindNumerals(part)} />
        ) : "href" in part && part.href === "#guess" ? (
          <Fragment key={i}>
            <span className="until-guess-close">
              <RichText value={[part]} />
            </span>
            <span className="from-guess-close">{part.text}</span>
          </Fragment>
        ) : (
          <RichText key={i} value={[part]} />
        ),
      )}
    </>
  );
}

/**
 * Terms and conditions (#terms): a standard white section after Find us, so the fine print sits
 * where people look for it (last, above the footer) and the RSVP stays next to Prizes. The h2 and
 * the intro line, then two categories told apart by their surface:
 *
 * - General terms in the coda's #F8F9FB panel: each lead-in (16px 500 navy) over its text, with
 *   hairlines between items. "RSVP if you can." leaves at 10am with the RSVP (.until-open).
 * - Offer terms (in the Offers section's order) and Activity terms (in the cards' order) as
 *   hairline rows on white, in the prize ledger's language: each entry's name (an h4) over its
 *   lines; from 768px the lead-ins and names sit in a left rail and every text in one shared
 *   column. Guess the Pokémon's "Send your guess" links to #guess until guesses close at
 *   midnight going into 12 December, then reads as plain text (.until-guess-close /
 *   .from-guess-close), as "RSVP if you can." leaves with the RSVP.
 *
 * Headings run h2, h3 (the three groups), h4 (the entries). The groups are divs, not sections,
 * so the page gets no extra landmarks. Every entry has an id (terms-etb, terms-rip-rush, ...):
 * the offers' and the activity cards' "Terms" links land on it, and the entry landed on
 * (:target) gets a #F8F9FB fill. The whole section, like its header link and menu entry, leaves
 * at 10pm on 12 December (.until-after). Layout: terms.css.
 */
export function Terms() {
  return (
    <section id="terms" aria-labelledby="terms-title" className="terms section until-after">
      <div className="container">
        <SectionHead id="terms-title" title={termsSection.title.text}>
          <p className="section-sub type-note">{bindNumerals(termsSection.intro)}</p>
        </SectionHead>

        <div id={generalTerms.id} className="terms-general">
          <h3 className="type-h3">{generalTerms.title}</h3>
          <ul role="list" className="terms-items rows">
            {generalTerms.items.map((item, i) => (
              <li key={i} className={cx("terms-item", item.phase)}>
                {item.lead ? <strong className="terms-lead type-title">{item.lead}</strong> : null}
                <p className="terms-text type-note">
                  <TermsText value={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>

        {[offerTerms, activityTerms].map((group) => (
          <div key={group.id} id={group.id} className="terms-group">
            <h3 className="type-h3">{group.title}</h3>
            <ul role="list" className="terms-entries rows">
              {group.entries.map((entry) => (
                <li key={entry.id} id={entry.id} className="terms-entry">
                  <h4 className="terms-name type-title">{entry.name}</h4>
                  <ul role="list" className="terms-lines type-note">
                    {entry.lines.map((line, i) => (
                      <li key={i}>
                        <TermsText value={line} />
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
