[Português (BR)](README.pt-BR.md)

# CodePreview

[![ci](https://github.com/lucsdevgg/codepreview/actions/workflows/ci.yml/badge.svg)](https://github.com/lucsdevgg/codepreview/actions/workflows/ci.yml)

**Live:** https://lucsdevgg.github.io/codepreview/

**Paste your HTML, see the site.** Or load your project folder and see it rendered **with real structure** — `css/`, `js/`, `img/`, relative paths, just like the real site.

## How to use
1. **Paste** your HTML → **▶ View site** (or `Ctrl+Enter`) → fullscreen site (runs **instantly**, no server involved)
2. **📁 Load your project folder** (or **drag & drop** it) → opens from `index.html` with everything in place
3. **🗑️ Clear site** (always up top) → clears everything (double-click confirm)

- ✏️ **Edit** goes back to the editor without losing anything
- 💾 Single project, **saved in your browser** — close and reopen, it's still there
- 🌐 **English is the original** — the 🌐 picker in the header switches to **Português (BR)** and remembers your choice
- 🧹 Skips `node_modules` and `.git` · up to ~40 MB · 8 MB per file

## How folder rendering actually works
A **mini static server inside your browser** (Service Worker + Cache API) serves your files at the right paths — your **browser itself** resolves `css/style.css`, `../img/photo.png`, `fetch()` and ES modules, exactly like a published site. Requires a modern desktop browser. On mobile, use the paste box.

Honest limits: for **static** sites (html/css/js/images/fonts). Projects with a build step or backend won't render.

## Development

```
npm install && npm test
```

**71 checks** (jsdom, no network) over the **CP-CORE** pure functions — MIME map, path skipping, index picking (root `index.html` → shallowest sub-index → first `.html`), the 8 MB/40 MB load plan — plus app boot with a sandboxed iframe, the **i18n guard** (EN original, pt-BR option, zero Portuguese visible in EN mode, project data keys preserved) and the **anti-vibe guard**: JetBrains Mono everywhere, no gradient-with-transition (the only allowed texture is the hard-stop CRT scanline), no infinite pulse, no secrets.

## Identity — AMBER PHOSPHOR MONITOR (P3)

A dev tool wears a dev typeface: **JetBrains Mono** end to end, solid phosphor amber (`#ffb02e`) on warm black, hard offset shadows, a subtle CRT scanline. No Inter, no gradients, no blinking.

Open: **https://lucsdevgg.github.io/codepreview/**

## License

MIT — see [LICENSE](LICENSE).

Made by [lucsdevgg](https://github.com/lucsdevgg)
