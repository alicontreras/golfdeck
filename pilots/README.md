# Pilots (Phase 1)

Four identity directions for GolfDeck. **Sesión Continua (04) is the chosen direction, refined in Phase 2 round 1** (golden hour, truck arrival, Fraunces, short copy). Open `index.html` for the comparison page, then each pilot's `index.html` (brand sheet) and `web.html` (sample page).

## Run

From the repository root:

```bash
python3 -m http.server 4173
# http://localhost:4173/pilots/
```

Plain HTML, CSS and JavaScript. No build step, no external network requests. Three.js r188 and all fonts are vendored in `shared/`.

## Shared scroll trailer (`shared/`)

| File | Role |
|---|---|
| `trailer.js` | Finds `[data-trailer]`, paints the stage-1 copy immediately, lazy-loads `scene.js` (dynamic import, Three.js via import map), reads native scroll, damps the timeline (5.4/s), sets `--progress`, `--on` and `--p` on stages, handles `data-goto-stage` buttons, falls back to static stages when WebGL is missing, `prefers-reduced-motion` matches or loading fails. |
| `scene.js` | Builds the whole procedural greybox and runs `update(t, time)`: 6-stage reversible timeline, camera keys, per-pilot palette/light/livery config, canvas screen textures, glow sprites, shadows, adaptive pixel ratio. |
| `trailer.css` | Track height (`720vh`), sticky pin, canvas fade, stage visibility, static fallback switching. |
| `logo-family.css` | Shared "logo family" strip used on each brand sheet (lockups, symbol, wordmark, favicon at 32 and 16 px). |
| `fonts.css` + `fonts/` | Self-hosted OFL fonts with licences. |
| `vendor/three/` | Three.js r188 module build + `RoundedBoxGeometry` (MIT). |
| `harness.html` | Minimal dev harness to test the shared scene without a pilot. |

### Scroll timeline

| Stage | Timeline range | What happens |
|---|---|---|
| 1 | 0.00–0.13 | Closed trailer alone. When `intro: "truck"` is on (pilot 04): a box truck with cab, wheels and axles drives in from the right across the lawn and parks. |
| 2 | 0.13–0.34 | With `intro: "truck"`, the cab, wheels, axles and fenders dissolve in a warm fade (first 15% of the stage). Then the side panel lifts into an awning (with hydraulic struts), deck unfolds, folding steps lower, LED strips and warm lights turn on. |
| 3 | 0.34–0.54 | Impact screen unrolls and powers on, side data screens appear, hitting mat unrolls, launch monitor rises, projector drops, two golf bags pop in. |
| 4 | 0.54–0.72 | Golfer walks in, takes stance, swings (backswing, downswing, follow-through), ball flies to the screen and the flight arc plus data chips draw on the screen. |
| 5 | 0.72–0.92 | Lounge, tables, lanterns, plants, people and the food truck (rolling in) appear; festoon poles, wires and bulbs string up. |
| 6 | 0.92–1.00 | Finished festival scene holds; copy hands over to the final call to action. |

Every value is a pure function of timeline progress `t` plus small time-based idle motion (camera drift, dust, people sway, glow flicker), so scrolling backwards reverses the whole scene. Overlay copy lives in real HTML (`article.stage[data-stage="1..6"]`); JS only sets CSS custom properties `--on` (visibility 0..1) and `--p` (local progress) and `data-active`.

### Per-pilot config (`main.js`)

```js
initTrailer({
  root: document.querySelector("[data-trailer]"),
  sceneConfig: {
    intro: "truck",                 // optional: truck drives in, then cab/wheels/axles vanish
    fx: { turf: true, sun: false, course: false }, // mowed-lawn texture, 3D sun, golf-course dressing (course: true for pilot 04)
    palette: { shell, accent, led, ground, turfLight, turfDark, plaza: null, ... },
    light: { exposure, keyColor, key, fillColor, rim, ... },
    livery: { lockup: "logo-lockup-dark.svg", symbol: "logo-symbol-dark.svg", ... },
    camera: { keys: [{ t, look, lookP, az, el, fit, fitP, aim, aimP }, ...] },
  },
});
```

`lookP`, `fitP`, `aimP` are optional portrait overrides applied when the canvas aspect is below 0.82.

### Livery

The scene rasterises each pilot's outlined SVG logos on demand and applies them as textures:

- `logo-lockup-dark.svg` on the awning panel (outer face) and the food-truck header.
- `logo-symbol-dark.svg` on the trailer end wall, the truck side and the pocket of both golf bags.

If no SVG paths are passed, the scene falls back to canvas-rendered wordmark text.

### Fallbacks

- `prefers-reduced-motion: reduce` or no WebGL: `.trailer` gets `.is-static`; the sticky pin is not created and the six stages show as styled static list items (`.static-stages`), which is the default markup without JS.
- Import or scene failure: same static fallback, no console errors.
- The headline and CTA of stage 1 are HTML and CSS, so they are visible before Three.js loads.

## Design rules for pilots

- Original logo per pilot, always iterating the letters G and D (symbol, wordmark, light/dark lockups, 16 px favicon).
- Spanish (Spain) copy in the UI; English in code and repo docs.
- No purple or blue-to-pink gradients, glassmorphism, purposeless neon, floating blobs, emoji, rows of three identical rounded cards, centred hero by default, the same fade-up on every element, or empty slogans.
- Each pilot has its own overlay motion driven by `--on` and `--p`: 01 wipe/reveal, 02 blur-to-focus rise, 03 stamp, 04 credits tracking-in.

## Shared asset notes (Phase 2 round 1)

- `pilots/04-sesion-continua/` logo family was regenerated in Fraunces italic with a gold dot (GD monogram) and Fraunces roman/italic wordmark.
- Fonts for pilot 04: Fraunces + Instrument Sans. Bodoni Moda files were removed. Fraunces is also used by `pilots/index.html` and `docs/brand/index.html`.
- `scene.js` improvements: truck-arrival rig (`intro`), mowed-lawn texture (`fx.turf`), ground and plaza meshes actually added to the world, tapered-limb golfer and crowd builders.
- Copy voice follows Isra Bravo's structural principles at a sober volume; see `docs/brand/brand-guide.md` section 10.

## Typography casting (Phase 2, round 2)

`pilots/04-sesion-continua/web.html?tipo=<slug>` previews each candidate display face live on the sample page. Slugs: `fraunces` (default), `newsreader`, `caslon`, `dmserif`, `bodoni`, `gloock`, `literata`, `sourceserif`, `petrona`, `spectral`, `baskervville`. Add `&intro=0` to skip the opening brand reveal. Overrides live in `pilots/04-sesion-continua/font-options.css`; the comparison board is `docs/brand/tipografias.html`. Candidate fonts are in `pilots/shared/fonts/`.

## Golf-course setting (Phase 2, round 5)

`fx.course: true` (pilot 04 only) replaces the generic tree loop with a full golf-course dressing built from instanced meshes in `pilots/shared/scene.js`: pines, cypresses and broadleaf trees (tree line low on the left, taller on the right, flank and feature trees), bushes and fescue tufts, a translucent fairway ribbon, four greens with fluttering red flags, seven sand bunkers, a pond with a warm canvas reflection, mounds and far hills, a yardage sign and a parked golf cart. Course colours come from the palette (`flag`, `sand`, `waterTop`, `waterBottom`, `fairwayLight`, `greenLight`, `greenFringe`, `hillMid`). The truck arrival offset is 8.0 so it is partly in frame at t = 0 on mobile. Portrait camera keys in pilot 04 give mobile the same opening composition as desktop: title top-left on the sky, course and truck below.

## Escenarios showcase (Phase 2, round 6)

`pilots/shared/places.js` drives the horizontal showcase in `#escenarios` on pilot 04's sample page. It uses the same scene module with `places: true` in `sceneConfig` and a second canvas (`.p4-places__canvas`) that lazy-loads when the section approaches the viewport.

- Scroll: the section rail is 520vh tall (`--places-length`). While `.p4-places__pin` is sticky, vertical scroll progress moves the category track horizontally (`placePos` eases each step with a 12% hold at both ends) and updates the top index, the bottom counter `[ 01 / 05 ]` and the progress bar. `data-goto-place` buttons scroll to a category.
- Scene: the open trailer stays fixed in its last-stage state (awning, deck, steps, simulator and LEDs on) with a female host on the hitting mat. Partner ad spaces surround it: top banner on two posts, one hoarding per side (forest with light lockup, cream with dark lockup), two tall flags with the GD symbol and two A-frame signs. All carry GolfDeck placeholder logos (`logo-*-light/dark.svg` via `livery.lockupLight` / `livery.symbolLight`).
- Venues: five groups positioned in 32-unit slots that slide behind the fixed stage: company golf course, championship city square, festival meadow and mountains, celebration estate garden, advertising act airport terminal. Sky layers (`data-place-sky`) crossfade with the active venue. Only sets within one slot of the active position are visible.
- Fallback: without WebGL, with `prefers-reduced-motion: reduce` or if the scene fails, `.p4-places` becomes `.is-static` and shows the five categories as a static editorial list; the pin and canvas are hidden. The section header and static list are plain HTML.

## Blender models and GLTF loading (Phase 2, round 7)

The Escenarios showcase loads GLB models from `pilots/shared/models/` (generated by the scripts in `tools/blender/`, see `tools/blender/README.md`):

- `trailer_open.glb`, `golfer_girl.glb`, `partner_kit.glb`
- `trees.glb`, `venue_city.glb`, `venue_estate.glb`, `venue_airport.glb`, `venue_festival.glb`, `people.glb`

`scene.js` imports `GLTFLoader` from `./vendor/three/addons/loaders/GLTFLoader.js` (with `BufferGeometryUtils.js` and `SkeletonUtils.js`, all Three.js 0.188.0 MIT). In `places` mode the models start loading in parallel after `createScene` is called. Each element checks its own model: if it parsed, the Blender version replaces the procedural one for that element only; if not, the procedural version stays as fallback.

- Runtime materials: meshes named `screen_impact`, `screen_side_l`, `screen_side_r` get the existing canvas screen materials; `livery_*` anchors (awning panel, end wall, bag badges, banner, hoardings, flags, A-frames) get the existing SVG livery materials and are fitted with `fitLiveryPlane`. Because glTF stores UVs with the opposite vertical origin, `flipUvY` flips V once on those meshes before applying runtime textures.
- `airport_glass` material is made transparent at runtime (`opacity 0.16`, no depth write) by name.
- People: `people.glb` objects named `person_<variant>` are kept as templates; `addPlacePerson` clones the requested variant per position (each venue passes a cast list) and keeps the subtle sway in `placePeople`.
- The Escenarios camera uses a wider fog range (`d + 12` to `d + 110`) than the film (`d + 3` to `d + 30`) so mountains, skyline and apron read through the golden haze.
- `dispose()` also disposes GLB geometries, materials and maps.

## Opening brand reveal (Phase 2, round 3)

`pilots/04-sesion-continua/web.html` plays a short ident on load: the lockup appears centred on the golden sky, glides into the header logo slot, then the header and the hero slogan come in. Add `?intro=0` to skip it (casting preview links do). Reduced motion, static fallback and user scroll/key/touch skip it. Code: inline `is-intro` script in `<head>`, `.p4-intro` CSS in `pilot.css`, `playIntro()` in `main.js`.
