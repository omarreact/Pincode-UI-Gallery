# ThemeForest discovery report

Research for turning Pincode UI Gallery into a design-discovery system: ThemeForest product → author → official site → individual demo pages → content match.

**Content targets:** Forex White Label, MT4/MT5 White Label, Forex Liquidity, Forex CRM, Trading Platforms, Broker Solutions, Payment Automation.

## Audit (Phase 1)

| Area | Finding |
| --- | --- |
| Stack | Next.js 16 + React 19 + Tailwind 4; no database — JSON data files |
| Routes | `/`, `/designs/[slug]/`, static `/d/<slug>/`, `/starter/` |
| ThemeForest data | `src/data/picks.json` (100 listings); `author_demo` was empty |
| Gap | No official-site tracing, no per-page references, no content-topic matching |
| Constraint | Do not copy ThemeForest assets; originality scanner + licensing rules remain |

## Implemented

- Enrichments: `src/data/enrichments.json`
- Selected demo pages: `src/data/demo-pages.json`
- Dossiers: `/picks/[slug]/`
- Matched pages browser: `/pages/` and `/pages/[id]/`
- Validator: `npm run validate:discovery`

## Verified templates (selected)

### Saasland — DroitThemes

- **ThemeForest:** https://themeforest.net/item/saasland-creative-wordpress-theme-for-saas-business/23362980
- **Live Preview:** https://preview.themeforest.net/item/saasland-creative-wordpress-theme-for-saas-business/full_screen_preview/23362980
- **Official Developer Website:** https://saasland.droitlab.com/
- **Demo gallery:** https://saasland.droitlab.com/demo-page/
- **Source status:** Verified Official Source

Selected pages (current official gallery hosts on `saaslandwp.com`):

| Page | URL | Why |
| --- | --- | --- |
| Email Marketing | https://saaslandwp.com/demo/digital-marketing/email-marketing/ | Product + pricing funnel for platform offers |
| CRM Software | https://saaslandwp.com/demo/crm-software/ | Forex CRM feature / pricing comparison |
| CRM Platform | https://saaslandwp.com/demo/digital-marketing/crm-platform/ | CRM conversation / retention narrative |
| Payment Processing | https://saaslandwp.com/demo/payment-processing/ | Payment automation |
| Software (Dark) | https://saaslandwp.com/demo/software-dark/ | Dark platform / white-label product feel |
| Cloud Based SaaS | https://saaslandwp.com/demo/cloud/ | Hosted brokerage infrastructure |
| ERP Solution | https://saaslandwp.com/demo/pos/erp-2/ | Multi-module ops / CRM |
| Accounts & Billing | https://saaslandwp.com/demo/accounts-billing/ | Billing / wallet packaging |
| Pricing | https://saasland.droitlab.com/pricing/ | Tier packaging reference |

Note: older mirrors such as `marketing.saaslandwp.net/email-marketing/` still appear online; dossiers prefer URLs linked from the current DroitThemes gallery.

### Monst — AliThemes

- **ThemeForest:** https://themeforest.net/item/monst-tailwind-saas-landing-page/33907140
- **Official site:** https://alithemes.com/products/monst-tailwind-saas-landing-page
- **Demo gallery:** https://wp.alithemes.com/html/monst/landing/
- **Home:** https://wp.alithemes.com/html/monst/
- **Docs:** https://wp.alithemes.com/html/monst/docs/
- **Source status:** Verified Official Source

### Plax — bslthemes

- **ThemeForest:** https://themeforest.net/item/plax-finance-fintech-startup-html-template/52942901
- **Author demos:** https://html.bslthemes.com/plax-demo/ (+ `home-2.html`, `home-5.html`)
- **Author site:** https://bslthemes.com/
- **Source status:** Verified Official Source
- **Match:** Payment automation, fintech trust, banking operations

### Anaton — validthemes

- **ThemeForest:** https://themeforest.net/item/anaton-saas-landing-page-template/44273730
- **Official demo index:** https://validthemes.net/site-template/landing-page/anaton/
- **Product page:** https://validthemes.net/product/anaton-saas-landing-page-html-template/
- **Source status:** Verified Official Source

### Tradexy — pixelaxis

- **ThemeForest:** https://themeforest.net/item/tradexy-forex-stock-broker-review-comparison-affiliate-html-template/57264493
- **Official marketplace:** https://pixelaxis.net/marketplace/tradexy-forex-stock-broker-review-comparison-affiliate-html-template
- **Selected page:** https://pixelaxis.net/tradexy/courses/forex-trading-essentials/ (MT4-oriented curriculum)
- **Source status:** Verified Official Source

### ThemeKalia forex / banking (Bullion, TradeBro, Fxtrade, Finbank)

- ThemeForest products verified.
- Author live demos on `preview.themeplace.pro` / `fastwpdemo.com`.
- **Official dedicated product websites:** Unavailable (not invented).
- **Source status:** Verified ThemeForest Product + Verified Live Demo; official site unavailable.

### PayPath — Evonicmedia

- ThemeForest product verified.
- Official author product website: **Unavailable** after research.
- ThemeForest preview only until a verified author site is found.

## In-repo content matches (Kickgent)

Public rebuilds already aligned to project copy:

- `/d/kickgent/` — grey label home
- `/d/kickgent/mt4-grey-label/`
- `/d/kickgent/mt5-grey-label/`
- `/d/kickgent/forex-broker-crm/`
- `/d/kickgent/forex-liquidity-bridge/`

**Source status:** Public Source Available

## Content-to-design ranking (priority)

1. Kickgent MT4 / MT5 / CRM / Liquidity pages — exact topic match, editable source in-repo
2. Saasland CRM + Payment + Software Dark — strongest SaaS/CRM/payment page patterns
3. Plax banking / transfers — payment automation and client-money UX
4. TradeBro / Bullion / Fxtrade author previews — forex brokerage IA
5. Monst / Anaton — Tailwind/Bootstrap SaaS landing systems for platform marketing
6. Tradexy education page — MT4 explainer inner-page structure

## Verification rules used

- Never mark reseller / GPL mirror sites as official
- Prefer author domains linked from ThemeForest author identity or obvious product branding
- Record ThemeForest preview separately from author demos
- Mark missing official sites as unavailable
- Treat view-source as inspection reference only

## Status model (2026-12 update)

Homepage cards no longer use `Pick.status` alone. See `themeforest/AUDIT.md`.

- `Pick.status` = rebuild availability only
- Card label = `deriveCardStatus()` from enrichment facets
- All 100 picks have enrichment stubs; official sites stay unavailable until evidenced

## Remaining work

- Continue **manual** official-site tracing beyond ThemeForest author profiles
- Add more individual inner pages only when URLs are live and attributable
- Optionally capture screenshots (self-hosted) once licensing allows
- Mark picks `converted` only after original rebuilds land under `themeforest/<slug>/` or `public/d/`
- Run `npm run validate:discovery:http` before large research merges
