import { Render } from "@/components/ui/Render";
import { ledger, lots, oneOfEach } from "@/content/prizes";
import { Unbroken } from "./Unbroken";

/**
 * The prize ledger in the site's table language (the product page's information table): rows
 * between #E5E7EB hairlines, each with the figure (navy 600, 32px phone, 40px from 768px), the
 * item (16px 500 navy) and its source (14px #606882). Every prize, added up; no grand total.
 *
 * Phone and tablet: the figure, then the item over its source; 'One of each' on its own line with
 * its three items under it. From 1024px: figure | item | source, on the figure's baseline, with
 * 'One of each' in the figure column. With binderPrizeImage on, the binder render sits in a small
 * #F6F7FB tile beside the words (phone and tablet) or under them (from 1024px). The lots follow
 * under a #D1D5DB rule (never counted as prizes) and close the table. Activity names in the sources
 * never break across lines (Unbroken). Layout: prizes.css.
 */
export function Ledger() {
  const render = oneOfEach.render;

  return (
    <div className="ledger">
      <ul className="ledger-list rows">
        {ledger.map((row) => (
          <li key={row.item} className="ledger-row">
            <span className="ledger-fig type-figure">{row.figure}</span>
            <span className="ledger-item type-title">{row.item}</span>
            <span className="ledger-source type-small">
              <Unbroken text={row.source} separator=" · " />
            </span>
          </li>
        ))}
        <li className="ledger-row ledger-each">
          <div className="ledger-each-head">
            <span className="ledger-fig type-figure">{oneOfEach.words}</span>
            {render ? (
              <span className="ledger-tile tile">
                <Render asset={render} sizes="(min-width: 1024px) 134px, 84px" />
              </span>
            ) : null}
          </div>
          <ul className="ledger-items">
            {oneOfEach.items.map((entry) => (
              <li key={entry.item} className="ledger-entry">
                <span className="ledger-item type-title">{entry.item}</span>
                <span className="ledger-source type-small">
                  <Unbroken text={entry.source} />
                </span>
              </li>
            ))}
          </ul>
        </li>
      </ul>

      <p className="ledger-row ledger-lots">
        <span className="ledger-fig type-figure">{lots.figure}</span>
        <span className="ledger-item type-title">{lots.item}</span>
      </p>
    </div>
  );
}
