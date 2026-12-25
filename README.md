# GolfDeck

Website and brand for GolfDeck, a mobile golf experience for events, companies and brands, based in Madrid.

> **Golf Anywhere.** Llevamos el golf donde está la gente.

## About the project

GolfDeck is a professional golf simulator installed in a mobile unit (a converted box trailer). It uses TrackMan technology to show flight and swing data in real time, and it adapts to the goal, audience and type of each event. The food truck of tortilla with three beer taps is optional.

- **Quick games (1–3 min):** Long Drive, Closest to the Pin, Hoyo en Uno, Ruleta de la Suerte and Diana de Precisión.
- **Competition (3–25 min):** 2 vs 2 tournaments and Long Drive in event mode.
- **League:** several rounds with a cumulative ranking and a final prize.
- **Brand customisation:** exterior, screens and leaderboard, games, prizes, social area and content.
- **Optional food truck:** tortilla, three beer taps and a social area, only when it adds value.

Audience: golf tournaments, companies, brands, sports events, festivals, trade fairs, universities and private events.

## Project status

The work runs in three phases with a human reviewer.

- **Phase 1 (done):** four identity directions as pilots in `pilots/`. Each pilot has a one-screen brand sheet and a sample page driven by a shared greybox scroll trailer.
- **Phase 2 (round 7 done, awaiting reviewer feedback and the display typeface choice):** chosen direction **Sesión Continua** refined for a premium golf audience. The brand guide lives in `docs/brand/brand-guide.md` (text) and `docs/brand/index.html` (visual).
- **Phase 3 (not started; requires "guía aprobada"):** build the full static site (Astro planned) with the realistic 3D scene, contact form simulation and legal drafts.

**Chosen direction: Sesión Continua.** *GolfDeck es cine al atardecer.* A truck arrives, sheds cab, wheels and axles, the box stays and opens into a golf course. Palette: Verde bosque, Crema marfil, Oro viejo, Bronce, Verde campo. Type: Fraunces + Instrument Sans. The near-black, gold and green styling in the original pitch deck is not the brand.

## Run the pilots locally

No build step is needed. Serve the repository root with any static server and open the pilots index:

```bash
python3 -m http.server 4173
# http://localhost:4173/pilots/
```

Three.js and the fonts are vendored in `pilots/shared/`, so the pilots also work offline. A network connection is not required except for the first browser load.

## Repository layout

```
AGENTS.md              working rules and current phase for agents
docs/
  progress.md          phase status, decisions and step log
  pending.md           placeholders and data still needed
  3d-assets.md         3D assets, fonts and software licences
  brand/               brand guide (brand-guide.md + visual index.html)
  reference/           pitch-deck renders (reference only, never publish)
tools/
  blender/             headless Blender builders that regenerate pilots/shared/models/*.glb
pilots/
  index.html           comparison of the four directions
  shared/              shared scroll trailer scene, Escenarios driver and GLB models, fonts, vendor Three.js
  01-despliegue/       El Despliegue: brand sheet, sample page, logo SVGs
  02-hora-dorada/      Hora Dorada
  03-club-de-barrio/   Club de Barrio
  04-sesion-continua/  Sesión Continua
```

## Docs

- `docs/progress.md`: current phase, decisions, rejected options and step log.
- `docs/pending.md`: visible placeholders (`[EMAIL_CONTACTO]`, `[TELEFONO]`, `[DOMINIO]`, `[REDES_SOCIALES]`, `[RAZON_SOCIAL]`, `[CIF]`) and missing data.
- `docs/3d-assets.md`: procedural 3D nodes, fonts and licences.
- `docs/brand/brand-guide.md` and `docs/brand/index.html`: positioning, logo, colour, type, grid, photography, motion, voice, components, decisions, sitemap.
- `pilots/README.md`: how the shared scroll scene works.

## Content and publication rules

- Never publish investment, capex, cost or internal business figures, investor search, market size figures, or real companies as clients, partners or examples. Customisation examples use fictional brands and say so.
- Never use the TrackMan logo or imagery; name the technology in text only.
- Never write "el primero" or "único", and never invent past events, clients, availability, dates or coverage.
- Reference renders in `docs/reference/` are for composition only and are never published.
- Website copy is in Spanish from Spain. Code, identifiers, comments and repository documentation are in English.
