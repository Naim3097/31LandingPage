import { Figure } from "@/components/ui/Figure";
import { RichText } from "@/components/ui/RichText";
import { binderFlex } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { PrizeTally } from "./PrizeTally";

/**
 * 02 Binder Flex: the line, then the "31 winners" figure (navy 600, "winners" on its baseline)
 * over the prize rows it adds up, then how to enter and the link to its terms.
 */
export function BinderFlex() {
  const { id, numeral, figure, title, line, prizes, takePart, terms, photo } = binderFlex;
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
      <PrizeTally prizes={prizes} />
      <p className="act-take type-note">
        <RichText value={takePart} />
      </p>
    </ActivityCard>
  );
}
