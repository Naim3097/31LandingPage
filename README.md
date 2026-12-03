# 31 Cafe and Collectibles — Launch Day landing page

Single-page, mobile-first landing page for the 12.12.2026 launch, built from
`../31_cafe_collectibles_landing_page_master_prompt.md`.

**Scope of this build:** the public landing page and the full visitor RSVP journey
(form → confirmation → QR pass). The backend and admin dashboard (brief §8–9) are
**not built yet**. The RSVP form runs in *preview mode* until they are (see below).

Stack: Next.js 16 (App Router, static output) · React 19 · Tailwind CSS 4 · `qrcode`.
Deploys to Vercel as-is.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (the page prerenders as static HTML)
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Event name, date, tagline, venue, socials, lucky draw note | `src/content/event.ts` |
| Launch-day deals (prices, units) | `src/content/promotions.ts` |
| Activities, prizes, how to join | `src/content/activities.ts` |
| Post-launch promos, Collect 'Em All steps, café intro | `src/content/upcoming.ts` |
| Every photo and video slot (one place to add visuals) | `src/content/assets.ts` |
| Page sections | `src/components/sections/*`, `src/components/hero/*` |
| RSVP form, pass, QR | `src/components/rsvp/*` |
| RSVP data layer (demo + live adapters, validation) | `src/lib/rsvp/*` |
| Type scale, colours, buttons, cards | `src/app/globals.css`, `src/app/layout.tsx` |

Page order: hero → launch-day deals → activities → Collect 'Em All → the café → RSVP → after launch day.

**Design rules** (keep these when editing): text uses only the type styles in
`globals.css` (`type-display`, `type-h2`, `type-h3`, `type-figure`, `type-lead`,
`type-small`, `type-label`). Yellow is reserved for calls to action and key figures.
No eyebrow labels above headings, no icons in buttons, no pill badges. Cards in the same
row are equal height (activity cards use CSS subgrid).

Unconfirmed details are left empty in the content files (`null` / empty list) and the
page hides or softens them automatically. Nothing was invented: no timings, rules,
capacities or terms.

## Swapping in real assets

**Photos (café, products, prizes).** Every image on the page is a slot in
`src/content/assets.ts`. Until a photo is added, the slot shows a dashed frame saying what
belongs there (e.g. "Café photo: drinks bar"). Put the photo in `public/` (any size
JPG/PNG/WebP) and set that slot's `src`. Photos are cropped to fill the slot, served as
AVIF/WebP at the right size, and lazy-loaded. Slots:

- Deals: 30th Celebration ETB, Delta ETB, singles display, food and drinks (4:3)
- Activities: one photo per activity (16:10)
- Collect 'Em All: the special drinks or the stamp card (4:5)
- The café: one wide shot plus drinks bar, product wall, singles showcase, seating

**Hero video.** The hero currently has no footage and shows a typographic layout. To add a
clip (real café footage is best; a commercially licensed stock clip works as a stand-in),
export two crops and a poster frame:

```bash
# landscape 16:9 (desktop/tablet)
ffmpeg -i stock.mp4 -t 10 -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -an -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart hero-landscape.mp4
ffmpeg -i stock.mp4 -t 10 -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -an -c:v libvpx-vp9 -crf 40 -b:v 0 -row-mt 1 hero-landscape.webm
# portrait 9:16 (phones) — adjust the crop x-offset to keep the subject in frame
ffmpeg -i stock.mp4 -t 10 -vf "scale=-2:1280,crop=720:1280" -an -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart hero-portrait.mp4
ffmpeg -i stock.mp4 -t 10 -vf "scale=-2:1280,crop=720:1280" -an -c:v libvpx-vp9 -crf 40 -b:v 0 -row-mt 1 hero-portrait.webm
# posters = first frame of each crop (shown instantly, and to reduced-motion users)
ffmpeg -i hero-landscape.mp4 -frames:v 1 -c:v libwebp -quality 75 hero-landscape-poster.webp
ffmpeg -i hero-portrait.mp4 -frames:v 1 -c:v libwebp -quality 75 hero-portrait-poster.webp
```

Put the files in `public/media/hero/` and fill in `heroMedia` in `src/content/assets.ts`
(the commented example there matches these file names). Aim for 8–15 seconds, no audio,
≤1.5 MB per file. For stock footage, check the licence allows use in paid ads: clips that
show recognisable Pokémon or other branded products are often "editorial use only".

How the video behaves: the poster paints first; the video is attached only once the
browser is idle, picks the portrait or landscape crop, never loads for
reduced-motion or Data Saver users, pauses off-screen, and has a pause button.

**Logo.** Set `brandLogo` in `src/content/assets.ts` to a light (dark-background) version
of the logo. Until then a text wordmark in the brand colours is used.

**Social share image.** `public/og/launch-day.jpg` (1200×630). Set `NEXT_PUBLIC_SITE_URL`
to the live URL so share previews resolve absolute links (Vercel sets this automatically).

## RSVP: preview mode vs live

| Env var | Default | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_RSVP_MODE` | `demo` | `demo` stores RSVPs in the visitor's own browser only. `live` calls the API below. |
| `NEXT_PUBLIC_RSVP_API_BASE` | `/api` | Base URL of the RSVP API |
| `NEXT_PUBLIC_SITE_URL` | – | Canonical site URL for share previews |

In **demo mode** the full journey works (validation, duplicate-number check, registration
ID, QR code, saved pass, PNG pass, calendar file), but nothing reaches the 31 team, and
the form and pass say so. **Do not run paid ads against demo mode.**

What already works without a backend:
- Optional, multi-select activity pre-registration; "Pre-register" buttons on activity cards tick the activity and jump to the form.
- Lucky draw entry is automatic and shown on the pass. There is no separate sign-up.
- The pass shows status, registration ID, QR, event, date, activities and lucky-draw eligibility. Nothing has to be downloaded: the pass is kept in the browser (several passes per device are supported). Optional extras: phone-sized PNG pass, `.ics` calendar file, share link.
- Walk-ins are welcome throughout. RSVP is never presented as mandatory.

## Connecting the backend (contract for brief §8–9)

The page expects two endpoints. Types are in `src/lib/rsvp/types.ts`.

**`GET {API_BASE}/activities`** → `200`
```json
{ "activities": [ { "id": "binder-appreciation", "status": "open", "capacity": 40, "remaining": 12 } ] }
```
`status` is `open | full | closed`. `capacity`/`remaining` may be `null` (no cap). Full or
closed activities are disabled in the form. Activity IDs: `live-bidding`,
`binder-appreciation`, `sip-and-flip`, `guess-the-pokemon`.

**`POST {API_BASE}/rsvp`** (header `Idempotency-Key: <uuid>`)
```json
{ "fullName": "Aisyah Rahman", "phone": "+60123456789", "email": "", "activityIds": ["binder-appreciation"], "company": "" }
```
| Response | Body |
| --- | --- |
| `201` | `{ "registration": { "registrationId": "31-12026-0088", "qrPayload": "<opaque token>", "fullName": "…", "activityIds": [], "luckyDrawEligible": true, "createdAt": "ISO", "emailSent": false } }` |
| `400` | `{ "error": "VALIDATION", "fieldErrors": { "phone": "…" } }` |
| `409` | `{ "error": "DUPLICATE", "message": "…" }` |
| `409` | `{ "error": "ACTIVITY_FULL", "activityIds": ["…"], "message": "…" }` |
| `429` | rate limited |

Backend must-haves (from the brief, plus the security points the client can't enforce):
- Re-validate everything server-side. The client normalises phones to `+60…`; mirror `normalizePhone()` in `src/lib/rsvp/validation.ts`.
- Issue registration IDs server-side (`31-12026-` + zero-padded sequence) and make `qrPayload` a random, unguessable token tied to the record. Never encode personal data in the QR.
- Duplicates: reject with `DUPLICATE` and **do not return the existing registration**, so typing someone's number never reveals their details. Staff retrieve by phone or ID in the admin dashboard instead.
- Check activity capacity inside the same transaction as the insert, so slots can't oversell.
- Create one lucky draw entry per successful RSVP automatically. Track attendance separately.
- Treat a non-empty `company` field (honeypot) as a bot. Rate-limit by IP/phone. Honour `Idempotency-Key` so double taps don't create two RSVPs.
- Keep service-role keys server-side only (Route Handlers / Server Actions). Nothing privileged ships to the browser.
- Optional: email/WhatsApp the confirmation and set `emailSent: true`.

## Venue and social accounts

Set in `src/content/event.ts`, taken from 31's own listings (December 2026):

- **Venue:** Level 1, Menara 8trium, Bandar Sri Damansara, 52200 Kuala Lumpur, from the
  Google Maps listing "31 Cafe & Collectibles" (links to 31collectibles.com). "Google Maps"
  opens that listing; "Waze" starts navigation to its coordinates (3.197978, 101.6098385).
- **Launch-day hours:** 10am to 10pm, from the owner's "Opening Promo 12/12" post on the
  same listing. Used on the page, the pass and the calendar file.
- **Instagram:** [@31.collectibles](https://www.instagram.com/31.collectibles/) (with the dot).
  `instagram.com/31collectibles` without the dot is an unrelated US account; don't link it.
- **TikTok:** [@31collectibles](https://www.tiktok.com/@31collectibles)
- No official Facebook page was found, so none is linked.

Any mention of "Instagram" or "TikTok" in the content files is linked to these accounts
automatically.

## Still to confirm with 31

- Which activities can also be joined on the day without pre-registering, plus timings, final rules and capacities
- Final prize totals for Sip & Flip and Guess the Pokémon
- Lucky draw T&Cs and privacy-notice wording
- Café, product and prize photos, hero footage, and a logo version for dark backgrounds
