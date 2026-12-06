# ThemeForest demo analysis workflow

Analyze one chosen public demo at a time. Use the rendered page in a browser as
the observation source; do not inspect its source or download its files. Save
your notes as `themeforest/<slug>/analysis.md`, using
[`_analysis/TEMPLATE.md`](_analysis/TEMPLATE.md). Keep that file to your own
observations and descriptions of the rendered experience, not copied page
content, source snippets, or screenshots.

Work from top to bottom and record what is present. If a section is absent,
write that it was not observed rather than filling it in from assumptions.
For layout, note the approximate viewport ranges and column counts at mobile,
tablet, and desktop sizes; also describe the spacing rhythm, alignment, and
visual hierarchy you observe. Describe interactions in words without copying
their implementation.

## Observation sections, in order

1. **Navigation** — Note placement, density, grouping, sticky behavior, and how
   the menu changes at smaller widths.
2. **Hero** — Describe the text and visual balance, headline hierarchy,
   alignment, approximate split or column structure, and primary actions.
3. **Logos** — Record whether a partner, customer, or trust-mark row exists,
   its position, density, and responsive arrangement; do not reproduce the
   marks.
4. **Features** — Describe grouping, approximate grid columns by breakpoint,
   content hierarchy, and how feature details are presented.
5. **Stats** — Note placement, number of measures, emphasis, and how the
   figures relate visually to nearby content; do not reuse their text or data.
6. **Pricing** — Describe the number and order of options, comparison layout,
   emphasis, and any selection or billing controls.
7. **Testimonials** — Record the presentation pattern, number of visible
   quotes or profiles, and any carousel or paging behavior without copying
   names or quotations.
8. **FAQ** — Describe grouping, approximate width, initial open/closed state,
   and how answers are revealed.
9. **CTA** — Note its position, visual emphasis, message role, and action
   pattern without reusing its wording.
10. **Footer** — Describe column grouping, link hierarchy, legal or trust
    content categories, and collapse or stacking behavior.
11. **Layout and interaction summary** — Capture approximate columns at
    mobile/tablet/desktop breakpoints, container width, spacing rhythm,
    alignment, and hierarchy across the page. Describe observed interaction
    patterns in plain language (for example, what opens, closes, advances, or
    changes after an action).
12. **Content needs** — List the kinds of original information a content
    writer would need for each section, such as a distinct value proposition,
    evidence-backed proof points, feature descriptions, pricing facts, and
    support answers. Do not copy the demo's copy or claims.
13. **Tailwind translation** — Map the observed composition to broad Tailwind
    utility patterns in your own wording. Describe responsive container,
    grid/flex, gap, padding, alignment, and type-scale choices; do not copy
    class names or produce a verbatim class string.
14. **Originality checklist** — Complete the checklist below before using the
    analysis to guide a new page.

## Originality checklist

- [ ] No copied HTML, CSS, class names, JavaScript, text, fonts, icons, images, logos, or brand names.
- [ ] No browser View Source, saved pages, or scraped demo files; analysis is based on the rendered page only.
- [ ] Original imagery only: authored CSS gradients, inline SVG, or neutral placeholders.
- [ ] Own copy or placeholder text in `content.json`.
- [ ] Purchased template source may be used under license from `themeforest/<slug>/source/` (git-ignored); otherwise rules 1–4 apply.
- [ ] Not near-identical; differ in palette, typography, and details while retaining information architecture if wanted.

The checker is an obvious-leakage guard, not proof of originality. It scans
page files beneath `themeforest/<slug>/` outside `source/` for Envato or
ThemeForest host references, disallowed external script/link hosts, and
recognizable vendor banners in minified JavaScript. It cannot determine
whether a layout, copy, image, font, or implementation is original, and it
does not replace human review.

## Quality commands

- `npm run check:originality` — scan pages and fail on detected
  obvious leakage.
- `npm run validate:picks` — validate the ThemeForest picks catalog.
- `npm run test:e2e` — run the existing Playwright browser checks when its
  dependencies and browser are available.
