# AGENTS.md

## Goal

Maintain and extend «Цифровая Беларусь» — a trilingual (ru, be, en) site for a founder-led engineering studio in Minsk. It builds websites, Telegram bots, AI assistants, automation and e-commerce for businesses, and takes on non-commercial social or exploratory projects that bring modern technology, order and cultural value to Belarus. It is a statically rendered multi-page site (`/{locale}/**`) with two serverless endpoints (`POST /api/contact` for website briefs and `POST /api/telegram/webhook` for the interactive `@sun_priest_bot` DeepSeek assistant): a short editorial home, services hub + ten service pages, a 13-project demo portfolio hub + thirteen case pages, pricing, calculator, studio, FAQ, contact, credits and privacy. No database or customer data storage on the site itself.

Positioning is documented in `docs/design/positioning.md`: founder-led, fixed-price, regional −25%, pro-bono/social terms, all portfolio items currently demo projects, and a Vision path to an LLC, business/government work and own products. Never invent paid cases, reviews, client counts, team size, legal details or contact data.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict, Turbopack.
- next-intl 4 for locale routing, metadata and message catalogues.
- Hand-written CSS Modules and CSS custom properties. No Tailwind, no UI kit.
- Handjet pixel mono for interface/body text; **pixel-serif display headings are generated PNG masks** (`public/type/**`, `src/content/pixel-type.json`) produced by `scripts/generate-pixel-type.py` from Cormorant Garamond. Run it after changing any heading copy.
- Imagery is generated pixel art in `public/pixel/**` via `scripts/generate-pixel-images.py`: 1-bit dithered observatory plates, a yellow-spiced portrait and 16-colour Bayer-dithered project covers built from public-domain/CC sources and the demo projects' own materials; see `docs/design/image-credits.md`.
- Vitest for pure logic. No end-to-end framework is installed.
- Deployment: Vercel, static/ISR output.

## Commands

```bash
pnpm dev             # local development, redirects / → a detected locale
pnpm build           # production build for all locales
pnpm start           # serve the production build
pnpm typecheck       # tsc --noEmit
pnpm lint            # eslint .
pnpm check:i18n      # message parity across ru/be/en
pnpm test            # vitest run
pnpm check           # all of the above
pnpm format          # prettier --write .
python3 scripts/generate-pixel-type.py    # regenerate heading masks after copy changes
python3 scripts/generate-pixel-images.py  # regenerate dithered imagery
python3 scripts/generate-og.py            # regenerate Open Graph images
python3 scripts/generate-brand-assets.py  # regenerate favicon/app icons
```

## Conventions

**Language policy.** User-facing copy is Russian, Belarusian and English. Code, comments, commits, README, AGENTS and all documentation are English. Russian (`messages/ru.json`) is the source catalogue; `be.json` and `en.json` mirror its structure exactly.

**Content belongs in `messages/`.** Do not hardcode user-facing copy in components. Arrays and objects that describe content are read with `t.raw()` and typed locally. Brand names, product names and decorative Latin instrument labels are the only exceptions.

**Structure and styling.** One section per file in `src/components/sections/`, one CSS Module next to it. Compose shared primitives from `src/styles/components.css` (`.btn`, `.panel`, `.tag`, `.field`, `.mono`, `.container`, `.section`, `.on-paper`). Reference design tokens from `src/styles/tokens.css`; never hardcode colours, type sizes, spacing or motion durations.

**Pages.** The home page is a short editorial overview: `Hero → HomeWork (01, four featured demos) → HomePrices (02, five key services + regional/pro-bono context) → HomeFounder (03, portrait + mission/vision + facts) → CtaBand`. Full services, process, portfolio, prices, calculator, story, FAQ and contact live on their own routes; do not duplicate those sections on the home page. Hub routes live at `src/app/[locale]/{services,cases,pricing,calculator,about,faq,contact}/page.tsx`; they compose `PageHero` (breadcrumb, mask title, intro, optional aside), one content block and `CtaBand` (except `/contact`). `/credits` and `/privacy` are long-form legal/informational pages using the privacy-style layout (back link, mask h1, intro, numbered sections, back link; no hub/CtaBand). Detail routes are `services/[slug]` and `cases/[slug]`, statically generated from `SERVICE_SLUGS` / `CASE_SLUGS` in `src/content/pages.ts` (`dynamicParams = false`; unknown slugs return the localized 404). Case items carry a `slug`; display order is curated by `CASE_SLUGS` and `caseRank()`, and `FEATURED_CASE_SLUGS` picks the home four. `/cases` is a JS-free gallery of links to case pages — no dialogs, no filters. `/pricing` explains regional/standard/pro-bono contexts and lists the base Minsk prices with the shared `PriceList`; `/calculator` is the only interactive estimator. Section numbering appears only on home (01–03), `/about` (01–04) and Process on `/services` (01); PageHero and CtaBand have no decorative kicker and reused sections do not render their own headings. Every page exports localized metadata through `pageMetadata()` and appears in `src/app/sitemap.ts`.

**Design rules — v4 "Observatory, Edited" (Night & Daylight + yellow spice).**

- Base palette: warm ink `#12100d` and archival paper tones (`#ebe2d1`, `#f5efe2`, `#e6dcc8`) across Night (`data-theme="dark"`) and Daylight (`data-theme="light"`) modes, plus one restrained yellow accent (`--accent: #f0c419`, `--accent-text: #7a5600` on light/cream) used like a spice on interactive marks, indices, status dots and social badges. **No red, green, blue or multi-hue gradients.**
- Sections alternate primary (`--bg`) and paper alternation (`--bg-alt` via `.on-paper`) surfaces. Use semantic CSS tokens (`--bg`, `--fg`, `--fg-dim`, `--muted`, `--accent`, `--accent-text`, `--accent-ink`) instead of hardcoded colours.
- Display headings use the generated pixel-serif masks through `PixelType` / `SectionHeading` `typeName`; never substitute a smooth display font or letter-spaced serif text.
- Interface and body copy use Handjet (pixel mono), uppercase for labels/buttons/navigation, sentence case for paragraphs. Body sizes ~17–19 px, line-height 1.5–1.6.
- Imagery is generated pixel art (`--raw-paper` / `--plate-bg` frames): 1-bit dithered observatory plates (`hero-lunar*`, `atlas*`), a 4-tone yellow-spiced founder portrait (`portrait*`), and 16-colour Bayer-dithered pixel-art case covers (`case-*`). Never add stock photos, gradients, glow, soft shadows or rounded cards. Use 0–2 px corners, 1 px hairlines.
- The pixel stamp (square + opposing pixel star) is the only logo. Decorative SVG is `aria-hidden`.
- **v4 restraint:** fewer, larger sections; images carry the design; no page kickers, no inherited jump numbers, no case dialogs or filters, no calculator on home. Keep labels that carry information (breadcrumb, demo badge, category/year, price, term, status, coordinates); remove decorative instrument labels. Home = five parts; see `docs/design/brief.md` and `docs/design/positioning.md`.
- **Demo honesty:** every portfolio item is a demo project until a paid case is published; render the single `cases.demo` label and never use "live/commercial client" language, invented reviews, client counts or testimonials. Eleven demos have live links; Spadchyna and PraBot have empty `liveUrl` and must not render a broken link.
- **Voice:** founder-led first person or studio-neutral; no "team"/"мы" team claims. Conventional legal "we" is allowed only in the privacy policy.
- Motion is restrained: reveal fades, a short underline draw, the tiny scroll cue. Respect `prefers-reduced-motion`.

**Accessibility.** Semantic landmarks, one `h1` per page, visible focus states, keyboard-operable mobile menu and accordions, `aria-live` for async feedback, WCAG AA contrast, `prefers-reduced-motion` respected for every non-essential animation. Do not remove the skip link. Generated heading masks must always have real text in the DOM (PixelType emits an `.sr-only` copy). Interactive controls whose visible label is text must include that text in their accessible name (e.g. ThemeSwitcher: visible “Light”, name “Light — Switch to dark theme”). The calculator result is always an ink plate with accessible contrast in both themes; verify with axe after style changes.

**Performance.** No new runtime libraries for effects; use CSS and small client components. Preload only the Cyrillic and Latin Handjet subsets. Avoid external requests: no CDN fonts, no analytics, no third-party scripts. Pixel masks/images are static and cacheable.

**i18n.** Locale routing uses `localePrefix: 'always'`, default locale `ru`. Add a key to all three catalogues at once and run `pnpm check:i18n`. Preserve ICU placeholders, array lengths and key order across locales. Metadata must be locale-specific and include canonical + hreflang alternates. If a heading changes, run `python3 scripts/generate-pixel-type.py` for all three locales and commit the masks and manifest together. Route slugs live in `src/content/pages.ts`; each `cases.items` entry carries the same `slug` and `kind: "demo"` in every locale. Service prices in `services.items` are base Minsk prices and must match `pricing.calculator.types`; regional −25% is explained, not baked into the base list. Page copy lives under `pages.*`, `home.*` and `servicePages.*`; the founder-led voice and demo policy are defined in `docs/design/positioning.md`.

**Contact, credits and privacy.** Published contact details live in `src/lib/site.ts` (`email: kuzminkdk@gmail.com`, `phone: +375298507980`, display `+375 29 850-79-80`) and are rendered on `/contact`, in the footer and in the layout's `ProfessionalService` JSON-LD. Do not invent legal details or УНП; add them only when real (`digital-belarus.by` is live). The footer keeps only the required CC BY-SA author/licence attribution plus a link to `/credits`; full attribution, sources, licence links, changes and adaptation licences live in `src/content/credits.ts` and the `/credits` page. Update both when covers/sources change, and update `/privacy` if contact channels or processors change.

**Security and privacy.** No cookies, analytics or on-site database storage. The chosen language lives in the URL, the chosen theme (`db-theme`) lives only in browser `localStorage`, and the brief form posts over HTTPS to `POST /api/contact` (which notifies `@sun_priest_bot`, e-mails `kuzminkdk@gmail.com` and creates a row in the Notion «Клиенты» database, falling back to clipboard + Telegram handoff on network/config failure). The interactive Telegram bot webhook (`POST /api/telegram/webhook`) verifies `X-Telegram-Bot-Api-Secret-Token`, answers questions from public static catalogs via the DeepSeek API (`deepseek-chat`) with ephemeral in-memory per-chat context, and exposes only a write-only lead submission tool (`Источник: Telegram-бот`) with zero read access from Notion, e-mail, or other users' chats back to users. Never commit secrets; runtime and deployment credentials live outside the repository and in Vercel server environment variables.

**Git.** Work is committed in **atomic, revertible commit blocks** in English: split multi-feature tasks into independent logical commits (for example: theme/styles, portfolio/cases, new section/copy, documentation) so any particular change can be discarded cleanly via `git revert <sha>`. Every commit must leave the codebase building and passing `pnpm check` on its own. Do not commit `.next`, `node_modules`, `.env*`, `.cache`, local screenshots or generated test output. The repository is a submodule of `kuzminklk/artificial-intelligence` at `web/digital-belarus`.

**Deployment (Vercel).** Follow [docs/ops/vercel-deployment.md](docs/ops/vercel-deployment.md): push verified commits to `origin main` to trigger automatic Git-integrated production builds for `https://digital-belarus.by` (fallback if Git integration does not start a build: POST `~/.config/digital-belarus/vercel-deploy-hook`). Never print, log or commit `~/.config/digital-belarus/` credentials. After deploying, wait for the deployment to reach `READY` and verify HTTP 200 responses across `/ru`, `/be`, `/en` and any newly added routes.

**Commit trailers.** Every commit authored by an AI agent must end with two Git trailers, after a blank line:

```
Agent: <harness name>
Model: <model id>
```

Use the actual harness and model that produced the commit, placing effort/tier and role qualifiers in parentheses (comma-separated when both apply):

- Direct runs: `Agent: Antigravity` / `Model: Gemini 4 Neon (High)` or `Agent: DeepSeek Harness` / `Model: DeepSeek V4.1 Flash (Max)`
- Plan/execute (orchestrated) runs: `Agent: Antigravity` / `Model: Gemini 4 Neon (High, Orchestrator)`
- Plain model IDs when no qualifier applies: `Agent: Claude Code` / `Model: claude-sonnet-4-5`

Keep effort/tier qualifiers in parentheses (e.g. `(Max)`, never `Flash Max`). `Orchestrator` is reserved for Antigravity plan/execute runs and is never added to DeepSeek Harness trailers.

Add them with:

```bash
git commit -m "type(scope): summary" \
  --trailer "Agent: <harness name>" \
  --trailer "Model: <model id>"
```

Trailers are the final block of the message; never put a signature after them. Human-authored commits may omit trailers, and agents must not add trailers on behalf of a human author. Do not duplicate trailers when amending. Rewriting published history to add missing trailers is allowed only when the repository owner explicitly requests it.

## Documentation map

- `docs/specs` — behaviour and acceptance criteria for each feature.
- `docs/decisions` — architecture decision records (context, decision, consequences).
- `docs/design` — positioning, visual language, brief, ornament, typography, image credits.
- `docs/content` — translation policy, glossary, brand-name handling, Telegram channel notes.
- `docs/ops` — GitHub/Vercel deployment runbook.
- `docs/qa` — verification reports and production screenshots.

Update the relevant spec and add an ADR when changing behaviour, content policy, visual language or infrastructure.
