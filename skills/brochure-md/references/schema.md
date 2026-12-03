# Brochure JSON

One brochure is one JSON object. The JSON Schema is in [../schema.json](../schema.json).

## Top level

| Field | Required | Type | What it holds |
| --- | --- | --- | --- |
| `name` | yes | text, 60 | The business or event. It shows on the cover and the back. |
| `cover` | yes | object | See below. |
| `sections` | yes | list | 1 to 4 sections (bi-fold: 1 to 2). |
| `cta` | no | object | The call to action. |
| `contact` | no | object | Phone, email, web, hours. |
| `address` | no | object | Address lines, with a sketch map. |
| `format` | no | `trifold` or `bifold` | Default `trifold`. |
| `fold` | no | `letter` or `roll` | Tri-fold only. Default `letter`. |
| `paper` | no | `a4` or `letter` | Landscape. Default `a4`. |
| `theme` | no | `voyage`, `calm`, `studio`, `festival`, `grove` | Default `voyage`. See [themes.md](themes.md). |
| `lang` | no | language tag | Default `en`. `ar`, `he`, `fa`, `ur` mirror both pages. |
| `marks` | no | true or false | Fold marks at the page edges. |
| `$schema` | no | URL | Lets editors check the file. |

Any other field is an error.

## Objects

- `cover`: `title` (required, 80), `subtitle` (160), `kicker` (40), `art`, `image`.
- Each section: `title` (required, 60), `body` (required, 700), `kicker` (30), `art`, `image`.
- `cta`: `title` (required, 60), `text` (200), `button` (30), `detail` (80). The button is a printed shape, not a link.
- `contact`: `heading` (40), `phone` (40), `email` (80), `web` (80), `hours` (160, a line break starts a new line). Give at least one.
- `address`: `lines` (required, 1 to 4 lines of 60), `heading` (40), `directions` (200). The map is a sketch, not a real map.

## Pictures

`art` is one of `waves`, `hills`, `arches`, `facade`, `rays`, `bloom`, `pebbles`, `bunting`, or `none`. Built-in art uses the theme colours. Sections get art from the theme unless you set `art`.

`image` is a path to a file next to the JSON file: PNG, JPEG, GIF, WebP, AVIF or SVG, up to 3 MB. The path must not leave that folder. The engine embeds the file, so the HTML stays one file. An image wins over art.

## Body rules

- A blank line starts a new paragraph.
- When every line of a block starts with `- `, the block is a list.
- A single line break inside a paragraph stays a line break.
- All text is escaped. HTML in the text shows as text; it never runs.

## Where the panels go

Reading order: front cover, inside flap, inside left, inside middle, inside right, back cover. Sections fill the four inside slots (flap, left, middle, right) in order. Then the call to action takes the next free slot, then the address. Whatever is left goes on the back cover with the contact block. A slot that stays empty is an error.

Outside page, left to right: flap, back, front. Inside page: left, middle, right. The folded-in panel (the flap on the outside, the right panel inside) is 2 mm narrower on a letter fold. On a roll fold each panel is 2 mm narrower than the one outside it.
