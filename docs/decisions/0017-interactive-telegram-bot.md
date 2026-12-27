# 0017 — Interactive Telegram bot via Next.js webhook and DeepSeek API

Status: accepted
Date: 2026-12-27

## Context

`@sun_priest_bot` already delivered outbound notifications from `POST /api/contact` (ADR 0016) and published posts to `@digital_belarus_sun`. To make the bot genuinely helpful to visitors in direct messages and group chats (including channel comment threads), it needs to answer questions about studio services, 13 demo projects, and BYN pricing, ask clarifying project questions, and submit a project brief on the user's request — while guaranteeing that no user or prompt injection can ever read data back from the Notion «Клиенты» database, e-mail, or other users' chats, and while keeping zero new runtime npm dependencies (ADR 0007) and zero external chat databases.

## Decision

- Add a Node.js App Router webhook endpoint `POST /api/telegram/webhook` (`src/app/api/telegram/webhook/route.ts`, `maxDuration = 60`) verified with `X-Telegram-Bot-Api-Secret-Token` (`TELEGRAM_WEBHOOK_SECRET`, `timingSafeEqual`). Use Next.js 16 `after()` on Vercel Fluid Compute (`fluid: true`) to return `200 OK` immediately and run DeepSeek + Telegram replies asynchronously.
- Integrate the DeepSeek API (`POST https://api.deepseek.com/chat/completions`, default model `deepseek-chat`, configurable via `DEEPSEEK_MODEL`) using built-in Node `fetch` (`src/lib/deepseek.ts`) — zero extra npm packages.
- Build the studio knowledge base (`src/lib/studio-knowledge.ts`) strictly from public static site catalogs (`messages/{ru,be,en}.json`, `src/content/pages.ts`, `src/lib/site.ts`, `src/lib/estimate.ts`), baking in founder-led voice and demo honesty.
- Support both direct messages and group chats (`src/lib/telegram-bot.ts`):
    - Fast deterministic commands (`/start`, `/services`, `/projects`, `/prices`, `/brief`, `/contacts`, `/reset`, `/help`) and inline buttons without LLM calls.
    - Direct group triggers (`@sun_priest_bot` mention, reply to bot, explicit command) plus a two-stage ambient project-question listener (local relevance/channel-comment filter + DeepSeek `NO_REPLY` sentinel without `typing` indicator) so the bot answers project questions in groups/comments without interrupting casual chatter.
    - Ephemeral in-memory Fluid Compute per-chat session window (30 min TTL, max 14 turns, strictly isolated per `chat_id`) supplemented by Telegram `reply_to_message` context — no external chat database.
- Enforce a **strict one-way write-only CRM boundary**:
    - Expose only two DeepSeek tools: `calculate_estimate` (local pure math) and `submit_project_inquiry` (write-only wrapper over `deliverContactSubmission` in `src/lib/contact.ts`, writing `Источник: Telegram-бот` in Notion «Клиенты», alerting founder DM `760037529`, and e-mailing `kuzminkdk@gmail.com`).
    - Zero Notion/e-mail read endpoints exist in the codebase, and `submit_project_inquiry` returns only a minimal boolean confirmation to the model.
    - Apply per-user chat (`20 / 10 min`), per-group ambient (`6 / 10 min`), and per-user lead submission (`2 / 60 min`) rate limits.
- Update `/privacy` across `ru`, `be`, and `en` to disclose `@sun_priest_bot` and DeepSeek API processing.

## Consequences

- `@sun_priest_bot` serves both website form alerts (`Источник: Сайт`) and interactive Telegram conversations/briefs (`Источник: Telegram-бот`) from the same Vercel deployment with zero additional infrastructure or runtime packages.
- Data exfiltration from Notion «Клиенты» or other visitors' conversations is architecturally impossible even under prompt injection.
- Serverless cold starts clear in-memory session history after inactivity; replying to a prior bot message or channel post still supplies context cleanly.
- Receiving ambient (non-mentioned) messages in group chats requires adding `@sun_priest_bot` as a group admin or disabling Privacy Mode via `@BotFather` (`/setprivacy` → `Disable`); mentions, replies to the bot, and commands work in groups immediately regardless of Privacy Mode.

## Alternatives considered

- Separate long-polling bot process on a VPS — adds always-on server maintenance, deployment pipelines, and cost when Vercel Fluid Compute already hosts `/api/contact`.
- Adding OpenAI / Telegraf / grammY SDKs — adds dependency surface for a handful of JSON HTTP endpoints cleanly handled by Node `fetch`.
- Connecting Upstash Redis / Vercel KV for 24h chat history — adds another external processor and persistent storage of visitor chat transcripts, contradicting the site's minimal-data posture.
