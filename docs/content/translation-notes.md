# Translation notes — «Цифровая Беларусь»

Status: complete (home reset, demo portfolio + multi-page routes)
Owner: content
Related: [i18n spec](../specs/i18n.md) | [ADR 0002](../decisions/0002-next-intl-three-locales.md) | [ADR 0003](../decisions/0003-message-catalogs-as-content.md)

This document is the content policy and reference for the three message catalogues.
It covers the locale model, the structural contract, brand names, voice, glossary,
typography, number/date formatting, known decisions and the quality gates that keep
the catalogues in sync. All site copy lives in [`messages`](../../messages).

## 1. Locale policy

| Locale | File                                         | Role                                                | Brand name          |
| ------ | -------------------------------------------- | --------------------------------------------------- | ------------------- |
| `ru`   | [`messages/ru.json`](../../messages/ru.json) | Primary source of truth, authored first             | «Цифровая Беларусь» |
| `be`   | [`messages/be.json`](../../messages/be.json) | Full native translation/adaptation                  | «Цыфровая Беларусь» |
| `en`   | [`messages/en.json`](../../messages/en.json) | Full English adaptation (not a literal translation) | "Digital Belarus"   |

Rules:

1. **Russian is the source catalogue.** Every key is authored in `ru.json` first; `be` and `en`
   are complete translations — no partial locales, no runtime fallback, no untranslated strings.
2. **Every locale is first-class.** A visitor must be able to read the entire site (home page,
   services hub and the ten service pages, work hub and the thirteen case pages, pricing, calculator,
   studio, FAQ, contact, form errors, privacy page, 404) in their language without losing meaning.
3. **Translations are adaptations.** Belarusian and English copy must read as if written natively for
   the studio: same facts, same promises, same level of detail, but natural syntax and rhythm.
   Do not shorten away meaningful detail; do not add claims that are not in `ru.json`.
4. **User-facing copy never moves into components.** New strings and content arrays go into all three
   catalogues in the same change. See ADR 0003.
5. **Technical and product names are not translated** (see [§6](#6-technical-names-kept-untranslated)).
6. **Dates and numbers are formatted per locale** for display only; underlying numeric values stay identical.

### Workflow when the Russian source changes

1. Edit `messages/ru.json` (and, if a new locale is ever added, the other catalogues).
2. Mirror the change into `messages/be.json` and `messages/en.json` — same key paths, same array
   length and order.
3. Run `pnpm check:i18n` (message parity) and the ICU/plural checks described in [§10](#10-quality-gates).
4. Re-read the changed string in context; a one-word Russian edit can change the grammar of a
   Belarusian or English sentence.

Sync history:

- **26 November 2026** — form keys `contact.form.requestTitle`,
  `contact.form.successNoteFallback` and `contact.form.sendAnother` were added.
- **27 November 2026** — multi-page routes were added: `pages.*` (hub titles/intros and shared
  labels) and `servicePages.*` (intro + `includes` array per service), plus the hub link labels
  `services.openPage`, `services.otherServices`, `cases.openPage`, `cases.otherCases`. That update
  also fixed the three Russian copy issues recorded in §11.
- **7 December 2026 (v3)** — added `mission.*` (mission, vision, vibe, disciplines, pro-bono callout),
  `a11y` theme-switcher labels, `cases` social kind and filter labels, four new portfolio entries
  (`Туристический Волковыск` / `Турыстычны Ваўкавыск` / `Tourist Volkovysk`, `Счастливые люди` /
  `Шчаслівыя людзі` / `Happy People`, `День Ночь` / `Дзень Ноч` / `Day Night`, `Reforma`), updated
  `studio.*` multidisciplinary bio, added the 10th FAQ item and pro-bono contact form options, and
  updated `privacy.sections[2]` for local theme preference storage.
- **7 December 2026 (v3.1)** — expanded `services.items` and `servicePages.*` from 6 to 10 services
  (added `web-apps`, `redesign`, `local-seo`, `design`) with actualised 2026 BYN entry rates and
  `pages.regionalNote`; replaced `pricing.tiers` with `pricing.contexts` (`regional`, `minsk`,
  `social`), added `pricing.calculator.scales` (`regional` `0.75×`, `minsk` `1.0×`, `growth` `1.3×`),
  aligned all 10 `pricing.calculator.types` 1-to-1 with `SERVICE_SLUGS`, updated `nav.pricing`,
  `faq.items[0]`, `contact.form` budget brackets, and `pages.pricing` / `pages.calculator`.
- **9 December 2026 (v3.2)** — added two new live portfolio entries (`Рубенс` / `Рубенс` / `Rubens`
  and `Бухгалтерские услуги` / `Бухгалтарскія паслугі` / `Accounting Consultation`) bringing
  `cases.items` to 10 entries across all three locales.
- **23 December 2026 (v4 — home reset and demo portfolio)** — added the home-only `home` namespace
  (`work`, `prices`, `founder`), `cases.demo`, `cases.demoNote` and `pricing.baseLabel` /
  `pricing.baseTitle` / `pricing.baseIntro`; added three demo projects (`tavkor-plus`, `mell`,
  `brows`), gave all 13 `cases.items` a `slug` and `kind: "demo"`, and moved every `cases.items`
  entry to the demo framing; switched `services.items` to Minsk base prices and rewrote all
  regional/social pricing notes; changed hero, approach, mission, process, why, studio, FAQ, contact,
  footer, page intros and three service-page intros to founder-led first-person voice; renumbered
  `process.index` (`01`), `studio.index` (`03`) and `why.index` (`04`), and changed
  `mission.pillars[2].code` to `03 / TASTE`.
- **23 December 2026 (v4 follow-up)** — Lead corrected the three case `result` lines that still
  claimed live status (`tourist-volkovysk`, `yasna`, `central-park`); mirrored verbatim in be/en
  (`Дэманстрацыйны сацыяльны праект.` / "A demo social project.", `Дэма-праект.` / "A demo
  project.", and the demo-site sentence for `central-park`).

If `ru.json` changes again, repeat the workflow above.

## 2. Structural contract

The three files are **structurally identical** and must stay that way:

- identical key paths, in the same nesting; no extra or missing keys;
- identical array lengths and order (services items, service-page `includes` lists, cases items,
  pricing contexts, calculator scales/types/options/support options, FAQ items, principles, steps,
  hero metrics, marquee items, form option lists, privacy sections);
- identical `pages.*` and `servicePages.*` vocabulary: every route has a title/intro pair, and the
  shared labels (`openCase`, `openService`, `otherServices`, `otherCases`, `allServices`, `allCases`,
  `included`, `priceFrom`, `regionalNote`, `termLabel`, `whatNext`, `startProject`, `ctaIntro`,
  eyebrow labels) are reused across pages rather than duplicated;
- identical values for language-independent data:
    - `id`, `icon`, `kind`, `year`, `slug`, `index`, `num`, `code`;
    - `liveUrl`, `telegram`, `telegramUrl`, `githubUrl`, `personalUrl`, `coordinates`;
    - `brandLatin`, `currency`;
    - numeric `multiplier`, `price` and `days` fields in `pricing.calculator`;
    - stack/tag product names (`Next.js`, `TypeScript`, `LLM`, `RAG`, `CRM`, …);
    - `cases.items[].kind` is `demo` for all 13 items; `mission.pillars[2].code` is `03 / TASTE`;
- identical ICU placeholders: `{year}` in `footer.rights` and
  `{days, plural, …}` in `pricing.calculator.term`;
- preserved intentional empty strings: `cases.items[].liveUrl` is empty **by contract** for
  `spadchyna` and `prabot` (no public deployment URL yet), not missing copy;
- `cases.items[].slug` must match `CASE_SLUGS` in `src/content/pages.ts`. The three new items are
  appended in catalogue order (`tavkor-plus`, `mell`, `brows`); page display order is controlled by
  `caseRank`, not by catalogue order.

Explicit, documented exceptions where values differ between locales:

| Key                                                   | ru                                                                                                                                              | be                                                                                                                                            | en                                                                                                                                          | Why                                                                                           |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `common.brand`                                        | Цифровая Беларусь                                                                                                                               | Цыфровая Беларусь                                                                                                                             | Digital Belarus                                                                                                                             | Brand localization                                                                            |
| `common.brandShort`                                   | `ЦБ`                                                                                                                                            | `ЦБ`                                                                                                                                          | `DB`                                                                                                                                        | Brand abbreviation may be localized (Lead decision)                                           |
| `meta.*`, all prose                                   | RU                                                                                                                                              | BE                                                                                                                                            | EN                                                                                                                                          | Translation                                                                                   |
| `pricing` price strings, `contact.form.budgetOptions` | `2 500`                                                                                                                                         | `2 500`                                                                                                                                       | `2,500`                                                                                                                                     | Locale number formatting                                                                      |
| `privacy.updated`                                     | 26 ноября 2026                                                                                                                                  | 26 лістапада 2026                                                                                                                             | 26 November 2026                                                                                                                            | Date formatting                                                                               |
| project names                                         | Рубенс, Бухгалтерские услуги, Туристический Волковыск, Счастливые люди, День Ночь, Reforma, Ясна, Спадчына, ПраБот, Тавкор Плюс, Mell, Ох Брови | Рубенс, Бухгалтарскія паслугі, Турыстычны Ваўкавыск, Шчаслівыя людзі, Дзень Ноч, Reforma, Ясна, Спадчына, ПраБот, Таўкар Плюс, Mell, Ох Бровы | Rubens, Accounting Consultation, Tourist Volkovysk, Happy People, Day Night, Reforma, Yasna, Spadchyna, PraBot, Tavkor Plus, Mell, Oh Brovi | Localised / transliterated project titles; demo brands follow the live project sites (see §9) |

> The current parity script (`scripts/check-i18n.mjs`) compares structure, numeric/boolean literals,
> ICU placeholder names and empty-string rules, but not prose values, so `ЦБ` vs `DB` passes as-is.
> If the script ever gains strict string-invariant checks, `common.brandShort` must be whitelisted:
> it is the only string leaf whose translated value is an accepted divergence rather than data.
> Everything else in the "identical data" list above must be compared strictly.

## 3. Brand-name handling

| Context                           | ru                                 | be                                 | en                                       |
| --------------------------------- | ---------------------------------- | ---------------------------------- | ---------------------------------------- |
| Brand / site name                 | Цифровая Беларусь                  | Цыфровая Беларусь                  | Digital Belarus                          |
| Latin brand (`common.brandLatin`) | Digital Belarus                    | Digital Belarus                    | Digital Belarus                          |
| Short mark (`common.brandShort`)  | ЦБ                                 | ЦБ                                 | DB                                       |
| Footer legal line                 | «Цифровая Беларусь»                | «Цыфровая Беларусь»                | Digital Belarus                          |
| Form message title                | Заявка с сайта «Цифровая Беларусь» | Заяўка з сайта «Цыфровая Беларусь» | Enquiry from the Digital Belarus website |

Rules:

- The Belarusian brand is written **«Цыфровая Беларусь»** (the spelling fixed by the Lead), even though
  the regular Belarusian adjective for "digital" is `лічбавы`. Keep the brand spelling untouched —
  do not "correct" it to «Лічбавая Беларусь».
- In running copy translate the _adjective_, not the brand: ru «цифровые продукты» →
  be «лічбавыя прадукты» → en "digital products". The footer tagline is now «Інжынерная студыя
  лічбавых прадуктаў з Мінска.» / "An engineering studio for digital products in Minsk." (the
  observatory metaphor survives in `hero.mapCaption` and `notFound`).
- `common.brandLatin` is never translated. The header/footer wordmark reads it in every locale by design.
- Keep «ёлочки» (guillemets) around the brand in legal copy in ru/be; in English use plain text.
- Do not translate or alter `@kuzminklk`, URLs, the personal site URL or the GitHub handle.
- "Беларусь" stays «Беларусь» in be; in en "Belarus"; the country adjective is «беларускі» (be) —
  note the single `с`, unlike Russian «белорусский», and "Belarusian" (en).
- **Demo-project names (v4).** `Тавкор Плюс` → be «Таўкар Плюс» → en "Tavkor Plus" (following the
  project's own localised sites); `Mell` stays `Mell` in all locales; `Ох Брови` → be «Ох Бровы»
  (Belarusian spelling of `бровы`) → en "Oh Brovi" (the project's Latin brand). The legal form
  `ООО` in the vision pillar is «ТАА» in be and "LLC" in en.

## 4. Voice and tone

The studio voice, in all locales:

- **Plain-spoken and confident.** Short sentences, concrete promises, zero agency clichés
  (no "cutting-edge", "seamless", "unleash", "digital transformation journey").
- **Specific over decorative.** Numbers, terms and deliverables instead of adjectives:
  a fixed quote, a week, a month of edits, 30% / 70%.
- **Second person, direct address.** We speak to one client ("вы" / "you"), never to "users" or "customers"
  in the abstract.
- **No hype, no exclamation marks, no emoji.** Em dashes and full stops carry the rhythm.
- **Founder-led first person.** Since the home reset (23 December 2026) the studio speaks as its
  founder: `я` in ru, masculine first-person singular forms in be (`праектую`, `гатовы`, `скажу`),
  and "I" in en across hero, approach, mission, process, why, studio, FAQ, contact, footer, page
  intros and service-page intros. Where `ru.json` deliberately keeps a plural or neutral
  construction (`pricing.note` «фиксируем», `process.steps[2]` and `faq.items[5]` «согласуем»,
  the privacy policy), mirror that construction instead of forcing "I".
- **Honest about limits.** Every portfolio entry is a demo project: label it «Демо-проект» /
  «Дэма-праект» / "Demo project", describe it as demonstration work, and never imply a commercial
  case study or a client testimonial. Estimates remain labelled as estimates.
- Headings are split into `title` + `titleAccent` (rendered as one display line, accent in italic).
  Always translate them **as a single phrase** and check that concatenation stays grammatical
  (for example ru «Прозрачно, без» + «сюрпризов» → en "Transparent, with no" + "surprises").

### Russian (source)

The Lead's copy is the reference: understated, direct, slightly dry. Keep it as the benchmark for
meaning and tone when adapting.

### Belarusian (`be`)

- Natural literary Belarusian, not a word-by-word calque; avoid Russianisms:
  `смета` → **каштарыс**, `поддержка` → **падтрымка**, `договор` → **дагавор**, `вывеска` → **шыльда**,
  `менеджер` → **менеджар**, `админка` → **панэль адміністратара**, `подвал` → **футар**,
  `хостинг` → **хостынг**, `заказ` → **замова**, `отзыв` → **водгук**, `отчёт` → **справаздача**.
- Correct orthography everywhere: `ў`, `і`, `ё`; never Russian `и`, `щ`, `ъ`.
  Typographic apostrophe `’` after prefixes and before `е/ё/ю/я/і` (`аб’ём`, `з’яўляцца`, `прэв’ю`,
  `сузор’е`) — never a straight `'`.
- Direct address uses «вы»; a capital «Вы» appears only at the start of a sentence, exactly as in the
  Russian source.
- The founder-led first-person voice uses masculine forms: present-tense verbs are ungendered
  (`праектую`, `збіраю`), while short adjectives and past/conditional forms agree with the male
  founder (`гатовы`, `скажу`, `зафіксую`). Do not introduce «мы» where `ru.json` uses «я».
- Keep sentence length close to the Russian so the display typography and card heights do not break.
- Avoid bureaucratese; prefer verbs to stacked verbal nouns.
- Technical names keep Latin script (see §6); abbreviations: **ШІ** (штучны інтэлект), **БР**-style
  abbreviations are not used for currency — always `BYN`.
- Note: Belarusian has no `и`/`щ`/`ъ`; a spell-check pass for those three characters is a fast smoke test.

### English (`en`)

- **British English throughout**: enquiry (not inquiry), catalogue (not catalog), organisation,
  localise, centre, human-centred, mark-ups, petrol stations, e-mail. Keep one spelling system; do
  not mix US forms.
- Understated B2B register: precise, confident, active voice. Contractions are allowed sparingly
  ("I don’t", "you’re") — the Russian source is informal-professional, not corporate-stiff.
- Founder-led voice: use "I" wherever `ru.json` uses «я»; keep "we" only where the Russian source
  keeps a plural or neutral construction (pricing, privacy, a few process/FAQ sentences).
- Prefer verbs and concrete nouns: "I fix the quote", not "quotations are fixed".
- "quote" = the fixed price of a project (`смета`); "estimate" = the calculator's preliminary figure.
- "plan" = pricing tier (`тариф`); "tier" is acceptable in technical comments only.
- No American sales words ("awesome", "supercharge", "rockstar"), no rhetorical questions beyond the
  ones in the source.
- Headings are sentence fragments — capitalise only the first word (sentence case), except product
  names and proper nouns.

## 5. Glossary (RU → BE → EN)

Core terms used by the site. Use these translations consistently; if a new string uses a synonym,
check this table first.

| Russian (source)        | Belarusian              | English                     | Notes                                                             |
| ----------------------- | ----------------------- | --------------------------- | ----------------------------------------------------------------- |
| сайт                    | сайт                    | website / site              | "сайт" is the normal Belarusian word                              |
| заявка                  | заяўка                  | enquiry                     | British "enquiry"; never "inquiry"                                |
| смета                   | каштарыс                | quote                       | "смета" is a Russianism in be; calculator output uses "estimate"  |
| фиксированная смета     | фіксаваны каштарыс      | fixed quote                 | Key selling point, keep the wording stable                        |
| тариф                   | тарыф                   | plan                        | Pricing tier name                                                 |
| бот / Telegram-бот      | бот / Telegram-бот      | bot / Telegram bot          | Product name kept in Latin script                                 |
| ИИ                      | ШІ (штучны інтэлект)    | AI                          | "ШІ" is the Belarusian abbreviation                               |
| нейросеть               | нейронная сетка         | neural network              | Used in the FAQ answer about AI                                   |
| под ключ                | пад ключ                | turnkey                     | Tier name «Под ключ» → «Пад ключ» → "Turnkey"                     |
| студия                  | студыя                  | studio                      | «студия» in be is «студыя»                                        |
| запуск                  | запуск                  | launch                      | "launch" also for going live                                      |
| поддержка               | падтрымка               | support                     | Post-launch support                                               |
| сопровождение           | суправаджэнне           | ongoing support             | Unlike one-off "падтрымка"                                        |
| договор                 | дагавор                 | contract                    | "by contract" / "under contract"                                  |
| каталог                 | каталог                 | catalogue                   | British spelling in en                                            |
| воронка                 | варонка                 | funnel                      | Reserved for future copy; not in current catalogue                |
| вёрстка                 | вёрстка                 | front-end build / markup    | "build" in case copy, "markup" if precise                         |
| правки                  | праўкі                  | edits                       | "a month of edits"                                                |
| сдача (проекта)         | здача                   | handover                    | "after handover"                                                  |
| доработки               | дапрацоўкі              | refinements                 | "edits and refinements"                                           |
| бриф                    | брыф                    | brief                       | Short intake conversation                                         |
| прототип                | прататып                | prototype                   | Structure prototype                                               |
| ориентир                | арыенцір                | indication / starting point | Prices are "starting points"                                      |
| дашборд                 | дашборд                 | dashboard                   | Kept as-is                                                        |
| интеграция              | інтэграцыя              | integration                 |                                                                   |
| автоматизация           | аўтаматызацыя           | automation                  |                                                                   |
| консультант (ИИ-)       | кансультант (ШІ-)       | assistant (AI)              | "AI assistant"                                                    |
| живой проект            | жывы праект             | live project                | Case label                                                        |
| концепт                 | канцэпт                 | concept                     | Case label; see §9                                                |
| кейс                    | кейс                    | case study                  | "View case study"                                                 |
| стек                    | стэк                    | stack                       |                                                                   |
| домен                   | дамен                   | domain                      |                                                                   |
| хостинг                 | хостынг                 | hosting                     | Attested Belarusian form (hosting providers use it)               |
| доступы                 | доступы                 | access                      |                                                                   |
| исходники               | зыходнікі               | source code                 |                                                                   |
| оплата                  | аплата                  | payment                     |                                                                   |
| заказ                   | замова                  | order                       | "замовіць" = to order; "заказ" avoided                            |
| корзина                 | кошык                   | cart                        |                                                                   |
| доставка                | дастаўка                | delivery                    |                                                                   |
| отзыв                   | водгук                  | review                      |                                                                   |
| отчёт                   | справаздача             | report                      |                                                                   |
| цель                    | мэта                    | goal                        | "analytics and goals"                                             |
| звонок                  | званок                  | call                        |                                                                   |
| встреча                 | сустрэча                | meeting                     |                                                                   |
| менеджер                | менеджар                | manager                     | Also "middleman" in `менеджеры-посредники`                        |
| разработчик             | распрацоўшчык           | developer                   |                                                                   |
| дизайнер                | дызайнер                | designer                    |                                                                   |
| команда                 | каманда                 | team                        |                                                                   |
| клиент                  | кліент                  | client                      |                                                                   |
| лендинг                 | лендынг                 | landing page                |                                                                   |
| интернет-магазин        | інтэрнэт-крама          | online shop                 | "shop" = «крама»                                                  |
| корпоративный сайт      | карпаратыўны сайт       | corporate website           |                                                                   |
| аналитика               | аналітыка               | analytics                   |                                                                   |
| дизайн-система          | дызайн-сістэма          | design system               |                                                                   |
| маркетплейс             | маркетплейс             | marketplace                 |                                                                   |
| ТЗ                      | тэхнічнае заданне       | specification               | "no forty-page specifications"                                    |
| оферта                  | аферта                  | offer                       | "not an offer"                                                    |
| вилка (цен)             | дыяпазон кошту          | range                       | Literal «відэльца» rejected as a false friend                     |
| вывеска / шильда        | шыльда                  | sign                        | "the sign above the door"                                         |
| наценка                 | нацэнка                 | mark-up                     | "agency mark-up"                                                  |
| чёрный ящик             | чорная скрыня           | black box                   | «скрыня» is feminine in be                                        |
| обсерватория            | абсерваторыя            | observatory                 | Brand metaphor                                                    |
| созвездие               | сузор’е                 | constellation               | Apostrophe: «сузор’е»                                             |
| орбита                  | арбіта                  | orbit                       |                                                                   |
| пиксельная вышивка      | піксельная вышыўка      | pixel embroidery            | Ornament identity                                                 |
| страница                | старонка                | page                        |                                                                   |
| фото                    | фота                    | photo                       | «фотаздымак» = photograph                                         |
| удалённо                | аддалена                | remote                      |                                                                   |
| подвал (сайта)          | футар                   | footer                      | Web jargon is acceptable in be                                    |
| услуга                  | паслуга                 | service                     | Nav item and detail-page eyebrow «Паслуга» / "Service"            |
| страница услуги         | старонка паслугі        | service page                | Hub → detail navigation                                           |
| раздел / хаб            | раздзел / хаб           | hub / section               | Services and Work hub pages; «хаб» is acceptable web jargon in be |
| страница кейса          | старонка кейса          | case page / case study page | `pages.openCase`, `cases.openPage`                                |
| подробнее об услуге     | падрабязней пра паслугу | more about the service      | CTA link to a service page                                        |
| открыть страницу кейса  | адкрыць старонку кейса  | open the case study         | CTA link to a case page                                           |
| тарифы                  | тарыфы                  | pricing                     | Nav item and hub title; singular «тариф» = plan                   |
| калькулятор             | калькулятар             | calculator                  | Nav item and hub title                                            |
| что входит              | што ўваходзіць          | what’s included             | Service-page `includes` heading                                   |
| стоимость               | кошт                    | price                       | Label above a service-page price (`pages.priceFrom`)              |
| срок                    | тэрмін                  | timeline                    | Service-page label (`pages.termLabel`)                            |
| что дальше              | што далей               | what happens next           | CTA-band heading                                                  |
| другие услуги           | іншыя паслугі           | other services              | Cross-link label                                                  |
| другие проекты          | іншыя праекты           | other projects              | Cross-link label                                                  |
| все услуги              | усе паслугі             | all services                | Hub link                                                          |
| все проекты             | усе праекты             | all projects                | Hub link                                                          |
| главная                 | галоўная                | home                        | Breadcrumb/page label                                             |
| расскажите о задаче     | раскажыце пра задачу    | tell us about your project  | CTA button; EN uses "project", not a literal "job"                |
| проект / проекты        | праект / праекты        | project / work              | Nav «Проекты» renders as "Work" in en for tone                    |
| демо-проект             | дэма-праект             | demo project                | Portfolio label (`cases.demo`, `pages.caseEyebrow`)               |
| демонстрационный проект | дэманстрацыйны праект   | demonstration project       | Case-page disclaimer (`cases.demoNote`)                           |
| отзыв клиента           | водгук кліента          | client review               | Never claimed for demo work                                       |
| открыть демо            | адкрыць дэма            | open demo                   | External-link CTA on case pages (`cases.visit`)                   |
| открыть кейс            | адкрыць кейс            | open case study             | Card CTA (`cases.viewCase`); `pages.openCase` adds "the"          |
| инженерная студия       | інжынерная студыя       | engineering studio          | Core positioning since v4                                         |
| соло-студия             | сола-студыя             | solo studio                 | Growth path in `mission` / `home.founder`                         |
| инженерная компания     | інжынерная кампанія     | engineering company         | Vision pillar (`mission.pillars[1]`)                              |
| ООО                     | ТАА                     | LLC                         | Belarusian legal form in the vision pillar                        |
| миссия                  | місія                   | mission                     | `mission`, `home.founder.missionLabel`                            |
| видение                 | бачанне                 | vision                      | `mission`, `home.founder.visionLabel`                             |
| вкус                    | густ                    | taste                       | `mission.titleAccent` (replaced «настрой» / "vibe")               |
| базовый прайс           | базавы прайс            | base prices                 | Minsk base-list heading (`pricing.baseLabel`)                     |
| стартовая цена          | стартавая цана          | starting price              | Minsk base; regions get −25%                                      |
| ключевые цены           | ключавыя цэны           | key prices                  | Home prices section label (`home.prices.label`)                   |
| напрямую                | напрамую                | directly                    | «работаю напрямую» / "I work directly"                            |

## 6. Technical names kept untranslated

The following are written the same way in all three catalogues (Latin script, original spelling):

- Platforms and products: **Telegram**, **Telegram-бот**, **Viber**, **Mini Apps**,
  **Telegram Mini App**, **Instagram**, **GitHub**, **QR-код**.
- Stack and technology: **Next.js**, **TypeScript**, **JavaScript**, **Python**, **HTML**, **CSS**,
  **CRM**, **LLM**, **RAG**, **LLM/RAG** in the AI context, **Webhooks**, **Dashboard**,
  **E-commerce**, **SEO**, **LQIP**.
- Data and identifiers: **BYN**, **RU · BE · EN**, `@kuzminklk`, all URLs, all `id` fields.
- Tag `Метрика` is treated as the Metrica analytics product: «Метрыка» (be), "Metrica" (en);
  it is deliberately not expanded to "Yandex Metrica" so the copy makes no vendor claim.
- "cookies" is a technical term, but Belarusian copy uses the standard localised form **кукі**;
  English keeps "cookies".

## 7. Typography and punctuation

| Rule            | ru / be                                                                                                                            | en                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Quotation marks | «ёлочки»                                                                                                                           | “curly double”                                      |
| Apostrophe      | typographic `’` (be only)                                                                                                          | typographic `’` in contractions/possessives         |
| Dash            | spaced em dash —                                                                                                                   | spaced em dash —                                    |
| Ranges          | unit ranges take an en dash: `1–4 тыдні`, `30–40 хвілін`; the budget select keeps the source's spaced em dash: `3 000 — 7 000 BYN` | same style: `1–4 weeks`, `3,000 — 7,000 BYN`        |
| Compound words  | hyphen: `Telegram-бот`, `інтэрнэт-крама`, `E-commerce`                                                                             | hyphen where standard: "front-end build", "mark-up" |
| Ellipsis        | single character `…`                                                                                                               | single character `…`                                |
| Percent         | attached: `30%`, `100%`                                                                                                            | attached: `30%`, `100%`                             |
| Straight quotes | never                                                                                                                              | never                                               |

Additional rules:

- No trailing full stops in labels, buttons, headings, list items or metric captions; full stops in
  sentences, paragraphs and FAQ answers.
- Headings (`title`, `titleAccent`, section labels) are fragments: no final punctuation, sentence case
  in English, normal Belarusian capitalisation.
- Use `ё` everywhere it belongs in ru/be; do not substitute `е`.
- Keep the brand and product capitalisation exactly: Telegram, GitHub, Viber, Next.js, BYN.

## 8. Numbers, currency, dates, times

- **Thousands separator:** a space in ru and be (`1 500`, `7 900`, `15 000`); a comma in en
  (`1,500`, `7,900`, `15,000`). The numeric values themselves never change.
- **Currency:** always the ISO code `BYN` after the amount: `ад 2 500 BYN` / "from 2,500 BYN".
  Never `р.`, `руб.` or `₽`. Tier prices are split across `price` + `pricePrefix` + `currency`
  because the component renders them; do not fold the currency into `price`.
- **Percentages:** `30%`, `70%`, `100%` — no space, no decimal comma differences.
- **Durations:** `1–2 тыдні` / "1–2 weeks"; `ад 6 тыдняў` / "from 6 weeks"; the calculator formats
  day counts through ICU plural (`1 дзень`, `2 дні`, `5 дзён`; "1 day", "2 days").
- **Dates:** day + month + year, no comma. ru `26 ноября 2026`, be `26 лістапада 2026`,
  en `26 November 2026` (British order). Month names are lowercase in ru/be, capitalised in en.
- **Times:** 24-hour clock, en dash between times, no spaces: `9:00–20:00`.
  Weekdays: `пн–пт` (ru/be), `Mon–Fri` (en).
- **Decimal separators:** comma in ru/be, point in en — relevant only if fractional numbers ever
  appear; the current copy has none outside the plural test.

## 9. Known decisions and edge cases

1. **Demo projects, not commercial cases.** `cases.items[].kind` is the machine value `demo` in every
   locale, and all 13 items are labelled «Демо-проект» / «Дэма-праект» / "Demo project"
   (`cases.demo`, `pages.caseEyebrow`). `cases.note`, `cases.demoNote` and `home.work.note` state
   plainly that the portfolio is demonstration work — not commercial case studies or client reviews —
   and that paid work will appear as it launches. The `tourist-volkovysk`, `yasna` and `central-park`
   result lines were rewritten to demo status in the v4 follow-up. The legacy `live`, `social` and
   `concept` labels and their filter keys remain in the catalogues but are no longer used by the UI.
2. **Case names.** Belarusian keeps the Cyrillic names «Ясна», «Спадчына», «ПраБот» and «Ох Бровы»;
   English transliterates them as **Yasna**, **Spadchyna**, **PraBot** and **Oh Brovi** so Latin-script
   readers can search for them. `Тавкор Плюс` follows the project's own sites as «Таўкар Плюс» /
   "Tavkor Plus"; `Mell` is unchanged in all locales. "Central Park" is a proper name and stays
   unchanged in all locales. Although the live Oh Brovi site displays `ОХ БРОВИ` in every locale, the
   Belarusian catalogue uses «Ох Бровы» so `be.json` contains no Russian-only `и`.
3. **Volkovysk / Vawkavysk.** «Волковыск» → be «Ваўкавыск» → en "Vawkavysk" (the Belarusian
   romanisation used on English Wikipedia and road signs). The live deployment URL still uses the older
   spelling `central-park-volkovysk.vercel.app`; this is a domain, not copy, so it is untouched.
4. **«Метрика» tag.** Treated as the analytics product Metrica; not expanded to a vendor name.
5. **cookies.** ru keeps the Latin term, be localises to «кукі», en "cookies"; the privacy section
   heading is «Кукі і аналітыка» / "Cookies and analytics".
6. **ИИ / ШІ / AI.** The Russian abbreviation `ИИ` is never carried into be or en; Belarusian uses
   `ШІ` (штучны інтэлект), English "AI". `ИИ-направление` → «ШІ-кірунак» → "AI capability".
7. **смета vs estimate.** The project price is a "quote" (fixed), the calculator figure is an
   "estimate" (preliminary). Both are «каштарыс» in Belarusian; context makes the distinction clear.
8. **заказ → замова.** E-commerce copy uses «замова» / "order"; never «заказ» in be.
9. **админка → панэль адміністратара.** Avoids the Russianism; in EN "admin panel" / "admin chat".
10. **хостинг → хостынг** in be (attested form on Belarusian hosting sites), "hosting" in en.
11. **ТЗ → тэхнічнае заданне.** The abbreviation is expanded in Belarusian for readability; English
    uses "specifications".
12. **"no black box" idiom.** be «чорная скрыня» (feminine), en "black box"; keep the metaphor.
13. **"sign above the door" idiom.** ru «вывеска» → be «шыльда»; en keeps the image.
14. **"вилка" (price range).** ru colloquialism is rendered as «дыяпазон кошту» / "range" — the literal
    «відэльца» would be a false friend in Belarusian.
15. **"Под ключ" as a tier name.** «Пад ключ» / "Turnkey" — do not change to «Пад ключ» quotes or
    "All-inclusive"; the tier name is a brand-adjacent term.
16. **Empty `liveUrl`.** `cases.items[].liveUrl` is empty by contract for `spadchyna` and `prabot` —
    those demo projects have no public deployment URL. Every other case has an `https://` URL, and
    the case page renders the external-link button only when `liveUrl` is non-empty.
17. **Plural categories.** ru and be need `one/few/many/other`; en needs `one/other`.
    Belarusian forms: `# дзень`, `# дні`, `# дзён`, `# дня` (fractions/other).
    Verified with FormatJS/`Intl.PluralRules` for 1, 2, 5, 11, 21, 22, 25 and 1.5.
18. **`{year}`** in `footer.rights` is an ICU placeholder, not a literal; do not replace it with a
    hard-coded year.
19. **Privacy wording.** The form never posts to a server; the copy must keep the explanation
    (text composed in the browser, copied to the clipboard, opened in Telegram). This is a legal and
    product-accuracy statement, not marketing — translate precisely.
20. **Form message title** (`contact.form.requestTitle`) is the first line of the composed Telegram
    message, not visible UI; keep the brand and the phrase "Заявка с сайта / Enquiry from the …
    website".
21. **Multi-page vocabulary.** `pages.*` holds hub titles/intros and the labels shared by detail
    pages and CTA bands. Page titles mirror the navigation vocabulary in each locale: ru «Проекты» /
    «Тарифы» / «Студия», be «Праекты» / «Тарыфы» / «Студыя», en "Work" / "Pricing" / "Studio" — do
    not introduce a second synonym for the same route.
22. **`pages.startProject`** is the primary CTA band button, so English uses "Tell us about your
    project" rather than a literal "job"; elsewhere "job" and "project" are used according to
    context, as in the existing copy.
23. **Eyebrow labels are singular**: «Паслуга» / "Service" and «Праект» / "Project" sit above a
    detail-page H1. Do not pluralise them in the catalogue; the surrounding page provides the count.
24. **Service-page `includes` lists** are sentence-case fragments without trailing periods in be/en
    (they render as a checklist). Keep them parallel: noun phrases, no "мы робім" / "we do" prefixes.
25. **`pages.priceFrom`** is «Стоимость» / «Кошт» / "Price" — a label above the price value, not a
    "from" phrase. The `from` prefix (`от` / `ад` / "from") is already inside `services.items[].price`
    (`от 1 200 BYN` / `ад 1 200 BYN` / "from 1,200 BYN").
26. **Route headings are generated assets.** Display headings are rendered as pixel-serif masks by
    `scripts/generate-pixel-type.py`. Content owns the strings; after any heading copy change the
    masks/manifest must be regenerated for ru, be and en (outside the content scope — flag it to the
    owner of the design assets).
27. **Home page namespace.** `home.work`, `home.prices` and `home.founder` hold home-page-only copy
    for the lean home page. `home.founder` reuses `studio.founderName`, `studio.founderRole`,
    `studio.founderBio`, `studio.portraitAlt` and `studio.facts`, so a studio bio edit applies to both
    places. `home.work.intro` refers to "four works" to match `FEATURED_CASE_SLUGS` in
    `src/content/pages.ts`; update the intro if that list changes.
28. **Base Minsk prices vs regional and social rates.** `services.items[].price` lists Minsk base
    rates (`от 1 200 BYN` / `ад 1 200 BYN` / "from 1,200 BYN", and so on). Small businesses in the
    regions get −25% and social/cultural projects are on special terms; that qualification is repeated
    in `services.note`, `pricing.baseIntro`, `home.prices.intro`, `pages.services.intro`,
    `pages.pricing.intro` and `pages.regionalNote`. Calculator multipliers stay `regional` 0.75,
    `minsk` 1, `growth` 1.3; the social context stays `0 BYN`.
29. **Case slugs and order.** Every case item carries `slug` (identical across locales) and
    `kind: "demo"`. Existing items keep their order and gain `slug` at the end; the three appended
    items (`tavkor-plus`, `mell`, `brows`) start with `slug`, mirroring `ru.json` key order. Catalogue
    order is not display order — `caseRank`/`CASE_SLUGS` in code decides that.
30. **`title` + `titleAccent` pairs.** Join with a space and check the result as one phrase:
    `home.work` «Проекты, которые» + «можно открыть» / "Projects you can" + "open"; `home.prices`
    «Сколько это» + «стоит» / "What it" + "costs"; `home.founder` «Один инженер —» + «полный цикл» /
    "One engineer —" + "the full cycle"; `mission` «Миссия, видение и» + «вкус» / "Mission, vision
    and" + "taste".
31. **Residual plural voice.** A few strings stay in the studio's plural or neutral voice in
    `ru.json` (parts of pricing, process, FAQ and the privacy policy); be and en mirror them rather
    than mixing "I" into a sentence the Russian source keeps plural.
32. **Asset follow-up.** The home reset changed `meta.description`, `meta.ogAlt`, `hero.*`, `footer.*`,
    `pages.*` intros and service-page intros, and added `home.*` / new `case.*` headings. Open Graph
    images and pixel-type masks are generated from the catalogues and must be refreshed after the
    copy is frozen (outside content scope).

## 10. Quality gates

Before marking a content change done:

1. `pnpm check:i18n` (`scripts/check-i18n.mjs`) — structure parity across the three catalogues:
   identical key paths, types and array lengths, identical numeric/boolean literals, identical ICU
   placeholder names, no unexpected empty strings, no TODO/lorem leftovers. It does not compare prose
   values, so brand names, prices, dates and project names can differ per locale as documented above.
2. `python3 -c "import json; json.load(open('messages/be.json')); json.load(open('messages/en.json'))"`
   — strict JSON validity (also run for `ru.json`).
3. ICU smoke test with FormatJS (the parser behind next-intl): parse and format every string with
   `{year: 2026, days: 3}`, then verify plural outputs for 1/2/5 days in each locale.
4. `prettier --check messages/be.json messages/en.json` — the two translated catalogues are
   Prettier-clean (tab indent, 100 columns).
5. Human review: read the changed string in all three languages next to each other; check the
   rendering context (heading accent, button width, card height).

Verification results:

**Pass 1 — landing page (26 November 2026):**

- 491 string leaves in each catalogue; `node scripts/check-i18n.mjs` → “i18n catalogs are in sync
  (ru, be, en; 491 strings)”.
- 0 problems and 0 warnings from the temporary deep-parity check; types, array lengths, IDs, URLs,
  numeric values, tech tags and ICU placeholders match `ru.json`.
- ICU parse/format: 1 473 strings across the three catalogues, 0 errors.
- Plural check: ru `1 день / 2 дня / 5 дней`, be `1 дзень / 2 дні / 5 дзён`, en `1 day / 2 days`.
- No Russian `и/щ/ъ` characters or untranslated Russian words in `be.json`; the only Latin-script
  tokens in `be.json` are the technical names listed in §6.
- No straight quotes or apostrophes in any catalogue.

**Pass 2 — multi-page routes (27 November 2026):**

- Source diff against the committed `ru.json`: 69 new structure paths (63 strings), 0 changed and 0
  removed old strings — existing translations stayed valid.
- 554 string leaves in each catalogue; `node scripts/check-i18n.mjs` → “i18n catalogs are in sync
  (ru, be, en; 554 strings)”.
- 0 problems and 0 warnings from the deep-parity check; new `pages.*`/`servicePages.*` key order,
  types and array lengths match `ru.json` (`includes` arrays are 4 items in every locale) and no
  existing translation changed.
- ICU parse/format: 1 662 strings across the three catalogues, 0 errors; plural outputs unchanged and
  correct for ru/be/en.
- `git diff` reviewed: only additions plus the two required trailing-comma lines; no formatting churn
  in existing content.
- BE pass includes the ў/ў preposition audit, Russian-only letter scan, Latin-token allowlist and
  straight-apostrophe scan on the new copy; EN pass includes the British-spelling scan.

**Pass 3 — home reset and demo portfolio (23 December 2026):**

- Source diff against `HEAD` (`git diff messages/ru.json`): 81 new leaf paths and 103 changed leaf
  paths (100 in the initial reset plus the three demo-status result corrections in the follow-up),
  0 removed. Every one is mirrored in `be.json` and `en.json`; all unchanged BE/EN leaves are
  identical to the previous catalogues, including the compact formatting of `hero.metrics`,
  `studio.facts` and the `pricing.calculator` option arrays.
- 827 string leaves in each catalogue; `node scripts/check-i18n.mjs` → “i18n catalogs are in sync
  (ru, be, en; 827 strings)”.
- Strict JSON parse and `prettier --check messages/be.json messages/en.json` pass; flattened key order
  is identical to `ru.json` in both locales.
- All 13 `cases.items` share `slug`, `kind: "demo"`, `year`, `liveUrl` and `stack`; `liveUrl` stays
  empty only for `spadchyna` and `prabot`; the three new items are appended in the same order. Base
  Minsk prices (`1 200 / 3 200 / 1 000 / 1 600 / 1 200 / 2 800 / 800 / 600 / 1 000 / 800 BYN`) match
  across locales.
- `tests/pages.test.ts` passes (13 unique demo slugs, `kind: "demo"`, catalog/service alignment).
- ICU parse/format with `{year: 2026, days: 3}`: 6 placeholder strings across the catalogues, 0
  errors; plural outputs: ru `1 день / 2 дня / 5 дней`, be `1 дзень / 2 дні / 5 дзён`, en
  `1 day / 2 days`.
- BE pass: no Russian `и/щ/ъ` characters, no straight quotes or apostrophes, masculine first-person
  forms checked. EN pass: British-spelling scan clean; "I" used wherever `ru.json` uses «я».
- `studio.founderBio`: EN "wrestling" corrected to "sport" to match ru «спортом».
- Demo-honesty follow-up verified: `tourist-volkovysk`, `yasna` and `central-park` results now say
  demo in all three locales; "живой расчёт тарифа" (`accounting-volkovysk`) and "живой фотоархив"
  (`happy-people`) were left untouched as product features, not project-status claims.

## 11. Source-copy issues reported to the Lead

These problems in `messages/ru.json` were found during the landing-page pass. `ru.json` is the
Lead's file and was **not** edited by content; the translations use the corrected forms. All three
copy issues were fixed by the Lead in the 27 November 2026 source update — the list is kept for the
record. The multi-page copy added in that update introduced no new source issues; the home-reset
pass added the items in 5 below.

1. FAQ item 9: «Русский, **беларуский** и английский» — should be «белорусский». **Fixed in
   `ru.json`**; be/en use «беларуская» / "Belarusian".
2. FAQ item 2: «**Копирайт** и подбор изображений» — in context this means copywriting, but
   «копирайт» strictly means copyright. Suggested «Копирайтинг». **Fixed in `ru.json`**; be/en use
   «Капірайтынг» / "Copywriting".
3. Why item 02: «за одну-две недели» — typographically an en dash is preferable
   («одну–две»), as the copy uses en dashes for ranges elsewhere. **Fixed in `ru.json`**.
4. Minor: `messages/ru.json` is not Prettier-clean at the time of writing (short arrays are expanded
   in places); the be/en files are Prettier-clean. Run `pnpm format` when convenient so
   `format:check` passes for all three.
5. **Home-reset pass (23 December 2026)** — reported to the Lead; content did not edit `ru.json`:
    1. `cases.intro` still reads «Живые коммерческие сайты, социальные инициативы и концепты…» and
       frames a case as challenge/solution/stack, while `pages.cases.intro`, `cases.note` and all
       `kind: "demo"` items now present the portfolio as demonstration-only. BE/EN `cases.intro` still
       mirror the old RU wording because the source did not change.
    2. Three older case `result` strings said «Живой проект» (`yasna`), «Живой сайт» (`central-park`)
       and «Живой социальный проект» (`tourist-volkovysk`). **Fixed in `ru.json`** in the follow-up
       and mirrored in BE/EN. Two `result` strings still open with «Концепт:» (`spadchyna`, `prabot`);
       they were left untouched on the Lead's instruction and remain candidates for a demo wording
       pass.
    3. `cases.live`, `cases.social`, `cases.concept` and the `cases.filter*` keys are no longer read by
       the UI (the gallery has no filters); candidates for removal in all three catalogues.
    4. Mixed voice in strings the reset did not touch: `pricing.contexts[2].points[0]` «Делаем
       бесплатно…», `why.items[2].text` «Считаем до старта и фиксируем…»,
       `pricing.calculator.disclaimer` «…фиксируем…», plus `process.steps[2]` / `faq.items[5]`
       «согласуем» and `pricing.note` «фиксируем». BE/EN mirror the source as written; a follow-up
       pass could make the founder voice fully consistent.
    5. Project-name and locale consistency: RU `Тавкор Плюс` vs the live BE site `Таўкар Плюс`; RU
       `Ох Брови` vs the live EN site "Oh Brovi"; older EN case copy uses "Volkovysk" (`rubens`,
       `accounting-volkovysk`, `tourist-volkovysk`) while newer copy uses "Vawkavysk" (§9.3). Content
       used the localised/live names for the new items, as recorded in §3 and §9.
    6. Minor: `ru.json` puts `slug` last in `cases.items[0–9]` and first in `[10–12]`; BE/EN mirror
       this key order exactly. `ru.json` also remains the only non-Prettier-clean catalogue.

## 12. Open items

- Native-speaker proofread of `be.json` is recommended before launch. The catalogue follows official
  Belarusian orthography (ў/і/ё, apostrophe) and avoids known Russianisms, but a native editor should
  still read it once end-to-end — the 23 December home reset added or reworked ~130 strings per
  locale, especially the three new case studies, the founder-led voice and the demo disclaimers.
- **Pixel-type assets:** the home reset added `home.work`, `home.prices`, `home.founder`,
  `case.tavkor-plus`, `case.mell`, `case.brows` and revised `section.approach` / `section.mission`
  copy. Regenerate the pixel-serif masks and `src/content/pixel-type.json` for ru, be and en with
  `python3 scripts/generate-pixel-type.py` once the catalogue copy is frozen; Open Graph images and
  any tagline-bearing assets need the same check. This is outside the content scope and must happen
  before the routes ship.
- The remaining RU source issues in §11.5 (`cases.intro`, the two «Концепт:» result openings and the
  unused case filter keys) await a Lead decision; if `ru.json` changes, mirror it in be/en in the
  same pass.
- If project names, case slugs or case URLs change, update all three catalogues'
  `name`/`summary`/`liveUrl`/`slug` together (URLs and slugs must stay identical across locales).
  Case slugs now live in both the catalogues and `CASE_SLUGS` in `src/content/pages.ts`, so both must
  change together.
