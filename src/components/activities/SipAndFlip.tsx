import { tieCounts } from "@/components/intro/bindNumerals";
import { Figure } from "@/components/ui/Figure";
import { sipAndFlip } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { KeepTogether } from "./KeepTogether";

/**
 * 03 Sip & Flip: Lucky Cup: the line, the "55 winners" figure (card 02's), the prizes line it
 * adds up (each count tied to what it counts), then the link to its terms.
 */
export function SipAndFlip() {
  const { id, numeral, title, line, figure, prizes, terms, photo } = sipAndFlip;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo} terms={{ href: terms, name: title }}>
      <p className="act-line type-note">{line}</p>
      <Figure
        value={figure.value}
        unit={figure.unit}
        className="act-figure"
        numClassName="text-navy"
        unitClassName="type-title text-navy"
      />
      <p className="act-prize-line type-note">
        <KeepTogether text={tieCounts(prizes)} />
      </p>
    </ActivityCard>
  );
}
