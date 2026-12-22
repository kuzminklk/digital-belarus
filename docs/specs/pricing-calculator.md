# Pricing and calculator

Status: implemented (v4, 2026-12-23)
Owner: frontend
Related: [home](landing-page.md) | [site structure](site-structure.md) | [decision 0011](../decisions/0011-unified-pricing-and-expanded-toolkit.md) | [decision 0014](../decisions/0014-home-reset-and-editorial-restraint.md) | [estimate tests](../../tests/estimate.test.ts)

## Problem

The catalogue needs one honest price story: base Minsk prices that match the calculator, a clear regional discount, and pro-bono/social terms. Earlier versions mixed regional prices on service cards with Minsk prices in the calculator, embedded the calculator on the home and `/pricing`, and buried the regional rule. Visitors should see the price list on `/pricing` and use the calculator on a single dedicated route.

## Behaviour

1. **Base Minsk price list.** `services.items[].price` is the base Minsk price and matches `pricing.calculator.types[].price` (website 1,200; e-commerce 3,200; bot 1,000; AI 1,600; automation 1,200; web app 2,800; redesign 800; local SEO 600; design 1,000; analytics 800 BYN). The shared `PriceList` renders these rows on the home (five key services) and on `/pricing` (all ten), each linking to its service page.
2. **Regional, standard and pro-bono contexts.** `/pricing` starts with three context cards: small business/regions `−25%`, Minsk/growing companies `1.0×` (complex contour `1.3×`), and social/cultural projects `0 BYN` or special terms. Regional −25% is a standing rule, not baked into the base list; `/services`, service details and `/pricing` all explain it.
3. **Calculator only on `/calculator`.** `/calculator` mounts `PricingCalculator` → `CalculatorSheet`. The home no longer embeds the calculator; `/pricing` links to `/calculator`.
4. Step 1 (`scales`): `regional` (`0.75×`), `minsk` (`1.0×`, default), `growth` (`1.3×`). Only the scale multiplier changes prices.
5. Step 2 (`types`): one of the ten services, aligned 1-to-1 with `SERVICE_SLUGS`; rows show scaled BYN prices.
6. Step 3 (`options`): toggles add-ons (`design`, `copy`, `lang`, `crm`, `seo`), scaled by the multiplier.
7. Step 4 (`supportOptions`): `included` 30-day warranty (`0 BYN`), `ondemand` (`0 BYN`), or `care` 3-month extended care (`450 BYN`), unscaled; no mandatory subscription.
8. The result panel is an **ink plate in both themes** (`aria-live="polite"`): total BYN, estimated days (`{days, plural, …}`), active rate badge, included-edits note and a link to `/contact`. `.panel` transparency must not override its background; axe must report AA contrast.
9. `scalePrice(basePrice, multiplier)` rounds scaled prices to the nearest 50 BYN (`1×` exact); `calculateEstimate(selection, catalog)` throws on unknown ids. Reset returns to `minsk`, `websites`, no add-ons and `included` care.
10. All copy, prices and multipliers live in `pricing.*` and `services.items`; no backend calls or storage.

## Acceptance criteria

- [x] Service card prices and `pricing.calculator.types` are both base Minsk figures and agree across ru/be/en.
- [x] `/pricing` shows three contexts and all ten base prices; `/calculator` is the only estimator; home shows five key prices and a calculator link.
- [x] Regional −25%, complex 1.3×, pro-bono 0 BYN and the terms (fixed estimate, month of edits, all access, no subscriptions) are explained in copy.
- [x] Price and duration match the pure function for every scale, service, add-on and care combination.
- [x] Keyboard-only users can switch options and reach `/contact`; result is announced via `aria-live`.
- [x] Reset returns the initial state; unit tests cover scaling, multipliers, unscaled care, default fallback and unknown ids.
- [x] Result plate contrast passes axe in Daylight and Night themes; layout is readable at 360 px.
- [x] `pnpm check` and `pnpm build` pass.

## Out of scope

- Binding offers, grant screening formulas, taxes or contracts.
- Independent regional price tables separate from the base list and the `−25%` rule.
