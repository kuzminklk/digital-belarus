# Site structure

Status: implemented (v4, 2026-12-23)
Owner: Lead
Related: [home](landing-page.md) | [pricing](pricing-calculator.md) | [accessibility](accessibility.md) | [ADR 0009](../decisions/0009-multi-page-static-routes.md) | [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md)

## Goal

Keep every route statically generated across three locales while giving each page a clear job: the home shows the studio, the hubs hold depth, and case pages hold the full project story. Every portfolio item is honestly labelled as a demo.

## Routes

| Route                       | Contents                                                                                                                                           |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/{locale}`                 | Home: Hero → 01 Selected work (4 demos) → 02 Key prices → 03 Founder & studio → CTA                                                                |
| `/{locale}/services`        | PageHero + 10-service list + Process (`01`) + CtaBand                                                                                              |
| `/{locale}/services/[slug]` | Service detail: PageHero (price/term/tags/CTA) → what is included + aside → related services → CtaBand                                             |
| `/{locale}/cases`           | PageHero + 13-project demo gallery (no filters, no dialogs) + demo note + CtaBand                                                                  |
| `/{locale}/cases/[slug]`    | Case page: PageHero (demo tag, category, year, metric, open-demo button) → cover → challenge/solution/result + stack/demo note → related → CtaBand |
| `/{locale}/pricing`         | PageHero + regional/standard/pro-bono contexts + 10-row base Minsk price list + calculator link + CtaBand                                          |
| `/{locale}/calculator`      | PageHero + standalone calculator + CtaBand                                                                                                         |
| `/{locale}/about`           | PageHero + Approach (`01`) + Mission/vision/taste (`02`) + Studio/founder (`03`) + Why direct (`04`) + CtaBand                                     |
| `/{locale}/faq`             | PageHero + FAQ accordion + CtaBand                                                                                                                 |
| `/{locale}/contact`         | PageHero + channels and brief form                                                                                                                 |
| `/{locale}/privacy`         | Privacy policy                                                                                                                                     |

**Service slugs (10):** `websites`, `commerce`, `bots`, `ai`, `automation`, `web-apps`, `redesign`, `local-seo`, `design`, `analytics`.

**Case slugs (13, curated order in `CASE_SLUGS`):** `tavkor-plus`, `rubens`, `mell`, `brows`, `reforma`, `day-night`, `accounting-volkovysk`, `central-park`, `happy-people`, `tourist-volkovysk`, `yasna`, `spadchyna`, `prabot`. Ten come from the internal projects database; Yasna, Spadchyna and PraBot are additional studio demos. Eleven have a public demo link; `spadchyna` and `prabot` have an empty `liveUrl` and render no open-demo button.

## Behaviour

1. Header navigation has five links (`/services`, `/cases`, `/pricing`, `/about`, `/faq`) plus the Contact CTA; there is no `/#process` anchor. The active item is underlined for the current hub and its detail descendants.
2. Every page has one h1: a pixel-serif `PageHero` title. PageHero has no kicker; breadcrumb, title, intro and optional aside only. Hub content sections do not repeat a section heading.
3. Section numbering appears only on home (`01`–`03`), `/about` (`01`–`04`) and Process on `/services` (`01`); list rows number themselves.
4. Detail routes are generated at build time from `SERVICE_SLUGS` / `CASE_SLUGS` (`generateStaticParams`, `dynamicParams = false`); unknown slugs return the localized 404.
5. Case items are matched by `slug` in all locales; `CASE_SLUGS` sets display order via `caseRank()`; `FEATURED_CASE_SLUGS` sets the home four.
6. `/cases` uses plain links to `/cases/{slug}` — no client-side filters or dialogs. Case cards on the home and hub are keyboard-native links.
7. `/pricing` no longer embeds the calculator; it shows the contexts, the base price list and a button to `/calculator`. The calculator is only on `/calculator`.
8. `/services` lists base Minsk prices; the regional −25% is explained on `/pricing`, `/services` and every service detail aside.
9. All routes have locale-specific metadata, canonical URLs, hreflang alternates and sitemap entries: 32 paths × 3 locales = **96 URLs**.
10. Back-to-top uses a layout `#top` sentinel (not the fixed header); theme, locale and mobile menu state are preserved across pages.
11. `/credits` renders the structured record in `src/content/credits.ts`: CC BY-SA cards (work, author, source, licence, changes, adaptation licence), public-domain/CC0, demo-project, studio, typeface and code records. The footer links to it and keeps only the CC BY-SA credit summary.

## Acceptance

- [x] All 99 URLs return 200 for ru/be/en with the correct `lang`, title, canonical, hreflang and one h1.
- [x] Unknown service/case slugs return 404 with the localized not-found page.
- [x] Sitemap lists all 33 paths in all three locales.
- [x] Header/footer navigation and active states work from every page.
- [x] No horizontal overflow at 390 px or 1440 px on any route.
- [x] axe-core WCAG 2.1 AA: 0 violations on all 32 Russian routes and 20 sampled BE/EN routes.
- [x] Portfolio has 13 demo items; all cards carry the demo label; no dialogs; 11 live links and 2 concepts without links.
- [x] Home page duplicates none of the full hub sections; hub pages contain the complete content.
