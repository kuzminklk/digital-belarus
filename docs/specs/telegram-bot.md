# Interactive Telegram bot (`@sun_priest_bot`)

Status: implemented (v4.3: webhook + DeepSeek AI assistant + write-only lead forwarding)
Owner: Lead
Related: [contact flow](contact-flow.md) | [decision 0017](../decisions/0017-interactive-telegram-bot.md) | [decision 0016](../decisions/0016-serverless-contact-delivery.md) | [positioning](../design/positioning.md) | [telegram channel](../content/telegram-channel.md)

## Problem

`@sun_priest_bot` («Жрец Солнца») previously only pushed outbound website form notifications (`POST /api/contact`) to the founder (`760037529`) and published posts to `@digital_belarus_sun`. Visitors who opened the bot in direct messages or interacted in group chats / channel comments received no reply. The bot needs to carry out two jobs simultaneously without breaking zero-dependency discipline, demo honesty, or CRM data privacy:

1. **Outbound website lead alerts** — continue delivering `/contact` submissions to `@kuzminklk` (`760037529`).
2. **Interactive studio assistant (DM + groups)** — answer questions about the studio, 10 services, BYN pricing (`−25%` regional / `1.0×` Minsk / `1.3×` complex / `0 BYN` pro bono), 13 demo projects, and work process in Russian, Belarusian, and English using the DeepSeek API; calculate rough estimates; and, when a user explicitly asks, submit a project inquiry one-way to Telegram (`760037529`), e-mail (`kuzminkdk@gmail.com`), and Notion («Клиенты») **with zero read access from Notion or any private database back to the user**.

## Behaviour

1. **Webhook endpoint (`POST /api/telegram/webhook`):**
    - Runs on Node.js (`maxDuration = 60`, Vercel Fluid Compute), requires `application/json` (max 64 KB), and verifies `X-Telegram-Bot-Api-Secret-Token` against `TELEGRAM_WEBHOOK_SECRET` using constant-time comparison (`401` on mismatch, `503` if unconfigured).
    - Schedules `handleTelegramUpdate` inside Next.js `after()` and returns `200 OK` immediately so Telegram never retries slow LLM responses.
    - Deduplicates recent `update_id` values in memory.
2. **Commands & inline navigation (zero LLM cost):**
    - `/start` (with optional `brief` deep link), `/services`, `/projects`, `/prices`, `/brief`, `/contacts`, `/reset`, `/help` — deterministic trilingual (`ru` / `be` / `en`) replies from static public site catalogs.
    - `/start` in DM shows quick inline buttons (`menu:prices`, `menu:projects`, `menu:brief`, `menu:contacts`, website link); `/brief` in groups provides a DM deep-link button (`https://t.me/sun_priest_bot?start=brief`) so visitors do not need to post private phone numbers or e-mail addresses publicly.
3. **DM and group chat routing:**
    - **Direct messages (`private`):** responds to every text message, sends `sendChatAction('typing')`, keeps an ephemeral in-memory per-chat context window (30 min TTL, max 14 turns) plus `reply_to_message` context.
    - **Group chats (`group` / `supergroup`):**
        - Always replies (with `reply_parameters.message_id`) to `@sun_priest_bot` mentions, replies to the bot's own messages, and commands addressed to the bot.
        - Accepts messages posted on behalf of the channel (`Channel_Bot`, ID `136817688`) or anonymous group admin (`GroupAnonymousBot`, ID `1087968824`) while still ignoring real third-party bots and the bot's own messages.
        - In the studio's linked discussion chat (`-1005651508788`, «Чат Цифровой Беларуси»), evaluates non-trivial member messages and auto-forwarded `@digital_belarus_sun` channel posts (`channel_forward` mode, where lead submission is disabled) via DeepSeek without sending `typing`; if no reply is warranted, the model returns `NO_REPLY` and the bot stays completely silent.
        - In external groups, uses a local relevance/channel-comment pre-filter before calling DeepSeek in ambient mode (`NO_REPLY` on casual chatter).
    - **Sun Priest persona & visual identity:**
        - Layers restrained Solar Observatory / Sun Priest mythos (sunlight, dawn, star charts, clearing digital fog, sealed client scrolls) over calm craftsman clarity without obscuring BYN pricing, timelines, or demo honesty.
        - Animated 5-second `640×640` pixel-art avatar (`docs/design/sun-priest-avatar.mp4`, 16-colour Digital Belarus Observatory palette) uploaded via `setMyProfilePhoto`, paired with the Daylight Paper companion chat icon (`docs/design/telegram-chat-icon.png`) uploaded to `-1005651508788` via `setChatPhoto`.
4. **Public-only knowledge base & DeepSeek tool calls (`deepseek-chat`):**
    - Context is assembled strictly from public static site catalogs (`messages/{ru,be,en}.json`, `src/content/pages.ts`, `src/lib/site.ts`), enforcing founder-led voice and demo honesty (all 13 portfolio projects are demo projects; Spadchyna and PraBot have no public live URL).
    - Only two tools are exposed to DeepSeek:
        - `calculate_estimate` — pure local calculation using `src/lib/estimate.ts` matching the website calculator.
        - `submit_project_inquiry` — **write-only** wrapper around `deliverContactSubmission` (`src/lib/contact.ts`). Requires `userConfirmed: true`, `name`, `contact`, and `task`; writes `Источник: Telegram-бот` and `Статус: Не начат` in Notion «Клиенты», alerts founder DM `760037529`, and sends e-mail to `kuzminkdk@gmail.com`.
5. **Strict one-way security & abuse limits:**
    - The codebase contains **zero** Notion read/query/search endpoints, zero e-mail read calls, and zero cross-chat history access.
    - `submit_project_inquiry` returns only a minimal sanitized confirmation (`{submitted: true/false}`) to the LLM — never Notion page IDs, database fields, or secrets.
    - Sliding-window rate limits protect DeepSeek quota and founder channels: 20 AI messages / 10 min per user, 6 ambient AI checks / 10 min per group, and **2 lead submissions / 60 min per user**.
    - Safe HTML sanitizer (`formatTelegramReplyHtml`) escapes raw `<`/`>`/`&`, rejects unsafe `href` schemes, balances tags, splits chunks >3900 chars, and retries as plain text if Telegram returns `400 can't parse entities`.
6. **Privacy disclosure:**
    - `/privacy` across `ru`, `be`, and `en` discloses `@sun_priest_bot` interaction processing via DeepSeek API, absence of an external chat database, and write-only forwarding to Notion.

## Acceptance criteria

- [x] `POST /api/contact` continues notifying `760037529`, e-mail and Notion (`Источник: Сайт`) unchanged.
- [x] `POST /api/telegram/webhook` rejects missing/invalid `X-Telegram-Bot-Api-Secret-Token` with `401` and responds `200` promptly using `after()`.
- [x] Commands, inline buttons, DM dialogue, direct group mentions/replies, and selective ambient group project questions (`NO_REPLY` silence on chatter) all work across `ru`, `be`, and `en`.
- [x] `calculate_estimate` matches `src/lib/estimate.ts` outputs exactly.
- [x] `submit_project_inquiry` delivers to Telegram (`760037529`), e-mail (`kuzminkdk@gmail.com`), and Notion (`Источник: Telegram-бот`), respects confirmation and per-user lead rate limits, and exposes zero DB read capability back to users.
- [x] `/privacy` is updated in exact parity across `ru`, `be`, and `en`.

## Out of scope

- Persistent multi-day conversation database (deliberately omitted to keep zero external chat storage).
- Voice-message transcription or image/document ingestion.
- Any CRM read/lookup features inside the public bot.

## Verification

Unit tests in `tests/telegram-bot.test.ts` and `tests/contact.test.ts` verify webhook secret verification, locale detection, knowledge-base demo honesty, calculator tool math, group/DM classification, HTML sanitization + plain-text fallback, write-only lead delivery, lead rate limits, `NO_REPLY` ambient silence, and per-chat session isolation. Production verification confirms `getWebhookInfo`, `401` rejection without secret, and HTTP `200` on all locales and `/privacy`.
