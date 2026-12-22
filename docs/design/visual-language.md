# Visual language

Status: implemented (v4 — "Observatory, Edited": Night & Daylight + yellow spice)
Owner: designer
Related: [brief](brief.md) | [positioning](positioning.md) | [ornament](ornament.md) | [typography](typography.md) | [image credits](image-credits.md) | [tokens](../../src/styles/tokens.css) | [ADR 0010](../decisions/0010-daylight-theme-yellow-accent-and-mission.md) | [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md)

> A warm observatory in two modes — night ink and daylight paper — seasoned with one sharp yellow spice.

V4 keeps the v3 observatory identity — Near-black ink, archival paper, pixel-serif masks, Handjet, 1-bit observatory plates, 16-colour project covers and one yellow spice — and edits the page structure down. The home is five parts; hubs hold depth; case dialogs, filters and decorative page kickers are gone; portfolio items carry one honest demo label. The brief lives in [brief.md](brief.md), the reasoning in [ADR 0013](../decisions/0013-honest-demo-portfolio-and-founder-led-positioning.md) and [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md).

## Principles

1. **Ink, paper, and one yellow spice.** Warm near-black ink `#12100d`, archival paper tones (`#f5efe2` / `#ebe2d1` / `#e6dcc8`), and solar yellow (`#f0c419`, paired with `#7a5600` burnished ochre for text/indices on light surfaces). There is no red, green, blue or multi-hue gradient anywhere.
2. **Night and Daylight modes.** Sections alternate primary surface (`--bg`) and paper alternation (`--bg-alt` via `.on-paper`). In Night mode, primary sections are ink `#12100d` and `.on-paper` sections are `#ebe2d1`. In Daylight mode, primary sections are warm archival paper `#f5efe2` and `.on-paper` sections step to `#e6dcc8`.
3. **Pixel art is the craft.** The display face is a pixel-serif mask, the UI and body face is Handjet (a pixel mono), the mark is a pixel stamp, the imagery is dithered to visible square pixels. Nothing is smooth-bezelled or glossy.
4. **Archival, not sci-fi.** Celestial engravings, orbit labels, coordinates, figure numbers and hairline rules give the instrument feeling. No glow, no neon, no "space" clip-art.
5. **Restraint.** Yellow is a spice, not a coat of paint — reserved for the reading progress bar, status dot, active focus/checkbox marks, primary hover stamps, section indices, pro-bono callout borders and demo-badge outlines.
6. **Fewer parts, stronger parts.** V4 removes duplicated sections and decorative labels rather than adding more. Images, typography and empty space do the compositional work; every home part must justify its job in [brief.md](brief.md).

## Palette

The palette lives in [`src/styles/tokens.css`](../../src/styles/tokens.css) and maps raw ink/paper constants plus solar yellow (`#f0c419`) / burnished ochre (`#7a5600`) onto semantic surface tokens (`--bg`, `--bg-raised`, `--bg-alt`, `--fg`, `--fg-strong`, `--fg-dim`, `--muted`, `--muted-strong`, `--accent`, `--accent-text`, `--accent-ink`).

| Token           | Night (`:root`) | Daylight (`[data-theme='light']`) | Role                                                          |
| --------------- | --------------- | --------------------------------- | ------------------------------------------------------------- |
| `--bg`          | `#12100d`       | `#f5efe2`                         | primary page surface                                          |
| `--bg-raised`   | `#171410`       | `#ebe2d1`                         | raised panel surface                                          |
| `--bg-alt`      | `#ebe2d1`       | `#e6dcc8`                         | `.on-paper` alternating surface & light footer                |
| `--fg`          | `#ebe2d1`       | `#12100d`                         | primary text                                                  |
| `--fg-strong`   | `#f7f0e0`       | `#0a0806`                         | emphasis                                                      |
| `--fg-dim`      | `#cfc3ae`       | `#3d3529`                         | secondary copy                                                |
| `--muted`       | `#9d907b`       | `#635848`                         | metadata, labels                                              |
| `--accent`      | `#f0c419`       | `#f0c419`                         | yellow spice fills (hover stamps, progress rail, social pill) |
| `--accent-ink`  | `#12100d`       | `#12100d`                         | ink text on `--accent` fill (11.6:1 contrast)                 |
| `--accent-text` | `#f0c419`       | `#7a5600`                         | yellow/ochre text & indices (≥ 5.1:1 WCAG AA everywhere)      |

### Forbidden

- Any additional accent hue (no red, green, blue or multi-colour gradients).
- Raw `#f0c419` text on light/cream backgrounds (use `--accent-text`).
- Glow, coloured shadows, glass blur or rounded cards.

## Typography

- **Display:** pixel-serif masks. Cormorant Garamond is rasterised very small,
  thresholded to hard pixels and upscaled — served as PNG masks via the
  `PixelType` component and `public/type/{locale}/`. It is the only "serif", and
  it is always pixel-hard.
- **UI / body / labels:** **Handjet**, a variable pixel mono, vendored as woff2
  and preloaded (`cyrillic` + `latin`). It replaces the whole v1 sans/mono stack:
  `--font-pixel`, `--font-sans`, `--font-display` and `--font-mono` all resolve
  to it.
- **Instrument labels:** uppercase Handjet, tracked 0.08–0.14em; coordinates and
  indices are always numerals + Latin.

Full construction, licences, subsets, mask pipeline and scale:
[typography.md](typography.md).

## Layout and grid

- **Container:** `--container: 1480px`, narrow `1080px` for prose.
- **Grid:** 12-column mental grid, implemented with proportional
  `minmax(0, …)` grid tracks. Recurring splits: hero copy/visual, split section
  mastheads, 2-up home work grid, 3-up case gallery, price list + context aside,
  portrait + founder copy.
- **Rhythm:** `--section-y: clamp(5rem, 9.5vw, 10rem)`, `--gutter:
clamp(1.25rem, 3.6vw, 4rem)`, header `4.5rem`.
- **Breakpoints:** content-driven at **1120**, **1080**, **1000**, **900**,
  **760/640**, **560** and **420** px. Reuse the existing set; do not add one-off
  media queries.
- **Section surfaces:** alternate primary and `.on-paper`. Home: Hero (primary)
  → Work (paper) → Prices (primary) → Founder (paper) → CTA (primary). `/about`:
  PageHero → Approach (paper) → Mission (primary) → Studio (paper) → Why
  (primary) → CtaBand (paper). `/pricing` runs paper after the hero and closes
  with a primary CTA. The `.on-paper` wrapper flips component primitives and
  grain opacity; text colour switches to ink automatically.
- **Page grammar (v4):** hub and detail pages open with `PageHero` — breadcrumb,
  one large pixel-serif h1, intro and optional aside; **no kicker**. Hubs start
  their content straight after PageHero (`section--flush-top`) and carry no
  repeated section heading. Detail pages add a full-bleed cover/story or an
  included/price aside. Card grids are links to detail pages: no dialog, no
  filter bar. Section numbers appear only on home (01–03), `/about` (01–04) and
  Process on `/services` (01).
- **Bleed:** the lunar band, atlas engraving, portrait and case covers are
  full-bleed or full-column images; rules and pixel masks may bleed past the
  container. Everything else sits on the grid.
- **Edges:** radius 0. Borders are 1 px hairlines. Corner ticks are allowed only
  as instrument details (hero band, portrait), never as rounded cards.

## Surfaces and texture

1. **Two surfaces.** Ink sections and paper sections, nothing in between. Use
   `--ink-900/--ink-850` only as slight depth steps within an ink section, and
   `--paper-warm` within a cream section.
2. **Hairlines.** Structure is drawn with 1 px rules and 1 px borders, never
   with shadows or cards. Rules divide rows and sections; they can be dotted,
   dashed or a thin embroidered Rushnyk rule.
3. **Grain.** The fixed film-grain overlay is retained at a very low opacity
   (0.02 on cream); it keeps large flat fields from looking like flat UI and
   echoes the print texture. It is disabled under reduced motion.
4. **No elevation.** `--shadow-panel` exists for one-off deep overlays only.
   There is no card shadow, glow or blur over content.
5. **Texture is imagery.** The main visual texture is the 1-bit dither inside
   observatory plates and the 16-colour pixel-art covers, not CSS noise.

## Imagery

Imagery is the identity and, in v4, the main event. There are two deliberately different pipelines.

- **Observatory plates (1-bit):** grayscale → autocontrast → contrast stretch → low pixel grid → optional blur → Floyd–Steinberg dither with target ink coverage → ink/cream palette → nearest-neighbour upscale. Files: `hero-lunar*`, `atlas*`, `portrait*` (the portrait is spiced with solar yellow and ochre). Sources and licences in [image-credits.md](image-credits.md).
- **Project covers (16-colour pixel art):** source photo/graphic → 240×180 adaptive 16-colour palette → ordered 4×4 Bayer offset → nearest-neighbour ×5 = 1200×900. Thirteen covers, one per case slug, including the v4 additions `case-tavkor-plus.png`, `case-mell.png`, `case-brows.png` built from the demo projects' own materials. Generated by `save_pixel_case` in `scripts/generate-pixel-images.py`; crop/source notes in the credits.
- **Treatments:** cream-on-ink lunar plate (high ink coverage); ink-on-cream atlas engraving; yellow-spiced portrait on paper; 16-colour covers as the only multi-colour surfaces — they supply the colour event, so UI does not compete.
- **Rules:** no stock photos, no smooth colour/grayscale photography, no gradients or glow. Scale pixel art by integer factors only; keep dithers crisp. Do not place small body text directly on busy imagery; use a solid field or mask gradient. A page gets one lead image at most; every other image must have a job (project, person, place). Covers are never used as decorative section backgrounds.
- **Alt text:** the hero plate and project covers are decorative (`alt=""`) because adjacent headings/links name the thing; the founder portrait is informative with localized `alt`. The atlas is decorative texture.

## Components

Shared primitives in [`src/styles/components.css`](../../src/styles/components.css)
with `.on-paper` variants; brand components in `src/components/brand`.

| Component                        | Definition                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Pixel mark (`PixelMark`)         | cream stamp + ink pixel eight-point star; `tone="mono"` for currentColor-only use                             |
| Rushnyk rule (`Rushnyk`)         | thin two-tone embroidered rule, `currentColor`; variants `border` / `divider` / `wave`                        |
| Pixel display type (`PixelType`) | generated pixel-serif masks, one asset per locale + real text for assistive tech                              |
| Buttons                          | cream fill + ink text on ink sections; ink fill + cream text on cream via `.on-paper`; 1 px borders, radius 0 |
| Ghost buttons                    | 1 px `--line-strong` border; hover inverts to a filled stamp                                                  |
| Text link                        | Handjet uppercase with a 1 px underline that draws on hover/focus                                             |
| Tag / chip                       | uppercase Handjet, `--muted`, hairline optional                                                               |
| Panel                            | 1 px hairline on the local surface; no shadow, corner ticks only when it reads as an instrument               |
| Status dot                       | single paper/ink dot; no colour, no glow                                                                      |
| Hero band                        | full-bleed lunar dither with two HUD read-outs (BY · 2026, Minsk coordinates), figure caption and scroll cue  |
| Home selected work (`HomeWork`)  | 2-up large 16-colour covers with demo badge, category/year, name, summary, metric and open-case link          |
| Home key prices (`HomePrices`)   | shared `PriceList` of five key services + regional `−25%` / social `0 BYN` context cards, terms and CTAs      |
| Home founder (`HomeFounder`)     | yellow-spiced portrait + name/role; mission and vision statements; bio; studio facts; link to `/about`        |
| PageHero                         | breadcrumb, mask h1, intro and optional aside; no kicker; hub pages start content flush after it              |
| Case gallery (`Cases`)           | 3-up linked project cards with demo badge, category/year, metric and open-case cue; no dialogs, no filters    |
| Price list (`PriceList`)         | shared base-Minsk price rows: index, service, term, price, arrow; used on home (5) and `/pricing` (10)        |
| Theme switcher                   | header/panel toggle with pixel sun/moon glyph, visible state label and action in the accessible name          |
| OG image / favicon / app icons   | generated from the same pixels and palette as the page                                                        |

## Motion

Slow and minimal, with the feel of an instrument settling. Titles and images may
reveal; pixels may twinkle; nothing bounces or glows.

| Motion               | Value                            | Where                       |
| -------------------- | -------------------------------- | --------------------------- |
| Reveal               | 800 ms, `--ease-out`, 18 px lift | sections and cards, once    |
| Colour/ink inversion | `--dur` 420 ms                   | buttons, links, ghost fills |
| Underline draw       | `--dur` 420 ms                   | `.link-underline`           |
| Arrow nudge          | `--dur` 420 ms                   | buttons                     |
| Rushnyk breathe      | 9 s opacity                      | optional rule `animated`    |
| Grain shift          | 8 s, `steps(6)`                  | fixed grain overlay         |

Rules: animate only `opacity`/`transform`; never animate colour, blur,
background images or layout. `prefers-reduced-motion: reduce` freezes every
non-essential animation and shows revealed content immediately. No cursor
hijacking, no parallax on text.

## Responsive behaviour

- The hero stacks copy and lunar band; the band keeps full bleed and crops via
  `object-fit: cover`.
- Cream sections and ink sections keep their surface identity on mobile; hairlines
  remain 1 px.
- 3-up grids collapse to 2-up and then 1-up; the case gallery becomes one column;
  the split masthead stacks.
- Pixel-serif masks scale as images; keep aspect ratio and max-width. Never let a
  mask shrink below its block size, or the serif becomes unreadable.
- Nothing essential may be hidden on mobile; only secondary read-outs and
  decorative labels may be dropped.

## Accessibility

- Contrast: all ink/paper text pairs pass AA (see table); never rely on alpha
  alone for essential text.
- Use `.sr-only` real text next to every pixel-type mask; masks are
  `aria-hidden`, the real heading text is in the accessibility tree.
- Decorative images get `alt=""`; informative images get localized alt text.
- Focus-visible is a 1 px `currentColor` outline with 4 px offset; never remove
  it.
- Reduced-motion and 200 % zoom are first-class test states; dithered images must
  not be used as text backgrounds.
- Images with attribution requirements must be credited (see
  [image-credits.md](image-credits.md)); CC BY-SA 4.0 also applies to the
  adapted dithered derivative.

## Do / Don't

**Do**

- Start from the two tokens; use `.on-paper` when moving from ink to cream.
- Use the pixel mark, the thin Rushnyk rule, Handjet and dithered imagery as one
  vocabulary.
- Give hero and section titles the pixel-serif treatment; keep body copy Handjet.
- Keep rules thin, corners sharp and empty space generous.
- Regenerate assets through the scripts, never hand-edit them.

**Don't**

- Don't introduce a third colour, not even a "muted blue-grey".
- Don't use gradients, glows, coloured shadows, rounded corners or glass.
- Don't combine the pixel mark with a smooth serif wordmark rendering; the
  wordmark is a pixel-type mask.
- Don't place a photograph in full colour or smooth grayscale; observatory
  imagery is 1-bit and project covers are 16-colour pixel art.
- Don't stretch, blur or resample a dither.
- Don't use stock images that are not in the credit table.

## Source of truth and regeneration

| Concern                         | File                                                                 |
| ------------------------------- | -------------------------------------------------------------------- |
| Colour, type, spacing, motion   | [`src/styles/tokens.css`](../../src/styles/tokens.css)               |
| Reset, utilities, grain, reveal | [`src/styles/base.css`](../../src/styles/base.css)                   |
| Shared interface primitives     | [`src/styles/components.css`](../../src/styles/components.css)       |
| Web fonts                       | [`src/styles/fonts.css`](../../src/styles/fonts.css), `public/fonts` |
| Brand components                | [`src/components/brand`](../../src/components/brand)                 |
| Pixel display type              | `scripts/generate-pixel-type.py`, `src/content/pixel-type.json`      |
| Dithered imagery                | `scripts/generate-pixel-images.py`, `public/pixel`                   |
| Mark / favicon / app icons      | `scripts/generate-brand-assets.py`                                   |
| OG images                       | `scripts/generate-og.py`, `public/og`                                |
| Licences and credits            | [image-credits.md](image-credits.md)                                 |

The v1 constellation map, 16 × 16 icon set and ornament field are retired from
the page; do not reintroduce v1 glow/accent ornament. The v4 reset also retires
case dialogs, kind filters, PageHero kickers, inherited section indices and the
embedded home/pricing calculator. Their unused style/asset files may remain for
reference until a cleanup task removes them.
