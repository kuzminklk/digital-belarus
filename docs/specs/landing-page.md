# Home page

Status: implemented (v4 "Observatory, Edited", 2026-12-23)
Owner: Lead
Related: [i18n](i18n.md) | [pricing](pricing-calculator.md) | [contact flow](contact-flow.md) | [site structure](site-structure.md) | [visual language](visual-language.md) | [positioning](../design/positioning.md) | [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md)

## Problem

A visitor should understand who the studio is, see its strongest work, learn the entry prices and meet the accountable person without scrolling through a duplicated catalogue. Depth (all services, process, full portfolio, price logic, calculator, story, FAQ, contact form) belongs on dedicated routes.

## Behaviour

1. `/` redirects to the visitor's preferred locale (falling back to `/ru`). Every page is available under `/ru`, `/be` and `/en`.
2. The home page has **five parts**, alternating primary and `.on-paper` surfaces:
    - **Hero (primary):** eyebrow and availability line, pixel-serif headline, one-paragraph offer, two CTAs (discuss → `/contact`, see projects → `/cases`), full-width 1-bit lunar plate with coordinates and figure caption, and a scroll cue that targets `#work`. No metric strip, no working-hours bar.
    - **01 Selected work (paper):** four curated demo projects (`FEATURED_CASE_SLUGS`: Tavkor Plus, Rubens, Mell, Ох Брови) as large 16-colour covers with a demo badge, category, year, one-line summary, metric and open-case link. A plain note explains that the portfolio is demo-only; a link goes to `/cases`.
    - **02 Key prices (primary):** five key services (websites, bots, AI, automation, e-commerce) from the shared `PriceList` at base Minsk prices, regional `−25%` and pro-bono/social context cards, the terms note (fixed estimate, month of edits, access transfer, no subscriptions), and links to `/pricing` and `/calculator`.
    - **03 Founder & studio (paper):** yellow-spiced portrait with name and role, mission and vision statements, founder bio, studio facts and a link to `/about`.
    - **CTA (primary):** one heading, one line, contact CTA and Telegram link.
3. Only the three home sections are numbered (`01`–`03`). The hero eyebrow/status is the only meta line above the headline; there is no page kicker.
4. The home page does **not** show the full services list, process, case dialogs/filters, full pricing table, calculator, FAQ or contact form. Those live on their hubs.
5. The fixed header exposes the logo, five hub links (Services, Projects, Prices, Studio, FAQ), RU/BE/EN switcher, theme switcher, primary Contact CTA and mobile menu; it stays solid in both themes with a thin scroll-progress line.
6. Every case opens `/cases/{slug}`; no modal dialog duplicates the case page. Every price row opens its service page.
7. The footer repeats navigation, services and contacts (including the published phone and e-mail), language switching, links to `/credits` and `/privacy`, a compact CC BY-SA attribution line linking to `/credits`, and a working back-to-top anchor (`#top`).
8. A 404 page and a localized privacy page exist in all locales.

## Content

All strings are in `messages/{ru,be,en}.json`. Home copy lives under `home.*`; the home reads `services.items`, `pricing.contexts`, `pricing.note`, `cases.items` and `studio.*` so prices and facts have one source. `cases.items[]` carry `slug` and `kind: "demo"`; every visible project card uses `cases.demo`. `hero.metrics` and other legacy keys are no longer rendered on the home page.

## Acceptance criteria

- [x] Five home parts only, in the order above; no duplicated full sections.
- [x] Desktop home height ≈6,000–8,000 px at 1440 px (measured 6,892 px in QA; mobile 8,263 px).
- [x] Every portfolio card links to a case page and carries a demo label.
- [x] All three locales render every section with no missing keys; display masks exist for `home.work`, `home.prices`, `home.founder`.
- [x] Palette remains ink/paper/yellow; imagery stays generated pixel art; zero colour photos.
- [x] Language switching preserves the current path.
- [x] No horizontal scroll from 360 px to 1920 px.
- [x] Back-to-top returns to scrollY 0 on every page; theme switcher and calculator pass axe in both themes.
- [x] Reduced-motion users see a static, readable page.
- [x] The page builds as a production static route for all locales.

## Out of scope

- A blog, CMS or admin panel.
- Real payment or CRM integration.
- Real client testimonials or commercial cases (demos are labelled; paid proof enters later).

## Verification

`pnpm check`, `pnpm build`, axe-core all routes, keyboard pass, Lighthouse and visual QA in `docs/qa/2026-12-23-home-reset.md`.
