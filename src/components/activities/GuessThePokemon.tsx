import { RichText } from "@/components/ui/RichText";
import { guessThePokemon } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { KeepTogether } from "./KeepTogether";

/**
 * 04 Guess the Pokémon: the photo shown lit, the line, then the prizes and the link to the Guess
 * the Pokémon section (#guess) right after the band. The link goes with the section after 10pm on
 * 12 December (.until-after); its target is 44px tall (activities.css).
 */
export function GuessThePokemon() {
  const { id, numeral, title, line, prizes, takePart, photo } = guessThePokemon;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo}>
      <p className="act-line type-note">{line}</p>
      <p className="act-prize-line type-note">
        <KeepTogether text={prizes} />
      </p>
      <p className="act-take type-note until-after">
        <RichText value={takePart} />
      </p>
    </ActivityCard>
  );
}
