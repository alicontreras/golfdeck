# 3D assets and licences

## Current state (Phase 1, pilots)

The shared greybox scene (`pilots/shared/scene.js`) is 100% procedural Three.js geometry and generated canvas textures. No external 3D models, textures or HDRIs are used yet. No paid 3D generator was used.

### Scene nodes (all generated in code, ready to be replaced by `public/models/<node_name>.glb` in Phase 3)

| Node | Current implementation (procedural) | Phase 3 target |
|---|---|---|
| `trailer_body` | Rounded-box shell, chassis, wheels, hitch, corner LED strips, end-wall emblem | Blender hard-surface GLB or Three.js upgrade |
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
| `golfer` | Procedural articulated figure (root, hips, torso, head, arms, club, legs) with swing animation | Clean stylised figure or licensed CC0 model |
| `golf_bag` | Procedural bag with clubs, pocket, GD emblem, two instances | Licensed CC0 model or stylised code model |
| `lounge` | Three sofas, two low tables, rug, lanterns (procedural) | Licensed CC0 models or upgraded code |
| `crowd` | Eleven procedural people with idle sway | Licensed CC0 models or stylised figures |
| `plants`, `lanterns` | Procedural potted plants and lanterns | idem |
| `festoon_lights` | Code-built catenary strings with instanced bulbs and glow sprites | idem |
| `ball` | Code-built sphere with flight path | idem |
| Environment | Low-poly trees, hills, ground disc, sun glow sprites, dust points, per-pilot CSS sky | Dusk sky/HDR environment, soft shadows, bloom |

No model files were downloaded, so no third-party 3D asset licence applies at this stage. If Phase 3 adds any CC0 model, its source URL, author and licence will be recorded here before use.

## Software licences

| Asset | Version | Licence | Source | Location |
|---|---|---|---|---|
| Three.js | 0.188.0 | MIT | npm `three` | `pilots/shared/vendor/three/` (`LICENSE` included) |
| RoundedBoxGeometry addon | 0.188.0 | MIT | npm `three` examples | `pilots/shared/vendor/three/RoundedBoxGeometry.js` |

## Font licences (self-hosted, SIL Open Font License 1.1)

Every family is stored under `pilots/shared/fonts/<family>/` with its `OFL.txt`.

| Family | Pilot use | Files |
|---|---|---|
| Big Shoulders Display (variable, wght) | 01 display | `fonts/big-shoulders/` |
| Barlow (400–800) | 01 body | `fonts/barlow/` |
| JetBrains Mono (variable, wght) | 01 annotations | `fonts/jetbrains-mono/` |
| Newsreader (variable, wght + opsz; roman + italic) | 02 display | `fonts/newsreader/` |
| Familjen Grotesk (variable, wght; roman + italic) | 02 body | `fonts/familjen/` |
| Archivo (variable, wght + wdth; roman + italic) | 03 display + text | `fonts/archivo/` |
| DM Mono (400, 500) | 03 labels | `fonts/dm-mono/` |
| Bodoni Moda (variable, wght + opsz; roman + italic) | 04 display | `fonts/bodoni-moda/` |
| Instrument Sans (variable, wght + wdth; roman + italic) | 04 body/credits | `fonts/instrument-sans/` |

Fonts were obtained from the Fontsource npm packages (`@fontsource-variable/*`, `@fontsource/*`) and copied as latin WOFF2 files. Licences were verified as SIL OFL 1.1.

## Logo files (original, outlined SVG)

The existing deck monogram (`docs/reference/golfdeck-logo.png`: compact rounded-square GD split by a narrow gap) is the conceptual reference, not a shape to trace. Each pilot ships its own logo family, generated as outlined SVG paths (no font dependency at render time) and iterating the two main letters G and D as a paired monogram:

- `pilots/01-despliegue/`: GD monogram in Big Shoulders with an orange awning flap and deck line.
- `pilots/02-hora-dorada/`: GD monogram built from a sunset arc (G) and a butter sun bowl (D) on a horizon.
- `pilots/03-club-de-barrio/`: GD monogram as a yellow riso sticker with blue letters and red offset shadow.
- `pilots/04-sesion-continua/`: GD monogram in Bodoni Moda italic with a lime dot leaving the D.

Files per pilot: `logo-lockup-light.svg`, `logo-lockup-dark.svg`, `logo-symbol-light.svg`, `logo-symbol-dark.svg`, `logo-wordmark-light.svg`, `logo-wordmark-dark.svg`, `favicon.svg`.
