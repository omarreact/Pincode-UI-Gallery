# ThemeForest layout workflow

`src/data/picks.json` is the catalogue of 100 ThemeForest home page layouts shortlisted for future client sites. Each entry links to the public ThemeForest listing (`url`) and its public live preview (`demo`). An optional `author_demo` holds the theme author's own demo site when you find one.

Nothing in this repository is copied from ThemeForest: no images, screenshots, code or text.

## Status values

- `awaiting-source`: only the listing and preview links are known.
- `converted`: an original page exists at `themeforest/<slug>/` and is served for preview.

## Two ways to turn a pick into a page

1. **You bought the template.** Put the purchased files in `themeforest/<slug>/source/` (git-ignored, never committed) and rebuild the home page as one page of HTML, Tailwind CSS and vanilla JavaScript, under the template's licence. One licence per client project.
2. **Layout-inspired original.** Open the live demo in a browser, note the structure in `themeforest/<slug>/analysis.md` using [`_analysis/TEMPLATE.md`](_analysis/TEMPLATE.md), and build your own markup, copy and graphics. Do not use View Source, saved pages or scraped files. Read [`ANALYSIS.md`](ANALYSIS.md) for the rules.

Either way, keep the copy in a `content.json` file separate from the markup, as the starter in `public/starter/` does. That makes it simple to move the layout to WordPress, Next.js, Laravel or any other stack.

## Checks

- `npm run validate:picks` checks the catalogue: 100 entries, unique slugs and URLs, and demo links that match each listing.
- `npm run check:originality` scans our own pages for obvious leakage such as ThemeForest or Envato hosts, hosts outside `tools/allowed-hosts.json`, and vendor banners in minified scripts. It cannot prove a page is original.
- `npm run test:e2e` runs the browser tests against a production build.
