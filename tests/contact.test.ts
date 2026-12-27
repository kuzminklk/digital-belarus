import {beforeEach, describe, expect, it, vi} from 'vitest';
import {
	buildMimeEmail,
	buildNotionPagePayload,
	checkContactRateLimit,
	createTelegramBotSubmission,
	DEFAULT_NOTION_CLIENTS_DATABASE_ID,
	DEFAULT_TELEGRAM_CHAT_ID,
	deliverContactSubmission,
	extractReplyToEmail,
	formatEmailMessage,
	formatTelegramHtml,
	isAllowedOrigin,
	parseContactSubmission,
	readContactEnvConfig,
	resetContactRateLimitStore,
	type ContactEnvConfig,
	type ContactSubmission,
} from '../src/lib/contact';

const sampleSubmission: ContactSubmission = {
	name: 'Алесь Коваль',
	contact: 'ales@example.by',
	service: 'Сайт или интернет-магазин',
	budget: '1 000 — 2 500 BYN',
	message: 'Нужен каталог для пекарни в Волковыске.',
	locale: 'ru',
	page: '/ru/contact',
};

const fixedDate = new Date('2026-12-25T10:30:00.000Z'); // 13:30 Europe/Minsk

describe('parseContactSubmission', () => {
	it('accepts valid enquiries and normalizes fields', () => {
		const parsed = parseContactSubmission({
			name: '  Алесь   Коваль ',
			contact: '  @ales_koval ',
			service: 'Сайт или интернет-магазин',
			budget: '1 000 — 2 500 BYN',
			message: 'Первая строка\r\nВторая строка',
			consent: true,
			locale: 'be',
			page: '/be/contact',
			website: '',
			elapsedMs: 4200,
		});

		expect(parsed).toEqual({
			kind: 'valid',
			submission: {
				name: 'Алесь Коваль',
				contact: '@ales_koval',
				service: 'Сайт или интернет-магазин',
				budget: '1 000 — 2 500 BYN',
				message: 'Первая строка\nВторая строка',
				locale: 'be',
				page: '/be/contact',
			},
		});
	});

	it('rejects missing name, contact, or consent', () => {
		expect(parseContactSubmission({name: '', contact: '@a', consent: true})).toMatchObject({
			kind: 'invalid',
			field: 'name',
		});
		expect(parseContactSubmission({name: 'Алесь', contact: '  ', consent: true})).toMatchObject(
			{
				kind: 'invalid',
				field: 'contact',
			},
		);
		expect(
			parseContactSubmission({name: 'Алесь', contact: '@a', consent: false}),
		).toMatchObject({
			kind: 'invalid',
			field: 'consent',
		});
	});

	it('flags honeypot and sub-second bot submissions as spam', () => {
		expect(
			parseContactSubmission({
				name: 'Bot',
				contact: 'bot@spam.test',
				consent: true,
				website: 'https://spam.test',
			}),
		).toEqual({kind: 'spam', reason: 'honeypot'});

		expect(
			parseContactSubmission({
				name: 'Bot',
				contact: 'bot@spam.test',
				consent: true,
				website: '',
				elapsedMs: 250,
			}),
		).toEqual({kind: 'spam', reason: 'too_fast'});
	});
});

describe('formatters', () => {
	it('escapes HTML entities in Telegram messages and formats Minsk time', () => {
		const html = formatTelegramHtml(
			{
				...sampleSubmission,
				name: 'Иван <script>alert(1)</script> & Co',
				message: 'Проверка <b>тегов</b>',
			},
			fixedDate,
		);

		expect(html).toContain('Иван &lt;script&gt;alert(1)&lt;/script&gt; &amp; Co');
		expect(html).toContain('Проверка &lt;b&gt;тегов&lt;/b&gt;');
		expect(html).toContain('2026-12-25 13:30 (Минск)');
	});

	it('detects Reply-To email only when contact is an email address', () => {
		expect(extractReplyToEmail('client@company.by')).toBe('client@company.by');
		expect(extractReplyToEmail('@kuzminklk')).toBeUndefined();
		expect(extractReplyToEmail('+375 29 850-79-80')).toBeUndefined();

		const formatted = formatEmailMessage(sampleSubmission, fixedDate);
		expect(formatted.replyTo).toBe('ales@example.by');
		expect(formatted.subject).toContain('Алесь Коваль');
	});

	it('builds dot-stuffed multipart MIME messages without CRLF header injection', () => {
		const mime = buildMimeEmail(
			{
				...sampleSubmission,
				name: 'Тест\r\nBcc: attacker@evil.test',
			},
			'kuzminkdk@gmail.com',
			'kuzminkdk@gmail.com',
			fixedDate,
		);

		expect(mime).not.toContain('\r\nBcc:');
		expect(mime).toContain('MIME-Version: 1.0');
		expect(mime).toContain('Reply-To: <ales@example.by>');
		expect(mime).toContain('Content-Type: multipart/alternative;');
	});

	it('maps enquiries to the Notion Клиенты schema and chunks long descriptions', () => {
		const longMessage = 'А'.repeat(2300);
		const payload = buildNotionPagePayload(
			{...sampleSubmission, message: longMessage},
			DEFAULT_NOTION_CLIENTS_DATABASE_ID,
			fixedDate,
		);

		expect(payload.parent).toEqual({database_id: DEFAULT_NOTION_CLIENTS_DATABASE_ID});
		const properties = payload.properties as Record<string, unknown>;
		expect(properties['Имя']).toEqual({
			title: [{type: 'text', text: {content: 'Алесь Коваль'}}],
		});
		expect(properties['Номер телефона']).toEqual({
			rich_text: [{type: 'text', text: {content: 'ales@example.by'}}],
		});
		expect(properties['Дата']).toEqual({date: {start: '2026-12-25'}});
		expect(properties['Источник']).toEqual({multi_select: [{name: 'Сайт'}]});
		expect(properties['Статус']).toEqual({multi_select: [{name: 'Не начат'}]});

		const children = payload.children as Array<{type: string}>;
		const paragraphs = children.filter((block) => block.type === 'paragraph');
		expect(paragraphs).toHaveLength(2);
	});

	it('formats Telegram-bot submissions distinctly across Telegram, email and Notion', () => {
		const created = createTelegramBotSubmission({
			name: 'Мария',
			contact: '@maria_bakery',
			service: 'Сайты под ключ',
			budget: 'около 900 BYN',
			message: 'Нужен сайт для кофейни в Гродно.',
			locale: 'ru',
			sourceLabel: 'Личные сообщения @sun_priest_bot',
			telegramUser: {
				id: 555001,
				username: 'maria_bakery',
				firstName: 'Мария',
			},
		});

		expect(created.ok).toBe(true);
		if (!created.ok) return;

		const tgHtml = formatTelegramHtml(created.submission, fixedDate);
		expect(tgHtml).toContain('Заявка из Telegram-бота «Цифровая Беларусь»');
		expect(tgHtml).toContain('@maria_bakery');
		expect(tgHtml).toContain('Личные сообщения @sun_priest_bot');

		const email = formatEmailMessage(created.submission, fixedDate);
		expect(email.subject).toContain('Заявка из Telegram-бота');
		expect(email.html).toContain('DIGITAL BELARUS · TELEGRAM BOT');
		expect(email.text).toContain('Источник: Личные сообщения @sun_priest_bot');

		const notion = buildNotionPagePayload(
			created.submission,
			DEFAULT_NOTION_CLIENTS_DATABASE_ID,
			fixedDate,
		);
		const properties = notion.properties as Record<string, unknown>;
		expect(properties['Источник']).toEqual({multi_select: [{name: 'Telegram-бот'}]});
		expect(properties['Статус']).toEqual({multi_select: [{name: 'Не начат'}]});
	});
});

describe('deliverContactSubmission', () => {
	const fullConfig: ContactEnvConfig = {
		telegramBotToken: 'tg-test-token',
		telegramChatId: DEFAULT_TELEGRAM_CHAT_ID,
		notionApiKey: 'ntn-test-token',
		notionClientsDatabaseId: DEFAULT_NOTION_CLIENTS_DATABASE_ID,
		resendApiKey: 're-test-token',
		contactEmailFrom: 'Цифровая Беларусь <onboarding@resend.dev>',
		contactEmailTo: 'kuzminkdk@gmail.com',
		gmailUser: 'kuzminkdk@gmail.com',
		gmailAppPassword: '',
	};

	it('returns 503 not_configured when no delivery credentials are present', async () => {
		const emptyConfig = readContactEnvConfig({});
		const result = await deliverContactSubmission(sampleSubmission, emptyConfig);
		expect(result).toEqual({
			ok: false,
			status: 503,
			error: 'not_configured',
			channels: {
				telegram: 'skipped',
				email: 'skipped',
				notion: 'skipped',
			},
		});
	});

	it('delivers to Telegram, Resend email, and Notion in parallel', async () => {
		const calls: string[] = [];
		const mockFetch: typeof fetch = vi.fn(async (input) => {
			const url = String(input);
			calls.push(url);
			if (url.includes('api.telegram.org')) {
				return new Response(JSON.stringify({ok: true, result: {message_id: 1}}), {
					status: 200,
				});
			}
			return new Response(JSON.stringify({id: 'ok'}), {status: 200});
		});

		const result = await deliverContactSubmission(sampleSubmission, fullConfig, {
			fetchImpl: mockFetch,
			now: fixedDate,
		});

		expect(result).toEqual({
			ok: true,
			status: 200,
			channels: {
				telegram: 'sent',
				email: 'sent',
				notion: 'sent',
			},
		});
		expect(calls).toHaveLength(3);
		expect(calls.some((url) => url.includes('api.telegram.org'))).toBe(true);
		expect(calls.some((url) => url.includes('api.resend.com/emails'))).toBe(true);
		expect(calls.some((url) => url.includes('api.notion.com/v1/pages'))).toBe(true);
	});

	it('falls back to Gmail SMTP when Resend fails and GMAIL_APP_PASSWORD is set', async () => {
		const smtpSender = vi.fn(async () => undefined);
		const mockFetch: typeof fetch = vi.fn(async (input) => {
			const url = String(input);
			if (url.includes('api.resend.com')) {
				return new Response('rate limit', {status: 429});
			}
			return new Response(JSON.stringify({ok: true}), {status: 200});
		});

		const result = await deliverContactSubmission(
			sampleSubmission,
			{...fullConfig, gmailAppPassword: 'abcd efgh ijkl mnop'},
			{fetchImpl: mockFetch, smtpSender, now: fixedDate},
		);

		expect(smtpSender).toHaveBeenCalledTimes(1);
		expect(result.ok).toBe(true);
		expect(result.channels.email).toBe('sent');
	});

	it('keeps submission successful when Telegram succeeds even if Notion fails', async () => {
		const errors: string[] = [];
		const mockFetch: typeof fetch = vi.fn(async (input) => {
			const url = String(input);
			if (url.includes('api.notion.com')) {
				return new Response('unauthorized', {status: 401});
			}
			return new Response(JSON.stringify({ok: true}), {status: 200});
		});

		const result = await deliverContactSubmission(
			sampleSubmission,
			{...fullConfig, resendApiKey: undefined},
			{
				fetchImpl: mockFetch,
				now: fixedDate,
				onError: (channel) => errors.push(channel),
			},
		);

		expect(result).toEqual({
			ok: true,
			status: 200,
			channels: {
				telegram: 'sent',
				email: 'skipped',
				notion: 'failed',
			},
		});
		expect(errors).toEqual(['notion']);
	});
});

describe('rate limit and origin checks', () => {
	beforeEach(() => {
		resetContactRateLimitStore();
	});

	it('enforces 5 requests per 10-minute window per IP', () => {
		const baseTime = 1_700_000_000_000;
		for (let i = 0; i < 5; i += 1) {
			expect(checkContactRateLimit('203.0.113.10', baseTime + i * 1000).allowed).toBe(true);
		}
		const blocked = checkContactRateLimit('203.0.113.10', baseTime + 6000);
		expect(blocked.allowed).toBe(false);
		expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
	});

	it('accepts studio domains and rejects foreign origins', () => {
		expect(isAllowedOrigin('https://digital-belarus.by', 'https://digital-belarus.by')).toBe(
			true,
		);
		expect(
			isAllowedOrigin('https://www.digital-belarus.by', 'https://digital-belarus.by'),
		).toBe(true);
		expect(
			isAllowedOrigin('https://digital-belarus.vercel.app', 'https://digital-belarus.by'),
		).toBe(true);
		expect(isAllowedOrigin('https://evil.example', 'https://digital-belarus.by')).toBe(false);
	});
});
