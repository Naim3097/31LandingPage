import { Tally } from "@/components/ui/Tally";
import type { PrizeRow } from "@/content/activities";

/**
 * The Binder Appreciation prize rows, in the same table language as the lot table: hairlines
 * above, between and below, each row a small static tick group (aria-hidden) then the count and
 * the prize in text, so the list reads the same without the ticks.
 */
export function PrizeTally({ prizes }: { prizes: readonly PrizeRow[] }) {
  return (
    <ul className="act-prizes rows border-y border-line type-small">
      {prizes.map((prize) => (
        <li key={prize.label}>
          <Tally count={prize.count} size="phone" />
          <span>
            <span className="act-num">{prize.count}</span> {prize.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
