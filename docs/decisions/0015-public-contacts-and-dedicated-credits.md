# 0015 — Public phone/e-mail and a dedicated credits page

Status: accepted
Date: 2026-12-23

## Context

The business research named the missing trust details (phone, e-mail, legal details, custom domain) as a high-leverage gap. The owner supplied a real phone (`+375 29 850-79-80`) and e-mail (`kuzminkdk@gmail.com`) and asked where to publish them. At the same time, the footer carried a long single-line image-credit block. Two sources require attribution under CC BY-SA (Spadchyna ceramics, CC BY-SA 4.0; Swedish Hill / Tourist Volkovysk, CC BY-SA 3.0), while public-domain, CC0, project-owned and studio-owned assets do not.

## Decision

- Store the published contact details in `src/lib/site.ts`. Render them on `/contact` (phone, e-mail, Telegram, GitHub, location, hours), in the footer, and in the layout's `ProfessionalService` JSON-LD (`email`, `telephone`, `contactPoint`). Explicit `tel:`/`mailto:` links are used; external links still open in a new tab.
- Update `/privacy` for correspondence by phone/e-mail/Telegram and name Telegram, Gmail and the mobile operator as channels/processors.
- Create a public `/{locale}/credits` page backed by structured data in `src/content/credits.ts`: full CC BY-SA attribution (work, author, source, licence link, changes, adaptation licence), plus public-domain/CC0, demo-project, studio, typeface and code records.
- Keep only a compact footer line with the two required CC BY-SA author/licence credits and a link to `/credits`. Public-domain, project and own assets do not need a footer credit.
- Do **not** invent UNP, legal entity details or a `.by` domain; they remain open until real.
- Do **not** add an automatic form backend in this change. The brief remains a client-side Telegram handoff; server-side delivery options are discussed separately.

## Consequences

- Visitors can choose phone, e-mail or Telegram; the same details are machine-readable for search.
- Phone and e-mail are public and can be scraped/spammed; the owner explicitly requested publication. A future form backend should keep spam controls (honeypot/rate limit/captcha) and never expose credentials.
- CC BY-SA attribution is complete and maintainable; if the two adapted covers are ever replaced with own/public-domain assets, the footer line can drop them while `/credits` remains the record.
- Adding or changing a cover requires updating `src/content/credits.ts` and `docs/design/image-credits.md` together.

## Alternatives considered

- Keep the full credit list inline in the footer — compliant but noisy on every page.
- Remove image credits entirely — not compliant for the two CC BY-SA adaptations.
- Hide phone/e-mail behind a form — contradicts the founder-led, direct-contact positioning.
- Implement automatic Telegram + email delivery now — deferred until the owner chooses a provider and spam/domain approach.
