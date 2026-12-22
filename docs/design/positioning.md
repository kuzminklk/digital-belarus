# Positioning — «Цифровая Беларусь»

Status: current direction (v4, 2026-12-23)
Owner: Lead (strategy)
Related: [brief](brief.md) · [visual language](visual-language.md) · [ADR 0013](../decisions/0013-honest-demo-portfolio-and-founder-led-positioning.md) · [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md)

> One engineer, full cycle, fixed price, honest demos. The site must make a solo studio credible without pretending to be a larger company — and show a realistic path from a solo practice to an engineering company.

## Verdict on the idea

The owner's concern is half right. The **template layer** is a commodity: a studio site that lists services, cases, process, pricing, calculator, FAQ and contact on one long page, styled after an observatory reference, is not defensible on its own. The **core idea is solid** once it is grounded in the studio's real position: a founder who designs and builds end to end, prices the local market honestly, labels demo work as demo work, and states the company's ambition as a vision rather than a current claim.

| Layer           | Borrowed or commodity                         | What makes it ours                                                                                                                                 |
| --------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual language | Observatory editorial reference (NOCTRA)      | Pixel-serif masks, Handjet, pixel rushnyk mark, own 16-colour pixel-art covers, yellow-spiced founder portrait, Belarusian subject matter          |
| Delivery model  | "Web, bots and AI for local business" concept | One engineer from structure and design to code, launch and support; direct contact; no managers or hand-offs                                       |
| Pricing         | Public starting prices                        | Base Minsk list, −25% for small regional business, pro bono/social terms; fixed estimate, month of edits, all access transferred, no subscriptions |
| Proof           | None copied                                   | 13 demo projects labelled as demos (11 with live demo links); no invented reviews, clients, counts or revenue                                      |
| Growth          | Generic "agency → products" story             | A Belarusian path: solo studio → LLC when the market requires it → business and government → own products and services                             |

Solidity comes from evidence and constraints — inspectable demos, transparent prices, named ownership, one accountable person, a path that matches Belarusian legal and market reality — not from bigger words. The answer to "it was copied" is not a new skin; it is a story only this studio can tell: the founder, the demos, the prices and the path.

## What the review found

| Finding                                  | Evidence                                                                                                                                                                                 | Consequence for positioning                                                                                                                                                |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Real capability, no commercial proof yet | 13 demo projects (10 from the internal projects database, 3 studio demos); no paid projects or reviews yet (internal snapshot, 2026-12-22)                                               | Lead with demo honesty and the site as the first demonstration of taste; earn proof project by project                                                                     |
| One tested channel                       | Early outreach concentrated in Vawkavysk and the Hrodna region; 10 demo projects in the internal database (2026-12-22)                                                                   | Speak to small/regional business first; do not pretend to have a national pipeline                                                                                         |
| Trust gap versus competitors             | Studios publish phones, offices, legal details and proof; our contact page now publishes phone and e-mail alongside Telegram, GitHub, location and hours, but still has no legal details | Never invent trust signals; legal details/УНП and a `.by` domain remain open items to add only when true; phone and e-mail are published in `src/lib/site.ts` (2026-12-23) |
| Proof risk in earlier copy               | Earlier portfolio used "live / social / concept" kinds and "team" phrasing, inviting "where are the reviews?"                                                                            | Retire those labels; one honest "demo project" label; founder-led first person                                                                                             |
| Market window                            | Studios (Minsk landing 1,000–2,500 BYN), freelancers (150–500 BYN), constructors, AI builders ($25–30/mo); competitor research, 2026-12-13                                               | Compete on custom design + AI-assisted build + fixed estimate + fast launches (1–3 weeks for sites, bots and AI) + direct engineer + regional −25%, not on being cheapest  |

### Design lessons from the sibling sites

| Sibling                                      | Lesson                                                                                            | Applied here                                                                             |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Mell — v3 "Paper & Ink" reduction (ADR 0008) | Reduction is the stronger edit; hard element budgets; adapt a reference, never clone it           | Home reset to five parts; no dialogs, filters or kickers; fewer labels, more empty space |
| Tavkor Plus — "The Built Catalogue"          | A reference grammar becomes ownable when filled with the subject's own material and sourced facts | Own pixel-serif/Handjet/rushnyk identity, own demo covers, founder portrait and copy     |
| Brows — editorial one-page narrative         | Real subject matter and clear chapters carry a small site                                         | Founder-led story, honest status, image-led home                                         |

## Problem and opportunity

**Client problem.** A small Belarusian business or cultural project needs a modern, working digital presence, but the market is confusing: studios are slow and expensive and sell through managers; freelancers are cheap but design-weak and risky; constructors produce templates the owner must fill; AI builders produce a raw prototype without a local contract, payments, integrations or production finish. Owners cannot judge quality from claims, and many have been burned before.

**Studio problem.** The studio has the full-stack design-and-build capability and an AI-assisted workflow, but not yet the proof that makes a stranger trust it. The site cannot win by claiming more; it must win by showing real work, real prices and real terms, and by making the accountable person visible.

**Opportunity.** Be the honest, founder-led studio for small and regional Belarusian business: fixed estimate, one engineer end to end, taste in the demo itself, transparent prices, a month of edits and full access transfer. The first paid cases and testimonials then replace the demo-only phase without changing the story.

## Audience priorities

| Priority        | Segment                                                                                   | What they need                                                                                                                    | What the site does for them                                                                                          |
| --------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| P0 — now        | Small and regional business (Vawkavysk and the Hrodna region, Minsk districts)            | An affordable custom site, bot or AI tool; a fixed price; a fast launch; direct contact with the person doing the work; ownership | Plain language, key prices from 1,200 BYN / 900 regional, live demo links, founder section, short path to `/contact` |
| P1 — now / next | Social and cultural projects (museums, libraries, local tourism, city guides, open tools) | A modern digital presence with cultural value on a small or zero budget                                                           | Mission and vision, pro bono/special terms, social demos, a clear invitation on `/about` and `/contact`              |
| P2 — later      | Mid-market via partners (1C integrators, SMM and web agencies)                            | Reliable subcontract capacity, e-commerce, integrations, references                                                               | Depth on `/services` and `/pricing`; commercial cases once they exist; LLC when a partner requires an entity         |
| P3 — future     | Government and state-funded organisations                                                 | Tenders, portals, compliance, security, track record                                                                              | Vision only. Pursued after an LLC, a track record, staff/partners and security requirements are real                 |
| Non-core        | Private creators; large enterprises                                                       | Portfolio sites; large procurement                                                                                                | Creators: possible productised offer later. Large business: not pursued now                                          |

## Offer

Ten services, one accountable engineer. Titles match the `/services` catalogue.

| Service                     | Base price, Minsk (BYN) | Regional small business (−25%) |
| --------------------------- | ----------------------: | -----------------------------: |
| Turnkey websites            |                   1,200 |                            900 |
| Online shops & catalogues   |                   3,200 |                          2,400 |
| Telegram bots & Mini Apps   |                   1,000 |                            750 |
| AI assistants & RAG         |                   1,600 |                          1,200 |
| Automation & CRM            |                   1,200 |                            900 |
| Web apps & portals          |                   2,800 |                          2,100 |
| Redesign, mobile UX & speed |                     800 |                            600 |
| Local SEO, maps & QR        |                     600 |                            450 |
| Design systems & identity   |                   1,000 |                            750 |
| Analytics & dashboards      |                     800 |                            600 |

- **Core offer:** a website, bot or AI assistant that launches in weeks and is owned by the client.
- **Deeper offer:** e-commerce, web apps, automation and integrations for clients who need more than a site.
- **Entry:** redesign and local SEO; pro bono and special terms for social and cultural projects.
- **Terms that define the offer:** fixed estimate before work starts; month of edits after launch; all access and source transferred; no mandatory subscriptions.
- **Pricing basis:** `/pricing` and the shared `PriceList` are the public source of truth; the calculator gives an orientation, not a binding quote. The 1.3× complex-contour scale is explained on `/pricing` and in the calculator; social and cultural projects are discussed individually.

## Pricing logic

1. **Publish base Minsk prices.** Competitors publish prices; hiding them adds friction and invites haggling. Our list sits at the lower end of Minsk studio packages (landing pages 1,000–2,500 BYN) and well above low-cost freelancers (150–500 BYN); the difference must be visible in design, terms and responsibility, not in price alone.
2. **Regional −25% is a standing rule, not a favour.** Small regional businesses have lower budgets; a published regional price (websites from 900 BYN) makes the first conversation concrete.
3. **Pro bono and social terms are chosen, not discounted.** Museums, libraries, local tourism and open tools fit the mission and build the portfolio; they are free or at cost by agreement and never used to undercut paid work.
4. **Fixed estimate, month of edits, full handover, no subscriptions.** Clients own what they pay for; after-launch care is optional. The month of edits replaces vague "support" promises.
5. **AI is a production advantage, not a price story.** Do not promise speed multipliers; use AI to deliver comfortably inside a fixed estimate.
6. **Revisit prices after proof.** Research notes that web apps, care and CRM/1C integration look under-priced against the market and recommends reviewing the list after the first paid cases. The current list stays until paid evidence justifies a change; no date for an increase is promised.

## Differentiation

| Compared with                    | What the client gets there                                            | Where we win                                                                                                                                                                    | What we must not claim                            |
| -------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Minsk studios                    | Team, brand, portfolio, office, 1,000–2,500+ BYN entry, weeks of work | One engineer end to end, 1–3 week launches for sites, bots and AI (3–5 weeks for e-commerce, 3–6 for web apps), fixed estimate, direct contact, AI in the build, regional price | A team, an office, years of agency history        |
| Freelancers                      | 150–500 BYN, fast, sometimes strong                                   | Design taste, AI capability, contract and ownership, month of edits, support                                                                                                    | The cheapest price                                |
| Constructors (Tilda and similar) | Cheap self-serve site, owner edits it                                 | Custom design, copy and photo, integrations, support, ownership of the code                                                                                                     | That constructors cannot work for simple cases    |
| AI builders                      | $25–30/month, DIY prototype                                           | Local rails (BYN, local domains, CRM/1C direction, RU/BE/EN), production finish, accountability, handover                                                                       | That AI replaces the work or makes it "2× faster" |
| Doing nothing / DIY              | Zero cost                                                             | Clarity of the offer and low entry points                                                                                                                                       | That every business needs a new site              |

The defensible difference is not a feature list; it is the combination of **taste, direct accountability, transparent price and honesty about status**.

## Proof policy

1. **Every portfolio item is a demo project.** All 13 are labelled "demo project": 10 from the Notion projects database (Tavkor Plus, Rubens, Accounting Volkovysk, Central Park, Tourist Volkovysk, Happy People, Day Night, Reforma, Mell, Brows) and 3 studio demos (Yasna, Spadchyna, PraBot). New in v4: Tavkor Plus, Mell, Brows (Oh Brovi). Portfolio order is curated in `src/content/pages.ts`. Eleven demos link to live builds; two (Spadchyna, PraBot) are documented concepts without a public demo link and are never presented as openable.
2. **Never present a demo as a commercial case, client relationship or testimonial.** No "our client", no implied endorsement, no "live project" in a commercial sense. Demos are examples of approach; eleven can be opened and inspected, two are documented concepts.
3. **No invented proof.** No reviews, client counts, logos, revenue, awards, years on market, team size, certifications or partner statuses. If a number is not verifiable, it does not appear.
4. **Real, verifiable proof is allowed now:** openable demo links where a live build exists, public price list, written terms (fixed estimate, month of edits, access transfer), the founder's role and public background, and the contract status once it is real.
5. **Commercial cases have a gate.** A paid project enters the portfolio as a commercial case only after delivery; metrics appear only with client permission; a testimonial appears only with permission and is never bought, swapped or written for the client.
6. **Review every release.** Each public claim must map to a verifiable deliverable, a public price, or a dated research fact. A concept without a live build is labelled as a concept, never as an openable demo.
7. **Honesty is not apology.** State status once, calmly. Demo labels are a fact, not a confession; the work should still be presented with pride.

## Voice

- **First person singular or studio-neutral.** "I design and build" or "«Цифровая Беларусь» builds" — never "we" in the sense of a team. The conventional legal "we" may remain in the privacy policy.
- **Honest, concrete, calm.** Short sentences; prices, terms and status named plainly; no superlatives, no "leading", "innovative" or "best", no fear-based selling.
- **A craftsman's voice.** Precise, quiet, confident; the tone of an engineer who builds instruments, not a marketer who sells dreams.
- **The visual language is part of the voice.** Restraint, empty space and large images say "taste" more credibly than adjectives. The site itself is the first demo.
- **Brand and locales.** «Цифровая Беларусь» stays the name; Russian is the source catalogue, Belarusian and English mirror it with parity. No new English brand name.
- **Avoid self-diminishment.** "Demo project" is honest; "we are nobody yet" is not. The copy should let the work and terms carry the confidence.

## Growth path

| Stage                        | Trigger / timing                                                                                         | What the studio is                                                   | What the site may say                                                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 0. Solo studio               | Now                                                                                                      | One engineer/designer, full cycle, pre-revenue, demo portfolio       | Present tense: one engineer, full cycle, demo projects, base prices        |
| 1. First paid work           | First paid projects and reviews; NPD registration in the day of the first contract (research, re-verify) | Solo studio with real cases and references                           | Add commercial cases and permitted testimonials; keep demo labels on demos |
| 2. LLC                       | Clients require a legal entity, VAT, tenders, hiring or partners                                         | Small engineering company                                            | Legal status, requisites and invoice terms only after registration         |
| 3. Business and government   | After an LLC, a track record, staff/partners and security requirements                                   | Company serving mid-market (often via partners) and public customers | Government experience only after contracts exist; before that, Vision only |
| 4. Own products and services | After shipped client experience and a maintained product                                                 | Product studio on top of the service practice                        | Product names and pages only after launch; never as a roadmap promise      |

The Vision — "from a solo studio to an engineering company (LLC) that works with business and state organisations and ships its own products and services" — is legitimate to state **as Vision** on the home page and `/about`. It must never be written in the present tense or implied by a logo, a "team" page or a government-looking badge before it is true.

## What not to claim yet

| Claim                                                                      | Why not                                                                                      | When it may appear                                           |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Team, employees, office, "we" as a company                                 | Solo founder; no team yet                                                                    | After real hiring or partners under a registered entity      |
| Paid clients, commercial cases, testimonials, client logos                 | 0 paid, 0 reviews (2026-12-22)                                                               | After delivery and written permission                        |
| LLC status, VAT, UNP, tender eligibility, government work                  | Not registered; government work needs an entity, record, staff and security                  | After registration and first eligible contracts              |
| Own products, platform, SaaS                                               | No shipped product yet                                                                       | After launch and maintenance of a real product               |
| Revenue, growth, years on market, awards, certifications, partner statuses | Nothing verifiable yet                                                                       | Only when documented and dated                               |
| "AI makes us 2× faster"                                                    | Research on AI productivity claims is unreliable                                             | Never as a promise; sell the fixed estimate instead          |
| Delivered 1C/CRM/payment integrations                                      | Target capabilities, not delivered cases                                                     | When a real project ships and the client permits a reference |
| Phone and e-mail                                                           | Published 2026-12-23: `+375 29 850-79-80`, `kuzminkdk@gmail.com`; also in footer and JSON-LD | Keep current; use for form fallbacks and direct contact      |
| UNP, legal details, `.by` domain                                           | Still open; no legal entity yet                                                              | Add only when real; never invent                             |

## Research basis (internal, dated)

The positioning synthesises a **private business research repository** and a Notion CRM snapshot. Both are internal working documents, not published sources; facts must be re-verified before they are used in public copy or in 2027 planning.

| Source (internal)                                 | What it informed                                                              | Date          | Re-check                                                          |
| ------------------------------------------------- | ----------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------- |
| Business research: summary, clients, plan-90-days | Audience priorities, first-customer focus, proof-first order of operations    | 2026-12-13/14 | Re-verify market conditions and plans                             |
| Competitor research (12 players, 4 groups)        | Differentiation, price positioning, local/AI-builder gap                      | 2026-12-13    | Re-check competitor prices and offers                             |
| Pricing and website-and-content research          | Base Minsk prices, −25% regional rule, proof policy, voice                    | 2026-12-13/14 | Re-verify before price changes                                    |
| Legal forms and taxes research (Belarus, 2026)    | Solo → LLC triggers; government requirements; why NPD is the current base     | 2026-12-13    | Re-verify with an accountant/lawyer before registering or signing |
| Internal CRM «Цифровая Беларусь» snapshot         | 10 demo projects, no paid projects or reviews; outreach focused on one region | 2026-12-22    | Refresh before any public proof claim                             |

## Open risks and follow-ups

- **Legal trust details are still open.** Phone and e-mail were published on 2026-12-23; legal details/УНП and a `.by` domain are still missing and must not be invented. Closing them is the highest-leverage trust task after the reset.
- **Solo capacity.** Founder-led delivery is the differentiator and the bottleneck. Growth through partners and an LLC must be earned, not advertised early.
- **Demo rot.** Eleven live demo links need periodic checks, and Spadchyna/PraBot stay marked as concept demos; a broken link or a mislabelled demo weakens the honesty claim.
- **Price-list drift.** Base prices are 2026 entry figures. Revisit after the first paid cases; keep the public list and the shared price list in sync.
- **Vision creep.** "Works with business and government" and "own products" are Vision; every release should check they did not slip into the present tense.
- **Honesty vs confidence.** The tone must stay calm and factual; over-explaining the absence of clients would undermine the very solidity the reset is meant to create.

## Related documents

- [brief.md](brief.md) — v4 "Observatory, Edited" visual and editorial direction
- [visual-language.md](visual-language.md) — tokens, typography, imagery, motion, accessibility
- [ADR 0013](../decisions/0013-honest-demo-portfolio-and-founder-led-positioning.md) — honest demo portfolio and founder-led positioning
- [ADR 0014](../decisions/0014-home-reset-and-editorial-restraint.md) — home reset and editorial restraint
