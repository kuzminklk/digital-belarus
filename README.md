## About

### Description

«Цифровая Беларусь» is the website of an independent, founder-led engineering studio in Minsk. It builds websites, Telegram bots, AI assistants and automation for Belarusian businesses — and takes on non-commercial social or exploratory projects that bring modern technology, order and cultural value to Belarus. It is a fast statically pre-rendered multi-page site in Russian, Belarusian and English: a short editorial home, full service and price pages, 13 honestly labelled demo projects, a transparent calculator, a serverless brief form delivering enquiries to Telegram (`@sun_priest_bot`), e-mail and Notion CRM, and a public image-credits page. Contact: kuzminkdk@gmail.com · +375 29 850-79-80 · @kuzminklk.

The visual language is a warm observatory in two modes — **Night Ink** (`#12100d` / `#ebe2d1`) and **Daylight Paper** (`#f5efe2` / `#e6dcc8` / `#12100d`) — seasoned with one restrained **solar-yellow** spice accent (`#f0c419`, paired with burnished ochre `#7a5600` for light-surface text), pixel-serif display masks generated from Cormorant Garamond, Handjet pixel mono for interface and body copy, 1-bit dithered observatory plates (NASA lunar photography, archival star charts), a solar-yellow spiced founder portrait, and 16-colour Bayer-dithered pixel-art portfolio covers. Belarus is present through the pixel rushnyk mark, ornament rules and Minsk/53.9006°N read-outs.

![Digital Belarus — v4 home page in Daylight mode](docs/qa/screenshots/2026-12-23-home.jpg)

### Technologies

Development: Visual Studio Code, Artificial intelligence assistance  
Framework: Next.js 16 (App Router), React 19, TypeScript (strict)  
Internationalisation: next-intl 4 — Russian (`ru`), Belarusian (`be`), English (`en`)  
Styling: hand-written CSS Modules, CSS custom properties, design tokens  
Design system: custom pixel-serif masks (generated from Cormorant Garamond), Handjet pixel mono, pixel mark and rushnyk rules, 1-bit dithered imagery  
Graphics: inline SVG, generated pixel assets, archival public-domain photography  
Formatting and checks: Prettier, ESLint, TypeScript, Vitest, custom i18n parity script  
Deployment: Vercel (statically pre-rendered pages + serverless `POST /api/contact` & `POST /api/telegram/webhook`, zero extra runtime packages)  
Version control: Git, GitHub

### Documentation

- [AGENTS.md](AGENTS.md) — project guide for artificial-intelligence agents
- [docs/specs](docs/specs) — feature specifications and acceptance criteria
- [docs/decisions](docs/decisions) — architecture decision records
- [docs/design](docs/design) — positioning, visual language, pixel type, ornament, image credits
- [docs/content](docs/content) — translation policy and glossary
- [docs/qa](docs/qa) — verification reports and production screenshots
- [docs/ops](docs/ops) — deployment and operations

## State

### Path

Initially built with DeepSeek Harness (`DeepSeek V4.1 Flash (Max)`) and an Agent Team (lead, designer, frontend, content, deployment), then extended in Antigravity (`Gemini 4 Neon (High)`).

1. Defined the studio positioning, services, packages, cases and FAQ based on the "website, bots and AI for local business" model
2. Built the first observatory identity and launched the trilingual site
3. **v2 redesign:** moved from the cold serif/red/green system to a strict warm two-tone world — generated pixel-serif headings, Handjet pixel body, dithered 1-bit imagery, cream/ink editorial sections, no accent hues
4. Implemented the trilingual landing page, pricing calculator, case dialogs and Telegram brief handoff
5. Added SEO (per-locale metadata, hreflang, sitemap, OG images), accessibility and reduced-motion support
6. Documented the architecture, design system, content policy and deployment
7. Published the repository on GitHub and launched production on Vercel with automatic deploys from `main`
8. **v3 upgrade:** added the Mission, Vision & Vibe section (including pro-bono / interest-driven social projects), implemented the Daylight Paper light theme with a solar-yellow spice accent and zero-flash `ThemeSwitcher`, and expanded the portfolio to eight cases with Tourist Volkovysk, Happy People, Day Night and Reforma
9. **v3.1 pricing & toolkit alignment:** unified the tier cards and interactive estimator into one regional/scale pricing model (`−25%` for small local businesses outside Minsk, `1.0×` standard, `1.3×` complex, `0 BYN` pro bono) with 2026 Belarusian BYN rates, and expanded the studio toolkit from six to ten services
10. **v3.2 pixel-art upgrade & 10 cases:** aligned `ThemeSwitcher` to display the active theme icon and label, upgraded all project covers to 16-colour Bayer-dithered pixel art, added solar-yellow spice to the founder portrait, and expanded the portfolio to ten cases with Rubens and Accounting Consultation
11. **v4 "Observatory, Edited" reset:** reviewed the project against the private business research (regional small-business focus, no paid proof yet, future LLC → government → own products path) and the sibling reduction lessons; cut the home from 11 sections / 19,768 px to five parts / 6,892 px, added Tavkor Plus, Mell and Ох Брови as demo projects, replaced live/social/concept labels and case dialogs with honest demo labels and case-page links, removed page kickers and inherited indices, separated the base price list (`/pricing`) from the calculator (`/calculator`), fixed the back-to-top link and theme/calculator accessibility, and rewrote key copy in a founder-led voice
12. **v4.1 contact and credits:** published the founder's real phone (`+375 29 850-79-80`) and e-mail (`kuzminkdk@gmail.com`) on `/contact`, in the footer and in `ProfessionalService` JSON-LD; updated the privacy policy for e-mail/phone correspondence; moved the full image credits to a public `/credits` page and replaced the long footer string with the two required CC BY-SA credits plus a link to that page
13. **v4.2 serverless brief delivery & `.by` domain:** wired `/contact` to `POST /api/contact` on `digital-belarus.by` so enquiries notify `@sun_priest_bot` in Telegram, send an e-mail to `kuzminkdk@gmail.com` and insert a lead into the Notion «Клиенты» database with honeypot/rate-limit protection, graceful clipboard fallback and an updated trilingual privacy policy
14. **v4.3 interactive Telegram bot (`@sun_priest_bot`):** added `POST /api/telegram/webhook` powered by the DeepSeek API (`deepseek-chat`) with trilingual commands, public-only studio knowledge base, exact BYN calculator tool, group-chat & channel-comment project assistant (`NO_REPLY` silence on off-topic chatter), write-only one-way lead forwarding (`Источник: Telegram-бот` in Notion + founder DM + e-mail, zero DB read access back to users) and updated `/privacy` disclosures

### Pages

| Route                                                                                                                                                       | Contents                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `/{locale}`                                                                                                                                                 | Home: hero → 01 selected work (4 demos) → 02 key prices → 03 founder, mission and vision → CTA |
| `/{locale}/services`                                                                                                                                        | Services hub: ten directions and the four-step process                                         |
| `/{locale}/services/{websites,commerce,bots,ai,automation,web-apps,redesign,local-seo,design,analytics}`                                                    | Ten service detail pages                                                                       |
| `/{locale}/cases`                                                                                                                                           | Demo portfolio gallery: 13 projects, one honest demo label, links to case pages                |
| `/{locale}/cases/{tavkor-plus,rubens,mell,brows,reforma,day-night,accounting-volkovysk,central-park,happy-people,tourist-volkovysk,yasna,spadchyna,prabot}` | Thirteen case pages                                                                            |
| `/{locale}/pricing`                                                                                                                                         | Regional/scale/pro-bono logic and the 10-row base Minsk price list                             |
| `/{locale}/calculator`                                                                                                                                      | Standalone pricing calculator                                                                  |
| `/{locale}/about`                                                                                                                                           | Approach, mission/vision/taste, studio/founder and why direct                                  |
| `/{locale}/faq`                                                                                                                                             | All questions                                                                                  |
| `/{locale}/contact`                                                                                                                                         | Contact channels and brief form                                                                |
| `/{locale}/privacy`                                                                                                                                         | Data policy                                                                                    |

Every portfolio item is currently a **demo project**: 10 from the internal projects database and three studio demos (Yasna, Spadchyna, PraBot). Eleven have live demo links; Spadchyna and PraBot are documented concepts without a public link. Commercial cases and testimonials enter only after delivery and permission.

### To-dos

- Deliver the first paid projects and publish real commercial cases (with permission); replace demo-only proof project by project
- Add legal details/УНП when they exist — never invent them (phone, e-mail and `digital-belarus.by` are now live)
- Move toward the vision in [positioning](docs/design/positioning.md): LLC when clients or tenders require it, then business/government work and own products
- Add automated visual regression and Lighthouse checks to CI
- Re-evaluate hosting only if local Belarusian server residency becomes required (Vercel + `digital-belarus.by` DNS is active) — see [docs/ops/hoster-by-hosting.md](docs/ops/hoster-by-hosting.md)

## Usage

### Requirements

Node.js 24+, pnpm 11+.

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev          # http://localhost:3000 → redirects to /ru
```

### Build

```bash
pnpm build        # production build, all three locales pre-rendered
pnpm start        # serve the production build
```

### Check

```bash
pnpm check        # typecheck + lint + locale parity + unit tests
pnpm format       # write Prettier formatting
```

### Regenerate art

```bash
python3 scripts/generate-pixel-type.py   # pixel-serif heading masks (requires Cormorant TTF, downloaded on first run)
python3 scripts/generate-pixel-images.py # dithered hero, portrait, case and atlas imagery
python3 scripts/generate-og.py           # per-locale Open Graph images
python3 scripts/generate-brand-assets.py # favicon and app icons
```

Run `generate-pixel-type.py` after changing any display heading copy; it reads `messages/*.json` and writes `public/type/**` plus `src/content/pixel-type.json`.

### Visit

Production: [https://digital-belarus.by](https://digital-belarus.by) ([https://digital-belarus.vercel.app](https://digital-belarus.vercel.app))

The site is deployed on Vercel (project `digital-belarus`, team `kuzminklk-projects`) and the GitHub repository is connected: every push to `main` triggers a production deployment. See [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md).

### Clone

```bash
git clone https://github.com/kuzminklk/digital-belarus
```

## Structure

```text
messages/            ru.json (source), be.json, en.json — every user-facing string
public/
  fonts/             Handjet WOFF2 subsets
  type/              generated pixel-serif masks per locale
  pixel/             dithered 1-bit imagery (hero, portrait, cases, atlas)
  og/                per-locale Open Graph images
  brand/             mark source
scripts/             i18n check, pixel type generator, image/OG/icon generators
src/app/[locale]/    locale layout; home, services, cases, pricing, calculator,
                     about, faq, contact, privacy and 404 routes
src/components/
  brand/             pixel mark, pixel type, rushnyk, icons
  layout/            header, footer, grain
  sections/          hero, home work/prices/founder, services, pricing, cases,
                     price list, process, studio, FAQ, contact
  ui/                section heading, reveal, arrows
src/content/         language-independent data (Belarus outline, type manifest)
src/i18n/            routing, request config, navigation helpers
src/lib/             site constants, navigation, SEO helpers, pricing calculator logic
src/content/pages.ts route slugs, case-image mapping and hub path list
src/styles/          fonts, design tokens, base layer, shared primitives
tests/               unit tests for pure logic
docs/                specs, decisions, design, content, qa, ops
```

## Content & language policy

The user-facing content is Russian, Belarusian and English; code, comments and documentation are English. Russian is the primary catalogue and the source for translations. The brand is «Цифровая Беларусь» in Russian, «Цыфровая Беларусь» in Belarusian and "Digital Belarus" in English. See [docs/content](docs/content) and [docs/decisions/0003-message-catalogs-as-content.md](docs/decisions/0003-message-catalogs-as-content.md).

## Credits

Design direction adapted from the [NOCTRA Observatory website concept](https://www.behance.net/gallery/248063485/NOCTRA-Observatory-Website-Design-UXUI); the early content structure was inspired by [Volga Digital](https://volga-digital.ru/) and was restructured in v4 around the studio's own research and positioning ([positioning](docs/design/positioning.md), [ADR 0013](docs/decisions/0013-honest-demo-portfolio-and-founder-led-positioning.md), [ADR 0014](docs/decisions/0014-home-reset-and-editorial-restraint.md)). Imagery: NASA Apollo 17 (public domain), Cellarius _Atlas Coelestis_ (public domain), CC0 and CC BY-SA 4.0/3.0 sources plus project photography from the studio's demo sites, all documented in [docs/design/image-credits.md](docs/design/image-credits.md) and on the public `/credits` page; the footer keeps a compact CC BY-SA attribution line linking there. Typefaces: Cormorant Garamond and Handjet, SIL Open Font License. Founder portrait: the founder's own photograph.

## License

MIT — see [LICENSE](LICENSE).
