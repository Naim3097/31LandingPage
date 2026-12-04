import { sipAndFlip } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { KeepTogether } from "./KeepTogether";

/** 03 Sip & Flip: the title with "Under the Cup" under it, then the prizes line. */
export function SipAndFlip() {
  const { id, numeral, title, subtitle, copy, photo } = sipAndFlip;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} subtitle={subtitle} photo={photo}>
      <p className="act-line type-note">
        <KeepTogether text={copy} />
      </p>
    </ActivityCard>
  );
}
