# Contact and brief flow

Status: implemented (v4.2: serverless delivery to Telegram, e-mail and Notion with client fallback)
Owner: Lead
Related: [privacy](../../src/app/[locale]/privacy/page.tsx) | [decision 0016](../decisions/0016-serverless-contact-delivery.md) | [decision 0006](../decisions/0006-telegram-handoff-form.md) | [landing page](landing-page.md)

## Problem

The studio works directly with clients through phone, e-mail, Telegram and a brief form on `/contact`. Submitting the brief should notify the founder immediately in Telegram (`@sun_priest_bot`) and by e-mail (`kuzminkdk@gmail.com`), create a lead row in the studio's Notion «Клиенты» database, and still degrade gracefully if the network or an upstream API fails — without analytics cookies, CAPTCHAs or new runtime dependencies.

## Behaviour

1. The contact section shows phone (`tel:+375298507980`), e-mail (`mailto:kuzminkdk@gmail.com`), Telegram (`@kuzminklk`), GitHub, location, working hours, response time, availability and the live Minsk time. The footer repeats phone, e-mail, Telegram, GitHub and location; JSON-LD publishes the phone and e-mail as `ProfessionalService` contact data.
2. The brief form collects name, contact, service, budget, task description and consent, plus an offscreen `aria-hidden` honeypot input (`website`) and client fill duration (`elapsedMs`).
3. Validation is both client-side and server-side: name, contact and consent are required, fields are length-capped and sanitized, and errors are announced in place via `role="alert"` / `aria-invalid`.
4. On submit the form posts JSON to `POST /api/contact`:
    - Automated bot submissions (filled honeypot or `< 1.2 s` fill duration) return `200` silently without triggering downstream notifications; cross-origin requests in production (`403`) and bursts above `5` requests per `10` minutes per IP (`429`) are rejected.
    - Valid enquiries are delivered in parallel to:
        - **Telegram:** `@sun_priest_bot` sends an HTML-escaped message to `TELEGRAM_CHAT_ID` (`760037529`).
        - **E-mail:** delivered to `CONTACT_EMAIL_TO` (`kuzminkdk@gmail.com`) via Resend (`RESEND_API_KEY`) or Gmail TLS SMTP (`GMAIL_APP_PASSWORD`), with `Reply-To` set when the visitor entered an e-mail address.
        - **Notion:** adds a page to «Клиенты» (`NOTION_CLIENTS_DATABASE_ID`, `425eb8b9-2991-8018-9b78-e871539747ec`) with `Имя`, `Номер телефона` (contact string), `Дата` (Minsk date), `Источник = Сайт`, `Статус = Не начат`, and the full brief in the page body.
5. On `200`, the form transitions in place to the `"BRIEF / SENT"` confirmation state (`role="status"`, `aria-live="polite"`) with a secondary Telegram button and a "Send another" reset control.
6. If `/api/contact` fails or is unconfigured (`502`/`503`/network error), the form keeps the visitor's typed inputs, automatically copies the formatted brief text to the clipboard when permitted, and displays an inline alert with direct links to Telegram (`@kuzminklk`), `kuzminkdk@gmail.com` and `+375 29 850-79-80`.
7. No analytics cookies are set and no data is stored in `localStorage` by the form.
8. The consent text links to `/privacy`; the privacy policy in all three locales discloses encrypted transmission to the site's serverless handler and names Vercel, the mail provider / Gmail, Telegram, Notion and the telecom operator as processors.

## Acceptance criteria

- [x] Empty name/contact/consent produce localized errors and no network request.
- [x] `POST /api/contact` validates payloads, drops honeypot/sub-second spam, enforces rate limits and delivers to Telegram, e-mail and Notion in parallel.
- [x] Successful submission renders an accessible in-place confirmation without opening a pop-up tab.
- [x] Network or upstream failures copy the brief to the clipboard and expose direct Telegram, e-mail and phone fallbacks.
- [x] Keyboard and screen-reader users can operate the form without encountering the honeypot field.
- [x] Privacy page is updated and in parity across `ru`, `be` and `en`.

## Out of scope

- File attachments.
- Automated call scheduling or calendar booking.

## Verification

Unit tests in `tests/contact.test.ts` cover validation, honeypot/timing spam checks, HTML/MIME escaping, Notion «Клиенты» payload mapping, parallel delivery, SMTP fallback, rate limiting and origin checks; `pnpm check` and `pnpm build` verify type safety and static route pre-rendering.
