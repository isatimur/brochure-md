# brochure-md

[![CI](https://github.com/isatimur/brochure-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/brochure-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/brochure-md)](https://github.com/isatimur/brochure-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-0e1030)](https://isatimur.github.io/brochure-md/)

Turn a short JSON file into folded brochures that print and fold right.

![The inside page of a guesthouse tri-fold: three panels and a call-to-action panel](site/shots/voyage-inside.jpg)

brochure-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/brochure-md/

## What it does

- Turns a short JSON file into one HTML file: a flat preview on screen, and two landscape pages in print (outside, then inside).
- Tri-fold (letter fold or roll fold) and bi-fold, on A4 or US Letter.
- Makes the folded-in panel 2 mm narrower, so the brochure closes flat. Optional fold marks.
- Takes a cover, up to four sections, a call to action, contact details and an address with a sketch map. Pictures come from built-in art or local image files.
- Ships five themes, each with its own type and layout.
- Escapes all user text, and mirrors both pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/brochure-md
/plugin install brochure-md@brochure-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/brochure-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/brochure-md render brochure.json --out brochure.html
```

## Ask your agent

> Make a tri-fold for our guesthouse. Six rooms, breakfast at eight, book by phone.

The skill will:

1. Ask for the details it does not have yet.
2. Write a small JSON file next to your notes.
3. Validate it and fix every problem it finds.
4. Show your brochure in three themes, so you can pick one.
5. Render the file and open it for you to print.

The skill never invents prices, hours or claims.

## Print and fold

Print both pages on one sheet: double-sided, flip on the short edge, margins none, scale 100%. Fold the flap in first, then fold the cover over it.

## Themes

| | | |
| --- | --- | --- |
| ![Voyage cover](site/shots/voyage-cover.jpg) **voyage**: vintage travel poster | ![Calm cover](site/shots/calm-cover.jpg) **calm**: clinic calm | ![Studio cover](site/shots/studio-cover.jpg) **studio**: architecture mono |
| ![Festival cover](site/shots/festival-cover.jpg) **festival**: bold colour | ![Grove cover](site/shots/grove-cover.jpg) **grove**: wellness organic | |

More in [skills/brochure-md/references/themes.md](skills/brochure-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/brochure-md.mjs <command>`. Without one, run `npx github:isatimur/brochure-md <command>`.

```text
brochure-md validate <brochure.json>
brochure-md render   <brochure.json> [--theme voyage|calm|studio|festival|grove] [--paper a4|letter]
                     [--format trifold|bifold] [--fold letter|roll] [--marks] [--out brochure.html]
brochure-md preview  <brochure.json> [--themes a,b,c | all] [--out previews.html]
brochure-md pdf      <brochure.html> [--out brochure.pdf]    # only when Playwright is installed
brochure-md themes
```

The input format is in [skills/brochure-md/references/schema.md](skills/brochure-md/references/schema.md) and [schema/brochure-md.schema.json](schema/brochure-md.schema.json). The five examples in [examples/](examples/) are fictional.

## Develop

```bash
npm test             # engine, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper x fold prints on two pages (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
