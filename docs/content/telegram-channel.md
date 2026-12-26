# Telegram channel

Status: active  
Owner: founder  
Related: [positioning](../design/positioning.md) | [image credits](../design/image-credits.md)

Public channel: [@digital_belarus_sun](https://t.me/digital_belarus_sun) — «Цифровая Беларусь».  
Bot: [@sun_priest_bot](https://t.me/sun_priest_bot) («Жрец Солнца», Sun Priest) — administrator with `can_post_messages`; the Telegram account connected through the Composio MCP.

The channel is Russian-language and follows the founder-led voice in [positioning.md](../design/positioning.md): one engineer, fixed estimates, honest demo labels. Every portfolio item is a demo project; never present one as a commercial case, review or client.

## Schedule

Telegram's Bot API has no native post scheduling (this is a user-account / MTProto feature; bots are not allowed to schedule). The intro was published on 25 December 2026. The Development post, due on 26 December, was delivered late by the automation host and published on 27 December at 01:42 Europe/Minsk. To keep the daily cadence, the seven remaining posts are queued as DeepSeek Harness automation tasks at 10:00 Europe/Minsk, one per day from 28 December 2026 to 3 January 2027. For native Telegram scheduled posts, the channel owner would need to schedule them from the Telegram client.

| Key         | Publication (Europe/Minsk) | Image                                                                                                                                                | Status                   |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| intro       | 25 Dec 2026, 02:04         | `public/og/ru.png` (studio OG image)                                                                                                                 | Published — message id 4 |
| development | 27 Dec 2026, 01:42         | `public/pixel/case-tavkor-plus.png` (demo cover; photo credit: «Тавкор Плюс»)                                                                        | Published — message id 7 |
| content     | 28 Dec 2026, 10:00         | `public/pixel/case-rubens.png` (demo cover; public-domain painting by Peter Paul Rubens)                                                             | Scheduled                |
| visual      | 29 Dec 2026, 10:00         | `public/pixel/case-brows.png` (demo cover; photo credit: «Ох Брови»)                                                                                 | Scheduled                |
| ai          | 30 Dec 2026, 10:00         | `public/pixel/case-prabot.png` (studio-owned pixel UI cover)                                                                                         | Scheduled                |
| social      | 31 Dec 2026, 10:00         | `public/pixel/case-tourist-volkovysk.png` (demo cover; photo: Валацуга / Wikimedia Commons, CC BY-SA 3.0; adaptation: Digital Belarus, CC BY-SA 3.0) | Scheduled                |
| design      | 1 Jan 2027, 10:00          | `public/pixel/case-accounting-volkovysk.png` (studio-owned pixel cover based on the practice signboard)                                              | Scheduled                |
| observatory | 2 Jan 2027, 10:00          | `public/pixel/atlas.png` (public-domain plate by Andreas Cellarius, 1660)                                                                            | Scheduled                |
| founder     | 3 Jan 2027, 10:00          | `public/pixel/portrait.png` (own portrait, © Digital Belarus)                                                                                        | Scheduled                |

## Channel icon

The channel icon is the own-design 1024 × 1024 PNG at [docs/design/telegram-channel-icon.png](../design/telegram-channel-icon.png). It keeps the cream stamp and ink eight-point rushnyk star, places them on warm ink and adds a paper orbit with one solar-yellow planet. Uploaded to the channel with `setChatPhoto` on 25 December 2026.

## 1. Intro — channel launch

- Status: published — 2026-12-25 02:04 Europe/Minsk; message id 4.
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

- Status: scheduled for 2026-12-28 10:00 Europe/Minsk.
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

- Status: scheduled for 2026-12-29 10:00 Europe/Minsk.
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

- Status: scheduled for 2026-12-30 10:00 Europe/Minsk.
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

- Status: scheduled for 2026-12-31 10:00 Europe/Minsk.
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

- Status: scheduled for 2027-01-01 10:00 Europe/Minsk.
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

- Status: scheduled for 2027-01-02 10:00 Europe/Minsk.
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

## 9. Founder — how I work

- Status: scheduled for 2027-01-03 10:00 Europe/Minsk.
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
