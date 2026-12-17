# CodePreview

Paste your HTML and see the site, or load your project folder and see it rendered with the real structure (`css/`, `js/`, `img/` and relative paths), just like the published site.
A mini static server inside the browser (Service Worker + Cache API, in `sw.js`) serves the files at the right paths; amber phosphor identity with JetBrains Mono.
English is the original language; pt-BR is an option via the 🌐 header picker (persisted in `localStorage` as `codepreview-lang`). Project data (`cp_mode`/`cp_html`/`cp_files`, cache `cp-v1`) is language-independent — never rename those keys.
Run/test: `npm install && npm test` (jsdom checks, no network).

# Design rules
- No generic purple/blue gradient; use solid colors with real contrast.
- No bland default font; pick a typeface with personality for headings.
- No centered hero with a generic title; asymmetric layout, left-aligned text.
- No emoji as icons; use shapes, lines or simple SVG.
- No identical cards in a row; vary sizes and spacing.
