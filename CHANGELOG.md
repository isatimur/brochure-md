# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-03

First release.

### Added

- Agent skill `brochure-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing details, writes a JSON file, validates it, shows theme previews and renders the brochure.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf` and `themes`.
- Tri-fold (letter fold or roll fold) and bi-fold, on A4 or US Letter landscape. Two-page imposition: outside (flap, back, front) and inside. The folded-in panel is 2 mm narrower. Optional fold marks.
- A flat screen preview with the panels in reading order.
- Content: cover, sections, call to action, contact, and an address with a generated sketch map. Pictures from built-in art or local image files (PNG, JPEG, GIF, WebP, AVIF, SVG).
- Five themes: `voyage`, `calm`, `studio`, `festival` and `grove`.
- Five fictional examples.
- Right-to-left brochures for Arabic, Hebrew, Persian and Urdu, mirrored on both pages. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/brochure-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/brochure-md/releases/tag/v0.1.0
