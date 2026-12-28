# Telegram channel

Status: active  
Owner: founder  
Related: [positioning](../design/positioning.md) | [image credits](../design/image-credits.md)

Public channel: [@digital_belarus_sun](https://t.me/digital_belarus_sun) — «Цифровая Беларусь».  
Bot: [@sun_priest_bot](https://t.me/sun_priest_bot) («Жрец Солнца», Sun Priest) — administrator with `can_post_messages`, website form notifier (`POST /api/contact`), and interactive DeepSeek AI studio assistant (`POST /api/telegram/webhook`, see [telegram-bot spec](../specs/telegram-bot.md)). Publishing uses the direct Telegram Bot API with the token kept outside the repository.

The channel is Russian-language and follows the founder-led voice in [positioning.md](../design/positioning.md): one engineer, fixed estimates, honest demo labels. Every portfolio item is a demo project; never present one as a commercial case, review or client.

## Publication log

Telegram's Bot API has no native post scheduling (this is a user-account / MTProto feature; bots are not allowed to schedule).

The intro was published on 25 December 2026 at 02:04 Europe/Minsk (message id 4). The Development post, due on 26 December, was delivered late by the automation host and published on 27 December at 01:42 (message id 7). On 27 December 2026, 01:56–01:59 Europe/Minsk, the remaining planned deep-dives (message ids 8–13), the technology post (14), thirteen project preview cards (15–27) and the founder post (28) were published in one catch-up batch. The seven queued DeepSeek Harness tasks were removed; no automatic channel delivery remains. After the owner’s formatting pass, the remaining preview cards were replaced with image-led project posts for Mell, Brows, Reforma, Day Night, Central Park, Happy People and Yasna (message ids 29–35) on 27 December 2026 at 02:41 Europe/Minsk. The remaining old cards were deleted once those posts were live; the channel now contains no link-preview cards.

The channel owner also hand-formatted the live posts: project names in titles are clickable links, and some original footer lines were removed. The post-copy sections below preserve the original prepared wording; section 10 maps the current project posts.

## Channel, chat and bot visual identity

- **Channel icon (`@digital_belarus_sun`, `-1005997446138`):** own-design 1024 × 1024 PNG at [docs/design/telegram-channel-icon.png](../design/telegram-channel-icon.png) — Night Ink (`#12100d`) background, Archival Paper (`#ebe2d1`) stamp with 8-point ink rushnyk star, paper orbit and one solar-yellow (`#f0c419`) planet. Uploaded with `setChatPhoto` on 25 December 2026.
- **Linked discussion chat icon («Чат Цифровой Беларуси», `-1005651508788`):** own-design 1024 × 1024 Daylight Paper companion at [docs/design/telegram-chat-icon.png](../design/telegram-chat-icon.png) — Archival Paper (`#ebe2d1`) background, Warm Ink (`#12100d`) square speech stamp with paper rushnyk star, mirrored ink orbit and two opposing solar-yellow (`#f0c419`) planets. Uploaded with `setChatPhoto` on 29 December 2026.
- **Bot animated avatar (`@sun_priest_bot`, «Жрец Солнца»):** 5-second `640×640` 30 fps pixel-art video at [docs/design/sun-priest-avatar.mp4](../design/sun-priest-avatar.mp4) (poster [docs/design/sun-priest-avatar.png](../design/sun-priest-avatar.png)), stylized with ordered 4×4 Bayer dithering into the 16-colour Digital Belarus Observatory palette (`#0a0806`–`#12100d` Night Ink, `#ebe2d1`–`#f7f0e0` Archival Paper, `#7a5600`–`#f0c419`–`#f7d348` Solar Yellow). Uploaded via `setMyProfilePhoto` on 29 December 2026.

## 1. Intro — channel launch

- Status: published — 2026-12-25 02:04 Europe/Minsk; message id 4.
- Live caption note: the current caption starts at «Здесь буду разбирать…» and omits the launch heading and site line; the copy below is the original.
- Image: `public/og/ru.png` (studio OG image).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Канал «Цифровая Беларусь» открыт</b>

Здесь буду разбирать проекты студии по частям: разработку, контент и визуальный язык. Без громких обещаний — с конкретными решениями, числами и ссылками, которые можно открыть.

Меня зовут Даниил, я инженер и основатель студии. Проектирую, пишу и собираю сайты, Telegram-ботов и ИИ-системы сам, без менеджеров и посредников.

В портфолио пока 13 демо-проектов: это не коммерческие кейсы и не отзывы, а честные примеры подхода.

Сайт: <a href="https://digital-belarus.by">digital-belarus.by</a>
```

## 2. Development — «Тавкор Плюс»

- Status: published — 2026-12-27 01:42 Europe/Minsk; message id 7.
- Image: `public/pixel/case-tavkor-plus.png` (demo cover; photo credit: «Тавкор Плюс»).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Разработка · «Тавкор Плюс»</b>

Генподрядчик из Волковыска с 2010 года. Вместо типового сайта — инженерный каталог построенного: 22 объекта, 6 направлений, документы, вакансии и контакты.

Что внутри:
— 111 статических страниц на русском, белорусском и английском;
— отдельная страница у каждого объекта;
— Next.js и статическая сборка: без бэкенда и лишних зависимостей;
— быстрая загрузка: страницы уже собраны заранее.

Демо-проект, не коммерческий кейс. Открыть: <a href="https://digital-belarus.by/ru/cases/tavkor-plus">digital-belarus.by/ru/cases/tavkor-plus</a>

Фото: «Тавкор Плюс»
```

## 3. Content — «Рубенс»

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 8.
- Image: `public/pixel/case-rubens.png` (demo cover; public-domain painting by Peter Paul Rubens).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Контент · «Рубенс»</b>

Турагентство из Волковыска работает с 2012 года. Сайт для него я собрал как музейный каталог: не перечень туров, а кураторскую подборку направлений.

Текст здесь — часть навигации. Шесть направлений, 23 иконки и три языка — RU, BE, EN — объясняют разницу между вдумчивым подбором и шаблонной витриной и ведут к короткому запросу.

Сначала структура и смысл, потом формулировки. Один тон на всех языках. Заголовки, подписи и ритм текста — такая же часть дизайна, как сетка и цвет.

Демо-проект, не коммерческий кейс. Открыть: <a href="https://digital-belarus.by/ru/cases/rubens">digital-belarus.by/ru/cases/rubens</a>

Иллюстрация: фрагмент картины Петера Пауля Рубенса, общественное достояние.
```

## 4. Visual language — pixel as a tool

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 9.
- Image: `public/pixel/case-brows.png` (demo cover; photo credit: «Ох Брови»).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Визуальный язык · пиксель как инструмент</b>

Обложки проектов на сайте — не стоковые фото, а 16-цветные пиксельные адаптации. Исходный кадр уменьшается до 240 × 180, получает палитру из 16 цветов и упорядоченный дизеринг Байера, затем увеличивается целыми пикселями до 1200 × 900.

Это не ретро ради ретро. Пиксель держит дисциплину: ограниченная палитра не спорит с текстом, сетка связывает фотографию с типографикой, а обложки узнаются в ленте.

Весь визуальный язык студии — тёплые чернила, бумага, один жёлтый акцент и пиксельный знак-звезда. Текст — пиксельный моно Handjet, крупные заголовки — растровые маски из Cormorant Garamond.

На обложке — демо-проект «Ох Брови». Все проекты: <a href="https://digital-belarus.by/ru/cases">digital-belarus.by/ru/cases</a>

Фото: «Ох Брови».
```

## 5. AI — «ПраБот»

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 10.
- Image: `public/pixel/case-prabot.png` (studio-owned pixel UI cover).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>ИИ-администратор · «ПраБот»</b>

Сценарий: сервисная студия теряет заявки ночью и в выходные, а администратор тратит часы на повторяющиеся вопросы. Для этого сценария я собрал «ПраБота» — Telegram-бота с базой знаний.

Что он делает:
— отвечает на частые вопросы;
— считает предварительную смету;
— записывает на звонок и напоминает о встрече;
— передаёт горячего лида человеку.

Внутри — диалог, расчёт и уведомления в админ-чате. Это демо-проект, не коммерческий кейс. Страница проекта: <a href="https://digital-belarus.by/ru/cases/prabot">digital-belarus.by/ru/cases/prabot</a>

Иллюстрация: пиксельный макет диалога, Цифровая Беларусь.
```

## 6. Social project — «Туристический Волковыск»

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 11.
- Image: `public/pixel/case-tourist-volkovysk.png` (demo cover; photo: Валацуга / Wikimedia Commons, CC BY-SA 3.0; adaptation: Digital Belarus, CC BY-SA 3.0).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Социальный проект · «Туристический Волковыск»</b>

Волковыск и район — это 12 памятников истории и природы, 3 маршрута и десятки историй, которые я собрал в один трёхъязычный путеводитель.

Что внутри: интерактивная карта, GPS-точки, готовые маршруты и отдельные страницы достопримечательностей. Без коммерческих барьеров — просто способ увидеть регион.

Это демонстрационный социальный проект. Открыть: <a href="https://digital-belarus.by/ru/cases/tourist-volkovysk">digital-belarus.by/ru/cases/tourist-volkovysk</a>

Фото: Валацуга / Wikimedia Commons, CC BY-SA 3.0; пиксельная адаптация — Цифровая Беларусь, CC BY-SA 3.0.
```

## 7. Design system — «Бухгалтерские услуги»

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 12.
- Image: `public/pixel/case-accounting-volkovysk.png` (studio-owned pixel cover based on the practice signboard).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Разработка · «Бухгалтерские услуги»</b>

Узнаваемую жёлто-чёрную вывеску бухгалтерской практики из Волковыска я превратил в строгий цифровой инструмент — не «сайт с прайсом», а рабочую систему для ИП и компаний на УСН и ОСН.

Что внутри:
— 27 статических страниц на трёх языках;
— калькулятор ежемесячного обслуживания в BYN;
— налоговый календарь из 10 сроков: ИМНС, ФСЗН, ЭСЧФ;
— конструктор брифа, светлая и ночная темы.

Демо-проект, не коммерческий кейс. Открыть: <a href="https://digital-belarus.by/ru/cases/accounting-volkovysk">digital-belarus.by/ru/cases/accounting-volkovysk</a>

Иллюстрация: пиксельная адаптация вывески, Цифровая Беларусь.
```

## 8. Observatory — visual origins

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 13.
- Image: `public/pixel/atlas.png` (public-domain plate by Andreas Cellarius, 1660).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Визуальный язык · обсерватория</b>

Студия называется «Цифровая Беларусь», но её визуальный мир — это тёплые чернила, архивная бумага и звёздные атласы. Для фонов и обсерваторных пластин я использую 1-битные изображения: лунную панораму Apollo 17 и гравюру Андреаса Целлариуса 1660 года.

Процесс простой и честный: кадр переводится в 1 бит, дизерится и увеличивается целыми пикселями. Поэтому изображение не «гладкое», а живое — с зерном, как в старой печати.

Жёлтый здесь — не декор, а специя: одна точка, индекс или штрих. Остальное — чернила и бумага.

Атлас: Andreas Cellarius, Harmonia Macrocosmica, 1660. Общественное достояние.

Все проекты: <a href="https://digital-belarus.by/ru/cases">digital-belarus.by/ru/cases</a>
```

## 9. Technology — static sites

- Status: published — 2026-12-27 01:56 Europe/Minsk; message id 14.
- Image: `public/pixel/hero-lunar.png` (NASA Apollo 17 lunar panorama, public domain; 1-bit adaptation).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Технологии · сайт собирается заранее</b>

В основе сайтов — Next.js и статическая генерация: страницы собираются во время сборки, а не при каждом запросе. Не нужен сервер приложений и база данных: страницы уже собраны, их можно отдавать с простого хостинга.

Что это даёт:
— быструю загрузку;
— меньше точек отказа;
— предсказуемую инфраструктуру;
— код и доступы передаются вам.

Так собраны «Тавкор Плюс» (111 страниц) и сайт бухгалтерских услуг (27 страниц). Если нужны личный кабинет, оплата или живая редактура, архитектура усложняется — это отдельный разговор.

Демо-проекты и цены — на digital-belarus.by.

Луна: Apollo 17 / NASA, общественное достояние.
```

## 10. Project posts

The former link-preview cards have been removed. The project coverage now uses image-led posts with the project name in the title linked to its deployment; `Brows` has both the older visual-language post and a project post, while `Spadchyna` currently has no post. Rows follow `CASE_SLUGS` order.

| Project           | Post(s)                                                                | Destination                                   |
| ----------------- | ---------------------------------------------------------------------- | --------------------------------------------- |
| Tavkor Plus       | 7 — Разработка · «Тавкор Плюс»                                         | https://tavkor-plus.vercel.app/ru             |
| Rubens            | 8 — Контент · «Рубенс»                                                 | https://rubens-eight.vercel.app/              |
| Mell              | 29 — Атмосфера · Mell                                                  | https://mell-lounge.vercel.app/ru             |
| Brows             | 9 — Визуальный язык · пиксель как инструмент; 30 — Услуги · «Ох Брови» | https://oh-brovi.vercel.app/ru                |
| Reforma           | 31 — Каталог · Reforma                                                 | https://reforma-salon.vercel.app/ru           |
| Day Night         | 32 — Интерфейс · «День Ночь»                                           | https://day-night-nu.vercel.app/ru            |
| Accounting        | 12 — Разработка · «Бухгалтерские услуги»                               | https://accounting-volkovysk.vercel.app/ru    |
| Central Park      | 33 — Одностраничник · Central Park                                     | https://central-park-volkovysk.vercel.app/ru  |
| Happy People      | 34 — Фото · «Счастливые люди»                                          | https://happy-people-khaki.vercel.app/ru      |
| Tourist Volkovysk | 11 — Социальный проект · «Туристический Волковыск»                     | https://tourist-volkovysk.vercel.app/ru       |
| Yasna             | 35 — Фотоистория · «Ясна»                                              | https://yasna-fairy-tale.vercel.app/          |
| Spadchyna         | — (preview card removed; no replacement)                               | https://digital-belarus.by/ru/cases/spadchyna |
| PraBot            | 10 — ИИ-администратор · «ПраБот»                                       | https://digital-belarus.by/ru/cases/prabot    |

## 11. Founder — how I work

- Status: published — 2026-12-27 01:59 Europe/Minsk; message id 28.
- Image: `public/pixel/portrait.png` (own portrait, © Digital Belarus).
- Caption (Telegram HTML, under the 1024-character photo-caption limit):

```text
<b>Как я работаю</b>

«Цифровая Беларусь» — студия одного инженера. Меня зовут Даниил; я проектирую, пишу, собираю и запускаю проекты сам — без менеджеров, посредников и лишних наценок.

На практике это значит:
— фиксированная смета до старта;
— запуск сайта, бота или ИИ-ассистента за 1–3 недели;
— месяц правок после запуска;
— все доступы и код передаются вам;
— никаких обязательных ежемесячных подписок;
— для малого бизнеса в регионах — −25%.

На сайте — 13 демо-проектов и открытые цены. Напишите: @kuzminklk, kuzminkdk@gmail.com или +375 29 850-79-80.

<a href="https://digital-belarus.by">digital-belarus.by</a>
```

## Publishing notes

- Chat id: `-1005997446138`; public username: `@digital_belarus_sun`.
- The bot token is outside the repository. On this machine it is in `~/.config/digital-belarus/sun-priest-bot.env` (`TELEGRAM_BOT_TOKEN`); never print it, paste it into a task prompt, or commit it.
- Photo posts use the Bot API `sendPhoto` (multipart, `parse_mode=HTML`). The original daily DeepSeek Harness delivery plan was abandoned and its tasks removed when all posts were published on 27 December 2026; no automatic channel delivery remains.
- Project posts are `sendPhoto` posts with the project cover. Make the project name in the title an HTML link to its deployment instead of adding a separate “Открыть” footer; a photo caption cannot also show a Telegram link preview. The earlier link-preview cards were removed.
- Use the localized `/ru` deployment path where it exists. Yasna uses `https://yasna-fairy-tale.vercel.app/`; Spadchyna has no public deployment and currently no image post.
- If a post is retried, check the public channel for a duplicate first. To correct a link or caption after publication, use `editMessageCaption`.
- Cover sources and licences: [image-credits.md](../design/image-credits.md). Keep the photo credits in the captions where the cover is not studio-owned. The technology post includes its NASA lunar-plate credit in the caption.
