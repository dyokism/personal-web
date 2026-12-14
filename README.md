# Dio Khomeini (`dyokism`) Portfolio

Personal portfolio for Dio Khomeini, live at [dyok.vercel.app](https://dyok.vercel.app/).

<p align="center">
  <img src="docs/preview.jpg" alt="Desktop preview of Dio Khomeini portfolio" width="100%">
</p>

Built with plain HTML, native CSS custom properties, Vanilla TypeScript, and Vite on Bun. No UI frameworks, no CSS utility runtime, and no third-party client API calls on page load.

## Architecture highlights

- **Zero-framework, zero-external-network frontend**: Self-hosted `.woff2` fonts (`42 kB` total), plain semantic CSS (`~3.6 kB` gzipped), and modular TypeScript (`~2.5 kB` gzipped) with strict typechecking across both `src/` and `build/`.
- **Build-time GitHub stars**: `build/prerender-stars.ts` fetches live star counts for `SkiaVK` and `DexForge` during `vite dev` and `vite build` (with session caching and optional `GITHUB_TOKEN` support) so production pages make zero runtime GitHub requests.
- **Anti-scrape contact reveal**: The email address never appears in raw HTML or as a plain string in the compiled bundle. It is decoded from shifted character codes only after a user clicks to reveal or copy it.
- **Interactive showcases**: Includes a keyboard-navigable (`j`/`k`/arrows, `b` to bench) HTML terminal workbench for `dns-switch`, clickable Material You WebUI screen switchers for `SkiaVK v4` and `DexForge v4`, and reduced-motion-aware production footage for `PT Bayu Bagus Bakery`.
- **Strict production headers**: `vercel.json` enforces a strict Content-Security-Policy (`script-src 'self'`, `style-src 'self'`, `font-src 'self'`, zero `'unsafe-inline'`), HSTS, `X-Frame-Options: DENY`, and immutable caching for `/assets/*`, `/fonts/*`, and `/media/*`.

## Project structure

```text
portfolio/
├── index.html                  # Semantic document shell, metadata, and sections
├── vite.config.ts              # Vite configuration
├── vercel.json                 # CSP, security headers, and immutable asset cache rules
├── build/
│   └── prerender-stars.ts      # Vite plugin injecting live GitHub star counts
├── docs/
│   └── preview.jpg             # Desktop preview screenshot for this README
├── public/
│   ├── favicon.svg             # Hard-square geometric D monogram
│   ├── js-init.js              # Progressive-enhancement flag (keeps CSP free of unsafe-inline)
│   ├── fonts/                  # Self-hosted Big Shoulders 800 & Public Sans woff2
│   ├── robots.txt
│   ├── sitemap.xml
│   └── media/                  # Authentic project photos, video, and WebUI screenshots
└── src/
    ├── main.ts                 # Module entrypoint
    ├── data/
    │   ├── projects.ts         # Repositories tracked by the star prerender plugin
    │   └── dns-providers.ts    # Provider presets for the interactive dns-switch picker
    ├── modules/
    │   ├── android-tabs.ts     # WebUI screen switcher for SkiaVK & DexForge
    │   ├── contact.ts          # Char-code email decode, reveal, and clipboard copy
    │   ├── dns-workbench.ts    # Interactive dns-switch terminal picker & benchmark
    │   ├── navigation.ts       # Accessible mobile navigation drawer
    │   └── reveal.ts           # IntersectionObserver reveals & reduced-motion video pause
    └── styles/
        └── main.css            # Swiss-Technical design tokens, layout, and motion
```

## Development

Requires [Bun](https://bun.sh/).

```sh
# Install dependencies
bun install

# Start local dev server (http://localhost:5173/)
bun run dev

# Run strict TypeScript check (src/, build/, vite.config.ts)
bun run typecheck

# Build production bundle to dist/
bun run build

# Preview production build locally
bun run preview
```

## License

Released under the [MIT License](LICENSE).
