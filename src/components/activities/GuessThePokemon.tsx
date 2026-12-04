import { guessThePokemon } from "@/content/activities";
import { ActivityCard } from "./ActivityCard";
import { KeepTogether } from "./KeepTogether";

/** 04 Guess the Pokémon: the photo shown lit, the line, then the prizes and how to enter. */
export function GuessThePokemon() {
  const { id, numeral, title, line, prizes, takePart, photo } = guessThePokemon;
  return (
    <ActivityCard id={id} numeral={numeral} title={title} photo={photo}>
      <p className="act-line type-body">{line}</p>
      <p className="act-prize-line type-body">
        <KeepTogether text={prizes} />
      </p>
      <p className="act-take type-small">
        <KeepTogether text={takePart} />
      </p>
    </ActivityCard>
  );
}
