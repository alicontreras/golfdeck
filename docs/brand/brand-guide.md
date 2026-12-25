# GolfDeck brand guide

Version 2.0 · Phase 2, round 1 · Chosen direction: **Sesión Continua**, refined for a premium golf audience.
Visual version: [`index.html`](index.html).

---

## 1. Positioning

**What GolfDeck is.** A professional golf simulator installed in a mobile unit: a truck arrives, only the box stays, the box opens and an event appears around it. TrackMan flight and swing data in real time, a professional impact screen, hitting mat and technical turf, plus software for courses, games, rankings and tournaments. Base in Madrid.

**Claim.** Golf Anywhere.
**Support line.** Llevamos el golf donde está la gente.

**Big idea.** *GolfDeck es cine al atardecer.* A film that arrives by truck at golden hour. In four seconds the cab, wheels and axles vanish; what is left is a box, and the box opens into a golf course, a competition and a social club. The screen glows, the lawn is cut, the lights come on, someone swings, and nobody wants to leave.

**Why this direction.** The reviewer chose Sesión Continua because it carries more premium weight and sits closer to the deck. Version 2 keeps the cinema title-sequence mechanics but moves the film from midnight to golden hour: warm ivory, deep forest green, antique gold and fairway green. The brand now looks like a private screening on a golf course, not a neon nightclub.

**Audience.** Golf-world clients and investors: tournaments, federations, clubs and circuits; companies (team building, clients, hospitality); brands (activations, sponsorships, launches); sports events, festivals, fairs, universities and private events. They value taste, restraint and a product that looks serious. They distrust hype.

**Brand attributes.** Cinematic. Composed. Concrete. Warm. Quietly confident.

---

## 2. Logo

### 2.1 Construction

The logo iterates the two main letters **G** and **D** from the deck monogram (`docs/reference/golfdeck-logo.png`) without tracing it.

- **Symbol.** *GD* in Fraunces italic (weight ~660–760, optical size 144, SOFT 50, WONK 1), with a small gold dot leaving the bowl of the D: the ball that has just left the screen.
- **Wordmark.** *Golf* in Fraunces roman (weight 640) + *Deck* in Fraunces italic (weight 580), followed by a gold dot. Optical size 144, SOFT 50, WONK 1.
- **Lockup.** Symbol on the left, wordmark on the right.
- Light and dark versions are outlined SVG paths (no font dependency at render time).

### 2.2 Files (`pilots/04-sesion-continua/`)

| File | Use |
|---|---|
| `logo-lockup-light.svg` | Primary lockup on ivory, cream, gold bands and photography with light wash. Deep-green tile + GD, deep-green wordmark, bronze dot. |
| `logo-lockup-dark.svg` | Lockup on forest green, dark imagery. Cream GD, gold dot, cream wordmark. |
| `logo-symbol-light.svg` / `logo-symbol-dark.svg` | App icon, stamps, small formats. |
| `logo-wordmark-light.svg` / `logo-wordmark-dark.svg` | When the symbol is already present. |
| `favicon.svg` | Deep-green rounded tile, cream GD, gold dot. Designed to read at 16 px. |

### 2.3 Usage rules

- **Clear space:** at least the height of the lowercase *o* in the wordmark on all four sides.
- **Minimum sizes:** lockup 140 px wide (digital) / 28 mm (print); symbol 24 px / 6 mm; favicon 16 px.
- **Preferred backgrounds:** Crema marfil `#F5EDDD`, Verde bosque `#132A22`, Oro viejo `#C9A24A` (dark logo), photography with a clean quiet area.
- **On the 3D scene (livery):** the dark lockup goes on the awning panel and the food-truck header; the dark symbol goes on the trailer end wall, the truck side and both golf bags. The logo is never the only thing that identifies the trailer: the gold belt line and warm LED strips always accompany it.
- **Do:** use the supplied SVG files; keep proportions; use the light or dark version, never recolor.
- **Don't:** rebuild the logo in another font; replace GD with a golf ball, flag, club or swoosh; rotate, outline, add shadows, gradients or neon; place the cream version on light backgrounds; stretch; use the wordmark alone as a stamp (use the symbol).

---

## 3. Colour

The palette is restrained to five core colours plus functional neutrals. Evening gold sits on top of deep green; ivory carries the reading surfaces.

### 3.1 Tokens

| Token | Hex | Role | Use |
|---|---|---|---|
| `--bosque` Verde bosque | `#132A22` | Primary dark | Text on light, dark sections, CTA, end card, logo tile |
| `--crema` Crema marfil | `#F5EDDD` | Primary light | Page background, text on dark, header bar |
| `--oro` Oro viejo | `#C9A24A` | Signature accent (surface) | Primary buttons, audience band, progress bar, filetes, dots |
| `--oro-claro` Oro claro | `#E2BC72` | Accent on dark | Labels, italic emphasis, numbers on dark |
| `--bronce` Bronce | `#7D5A1B` | Accent text on light | Overlines, italic emphasis, kickers, numbers on light |
| `--campo` Verde campo | `#356A48` | Graphic accent | Charts, screen UI, illustrations (not for body text on dark) |
| `--noche` Noche | `#0B1D17` | Deepest dark | Footer, end-card gradient foot |
| `--bosque-2` | `#1B3A2F` | Raised surface | Cards, logo card, end-card top |

**Scene palette (3D trailer and food truck).** Shell `#12211B`, trim `#22382F`, accent `#C9A24A`, LEDs `#FFBF6E`, livery cream/gold. Chassis and cab in the same ink green so the trailer and the cab read as one vehicle until the cab vanishes.

**Golden-hour environment.** Sky CSS gradient: `#F2E7D0 → #F4DAAE → #EEC489 → #E8B475 → #EEC994 → #F2D6A6` with a cream sun disc (`#FFF5DE`) at 73% / 45.5%. Lawn: base `#3D6B45`, mowing stripes `#6F9F65` / `#2C5538`. Fog and horizon haze `#E2B98A`.

### 3.2 Contrast ratios (WCAG 2.1)

All text pairings meet AA (≥ 4.5 normal text, ≥ 3.0 large text).

| Pair | Ratio | Verdict |
|---|---|---|
| Verde bosque on Crema marfil | 13.05 | AAA |
| Crema marfil on Verde bosque | 13.05 | AAA |
| Verde bosque on hero sky `#F2E7D0` | 12.39 | AAA |
| Crema marfil on Noche `#0B1D17` | 15.9 | AAA |
| Oro claro on Verde bosque | 8.44 | AAA |
| Oro claro on end-card `#0F211B` | 9.31 | AAA |
| Verde bosque on Oro viejo (primary button) | 6.33 | AA |
| Oro viejo on Verde bosque | 6.33 | AA |
| Bronce `#7D5A1B` on Crema marfil | 5.24 | AA |
| Bronce on hero sky `#F2E7D0` | 5.0 | AA |
| Bronce on ticket surface `#FBF6EA` | 5.81 | AA |
| Crema 84% on Verde bosque | 9.62 | AAA |
| Crema 78% on Verde bosque | 8.46 | AAA |
| Crema 60% on Noche (footer meta) | 6.10 | AA |
| Verde bosque 68% on Crema (secondary text) | 5.03 | AA |
| Verde campo `#356A48` on Crema marfil | 5.43 | AA |

Notes: `--oro` is never used for small text on ivory (2.1:1, decorative only). On ivory, gold-coloured text uses `--bronce`. Over photography or 3D, text sits on a solid or a graded scrim of `--noche` / `--crema`.

---

## 4. Typography

> **Round 2 status:** the reviewer likes the direction but is not fully convinced by Fraunces. A casting page (`docs/brand/tipografias.html`) shows eleven candidates in context: six first options (Fraunces, Newsreader, Libre Caslon Display, DM Serif Display, Bodoni Moda 760, Gloock) and five more in the style of Newsreader (Literata, Source Serif 4, Petrona, Spectral, Baskervville). Each one can be previewed live on the sample page with `web.html?tipo=<slug>&intro=0`. The typography section below documents Fraunces, the current default, until the reviewer chooses. Once chosen, logo, tokens, guide and fonts are updated accordingly.

**Display: Fraunces** (variable: weight, optical size 9–144, SOFT, WONK; roman + italic; SIL OFL 1.1). Chosen because the reviewer liked the editorial warmth of this face on the pilots index and asked to replace the thin Bodoni Moda of v1. Fraunces has body, soft terminals and a distinctive italic that carries emotion without losing legibility on dark or on bright sky. Settings: `font-variation-settings: "opsz" 144, "SOFT" 50, "WONK" 1` for display; `"opsz" 72, "SOFT" 40, "WONK" 1` for mid sizes. Roman weights 520–620; italic hero words 500–540.

**Text and UI: Instrument Sans** (variable weight 400–700, width 75–100%; roman + italic; SIL OFL 1.1). Neutral, precise and quiet; it never competes with Fraunces. Overlines and kickers use weight 600 at 11 px, letter-spacing 0.18 em, uppercase.

### 4.1 Type scale

| Token | Face / weight | Size (fluid) | Line height | Tracking | Use |
|---|---|---|---|---|---|
| Display XL | Fraunces 620 | `clamp(54px, 7vw, 112px)` | 0.93 | -0.022em | Hero H1 |
| Display L | Fraunces 560 | `clamp(40px, 5.4vw, 86px)` | 0.99 | -0.02em | Section titles |
| Display M | Fraunces 540 | `clamp(32px, 4.1vw, 62px)` | 1.07 | -0.012em | Stage captions, end-card title |
| Display S | Fraunces 520 | `clamp(24px, 2.3vw, 33px)` | 1.12 | -0.01em | Row titles, card titles |
| Lead | Instrument Sans 400 | `clamp(15.5px, 1.3vw, 18.5px)` | 1.58 | 0 | Standfirsts |
| Body | Instrument Sans 400 | 15.5–17px | 1.55 | 0 | Paragraphs |
| Overline | Instrument Sans 600 | 11px | 1.4 | 0.18em | Section labels, kickers |
| Micro | Instrument Sans 600 | 9.5–10.5px | 1.4 | 0.15em | Credits, rates labels |
| Numerals | Instrument Sans 600 tabular | 22–32px | 1 | -0.02em | People per hour |

Rules: italic Fraunces is for emphasis inside a title (one phrase, not a whole paragraph). Title case is never forced; sentences are written in sentence case. Maximum line length: 40 characters for standfirsts, 46 for body, 20 for display captions.

### 4.2 Rejected in typography

- **Bodoni Moda (v1):** beautiful in theory, too thin on dark backgrounds and hard to read at caption sizes.
- **Space Grotesk / Instrument Serif / Fraunces pairing in v1:** reflex AI-template choices; Space Grotesk removed, display moved to Fraunces.
- **All-caps body copy:** rejected; overlines only.

---

## 5. Layout, spacing and grid

- **Base unit:** 8 px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- **Page margins:** `clamp(20px, 4vw, 64px)`.
- **Content max widths:** 1180 px for grids, 900–920 px for captions, 640 px for contact data, 46 ch for text blocks.
- **Grid:** 12 columns on desktop, 6 on tablet, 4 on mobile. Feature layouts are two-column asymmetric (1.1fr / 0.9fr), not three equal cards.
- **Vertical rhythm:** sections `clamp(60px, 8vw, 116px)` top and bottom; headers to content 28–44 px.
- **Radii:** buttons and small chips are pills (999 px); cards, tickets and passes 10–14 px; inputs in Phase 3 will use 10 px. Hairlines 1–1.5 px.
- **Elevation:** no glass, no blurred cards. Depth comes from solid colour blocks (forest on ivory, gold band on ivory, night footer) and soft directional shadows on tickets only.
- **Composition rules:** the hero title sits in the golden sky top-left on desktop and mobile alike; stage captions sit bottom-left over a forest gradient; the closing stage is a solid end-credits card; the Escenarios showcase keeps the open trailer centred while five full-bleed venue scenes slide horizontally; content alternates ivory → forest green → ivory → gold → night. No two consecutive sections share the same background or grid.

---

## 6. Graphic elements

- **El haz (the beam).** A soft gold light cone that opens a section or sits behind the beam motif. Used sparingly (motif, CTA glow at bottom right).
- **El marco (corner brackets).** Cinema framing marks. Reserved for the end-credits card and the symbol tile; not scattered on every image.
- **La trayectoria (the flight arc).** A gold curve that starts at a tee dot and ends past the frame in a dot. Used in the motif and on the impact screen.
- **El sol y el filete.** CSS sun disc and 1–1.5 px gold/forest hairlines that separate sections, rows and ledgers.
- **Números de sesión `01–06`.** The six beats of the film act as the only numbering system; italic Fraunces numerals on dark, bronze on light.
- **Pases de sala.** Ticket-shaped blocks for fictional brand customisation examples (Nórdica FM, Kilo Burger, Club Alameda), always labelled as fictional.

Rejected: halftone/blobs, large background watermarks, bunting, abstract mesh gradients.

---

## 7. Iconography

There is no icon set. The brand uses only:

- Arrows: `→` (go), `↓` (scroll), `↺` (rewind/back to start).
- Small solid dots in gold or bronze as separators and bullets.
- Numerals as markers.

No emoji, no line-icon library, no generic pictograms. If a future page needs an icon (Phase 3 contact form), it must be drawn in the 1.5 px gold-on-forest or forest-on-ivory line style and approved in the guide.

---

## 8. Photography and 3D art direction

**Style.** Golden-hour documentary: warm low sun, long soft shadows, real people enjoying themselves, deep green mown lawn, black trailer as a quiet anchor. The setting is a golf course, not an empty field: tree lines and cypresses, fairway, greens with red flags, pale bunkers, a pond catching the warm sky, a parked golf cart and a yardage board. Elegant and candid, never stiff, never country-club cliché (no cigars, no tartan, no trophy posing).

**Subjects and light.** Guests between 28 and 60, mixed, dressed for a smart garden party (linen, navy, cream, olive, terracotta); some holding a drink; faces lit by warm sun or screen glow. Trailer interior lit by warm LEDs; screen bright with a green course under a blue sky.

**Do:** shoot at golden hour or match it in post; keep the palette in the brand range; leave quiet space in the sky for the title card; show the transition (truck, open box, screen, crowd, food truck).

**Don't:** blue-hour corporate event photos, flash photography, stock-looking handshakes, fake smiles to camera, purple/pink grading, heavy grain overlays.

**Shots needed in Phase 3 (placeholders for now):**
1. Hero still: trailer open at golden hour on a lawn, food truck to the right, crowd in the foreground (framed like the final stage of the scroll film).
2. Detail: screen with flight arc and data, golfer in follow-through, seen from behind.
3. Detail: beer taps and tortilla on the food-truck counter.
4. Social: guests on sofas with lanterns, sun low behind trees.
5. Portrait: founder Álvaro Pazos González (to be supplied).

3D scene direction: realistic hard-surface trailer and food truck; real-looking stylised people; mown lawn with mowing stripes dressed as a golf course (instanced pines, cypresses and broadleaf trees, fairway ribbon, four greens with red flags, seven bunkers, pond and stones, distant hills, parked cart and yardage sign); warm sky and sun; bloom on LEDs and screens. Trees are never cleared out entirely: the setting should feel like a members' course at golden hour, with the left sky kept quieter for the title. The Escenarios showcase reuses the open trailer with a female host on the hitting mat and partner advertising spaces (top banner, side hoardings, tall flags and small A-frame signs) whose placeholder artwork is the GolfDeck lockup and GD symbol; five venue sets (company golf course, city square, meadow and mountains, estate garden, airport terminal) slide behind it. The Escenarios showcase is built from reproducible Blender 5.3 models (`tools/blender/` → `pilots/shared/models/*.glb`): open trailer, host golfer, partner kit, trees, venue architecture and crowd figures, with procedural fallbacks kept in `pilots/shared/scene.js`.

---

## 9. Motion

**Idea.** *Fundido y travelling.* Motion works like a projector: light fades on, titles come into focus like credits, the camera travels with the scroll, and the film can always be rewound. Motion explains the product (the truck arrives, parts vanish, the box opens, the field appears); it is never decoration.

**Tokens.**

| Token | Value | Use |
|---|---|---|
| Ease | `cubic-bezier(0.22, 1, 0.36, 1)` | All UI transitions and reveals |
| Fast | 300–350 ms | Hover, focus, colour |
| Medium | 500 ms | Underlines, row shifts |
| Slow | 900 ms | Cinematic fades, canvas reveal |
| Scroll damping | 5.4 / s exponential | Timeline follows native scroll with slight lag |
| Focus-in | blur 6–7 px → 0, translateY 18–20 px → 0, tracking +0.045em → 0 | Stage titles and captions (driven by `--on`) |
| Wipe | clip-path reveal | Reserved for non-chosen pilots |

**Scroll film (6 beats):**

1. `0.00–0.13` The truck arrives across the course and parks; behind it, trees, flags, bunkers, pond and the parked cart set the scene.
2. `0.13–0.34` Cab, wheels, axles and fenders vanish in a warm dissolve; the side panel lifts into an awning, the deck and steps unfold, LEDs warm up.
3. `0.34–0.54` Impact screen unrolls and powers on, data screens, hitting mat, launch monitor, projector, golf bags.
4. `0.54–0.72` Golfer walks in, swings; ball flies; flight arc and data draw on the screen.
5. `0.72–0.92` Lounge, tables, lanterns, plants, people and food truck arrive; festoon lights rise.
6. `0.92–1.00` Final festival; end-credits card with the call to action.

**Opening ident (home, once per load).** The brand shows first: the light lockup appears centred on the golden-sky veil (blur to sharp, ~0.7 s). Then it glides up and seats itself in the header slot while the veil fades to the live scene (~0.65 s, ease `cubic-bezier(0.65, 0, 0.35, 1)`). Once the logo lands, the header fades in and the hero slogan ("Golf Anywhere.", standfirst, CTA) comes into focus (~1 s). Total ~2.2 s. It never blocks scrolling or clicks: wheel, touch, key or scroll finishes it instantly; `?intro=0` skips it.

**Escenarios showcase (home, below Para quién).** A 520vh rail pins the viewport while vertical scroll slides five full-viewport category panels horizontally (12% hold at each end of every step, 6 / s exponential damping). The open trailer, the host and the partner ad spaces stay fixed in the centre; the five venue sets slide past and the five sky layers crossfade. The top index (01–05) and the bottom counter `[ 01 / 05 ]` track the active venue, and tapping an index entry scrolls to it. The second 3D scene lazy-loads as the section approaches the viewport.

**Reduced motion.** `prefers-reduced-motion: reduce` disables the canvas film, the opening ident and the Escenarios showcase, and shows the six beats and the five venues as static, styled story items. Transitions are removed. No autoplaying video.

---

## 10. Tone of voice

**Reference.** The copy is modelled on the principles of Spanish copywriter **Isra Bravo**: short sentences, rhythm, one idea per line, conversational Spanish, concrete images, contrast, a clear benefit up front, no neediness, and selling without hiding it. For a serious golf audience his provocateur persona is toned down: the structure and rhythm stay, the volume is lower.

**Principles.**

1. **Short.** One idea per sentence. If a word does not add, it goes.
2. **Concrete.** Say what happens: *llega un camión*, *se queda la caja*, *golpeas*, *la bola vuela*.
3. **Confident, never needy.** We state what GolfDeck does. We do not beg or oversell.
4. **Rhythm.** Three beats beat one long clause: *Golpeas. La bola vuela. Los datos salen solos.*
5. **One call to action.** *Pide GolfDeck para tu evento.* Same words in every CTA.
6. **Natural Spanish from Spain.** *Vale, sofá, cerveza fría, tortilla, parking, taquilla, rebobinar.* No Latin-American forms.

**Do.**

- «Llega un camión. Se queda la caja. Y la caja se abre.»
- «Dentro cabe un campo de golf.»
- «Golpeas. La bola vuela. Los datos salen solos.»
- «Sofás, tortilla y cerveza fría. El resto lo pone la gente.»
- «Dinos dónde y cuándo. Te decimos cómo lo montamos.»

**Don't.**

- «Vive una experiencia inolvidable de golf premium.» (empty adjectives)
- «La solución integral para tu evento.» (corporate fog)
- «Redefinimos el golf.» / «Eleva tu experiencia.» (slogans without content)
- «El primero / el único…» (forbidden claim; no track record exists)
- Any invented figure, client, testimonial or availability.

**Words we use:** llega, se queda, se abre, cabe, se juega, se enciende, se llena, pide, taquilla, sesión, función, cartelera, ficha técnica, pases.
**Words we avoid:** inolvidable, único, exclusivo, revolucionario, integral, sinergia, 360, disruptivo, premium as an adjective.

**Sample headlines.**

- «Llega un camión. Se queda un campo de golf.»
- «Tu evento dura una tarde. La sesión, hasta que queráis.»
- «Cinco juegos. Ninguna espera larga.»
- «Dentro de la caja no hay relleno.»
- «La misma unidad. Tu marca entera.»
- «Donde hay gente, hay función.»

---

## 11. UI components

- **Primary button:** gold pill (`--oro`), forest text, 1.5 px border; hover forest fill with cream text, lift 2 px. On ivory/hero the border is forest at 35% for definition. Sizes: default (15 px, 15×26), small (13 px, 11×18), large (16.5 px, 19×30).
- **Ghost button:** text with bronze/gold underline that extends on hover; arrow glyph (`↓`, `↺`).
- **Header bar:** 64 px ivory bar, light lockup left, three nav links, stage dots 01–06, primary small CTA; 2 px gold progress line at the bottom (56 px bar on mobile, nav links hidden).
- **Stage kicker:** overline in Instrument Sans 600, session number in bronze/gold, optional gold dot separator.
- **Stage caption:** kicker + Fraunces line (max 20 ch) + optional note line, over a forest gradient.
- **End-credits card:** forest gradient, 1.5 px gold top rule, two columns: title left, sentence + button + ghost link right.
- **Ledger rows (formas de contratación):** three columns separated by hairlines; italic Fraunces number, Fraunces label, short line.
- **Bill rows (cartelera):** numbered list with title (Fraunces 520), balls/duration caps label, rate in bronze (light) with tabular numerals.
- **Spec rows (ficha técnica):** two-column definition list on forest green; gold caps label (128 px) + cream value.
- **Tickets (pases):** cream tickets with 10 px radius, dashed stub, slight rotation; fictional brand names only, labelled as such.
- **Gold band (para quién):** full-width antique gold strip, title and inline list separated by dots.
- **Footer:** night background, gold hairline, dark lockup, claim, placeholders for legal data and links.
- **Forms (Phase 3):** labels always visible above the field, 1 px forest border on ivory, 10 px radius, focus ring 2 px gold; per-field error text in bronze with a 3 px left rule; sending state = button label changes to "Enviando…" with a gold progress line; success = solid forest panel with gold rule and a short line of copy. No placeholder-only fields, no phone or ID number fields.

---

## 12. Decisions and rejected options

| Decision | Reason | Rejected alternative |
|---|---|---|
| Direction Sesión Continua | Reviewer's choice: closer to the deck, more premium | El Despliegue, Hora Dorada, Club de Barrio (kept in `pilots/` as reference) |
| Golden-hour palette | Reviewer: night looked too dark, hid the golf course and did not match daytime events | Midnight + neon lime v1; country-club green/gold |
| Fraunces for display | Reviewer asked for the pilots-index face; thicker, readable on dark and bright sky | Bodoni Moda (too thin), Instrument Serif, Space Grotesk |
| Instrument Sans for text | Neutral, precise, non-reflex pairing | Space Grotesk |
| GD monogram in Fraunces + gold dot | Iterates the letters G and D as asked; no golf ball, flag or swoosh | First logo pass (circle + arc), pitch-deck monogram trace |
| Truck arrival + vanish trick | Reviewer: the film should start when the truck arrives and shed cab, wheels and axles | Starting with the box already parked |
| Mowing stripes and green lawn | Reviewer: the background should read as a golf course | Dark night ground |
| Improved procedural figures | Reviewer: dolls needed more realism and completeness | Capsule mannequins of v1 |
| Short, rhythmic copy (Isra Bravo structure) | Reviewer: less verbosity, stronger copy | Long descriptive paragraphs of v1 |
| Solid ivory header bar | Legible across sky and scene, magazine masthead feel | Floating transparent nav |
| End-credits CTA card | Solves legibility over the finale and closes the film | Text floating over the crowd |
| No photography yet | No real photos exist; never hotlink stock | Stock imagery |

---

## 13. Sitemap proposal for Phase 3

```
/                     Inicio: tráiler de 6 beats, cartelera, ficha técnica, personalización, para quién, taquilla
/como-funciona        Cómo funciona y tecnología: llega, se queda la caja, se abre; TrackMan, pantalla, césped, software
/juegos               Juegos y formatos: 5 juegos rápidos, competición 2 vs 2, Long Drive evento, Liga GolfDeck
/eventos              Eventos por público: torneos, empresas, marcas, eventos deportivos, festivales, ferias, universidades, privados
/personalizacion      Personalización de marca: exterior, digital, experiencia, premios, zona social, contenido
/food-truck           Food truck opcional: tortilla, tres grifos, zona social, cuándo aporta valor
/nosotros             Sobre GolfDeck: qué es, el nombre, visión, fundador, base en Madrid
/contacto             Contacto: formulario (nombre, email, tipo de evento, ciudad, fecha aproximada, aforo, empresa y nota opcionales) + datos
/aviso-legal          Aviso legal (borrador pendiente de revisión legal)
/privacidad           Política de privacidad (borrador pendiente de revisión legal)
/gracias              Confirmación tras el formulario (estado simulado en esta versión)
404                   Página no encontrada
```

The home keeps the six-beat scroll film as its centrepiece; every page carries the primary CTA "Pide GolfDeck para tu evento" in the header.

---

## 14. Pending decisions before Phase 3

Asked once, at the end of this round: real contact email, phone, domain, hosting, social profiles, registered company name and tax ID. See `docs/pending.md`.
