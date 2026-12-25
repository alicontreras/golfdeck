# AGENTS.md

Instructions for any agent working in this repository. Read `docs/progress.md` first, at the start of every session and after any context compaction.

## Working rules

- Work in three phases with a human reviewer. Stop at the end of phase 1 and at the end of each phase 2 round, wait for the reviewer's answer, and never start phase 3 without the exact words "guía aprobada".
- Talk to the reviewer in Spanish from Spain. All website copy is in Spanish from Spain. Code, identifiers, comments, file names and repository documentation are in English.
- Update `docs/progress.md` after each step with the current phase, decisions and next action.
- Commit locally at the end of each phase and each round, on a branch other than `main`. Never push, deploy or publish anything.
- Never run destructive git commands (no `git stash`, `git checkout .`, `git restore .`, `git clean`, `git reset --hard`) and never delete files you did not create.
- If a command fails twice in the same way, change approach. If still blocked, say what you tried and ask.
- Use visible placeholders for unknown data: `[EMAIL_CONTACTO]`, `[TELEFONO]`, `[DOMINIO]`, `[REDES_SOCIALES]`, `[RAZON_SOCIAL]`, `[CIF]`. List them in `docs/pending.md`.
- Never publish internal business figures, investor search, market size, real companies as clients or partners (invent clearly fictional brands for customisation examples), or the TrackMan logo and imagery. Never write "el primero" or "único". Never invent past events, clients, availability, dates or coverage.
- Reference renders live in `docs/reference/`. They are references only: use them for composition and ideas, never publish them.
- Only open-licence fonts and libraries, self-hosted. Verify licences and record them.
- After every visual change, take screenshots at 390 and 1440 px (one per scroll stage), look at them, list the three weakest things, fix them and look again.
- Verify what can be measured: WCAG AA contrast, horizontal overflow at 320, 390, 768 and 1440 px, broken links, console errors and build errors.

## Current phase

**Phase 2, round 7 complete — waiting for the reviewer's feedback and the display typeface choice.** Direction: Sesión Continua (`pilots/04-sesion-continua`). Round 1: golden hour, truck arrival, better figures, short copy, brand guide. Round 2–4: typography casting with 11 candidates at `docs/brand/tipografias.html` and live previews at `web.html?tipo=<slug>&intro=0`. Round 3: opening brand reveal. Round 5: golf-course setting (`fx.course`) and mobile opening parity. Round 6: "Escenarios" horizontal showcase (`#escenarios`, `pilots/shared/places.js`). Round 7: Escenarios models rebuilt in Blender 5.3 (`tools/blender/` → `pilots/shared/models/*.glb`, loaded through vendored GLTFLoader): open trailer, female host, partner ad kit, trees, city/estate/airport/festival venues and seven crowd figures.

Default is still Fraunces. Do not start Phase 3 until the reviewer writes "guía aprobada". Status, decisions and verification results are in `docs/progress.md`.
