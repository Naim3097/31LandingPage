import { KeepTogether } from "@/components/activities/KeepTogether";
import { tieCounts } from "@/components/intro/bindNumerals";
import { DonePanel } from "@/components/forms/DonePanel";
import { guessesOpen, guessSection } from "@/content/guess";
import { GuessForm } from "./GuessForm";
import { GuessTile } from "./GuessTile";

/**
 * Guess the Pokémon (#guess), right after the Activities band and before Prizes, in the site's
 * product-detail layout: the picture tile beside the heading, the sub, the prize line and the
 * form. Phones: heading, tile, form. 768 to 1023px: the tile left (5fr), heading and a
 * one-column form right (7fr). From 1024px: two equal columns. Guesses close at midnight going
 * into 12 December (`submissionWindows.guess`): from then the form's place reads "Guesses are
 * closed." (GuessForm). The section goes after 10pm on 12 December (.until-after). The sub and
 * the prize line tie each count to its word (tieCounts), so "The 12 fastest" and "11 December"
 * never split. Layout: guess.css; the form: ui.css (Forms).
 *
 * Until the picture is up (guessImage in assets.ts) the form waits: the "?" tile, and in the
 * form's place the same title-and-line panel as a closed form ("The picture isn’t up yet.").
 * guessesBeforePicture in guess.ts shows the form anyway.
 */
export function GuessSection() {
  return (
    <section id="guess" aria-labelledby="guess-title" className="section guess until-after">
      <div className="container">
        <div className="guess-grid">
          <div className="guess-head">
            <h2 id="guess-title" tabIndex={-1} className="type-h2">
              {guessSection.title.text}
            </h2>
            <p className="section-sub type-note">{tieCounts(guessSection.sub)}</p>
            <p className="guess-prizes type-title text-navy">
              <KeepTogether text={tieCounts(guessSection.prizes)} />
            </p>
          </div>
          <GuessTile />
          <div className="guess-body">
            {guessesOpen ? (
              <GuessForm />
            ) : (
              <div className="form-box" data-form="guess" data-view="waiting">
                <DonePanel kind="guess" title={guessSection.waiting.title} body={guessSection.waiting.body} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
