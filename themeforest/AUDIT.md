# Senior engineering audit — discovery phase

Date: 2026-12-07  
Repo: https://github.com/omarreact/Pincode-UI-Gallery

## Findings

1. **Status conflation (fixed):** `Pick.status` only means rebuild readiness (`awaiting-source` | `converted`). Homepage cards previously labelled every ThemeForest item “Awaiting source”, even when enrichments had verified official sites. Status is now derived via `deriveFacets` / `deriveCardStatus` in `src/lib/discovery.ts`.
2. **Coverage gap (improved):** Only 10 enrichments existed for 100 picks. Baseline enrichments now cover all 100 with ThemeForest product + author profile evidence. Official product sites remain `unavailable` unless manually evidenced.
3. **Validator gap (improved):** Schema validation existed; HTTP reachability, redirects, and canonical URLs are available via `npm run validate:discovery:http` → `tools/discovery-http-report.json`. Reachability never auto-marks a site official.
4. **Demo-page matching:** Individual pages remain the primary research unit (`demo-pages.json`). Priority topics stay Forex white label / MT4/MT5 / CRM / liquidity / payments.
5. **Honesty checks:** Suspended ForTradex hostlin demo was discovered during verification and removed rather than left as a fake “author demo”.

## Architecture (preserved)

- Next.js App Router gallery + static `/d/<slug>/` designs
- JSON data plane (no DB)
- ThemeForest catalogue in `picks.json` (backward compatible)
- Discovery overlays: `enrichments.json`, `demo-pages.json`

## Status vocabulary (cards)

| Card label | Meaning |
| --- | --- |
| Converted rebuild | `Pick.status === converted` |
| Official source verified | Manual evidence for developer/product site |
| Author demo verified | Non-ThemeForest author demo host verified |
| ThemeForest verified | Catalogue listing/preview only |
| Awaiting source | No ThemeForest product signal (should not appear for catalogue rows) |
