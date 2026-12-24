# Telegram channel

Status: active  
Owner: founder  
Related: [positioning](../design/positioning.md) | [image credits](../design/image-credits.md)

Public channel: [@digital_belarus_sun](https://t.me/digital_belarus_sun) — «Цифровая Беларусь».  
Bot: [@sun_priest_bot](https://t.me/sun_priest_bot) («Жрец Солнца», Sun Priest) — administrator with `can_post_messages`; the Telegram account connected through the Composio MCP.

The channel is Russian-language and follows the founder-led voice in [positioning.md](../design/positioning.md): one engineer, fixed estimates, honest demo labels. Every portfolio item is a demo project; never present one as a commercial case, review or client.

## Schedule

Telegram's Bot API has no native post scheduling (this is a user-account / MTProto feature; bots are not allowed to schedule). The intro was published directly on 25 December 2026; the remaining posts are queued as DeepSeek Harness automation tasks for 10:00 Europe/Minsk. For native Telegram scheduled posts, the channel owner would need to schedule them from the Telegram client.

| Key         | Publication                                                          | Image                                                                                    | Status    |
| ----------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | --------- |
| intro       | 2026-12-25 02:04 Europe/Minsk; live as message id 4                  | `public/og/ru.png` (studio OG image)                                                     | Published |
| development | 2026-12-30 10:00 Europe/Minsk via a DeepSeek Harness automation task | `public/pixel/case-tavkor-plus.png` (demo cover; photo credit: «Тавкор Плюс»)            | Scheduled |
| content     | 2027-01-04 10:00 Europe/Minsk via a DeepSeek Harness automation task | `public/pixel/case-rubens.png` (demo cover; public-domain painting by Peter Paul Rubens) | Scheduled |
| visual      | 2027-01-08 10:00 Europe/Minsk via a DeepSeek Harness automation task | `public/pixel/case-brows.png` (demo cover; photo credit: «Ох Брови»)                     | Scheduled |
| founder     | 2027-01-12 10:00 Europe/Minsk via a DeepSeek Harness automation task | `public/pixel/portrait.png` (own portrait, © Digital Belarus)                            | Scheduled |

## 1. Intro — channel launch

- Status: published — 2026-12-25 02:04 Europe/Minsk; live as message id 4.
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

- Status: scheduled — 2026-12-30 10:00 Europe/Minsk via a DeepSeek Harness automation task.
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

- Status: scheduled — 2027-01-04 10:00 Europe/Minsk via a DeepSeek Harness automation task.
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

- Status: scheduled — 2027-01-08 10:00 Europe/Minsk via a DeepSeek Harness automation task.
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

## 5. Founder — how I work

- Status: scheduled — 2027-01-12 10:00 Europe/Minsk via a DeepSeek Harness automation task.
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
- Upload each local image with the Bot API `sendPhoto` (multipart, `parse_mode=HTML`). The Bot API ignores `schedule_date`.
- Before a scheduled publication, check the public channel preview for the distinctive heading (e.g. `Разработка · «Тавкор Плюс»`) to avoid a duplicate after a retry. After sending, record the message id in this file.
- Cover sources and licences: [image-credits.md](../design/image-credits.md). Keep the photo credits in the captions where the cover is not studio-owned.
