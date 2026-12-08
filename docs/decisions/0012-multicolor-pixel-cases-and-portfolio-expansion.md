# 0012 — 16-colour pixel-art case covers, yellow-spiced portrait and 10-case portfolio

Status: accepted  
Date: 2026-12-09  
Extends: [0008](0008-warm-two-tone-pixel-serif-redesign.md), [0010](0010-daylight-theme-yellow-accent-and-mission.md)

## Context

Following v3's introduction of the Daylight theme and restrained solar-yellow spice accent, three refinements became clear:

1. **Theme switcher clarity.** `ThemeSwitcher` displayed the target theme's icon (sun in dark mode, moon in light mode) next to the active theme's text label (`Dark` / `Light`), producing confusing pairs such as a sun beside `Dark`.
2. **Portfolio richness & pixel-art character.** Eight monochrome 1-bit case thumbnails looked uniform and hid the distinct visual identity of each live project (classical gallery art, sunlit interiors, yellow-and-black signboard systems). Meanwhile, the founder's own photograph featured a vivid golden-yellow jacket that disappeared in 1-bit monochrome.
3. **Fresh client work.** Two newly completed studio websites — **Rubens** (travel agency in Volkovysk) and **Accounting Consultation** (`accounting-volkovysk`) — were ready for the portfolio.

## Decision

Upgrade visual craft and expand the portfolio to 10 cases:

- **Active-state theme switcher.** Align `PixelThemeGlyph` with the visible label in `ThemeSwitcher`: night mode renders the crescent moon + `Dark` (`Тёмная` / `Цёмная`); daylight mode renders the sun + `Light` (`Светлая`). Screen-reader `aria-label` and tooltip `title` continue to announce the next action (`Switch to light/dark theme`).
- **16-colour Bayer pixel-art case covers.** Upgrade `scripts/generate-pixel-images.py` so every portfolio cover renders on a chunkier `240 × 180` grid (upscaled `×5` nearest-neighbour to `1200 × 900`) using an adaptive 16-colour median-cut palette with ordered 4×4 Bayer crosshatch dithering (and a 16-colour pixel UI redraw for `case-prabot.png`). Replace `filter: invert(1)` hover inversion in `Cases.module.css` with a crisp accent border and subtle zoom (disabled under `prefers-reduced-motion`). Keep `hero-lunar*` and `atlas*` as 1-bit ink/cream observatory plates.
- **Yellow-spiced founder portrait.** Render `portrait.png` (and `portrait-inverted.png`) as a 1-bit ink/cream engraving across the face, trees and sky while selectively extracting the founder's yellow jacket via HSV (`h ∈ [0.085, 0.145]`, `s ≥ 0.62`, `v ≥ 0.42`) and Bayer-dithering it onto a 4-tone `ink → ochre (#8a6008) → solar yellow (#f0c419) → cream` ramp.
- **Ten portfolio cases.** Prepend `rubens` and `accounting-volkovysk` to `CASE_SLUGS`, add full trilingual entries across `messages/{ru,be,en}.json`, regenerate `pixel-type` display masks, and update `cases/page.tsx` and `tests/pages.test.ts`.

## Consequences

- Each project card immediately conveys both its own real colour identity and an unmistakable retro pixel-art aesthetic while keeping PNG payloads compact (~9–33 KB per cover).
- The founder portrait ties the studio's yellow spice accent directly to Daniel's own jacket without any synthetic tinting over skin or background.
- Statically pre-rendered localised URLs increase from 81 to **87 URLs** (29 paths × 3 locales), producing 92 static pages total in `next build`.
