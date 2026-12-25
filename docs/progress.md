# Progress

## Current phase

Phase 1 — four pilots. Status: **complete, committed locally, awaiting reviewer feedback**. Do not start Phase 2 work until the reviewer answers.

## Last update

2026-12-25

## Working rules (short)

Read this file first. Stop at the end of phase 1 and each phase 2 round. Spanish (Spain) with the reviewer and in website copy; English in code and repo docs. Commit locally at the end of each phase and round, never push or deploy. No destructive git commands. Full rules in `AGENTS.md`.

## Repository notes

- Starting point: only `README.md` existed. Branch: `feture/first-design` (pre-existing name).
- Reference renders copied from the pitch material to `docs/reference/`: `trailer-open-front.png`, `trailer-evening.png`, `food-truck.png`. Reference only, never published.
- Reviewer sent extra physical references mid-phase (real mobile units: branded box trailers with fold-out side panels and steps). Used as physical-form reference only; not added to the repo, not published.
- Reviewer clarified the logo must iterate the two main letters **G** and **D**; the pitch-deck "GD" monogram is not reused or traced. Each pilot has an original outlined GD logo family (lockup, symbol, wordmark, light/dark, favicon).
- `docs/reference/golfdeck-logo.png` (existing deck monogram: a compact rounded-square GD split by a narrow gap, monoline) was added to the worktree's references as the conceptual starting point. None of the four logos copies its shapes; each reinterprets a paired, shared-silhouette GD: framed condensed GD + awning (01), geometric sun G + D sharing one horizon (02), expanded GD inside a rounded riso tile (03), didone italic GD with an exit dot (04). If the reviewer wants a closer geometric homage to the rounded-square split, it can be applied to the chosen direction in Phase 2.
- Reviewer added a zero-AI-slop rule set mid-phase. All four pilots were reworked against it (see "Rework after zero-AI-slop review").

## Phase 1 direction lines

1. **01-despliegue — "El Despliegue"**: GolfDeck is a precision machine that unfolds into a party; the brand is an engineering schedule crossed with a festival poster.
2. **02-hora-dorada — "Hora Dorada"**: GolfDeck is the best hour of the day; the brand is warm editorial hospitality at sunset.
3. **03-club-de-barrio — "Club de Barrio"**: GolfDeck is the club without a clubhouse, a street sports club for everyone; the brand is a risograph poster.
4. **04-sesion-continua — "Sesión Continua"**: GolfDeck is the travelling night show, a glowing screen that turns any place into the main event; the brand is a cinema title sequence.

Concept check: transformation / hospitality / belonging / spectacle. No two share a concept, palette, type pairing, layout or motion idea.

## Decisions (final for Phase 1)

### Shared scene
- Three.js r188 vendored locally, no build step, import map; procedural greybox in `pilots/shared/scene.js`; scroll driver in `pilots/shared/trailer.js`.
- Transparent canvas over a per-pilot CSS sky; six-stage reversible timeline; exponential damping 5.4/s; native scroll never blocked; stage copy in real HTML; headline and CTA painted before Three.js lazy-loads; static fallback for no WebGL, reduced motion or load failure.
- Timeline nodes (all procedural now, replaceable by `public/models/<node_name>.glb` in Phase 3): trailer_body, side_panel, deck, steps, led_strips, impact_screen, side_screens, hitting_mat, launch_monitor, projector, food_truck, golfer, golf_bag, lounge, crowd, plants, lanterns, festoon_lights, ball.
- Livery: scene loads each pilot's outlined `logo-lockup-dark.svg` (awning panel, truck header) and `logo-symbol-dark.svg` (trailer end wall, truck side, both golf bags) as textures. Canvas text fallback when no SVG is passed.
- Camera keys support portrait overrides (`lookP`, `fitP`, `aimP`).

### Typography (self-hosted, OFL, licences in `pilots/shared/fonts/`)
- 01: Big Shoulders 900 (condensed poster caps, physical and mechanical) + Barlow (plain workhorse body) + JetBrains Mono (technical annotations, schedules).
- 02: Newsreader (editorial serif with optical size, warm and magazine-like; replaces Fraunces) + Familjen Grotesk (calm body).
- 03: Archivo variable at width 125% and weight 900 (expanded sports-poster caps) + DM Mono (label-printer captions).
- 04: Bodoni Moda (high-contrast didone for cinema titles; replaces Instrument Serif) + Instrument Sans (neutral credits/body; replaces Space Grotesk).

### Logos (all iterate G + D, original, outlined SVG)
- 01: GD in Big Shoulders condensed with an orange awning flap lifting off the D and an orange deck line. Files in `pilots/01-despliegue/logo-*.svg`, `favicon.svg`.
- 02: GD built as a sunset: G is an open arc with a centre bar, D is a butter sun bowl on a stem, above a horizon with terracotta reflections. `pilots/02-hora-dorada/logo-*.svg`.
- 03: GD expanded inside a yellow riso sticker, blue ink with red offset duplicate; wordmark uses the same offset. `pilots/03-club-de-barrio/logo-*.svg`.
- 04: GD in Bodoni Moda italic with a lime dot leaving the D; light version sits on a midnight tile with corner brackets. `pilots/04-sesion-continua/logo-*.svg`.
- Each brand sheet shows the logo family: lockup light/dark, symbol light/dark, wordmark light/dark, favicon at 32 px and 16 px on light and dark chips.

### Rework after zero-AI-slop review (what changed and why)

Rejected and removed from the pilots:

- **Purple/pink sunset gradients** (02 sky was violet → pink → peach, and the 02 on-screen sky was blue → pink). Replaced by an earthy plum → terracotta → amber → cream sky and a plain blue course sky on the screen.
- **Space Grotesk and Instrument Serif (04)** as reflex AI pairing. Replaced by Bodoni Moda + Instrument Sans; **Fraunces (02)** replaced by Newsreader to avoid another common AI-template serif.
- **Centred hero + subtitle + two buttons (02)**. Rebuilt as a right-hand editorial column with the trailer left of centre; closing stage inverts to a left column so the truck stays visible. **02 games header and CTA** changed from centred to asymmetric two-column; the sun moved to the corner so it no longer sits behind text.
- **Three identical rounded cards for contracting options** in 02, 03 and 04. All three converted to hairline ledger rows (no boxes).
- **Six identical kit cards in 03** converted to a numbered riso ledger with large row labels and hover inversion.
- **Three-card / three-column patterns elsewhere** avoided: games are tables/menus/scoreboards; customisation lists are rows or hairline grids.
- **Same fade-up on every overlay**. Each pilot now has its own scroll-linked motion: 01 clip-path wipe with horizontal slide (panels sliding open); 02 blur-to-focus rise (sunrise); 03 stamp with slight rotation/scale settle (sticker); 04 credits tracking-in + blur (titles focusing).
- **Golf ball / flag / swoosh logos next to a sans-serif name**: the first logo pass (box+awning mark, half-sun mark, pennant, circle+arc) was discarded. Every logo now builds the monogram GD, with four different ideas.
- **Copy overlaps between pilots**: 02 used "Se levanta el telón" (theatre = 04's concept); replaced by "El lateral sube: toldo, cubierta y luz cálida." 03 used "Se abre el chiringuito" (beach bar); replaced by "Se abre el club."
- **Small-screen defects found in screenshots**: 02 sheet sun caused horizontal overflow (now clipped); 03 mobile title and red highlight overflowed at 320/390 (rescaled and allowed to wrap); 02/04 mobile hero framing clipped the trailer (portrait camera overrides added).

Rejected during Phase 1 and not used:

- Near-black + gold + green from the deck: rejected as undecided deck styling; too close to country-club elegance.
- A single "safe" premium direction: rejected because the brief asks for four genuinely different concepts.
- Reusing the pitch-deck GD monogram: rejected because the reviewer asked for an original GD iteration and it would tie the brand to the deck.
- Stock or downloaded 3D models in Phase 1: rejected for now; the greybox is procedural and replaceable, assets and licences are tracked in `docs/3d-assets.md`.
- Blender pipeline in Phase 1: deferred to Phase 3; the greybox timeline is the Phase 1 deliverable and Blender 5.3 is available on this machine for hard-surface models later.
- Invented marketing stats or testimonials: rejected; only business content from the brief is used. The simulated product screen shows illustrative gameplay values (hole 7, par 4, 142 km/h, 12,4°, 178 m) as interface props, not business claims.

## Verification (Phase 1, final run)

- Automated Playwright script (`verify.mjs`, kept outside the repo): 9 pages (index, 4 brand sheets, 4 sample pages) × 4 widths (320, 390, 768, 1440). Result: **0 problems**.
  - No horizontal overflow at any tested width (document and body scroll widths equal viewport).
  - No broken images, no failed requests, no console errors or page errors.
  - All internal links and anchors resolve.
  - Reduced-motion: each sample page switches to `.is-static` and shows six static stages.
  - No-WebGL simulation: each sample page switches to `.is-static` with six static stages.
  - Scroll forward and backward through stage midpoints: expected stage active at every step, in order and in reverse (01 → 06 → 01).
- Contrast audit on 37 brand token pairs: all pass AA (≥ 4.5) except Hora Dorada `--terra` #D9482A on cream #FBF1DF at 3.82, used only on display text ≥ 24 px (passes AA large text ≥ 3:1 and falls under large-text rules). Normal-size Hora Dorada emphasis uses `--terra-deep` #B43A1E at 5.26.
- Visual review: screenshots at 1440×900 and 390×844 of all four brand sheets, all four sample-page heroes and stage midpoints, and lower sections (games, customisation, CTA); logo contact sheet reviewed large and at 32/16 px.
- Three.js warning fixed: `PCFSoftShadowMap` removed in r188 → `PCFShadowMap`.

## Not verified / limitations

- Visual check is screenshot-based (Chromium headless with Metal ANGLE); Safari/Firefox and real mid-range phones were not profiled for frame rate. Scene uses adaptive pixel ratio and capped DPR.
- Text contrast over the 3D scene relies on scrims and was judged visually, not per-pixel.
- Discoverability of pages when opened straight from the filesystem (`file://`) is not supported by ES modules; a static server is required and documented.

## Step log

- [x] Read brief, README, reference renders; inspected tooling (Node 26, Blender 5.3, Playwright, ffmpeg).
- [x] Created `AGENTS.md`, `.gitignore`, `docs/reference/`, vendored Three.js r188 and fonts.
- [x] Wrote direction lines.
- [x] Built shared greybox scroll scene; tested all six stages forwards and backwards.
- [x] Built pilots 01–04 (brand sheets + sample pages) and `pilots/index.html`.
- [x] First logo family (rejected after review) → redesigned around GD, outlined SVG, favicons, applied to trailer, bags and truck.
- [x] Zero-AI-slop rework: fonts, palettes, layouts, ledgers, motion, copy, mobile fixes.
- [x] QA: 0 overflow/console/link/fallback/scroll problems; contrast audit; 1440 and 390 screenshots reviewed.
- [x] Docs: `README.md`, `pilots/README.md`, `docs/pending.md`, `docs/3d-assets.md`, this file; removed temp logo review page.
- [x] Commit locally and stop for reviewer.

## Next action

Wait for the reviewer: ask what they like and dislike in each pilot, which direction to refine (mixing pieces is allowed), and — before closing Phase 2 — contact data, domain and hosting. Phase 2 must not start until the reviewer answers.
