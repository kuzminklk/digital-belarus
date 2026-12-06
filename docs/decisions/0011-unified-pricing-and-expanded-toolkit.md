# 0011 — Unified pricing, regional/scale rates and 10-service toolkit

Status: accepted  
Date: 2026-12-07  
Extends: [0009](0009-multi-page-static-routes.md), [0010](0010-daylight-theme-yellow-accent-and-mission.md)

## Context

Three issues emerged in how the studio presented services and pricing:

1. **Fragmented pricing UI.** The home and `/pricing` pages showed two competing sections in sequence: three fixed "Start / Business / Turnkey" tier cards (with recurring monthly support notes) followed immediately by a separate pricing calculator whose six product types did not match the studio's service catalogue.
2. **Minsk agency pricing vs. Belarusian reality.** Starting figures were calibrated like high-end agency packages (up to 6,000–15,000 BYN) with no differentiation between small regional businesses (e.g. Volkovysk, district centres), established Minsk companies, and non-commercial social initiatives.
3. **Narrow six-service catalogue.** Common client needs already delivered across studio projects — custom web apps/portals, redesigns & UX audits, local SEO & map visibility, and branding/design systems — were missing as top-level services.

## Decision

Consolidate pricing and expand the toolkit across all three locales (`ru`, `be`, `en`):

- **Unified Pricing + Calculator (`Pricing` + `CalculatorSheet`).** Remove `pricing.tiers` and replace the duplicate sequential calculator mount on Home and `/pricing` with a single unified `Pricing` section (`on-paper`): three location/scale context cards (`regional` `−25%`, `minsk` `1.0×`, `social` `0 BYN`) directly above the interactive `CalculatorSheet` anchored at `#calculator`. Preserve `/calculator` as a standalone route sharing the same `CalculatorSheet` client component.
- **2026 Belarusian BYN rates & regional multipliers.** Actualise entry figures for the 2026 Belarusian market and add explicit scale multipliers (`regional` `0.75×`, `minsk` `1.0×`, `growth` `1.3×`) via `scalePrice(basePrice, multiplier)` (rounded to the nearest 50 BYN) in `src/lib/estimate.ts`. Post-launch care options (`included`, `ondemand`, `care`) remain unscaled, and mandatory monthly subscriptions are eliminated (30 days of edits and full source/access handover are included).
- **Ten-service toolkit (`SERVICE_SLUGS`).** Expand `SERVICE_SLUGS` from 6 to 10 services (`websites`, `commerce`, `bots`, `ai`, `automation`, `web-apps`, `redesign`, `local-seo`, `design`, `analytics`), regenerate all `service.*` pixel-serif display masks, and align `pricing.calculator.types` 1-to-1 with `SERVICE_SLUGS` (enforced by `tests/pages.test.ts`).

## Consequences

- Every service page, hub overview card, and calculator line item shares the exact same slug ordering, naming, and BYN pricing basis across all three locales.
- Small local businesses in Belarusian regions immediately see accessible entry rates (`−25%`, starting from 450 BYN for local SEO or 900 BYN for a website) both on service detail cards and inside the live estimator.
- Statically pre-rendered localized URLs in `sitemap.ts` increase from 69 to **81 URLs** (27 paths × 3 locales), bringing total Next.js static output including sitemap/robots/manifest/404 to 86 pages.
- Removing `pricing.tiers` eliminates the special-case empty-string allowance for `tiers[].pricePrefix` in `scripts/check-i18n.mjs`.
