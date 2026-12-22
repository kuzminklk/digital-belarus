# QA — home reset, demo portfolio and editorial cleanup (23 December 2026)

Environment: production build (`pnpm build` + `next start`), headless Chrome (Playwright 1.65), axe-core 4.11, Lighthouse. Viewports 1440×1000 and 390×844 (DPR 2 for screenshots); reduced motion on for audits; Daylight and Night themes checked.

![Home — Daylight](screenshots/2026-12-23-home.jpg)

<div align="center">
  <img src="screenshots/2026-12-23-home-dark.jpg" width="260" alt="Home in Night theme" />
  <img src="screenshots/2026-12-23-home-mobile.jpg" width="260" alt="Home on a phone" />
  <img src="screenshots/2026-12-23-cases.jpg" width="260" alt="Demo portfolio gallery" />
</div>

## What changed

This release acts on the business research in the private `~/business/digital-belarus` workspace (Notion CRM snapshot 2026-12-22; competitor, pricing and legal research 2026-12-13/14), the sibling-project design reviews, and the owner's feedback that the home page repeated the hubs.

| Area              | Before                                                                                                                               | After                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Home page         | 11 sections on one scroll, 19,768 px tall at 1440 px                                                                                 | 5 parts: Hero → 01 Selected work → 02 Key prices → 03 Founder & studio → CTA; **6,892 px** tall (390 px: 8,263 px)                                                             |
| Portfolio         | 10 projects labelled live / social / concept, filters, native case dialogs                                                           | **13 demo projects** (10 from the internal projects database + Yasna, Spadchyna, PraBot); one honest "demo project" label; gallery links to case pages; no filters, no dialogs |
| New projects      | —                                                                                                                                    | **Tavkor Plus, Mell, Ох Брови** with new 16-colour pixel-art covers                                                                                                            |
| Demo honesty      | "Live commercial sites" framing, "Живой проект" in results                                                                           | Every project labelled demo; explanatory notes on home, `/cases` and case pages; 11 have live demo links, Spadchyna and PraBot are documented concepts without links           |
| Pricing           | Service cards showed regional prices while the calculator used Minsk prices; calculator embedded on home and `/pricing`              | Service cards and `/pricing` show **base Minsk prices**; regional −25% and pro-bono terms explained; 10-row base price list; calculator lives only on `/calculator`            |
| Navigation        | 6 links incl. a `/#process` anchor                                                                                                   | 5 links (Услуги, Проекты, Цены, Студия, Вопросы) + Contact CTA; no orphan anchor after the home reset                                                                          |
| Page chrome       | Every hub/detail page had a `SERVICES / 10`, `STUDIO / 08` etc. kicker; reused sections inherited arbitrary indices (01, 02, 08, 07) | No page kickers; only home (01–03), `/about` (01–04) and Process on `/services` (01) are numbered; hub pages start straight after PageHero                                     |
| Case interactions | Filter bar + dialog duplicating the case page                                                                                        | Cards link to full case pages; links are keyboard-native and JS-free                                                                                                           |
| Tone              | Studio "we", "team of developers and designers"                                                                                      | Founder-led first person / studio-neutral; no team, client or testimonial claims; Vision names the solo → LLC → business/government → own-products path                        |
| Theme and a11y    | Theme button's accessible name did not contain its visible label; calculator result plate inherited a transparent panel background   | Theme button name includes visible state; calculator result is always an ink plate; axe 0                                                                                      |

### Portfolio — 13 demo projects

| #   | Project                 | Slug                   | Live demo                         |
| --- | ----------------------- | ---------------------- | --------------------------------- |
| 01  | Тавкор Плюс             | `tavkor-plus`          | tavkor-plus.vercel.app            |
| 02  | Рубенс                  | `rubens`               | rubens-eight.vercel.app           |
| 03  | Mell                    | `mell`                 | mell-lounge.vercel.app            |
| 04  | Ох Брови                | `brows`                | oh-brovi.vercel.app               |
| 05  | Reforma                 | `reforma`              | reforma-salon.vercel.app          |
| 06  | День Ночь               | `day-night`            | day-night-nu.vercel.app           |
| 07  | Бухгалтерские услуги    | `accounting-volkovysk` | accounting-volkovysk.vercel.app   |
| 08  | Central Park            | `central-park`         | central-park-volkovysk.vercel.app |
| 09  | Счастливые люди         | `happy-people`         | happy-people-khaki.vercel.app     |
| 10  | Туристический Волковыск | `tourist-volkovysk`    | tourist-volkovysk.vercel.app      |
| 11  | Ясна                    | `yasna`                | fairy-tail.vercel.app             |
| 12  | Спадчына                | `spadchyna`            | concept, no public link           |
| 13  | ПраБот                  | `prabot`               | concept, no public link           |

The home shows the four strongest covers (Tavkor Plus, Rubens, Mell, Brows); the curated order and cover mapping live in `src/content/pages.ts`.

## Automated results

| Check                                             | Result                                                                           |
| ------------------------------------------------- | -------------------------------------------------------------------------------- |
| `pnpm check` (tsc, ESLint, i18n, Vitest)          | pass; 10/10 tests                                                                |
| `pnpm build`                                      | pass; 11 route groups, 32 paths × 3 locales = **96 static URLs**                 |
| HTTP status, all 96 URLs                          | 200                                                                              |
| Unknown slug `/ru/cases/unknown`                  | 404                                                                              |
| Sitemap                                           | 96 URLs with hreflang alternates                                                 |
| axe-core WCAG 2.1 A/AA — all 32 Russian routes    | **0 violations**                                                                 |
| axe-core — 20 sampled BE/EN hub and detail routes | **0 violations**                                                                 |
| Console / page errors                             | none                                                                             |
| Horizontal overflow at 390 px and 1440 px         | 0 on all inspected routes                                                        |
| Broken images                                     | none; new covers and all case/portrait assets 200                                |
| Back-to-top                                       | scrolls 2,495 → 0 on `/ru/pricing` (and home)                                    |
| Theme toggle                                      | light ↔ dark; labels and `aria-label` update; screenshots verified in both modes |
| Mobile menu                                       | full 844 px panel; 6 links + CTA; closes on Escape                               |
| Case cards / home cards                           | navigate to `/cases/{slug}`; no dialogs remain (`dialog` count 0)                |
| FAQ, calculator, contact form, language switch    | behave as before; calculator still pure client logic                             |
| Reduced motion                                    | static, readable, no missing content                                             |

Lighthouse on the local production build (`/ru`, desktop preset): Accessibility 100, Best Practices 100, SEO 92 (localhost canonical artefact), Performance 78 — FCP 1.1 s, LCP 1.4 s, CLS 0, TBT ~970 ms under a heavily loaded local run; production scores are recorded below.

## Fixes found during QA

1. **Back to top:** the footer link targeted `#top` on the fixed header, so the browser had nowhere to scroll. Added a real `.anchor-top` sentinel at the top of the layout and removed the duplicate id from the header; the link now returns to scrollY 0 on every page.
2. **ThemeSwitcher WCAG 2.5.3:** the button's `aria-label` ("Switch to dark theme") did not include its visible text ("Light"). The accessible name now reads `Light — Switch to dark theme`; axe passes in every locale.
3. **Calculator result contrast:** `.panel` (transparent) overrode the result plate background, leaving cream text on paper in Daylight mode. A more specific selector restores the ink plate; all calculator contrast violations are gone.
4. **Case wording:** three results still said "Живой проект" / "A live project"; changed to "Демо-проект" / "A demo project" and mirrored in BE/EN.

## Known limitations

- **Trust details remain genuinely open:** there is still no phone, e-mail, legal/УНП details or `.by` domain on the site. These must not be invented; they enter the site only when real. See [positioning](../design/positioning.md).
- **No paid cases or reviews yet.** Every portfolio item is a demo; the first commercial case and testimonial enter only after delivery and permission.
- **Two concepts have no public link** (Spadchyna, PraBot): they are labelled demos and have no "open demo" button.
- **Automated visual regression / CI Lighthouse** is still a to-do.
- The **Ох Брови** brand is written «Ох Брови» in Russian and Belarusian (proper name) and "Oh Brovi" in English; the sibling BE site uses the same proper name.
- Production performance is measured below; if TBT stays high, the next step is a bundle/third-party audit, not more visual simplification.

## Production verification

- Pushed to `main` (v4 code commit `f95b374`; Vercel Git integration) and verified at https://digital-belarus.vercel.app. The site was rebuilt and served automatically.
- **All 96 URLs return 200** on the production domain; sitemap contains 96 URLs; unknown `/ru/cases/unknown` returns 404.
- Live axe-core WCAG 2.1 AA: **0 violations** on 9 sampled routes (RU/BE/EN home, cases hub, Tavkor Plus, Brows, pricing, calculator, about); one h1, canonical and three hreflang alternates per page; no horizontal overflow; no console errors.
- Live functional pass: home height 6,892 px (BE 6,922, EN 6,880; mobile 8,279 px); back-to-top scrolls 5,892 → 0; home project card → `/ru/cases/tavkor-plus`; mobile menu opens at full 844 px; mobile overflow 0.
- **Lighthouse production (`/ru`, mobile preset): Performance 92, Accessibility 100, Best Practices 100, SEO 100** — FCP 2.1 s, LCP 2.1 s, TBT 250 ms, CLS 0, 424 KiB transfer. A first run under a loaded workstation reported 77 / TBT 1,130 ms; a repeat run on the same deployment gave 92 / 250 ms, so treat TBT as machine-load-sensitive rather than a page regression. The home now hydrates fewer islands than v3 (no calculator, no case dialog/filter).
- The deployed tip after the documentation commit is recorded in [docs/ops/vercel-deployment.md](../ops/vercel-deployment.md).
