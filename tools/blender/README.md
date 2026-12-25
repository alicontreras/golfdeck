# Blender model builders

The Escenarios showcase in pilot 04 uses a set of GLB models generated procedurally in Blender 5.3.1 (headless, Python API). The `.blend` files are not stored: the scripts here are the source of truth and can rebuild every asset.

```bash
# rebuild all models in pilots/shared/models/
tools/blender/build_all.sh

# optional look-dev renders (not committed)
GD_PREVIEW_DIR=/tmp/gd-previews tools/blender/build_all.sh
```

`common.py` holds the shared helpers: Three-style authoring coordinates converted to Blender coordinates (`x, -z, y`), PBR material creation (sRGB hex to linear), boxes, cylinders, spheres, tori, lathe surfaces, smooth tubes and lofts, rods, text meshes, UV planes for logo anchors, GLB export and EEVEE preview rendering.

| Script | Output in `pilots/shared/models/` | What it builds |
|---|---|---|
| `build_trailer.py` | `trailer_open.glb` | Open trailer in its fully deployed state: chassis and stabiliser jacks, drawbar and jockey wheel, beveled shell, gold belt, LED corner and roof strips, awning with hydraulic struts, downlights and livery anchor, deck and lit steps with slim handrails, simulator (impact screen, side screens, hitting mat, launch monitor, projector, two tour bags, plants), AC unit and vents |
| `build_golfer.py` | `golfer_girl.glb` | Female host golfer on the hitting mat (lofted body, cream polo, pleated forest skort, visor, ponytail, glove, putter and ball) |
| `build_partner_kit.py` | `partner_kit.glb` | Partner ad spaces: box-truss banner frame with spotlights, two framed hoardings, two billowing tall flags, two A-frame signs; unit logo anchors named `livery_*` get their GolfDeck SVG material and UV flip at runtime |
| `build_trees.py` | `trees.glb` | Three 1 m normalised tree types (pine, cypress, broadleaf), split into trunk / foliage / foliage highlight meshes for instancing |
| `build_venue_city.py` | `venue_city.glb` | Seven detailed city facades (shopfronts, lit windows, balconies, mansard/tower roofs) with street lamps and bollards |
| `build_venue_estate.py` | `venue_estate.glb` | Manor house (quoins, pediment, portico columns, stairs, lit mullioned windows, slate roof, dormers, chimneys, wall lanterns) and clipped hedges |
| `build_venue_airport.py` | `venue_airport.glb` | Terminal curtain wall with separate transparent glass pane, apron/runway/tower/aircraft/sun/sky backdrop, coffered ceiling with light panels and pendants, paneled columns and hanging SALIDAS sign |
| `build_venue_festival.py` | `venue_festival.glb` | Two sculpted mountain ridges with snow caps, two glamping tents with guy ropes and meadow boulders |
| `build_people.py` | `people.glb` | Seven crowd figures (four women, three men) as single multi-material meshes named `person_<variant>`, cloned across the venues |

Notes:

- `common.py` maps authoring coordinates (Three.js style: X right, Y up, Z towards the camera) to Blender coordinates so exported glTF lands with Y up and the front facing +Z. Screens and logo anchors are exported with glTF UVs; the scene flips V in `scene.js` because runtime canvas/SVG textures use Three's default vertical orientation.
- The sign text uses Blender's built-in font converted to mesh; no external fonts or models are used.
- Runtime fallbacks: if any GLB is missing or fails to parse, `pilots/shared/scene.js` keeps the previous procedural version for that element only.
