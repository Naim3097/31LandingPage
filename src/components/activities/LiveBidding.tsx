import { liveBidding } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { LotTable } from "./LotTable";

/** 01 Live Bidding: the line, then the lot table. */
export function LiveBidding() {
  const { id, numeral, title, line, photo } = liveBidding;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo}>
      <p className="act-line type-note">{line}</p>
      <LotTable />
    </ActivityCard>
  );
}
