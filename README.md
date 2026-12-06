# Pincode UI Gallery

A Next.js gallery of homepage layouts for client websites.

- **11 finished designs** (5 original directions, 6 reference editions). Each is a standalone static site served at `/d/<slug>/` and previewed at `/designs/<slug>/`.
- **100 ThemeForest picks**: links to public listings and live previews, queued for rebuilds in HTML, Tailwind CSS and vanilla JavaScript. See [`themeforest/README.md`](themeforest/README.md).
- **An original starter page** at `/starter/` that keeps its copy in `content.json`.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm test             # validate data, originality check, lint, typecheck, browser tests
```

The browser tests use Playwright. Install the browser once with `npx playwright install chromium`, or set `CHROME_PATH` to an existing Chrome.

## Structure

| Path | What it holds |
| --- | --- |
| `src/app` | Gallery page, design preview route, sitemap, robots |
| `src/components` | Gallery (filters and search) and device preview |
| `src/data/designs.ts` | Metadata for the 11 designs |
| `src/data/picks.json` | The 100 ThemeForest picks (single source of truth) |
| `public/d/<slug>/` | The static designs, untouched |
| `public/starter/` | The original starter page |
| `themeforest/` | Workflow documents for turning a pick into a page |

Static designs live under `/d/` because Next.js does not serve `index.html` for a folder in `public/`. `next.config.ts` rewrites `/d/<path>/` to its `index.html` and sets `trailingSlash: true` so relative links inside the designs keep working.

## Add a design

1. Put the site in `public/d/<slug>/index.html`.
2. Add an entry to `src/data/designs.ts`.
3. Run `npm test`.

## Licensing

ThemeForest entries are references only. Rebuild a layout from a template you have bought, or as an original page inspired by its structure. Never commit purchased source files: `themeforest/*/source/` is git-ignored.

## Deploy

Import the repository in Vercel. It detects Next.js; no environment variables and no `vercel.json` are needed. Optionally set `NEXT_PUBLIC_SITE_URL` for absolute URLs in the sitemap and metadata.
