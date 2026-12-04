import { cardBattles } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";

/** 05 Card battles and casual play: the line, then the pull line, the section's last words. */
export function CardBattles() {
  const { id, numeral, title, line, pull, photo } = cardBattles;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo}>
      <p className="act-line type-note">{line}</p>
      <p className="act-pull type-h3 text-navy">{pull}</p>
    </ActivityCard>
  );
}
