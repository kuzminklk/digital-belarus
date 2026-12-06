# Visual language

Status: implemented (v3 — Night & Daylight observatory + yellow spice)
Owner: designer
Related: [design/visual-language.md](../design/visual-language.md) | [design/typography.md](../design/typography.md) | [design/ornament.md](../design/ornament.md) | [design/image-credits.md](../design/image-credits.md) | [decision 0008](../decisions/0008-warm-two-tone-pixel-serif-redesign.md) | [decision 0010](../decisions/0010-daylight-theme-yellow-accent-and-mission.md)

## Problem

The v2 warm two-tone palette gave the site an unmistakable archival identity, but lacked a daylight reading mode and a restrained focal accent for interactive states, indices and social project tags.

## Behaviour

1. **Two base inks plus one yellow spice.** Warm near-black `#12100d`, archival cream `#ebe2d1` / daylight paper `#f5efe2`, and one solar-yellow accent (`#f0c419`, with `#7a5600` ochre for text/indices on light surfaces). No red, green, blue, gradients or glow; imagery remains strictly two-tone.
2. **Night & Daylight themes.** Visitors can switch between dark (`data-theme="dark"`) and light (`data-theme="light"`) modes via `ThemeSwitcher` in the header or mobile menu; an inline `<head>` boot script reads `localStorage['db-theme']` or `prefers-color-scheme: light` before first paint.
3. **Printed alternating surfaces.** Sections alternate primary surface and `.on-paper` bands (`#ebe2d1` on dark, `#e6dcc8` on light). The featured pricing tier stays a dark observatory plate (`#12100d`) with a 2 px yellow top rule.
4. **Pixel-serif display.** Hero lines, section headings, page heroes, the privacy title and the footer wordmark are generated pixel-serif masks: Cormorant Garamond rasterised small, thresholded and nearest-neighbour upscaled. They inherit `currentColor` through CSS masks and always expose real `.sr-only` text to assistive tech.
5. **Handjet interface/body.** Navigation, labels, buttons, prices, paragraphs and technical read-outs use Handjet, a variable pixel mono with Cyrillic and Belarusian coverage. Uppercase for labels; sentence case for paragraphs.
6. **Dithered imagery.** Hero, portrait, 8 case covers and the archival atlas are 1-bit Floyd–Steinberg dithered and nearest-neighbour upscaled, so individual square pixels are visible. Sources and licences are documented.
7. **Editorial layout.** Hairline rules, numbered rows, generous empty space, full-bleed image bands, ink panels inside paper sections and crisp 0 px corners.
8. **Identity & motion.** Pixel mark stamp with eight-point rushnyk star, thin embroidered rushnyk rules, slow reveal fades and `prefers-reduced-motion` support.

## Acceptance criteria

- [x] Only the ink/paper palette and solar-yellow/ochre accent appear in UI; imagery stays two-tone.
- [x] Display headings are pixel-serif masks; body/UI is Handjet; no smooth display font is used.
- [x] Both dark and light themes preserve WCAG AA contrast across all sections, forms and dialogs.
- [x] Theme preference persists in `localStorage` without flash on reload and without cookies.
- [x] Pixel art stays crisp (masks are thresholded; imagery is nearest-neighbour).
- [x] Reduced motion yields a static readable page.

## Out of scope

- Multi-hue palettes, gradients, rounded cards or glassmorphism.
- Stock photography, 3D or illustration styles other than 1-bit pixel art.
