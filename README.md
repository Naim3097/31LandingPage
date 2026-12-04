# 31 Collectibles Official Launch: landing page

One page for the **31 Collectibles Official Launch**, Saturday 12 December 2026, 10am to 10pm
(Malaysia time), at Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur.

The page is **awareness only**: it tells people what is on and how to get there. There is no
RSVP, registration, ticket, sign-up, form or lucky draw anywhere on it. People just walk in.

It is presented in the UI language of the main website, **31collectibles.com**, so it reads as
part of that site: the same header and footer, the same container, type, colours, buttons, cards
and image tiles (see [Design](#design)). The words, photos, renders, the film and the big figures
(12.12, RM279 and RM299, 50 and 10 units, 21 winners, the prize ledger) are the approved ones.

Two client revisions from 4 December still hold: Discover shows its six products on one even grid
(`ProductGrid.tsx`), and the closing "12.12" in Find us is shown whole.

Stack: Next.js 16.5 (App Router, `cacheComponents`, Turbopack), React 19.3, Tailwind CSS 4.3
(tokens in CSS, `@theme`). The page prerenders as static HTML. No JS libraries: one small client
island (`MotionDirector`) plus the film player and the clock. One font, Figtree, through
`next/font`.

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
| Offers (`#offers`) | `src/components/offers/` | `offers.css` |
| Activities (`#activities`) | `src/components/activities/` | `activities.css` |
| Prizes (`#prizes`) | `src/components/prizes/` | `prizes.css` |
| Find us (`#find-us`) | `src/components/event/` | `event.css` |
| Footer | `src/components/footer/` | `footer.css` |

Shared pieces: `src/app/layout.tsx` (the font, metadata, JSON-LD, the inline head script),
`src/app/page.tsx` (section order), `src/styles/` (tokens, base, type scale, layout, components,
phases), `src/components/ui/` (Button, SectionHead, Figure, Tally, Rule, Render, RichText),
`PhotoSlot.tsx`, `Logo.tsx` (the wordmark), `time/EventClock.tsx` and
`motion/MotionDirector.tsx` (the phase clock and the menu's link and focus handling).

## Where the words live

Every visible word comes from a file in `src/content/`. Components never hold copy, so edit the
content file and the page follows. Apostrophes are typographic (’) on purpose.

| Words | File |
| --- | --- |
| Page title, meta description (and its after-the-launch version), share image alt | `src/content/meta.ts` |
| Event facts: name, date, hours, venue, address parts, Google Maps, Waze, website, Instagram, TikTok, calendar link, `launchOver` | `src/content/event.ts` |
| Skip link, header nav labels, Menu, Explore Products, wordmark label, desktop running line | `src/content/nav.ts` |
| Menu panel: the seven entries, Close and the two buttons (the old dialog's foot lines stay in the file but are not shown: the footer and the Space section carry them) | `src/content/contents.ts` |
| Hero: label, date, h1, cover lines (and after version), side card titles, buttons, film Pause/Play; the time-aware lines for the hero meta and the Find us standfirst (`clock`) | `src/content/cover.ts` |
| Intro: headline, lead, paragraph, the five items | `src/content/intro.ts` |
| Space: headline, body, café line | `src/content/space.ts` |
| Discover: headline, Shop online, lead, the six product names, closing, pull line | `src/content/discover.ts` |
| Offers: headline, sub, tag, both offers (prices, savings, details, units, feet), closing | `src/content/offers.ts` |
| Activities: sub, the five listings, lot table, prizes, take-part lines | `src/content/activities.ts` |
| Prizes: sub, ledger rows, lots, footnote, coda | `src/content/prizes.ts` |
| Find us: headline, details, buttons, recap, closing figure | `src/content/backcover.ts` |
| Footer: column headings, event line, address, links, fine print, Back to top | `src/content/colophon.ts` |
| Alt text, captions, image flags | `src/content/assets.ts` |
| Calendar file (the "Add to calendar" link) | `public/launch.ics` |

Headlines wrap on their own, as on the site. If you change a line of copy, check it at 320, 360
and 390px wide.

Rules the copy keeps (spec section 5): numerals everywhere except headlines; no em dashes; no
hype words; no auction words (lot, bid, hammer) near the offers; no "exclusive", "free",
"contests", "while units last" or per-customer limits; never instagram.com/31collectibles
(without the dot), which is an unrelated account. Never add timings, rules, prizes or contents
that 31 has not confirmed.

## Time-aware text and the after state

Malaysia time (`Asia/Kuala_Lumpur`), whatever the visitor's own time zone.

- An inline script in `<head>` sets `html[data-phase]` before the first paint: `before`, `today`
  (12 Dec, midnight to 10am), `open` (10am to 10pm) or `after` (from 10pm on 12 December).
  `MotionDirector` switches it live at each boundary. CSS classes `.when-before`, `.when-today`,
  `.when-open`, `.when-after` and `.until-after` show the right version of a line with no layout
  shift. Without JS the page shows the `before` state.
- `EventClock` writes the hero's meta line and the Find us standfirst ("Doors open in 8 days.",
  "Doors open tomorrow at 10am.", and so on).
- From 10pm on 12 December the page stops selling the deal: the Offers section, the header's
  Offers link and the menu's Offers entry disappear, the hero's side cards go (the banner takes
  the full width), the cover line and the hero buttons switch to their after versions, and the
  recap and "Add to calendar" (Find us and the footer) go.
- **On Sunday 13 December set `launchOver: true` in `src/content/event.ts` and redeploy.** The
  server then renders the after state too, so visitors without JS, search engines and link
  previews see it, and the meta description switches to `meta.descriptionAfter`.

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
| `real` | as soon as `spaceReal` is set | 31's photos in all four slots, with captions |
| `standIn` | until then, everywhere, the live site included (`standInsLive = true`, the agency's call on 4 Dec 2026) | stock photos with no captions; the footer's "Some photographs are illustrative." covers them |
| `noPhoto` | only if `standInsLive` is switched off: production (`VERCEL_ENV=production`) then runs it until `real` | headline, body and one full-width rounded photo (fingertips on yellow sleeves) |

To go `real`, fill `spaceReal` in `assets.ts` with four slots: the main room (the large photo
on the left from 768px), the display wall or cases and the counter (the two small photos side by
side), and the café bar (the photo above the café line).

**The cover film** is `heroMedia` in `assets.ts`: a portrait and a landscape version, each with
an AV1 WebM, an H.264 MP4 and a poster (frame 0 as PNG). Replace the files in
`public/media/hero/` (same names) and nothing else changes. What the page expects:

- 14s loop at 24fps, no audio. Portrait 720x1280 (WebM 1.0MB or less, MP4 1.2MB or less),
  landscape 1280x720 (1.1MB / 1.3MB). Export clean, without grain.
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

Replace hero shot 3 and the Live Bidding photo first: both show Yu-Gi-Oh cards, a game 31 does
not list. The Find us backdrop also shows another game's cards, but it is blurred to texture.

**Other assets**

- Logo: set `brandLogo` in `assets.ts` to 31's official logo file (the one in the main site's
  header: black words on white) to replace the SVG wordmark in `Logo.tsx`. It shows at the same
  width (140px; the header uses the site's 154px on phones and 172px on tablets).
- Share image: `public/og/launch.jpg`, 1200x630, under 150KB: the film's poster under the hero
  banner's gradient, with the wordmark, "Official Launch", the h1, 12.12 2026 and the address in
  Figtree, as on the hero.
- Favicon: `src/app/icon.svg`, the yellow "31" on a clear background, as the site's.
- Product renders (`renders` in `assets.ts`): 31's own shop renders. Each has a `box` (the
  product's rectangle inside the file, in pixels) that the Offers tiles and the hero cards size
  the product by; measure it again if you swap a file.
- No longer shown, kept in `public/media/`: `contents.jpg` (the old Contents dialog's photo) and
  `grain.png` (the old cover grain).

## Flags

| Flag | File | Now | Turn it when |
| --- | --- | --- | --- |
| `standIn` (per slot) | `src/content/assets.ts` | `true` everywhere | that slot holds 31's own photo |
| `illustrativePhotos` | `src/content/assets.ts` | `true` | 31's photos have replaced the stock; it removes "Some photographs are illustrative." from the footer |
| `binderPrizeImage` | `src/content/assets.ts` | `false` | 31 confirms the Binder Appreciation prize is the 30th Celebration Binder Collection; it shows the render in the Prizes ledger |
| `prizeTotalConfirmed` | `src/content/prizes.ts` | `false` | 31 confirms the Sip & Flip and Guess the Pokémon totals; the Prizes sub becomes "88 prizes across three activities, plus 15 lots to bid on." |
| `launchOver` | `src/content/event.ts` | `false` | Sunday 13 December, then redeploy |
| `space.mode` | `src/content/assets.ts` | automatic | see the Space section above |

## Open questions for 31

These stay off the page until 31 answers:

1. 30th Celebration ETB normal price: the brief says RM399, 31's shop lists RM649. "You save
   RM120, or 30%" depends on it.
2. Which product "UPC Celebration" is (its official full name).
3. Sip & Flip: how it works, and the total prize count. Guess the Pokémon total. The "88" line
   stays off until both are confirmed.
4. Is the Binder Appreciation prize the 30th Celebration Binder Collection shown in the render?
   The exact name and edition of the OP-18 Box.
5. Does 31 buy cards from walk-ins? If yes, the Intro's Trade item (`intro.ts`) can say "Buy, sell
   or swap."
6. 31's interior photos for the Space section (the live site shows stock stand-ins until then) and 31's own
   footage (replace hero shot 3 and the Live Bidding photo first: both show Yu-Gi-Oh cards).
7. 31's official logo file for `brandLogo` (the SVG wordmark stands in for it), and whether the
   page may use the site's licensed face, Euclid Circular A (Figtree stands in; swap it in
   `layout.tsx` and `--font-sans` in `tokens.css`).

Also to decide before 12 December:

- After 10pm on 12 December the Activities sub still reads "All five run on 12.12. Times and
  details to follow on @31.collectibles." It needs an after version (for example the spec's "All
  five ran on 12.12."), added to `activities.ts` with the `.when-after` / `.until-after` classes.
- The Space section's stock stand-ins, live since 4 Dec 2026, include framed Yu-Gi-Oh cards (the
  large photo from 768px), a game 31 does not list. Replace that slot first when 31's photos arrive.
