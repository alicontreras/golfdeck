# 3D assets and licences

## Current state (Phase 2, round 7 — refined Sesión Continua pilot)

The shared scene (`pilots/shared/scene.js`) is still 100% procedural Three.js geometry and generated canvas textures. No external 3D models, textures or HDRIs are used yet. No paid 3D generator was used. Phase 2 added: a truck cab + wheel/axle/fender rig that fades out after arrival (`intro: "truck"`), a generated mowed-lawn texture (`fx.turf`), a real ground plane added to the world (it was missing in Phase 1), rebuilt tapered-limb golfer and crowd figures with hair, dresses, sleeves and drinks, the golf-course dressing (`fx.course`, round 5), and the Escenarios showcase (`config.places`, round 6) with its own partner ad spaces, female host and five venue sets.

### Scene nodes (all generated in code, ready to be replaced by `public/models/<node_name>.glb` in Phase 3)

| Node | Current implementation (procedural) | Phase 3 target |
|---|---|---|
| `trailer_body` | Rounded-box shell, chassis, corner LED strips, end-wall emblem, ground plane with mowed-lawn texture | Blender hard-surface GLB or Three.js upgrade |
| `truck_cab` (new) | Arrival rig: rounded cab with glass, grille, mirrors, bumper, headlights and gold belt line; trailer wheels, axles, fenders fade out with it | Separate `.glb` or upgraded cab model |
| `side_panel` | Hinged awning panel with struts, livery lockup, underside LED perimeter | idem |
| `deck` | Folding deck pivot with beveled fascia and LED strip | idem |
| `steps` | Folding four-step rig with LED nosings | idem |
| `led_strips` | Emissive basic-material strips + additive glow sprites + two point lights | Emissive materials + bloom |
| `impact_screen` | CanvasTexture course + ball flight + HUD, MeshBasicMaterial | Projector-style material + bloom |
| `side_screens` | Two CanvasTexture data dashboards, angled | idem |
| `hitting_mat` | Unrolling mat base + turf + tees | idem |
| `launch_monitor` | Rounded-box unit, pole, lens | idem |
| `projector` | Ceiling unit with mount and lens | idem |
| `food_truck` | Procedural truck: wooden lower body, pillars, header lockup, warm interior canvas, counter, three beer taps, awning, wheels | Blender GLB or upgraded Three.js |
| `golfer` | Procedural articulated figure rebuilt with lathe-tapered legs and arms, shaped torso, collar, belt, cap, sleeves, skin forearms; same swing animation | Clean stylised figure or licensed CC0 model |
| `golf_bag` | Procedural bag with clubs, pocket, GD emblem, two instances | Licensed CC0 model or stylised code model |
| `lounge` | Three sofas, two low tables, rug, lanterns (procedural) | Licensed CC0 models or upgraded code |
| `crowd` | Thirteen procedural people (tapered limbs, shaped torsos, hair volumes, dresses, sleeves, drinks) with idle sway | Licensed CC0 models or stylised figures |
| `plants`, `lanterns` | Procedural potted plants and lanterns | idem |
| `festoon_lights` | Code-built catenary strings with instanced bulbs and glow sprites | idem |
| `ball` | Code-built sphere with flight path | idem |
| Environment | Low-poly trees, hills, ground disc, sun glow sprites, dust points, per-pilot CSS sky | Dusk sky/HDR environment, soft shadows, bloom |
| `course_vegetation` (04, `fx.course`) | Instanced pines, cypresses and broadleaf trees (trunk, cone and icosahedron instances), back tree line low on the left and taller on the right, flank and feature trees, bushes, fescue tufts | Custom tree models or billboard-scanned vegetation |
| `course_features` (04, `fx.course`) | Translucent fairway ribbon, four putting greens with fringe, hole, rim, pole and fluttering red flag, seven sand bunkers with lip, pond with warm canvas reflection and stones, rolling mounds and far hills | Baked course heightmap and texture |
| `course_props` (04, `fx.course`) | Parked cream and dark-green golf cart (roof, posts, seats, wheels, hubs) and yardage sign "HOYO 7 · PAR 4 · 184 m" (canvas texture, forest board, gold border) | Realistic props from CC0 models |
| `partner_ads` (04, places mode) | Top banner on two slim posts, two ground hoardings (forest with light lockup, cream with dark lockup), two tall partner flags (GD symbol) and two A-frame signs. Logos are rasterised from the pilot SVG lockups/symbols and stand in for partner advertising spaces | Real sponsor artwork supplied per event |
| `host_golfer_girl` (04, places mode) | Procedural female golfer on the hitting mat: visor, ponytail, cream polo, forest skort and golf shoes, standing over a ball on a tee with both hands on the club; gentle sway in the update loop | Clean stylised figure or licensed CC0 model |
| `venue_sets` (04, places mode) | Five sliding venue sets in 32-unit slots: company golf course (striped turf, greens and red flags, bunkers, pond, instanced trees, hills, guests, cocktail table); championship city square (stone paving, seven facade buildings, street lamps, bollards, players, stand golf bags); festival meadow and mountains (low-poly peaks with snow caps, pine belt, tents, rocks, festivalgoers); celebration estate garden (manor house with lit windows, clipped hedges, cypresses, festoon bulbs, lanterns, round table, guests); advertising act airport terminal (glazed facade with runway, control tower and aircraft silhouettes, ceiling and light strips, columns, SALIDAS sign, stanchions, suitcases, travellers) | Blender venue kits or licensed CC0 assets |

## Blender-generated models (Phase 2, round 7 — Escenarios showcase)

The five venue sets in `#escenarios` now load GLB models generated procedurally in Blender 5.3.1 (headless Python, no external models, textures or fonts except Blender's built-in font converted to mesh for the SALIDAS sign). The `.blend` files are not stored: `tools/blender/` holds the source scripts and `tools/blender/build_all.sh` rebuilds every GLB. Previews are look-dev only and are ignored by git.

| Model (`pilots/shared/models/`) | Source script | Use in the scene | Runtime fallback |
|---|---|---|---|
| `trailer_open.glb` (531 KB) | `build_trailer.py` | Hero open trailer: chassis, stabiliser jacks, drawbar and jockey wheel, beveled shell, gold belt, LED strips, awning with struts, downlights, deck, lit steps with handrails, impact and side screens (runtime canvas materials), hitting mat, launch monitor, projector, two tour bags, plants, AC unit. Logo anchors `livery_panel`, `livery_wall`, `livery_bag_l`, `livery_bag_r` get runtime SVG materials | Procedural trailer in `scene.js` |
| `golfer_girl.glb` (242 KB) | `build_golfer.py` | Female host on the hitting mat: lofted body, cream polo, pleated forest skort, visor, ponytail, glove, putter and ball | Procedural girl |
| `partner_kit.glb` (281 KB) | `build_partner_kit.py` | Partner ad spaces: box-truss banner frame with spotlights, two framed hoardings with goosenecks, two curved tall flags, two A-frame signs; unit logo anchors `livery_*` get runtime SVG materials | Procedural `ads` group |
| `trees.glb` (69 KB) | `build_trees.py` | Three 1 m normalised tree types (pine, cypress, broadleaf) split into trunk / foliage / highlight meshes, instanced across course, city, festival and estate sets | Procedural instanced trees |
| `venue_city.glb` (800 KB) | `build_venue_city.py` | Championship city square: seven detailed facades (shopfronts, awnings, lit windows, mullions, balconies, cornices, mansard roofs, clock tower), three street lamps, seven bollards | Procedural boxes and facade canvases |
| `venue_estate.glb` (687 KB) | `build_venue_estate.py` | Celebrations manor: plinth, quoins, pediment with gold medallion, portico columns, balustrade, entrance steps, lit mullioned windows, slate gable roof, dormers, chimneys, wall lanterns and four sculpted hedges | Procedural house and hedges |
| `venue_airport.glb` (404 KB) | `build_venue_airport.py` | Airport terminal: curtain wall mullions, separate `airport_glass` pane, exterior apron/runway/tower/aircraft/sun/packed sky gradient, coffered ceiling with light panels and pendants, paneled columns with brass band, hanging SALIDAS sign with 3D text | Procedural canvas wall, boxes and sign |
| `venue_festival.glb` (301 KB) | `build_venue_festival.py` | Two sculpted snow-capped mountain ridges with per-face rock/snow materials, two glamping tents with guy ropes, meadow boulders | Procedural cones, tents and rocks |
| `people.glb` (707 KB) | `build_people.py` | Seven crowd figures (four women, three men) as multi-material meshes `person_<variant>`, cloned per venue with slight scale variation | Procedural `makePerson` crowd |

Runtime notes: models load in parallel when the section approaches the viewport; each element falls back to its procedural version if its GLB fails. Logo anchors and screens use runtime SVG/canvas textures, so their glTF UVs are flipped vertically once after loading. The Escenarios camera uses a wider fog range than the scroll film so the far backdrops read clearly. Escenarios renders roughly 180k–220k triangles and 320–390 draw calls per frame including shadows on desktop.

No model files were downloaded, so no third-party 3D asset licence applies at this stage. If Phase 3 adds any CC0 model, its source URL, author and licence will be recorded here before use.

## Software licences

| Asset | Version | Licence | Source | Location |
|---|---|---|---|---|
| Three.js | 0.188.0 | MIT | npm `three` | `pilots/shared/vendor/three/` (`LICENSE` included) |
| RoundedBoxGeometry addon | 0.188.0 | MIT | npm `three` examples | `pilots/shared/vendor/three/RoundedBoxGeometry.js` |
| GLTFLoader addon + BufferGeometryUtils + SkeletonUtils | 0.188.0 | MIT | npm `three` examples | `pilots/shared/vendor/three/addons/` |

## Font licences (self-hosted, SIL Open Font License 1.1)

Every family is stored under `pilots/shared/fonts/<family>/` with its `OFL.txt`.

| Family | Pilot use | Files |
|---|---|---|
| Big Shoulders Display (variable, wght) | 01 display | `fonts/big-shoulders/` |
| Barlow (400–800) | 01 body | `fonts/barlow/` |
| JetBrains Mono (variable, wght) | 01 annotations | `fonts/jetbrains-mono/` |
| Newsreader (variable, wght + opsz; roman + italic) | 02 display | `fonts/newsreader/` |
| Familjen Grotesk (variable, wght; roman + italic) | 02 body + pilots index | `fonts/familjen/` |
| Archivo (variable, wght + wdth; roman + italic) | 03 display + text | `fonts/archivo/` |
| DM Mono (400, 500) | 03 labels | `fonts/dm-mono/` |
| Fraunces (variable, wght + opsz + SOFT + WONK; roman + italic) | 04 display (chosen direction) and pilots index | `fonts/fraunces/` |
| Instrument Sans (variable, wght + wdth; roman + italic) | 04 body/credits | `fonts/instrument-sans/` |
| Libre Caslon Display (400; roman only) | 04 typography casting candidate (round 2) | `fonts/libre-caslon-display/` |
| DM Serif Display (400; roman + italic) | 04 typography casting candidate (round 2) | `fonts/dm-serif-display/` |
| Gloock (400; roman only) | 04 typography casting candidate (round 2) | `fonts/gloock/` |
| Bodoni Moda (variable, wght + opsz; roman + italic) | 04 typography casting candidate, heavy weight (round 2) | `fonts/bodoni-moda/` |
| Literata (variable, wght + opsz; roman + italic) | 04 typography casting candidate, Newsreader style (round 3) | `fonts/literata/` |
| Source Serif 4 (variable, wght + opsz; roman + italic) | 04 typography casting candidate, Newsreader style (round 3) | `fonts/source-serif-4/` |
| Petrona (variable, wght; roman + italic) | 04 typography casting candidate, Newsreader style (round 3) | `fonts/petrona/` |
| Spectral (500, 600; roman + italic) | 04 typography casting candidate, Newsreader style (round 3) | `fonts/spectral/` |
| Baskervville (variable, wght; roman + italic) | 04 typography casting candidate, Newsreader style (round 3) | `fonts/baskervville/` |

The casting candidates are only used by `docs/brand/tipografias.html` and the `?tipo=` live preview on `pilots/04-sesion-continua/web.html` (`font-options.css`). Once the reviewer picks the display face, the unused candidates are removed from `fonts.css` and the folders deleted.

Fonts were obtained from the Fontsource npm packages (`@fontsource-variable/*`, `@fontsource/*`) and copied as latin WOFF2 files. Licences were verified as SIL OFL 1.1.

## Logo files (original, outlined SVG)

The existing deck monogram (`docs/reference/golfdeck-logo.png`: compact rounded-square GD split by a narrow gap) is the conceptual reference, not a shape to trace. Each pilot ships its own logo family, generated as outlined SVG paths (no font dependency at render time) and iterating the two main letters G and D as a paired monogram:

- `pilots/01-despliegue/`: GD monogram in Big Shoulders with an orange awning flap and deck line.
- `pilots/02-hora-dorada/`: GD monogram built from a sunset arc (G) and a butter sun bowl (D) on a horizon.
- `pilots/03-club-de-barrio/`: GD monogram as a yellow riso sticker with blue letters and red offset shadow.
- `pilots/04-sesion-continua/`: GD monogram in Fraunces italic with a gold dot leaving the D; wordmark *Golf* roman + *Deck* italic with gold dot; light version on a deep-green tile. Regenerated in Phase 2 round 1 (Bodoni Moda version removed).

Files per pilot: `logo-lockup-light.svg`, `logo-lockup-dark.svg`, `logo-symbol-light.svg`, `logo-symbol-dark.svg`, `logo-wordmark-light.svg`, `logo-wordmark-dark.svg`, `favicon.svg`.
