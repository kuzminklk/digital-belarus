# 0014 — Home reset and editorial restraint ("Observatory, Edited", v4)

Status: accepted  
Date: 2026-12-23  
Extends: [0008](0008-warm-two-tone-pixel-serif-redesign.md), [0009](0009-multi-page-static-routes.md), [0010](0010-daylight-theme-yellow-accent-and-mission.md), [0011](0011-unified-pricing-and-expanded-toolkit.md), [0012](0012-multicolor-pixel-cases-and-portfolio-expansion.md)  
Supersedes: the single-scroll home composition of [0008](0008-warm-two-tone-pixel-serif-redesign.md)/[0010](0010-daylight-theme-yellow-accent-and-mission.md)/[0011](0011-unified-pricing-and-expanded-toolkit.md) and the case dialog/filter interaction of [0010](0010-daylight-theme-yellow-accent-and-mission.md)/[0012](0012-multicolor-pixel-cases-and-portfolio-expansion.md)  
Relates to: [0013](0013-honest-demo-portfolio-and-founder-led-positioning.md) · [brief](../design/brief.md) · [positioning](../design/positioning.md)

## Context

- The home page had grown into a full catalogue: hero, approach, mission, services, process, cases with filters and dialogs, pricing + calculator, why, studio, FAQ and contact. Its measured height was ≈19,768 px at a 1440 px viewport width (pre-reset baseline, commit `cddeae9`).
- Almost every home section duplicated a hub: `/services`, `/cases`, `/pricing`, `/calculator`, `/about`, `/faq`, `/contact`. Copy, prices and statuses lived in two places, creating maintenance and i18n cost and a risk of drift between home and hubs.
- Case dialogs and kind filters duplicated case detail pages, carried extra JS, focus-management and accessibility surface, and maintained the live/social/concept taxonomy retired by [ADR 0013](0013-honest-demo-portfolio-and-founder-led-positioning.md). Filters were already decorative because every project is a demo.
- Page kickers (e.g. `SERVICES / 10`, `STUDIO / 08`), a CTA-band kicker (`NEXT OBSERVATION`) and inherited section numbers (04, 05, 06.1, 09, 10 with duplicates) used labels as decoration rather than information.
- Sibling reduction lessons (Mell v3, ADR 0008) showed that subtraction and an explicit element budget are the stronger editorial move; v4 also puts images back at the centre of the page.
- SEO: the home competed with hubs for service, case and price queries; those intents belong to the hubs and detail pages.

## Decision

Reset the home to a five-part narrative and let hubs hold depth; keep the observatory identity but edit it down ("Observatory, Edited", v4).

1. **Five-part home.** Hero → 01 Selected work → 02 Key prices → 03 Founder & studio → CTA. Selected work shows four curated projects (Tavkor Plus, Rubens, Mell, Brows) with large covers and demo badges. Key prices shows five key base Minsk services via the shared `PriceList`, the regional `−25%` and pro bono context cards, a terms note and links to `/pricing` and `/calculator`. Founder shows the portrait, mission, vision, bio and facts.
2. **Hubs hold depth.**
    - `/services`: 10 services + process.
    - `/cases`: 13 demo projects in a gallery that links to case pages; no filters, no dialogs.
    - `/pricing`: three context cards, the full base Minsk price list, calculator link and terms note; no embedded calculator.
    - `/calculator`: the only interactive estimator.
    - `/about`: Approach, Mission/vision/taste, Studio/founder, Why direct.
    - `/faq`, `/contact`, `/privacy` remain dedicated pages.
3. **Removals.** No case dialogs, no case filter bar, no page kicker in `PageHero`, no CtaBand kicker, and no inherited jump numbers. Numbered sections are deliberate: home `01`–`03`, `/about` `01`–`04`, and Process `01` on `/services`; the services and price lists number their own rows.
4. **Shared price list.** `PriceList` is the single component for base service prices; home passes a dense five-service subset, `/pricing` passes all ten. No calculator on home.
5. **Minimal navigation.** Header nav is five hubs (Services, Projects, Prices, Studio, FAQ), locale/theme switches and one Contact CTA; details that used to crowd the home are one click away.
6. **Visual restraint.** Keep ink/paper observatory, Night/Daylight modes, pixel-serif masks, Handjet, 16-colour covers and yellow spice; fewer sections and labels, more empty space, images lead. The visual brief is [brief.md](../design/brief.md); tokens and components remain in [visual-language.md](../design/visual-language.md).
7. **Target.** Home height ≈6,000–8,000 px at a 1440 px viewport width (from 19,768 px); the final measured figure is recorded by QA.

## Consequences

- The home becomes a short, image-led introduction: who, what, proof of taste, entry price, founder, contact. Depth moves to hubs and detail pages. Visitors who want full detail click through — an accepted trade-off.
- Home interaction surface shrinks: no dialog, no filter, no calculator, no FAQ accordion, no form. Fewer JS components, fewer focus-trap and keyboard cases, a faster mobile scan and better Core Web Vitals headroom.
- Copy and prices live once in the hubs and the shared `PriceList`; home key prices stay in sync through the shared component. Some catalogue keys become unused; the catalogue update decides whether to retire or keep them, and `check:i18n` keeps parity across locales.
- SEO intents split cleanly: home owns the brand and studio intent; `/services`, `/cases`, `/pricing` and detail pages own service, project and price queries. Home keeps crawlable links to every hub and featured case; sitemap, canonical and hreflang are unchanged. Long-tail text moves off the home page, which is accepted because hubs are better landing pages.
- The page becomes more editorial and can feel sparse to visitors expecting a conventional agency one-scroll; selected covers, the founder portrait and clear prices carry it. Design and QA review the fold, height and mobile rhythm.
- Reversibility: the reset lands in atomic commits (home sections, hub cleanup, removals, copy, docs). The last committed pre-reset baseline is `cddeae9` (2026-12-23); any block can be reverted with `git revert <sha>`, and dialogs/filters remain in history if ever needed.
- No visual identity change: palette, type, mark, yellow spice and imagery pipeline stay; image credits are updated for the three new covers.
- The demo-honesty and Vision rules ([ADR 0013](0013-honest-demo-portfolio-and-founder-led-positioning.md)) constrain every hub, not only the home.

## Alternatives considered

- **Keep the long home and trim a few sections** — rejected: still duplicates hubs and leaves the page heavy.
- **Keep calculator, FAQ and contact form on home** — rejected: deep tools and forms belong to dedicated pages; the home CTA routes to `/contact`.
- **Drop hubs and become a single-page site** — rejected: loses depth, direct URLs and SEO landing pages; the home would grow again.
- **Keep case dialogs** — rejected: detail pages are better for deep links, sharing and SEO, and dialogs duplicate interaction and accessibility surface.
- **Keep or replace the filters on `/cases`** — rejected now: all 13 projects are demos, so any kind filter is a false taxonomy. If commercial cases arrive, a truthful kind filter can return with a new ADR.
- **Keep page/CTA kickers and inherited indices as branding** — rejected: they were repeated decoration, not information; coordinates, figure captions and the three home numbers carry the instrument feeling.
- **Replace the observatory identity to answer the "copied" concern** — rejected: the identity is adapted and coherent; the problem was excess and claims, not origin.
- **Merge `/pricing` and `/calculator`** — rejected: a scannable price list and an interactive estimator serve different intents; keep both with clear cross-links.
- **Move content into a CMS** — rejected: catalogues in `messages/` remain the single source; no new runtime dependency or backend.

## Implementation map

- Home: `src/app/[locale]/page.tsx` → `Hero`, `HomeWork`, `HomePrices`, `HomeFounder`, `CtaBand`.
- Shared pricing: `src/components/sections/PriceList.tsx`; `Pricing.tsx` (contexts, full list, calculator link); `PricingCalculator.tsx` on `/calculator`.
- Hubs: `Cases.tsx` is a flat gallery with no filters or dialogs (`CaseGallery.tsx` removed); `Services.tsx`, `Process.tsx`, `Approach.tsx`, `Mission.tsx`, `Studio.tsx`, `Why.tsx`, `FAQ.tsx`, `Contact.tsx`.
- Shared shell: `PageHero.tsx` (no kicker), `CtaBand.tsx` (no kicker), `Header.tsx`, `Footer.tsx`.
- Data: `FEATURED_CASE_SLUGS`, `CASE_SLUGS`, `CASE_IMAGES` in `src/content/pages.ts`; nav in `src/lib/site.ts`.
- Design docs: [brief.md](../design/brief.md), [positioning.md](../design/positioning.md), [visual-language.md](../design/visual-language.md), [image-credits.md](../design/image-credits.md).

## Verification (2026-12-23)

- Desktop home height at 1440 px: **6,892 px** (mobile 390 px: 8,263 px), down from 19,768 px. The five-part structure holds.
- 96 static URLs (32 paths × 3 locales); axe 0 on all 32 Russian routes and 20 sampled BE/EN routes; all 96 URLs return 200.
- Back-to-top, theme accessible name and calculator-result contrast fixed and verified; detailed results in [QA 2026-12-23](../qa/2026-12-23-home-reset.md).
