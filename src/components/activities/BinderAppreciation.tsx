import { Figure } from "@/components/ui/Figure";
import { RichText } from "@/components/ui/RichText";
import { binderAppreciation } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { PrizeTally } from "./PrizeTally";

/**
 * 02 Binder Appreciation: the line, then the "21 winners" figure (navy 600, "winners" on its
 * baseline) over the prize rows it adds up, then how to enter.
 */
export function BinderAppreciation() {
  const { id, numeral, figure, title, line, prizes, takePart, photo } = binderAppreciation;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo}>
      <p className="act-line type-body">{line}</p>
      <Figure
        value={figure.value}
        unit={figure.unit}
        className="act-figure"
        numClassName="text-navy"
        unitClassName="type-title text-navy"
      />
      <PrizeTally prizes={prizes} />
      <p className="act-take type-small">
        <RichText value={takePart} />
      </p>
    </ActivityCard>
  );
}
