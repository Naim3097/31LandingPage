import { tieCounts } from "@/components/intro/bindNumerals";
import { Figure } from "@/components/ui/Figure";
import { RichText } from "@/components/ui/RichText";
import { guessThePokemon } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { KeepTogether } from "./KeepTogether";

/**
 * 04 Guess the Pokémon: the photo shown lit, the line, the "12 winners" figure (card 02's), the
 * prizes (each count tied to what it counts), the link to the Guess the Pokémon section (#guess)
 * right after the band, then the link to its terms. The #guess link goes when guesses close, at
 * midnight going into 12 December (.until-guess-close); its target is 44px tall (activities.css).
 */
export function GuessThePokemon() {
  const { id, numeral, title, line, figure, prizes, takePart, terms, photo } = guessThePokemon;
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
      <p className="act-take type-note until-guess-close">
        <RichText value={takePart} />
      </p>
    </ActivityCard>
  );
}
