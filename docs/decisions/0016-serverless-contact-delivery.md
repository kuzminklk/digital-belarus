# 0016 — Serverless brief delivery to Telegram, e-mail and Notion

Status: accepted (supersedes [0006](0006-telegram-handoff-form.md))
Date: 2026-12-25

## Context

The client-only brief handoff (ADR 0006) required visitors to paste a copied message into Telegram manually. Now that the studio operates on `digital-belarus.by` with `@sun_priest_bot`, `kuzminkdk@gmail.com` and an internal «Клиенты» CRM database in Notion (`425eb8b9-2991-8018-9b78-e871539747ec`), enquiries from `/contact` should be delivered automatically on submit while preserving zero new runtime npm dependencies (ADR 0007), zero cookies/analytics, and a resilient fallback if upstream APIs are unreachable.

## Decision

- Add a Node.js App Router endpoint `POST /api/contact` (`src/app/api/contact/route.ts` backed by pure helpers in `src/lib/contact.ts`). All `/{locale}/**` pages remain statically pre-rendered (`src/proxy.ts` excludes `/api`).
- Protect the endpoint without CAPTCHAs: enforce `application/json` and a 16 KB body limit, check `Origin` against `digital-belarus.by` / `*.vercel.app` in production, apply an offscreen `aria-hidden` honeypot field (`website`) and a `1.2 s` minimum fill-time check (silently dropping bot submissions with `200`), and enforce an in-memory per-IP sliding-window rate limit (`5` requests per `10` minutes).
- Deliver valid submissions in parallel (`Promise.all`) across three channels using built-in Node `fetch` and `node:tls` (no new runtime packages):
    1. **Telegram (`@sun_priest_bot`)** — Bot API `sendMessage` (`parse_mode: HTML`, HTML-escaped) to `TELEGRAM_CHAT_ID` (`760037529`, founder DM).
    2. **E-mail (`kuzminkdk@gmail.com`)** — Resend HTTP API (`RESEND_API_KEY`) or direct Gmail TLS SMTP (`GMAIL_APP_PASSWORD` over `smtp.gmail.com:465`), automatically setting `Reply-To` when the visitor's contact field is an e-mail address.
    3. **Notion («Клиенты»)** — Notion REST API `POST /v1/pages` (`Notion-Version: 2022-06-28`) setting `Имя` (`title`), `Номер телефона` (`rich_text` contact details), `Дата` (Minsk ISO date), `Источник` (`Сайт`), `Статус` (`Не начат`), and writing the full structured brief into the page body blocks.
- Treat delivery as successful (`200`) when at least one direct alert channel (Telegram or e-mail) succeeds, logging any individual channel failure server-side without exposing credentials. If no channel is configured (`503`) or all configured alerts fail (`502`), `ContactForm.tsx` automatically copies the brief text to the clipboard and displays an inline fallback with direct Telegram, e-mail and phone links.
- Update `/privacy` across `ru`, `be` and `en` to disclose encrypted transmission to `/api/contact` and name Vercel, the mail provider / Gmail, Telegram, Notion and the telecom operator as processors.

## Consequences

- Visitors submit enquiries directly on the site with one click and immediate confirmation; no pop-up tab or manual paste is required on the happy path.
- Leads arrive simultaneously in `@sun_priest_bot`, `kuzminkdk@gmail.com` and Notion «Клиенты» without storing personal data on the site's own filesystem or setting cookies.
- Vercel requires server-only secret environment variables (`TELEGRAM_BOT_TOKEN`, `NOTION_API_KEY`, and `RESEND_API_KEY` or `GMAIL_APP_PASSWORD`) alongside non-secret target IDs (`TELEGRAM_CHAT_ID`, `NOTION_CLIENTS_DATABASE_ID`, `CONTACT_EMAIL_TO`).
- Static-only shared hosting without Node.js (see `docs/ops/hoster-by-hosting.md`) would lose `/api/contact` and fall back to the client clipboard/Telegram path unless hosted on Vercel or a Node VPS.

## Alternatives considered

- Keep client-only Telegram paste (ADR 0006) — zero secrets, but higher drop-off for visitors without Telegram open and no automatic e-mail or Notion CRM record.
- Add third-party SDKs (`@notionhq/client`, `resend`, `nodemailer`) — unnecessary bundle and dependency surface when Node 24 `fetch` and `node:tls` cover all three protocols cleanly.
- Third-party form SaaS (Formspree, Web3Forms) — adds another external processor and still requires custom glue for Notion «Клиенты» schema mapping.
