---
name: brochure-md
description: Turn a short JSON file into a folded brochure that prints and folds right, as one HTML file with two landscape pages (outside, inside). Tri-fold (letter or roll fold) or bi-fold, on A4 or US Letter, with five themes. Use when the user wants a brochure, a tri-fold, a leaflet, a folded flyer or a menu-sized handout for a business, clinic, studio, festival or retreat.
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/brochure-md/
  repository: https://github.com/isatimur/brochure-md
---

# brochure-md

Turn the user's details into a folded brochure. The output is one HTML file. On screen it shows a flat preview with the panels in reading order. In print it is two landscape pages: the outside, then the inside. The user prints both pages on one sheet and folds it.

## Run the engine

The engine is one zero-dependency Node script in this skill's folder. It needs Node 20 or newer.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/brochure-md.mjs" help
```

If `${CLAUDE_SKILL_DIR}` is empty in your agent, use the folder that holds this SKILL.md: `node "<skill-folder>/scripts/brochure-md.mjs" help`. Keep the quotes. In a clone of the repository, `node cli/brochure-md.mjs` runs the same engine. Without a clone, `npx github:isatimur/brochure-md <command>` runs it.

Below, `ENGINE` stands for the full path to `scripts/brochure-md.mjs`.

## Rules

- **Never invent facts.** Use only the names, prices, hours, addresses and claims the user gives. No testimonials, awards, ratings or statistics. Ask for what is missing.
- **Keep the user's words.** Fix spelling and tidy lists. Do not add slogans.
- **Keep the user's files.** Do not overwrite or delete their notes, JSON or images.
- Write the brochure in the user's language and set `lang`. Arabic, Hebrew, Persian and Urdu mirror both pages.
- Use `example.com` domains and fictional phone numbers only when the user asks for a sample.

## Workflow

### 1. Collect the details

Ask in one message for what you do not have yet. You need: the business or event name; a cover title; two to four things to say (one per inside panel); how to book or reach them; an address if people visit. Ask for the paper (A4 or US Letter) and the fold only if the user cares. Defaults: tri-fold, letter fold, A4.

If the user says "no questions", take the defaults: theme from the pick step below, tri-fold, letter fold, A4. Say which defaults you took.

### 2. Write the JSON

Write `brochure.json` next to the user's files. Every field is in [references/schema.md](references/schema.md).

```json
{
  "name": "Gull Quay Guesthouse",
  "theme": "voyage",
  "cover": { "title": "A room above the harbour", "subtitle": "Six rooms and one long breakfast table." },
  "sections": [
    { "title": "Welcome aboard", "body": "Every window looks at the water.\n\n- Check in after 3 pm" },
    { "title": "Where you sleep", "body": "- Two harbour rooms\n- Three garden rooms" },
    { "title": "Breakfast", "body": "Served from 8:00 to 10:00." }
  ],
  "cta": { "title": "Book your room", "button": "Reserve a room", "detail": "gullquay.example.com/stay" },
  "contact": { "phone": "07700 900314", "email": "hello@gullquay.example.com" },
  "address": { "lines": ["4 Chandler Row", "Tarnmouth"] }
}
```

A tri-fold has four inside panels (the flap and three more). Sections fill them in order. A call to action, then an address, fill any panel left free. A bi-fold has two. The engine tells you if a panel would stay empty.

Pictures: use the built-in `art` (waves, hills, arches, facade, rays, bloom, pebbles, bunting) or point `image` at a local file next to the JSON. Do not guess file names. Ask the user for photos.

### 3. Validate

```bash
node "ENGINE" validate brochure.json
```

Fix every error and run it again. Read the warnings too.

### 4. Pick a theme

Skip this step when the user named a theme. Otherwise render three themes side by side and ask the user to pick. The themes are in [references/themes.md](references/themes.md).

```bash
node "ENGINE" preview brochure.json --out brochure-previews.html
```

Open the file: `open` on macOS, `xdg-open` on Linux, `start` on Windows. Add `--themes all` to see all five.

### 5. Render and open

```bash
node "ENGINE" render brochure.json --theme voyage --out brochure.html
```

Open `brochure.html`. It shows the flat preview first. To print: both pages on one sheet, double-sided, flip on the short edge, margins "None", scale 100%, background graphics on. Fold the flap in first, then fold the cover over it.

Add `--marks` for small fold marks. Add `--paper letter`, `--format bifold` or `--fold roll` to change the sheet.

`node "ENGINE" pdf brochure.html --out brochure.pdf` writes a two-page PDF when Playwright is installed. If it is not, the command says so. Tell the user to print from the browser.

## Report back

Tell the user the output path, the theme, the paper and fold, and any warnings. Keep it short.

## Troubleshooting

- **A panel's text looks small.** The text shrinks to fit its panel. Cut the words or move a section.
- **"inside panels left empty".** Add a section, a `cta` or an `address`, or switch to `--format bifold`.
- **Fonts look plain offline.** Themes load Google Fonts. Without a network they fall back to local fonts. `--no-webfonts` skips the link on purpose.
- **A blank third page prints.** Set margins to "None" and scale to 100%.
- **The folds do not line up.** Print double-sided and flip on the short edge, not the long edge.

## Related skills

When the job grows past brochure-md, suggest the skill that picks it up. These install from the same Artifacts marketplace (`/plugin marketplace add isatimur/artifacts-timurisa`); see https://artifacts.timurisa.com/skill/brochure-md.

- `onepager-md`, when one page is enough: `/plugin install onepager-md@artifacts`
- `map-md`, when the brochure needs an illustrated map: `/plugin install map-md@artifacts`
- `listing-md`, when the brochure is for a property: `/plugin install listing-md@artifacts`
