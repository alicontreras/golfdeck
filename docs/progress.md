# Progress

## Current phase

Phase 2 — refine the chosen direction. **Round 7 complete, committed locally. Still waiting for the reviewer's feedback, the typography choice (casting has 11 candidates) and "guía aprobada".** Phase 3 must not start until then.

Chosen direction: **Sesión Continua (04)**, refined for a premium golf audience.

## Last update

2026-12-25 (round 7)

## Working rules (short)

Read this file first. Stop at the end of phase 1 and each phase 2 round. Spanish (Spain) with the reviewer and in website copy; English in code and repo docs. Commit locally at the end of each phase and round, never push or deploy. No destructive git commands. Full rules in `AGENTS.md`.

## Repository notes

- Starting point: only `README.md` existed. Branch: `feture/first-design` (pre-existing name).
- References in `docs/reference/`: `trailer-open-front.png`, `trailer-evening.png`, `food-truck.png`, `golfdeck-logo.png` (existing deck GD monogram). Conceptual reference only, never published.
- Phase 1 delivered four pilots. Phase 2 refines only pilot 04 (Sesión Continua); pilots 01–03 remain untouched as reference.
- Brand guide: `docs/brand/brand-guide.md` (text) and `docs/brand/index.html` (visual).

## Phase 2, round 1 — reviewer feedback applied to Sesión Continua

1. **Night → golden hour.** Palette moved from midnight + neon lime to Verde bosque `#132A22`, Crema marfil `#F5EDDD`, Oro viejo `#C9A24A`, Bronce `#7D5A1B`, Verde campo `#356A48`. Sky is now a warm ivory-to-amber sunset with a soft sun disc; the 3D ground is a mowed green lawn (`fx.turf`, canvas stripes, palette base `#3D6B45`). Scene lighting is bright golden-hour key + sky fill. The impact screen shows a green course under a blue sky. The old CSS gradient was purple/blue-pink and removed.
2. **Typography.** Bodoni Moda replaced by **Fraunces** (the face the reviewer liked on `pilots/index.html`: "Cuatro formas de ser GolfDeck"), with Instrument Sans kept for text. Display weights 520–640, optical size 144, SOFT 50, WONK 1. Logo wordmark and GD monogram regenerated in Fraunces; gold dot after D.
3. **Copy.** Rewritten short and rhythmic, using Isra Bravo's structural principles (short sentences, one idea per line, rhythm, concrete images, benefit first, no neediness, sell without hiding it) at a lower, sober volume for a serious golf audience. Sections trimmed: hero (title + one sentence + one CTA), six stage lines, cartelera, ficha técnica, personalización, para quién, taquilla. Removed long v1 paragraphs, duplicate claims and filler.
4. **Truck arrival intro.** `pilots/shared/scene.js` now supports `intro: "truck"`: a box truck (cab joined to the left end of the box, wheels, axles, fenders, headlights) drives in from the right across the lawn during stage 1, parks, and at the start of stage 2 the cab, wheels, axles and fenders dissolve in a warm fade with dust puffs. The box stays, then the awning, deck, steps and LEDs unfold. Enabled only for pilot 04 via `sceneConfig.intro`.
5. **Better figures.** Golfer and crowd rebuilt: tapered lathe limbs (not capsules), shaped torsos with shoulders, short sleeves and skin forearms, necks, hair volumes (quiff for men, long hair for women), women in dresses, shoes, drinks held in bent hands. Crowd grew to 13 with more variety. Furniture and bags unchanged.
6. **Layout.** Ivory masthead header (64 px) with light lockup, three links, stage dots 01–06 and progress hairline; hero title top-left in the golden sky; stages 2–5 captions bottom-left over a forest-green gradient; stage 6 is a solid forest "end-credits" card; content sections alternate ivory, forest green (ficha técnica), ivory (personalización), gold band (para quién), forest (taquilla) and night (footer). No three identical cards in a row.
7. **Fixed scene bug found during the rework.** The ground and plaza meshes were never added to the scene (`world.add` missing since Phase 1); the dark ground seen before was the CSS sky. Both are now added, so shadows and the lawn actually render.

## Decisions and rejected options (Phase 2, round 1)

| Decision | Reason | Rejected |
|---|---|---|
| Sesión Continua refined, not restarted | Reviewer picked it; structure and logo concept kept | Starting a new fifth direction |
| Golden-hour palette + mowed lawn | Reviewer: night hid the golf course and did not fit daytime events; wanted warmer, golden sunset tones | Midnight/neon lime v1; country-club green/gold |
| Fraunces display | Reviewer asked for the pilots-index face; Bodoni Moda too thin on dark | Bodoni Moda, Instrument Serif, Space Grotesk |
| Instrument Sans body | Quiet neutral pairing, not a reflex AI font | Space Grotesk |
| GD in Fraunces italic + gold dot | Iterates G and D; no ball/flag/swoosh | Previous circle+arc mark; tracing the deck monogram |
| Truck arrives, sheds cab/wheels/axles | Reviewer's explicit story request | Starting with the box parked |
| Shed by warm opacity fade + dust puff | Reads as a clean cinema trick without heavy post-processing | Explosion / harsh scale-down |
| Solid ivory header bar | Legible over sky and scene, masthead feel | Transparent floating nav |
| End-credits card for stage 6 CTA | Legibility over the crowd and a proper film close | Centred text over the festival |
| Isra Bravo structure at sober volume | Reviewer asked for that copywriter's craft; audience is serious golf world | Provocateur tone, long descriptive copy |
| Manual gold hairline, dotted separators, numbered sessions | Restrained iconography | Icon sets, emoji, extra illustration |
| Removed hero meta line | Less text; the line collided visually with trees | Keeping credits under the CTA |

## Brand guide contents (Phase 2 deliverable)

`docs/brand/brand-guide.md` and `docs/brand/index.html`: positioning, 6-beat narrative, logo construction, files and usage rules (do/don't, clear space, min sizes, livery), colour tokens with 16 contrast ratios (all AA/AAA; 22-pair audit passes), type scale, spacing and 12-column grid, graphic elements, iconography (none by design), photography and 3D art direction with the list of shots needed, motion tokens and timeline, tone of voice with Isra Bravo reference and do/don't plus sample headlines, UI components, decisions and rejected options, and the sitemap proposal.

## Verification (Phase 2, round 1)

- Playwright `verify.mjs`: 10 pages (pilots index, 4 brand sheets, 4 sample pages, brand guide) × widths 320/390/768/1440: **0 problems**. No horizontal overflow, no broken images or links, no console errors, no failed requests.
- Reduced motion and no-WebGL: all four sample pages switch to static six-stage fallback.
- Scroll forward/backward stage test: all four sample pages pass.
- Contrast audit on the new palette: 22 pairs, 0 below 4.5. `--oro` is decorative only on ivory.
- Visual review at 1440×900 and 390×844: pilot 04 brand sheet, guide cover and sections, sample page at t = 0.025, 0.035, 0.075, 0.118, 0.146, 0.155, 0.30, 0.46, 0.635, 0.675, 0.70, 0.86, 0.975; sections cartelera, dentro, personalización, para quién, taquilla; mobile stages 1, 2, 4 and 6.
- Not verified: Safari/Firefox, real mid-range phones (frame rate), per-pixel contrast over the 3D scene.

## Step log

- [x] Phase 1: four pilots, shared greybox, GD logos, zero-AI-slop rework, QA, commit `0bfc252`, docs commit `33d414b`.
- [x] Phase 2 round 1: reviewer chose Sesión Continua and gave feedback (premium golf audience, less AI slop, shorter copy, Isra Bravo reference, Fraunces, golden sunset, better figures, truck-arrival intro).
- [x] Re-vendored Fraunces; removed Bodoni Moda from fonts.css (folder deleted).
- [x] Scene: `intro: "truck"` rig (cab, wheels, axles, fenders fade), `fx.turf` lawn texture, ground/plaza added to the world, rebuilt golfer and makePerson, `plaza: null` support.
- [x] Regenerated 04 logo family in Fraunces with gold dot (dark, light tile, wordmark, lockups, favicon).
- [x] Rewrote 04 web page copy and CSS (golden-hour palette, masthead header, end-credits card, new ficha técnica and para quién sections).
- [x] Rewrote 04 brand sheet in v2 palette/typography; updated `pilots/index.html` (chosen badge + v2 meta).
- [x] Wrote `docs/brand/brand-guide.md` and `docs/brand/index.html`; verified 0 problems and 0 contrast failures.
- [x] Updated docs (pending, 3d-assets, README, pilots README, AGENTS); commit locally and stop.

## Phase 2, round 2 — typography casting

Reviewer feedback: "vale me gusta pero la tipografía esa no me convence del todo, quiero que me muestres más ejemplos." Only typography was touched; palette, scene, copy, layout and brand guide remain as in round 1.

- Added five display-face candidates plus the current Fraunces, all OFL and self-hosted:
  - A. Fraunces (current)
  - B. Newsreader (variable, true italic) — editorial sobria
  - C. Libre Caslon Display (400, no italic) — club serio
  - D. DM Serif Display (400, true italic) — cartel rotundo
  - E. Bodoni Moda 760 (variable, true italic, opsz 96) — cine clásico con cuerpo
  - F. Gloock (400, no italic) — cartel de autor
- New casting board `docs/brand/tipografias.html`: intro, jump chips, and one block per candidate showing a mock hero on the golden sky, a caption on forest green, the wordmark lockup mock, a glyph strip, pros/cons and a "Probar en la página" button. Closes with my reading and recommendation (Libre Caslon Display as safest serious option; DM Serif Display as best cinematic option with italic; Bodoni 760 as most luxurious; Newsreader as most elegant on dark).
- Live preview: `pilots/04-sesion-continua/web.html?tipo=fraunces|newsreader|caslon|dmserif|bodoni|gloock` swaps the display family, weights, optical settings and italic handling through `font-options.css`, and shows a small review pill linking back to the board. Default stays Fraunces. The 3D livery logos stay in Fraunces until a face is chosen (stated on the board).
- Fonts vendored: Libre Caslon Display, DM Serif Display, Gloock, Bodoni Moda (re-added), all with OFL texts. Newsreader was already vendored.
- Brand guide (.md and visual) links to the casting page and marks typography as open pending choice.

### Verification (round 2)

- `verify.mjs`: 11 pages (pilots index, 4 sheets, 4 sample pages, brand guide, casting board) × 320/390/768/1440: 0 problems (no overflow, broken links/images, console errors or failed requests).
- 24 live previews (6 candidates × 4 widths) on `web.html?tipo=`: no overflow, no console errors, `data-tipo` applied, review pill present.
- Visual review at 1440 of all six casting blocks, cover, recommendation block and mobile cover; live previews checked for Newsreader, Caslon, DM Serif and Bodoni.
- Tree-shake pending: unused candidates will be removed once the reviewer chooses.

## Phase 2, round 3 — opening brand reveal (ident)

Reviewer feedback: on opening the home page, show the brand better. First the company name, then it rises to the header and the "Golf Anywhere." slogan appears. Only the top-of-page opening was touched; the rest of the page and the typography casting remain as they were.

- Added an opening brand reveal on `pilots/04-sesion-continua/web.html` (plays once on page load, only when motion is allowed):
  1. 0.06–0.8 s: the light lockup (GD tile + *GolfDeck* wordmark) appears centred on the golden-sky veil, from blur to sharp.
  2. 0.98–1.62 s: the lockup glides up to the exact header-logo slot and scales to its size while the sky veil fades, revealing the live scene (truck entering on the right). The header stays hidden until the logo lands.
  3. 1.60 s onward: the header fades in with the logo already seated, and the hero slogan ("Golf Anywhere.", subtitle, gold CTA) comes into focus over ~1 s.
- Implementation: `html.is-intro` class added by a tiny inline script in `<head>` (no flash of the hero), CSS in `pilot.css` (`.p4-intro`, `.p4-intro__bg`, `.p4-intro__logo`), timeline in `main.js` with Web Animations API; the intro logo is measured against the header logo rect at runtime (desktop and mobile).
- Non-blocking: `pointer-events: none`; wheel, touch, key or scroll finishes it instantly; `?intro=0` skips it; `prefers-reduced-motion` never starts it; static fallback hides it; a 5.2 s safety timeout removes the state if scripts fail. Casting preview links now use `&intro=0` so comparing fonts is instant.
- Docs updated: brand guide motion section (md + visual), `pilots/README.md`, AGENTS.

### Verification (round 3)

- Captured intro frames at desktop 1440 (620, 1180, 1400, 1650, 2000 ms) and mobile 390 (650, 1150 ms): sequence reads brand → flight to header → header + slogan.
- `?intro=0` leaves no intro state; wheel during intro removes it within 120 ms; reduced motion never adds it; after normal completion the state is cleared.
- `verify.mjs`: 11 pages × 320/390/768/1440: 0 problems (overflow, links, broken images, console errors, failed requests); fallbacks and forward/back scroll still pass for all four sample pages.

## Phase 2, round 4 — more typography examples in the style of B (Newsreader)

Reviewer feedback: "de tipografía ponme más ejemplos del estilo de la B." B is Newsreader: editorial, sober, variable, true italic. Only the typography casting was extended; everything else untouched.

- Added five new candidates in that family, all OFL and self-hosted, with true italic:
  - G. **Literata** (variable wght 200–900 + opsz; robust reading serif, very legible on mobile/dark).
  - H. **Source Serif 4** (variable wght 200–900 + opsz; sober corporate-editorial).
  - I. **Petrona** (variable wght 100–900; compact editorial with character).
  - J. **Spectral** (500/600 + italic; refined literary serif).
  - K. **Baskervville** (variable wght 400–700; classic English-club editorial).
- `docs/brand/tipografias.html`: intro updated (eleven candidates), jump chip for "Estilo B: G–K", dark round-3 header block, five full cards with context mocks, wordmark, glyphs, pros/cons and live preview button (`&intro=0`), recommendation rewritten around the Newsreader family (my order: Newsreader, Source Serif 4, Literata, Spectral, Baskervville, Petrona; Caslon C and DM Serif D remain as non-editorial options).
- Live previews: new slugs `literata`, `sourceserif`, `petrona`, `spectral`, `baskervville` added to `font-options.css` and `main.js` (weights, optical sizes, italic weights per face), alongside the previous `fraunces`, `newsreader`, `caslon`, `dmserif`, `bodoni`, `gloock`.
- Fonts vendored with OFL texts: literata, source-serif-4, petrona, spectral, baskervville. Fonts table updated in `docs/3d-assets.md`.

### Verification (round 4)

- 20 new live previews (5 candidates × 320/390/768/1440): no overflow, no console errors, `data-tipo` applied, intro skipped.
- `verify.mjs`: 11 pages × 4 widths: 0 problems; fallbacks and scroll forward/back still pass.
- Visual review at 1440 of the round-3 header, all five new casting cards, recommendation block; live previews checked for Source Serif 4 and Literata on the dark stage caption.

## Phase 2, round 5 — real golf-course setting and mobile opening parity

Reviewer feedback: "ahora me gusta mucho mas el inicio, buena idea. Pero el fondo curratelo un poco y hazlo mas como si fuese un campo de golf, mete mas elementos tipicos de un campo de golf pero no quites todos los arboles para que no luzca vacio. Y para movil quiero que se vea también el mismo inicio". Only the 3D background of pilot 04 and the mobile opening layout were touched; copy, typography casting and sections remain as in round 4.

- **Golf-course dressing** (`pilots/shared/scene.js`, new `FX.course` mode, enabled only for pilot 04 in `main.js` and keeping the old generic trees for other pilots):
  - Instanced tree system (one draw call per family): pines, cypresses and broadleaf trees built from trunk, cone and icosahedron instances. Back tree line kept low and far on the left so the hero title still sits on clean sky, taller on the right; flank trees on both sides; five feature trees near the lawn. Bushes and fescue tufts in the rough.
  - Fairway ribbon (lighter translucent green shape over the mowing stripes), four putting greens with fringe, hole, rim, pole and red flags that flutter in `update()`, and seven sand bunkers with a warm lip.
  - Pond in the right-centre of the course with a canvas warm-sky reflection, plants bank and three stones; rolling mounds and distant hills behind the tree line.
  - Yardage sign near the left flank ("HOYO 7 · PAR 4 · 184 m", canvas texture on a forest-green board with gold border) and a parked cream and dark-green golf cart beside the left green.
  - New palette tokens for the course: `flag`, `sand`, `waterTop`, `waterBottom`, `fairwayLight`, `greenLight`, `greenFringe`, `hillMid`.
- **Truck arrival start:** travel offset reduced from 9.5 to 8.0 so the truck is already partly visible in the opening frame on mobile too.
- **Mobile opening matches desktop:** the ≤1020 px hero rules no longer pin the title to the bottom or add the cream gradient veil. The title block sits top-left on the golden sky over the course, as on desktop, with portrait camera keys retuned (`fitP: 9.8`, `aimP: 1.9` for stage 1) so the truck and course sit below the text. The opening brand reveal plays unchanged on mobile and now reveals the same scene.

### Verification (round 5)

- `verify.mjs`: 11 pages × 320/390/768/1440: **0 problems** (overflow, links, images, console errors, failed requests); fallbacks and forward/back scroll still pass.
- Spot-check of live font previews (`fraunces`, `newsreader`, `literata`, `caslon` × 320/390/1440): no overflow, no console errors, `data-tipo` applied, `intro=0` skipped.
- Visual review at 1440×900: opening frame (t = 0.005, truck partly in frame), stage 1 (0.118), stage 2 (0.30), finale (0.865, 0.975); intro frames at 1.2 s, 1.7 s and 2.9 s.
- Visual review at 390×844: opening frame, stage 1, stage 2, intro frames (1.2 s and 3.0 s) and a timed check of the intro state on mobile (lockup centred → flies to header → state cleared by ~1.7 s, no console errors).

## Phase 2, round 6 — Escenarios: horizontal showcase with the open trailer in the centre

Reviewer feedback (with a reference screenshot of a horizontal card gallery): add a section at the bottom like that reference, applied to GolfDeck, driven by downward scroll with a sideways slide through five categories: eventos de empresa, campeonatos, festivales, celebraciones and actos publicitarios. In all of them the trailer render stays in the centre and only the background changes. The trailer appears open as in the last stage of the intro; the only things that stay between transitions are the open trailer and one person, now a girl (the film golfer above is a boy). Show advertising spaces as in the investor deck: top, sides and small signs, with generic GolfDeck logo / GD artwork standing in for partner advertising. Each category has its own venue and surrounding people.

- **New section `#escenarios`** between "Para quién" and "Taquilla" in `pilots/04-sesion-continua/web.html`, with a head ("Lo llevamos donde estés.") and a 520vh rail. The sticky pin holds the 3D canvas plus overlay UI:
  - Five full-viewport panels in a horizontal track: number (01–05), setting tag, large category title and one short line each. Copy: Eventos de empresa ("Equipos, clientes y afterworks. La reunión termina y empieza la sesión."), Campeonatos ("Se compite de verdad. Cuadro, ranking y premio final con público alrededor."), Festivales ("Un descanso que se juega. Pradera, montaña y una parada más dentro del recinto."), Celebraciones ("Brindis y un golpe. Cumpleaños, bodas y aniversarios. La fiesta con algo que hacer."), Actos publicitarios ("Tu marca en el centro. Aeropuertos, ferias y espacios cerrados. Lanzamientos y activaciones.").
  - Top bar: "Escenarios — Tráiler abierto" label left; horizontal index of the five categories right (names at >1260px, numbers only 901–1260px, hidden below 901px), active in cream with a gold underline. Bottom right: legend "Publicidad de ejemplo para partners" and counter `[ 01 / 05 ]`; thin gold progress bar along the bottom.
  - Cinematic scrims top and bottom keep overlay text AA over bright scenes.
- **Scroll driver `pilots/shared/places.js`**: vertical scroll progress is damped (6 / s) and mapped per step to a horizontal position with a 12% hold at both ends; the track slides by `translate3d`, sky layers crossfade, index/counter update and index buttons scroll to their category. The second scene is lazy-loaded by IntersectionObserver when the section approaches the viewport (live in ~0.85 s in tests). Without WebGL, with reduced motion or on failure the section becomes `.is-static` and shows the five categories as a static editorial list plus the ad-space note.
- **Scene (`pilots/shared/scene.js`, new `places` mode plus `livery.lockupLight` / `symbolLight`)**:
  - Fixed open trailer exactly in its last-stage state (awning, deck, steps, simulator screens, mat, monitor, projector, bags and LEDs on; cab, film cast, food truck and festival hidden).
  - New female host on the hitting mat: cream polo, forest skort, dark visor, ponytail, bare legs, golf shoes, both hands on the club over a ball on a tee; subtle idle sway. The film golfer stays untouched.
  - Partner advertising spaces around the trailer: top banner on two slim posts, one large hoarding per side (left forest with light lockup, right cream with dark lockup), two tall partner flags (forest and gold with GD symbol) and two A-frame signs. Every logo is the GolfDeck placeholder so partners can picture their own branding.
  - Five venue sets built procedurally in 32-unit slots that slide past behind the fixed stage (only the active and adjacent sets are visible):
    1. Eventos de empresa — golf course: striped turf, greens with fluttering red flags, bunkers, pond, tree lines, hills, cocktail table and smart-casual guests.
    2. Campeonatos — city square: stone paving, seven facade buildings with lit windows, street lamps, bollards, urban trees, players, stand golf bags and spectators.
    3. Festivales — meadow and mountains: low-poly snow-capped peaks, pine belt, festival tents, rocks, more varied warm-coloured crowd.
    4. Celebraciones — estate garden: manor house with lit windows and roof, clipped hedges, cypresses, festoon bulbs on wires, lanterns, round table and dressed-up guests.
    5. Actos publicitarios — airport terminal interior: glazed facade with runway, control tower and aircraft silhouettes, ceiling and light strips, stone columns with brass band, hanging "SALIDAS →" sign, queue stanchions, suitcases and travellers.
  - Five CSS sky gradients behind the canvas crossfade with the active venue; each set has its own canvas ground texture and props.
- **Header**: new "Escenarios" link in the sample page nav.
- **Fixes found during visual review**: set width widened from 26 to 32 so neighbouring venues never peek at rest; ad boards reworked from four overlapping boards to one board per side plus flags and A-frames so no logo is cut; partner index moved to the top bar to stop covering ad spaces; bottom scrim strengthened for AA contrast over bright floors; "SALIDAS →" sign centred under the banner so it reads on desktop and mobile; left-side guests moved into frame.

### Verification (round 6)

- New `places-test.mjs` (Playwright): live at 320, 390, 768 and 1440 px across all five categories: no horizontal overflow, copy and legend inside the viewport and not overlapping, index inside bounds and clear of the label, pin visible and static list hidden, counter and active index correct every time. Index click jumps to 04 and back to 02. Reduced motion at 1440 and 390 and no-WebGL at 390 show the static 5-card fallback. Intro still completes and the places scene stays lazy until the section approaches; full-page scroll leaves both scenes live and returning to the rail lands on 04. **0 problems.**
- `verify.mjs`: 11 pages × 320/390/768/1440: **0 problems** (overflow, links, images, console errors, failed requests, reduced-motion and no-WebGL fallbacks, scroll forward/back on all pilots).
- Visual review at 1440×900: all five venues, four mid-transition frames, girl close-up, right-side ad close-up, desktop index at 1440 and 1024 (numbers only), static fallback via reduced motion.
- Visual review at 390×844 and 320×700: all five venues, long titles (Eventos de empresa, Actos publicitarios), table/label bounds; 768×1024 live view. Three weakest points fixed after looking: overlapping ad boards, illegible index over scenes, low-contrast tag over bright indoor floor.
- Not verified: Safari/Firefox, real mid-range phones (two WebGL contexts over a long session, frame rate), per-pixel contrast over 3D.

## Phase 2, round 7 — Escenarios models rebuilt in Blender for realism

Reviewer feedback: "Vamos a iterar esa idea, ponte con los modelos en blender para hacer que los modelos sean mas realistas". Work focused on the Escenarios showcase models; copy, layout, scroll driver, film scene and typography remain as in round 6.

- **Blender pipeline** (`tools/blender/`): headless Blender 5.3.1 Python builders with shared `common.py` (Three-style authoring coordinates mapped to Blender, sRGB-to-linear PBR materials, beveled boxes, cylinders, spheres, tori, lathe surfaces, smooth tubes, elliptical lofts, rods, text meshes, UV anchor planes, GLB export, EEVEE preview rendering), nine builder scripts, `build_all.sh` and a README. Outputs live in `pilots/shared/models/` (~4.0 MB total). Previews are look-dev only and ignored.
- **Models built**:
  - `trailer_open.glb` (531 KB, ~20k tris): fully deployed open trailer with stabiliser jacks, drawbar and jockey wheel, beveled shell, gold belt, LED strips, hydraulic-strut awning with downlights, deck and lit steps with handrails, impact and side screen frames (runtime canvas materials), hitting mat, launch monitor, projector, two detailed tour bags, potted plants, AC unit and vents; logo anchors for awning, end wall and bags.
  - `golfer_girl.glb` (242 KB, ~12k tris): smooth lofted female host on the mat (cream polo, pleated forest skort, visor, ponytail, glove, putter, ball), replacing the segmented procedural figure.
  - `partner_kit.glb` (281 KB, ~11k tris): box-truss banner frame with spotlights, two framed hoardings with gooseneck lamps, two billowing curved tall flags, two A-frame signs; unit anchors get runtime GolfDeck SVG logos.
  - `trees.glb` (69 KB, ~3.1k tris across three 1 m templates): pine, cypress and broadleaf with trunks, branches and layered foliage; instanced across the outdoor venues.
  - `venue_city.glb` (800 KB, ~27k tris): seven detailed facades (shopfronts, awnings, doors, lit and dark windows with frames, mullions, sills, lintels, balconies, string courses, cornices, mansard roofs and dormers, clock tower with spire), three cast-iron street lamps and seven bollards.
  - `venue_estate.glb` (687 KB, ~23k tris): manor with plinth, quoins, pediment and gold medallion, portico columns, balustrade, steps, tall lit mullioned windows, wall lanterns, slate gable roof, dormers, chimneys and four sculpted clipped hedges.
  - `venue_airport.glb` (404 KB, ~8k tris): curtain wall mullions, separate transparent glass pane, exterior apron/runway lights/tower/aircraft/sun/packed sky gradient, coffered ceiling with light panels and slim pendants, paneled columns with brass band and a hanging 3D SALIDAS sign.
  - `venue_festival.glb` (301 KB, ~8k tris): two sculpted heightfield mountain ridges with rock/snow materials, two glamping tents with doors, guy ropes and pegs, meadow boulders.
  - `people.glb` (707 KB, ~40k tris across 7 templates, ~5.7k each): four women and three men with smooth bodies, varied outfits (dresses, skirt, casual, suit), hair styles and cups; cloned per venue with slight scale variation.
- **Runtime integration** (`pilots/shared/scene.js`): vendored Three.js 0.188.0 `GLTFLoader`, `BufferGeometryUtils` and `SkeletonUtils` (MIT) under `pilots/shared/vendor/three/addons/`. In `places` mode all models load in parallel; each element independently falls back to its previous procedural version if its GLB is missing or fails. Runtime canvas/SVG materials and logos are assigned by mesh name after a one-time vertical UV flip (glTF vs Three texture orientation). The `airport_glass` material is made transparent by name. Crowd calls clone `person_<variant>` templates following per-venue cast lists. `dispose()` releases GLB geometries, materials and maps.
- **Scene tuning**: Escenarios camera uses a wider fog range (`d + 12` to `d + 110`) so distant mountains, skyline and apron stay readable through the golden haze. Person variants are mixed per venue (company, city, festival, estate, airport).
- **Issues found and fixed during the work**: stray vertical roof trim fins on the first trailer build; upside-down screens and logos on GLB planes (UV flip); boxy flags rebuilt as curved billowing fabric; golfer cheek/hair/sleeve/skirt-fitting issues (skirt flared and thighs trimmed); huge merged festival mountains reduced and snow lines tuned; estate flank ground-floor windows added; airport tail fin orientation and sign arrow fixed; model weight then roughly halved (bevel segments 1, fewer loft/sphere segments, lighter tree clusters, 7 crowd templates) while keeping previews visually equivalent.

### Verification (round 7)

- `places-test.mjs`: live at 320, 390, 768 and 1440 px across all five categories: no overflow, copy/legend/index inside bounds, active states and counter correct, index jumps 04/02, reduced motion and no-WebGL static fallbacks, intro completes, lazy loading, full scroll and return. **0 problems.**
- `verify.mjs`: 11 pages × 320/390/768/1440: **0 problems** (links, images, console errors, failed requests, fallbacks, scroll forward/back).
- No console errors, failed requests or missing GLBs on any run.
- Scene weight on desktop during the showcase: ~180k–220k triangles and ~320–390 draw calls per frame including shadows; models load in parallel and the section becomes live in ~0.9 s local (plus ~0.5 s page ready) at all tested widths.
- Visual review at 1440×900 and 390×844 of all five venues, mobile and desktop; Blender EEVEE look-dev previews of trailer, golfer, partner kit, trees, city, estate, airport, festival and people.
- Not verified: Safari/Firefox, real mid-range phones (frame rate, memory with two WebGL scenes), per-pixel contrast over 3D.

## Next action

Wait for the reviewer's feedback on the Blender-rebuilt Escenarios models and for the display typeface choice from the eleven candidates in `docs/brand/tipografias.html` (or ask for more). When a face is chosen: regenerate the GD monogram, wordmark, lockups and favicon; update `--font-display` and weights across the sample page, brand sheet and brand guide; remove unused candidate fonts; update docs; commit and stop. The sitemap proposal and the single request for contact data, domain and hosting were already sent in round 1; do not ask again. Phase 3 only starts after the reviewer writes "guía aprobada".
