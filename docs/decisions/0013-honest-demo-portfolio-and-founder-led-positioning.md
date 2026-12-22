# 0013 — Honest demo portfolio and founder-led positioning

Status: accepted  
Date: 2026-12-23  
Supersedes: the portfolio labelling and case-kind taxonomy of [0010](0010-daylight-theme-yellow-accent-and-mission.md) and [0012](0012-multicolor-pixel-cases-and-portfolio-expansion.md); any team/"we" or commercial-case framing inherited from earlier briefs  
Extends: [0010](0010-daylight-theme-yellow-accent-and-mission.md), [0011](0011-unified-pricing-and-expanded-toolkit.md), [0012](0012-multicolor-pixel-cases-and-portfolio-expansion.md)  
Relates to: [0014](0014-home-reset-and-editorial-restraint.md) · [positioning](../design/positioning.md) · [brief](../design/brief.md)

## Context

- The studio is pre-revenue. The internal CRM snapshot of 2026-12-22 records 10 demo projects and no paid projects or reviews. Outreach has been concentrated in the Vawkavysk / Hrodna region. The business research (2026-12-13/14) puts the deficit in proof and trust, not in skills or price.
- Earlier versions presented the portfolio as cases with `live`, `social` and `concept` kinds and, in places, spoke as a team ("we", "team of developers and designers"). A visitor could reasonably read demos as commercial work, and the natural next question — "where are the reviews?" — had no answer.
- The owner asked for more honesty, solidity and taste, and for a credible path to an LLC that works with business and government and ships its own products and services. He also questioned whether the site idea and art direction were too derivative of another studio; the response is to keep the adapted observatory grammar ([ADR 0014](0014-home-reset-and-editorial-restraint.md)) while making the story ownable through the founder, the demos, the prices and the path.
- Market research (competitor research, 2026-12-13) shows studios publishing prices and proof, low-cost freelancers, constructors and AI builders. The opening is custom design + AI-assisted build + fixed estimate + fast launch + direct engineer + regional −25%, not larger claims.
- Legal research (Belarus, 2026-12-13) maps the path: NPD for the solo base, LLC when clients require an entity, VAT, tenders or hiring, government work only after an LLC with a track record and staff, own products later. The facts are dated and must be re-verified.
- The portfolio has grown to 13 projects: 10 from the Notion projects database (Tavkor Plus, Rubens, Accounting Volkovysk, Central Park, Tourist Volkovysk, Happy People, Day Night, Reforma, Mell, Brows / Oh Brovi) and 3 studio demos (Yasna, Spadchyna, PraBot). Tavkor Plus, Mell and Brows are new in v4; order is curated in `src/content/pages.ts`. Eleven demos link to live builds; Spadchyna and PraBot are documented concepts without a public link.

## Decision

Position «Цифровая Беларусь» as an honest, founder-led engineering studio and express the company path as Vision, not as a current claim.

1. **Honest demo portfolio.** All 13 projects are labelled "demo project" (`kind: "demo"`); none is a commercial case, client relationship or testimonial. The `live/social/concept` kind taxonomy and its filter are retired; "live" may only describe an openable demo build, never a client engagement. Eleven demos link to live builds; the two without a public link (Spadchyna, PraBot) are documented concepts and are never presented as openable. Commercial cases and reviews appear only after a paid project ships.
2. **No fake proof.** No invented testimonials, client counts, client logos, revenue, awards, years on market, team sizes, certifications or partner statuses. If a number cannot be verified, it is not published.
3. **Founder-led voice.** One engineer/designer, full cycle, working directly with the client. Copy is first person singular or studio-neutral; no "team of developers and designers" and no "we" as a company. The founder portrait and story carry the trust a team page would otherwise claim.
4. **Pricing logic.** Base Minsk prices are public; small regional business gets −25%; social and cultural projects are on pro bono/special terms. Fixed estimate, month of edits, all access and source transferred, no mandatory subscriptions. `/pricing` and the shared price list are the public source of truth; the calculator is an orientation.
5. **Vision, not claim.** The growth path — solo studio → LLC → work with business and government → own products and services — is stated as Vision on the home page and `/about`. Present tense is reserved for what exists now.
6. **Offer.** Ten services (websites, e-commerce, bots, AI/RAG, automation, web apps, redesign, local SEO, design, analytics) with depth on `/services`; small/regional business first, social/cultural projects second, mid-market later via partners, government in the future.
7. **Brand and locales.** «Цифровая Беларусь» stays the name; RU/BE/EN parity holds; the conventional legal "we" remains only in the privacy policy.

## Consequences

- Trust now rests on verifiable things — inspectable demos (11 with live builds), public prices, written terms, one accountable founder — rather than on social proof that does not exist yet. Clarity, demo quality and taste must carry conversion.
- Some visitors looking for an agency-sized vendor will leave; that is the intended trade-off for speaking to small/regional business and social projects, with mid-market later via partners.
- The honest labels invite the question "no paid clients yet?"; the answer is calm and factual, and the demos plus terms are the reply. Copy must avoid both fake confidence and self-diminishment.
- The first paid project triggers a proof update: publish it as a commercial case only after delivery, add metrics only with client permission, and add a testimonial only with permission (never bought or written for the client); keep demo labels on demos.
- Real trust details — phone, e-mail, legal details/UNP and a `.by` domain — remain open P0 items from the research. They are not invented here; they are added when true.
- Vision must be re-checked every release so "business and government" and "own products" do not slip into the present tense or imply an entity, office or team that does not exist.
- All research is internal and dated (2026-12-13/14; Notion 2026-12-22). Prices, taxes, payment rails and legal forms must be re-verified before 2027 decisions or public claims.
- Future content inherits a constraint: every new claim needs a verifiable source, and pricing changes must keep the public list and shared price list in sync.

## Alternatives considered

- **Keep "10 cases" and the live/social/concept labels** — rejected: misleading, invites requests for reviews and contacts the studio cannot show, and contradicts the 2026-12-13/14 research.
- **Invent placeholder testimonials, client counts or logos** — rejected: dishonest, a reputational and legal risk, and it would poison the one asset the studio can still build cleanly: credibility.
- **Keep the "we/team" voice** — rejected: false; a solo founder working directly with the client is a strength and a differentiator, not something to hide.
- **Present the studio as an agency until an LLC exists** — rejected: unverifiable claims collapse at the first due-diligence question and make the future path harder.
- **Hide prices or show only "from" figures** — rejected: the market publishes prices; transparent base prices and the regional rule reduce friction and signal confidence.
- **Default to subscription retainers** — rejected: ownership and a fixed estimate are the offer; month of edits plus optional care is clearer and more honest.
- **Remove the founder from the site to look bigger** — rejected: the founder is the proof; the portrait and first-person story are the most credible assets available now.
- **Keep the growth path quiet** — rejected: the owner's path is part of the story for partners and future clients, and a Vision label lets the site state it without overclaiming.

## Implementation map

- Content: `messages/{ru,be,en}.json` — `cases` demo labels, notes and helper texts; `home.*`; founder-led pricing/about/FAQ copy.
- Data: `CASE_SLUGS`, `FEATURED_CASE_SLUGS` and `CASE_IMAGES` in [`src/content/pages.ts`](../../src/content/pages.ts); new covers `case-tavkor-plus.png`, `case-mell.png`, `case-brows.png`.
- Pages: `/cases` gallery and `/cases/[slug]` demo tag; `/about` mission/vision; `/pricing` and `/calculator`; `/contact` and `/privacy`.
- Docs: [positioning.md](../design/positioning.md), [brief.md](../design/brief.md), [ADR 0014](0014-home-reset-and-editorial-restraint.md).
