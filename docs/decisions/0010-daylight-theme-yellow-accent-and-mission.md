# 0010 — Daylight theme, yellow spice accent, mission and social portfolio (v3)

Status: accepted  
Date: 2026-12-07  
Supersedes: the dark-only and strict-no-accent parts of [0008](0008-warm-two-tone-pixel-serif-redesign.md)

## Context

V2 established a cohesive warm observatory identity in `#12100d` ink and `#ebe2d1` cream, but it had two limitations as the studio matured:

1. **Tone and positioning.** The site read purely as a commercial B2B agency, without expressing the studio's broader mission (bringing modern technology to Belarus), vision (using software and AI to bring order, efficiency and practical help to people), multidisciplinary vibe (computer science and AI alongside mathematics, music, art, photography, retro craft, history and social engagement), or openness to non-commercial pro-bono / interest-driven work.
2. **Visual range.** Visitors had no daylight mode, and the palette lacked a restrained focal accent to signal interactive states, status indicators and social-project tags. Meanwhile, four newly built studio projects (`tourist-volkovysk`, `happy-people`, `day-night`, `reforma`) needed to enter the portfolio.

## Decision

Upgrade the site to **v3** while preserving the pixel-serif display masks, Handjet pixel mono, 1-bit dithered imagery and hairline editorial layout:

- **Dual theme (`dark` + `light`).** Semantic surface tokens (`--bg`, `--bg-raised`, `--bg-alt`, `--fg`, `--fg-strong`, `--fg-dim`, `--muted`, `--muted-strong`) drive both the Night Observatory (`#12100d` / `#ebe2d1`) and Daylight Observatory (`#f5efe2` / `#e6dcc8` / `#12100d`) modes via `data-theme="dark|light"` on `<html>`.
- **Zero-flash switcher.** An inline `<head>` script resolves `localStorage['db-theme']` or `prefers-color-scheme: light` before first paint, and `ThemeSwitcher` updates the theme using `useSyncExternalStore` without cookies or server state.
- **Yellow spice accent.** One restrained yellow accent: solar yellow `#f0c419` (used for filled primary hover stamps, progress rail, status dots, active checkboxes, social badges paired with `#12100d` ink) and burnished ochre `#7a5600` (`--accent-text` on light/cream surfaces so text contrast remains ≥ 5.1:1 WCAG AA everywhere).
- **Mission, vision, vibe & pro bono.** Add a dedicated `Mission` section on Home and `/about`, enrich `Studio` with the founder's multidisciplinary background, add a 10th FAQ on non-commercial work, and add social/pro-bono options in the contact form.
- **Eight portfolio cases.** Expand `CASE_SLUGS` to 8 (`tourist-volkovysk`, `happy-people`, `day-night`, `reforma`, `yasna`, `central-park`, `spadchyna`, `prabot`), introduce the `'social'` case kind and kind filter bar in `CaseGallery`, and generate 1-bit dithered covers for all four new projects.

## Consequences

- Both Night and Daylight themes maintain WCAG AA contrast across every section, form control, dialog and `.on-paper` alternating band.
- Yellow stays "like a spice" — never used for body backgrounds or multi-hue gradients — preserving the archival observatory feel.
- Existing 1-bit dithered images (`portrait.png`, `atlas.png`, case covers) keep explicit `--raw-paper` / `--plate-bg` frames so their baked `#12100d` / `#ebe2d1` pixels always sit cleanly in either theme.
- Expanding `CASE_SLUGS` increases statically pre-rendered routes from 57 to 69 (23 paths × 3 locales).

## Alternatives considered

- **Separate CSS theme stylesheets:** rejected in favour of semantic custom properties on `:root` and `[data-theme='light']`, avoiding duplicate component rules.
- **Raw `#f0c419` text on daylight cream:** rejected because yellow text on `#f5efe2` fails WCAG AA contrast; pairing `#f0c419` fills (`#12100d` ink) with `#7a5600` ochre text/indices solves contrast cleanly.
- **Replacing the 4 existing cases instead of expanding to 8:** rejected because the earlier live works (`yasna`, `central-park`) and concepts (`spadchyna`, `prabot`) remain valuable demonstrations alongside the new Volkovysk projects; a compact kind filter keeps the 8-card grid scannable.
