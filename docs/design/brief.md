# Visual brief — «Цифровая Беларусь» v4 «Observatory, Edited»

Status: implemented and verified (v4, 2026-12-23); see [QA 2026-12-23](../qa/2026-12-23-home-reset.md).
Supersedes: the v2 brief (warm two-tone). Extends v3 (Night & Daylight observatory + yellow spice) into v4.
Related: [positioning](positioning.md) · [visual language](visual-language.md) · [typography](typography.md) · [ornament](ornament.md) · [image credits](image-credits.md) · [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md)

> This brief sets the v4 intent, page structure and restraint budget. Tokens, components, type construction and imagery implementation live in [visual-language.md](visual-language.md), which is the implementation source of truth.

## Idea

An archival observatory edited down to the instruments that matter: one large plate, one clear statement, one honest price, one person. The site is the studio's first demo — evidence that a founder-led practice has taste before it has clients. The observatory is not a costume; it is a grammar filled with our own material: pixel-serif masks, Handjet, the rushnyk mark, 16-colour pixel-art covers and the yellow-spiced portrait. References are adapted, never cloned.

## What v4 changes — and what it keeps

|         | v2 (warm two-tone)                                                                                            | v3 (Night & Daylight)                                                      | v4 "Observatory, Edited"                                                                                                                      |
| ------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Home    | Full one-scroll catalogue: approach, services, process, cases, pricing, calculator, why, studio, FAQ, contact | Added mission, unified pricing + calculator, 10 cases, filters and dialogs | Five parts: Hero → 01 Selected work → 02 Key prices → 03 Founder → CTA                                                                        |
| Depth   | Sections duplicated on home and hubs                                                                          | Same, plus case dialogs and kind filters                                   | Hubs hold depth; home links to them                                                                                                           |
| Cases   | 4 cases, dialog overlays                                                                                      | 8–10 cases, filter bar, dialog, "live/social/concept" kinds                | 13 demo projects (11 with live demo links + 2 documented concepts), one "demo project" label, gallery links to case pages, no filters/dialogs |
| Pricing | Tiers + calculator on home                                                                                    | Contexts + calculator embedded on home and `/pricing`                      | Shared price list; key prices on home; full list and logic on `/pricing`; calculator on `/calculator`                                         |
| Voice   | Studio "we", commercial-case framing                                                                          | Mission and pro bono added; "team" and proof risk remained                 | Founder-led, first person/studio-neutral, demos labelled honestly, Vision stated as Vision                                                    |
| Visual  | Warm ink/cream, pixel-serif, 1-bit plates, 1-bit covers                                                       | + Daylight, yellow spice, spiced portrait, 16-colour covers                | Same identity, edited: fewer labels and sections, no kickers or inherited indices, more empty space, images carry the page                    |

**Kept:** ink/paper observatory, Night and Daylight modes, pixel-serif display masks, Handjet, the «Цифровая Беларусь» brand, rushnyk mark, 1-bit lunar and atlas plates, yellow spice, 16-colour Bayer-dithered covers and the yellow-spiced portrait. v4 is an editorial and truth reset, not a new identity.

## Home narrative

Five parts, one message each. Surfaces alternate primary and `.on-paper` (primary is ink in Night mode and archival paper in Daylight); only three sections carry numbers: `01`, `02`, `03`.

| Part                | Surface | Job                                          | Contents                                                                                                                                                                                                                                                                                       |
| ------------------- | ------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero                | primary | Who, what, for whom, what next               | Eyebrow + status line, pixel-serif headline, one-paragraph statement, two CTAs (discuss / see work), full-bleed 1-bit lunar plate with coordinates and figure caption, scroll cue                                                                                                              |
| 01 Selected work    | paper   | Show taste with four real, openable projects | Four curated projects (Tavkor Plus, Rubens, Mell, Brows) with large 16-colour covers, a `demo project` badge, category, year, one-line summary and open-case link; a plain note that the portfolio is demo-only and that commercial work and reviews will appear as launched; link to `/cases` |
| 02 Key prices       | primary | Make the entry concrete                      | Dense price list of five key services (websites, bots, AI, automation, e-commerce) from the shared price list; regional `−25%` and pro bono/social context cards; terms note (fixed estimate, month of edits, access transfer, no subscriptions); links to `/pricing` and `/calculator`        |
| 03 Founder & studio | paper   | Put one accountable person behind the work   | Yellow-spiced portrait with name and role; mission label + statement; vision label + statement; short founder bio; studio facts; link to `/about`                                                                                                                                              |
| CTA                 | primary | Ask for the next step                        | One heading, one line, primary Contact CTA and Telegram link                                                                                                                                                                                                                                   |

Rules:

- No full services list, process, calculator, full pricing table, FAQ or contact form on the home page.
- No case dialog and no filter bar: every project opens its case page.
- No page kicker on the home; the hero's eyebrow/status line is the only meta line above the headline.
- The home is image-led: four large covers and one portrait carry as much weight as the copy.

## Page grammar

Every page is a short editorial sequence, not a catalogue. No PageHero carries a decorative kicker and the closing CtaBand has none; the home hero's eyebrow/status line and the privacy page's compact `LEGAL` label are the only small meta lines above titles.

| Page               | Structure                                                                                                                                      | Notes                                                                                                             |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Home               | Hero → 01 → 02 → 03 → CtaBand                                                                                                                  | Five parts; surfaces alternate primary/paper/primary/paper/primary                                                |
| `/services`        | PageHero → 10-service list → Process (`01`) → CtaBand                                                                                          | The only hub that keeps a numbered section; service rows are sequential                                           |
| `/services/[slug]` | PageHero (price, term, tags, CTA aside) → what is included + aside → related services → CtaBand                                                | One h1; the aside carries facts, not decoration                                                                   |
| `/cases`           | PageHero → 13-project gallery → note → CtaBand                                                                                                 | No filters, no dialogs; demo badge on every card; cards link to case pages; 2 concept demos have no live link     |
| `/cases/[slug]`    | PageHero (demo tag, category, year, metric, open-demo button) → full-bleed cover → challenge/solution/result + stack aside → related → CtaBand | Honest demo status; open-demo button only where a live build exists (11 of 13); concept demos show no broken link |
| `/pricing`         | PageHero → three context cards (regions `−25%`, Minsk `1.0×`, pro bono) → base Minsk price list → calculator link → CtaBand                    | No embedded calculator; link to `/calculator`                                                                     |
| `/calculator`      | PageHero → standalone calculator → CtaBand                                                                                                     | The only interactive estimator                                                                                    |
| `/about`           | PageHero → Approach (`01`) → Mission/vision/taste (`02`) → Studio/founder (`03`) → Why direct (`04`) → CtaBand                                 | Founder-led; Vision names the LLC → business/government → own products path                                       |
| `/faq`             | PageHero → FAQ accordion → CtaBand                                                                                                             | Native `<details>`, no extra chrome                                                                               |
| `/contact`         | PageHero → channels + brief form                                                                                                               | Closes on the form; brief remains a client-side Telegram handoff                                                  |
| `/privacy`         | Own legal article: back link, `LEGAL` label, title, intro, numbered sections, back link                                                        | Conventional legal "we" is acceptable here                                                                        |

Shell: the header carries five hubs (Services, Projects, Prices, Studio, FAQ), locale and theme switches, and a single Contact CTA. The footer keeps its existing colophon — brand, navigation, services, contacts, legal link and image credits. Locale routing, hreflang, canonical URLs and the localized 404 follow ADRs 0002 and 0009.

## Imagery

Images do the design work; decoration is cut back so they can.

- **Hero plate:** 1-bit ink/cream lunar dither (`hero-lunar*`), full-bleed with coordinates and a figure caption; decorative (`alt=""`), the headline carries the meaning.
- **Selected work:** 16-colour Bayer-dithered pixel-art covers (`case-*`, 240×180 grid → 1200×900), one per project, always in the same frame and ratio. New covers for Tavkor Plus, Mell and Brows follow the same pipeline; credits in [image-credits.md](image-credits.md).
- **Founder portrait:** 1-bit ink/cream engraving with the yellow-spiced jacket (`portrait*`), informative alt text; it ties the yellow spice to the person.
- **Atlas:** archival engravings remain texture/illustration on paper sections; they never sit behind small body text.
- **Rules:** no stock photography, no colour photos, no smooth grayscale, no gradients or glow, no stretching or non-integer scaling. A page gets one lead image at most; every other image must have a job (project, person, place).
- **Covers are the colour event.** Observatory surfaces stay ink/paper/one yellow; the 16-colour covers supply the variety — do not add UI colour to compete with them.

## Restraint and element budget

The budget is reviewable against the code, in the spirit of Mell's v3 reduction.

| Scope             | Budget                                                                                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home              | 5 parts; 3 numbered sections (`01`–`03`); 4 selected covers; 1 hero plate; 1 portrait; 0 dialogs, 0 filters, 0 calculator, 0 FAQ, 0 contact form, 0 full service/process/pricing tables                                        |
| Home height       | Target ≈6,000–8,000 px at a 1440 px viewport width, down from 19,768 px before the reset (baseline commit `cddeae9`); measured **6,892 px** in QA (mobile 8,263 px)                                                            |
| Numbered sections | Home `01`–`03`; `/about` `01`–`04`; Process `01` on `/services`. No inherited jump numbers elsewhere; lists (services, price rows) number themselves                                                                           |
| Any page          | One `h1`; one PageHero (breadcrumb, title, intro, optional aside); one closing CtaBand (except `/contact` and `/privacy`); no PageHero kicker; only the home eyebrow/status and the privacy `LEGAL` label are small meta lines |
| Per section       | One pixel-serif heading (`SectionHeading` or PageHero), one short intro, one main body or image, at most two links/controls of emphasis. Do not stack a list, a table, a form and a callout in one band                        |
| Labels            | Keep labels that carry information — breadcrumb, demo badge, category/year, price, term, status, coordinates. Remove instrument labels used as decoration                                                                      |
| Motion            | Existing reveal fades, underline draws, scroll cue and subtle hover only; respect `prefers-reduced-motion`; no new animated widgets                                                                                            |
| JS                | No new runtime libraries; home adds no client interactivity beyond the existing header/theme/locale shell and Reveal                                                                                                           |

If a section cannot be justified by one of the five home jobs or a hub's depth, it does not go on the page.

## Anti-goals

- No invented proof: no fake testimonials, client counts, logos, revenue, awards, "team" or commercial cases.
- No "live / social / concept" case taxonomy; every demo carries the same honest label.
- No page kickers, no arbitrary or inherited indices, no decorative instrument labels.
- No case dialogs, no case filters, no calculator on the home page, no duplicated hubs.
- No new visual identity: do not change the palette, type voices, mark, yellow spice or cover pipeline in v4.
- No stock photos, gradients, glows, soft shadows, rounded cards, smooth display serif or v1 constellation/red/green motifs.
- No reference cloning: NOCTRA and the siblings are grammars; the material must be ours.
- No present-tense claims about LLC, government work, own products, team or revenue.
- No "AI 2× faster" promises; sell the fixed estimate and handover.
- No CRM/CMS, external fonts, analytics, cookies or third-party requests.

## References

- **NOCTRA Observatory Website Design** — [Behance](https://www.behance.net/gallery/248063485/NOCTRA-Observatory-Website-Design-UXUI): the original editorial/observatory reference for typography, image-led plates and two-tone restraint. Adapted, not cloned.
- **Sibling reductions** — Mell v3 "Paper & Ink" (`web/mell/docs/decisions/0008-monochrome-paper-ink-v3.md`, sibling repo), Tavkor Plus "The Built Catalogue" and Brows' editorial one-pager: lessons in reduction, hard element budgets, adapted references and own material.
- **Business research (internal, dated 2026-12-13/14; Notion CRM snapshot 2026-12-22)** — audience priorities, competitor landscape, pricing logic, proof policy and the solo → LLC → government → products path. Internal only; see [positioning.md](positioning.md) and re-verify before public use.
- **Project decisions** — [0008](../decisions/0008-warm-two-tone-pixel-serif-redesign.md), [0010](../decisions/0010-daylight-theme-yellow-accent-and-mission.md), [0011](../decisions/0011-unified-pricing-and-expanded-toolkit.md), [0012](../decisions/0012-multicolor-pixel-cases-and-portfolio-expansion.md), [0013](../decisions/0013-honest-demo-portfolio-and-founder-led-positioning.md), [0014](../decisions/0014-home-reset-and-editorial-restraint.md).
- **Design system docs** — [visual-language.md](visual-language.md), [typography.md](typography.md), [ornament.md](ornament.md), [image-credits.md](image-credits.md).
