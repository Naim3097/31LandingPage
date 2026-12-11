# 31 Cafe & Collectibles Official Launch: landing page

One page for the **31 Cafe & Collectibles Official Launch**, Saturday 12 December 2026, 10am to
10pm (Malaysia time), at Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur.

The page tells people what is on and how to get there, and ends with the terms and conditions for
every offer and activity on the day. It also takes two kinds of entry: an RSVP (in the Find us
panel, until doors open at 10am) and Guess the Pokémon (its own section after Activities, until
11:59pm on Friday 11 December). Walking in is still fine. Entries go to a Google Sheet; see
[Submissions](#submissions-rsvp-and-guess-the-pokémon).

It is presented in the UI language of the main website, **31collectibles.com**, so it reads as
part of that site: the same header and footer, the same container, type, colours, buttons, cards
and image tiles (see [Design](#design)). The words, photos, renders, the film and the big figures
(12.12, RM279 and RM259, 50 and 20 units, 31, 55 and 12 winners, the prize ledger) are the
approved ones. The launch-day content follows 31's brief of 8 December 2026 (the brand name, the
activity names Bid Battle, Binder Flex and Sip & Flip: Lucky Cup, four more offers, and the terms
and conditions). The brief changes no post-launch content: the cover's after line, the clock
lines, the Prizes coda, the closed RSVP and the after meta description read word for word as
before. What the after-10pm page still shows of the launch day (the activity cards, card 03's
photo, the prize ledger and the menu's Activities and Prizes lines) follows the brief like the
rest of the page, as does the brand name, and the Activities sub there now ends at "All five
run on 12.12."

Two client revisions from 4 December still hold: Discover shows its six products on one even grid
(`ProductGrid.tsx`), and the closing "12.12" in Find us is shown whole.

Stack: Next.js 16.5 (App Router, `cacheComponents`, Turbopack), React 19.3, Tailwind CSS 4.3
(tokens in CSS, `@theme`). The page prerenders as static HTML. No JS libraries: one small client
island (`MotionDirector`) plus the film player, the clock, the countdown and the two forms. One
font, Figtree, through `next/font`.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # types
npm run lint         # eslint, including the React Compiler rules
npm run build        # production build (the page prerenders as static HTML)
npm start            # serve the production build
```

Before changing framework code, read `AGENTS.md`: this Next.js version differs from older
releases, and its own guides are in `node_modules/next/dist/docs/`. `next dev` keeps its state in
`.next/dev` and `next build` writes `.next`, so a build does not disturb a running dev server.

| Environment variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live URL, e.g. `https://launch.31collectibles.com`. Sets `metadataBase`, so the share image and the JSON-LD image are absolute URLs. Set it in production (without it the build warns and the JSON-LD image stays relative). |
| `VERCEL_ENV` | Vercel sets it. Used only if `standInsLive` in `assets.ts` is switched off: then `production` makes the Space section run `noPhoto` until 31's own photos are in (see below). Read at build time. Not on Vercel? Set `VERCEL_ENV=production` for the production build in that case. |

## Design

The main website is the only reference. Values were measured from the live site (Edge, December
2026); where the site and the written brief differed, the site won.

- **Type:** Figtree stands in for the site's licensed Euclid Circular A (weights 400 to 700). Body
  16/24 in `#606882`, headings navy `#1C274C`: section h2 28/40 600 (20/28 below 1280px), card and
  block titles 18 to 20px 500, product names 16/24 500. No uppercase, letter-spacing or italics.
  Scale: `src/styles/type.css` (`type-h1` … `type-small`, `type-note` for the site's 14/22 line
  under a section heading and its card text, `type-figure` for the big numbers).
- **Colour:** white page; `#F8F9FB` subtle fills (the "View All" style button, the Intro circles,
  the coda card, the footer bar); `#F6F7FB` product image tiles; `#F3F4F6` for the one grey band
  (Activities, as the site's News page); `#E5E7EB` hairlines. Yellow `#F9B809` for primary
  buttons (white text), labels and the focus ring; the hero cards in the site's teal `#D8EDF1` and
  beige `#EDEAE2`. Tokens: `src/styles/tokens.css`.
- **Layout:** the site's container (1340px wide including its padding, 32px from 768px, 20px on
  phones). Sections are 60px top and bottom, the grey band 80px; the h2 row has an optional action
  on the right (Discover's "Shop online", as the site's "View All"), 28px above the content.
  `src/styles/layout.css` and `ui/SectionHead.tsx`.
- **Components** (`src/styles/ui.css`, `src/components/ui/`): yellow, navy and "View All" style
  buttons (radius 6px, 48px and 44px tall), the hero's pill buttons, the product tile, the News
  card (Activities), the set tag ("Launch day only"), rounded photo frames (10px), hairline rows,
  figures and static tally ticks.
- **Header and footer:** the site's white fixed header (logo row, then the text nav with Explore
  Products at the right; a plain menu panel on phones and tablets) and its four-column footer with
  the `#F8F9FB` bottom bar.
- **Logo:** `Logo.tsx` is an outlined SVG wordmark drawn to the size and weight of the logo on the
  site (140px wide, words in black, "31" and "&" in yellow) until 31's own file is set (see
  Other assets).
- **Motion:** none on scroll, as on the site. Only colour hovers (200ms) and the hero film, with its
  Pause control.

## What is where

| Section (id) | Components | Styles |
| --- | --- | --- |
| Header and menu panel | `src/components/nav/` | `src/styles/sections/nav.css` |
| Hero (`#top`) | `src/components/cover/` | `cover.css` |
| Intro (`#intro`) | `src/components/intro/` | `intro.css` |
| Space (`#space`) | `src/components/space/` | `space.css` |
| Discover (`#discover`) | `src/components/discover/` | `discover.css` |
| Offers (`#offers`) | `src/components/offers/` (`OfferPage` for the two ETBs, `DealCard` for the four deals) | `offers.css` |
| Activities (`#activities`) | `src/components/activities/` | `activities.css` |
| Guess the Pokémon (`#guess`) | `src/components/guess/` (`GuessSection`, `GuessTile`, `GuessForm`) | `guess.css` |
| Prizes (`#prizes`) | `src/components/prizes/` | `prizes.css` |
| Find us (`#find-us`) | `src/components/event/` (the RSVP is `RsvpForm.tsx`) | `event.css` |
| Terms and conditions (`#terms`) | `src/components/terms/` | `terms.css` |
| Footer | `src/components/footer/` | `footer.css` |

Shared pieces: `src/app/layout.tsx` (the font, metadata, JSON-LD, the inline head script),
`src/app/page.tsx` (section order), `src/styles/` (tokens, base, type scale, layout, components,
phases), `src/components/ui/` (Button, SectionHead, Figure, Tally, Rule, Render, RichText),
`PhotoSlot.tsx`, `Logo.tsx` (the wordmark), `time/EventClock.tsx` and
`motion/MotionDirector.tsx` (the phase clock and the menu's link and focus handling).

The two forms share `src/components/forms/` (fields, the submit button, the hidden fields, the
confirmation panel and its placeholder, focus handling) and the Forms block in
`src/styles/ui.css`. `time/Countdown.tsx` is the Find us countdown, and `src/lib/useNow.ts` holds
the second and minute clocks it and the forms read. Client islands: `MotionDirector`,
`EventClock`, `Countdown`, `RsvpForm`, `GuessForm` and the film player; everything else renders
on the server.

## Where the words live

Every visible word comes from a file in `src/content/`. Components never hold copy, so edit the
content file and the page follows. Apostrophes are typographic (’) on purpose.

| Words | File |
| --- | --- |
| Page title, meta description (and its after-the-launch version), share image alt | `src/content/meta.ts` |
| Event facts: name, date, hours, venue, address parts, Google Maps, Waze, website, Instagram, TikTok, calendar link, `launchOver` | `src/content/event.ts` |
| Skip link, header nav labels (Guess the Pokémon and T&C among them; `phase: "until-after"` takes a link out of the nav after 10pm on 12 December), Menu, Explore Products, the header's yellow button (RSVP until 10am on 12 December, then Find us), wordmark label, desktop running line | `src/content/nav.ts` |
| Menu panel: the nine entries (Find us has a before-doors description), Close and the two buttons (the old dialog's foot lines stay in the file but are not shown: the footer and the Space section carry them) | `src/content/contents.ts` |
| Hero: label, date, h1, cover lines (and after version), side card titles, buttons, film Pause/Play; the time-aware lines for the hero meta and the Find us standfirst (`clock`); the Find us countdown (`countdown`) | `src/content/cover.ts` |
| Intro: headline, lead, paragraph, the five items | `src/content/intro.ts` |
| Space: headline, body, café line | `src/content/space.ts` |
| Discover: headline, Shop online, lead, the six product names, closing, pull line | `src/content/discover.ts` |
| Offers: headline, sub, tag, both ETB offers (prices, savings, details, units, feet), the four deals (`deals`), the deal foot and the Terms link label, closing | `src/content/offers.ts` |
| Activities: the sub (its T&C link leaves at 10pm), the five listings, lot table, prizes, take-part lines (card 04's links to the Guess section), Terms link label | `src/content/activities.ts` |
| Guess the Pokémon section: h2, sub, prizes line, the label of the "?" tile, the "The picture isn’t up yet." panel (shown in the form's place only while `guessesBeforePicture` is `false`), and that flag | `src/content/guess.ts` |
| Prizes: sub, ledger rows, lots, coda | `src/content/prizes.ts` |
| Find us: headline, details (Entry has a before-doors version), buttons, recap, closing figure | `src/content/backcover.ts` |
| Terms and conditions: h2, intro line, General terms, Offer terms, Activity terms (31's approved wording, 8 December 2026) | `src/content/terms.ts` |
| Footer: column headings, event line, address, links, fine print, Back to top | `src/content/colophon.ts` |
| Alt text, captions, image flags, the Guess the Pokémon picture (`guessImage`) | `src/content/assets.ts` |
| Calendar file (the "Add to calendar" links in Find us and the footer; the RSVP confirmation sits under the Find us one). If you change it, raise `SEQUENCE` and update `DTSTAMP`, so calendars that already have it take the change | `public/launch.ics` |
| RSVP and Guess the Pokémon forms: the RSVP heading and line, field labels, errors, button and sending labels, privacy lines, confirmations, the cross-links between the two forms, closed, retry and reload messages, the no-JS lines, and when each form closes (`submissionWindows`) | `src/content/forms.ts` |

Headlines wrap on their own, as on the site. If you change a line of copy, check it at 320, 360
and 390px wide.

Rules the copy keeps (spec section 5): numerals everywhere except headlines; no em dashes; no
hype words; no "exclusive", "free" or "contests"; never instagram.com/31collectibles (without
the dot), which is an unrelated account. Never add timings, rules, prizes or contents that 31
has not confirmed.

Limits and stock: the terms and conditions (`src/content/terms.ts`) carry 31's approved wording
(8 December 2026), including "while stocks last" and the per-person limits, and stay word for
word as approved. Everywhere else, the Offers section included, there are still no limits and no
"while units last" or "while stocks last"; each of the six offers links to its own terms
instead ("Terms" in its foot). The Offers section still has no auction words (lot, bid, hammer).

## Time-aware text and the after state

Malaysia time (`Asia/Kuala_Lumpur`), whatever the visitor's own time zone.

- An inline script in `<head>` sets `html[data-phase]` before the first paint: `before`, `today`
  (12 Dec, midnight to 10am), `open` (10am to 10pm) or `after` (from 10pm on 12 December).
  `MotionDirector` switches it live at each boundary. CSS classes `.when-before`, `.when-today`,
  `.when-open`, `.when-after` and `.until-after` show the right version of a line with no layout
  shift, and so do `.until-open` (shown until 10am on 12 December: `before` and `today`) and
  `.from-open` (from 10am on: `open` and `after`), and `.until-guess-close` (shown until guesses
  close at midnight going into 12 December: `before`) and `.from-guess-close` (from then on:
  `today`, `open` and `after`). The last two hang on `submissionWindows.guess` being the start of
  `today`: if the guess window ever moves off midnight, their rules in `phase.css` move with it.
  Without JS the page shows the `before` state.
- From midnight going into 12 December (11:59pm on Friday 11 December is the last minute), Guess
  the Pokémon stops taking guesses. The form gives way to "Guesses are closed." / "Winners are
  announced at the launch on 12.12." at first paint, with no flash of the form
  (`.until-guess-close` / `.from-guess-close`), and card 04's "Send your guess below." goes. The
  section itself stays until 10pm.
- `EventClock` writes the hero's meta line and the Find us standfirst ("Doors open in 8 days.",
  "Doors open tomorrow at 10am.", and so on).
- Until 10am on 12 December the Find us standfirst shows a countdown to the doors opening (days,
  hours, minutes and seconds, in Malaysia time; no days part on the day itself, and no seconds
  for visitors who ask for reduced motion). Screen readers skip it and read the `EventClock` line
  instead, which stays in the page as its summary. Without JS the standfirst reads "Doors open at
  10am." and there is no countdown.
- At 10am on 12 December the countdown goes and the `EventClock` line shows again, the RSVP in
  Find us goes (people just walk in; an RSVP someone is filling in at that moment stays until they
  send it, and the server takes it until 10pm), the header's yellow button changes from RSVP to Find us, the
  Entry lines (hero and Find us) change from "Walk in. RSVP if you can." to "Walk in. Nothing to
  book.", the menu's Find us entry drops "and RSVP" from its description, and "RSVP if you can."
  goes from the General terms with the other RSVP lines.
- From 10pm on 12 December the page stops selling the deal: the Offers section, the header's
  Offers link and the menu's Offers entry disappear, the hero's side cards go (the banner takes
  the full width), the cover line and the hero buttons switch to their after versions, and the
  recap and "Add to calendar" (Find us and the footer) go. The Guess the Pokémon section, its
  header link and its menu entry go too. So do the terms and conditions section, its T&C link in
  the header, its menu entry and every Terms link (the six offers and cards 01 to 04), and the
  Activities sub ends after "All five run on 12.12.", so nothing points at the hidden section.
  The page then ends with Find us and the footer, as before.
- The head script also reads what this device remembers (see Submissions) and sets
  `html[data-rsvp="done"]` and `html[data-guess="done"]` for a visitor who has already RSVP'd or
  guessed. Until the page's JS takes over, such a form shows as a blank box the size of its
  confirmation, so a returning visitor never sees the form flash before the confirmation.
- **On Sunday 13 December set `launchOver: true` in `src/content/event.ts` and redeploy.** The
  server then renders the after state too, so visitors without JS, search engines and link
  previews see it, and the meta description switches to `meta.descriptionAfter`.

## Submissions (RSVP and Guess the Pokémon)

Every RSVP and every guess becomes a row in a Google Sheet that only 31 and the agency can see.
The site posts each one to a small Apps Script web app bound to that sheet
(`apps-script/Code.gs`); there is no database and no other service.

**How it works**

- The forms call two Server Actions (`submitRsvp`, `submitGuess` in
  `src/lib/submissions/actions.ts`) through the browser wrappers `sendRsvp` and `sendGuess`
  (`client.ts`). The browser checks each field with the shared rules (`validate.ts`) and shows
  the message under the field at once; the server checks again and has the last word.
- The server also checks the hidden honeypot field (filled by bots: it pretends all went well and
  stores nothing) and the submission window (`submissionWindows` in `src/content/forms.ts`).
  RSVPs close when the doors close, 10pm on 12 December (the page itself stops showing the RSVP
  at 10am, when the doors open). Guesses close at `submissionWindows.guess`,
  `2026-12-12T00:00:00+08:00`: midnight going into Saturday 12 December, so the last guesses
  come in at 11:59pm on Friday 11 December. That is the start of the `today` phase, so the page
  shows "Guesses are closed." from the same moment. After its window a submission gets the
  closed message, and once `launchOver` is set nothing is accepted.
- Mobile numbers are stored as `+60123456789` (Malaysian numbers typed as `012-345 6789`,
  `+60 12-345 6789` and so on, or any international number starting with `+`). Emails are
  stored in lower case.
- Each fill of a form carries a random submission ID made in the browser, so a retry after a
  network problem never adds a second row. If the visitor changes anything before retrying, the
  retry gets a new ID (the first try may have reached the sheet after all, and the sheet then
  answers honestly that this person is already on the list).
- A page left open across a new deployment can no longer reach the server's form handling (each
  build has its own). Its visitors see "This page has been updated since you opened it. Reload the
  page to send your RSVP." (or guess) instead of the retry message. Expect this after every
  redeploy in launch week (the picture, the variables, `launchOver`). If the Vercel
  plan has Skew Protection (Settings > Advanced), turning it on lets those open pages keep working. One entry per person: a second RSVP or guess with the
  same mobile number or email is recognised. RSVP then says "You’re already on the list", and
  Guess says "You’ve already entered" (the first guess stands).
- This device remembers that it RSVP'd or guessed, and the visitor's name, mobile and email, so
  the confirmation shows again on a return visit and the other form is prefilled (`device.ts`,
  localStorage only).
- The correct answer is never in the site's code. It lives in the sheet's Settings tab, so it
  never reaches a browser.
- Server logs carry the form, the submission ID and the result only: never a name, number,
  email or answer.
- **On localhost without the two variables below**, entries go to `web/.data/submissions.json`
  (git-ignored) with the same rules, so the forms work before the sheet exists. A production or
  preview deployment without them saves nothing: visitors see the retry message and the server
  log names the missing variable.

| Environment variable | What it does |
| --- | --- |
| `SHEETS_WEBHOOK_URL` | The Apps Script web app URL (ends in `/exec`). Server only. |
| `SHEETS_WEBHOOK_SECRET` | The shared password, the same as the script's `SHARED_SECRET` property. Server only. Never prefix either with `NEXT_PUBLIC_`. |

**Setting up the sheet (once, about 5 minutes).** The same steps are at the top of `Code.gs`.

1. Create a Google Sheet with the account that should own the entries, for example "31 Launch
   entries". Share it only with the people who need to see it.
2. In the sheet: Extensions > Apps Script. Delete what is in `Code.gs`, paste the whole of
   `web/apps-script/Code.gs`, and Save.
3. Make a password of at least 32 random letters and numbers. In Apps Script: Project Settings >
   Script Properties > Add script property: `SHARED_SECRET` = the password.
4. In the editor, choose `setup` in the function list and click Run. Google asks you to authorise
   the script: pick your account, then Allow (the script can only open this one spreadsheet). If it
   says "Google hasn’t verified this app", click Advanced, then "Go to …": it is your own script.
   The sheet now has three tabs: RSVPs, Guesses and Settings, with frozen bold headers, in
   Malaysia time.
5. Deploy > New deployment > Select type (the gear) > Web app. Execute as: Me. Who has access:
   Anyone. Deploy, and copy the Web app URL (it ends in `/exec`).
6. In Vercel: Settings > Environment Variables, for **Production and Preview**:
   `SHEETS_WEBHOOK_URL` = the Web app URL, `SHEETS_WEBHOOK_SECRET` = the password. Redeploy.
7. For localhost, put the same two lines in `web/.env.local` and restart `npm run dev` (or leave
   them out to use the local file).
8. Check: open the Web app URL in a browser; it shows `{"ok":true,...,"secretSet":true}`. Send a
   test RSVP from the page, find its row in RSVPs, then delete that row.

`apps-script/appsscript.json` is the matching manifest (Malaysia time zone, web app as above). It
is optional: Apps Script makes its own unless "Show appsscript.json" is turned on in Project
Settings.

**Reviewing entries.** RSVPs: Submitted at, Name, Mobile, Email, People, Submission ID. Guesses:
Submitted at, Name, Mobile, Email, Answer, Correct, Winner, Submission ID. Newest at the bottom.
Sorting, filtering and extra columns of your own to the right are fine; keep row 1 as it is.
Values that a spreadsheet would read as a formula are stored with a leading apostrophe, so they
show as typed and never run.

**On the day (Guess the Pokémon).** The sheet gets a "31 Launch" menu (reload the sheet after
setup to see it).

- **Set the answer:** Settings tab, A2: the correct answer. B2: other names or spellings to accept,
  separated by commas. Capitals, accents, spaces and punctuation never matter.
- **Check answers** writes Yes or No in Correct for every guess. Guesses that arrive once A2 is
  set get it straight away. To accept another spelling later, add it to B2 and run Check answers
  again (it rewrites the Correct column, so do not edit Correct by hand).
- **Before you pick:** delete the test guesses (Name ends "(delete me)"), as with the test RSVP.
  Guesses with a Submitted at between about 9:45am and 2:35pm on Sunday 6 December were sent
  while the page showed the "?" tile, before the picture was up. For the exact end time, see
  Vercel > Deployments: the time "Swap in 31's own photos and the BICO mascot hero slides" went
  live. If one of those guesses is correct, Pick the 12 winners ranks it ahead of everyone who
  saw the picture. If 31 decides those guesses can't win, type Before picture in their Winner
  cells before running Pick the 12 winners (anything typed in a Winner cell keeps that guess out).
- **Pick the 12 winners** (once guesses have closed, at midnight going into 12 December) checks
  the answers, asks, then marks the 12 fastest correct guesses sent by 11:59pm on Friday
  11 December: "Winner 1" to "Winner 12" in the Winner column, in order of Submitted at (equal
  times: the row nearer the top first). It shows each winner's name, mobile and row. Running it
  again never marks anyone twice: anyone already marked keeps their place, and only free places
  are filled (if fewer than 12 guesses are correct, the other places stay free).
- **Next in line**, for a winner who isn’t in store at the launch: type Not in store in their
  Winner cell, then run Next in line. It checks the answers, gives that place (Winner 3, say) to
  the next fastest correct guess with no Winner value, and shows the name and mobile. Anything
  typed in a Winner cell keeps that guess out; only "Winner 1" to "Winner 12" hold a place.
- **Changed A2 or B2 after picking?** The winners already marked stay as they are, so they may no
  longer be the 12 fastest correct answers; Pick the 12 winners and Next in line say so when that
  happens. Clear every "Winner 1" to "Winner 12" cell in the Winner column (keep Not in store),
  then run Pick the 12 winners again.
- The Settings tab's how-to lines say the same in short.
- **The deadline is in two places:** `submissionWindows.guess` in `src/content/forms.ts` (the
  website stops taking guesses) and `GUESS_DEADLINE` in `Code.gs` (only guesses sent before it
  can win; the sheet allows a minute past it, because Submitted at is when the sheet wrote the
  row, a few seconds after the website took the guess). If 31 ever moves it, change both, the
  Guess the Pokémon sub, the T&C line, the 11:59pm wording in `Code.gs` (its header and the
  Settings how-to line; then run Set up sheet), and the `.until-guess-close` /
  `.from-guess-close` rules in `phase.css`.

**Changing `Code.gs` later:** paste the new version, Save, then Deploy > Manage deployments > Edit
(pencil) > Version: New version > Deploy. The URL stays the same. A new deployment would make a
new URL, which Vercel would then need.

**The 8 December update to `Code.gs`** (Pick the 12 winners and Next in line replace the random
draw, and the Settings tab gets new how-to lines) changes only the menu and the Settings tab:
`doPost` and `doGet` are as they were. In the sheet: Extensions > Apps Script, paste the new
`Code.gs` over the old one, Save, reload the sheet, then 31 Launch > Set up sheet (it rewrites
the how-to lines in Settings and keeps A2, B2 and every entry). No redeploy: the web app keeps
its deployment and URL, and Vercel needs nothing.

**After the launch**

- Guesses stop at midnight going into 12 December and RSVPs at 10pm on 12 December (the server
  checks the time), and the page hides both forms by then. Setting `launchOver: true` on
  13 December closes both for good.
- Once the winners have their prizes, archive the web app (Deploy > Manage deployments > Archive)
  so its URL stops accepting posts, and remove the two variables from Vercel.
- The sheet holds people's contact details. Keep it private, and delete the entries when 31 no
  longer needs them for the launch (PDPA).

| File | What it does |
| --- | --- |
| `src/content/forms.ts` | Every word of both forms, and `submissionWindows` |
| `src/lib/submissions/validate.ts` | The shared field rules and messages (browser and server) |
| `src/lib/submissions/client.ts` | `sendRsvp` / `sendGuess`: what the forms give `useActionState` |
| `src/lib/submissions/actions.ts` | The two Server Actions |
| `src/lib/submissions/submit.ts` | What the actions do: window, validation, honeypot, store, result |
| `src/lib/submissions/sheets.ts` | Posts to the Apps Script web app (server only) |
| `src/lib/submissions/dev-store.ts` | `.data/submissions.json` on localhost |
| `src/lib/submissions/store.ts` | Picks the sheet or the local file from the environment |
| `src/lib/submissions/device.ts` | What this browser remembers (localStorage) |
| `src/lib/submissions/windows.ts`, `types.ts` | When each form closes; the shared types |
| `apps-script/Code.gs` | The Google Sheet side: saving, duplicates, the 31 Launch menu (Set up sheet, Check answers, Pick the 12 winners, Next in line) |

## Swapping in 31's own photos and footage

Every image is a slot in `src/content/assets.ts`:

```ts
{ src, desktopSrc?, alt, desktopAlt?, aspect: { phone, desktop? }, focal: { phone, desktop? }, caption?, standIn }
```

1. Put the file in `public/media/...` (any JPG; it is served as AVIF/WebP at the right size).
2. Set `src` (and `desktopSrc` if the desktop crop is a different file), and write `alt` from what
   the photo shows.
3. Set `standIn: false`. A `caption` renders only then: write it from what the photo shows and
   have 31 approve it. Stand-ins are never captioned or described as 31's.
4. Keep `aspect` as it is. Most frames on the page now set their own shape (the Intro circles, the
   Space grid, the Discover banner, the 3:2 Activities photos), so use `focal` (an
   `object-position`, e.g. `"44% 46%"`) to keep the subject in frame.

The current photos share one grade: lifted blacks, teal-navy shadows, warm gold highlights, 10 to
20% less saturation. Grade 31's photos the same way so they sit with the rest. Product renders are
never graded or mirrored.

**The Space section** has three modes (`space.mode`, decided in `assets.ts`):

| Mode | When | What shows |
| --- | --- | --- |
| `real` | as soon as `spaceReal` is set (now, since 6 Dec 2026) | 31's photos in all four slots; a caption shows under a photo once its slot has one |
| `standIn` | while `spaceReal` is `null`, everywhere, the live site included (`standInsLive = true`, the agency's call on 4 Dec 2026) | stock photos with no captions; the footer's "Some photographs are illustrative." covers them |
| `noPhoto` | only if `standInsLive` is switched off: production (`VERCEL_ENV=production`) then runs it until `real` | headline, body and one full-width rounded photo (fingertips on yellow sleeves) |

To go `real`, fill `spaceReal` in `assets.ts` with four slots: the main room (the large photo
on the left from 768px), the display wall or cases and the counter (the two small photos side by
side), and the café bar (the photo above the café line).

**The cover film** is `heroMedia` in `assets.ts`: a portrait and a landscape version, each with
an AV1 WebM, an H.264 MP4 and a poster (frame 0 as PNG). Replace the files in
`public/media/hero/` (same names) and nothing else changes. What the page expects:

- A loop at 24fps, no audio. Portrait 720x1280 (WebM about 0.4MB, MP4 about 0.9MB), landscape
  1280x720 (about 0.5MB / 1.2MB). Export clean, without grain.
- Now 10.5s, three slides of the BICO mascot (supplied 6 Dec 2026): the mascot waving, at the card
  table, then with a coffee. Each holds 2.75s with a slow push-in and dissolves into the next
  over 0.75s; the last dissolves back into the first, so the loop has no cut. The posters are
  the first slide, at 1920x1080 and 1080x1920. Each portrait slide holds the whole mascot in its
  middle 4:5, which is what the phone banner shows; above and below it is a blurred close-up of
  the same picture. The old card footage is gone from the film.
- The banner crops the film from its centre (`object-fit: cover`): the landscape version at 3:2
  to 16:10 from 480px wide (a little off the sides), the portrait version at 4:5 below 480px (the
  middle 70% of its height). The copy sits on the left of the banner over a dark left-to-right
  gradient, so keep the landscape version's subjects right of centre (about x 55 to 85%). On
  phones the copy covers the whole banner, so keep the portrait version calm and dark.
- Encodes, for example:

```bash
ffmpeg -i master-portrait.mov -an -vf "fps=24,scale=720:1280" -c:v libx264 -profile:v high -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart film-portrait.mp4
ffmpeg -i master-portrait.mov -an -vf "fps=24,scale=720:1280" -c:v libsvtav1 -crf 40 -preset 6 -pix_fmt yuv420p film-portrait.webm
ffmpeg -i film-portrait.mp4 -frames:v 1 poster-portrait.png
```

  (the same for landscape at 1280x720). The film loads after the page, never for reduced motion,
  Save-Data or 2G, pauses off screen, and has a Pause control.

The Find us backdrop shows another game's cards, but it is blurred to texture.

**Activities card 03 (Sip & Flip: Lucky Cup)** shows a stock photo of a hot latte
(`public/media/activities/sip-flip-hot.jpg`, `activityPhotos.sipFlip` with `standIn: true`) until
31 supplies a photo of its own hot drink: the activity is for hot drinks only, and 31's own photo
of the game shows iced drinks. Swap it in with steps 1 to 4 above (keep the 3:2 frame and set
`focal` so the cup sits in the middle).

**The Guess the Pokémon picture** is `guessImage` in `assets.ts`. Put the file at
`public/media/guess/pokemon.png` (any name that does not give the answer away; PNG or JPG; square
or landscape, at least 1200px on the long side). Then set `guessImage` to
`{ src: "/media/guess/pokemon.png", alt: "The Pokémon to guess", width, height }` with the file's
pixel width and height. Keep the alt as it is: it must not give the answer away. Export the file
without metadata (for example Photoshop's Export As with Metadata: None, or `exiftool -all=
pokemon.png`), and never use the answer as a layer or document name: the original file is public
at its URL, and its metadata can carry those names. Until the picture is set the section shows a
"?" tile everywhere (localhost, previews and the live site). The form is open beside it
(`guessesBeforePicture` is `true` in `src/content/guess.ts`, the agency's call on 6 December
2026). Only a person's first guess counts, so anyone who guesses before the picture is up has used
their guess. To make the form wait for the picture instead, set `guessesBeforePicture` to
`false`: the form's place then shows "The picture isn’t up yet. Come back here to send your
guess." until the picture is set.

**Other assets**

- Logo: set `brandLogo` in `assets.ts` to 31's official logo file (the one in the main site's
  header: black words on white) to replace the SVG wordmark in `Logo.tsx`. It shows at the same
  width (140px; the header uses the site's 154px on phones and 172px on tablets).
- Share image: `public/og/launch-2.jpg` (`ogImage` in `meta.ts`), 1200x630, under 150KB: the
  first cover film's poster (a graded Charizard card) under the hero banner's gradient, with the
  wordmark, "Official Launch", the h1 ("The official launch of / 31 Cafe & Collectibles"),
  12.12 2026 and the address in Figtree, as on the hero. It replaced `launch.jpg`, whose h1 still
  read "31 Collectibles", on 8 December 2026. It does not use the BICO poster, whose hoodie reads
  "31 COLLECTIBLES" (question 8 below). Save a changed image under a new name and update
  `ogImage.url`: WhatsApp, Facebook and the rest cache a preview by the image's URL.
- Favicon: `src/app/icon.svg`, the yellow "31" on a clear background, as the site's.
- Product renders (`renders` in `assets.ts`): 31's own shop renders. Each has a `box` (the
  product's rectangle inside the file, in pixels) that the Offers tiles and the hero cards size
  the product by; measure it again if you swap a file.
- No longer shown, kept in `public/media/`: `contents.jpg` (the old Contents dialog's photo),
  `grain.png` (the old cover grain) and `activities/sip-flip-cups.jpg` (31's own photo of iced
  drinks in 31 cups, card 03's photo until 8 December 2026; Sip & Flip: Lucky Cup is hot drinks
  only).

## Flags

| Flag | File | Now | Turn it when |
| --- | --- | --- | --- |
| `standIn` (per slot) | `src/content/assets.ts` | `false` for the Intro illustrations, the Space photos and Activities cards 01, 02, 04 and 05 (31's own, 6 Dec 2026); `true` for card 03's hot latte (8 Dec 2026), the Discover singles photo and the Find us backdrop | that slot holds 31's own photo |
| `illustrativePhotos` | `src/content/assets.ts` | `true` | 31's photos have replaced the stock; it removes "Some photographs are illustrative." from the footer |
| `guessImage` | `src/content/assets.ts` | set (`/media/guess/pokemon.jpg`, 6 Dec 2026): the picture shows in the Guess the Pokémon section | `null` brings back the "?" tile |
| `guessesBeforePicture` | `src/content/guess.ts` | `true`: the guess form is open before the picture is up | `false` makes the form wait for the picture (a guess at the "?" uses up that person's one guess) |
| `binderPrizeImage` | `src/content/assets.ts` | `true` since 8 Dec 2026, when 31 confirmed the Binder Flex prize is the 30th Celebration Binder Collection: its render shows in the Prizes ledger's "One of each" row | `false` takes the render out |
| `prizeTotalConfirmed` | `src/content/prizes.ts` | `false`: the Prizes sub reads "Every prize, added up.", 31's choice (8 Dec 2026) | `true` swaps in its held line, "98 prizes across three activities, plus 15 lots to bid on." (correct for the confirmed totals) |
| `launchOver` | `src/content/event.ts` | `false` | Sunday 13 December, then redeploy |
| `space.mode` | `src/content/assets.ts` | automatic | see the Space section above |
| `submissionWindows.guess` | `src/content/forms.ts` | `2026-12-12T00:00:00+08:00`: midnight going into 12 December, so guesses run up to 11:59pm on Friday 11 December (8 Dec 2026) | only if 31 moves the deadline: change `GUESS_DEADLINE` in `Code.gs`, the Guess the Pokémon sub, the T&C line and the `.until-guess-close` / `.from-guess-close` rules with it, then redeploy |
| `SHEETS_WEBHOOK_URL`, `SHEETS_WEBHOOK_SECRET` | Vercel (Production and Preview), `web/.env.local` | not set: localhost saves to `.data/submissions.json`, deployments save nothing | the Google Sheet is set up (see Submissions) |

## Open questions for 31

These stay off the page until 31 answers:

1. The usual prices. Are RM399 (30th Celebration ETB), RM349 (Delta Reign ETB), RM25 (a sleeved
   booster pack) and RM330 (a One Piece booster box) the in-store usual prices? The online shop
   lists different ones (the 30th Celebration ETB at RM649, for example), and the ETB tiles'
   "You save" lines depend on the first two.
2. "ETB 30th Celebration", 31's heading for the ETB offer terms, also heads the Delta Reign box's
   terms. Should it read "Elite Trainer Boxes"? (The terms keep 31's words until then.)
3. The exact name and edition of the OP-18 box among the Sip & Flip: Lucky Cup prizes.
4. Does 31 buy cards from walk-ins? If yes, the Intro's Trade item (`intro.ts`) can say "Buy, sell
   or swap."
5. Captions for the Space photos (31's photos are in since 6 Dec 2026, without captions).
6. 31's official logo file for `brandLogo` (the SVG wordmark stands in for it), and whether the
   page may use the site's licensed face, Euclid Circular A (Figtree stands in; swap it in
   `layout.tsx` and `--font-sans` in `tokens.css`).
7. A photo of 31's own hot drink for card 03 (a stock latte stands in; see the photos section).
8. The BICO mascot slides in the hero film and its posters (`public/media/hero/`, supplied
   6 Dec 2026) show "31 COLLECTIBLES" on the mascot's hoodie in all three slides, plainly
   readable on desktop right beside the new "31 Cafe & Collectibles" headline. Will 31 send
   slides with the new name, or keep these, for example because they match the real merch? New
   files drop into `public/media/hero/` under the same names (see "The cover film").

About the RSVP and Guess the Pokémon:

9. The picture is in (6 Dec 2026) and shows three silhouettes, while the sub reads "Name the
   Pokémon in the picture." and the form has one "Your guess" field. Which one is to be named, or
   all three? Anyone who guessed at the "?" tile before the picture went up has used their guess.
   Now that the 12 fastest correct answers win, a correct guess sent at the "?" (6 December,
   about 9:45am until the picture went up at about 2:35pm) would rank ahead of everyone who saw
   the picture. Can those guesses win? If not, type Before picture in their Winner cells before
   Pick the 12 winners.
10. PDPA: is there a privacy policy URL to link from the two privacy lines, and what is the data
    user's legal name (31 Cafe & Collectibles or the company)?
11. RSVPs stop at 10am on the day (the page hides the form, except for someone filling it in at
    that moment; the server still accepts until 10pm). Is that acceptable?

Answered:

- 6 Dec 2026: card 04 shows the picture to guess itself (the same file as `guessImage`).
- 8 Dec 2026, in 31's launch-day brief:
  - UPC's full name: Ultra Premium Collection (30th Celebration), 4 of the 15 Bid Battle lots.
  - Sip & Flip: Lucky Cup: buy any hot drink and check under the cup for a winner tag. 55 winners:
    50 Pokémon fun packs, 3 Delta Reign packs, 1 OP-18 box and 1 Pokémon 30th Celebration pack.
  - Guess the Pokémon: 12 winners (5 Delta Reign packs and 7 selected Blokees models). The 12
    fastest correct answers win; guesses close at 11:59pm on Friday 11 December; winners are
    announced in store at the launch, and if a winner isn’t in store the prize goes to the next
    correct answer in line (the sheet's Pick the 12 winners and Next in line). Guesses are sent on
    this page (the terms: "Send your guess on this page").
  - The Binder Flex prizes include the 30th Celebration Binder Collection (`binderPrizeImage` is
    on). The prize total is now 98 prizes across three activities, plus 15 lots to bid on.
  - "All five run on 12.12." stays as the Activities sub. After 10pm it is the whole sub: the old
    after line ("Times and details to follow on @31.collectibles.") is gone, and the T&C link
    leaves with the section.
