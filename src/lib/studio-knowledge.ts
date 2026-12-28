import ruCatalog from '../../messages/ru.json';
import beCatalog from '../../messages/be.json';
import enCatalog from '../../messages/en.json';
import {CASE_SLUGS, caseRank, SERVICE_SLUGS} from '@/content/pages';
import {escapeHtml, type ContactLocale} from '@/lib/contact';
import {calculateEstimate, formatInteger, type EstimateCatalog} from '@/lib/estimate';
import {site} from '@/lib/site';

export const PUBLIC_SITE_URL = 'https://digital-belarus.by';
export const STUDIO_BOT_USERNAME = 'sun_priest_bot';
export const STUDIO_CHANNEL_HANDLE = '@digital_belarus_sun';
export const DEFAULT_STUDIO_CHANNEL_ID = -1005997446138;
export const DEFAULT_STUDIO_DISCUSSION_CHAT_ID = -1005651508788;

type CatalogShape = typeof ruCatalog;

const CATALOGS: Record<ContactLocale, CatalogShape> = {
	ru: ruCatalog,
	be: beCatalog,
	en: enCatalog,
};

export type InlineButton = {text: string; callback_data: string} | {text: string; url: string};

export type InlineKeyboardMarkup = {
	inline_keyboard: InlineButton[][];
};

const BELARUSIAN_MARKERS =
	/[ўіґЎІҐ]|\b(каштарыс|праект|праекты|паслуг|вітаю|дзякуй|кошт|заяўк|сувяз|беларуск|сайты|цана|цэны|колькі)\b/i;

export function detectBotLocale(text?: string, telegramLanguageCode?: string): ContactLocale {
	const cleaned = (text ?? '')
		.replace(/https?:\/\/\S+/gi, ' ')
		.replace(/@[a-zA-Z0-9_]+/g, ' ')
		.replace(/\/[a-zA-Z0-9_]+/g, ' ')
		.trim();

	if (cleaned.length > 0) {
		if (BELARUSIAN_MARKERS.test(cleaned)) return 'be';

		const cyrillicCount = (cleaned.match(/[А-Яа-яЁёІіЎў]/g) ?? []).length;
		const latinCount = (cleaned.match(/[A-Za-z]/g) ?? []).length;

		if (cyrillicCount > 0 && cyrillicCount >= latinCount) {
			return telegramLanguageCode?.toLowerCase().startsWith('be') && cyrillicCount < 6
				? 'be'
				: 'ru';
		}
		if (latinCount > 0 && cyrillicCount === 0) {
			return 'en';
		}
	}

	const lang = telegramLanguageCode?.toLowerCase() ?? '';
	if (lang.startsWith('be')) return 'be';
	if (lang.startsWith('en')) return 'en';
	return 'ru';
}

export function getCatalog(locale: ContactLocale): CatalogShape {
	return CATALOGS[locale] ?? ruCatalog;
}

export function getEstimateCatalog(locale: ContactLocale): EstimateCatalog {
	const calc = getCatalog(locale).pricing.calculator;
	return {
		scales: calc.scales,
		types: calc.types,
		options: calc.options,
		supportOptions: calc.supportOptions,
	};
}

export type EstimateToolInput = {
	scaleId?: string;
	typeId: string;
	optionIds?: string[];
	supportId?: string;
	locale?: ContactLocale;
};

export type EstimateToolOutput =
	| {
			ok: true;
			scale: {id: string; label: string; badge: string; multiplier: number};
			serviceType: {id: string; label: string; basePriceByn: number};
			options: Array<{id: string; label: string}>;
			support: {id: string; label: string; priceByn: number};
			priceByn: number;
			formattedPrice: string;
			estimatedDays: number;
			calculatorUrl: string;
			note: string;
	  }
	| {
			ok: false;
			error: string;
			validScaleIds: string[];
			validTypeIds: string[];
			validOptionIds: string[];
			validSupportIds: string[];
	  };

export function runStudioEstimate(input: EstimateToolInput): EstimateToolOutput {
	const locale: ContactLocale =
		input.locale === 'be' || input.locale === 'en' || input.locale === 'ru'
			? input.locale
			: 'ru';
	const catalog = getEstimateCatalog(locale);

	const validScaleIds = (catalog.scales ?? []).map((item) => item.id);
	const validTypeIds = catalog.types.map((item) => item.id);
	const validOptionIds = catalog.options.map((item) => item.id);
	const validSupportIds = catalog.supportOptions.map((item) => item.id);

	const scaleId =
		input.scaleId && validScaleIds.includes(input.scaleId) ? input.scaleId : 'minsk';
	if (!validTypeIds.includes(input.typeId)) {
		return {
			ok: false,
			error: `Unknown typeId "${input.typeId}". Pick one of validTypeIds.`,
			validScaleIds,
			validTypeIds,
			validOptionIds,
			validSupportIds,
		};
	}

	const requestedOptions = Array.isArray(input.optionIds) ? input.optionIds : [];
	const optionIds = requestedOptions.filter((id) => validOptionIds.includes(id));
	const supportId =
		input.supportId && validSupportIds.includes(input.supportId) ? input.supportId : 'included';

	const result = calculateEstimate(
		{
			scaleId,
			typeId: input.typeId,
			optionIds,
			supportId,
		},
		catalog,
	);

	return {
		ok: true,
		scale: {
			id: result.scale.id,
			label: result.scale.label,
			badge: result.scale.badge,
			multiplier: result.scale.multiplier,
		},
		serviceType: {
			id: result.type.id,
			label: result.type.label,
			basePriceByn: result.type.price,
		},
		options: result.options.map((item) => ({id: item.id, label: item.label})),
		support: {
			id: result.support.id,
			label: result.support.label,
			priceByn: result.support.price,
		},
		priceByn: result.price,
		formattedPrice: `от ${formatInteger(result.price, locale)} BYN`,
		estimatedDays: result.days,
		calculatorUrl: `${PUBLIC_SITE_URL}/${locale}/calculator`,
		note: 'Ballpark orientation matching the website calculator; 30 days of edits and full handover of code/access are included. Exact quote is fixed by Daniil before work starts.',
	};
}

let cachedKnowledgeBase: string | null = null;

/**
 * Builds the studio's public-only reference context directly from static
 * message catalogs and public route metadata. Never reads Notion, e-mail,
 * or any private user data.
 */
export function buildStudioKnowledgeBase(): string {
	if (cachedKnowledgeBase) return cachedKnowledgeBase;

	const servicesBySlug = new Map(ruCatalog.services.items.map((item) => [item.id, item]));
	const servicePages = ruCatalog.servicePages as Record<
		string,
		{intro: string; includes: string[]}
	>;

	const servicesBlock = SERVICE_SLUGS.map((slug) => {
		const item = servicesBySlug.get(slug);
		const detail = servicePages[slug];
		if (!item) return '';
		const includes = detail?.includes?.length
			? ` Includes: ${detail.includes.join('; ')}.`
			: '';
		return `- [${slug}] ${item.title}: ${item.price} (Minsk base; −25% regional), term ${item.term}. ${item.description}${includes} URL: ${PUBLIC_SITE_URL}/ru/services/${slug}`;
	})
		.filter(Boolean)
		.join('\n');

	const sortedCases = [...ruCatalog.cases.items].sort(
		(a, b) => caseRank(a.slug) - caseRank(b.slug),
	);

	const casesBlock = sortedCases
		.map((item, idx) => {
			const liveNote = item.liveUrl
				? `Live demo: ${item.liveUrl}`
				: 'Documented concept (NO live public demo URL — never invent a link)';
			return `${idx + 1}. ${item.name} [${item.slug}] (${item.category}, ${item.year}) — DEMO PROJECT. ${item.summary} Stack: ${item.stack.join(', ')}. ${item.metric}. ${liveNote}. Case page: ${PUBLIC_SITE_URL}/ru/cases/${item.slug}`;
		})
		.join('\n');

	const processBlock = ruCatalog.process.steps
		.map((step) => `${step.num}. ${step.title} (${step.duration}): ${step.description}`)
		.join('\n');

	const faqBlock = ruCatalog.faq.items
		.map((item) => `Q: ${item.question}\nA: ${item.answer}`)
		.join('\n\n');

	const calc = ruCatalog.pricing.calculator;
	const calcIdsBlock = [
		`Scales (scaleId): ${calc.scales.map((s) => `${s.id} (${s.label}, ${s.badge})`).join(' | ')}`,
		`Types (typeId): ${calc.types.map((t) => `${t.id} (${t.label}, ${t.price} BYN, ${t.days}d)`).join(' | ')}`,
		`Options (optionIds): ${calc.options.map((o) => `${o.id} (${o.label}, +${o.price} BYN, +${o.days}d)`).join(' | ')}`,
		`Support (supportId): ${calc.supportOptions.map((s) => `${s.id} (${s.label}, +${s.price} BYN)`).join(' | ')}`,
	].join('\n');

	cachedKnowledgeBase = [
		'=== STUDIO IDENTITY & POSITIONING ===',
		`Name: «Цифровая Беларусь» (RU) / «Цыфровая Беларусь» (BE) / "Digital Belarus" (EN).`,
		`Website: ${PUBLIC_SITE_URL} | Telegram channel: ${STUDIO_CHANNEL_HANDLE} | Bot: @${STUDIO_BOT_USERNAME} («Жрец Солнца»).`,
		`Founder: Daniil Kuzmin (Даниил Кузьмин, ${site.telegramHandle}) — independent founder-led engineering studio based in Minsk, Belarus, working remotely across Belarus and beyond in RU / BE / EN.`,
		'Model: One accountable engineer end-to-end (structure, design, code, launch, support), no sales managers or middlemen.',
		'Terms: Fixed estimate before start; 30 days of edits after launch included; full ownership and transfer of domain, hosting, source code and all access; no mandatory monthly subscriptions; payment by contract in BYN (typically 30% upfront, 70% on handover; milestone split for larger work).',
		'Pricing tiers: Base Minsk prices (1.0×); small regional businesses outside Minsk get a standing −25% discount (0.75×); complex multi-branch/API architectures use 1.3×; social, cultural, educational or open-interest projects for Belarus can be done pro bono (0 BYN) or at cost by agreement.',
		'Vision (FUTURE ONLY — never present as current fact): grow from a solo studio into an engineering company (LLC) working with business and state organisations and shipping own products.',
		'',
		'=== STRICT HONESTY RULES (NON-NEGOTIABLE) ===',
		'- NEVER claim there is a team, employees, agency office, UNP/legal details, LLC status, government contracts, or shipped SaaS products.',
		`- All ${CASE_SLUGS.length} portfolio projects are DEMO PROJECTS (examples of approach), NOT paid commercial cases or client testimonials. Never invent client counts, reviews, revenue, or awards.`,
		'- Never fabricate URLs for Spadchyna or PraBot (they have no live URL; only their case pages on digital-belarus.by exist).',
		'- Never promise "AI makes it 2× faster". State realistic terms from the service list.',
		'',
		'=== DIRECT CONTACTS ===',
		`Founder Telegram: ${site.telegramHandle} (${site.telegram})`,
		`Email: ${site.email}`,
		`Phone: ${site.phoneDisplay}`,
		`Hours: Mon–Fri 9:00–20:00 (Minsk time), typical reply within 1 hour during working hours.`,
		`Privacy policy: ${PUBLIC_SITE_URL}/ru/privacy (also /be/privacy and /en/privacy).`,
		'',
		'=== SERVICES (10 DIRECTIONS, BASE MINSK PRICES) ===',
		servicesBlock,
		'',
		'=== CALCULATOR IDS (for calculate_estimate tool) ===',
		calcIdsBlock,
		'',
		`=== DEMO PORTFOLIO (${CASE_SLUGS.length} DEMO PROJECTS) ===`,
		casesBlock,
		'',
		'=== PROCESS (4 STEPS) ===',
		processBlock,
		'',
		'=== FAQ ===',
		faqBlock,
	].join('\n');

	return cachedKnowledgeBase;
}

export function buildStartKeyboard(locale: ContactLocale): InlineKeyboardMarkup {
	if (locale === 'be') {
		return {
			inline_keyboard: [
				[
					{text: 'Паслугі і цэны', callback_data: 'menu:prices'},
					{text: 'Дэма-праекты', callback_data: 'menu:projects'},
				],
				[
					{text: 'Пакінуць заяўку', callback_data: 'menu:brief'},
					{text: 'Кантакты', callback_data: 'menu:contacts'},
				],
				[{text: 'Адкрыць сайт', url: `${PUBLIC_SITE_URL}/be`}],
			],
		};
	}

	if (locale === 'en') {
		return {
			inline_keyboard: [
				[
					{text: 'Services & pricing', callback_data: 'menu:prices'},
					{text: 'Demo projects', callback_data: 'menu:projects'},
				],
				[
					{text: 'Submit a brief', callback_data: 'menu:brief'},
					{text: 'Contacts', callback_data: 'menu:contacts'},
				],
				[{text: 'Open website', url: `${PUBLIC_SITE_URL}/en`}],
			],
		};
	}

	return {
		inline_keyboard: [
			[
				{text: 'Услуги и цены', callback_data: 'menu:prices'},
				{text: 'Демо-проекты', callback_data: 'menu:projects'},
			],
			[
				{text: 'Оставить заявку', callback_data: 'menu:brief'},
				{text: 'Контакты', callback_data: 'menu:contacts'},
			],
			[{text: 'Открыть сайт', url: `${PUBLIC_SITE_URL}/ru`}],
		],
	};
}

export function buildBriefDmKeyboard(locale: ContactLocale): InlineKeyboardMarkup {
	const label =
		locale === 'be'
			? 'Пакінуць заяўку ў асабістых'
			: locale === 'en'
				? 'Submit brief in DM'
				: 'Оставить заявку в личных сообщениях';

	return {
		inline_keyboard: [[{text: label, url: `https://t.me/${STUDIO_BOT_USERNAME}?start=brief`}]],
	};
}

export function renderWelcomeMessage(
	locale: ContactLocale,
	isGroup: boolean,
	isBriefDeepLink: boolean,
): string {
	if (isBriefDeepLink && !isGroup) {
		return renderBriefPromptMessage(locale, false);
	}

	if (locale === 'be') {
		return [
			'<b>Вітаю пад скляпеннем Сонечнай Абсерваторыі</b>',
			'',
			'Я — <b>Жрэц Сонца</b>, захавальнік і ІІ-асістэнт інжынернай студыі «Цыфровая Беларусь». Мая задача — рассейваць лічбавы туман і прыносіць яснасць у праекты.',
			'',
			'Падкажу па 10 паслугах, 13 дэма-праектах і цэнах у BYN, палічу арыентыровачны каштарыс і, калі папросіце, перадам ваша пасланне Майстру Даніілу.',
			'',
			isGroup
				? `У гэтым чаце чую згадкі @${STUDIO_BOT_USERNAME}, адказы на мае паведамленні, каментарыі да пастоў канала і пытанні пра праекты.`
				: 'Раскажыце, які сайт, бот ці ІІ-інструмент задумалі — або абярыце раздзел ніжэй.',
		].join('\n');
	}

	if (locale === 'en') {
		return [
			'<b>Greetings beneath the Solar Observatory</b>',
			'',
			'I am the <b>Sun Priest</b> — keeper and AI assistant of the Digital Belarus engineering studio. My craft is clearing digital fog and bringing calm solar clarity to your ideas.',
			'',
			'I can guide you through our 10 services, 13 demo projects, and BYN pricing, calculate a ballpark estimate, and — when you ask — carry your project brief to founder Daniil.',
			'',
			isGroup
				? `In this chat I respond to @${STUDIO_BOT_USERNAME} mentions, replies, channel-post discussions, and project questions.`
				: 'Tell me what website, bot, or AI instrument you wish to build, or pick a section below.',
		].join('\n');
	}

	return [
		'<b>Приветствую под сводом Солнечной Обсерватории</b>',
		'',
		'Я — <b>Жрец Солнца</b>, хранитель и ИИ-ассистент инженерной студии «Цифровая Беларусь». Моё ремесло — рассеивать цифровой туман и наводить ясный свет на задачи.',
		'',
		'Подскажу по 10 направлениям, 13 демо-проектам и ценам в BYN, соберу ориентировочную смету и, если попросите, передам ваше послание Мастеру Даниилу.',
		'',
		isGroup
			? `В этом чате я откликаюсь на упоминания @${STUDIO_BOT_USERNAME}, ответы на мои сообщения, обсуждения постов канала и вопросы о проектах.`
			: 'Расскажите, какой сайт, бот или ИИ-инструмент вы задумали — или выберите раздел ниже.',
	].join('\n');
}

export function renderServicesMessage(locale: ContactLocale): string {
	const catalog = getCatalog(locale);
	const items = catalog.services.items
		.map(
			(item, idx) =>
				`${idx + 1}. <b>${escapeHtml(item.title)}</b> — ${escapeHtml(item.price)} (${escapeHtml(item.term)})`,
		)
		.join('\n');

	if (locale === 'be') {
		return [
			'<b>Паслугі студыі «Цыфровая Беларусь»</b>',
			'',
			items,
			'',
			'Базавыя цэны для Мінска. Для малога бізнесу ў рэгіёнах — <b>−25%</b>; сацыяльныя і культурныя праекты — <b>pro bono</b> або па сабекошце.',
			`Падрабязней: <a href="${PUBLIC_SITE_URL}/be/services">digital-belarus.by/be/services</a>`,
		].join('\n');
	}

	if (locale === 'en') {
		return [
			'<b>Digital Belarus — 10 service directions</b>',
			'',
			items,
			'',
			'Base Minsk starting prices. Small regional businesses get <b>−25%</b>; social and cultural projects can be done <b>pro bono</b> or at cost.',
			`Details: <a href="${PUBLIC_SITE_URL}/en/services">digital-belarus.by/en/services</a>`,
		].join('\n');
	}

	return [
		'<b>Услуги студии «Цифровая Беларусь»</b>',
		'',
		items,
		'',
		'Стартовые цены для Минска. Для малого бизнеса в регионах — <b>−25%</b>; социальные и культурные проекты — <b>pro bono</b> или по себестоимости.',
		`Подробнее: <a href="${PUBLIC_SITE_URL}/ru/services">digital-belarus.by/ru/services</a>`,
	].join('\n');
}

export function renderProjectsMessage(locale: ContactLocale): string {
	const catalog = getCatalog(locale);
	const sorted = [...catalog.cases.items].sort((a, b) => caseRank(a.slug) - caseRank(b.slug));
	const lines = sorted.map((item, idx) => {
		const pageUrl = `${PUBLIC_SITE_URL}/${locale}/cases/${item.slug}`;
		const titleLink = `<a href="${pageUrl}">${escapeHtml(item.name)}</a>`;
		const liveTag = item.liveUrl ? ` · <a href="${escapeHtml(item.liveUrl)}">demo</a>` : '';
		return `${idx + 1}. ${titleLink} — ${escapeHtml(item.category)}${liveTag}`;
	});

	if (locale === 'be') {
		return [
			`<b>Дэма-праекты студыі (${sorted.length})</b>`,
			'<i>Усе працы — дэманстрацыйныя прыклады падыходу, не камерцыйныя кейсы.</i>',
			'',
			...lines,
			'',
			`Усе праекты: <a href="${PUBLIC_SITE_URL}/be/cases">digital-belarus.by/be/cases</a>`,
		].join('\n');
	}

	if (locale === 'en') {
		return [
			`<b>Studio demo projects (${sorted.length})</b>`,
			'<i>All portfolio items are honest demo projects, not commercial client cases.</i>',
			'',
			...lines,
			'',
			`All projects: <a href="${PUBLIC_SITE_URL}/en/cases">digital-belarus.by/en/cases</a>`,
		].join('\n');
	}

	return [
		`<b>Демо-проекты студии (${sorted.length})</b>`,
		'<i>Все работы — демонстрационные примеры подхода, не коммерческие кейсы.</i>',
		'',
		...lines,
		'',
		`Все проекты: <a href="${PUBLIC_SITE_URL}/ru/cases">digital-belarus.by/ru/cases</a>`,
	].join('\n');
}

export function renderPricesMessage(locale: ContactLocale): string {
	const catalog = getCatalog(locale);
	const keyIds = new Set(['websites', 'commerce', 'bots', 'ai', 'automation', 'web-apps']);
	const rows = catalog.services.items
		.filter((item) => keyIds.has(item.id))
		.map(
			(item) =>
				`• <b>${escapeHtml(item.title)}</b> — ${escapeHtml(item.price)} (${escapeHtml(item.term)})`,
		)
		.join('\n');

	if (locale === 'be') {
		return [
			'<b>Цэны і ўмовы</b>',
			'',
			rows,
			'',
			'• Малы бізнес у рэгіёнах: <b>−25%</b>',
			'• Складаная архітэктура / сетка: <b>1.3×</b>',
			'• Сацыяльныя і культурныя праекты: <b>0 BYN / асаблівыя ўмовы</b>',
			'• Фіксаваны каштарыс, 30 дзён правак, усе доступы і код — у вас, без падпісак.',
			'',
			`Усе 10 кірункаў і калькулятар: <a href="${PUBLIC_SITE_URL}/be/pricing">прайс</a> · <a href="${PUBLIC_SITE_URL}/be/calculator">калькулятар</a>`,
			'Напішыце пра вашу задачу — палічу дакладны арыенцір прама тут.',
		].join('\n');
	}

	if (locale === 'en') {
		return [
			'<b>Pricing and terms</b>',
			'',
			rows,
			'',
			'• Regional small business outside Minsk: <b>−25%</b>',
			'• Complex architecture / multi-branch: <b>1.3×</b>',
			'• Social & cultural projects: <b>0 BYN / special terms</b>',
			'• Fixed estimate, 30 days of edits, full code & access transfer, no mandatory subscriptions.',
			'',
			`Full list & estimator: <a href="${PUBLIC_SITE_URL}/en/pricing">pricing</a> · <a href="${PUBLIC_SITE_URL}/en/calculator">calculator</a>`,
			'Describe your task and I will calculate a tailored estimate right here.',
		].join('\n');
	}

	return [
		'<b>Цены и условия</b>',
		'',
		rows,
		'',
		'• Малый бизнес в регионах: <b>−25%</b>',
		'• Сложный контур / сеть: <b>1.3×</b>',
		'• Социальные и культурные проекты: <b>0 BYN / особые условия</b>',
		'• Фиксированная смета, 30 дней правок, все доступы и код передаются вам, без подписок.',
		'',
		`Весь прайс и расчёт: <a href="${PUBLIC_SITE_URL}/ru/pricing">прайс</a> · <a href="${PUBLIC_SITE_URL}/ru/calculator">калькулятор</a>`,
		'Опишите задачу — соберу точный ориентир прямо в переписке.',
	].join('\n');
}

export function renderBriefPromptMessage(locale: ContactLocale, isGroup: boolean): string {
	const privacyUrl = `${PUBLIC_SITE_URL}/${locale}/privacy`;

	if (locale === 'be') {
		return [
			'<b>Перадаць пасланне ў майстэрню</b>',
			'',
			isGroup
				? 'Каб не пакідаць асабісты тэлефон ці e-mail навідавоку ў агульным чаце, зручней перайсці ў асабістую размову са мной — або апісаць задачу тут, калі дастаткова вашага Telegram @username.'
				: 'Напішыце ў вольнай форме:',
			'1. Як да вас звяртацца',
			'2. Кантакт для сувязі (Telegram, тэлефон або e-mail)',
			'3. Коратка пра задачу і арыентыровачны бюджэт (калі ёсць)',
			'',
			`Скруткі кліентаў запячатаны: заяўка ідзе ў адзін бок — Даніілу ў Telegram, на пошту і ў CRM студыі (<a href="${privacyUrl}">палітыка даных</a>).`,
		].join('\n');
	}

	if (locale === 'en') {
		return [
			'<b>Send a brief to the workshop</b>',
			'',
			isGroup
				? 'To keep your private phone or e-mail out of a public chat, tap below to continue in DM — or share your task here if you prefer using your Telegram @username.'
				: 'Reply in free form with:',
			'1. Your name',
			'2. Contact details (Telegram @handle, phone, or e-mail)',
			'3. Short description of your project (and rough budget if known)',
			'',
			`Our client scrolls are sealed: your brief travels one-way to Daniil via Telegram, e-mail, and the studio CRM (<a href="${privacyUrl}">privacy policy</a>).`,
		].join('\n');
	}

	return [
		'<b>Передать послание в мастерскую</b>',
		'',
		isGroup
			? 'Чтобы не оставлять личный телефон или e-mail на виду в общем чате, удобнее перейти в личную беседу со мной — либо описать задачу здесь, если достаточно вашего Telegram @username.'
			: 'Напишите в свободной форме:',
		'1. Как к вам обращаться',
		'2. Контакт для связи (Telegram, телефон или e-mail)',
		'3. Коротко о задаче и ориентировочный бюджет (если есть)',
		'',
		`Свитки клиентов запечатаны: заявка уходит строго в одну сторону — Даниилу в Telegram, на почту и в CRM студии (<a href="${privacyUrl}">политика обработки данных</a>).`,
	].join('\n');
}

export function renderContactsMessage(locale: ContactLocale): string {
	if (locale === 'be') {
		return [
			'<b>Прамыя кантакты заснавальніка</b>',
			'',
			`• Telegram: ${site.telegramHandle}`,
			`• E-mail: ${site.email}`,
			`• Тэлефон: ${site.phoneDisplay}`,
			`• Сайт: <a href="${PUBLIC_SITE_URL}/be">digital-belarus.by</a>`,
			`• Канал: ${STUDIO_CHANNEL_HANDLE}`,
			'• Гадзіны працы: пн–пт · 9:00–20:00 (Мінск), адказ звычайна цягам гадзіны.',
		].join('\n');
	}

	if (locale === 'en') {
		return [
			'<b>Direct founder contacts</b>',
			'',
			`• Telegram: ${site.telegramHandle}`,
			`• E-mail: ${site.email}`,
			`• Phone: ${site.phoneDisplay}`,
			`• Website: <a href="${PUBLIC_SITE_URL}/en">digital-belarus.by</a>`,
			`• Channel: ${STUDIO_CHANNEL_HANDLE}`,
			'• Hours: Mon–Fri 9:00–20:00 (Minsk), typical reply within 1 hour.',
		].join('\n');
	}

	return [
		'<b>Прямые контакты основателя</b>',
		'',
		`• Telegram: ${site.telegramHandle}`,
		`• E-mail: ${site.email}`,
		`• Телефон: ${site.phoneDisplay}`,
		`• Сайт: <a href="${PUBLIC_SITE_URL}/ru">digital-belarus.by</a>`,
		`• Канал: ${STUDIO_CHANNEL_HANDLE}`,
		'• Часы работы: пн–пт · 9:00–20:00 (Минск), ответ обычно в течение часа.',
	].join('\n');
}

export function renderHelpMessage(locale: ContactLocale, isGroup: boolean): string {
	if (locale === 'be') {
		return [
			'<b>Што я ўмею</b>',
			'',
			'/services — усе 10 паслуг і стартавыя цэны',
			'/projects — 13 дэма-праектаў са спасылкамі',
			'/prices — умовы, зніжка −25% для рэгіёнаў і pro bono',
			'/brief — адправіць заяўку Даніілу',
			'/contacts — прамыя кантакты студыі',
			'/reset — ачысціць кантэкст бягучага дыялогу',
			'',
			isGroup
				? `У групе згадвайце @${STUDIO_BOT_USERNAME}, адказвайце на маё паведамленне або задавайце пытанне па праектах.`
				: 'Таксама можна проста пісаць пытанні звычайным тэкстам — адказваю на рускай, беларускай і англійскай.',
		].join('\n');
	}

	if (locale === 'en') {
		return [
			'<b>What I can help with</b>',
			'',
			'/services — all 10 service directions and base prices',
			'/projects — 13 demo projects with links',
			'/prices — pricing rules, regional −25% and pro-bono terms',
			'/brief — send a project request to Daniil',
			'/contacts — direct founder contacts',
			'/reset — clear current conversation context',
			'',
			isGroup
				? `In groups, mention @${STUDIO_BOT_USERNAME}, reply to my message, or ask a studio/project question.`
				: 'You can also just ask in plain language — I reply in Russian, Belarusian, or English.',
		].join('\n');
	}

	return [
		'<b>Что я умею</b>',
		'',
		'/services — все 10 направлений и стартовые цены',
		'/projects — 13 демо-проектов со ссылками',
		'/prices — условия, региональная скидка −25% и pro bono',
		'/brief — отправить заявку Даниилу',
		'/contacts — прямые контакты студии',
		'/reset — очистить контекст текущего диалога',
		'',
		isGroup
			? `В чате можно упомянуть @${STUDIO_BOT_USERNAME}, ответить на моё сообщение или задать вопрос по проектам.`
			: 'Можно просто писать обычным текстом — отвечаю на русском, белорусском и английском.',
	].join('\n');
}

export function renderResetMessage(locale: ContactLocale): string {
	if (locale === 'be') {
		return 'Сонечны цыкл абноўлены — кантэкст дыялогу ачышчаны. Можам пачаць з чыстага аркуша.';
	}
	if (locale === 'en') {
		return 'A fresh dawn — conversation context cleared. Ready for your next question.';
	}
	return 'Новый рассвет — контекст диалога очищен. Можно начать с чистого листа.';
}
