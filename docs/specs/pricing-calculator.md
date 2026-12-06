# Pricing calculator

Status: implemented (v3.1, 2026-12-07)
Owner: frontend
Related: [landing page](landing-page.md) | [decision 0006](../decisions/0006-telegram-handoff-form.md) | [decision 0011](../decisions/0011-unified-pricing-and-expanded-toolkit.md) | [estimate tests](../../tests/estimate.test.ts)

## Problem

Split tier cards plus a separate calculator confused visitors, while Minsk-only studio rates overstated budgets for small regional businesses. Visitors need one honest, transparent BYN estimator tailored to both scope and geography.

## Behaviour

1. On Home and `/pricing`, `Pricing` embeds `CalculatorSheet` inside `#calculator` directly beneath the three location/scale context cards (`regional` `−25%`, `minsk` `1.0×`, `social` `0 BYN`). `/calculator` mounts the same `CalculatorSheet` standalone inside `PricingCalculator`.
2. Step 1 (`scales`): selects city and business size — `regional` (`0.75×`, Volkovysk and regional towns), `minsk` (`1.0×`, standard rate, initial default), or `growth` (`1.3×`, multi-system / custom APIs).
3. Step 2 (`types`): selects one of the 10 studio services aligned 1-to-1 with `SERVICE_SLUGS` (`websites`, `commerce`, `bots`, `ai`, `automation`, `web-apps`, `redesign`, `local-seo`, `design`, `analytics`); each row displays its BYN figure scaled live via `scalePrice()`.
4. Step 3 (`options`): toggles optional add-ons (`design`, `copy`, `lang`, `crm`, `seo`), also scaled by `multiplier`.
5. Step 4 (`supportOptions`): selects post-launch care (`included` 30-day warranty `0 BYN`, `ondemand` pay-as-you-go `0 BYN`, or `care` 3-month extended care `450 BYN`), left unscaled with no mandatory monthly subscription.
6. The dark observatory result panel (`aria-live="polite"`) updates immediately with total BYN, estimated days (`{days, plural, …}`), active rate badge, a reminder that 30 days of edits and full handover are included, and a link to `/contact`.
7. `scalePrice(basePrice, multiplier)` rounds scaled prices to the nearest 50 BYN (`1×` returns exact base price); `calculateEstimate(selection, catalog)` throws on unknown scale, type, or option ids.
8. "Reset" restores the default scale (`minsk`), first service (`websites`), no add-ons and `included` care.
9. All copy, prices and multipliers live in `pricing.calculator.*`; groups use `<fieldset>` / `<legend>` and native inputs with zero backend calls or storage.

## Acceptance criteria

- [x] Price and duration match the pure function for every scale, service, add-on and care combination.
- [x] `pricing.calculator.types` ids stay aligned 1-to-1 with `SERVICE_SLUGS` across `ru`, `be` and `en`.
- [x] Keyboard-only users can switch every radio/checkbox option and reach `/contact`.
- [x] Reset returns the initial state (`minsk`, `websites`, `[]`, `included`).
- [x] Unit tests cover `scalePrice`, regional/growth multipliers, unscaled care, default fallback, and unknown ids.
- [x] The layout is readable at 360 px and maintains WCAG AA contrast on both Night and Daylight themes.

## Out of scope

- Binding offers, pro-bono grant screening formulas, taxes or contracts.
- Automatically transmitting calculator selections to external endpoints.

## Verification

`pnpm check` (`tsc`, `eslint`, `check:i18n`, `vitest run`) and `pnpm build`.
