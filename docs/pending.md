# Pending data and decisions

Status after Phase 2, round 1 (direction: Sesión Continua). Nothing here should be read as invented data.

## Visible placeholders in the pilots

| Placeholder | Where it appears | Notes |
|---|---|---|
| `[EMAIL_CONTACTO]` | CTA contact blocks and `mailto:` links in the four sample pages | Used as the destination of "Escríbenos y pide propuesta". |
| `[TELEFONO]` | CTA contact blocks in the four sample pages | Display only. |
| `[DOMINIO]` | Not shown in Phase 1 UI; reserved for canonical URLs, sitemap and share image in Phase 3. | |
| `[REDES_SOCIALES]` | Not shown in Phase 1 UI; reserved for footer/social links in Phase 3. | |
| `[RAZON_SOCIAL]` | Footers of the four sample pages. | |
| `[CIF]` | Footers of the four sample pages. | |

## Unknown data still needed from the reviewer

- Real contact email and phone.
- Domain and hosting provider.
- Social profiles to link.
- Registered company name and tax ID for the legal pages and footer.
- Legal review of the legal notice and privacy policy (they will be drafted in Phase 3 as drafts marked for human legal review).
- Real photography or art direction approval (no photography exists; Phase 1 uses code-built visuals only).

## Phase 1 working notes

- The three pitch-deck renders in `docs/reference/` are reference only and must never be published.
- The four pilots use fictional brand names as customisation examples (Nórdica FM, Kilo Burger, Club Alameda) and label them as fictional. The pitch-deck brand names are not used anywhere.
- TrackMan is named in text only ("TrackMan, con datos de vuelo y golpe en tiempo real" in the business content). No TrackMan logo or imagery is used. The pilots' sample pages speak of "datos de vuelo y golpe en tiempo real" and do not show the TrackMan name or mark visually except where generic data is described.
- On-screen numbers in the 3D impact screen (hole 7, par 4, 142 km/h, 12,4°, 178 m, 184 m) and the simulated leaderboard initials are illustrative content of the simulated product interface, not business claims. Replace or keep in Phase 3 at the reviewer's discretion.

## Phase 2, round 1 additions

- Pending decisions asked once for Phase 3: real contact email, phone, domain, hosting provider, social profiles, registered company name and tax ID. These block the final contact section, legal pages, sitemap URLs, canonical tags and share image.
- Contact form is still a Phase 3 deliverable. It will be a front-end simulation (validation, sending state, success message, no network request, no storage). Before the site receives real visitors the submit function must be connected to a real service; this will be recorded here again in Phase 3.
- Photography does not exist. Art direction and the list of shots needed are in `docs/brand/brand-guide.md` section 8 and as labelled placeholders in `docs/brand/index.html`. No stock images are used or hotlinked.
- 3D: people/golfer and hard surfaces are still procedural Three.js in the pilot. Phase 3 replaces them with the realistic scene; no paid generator is used. Any CC0 asset will be listed with source and licence in `docs/3d-assets.md`.
- Copy review: the refined copy uses Isra Bravo's structural principles (short sentences, rhythm, one idea per line, no neediness) at a sober volume. It contains no figures, clients, testimonials, dates or availability. Game durations, people-per-hour and formats come from the brief.
- Illustrative 3D screen values (hole 7, par 4, 142 km/h, 12,4°, 178 m, 184 m) and leaderboard initials remain props of the simulated product interface, not claims.

## Phase 2, round 2 — typography decision pending

The reviewer likes the direction but is not convinced by Fraunces. A casting board (`docs/brand/tipografias.html`) shows eleven candidates: first six (A–F: Fraunces, Newsreader, Libre Caslon Display, DM Serif Display, Bodoni Moda 760, Gloock) plus five more in the style of Newsreader (G–K: Literata, Source Serif 4, Petrona, Spectral, Baskervville). Each one can be previewed live at `pilots/04-sesion-continua/web.html?tipo=<slug>&intro=0`. Pending: the reviewer's choice. Once chosen, logo (GD + wordmark) is regenerated in that face, tokens and brand guide are updated, and the unused candidate fonts are removed. The casting fonts are self-hosted OFL and listed in `docs/3d-assets.md`.
