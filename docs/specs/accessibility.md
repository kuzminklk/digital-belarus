# Accessibility

Status: implemented (v4, 2026-12-23)
Owner: Lead / frontend
Related: [home](landing-page.md) | [site structure](site-structure.md) | [design brief](../design/brief.md)

## Problem

The site must be usable by keyboard users, screen-reader users and people who prefer reduced motion, without compromising the art direction. The v4 reset removed case dialogs and added a theme switch with visible text, so the accessibility contract must follow the real UI.

## Behaviour

1. A skip link is the first focusable element on every page.
2. Each page has exactly one `h1`; sections use `h2`, cards use `h3`. PageHero contains the h1; hubs do not repeat it.
3. `<html lang>` matches the locale; title and meta description are localized.
4. Interactive elements are native: links, buttons, inputs, selects, `<details>`. Case cards are links to case pages; there is no dialog.
5. Focus-visible outlines are never removed; colours meet WCAG AA (4.5:1 body, 3:1 large text/controls) in both Night and Daylight themes.
6. The mobile menu closes with Escape, returns focus to its toggle, traps focus while open and locks background scroll. FAQ uses native `<details>`.
7. The theme switcher's accessible name includes its visible text (e.g. visible “Light”, name “Light — Switch to dark theme”); `aria-pressed` reflects the active theme. `title` names the action.
8. The calculator result is announced via `aria-live="polite"`; the result plate is an ink surface in both themes so its text/contrast stays AA. Form errors use `aria-invalid`, `aria-describedby` and `role="alert"`.
9. Decorative SVG and generated pixel-type masks used for paint are `aria-hidden`; every heading keeps a real `.sr-only` text copy. The grain overlay and ornament rules are hidden from assistive tech.
10. `prefers-reduced-motion: reduce` disables all non-essential animation: reveals, grain drift, scroll cue and opacity breathing.
11. Back-to-top targets a real top anchor, not the fixed header, so it works with the keyboard and screen readers.
12. Text remains readable at 200% zoom and with system fonts substituted.

## Acceptance criteria

- [x] Keyboard-only pass: skip link, header, theme switch, mobile menu, FAQ, calculator, form, back-to-top, case links.
- [x] Screen-reader landmarks: header, nav, main, footer, labelled sections; one h1 per page.
- [x] Axe core WCAG 2.1 AA: 0 violations on all 32 Russian routes and 20 sampled BE/EN routes.
- [x] Lighthouse Accessibility 100 on the home page (local and production).
- [x] Theme switcher and calculator result pass axe in both themes.
- [x] Reduced-motion screenshot has no missing content.

## Out of scope

- WCAG AAA.
- A dedicated high-contrast or system-contrast theme.

## Verification

Manual keyboard walkthrough, axe-core, Lighthouse, reduced-motion emulation, zoom test; see [QA 2026-12-23](../qa/2026-12-23-home-reset.md).
