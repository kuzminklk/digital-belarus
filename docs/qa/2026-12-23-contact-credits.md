# QA — public contact details and dedicated credits page (23 December 2026)

Environment: production build (`pnpm build` + `next start`), headless Chrome (Playwright), axe-core 4.11, viewports 1440×1000 and 390×844, reduced motion on.

![Contact page](screenshots/2026-12-23-contact.jpg)

<div align="center">
  <img src="screenshots/2026-12-23-contact-mobile.jpg" width="250" alt="Contact page on mobile" />
  <img src="screenshots/2026-12-23-credits.jpg" width="250" alt="Credits page" />
  <img src="screenshots/2026-12-23-footer-credits.jpg" width="250" alt="Footer with compact CC BY-SA credit and credits link" />
</div>

## What changed

- Published the founder's real phone (`+375 29 850-79-80`, `tel:+375298507980`) and e-mail (`kuzminkdk@gmail.com`, `mailto:kuzminkdk@gmail.com`) in `src/lib/site.ts`, on `/contact` (above Telegram/GitHub), in the footer, in form fallback copy and in the layout's `ProfessionalService` JSON-LD (`email`, `telephone`, `contactPoint`).
- Updated `/privacy` for e-mail/phone/Telegram correspondence and named Telegram, Gmail and the mobile operator as channels/processors; updated date.
- Added a public `/{locale}/credits` page (ADR 0015) with:
    - full CC BY-SA attribution cards (work, author, source, licence link, changes, adaptation licence) for Spadchyna (CC BY-SA 4.0) and Tourist Volkovysk (CC BY-SA 3.0);
    - public-domain/CC0 sources (NASA Apollo 17, Cellarius, Rubens, Cafe Interior);
    - demo-project materials (Tavkor Plus, Mell, Ох Брови, Reforma, Day Night, Happy People) with owners' rights note;
    - studio graphics (Accounting, Yasna, PraBot, founder portrait);
    - typefaces (Cormorant Garamond, Handjet, SIL OFL 1.1) and MIT code/repository links.
- Replaced the long footer credit string with only the required CC BY-SA attribution (`T. MARKINA / CC BY-SA 4.0 · ВАЛАЦУГА / CC BY-SA 3.0`) and a link to `/credits`; public-domain, project-owned and own assets moved off the footer. `/credits` is also listed in the footer legal links.
- Updated README, AGENTS, specs, positioning docs, image-credits record, ADR 0015 and decisions index.

## Automated results

| Check                                            | Result                                                                                                                                                                              |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm check`                                     | pass; 15/15 tests (including `tests/credits.test.ts`)                                                                                                                               |
| `pnpm build`                                     | pass; 33 paths × 3 locales = **99 static URLs**                                                                                                                                     |
| All 99 URLs (local)                              | 200; sitemap 99 URLs                                                                                                                                                                |
| axe WCAG 2.1 AA — all 33 Russian routes          | **0 violations**                                                                                                                                                                    |
| axe — contact/credits in ru/be/en, privacy, home | **0 violations**                                                                                                                                                                    |
| Contact links                                    | `tel:+375298507980`, `mailto:kuzminkdk@gmail.com`; no `target="_blank"` on tel/mailto; external http links still open safely                                                        |
| Footer                                           | phone, e-mail, Telegram, GitHub, location; compact CC BY-SA line; `/credits` and `/privacy` legal links; back-to-top still works                                                    |
| JSON-LD                                          | parses; `ProfessionalService` with email `kuzminkdk@gmail.com`, telephone `+375298507980`, contactPoint, founder, address, areaServed, sameAs                                       |
| Credits page                                     | 5 sections; 2 CC BY-SA cards with source + licence links and adaptation notes; CC0/PD/licence links present; project links; typefaces; no broken images; 42 links checked by render |
| Mobile                                           | contact 3,725 px, credits 7,143 px; horizontal overflow 0; no console errors                                                                                                        |
| Privacy                                          | updated copy; contact details; axe 0                                                                                                                                                |

## Known limitations

- The form is still a client-side Telegram handoff; automatic delivery to Telegram + e-mail is a separate decision (see ADR 0015 and the form discussion). Until then, fallback copy points to phone/e-mail/Telegram.
- Legal details/УНП and a `.by` domain remain open; they are not invented.
- Public phone/e-mail can attract spam; the owner requested publication.
- The footer CC BY-SA summary is hardcoded in `Footer.tsx`; if the two adapted covers change, update it together with `src/content/credits.ts` and `docs/design/image-credits.md`.

## Production verification

- Pushed to `main` as `30f3ef0` (contact details/JSON-LD/privacy) and `f56939f` (credits page/footer); Vercel Git integration rebuilt and served the site automatically.
- **All 99 live URLs return 200**; live sitemap contains 99 URLs; `/ru/contact`, `/ru/credits`, `/be/contact`, `/be/credits`, `/en/contact`, `/en/credits`, `/ru/privacy` and `/ru` return 200 with one h1 and no horizontal overflow.
- Live axe-core WCAG 2.1 AA: **0 violations** on the seven sampled contact/credits/privacy/home routes; no console errors.
- Live contact links: `tel:+375298507980` and `mailto:kuzminkdk@gmail.com`; live footer shows the compact CC BY-SA line and `/credits` link; live JSON-LD parses with `ProfessionalService`, `kuzminkdk@gmail.com` and `+375298507980`.
- The deployed tip after the documentation commit is recorded in [docs/ops/vercel-deployment.md](../ops/vercel-deployment.md).
