import { bidBattle } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { LotTable } from "./LotTable";

/** 01 Bid Battle: the line, then the lot table, then the link to its terms. */
export function BidBattle() {
  const { id, numeral, title, line, terms, photo } = bidBattle;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo} terms={{ href: terms, name: title }}>
      <p className="act-line type-note">{line}</p>
      <LotTable />
    </ActivityCard>
  );
}
