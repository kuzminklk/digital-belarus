import * as tls from 'node:tls';
import {randomUUID} from 'node:crypto';
import {site} from './site';

export const DEFAULT_TELEGRAM_CHAT_ID = '760037529';
export const DEFAULT_NOTION_CLIENTS_DATABASE_ID = '425eb8b9-2991-8018-9b78-e871539747ec';
export const DEFAULT_CONTACT_EMAIL_TO = site.email;
export const DEFAULT_RESEND_FROM = 'Цифровая Беларусь <onboarding@resend.dev>';

export const MIN_FORM_ELAPSED_MS = 1200;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_KEYS = 500;
const REQUEST_TIMEOUT_MS = 8000;
const SMTP_TIMEOUT_MS = 10000;
const NOTION_BLOCK_TEXT_LIMIT = 1800;
const TELEGRAM_TEXT_LIMIT = 3900;

export type ContactLocale = 'ru' | 'be' | 'en';
export type ContactSource = 'website' | 'telegram_bot';

export type ContactTelegramUser = {
	id: number;
	username?: string;
	firstName?: string;
	lastName?: string;
};

export type ContactSubmission = {
	name: string;
	contact: string;
	service: string;
	budget: string;
	message: string;
	locale: ContactLocale;
	page: string;
	source?: ContactSource;
	sourceLabel?: string;
	telegramUser?: ContactTelegramUser;
};

export type ParsedContactResult =
	| {
			kind: 'invalid';
			field: 'name' | 'contact' | 'consent' | 'payload';
			message: string;
	  }
	| {
			kind: 'spam';
			reason: 'honeypot' | 'too_fast';
	  }
	| {
			kind: 'valid';
			submission: ContactSubmission;
	  };

export type ChannelStatus = 'sent' | 'skipped' | 'failed';

export type DeliveryChannels = {
	telegram: ChannelStatus;
	email: ChannelStatus;
	notion: ChannelStatus;
};

export type ContactDeliveryResult =
	| {
			ok: true;
			status: 200;
			channels: DeliveryChannels;
	  }
	| {
			ok: false;
			status: 502 | 503;
			error: 'not_configured' | 'delivery_failed';
			channels: DeliveryChannels;
	  };

export type ContactEnvConfig = {
	telegramBotToken?: string;
	telegramChatId: string;
	notionApiKey?: string;
	notionClientsDatabaseId: string;
	resendApiKey?: string;
	contactEmailFrom: string;
	contactEmailTo: string;
	gmailUser: string;
	gmailAppPassword?: string;
};

export function readContactEnvConfig(
	env: Record<string, string | undefined> = process.env,
): ContactEnvConfig {
	const clean = (value?: string) => {
		const trimmed = value?.trim();
		return trimmed ? trimmed : undefined;
	};

	return {
		telegramBotToken: clean(env.TELEGRAM_BOT_TOKEN),
		telegramChatId: clean(env.TELEGRAM_CHAT_ID) ?? DEFAULT_TELEGRAM_CHAT_ID,
		notionApiKey: clean(env.NOTION_API_KEY) ?? clean(env.NOTION_TOKEN),
		notionClientsDatabaseId:
			clean(env.NOTION_CLIENTS_DATABASE_ID) ?? DEFAULT_NOTION_CLIENTS_DATABASE_ID,
		resendApiKey: clean(env.RESEND_API_KEY),
		contactEmailFrom: clean(env.CONTACT_EMAIL_FROM) ?? DEFAULT_RESEND_FROM,
		contactEmailTo: clean(env.CONTACT_EMAIL_TO) ?? DEFAULT_CONTACT_EMAIL_TO,
		gmailUser: clean(env.GMAIL_USER) ?? site.email,
		gmailAppPassword: clean(env.GMAIL_APP_PASSWORD),
	};
}

function normalizeSingleLine(value: unknown, maxLength: number): string {
	if (typeof value !== 'string') return '';
	return value
		.replace(/[\u0000-\u001f\u007f]+/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, maxLength);
}

function normalizeMultiline(value: unknown, maxLength: number): string {
	if (typeof value !== 'string') return '';
	return value
		.replace(/\r\n?/g, '\n')
		.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, '')
		.trim()
		.slice(0, maxLength);
}

function normalizeLocale(value: unknown): ContactLocale {
	if (value === 'be' || value === 'en' || value === 'ru') return value;
	return 'ru';
}

export function parseContactSubmission(input: unknown): ParsedContactResult {
	if (!input || typeof input !== 'object' || Array.isArray(input)) {
		return {kind: 'invalid', field: 'payload', message: 'Expected a JSON object.'};
	}

	const raw = input as Record<string, unknown>;

	if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
		return {kind: 'spam', reason: 'honeypot'};
	}

	if (
		typeof raw.elapsedMs === 'number' &&
		Number.isFinite(raw.elapsedMs) &&
		raw.elapsedMs >= 0 &&
		raw.elapsedMs < MIN_FORM_ELAPSED_MS
	) {
		return {kind: 'spam', reason: 'too_fast'};
	}

	const name = normalizeSingleLine(raw.name, 120);
	if (!name) {
		return {kind: 'invalid', field: 'name', message: 'Name is required.'};
	}

	const contact = normalizeSingleLine(raw.contact, 160);
	if (!contact) {
		return {kind: 'invalid', field: 'contact', message: 'Contact is required.'};
	}

	if (raw.consent !== true) {
		return {kind: 'invalid', field: 'consent', message: 'Consent is required.'};
	}

	const service = normalizeSingleLine(raw.service, 160);
	const budget = normalizeSingleLine(raw.budget, 120);
	const message = normalizeMultiline(raw.message, 3000);
	const locale = normalizeLocale(raw.locale);
	const rawPage = normalizeSingleLine(raw.page, 200);
	const page = rawPage.startsWith('/') ? rawPage : `/${locale}/contact`;

	return {
		kind: 'valid',
		submission: {
			name,
			contact,
			service,
			budget,
			message,
			locale,
			page,
		},
	};
}

export type BotInquiryInput = {
	name?: unknown;
	contact?: unknown;
	service?: unknown;
	budget?: unknown;
	message?: unknown;
	locale?: unknown;
	sourceLabel?: unknown;
	telegramUser?: ContactTelegramUser;
};

export function createTelegramBotSubmission(
	input: BotInquiryInput,
): {ok: true; submission: ContactSubmission} | {ok: false; field: 'name' | 'contact' | 'message'} {
	const name = normalizeSingleLine(input.name, 120);
	if (!name) {
		return {ok: false, field: 'name'};
	}

	const contact = normalizeSingleLine(input.contact, 160);
	if (!contact) {
		return {ok: false, field: 'contact'};
	}

	const message = normalizeMultiline(input.message, 3000);
	if (!message) {
		return {ok: false, field: 'message'};
	}

	const service = normalizeSingleLine(input.service, 160);
	const budget = normalizeSingleLine(input.budget, 120);
	const locale = normalizeLocale(input.locale);
	const sourceLabel =
		normalizeSingleLine(input.sourceLabel, 140) || 'Telegram-бот (@sun_priest_bot)';

	return {
		ok: true,
		submission: {
			name,
			contact,
			service,
			budget,
			message,
			locale,
			page: '/telegram-bot',
			source: 'telegram_bot',
			sourceLabel,
			...(input.telegramUser ? {telegramUser: input.telegramUser} : {}),
		},
	};
}

function formatTelegramUserPlain(user?: ContactTelegramUser): string | undefined {
	if (!user) return undefined;
	const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();
	const username = user.username ? `@${user.username.replace(/^@+/, '')}` : '';
	if (username && fullName) return `${username} · ${fullName} (ID ${user.id})`;
	if (username) return `${username} (ID ${user.id})`;
	if (fullName) return `${fullName} (ID ${user.id})`;
	return `ID ${user.id}`;
}

function formatTelegramUserHtml(user?: ContactTelegramUser): string | undefined {
	if (!user) return undefined;
	const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();
	const username = user.username ? `@${user.username.replace(/^@+/, '')}` : '';
	if (username) {
		const suffix = fullName ? ` (${escapeHtml(fullName)}, ID ${user.id})` : ` (ID ${user.id})`;
		return `${escapeHtml(username)}${suffix}`;
	}
	const label = escapeHtml(fullName || `ID ${user.id}`);
	return `<a href="tg://user?id=${user.id}">${label}</a> (ID ${user.id})`;
}

export function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

export function sanitizeHeaderValue(value: string): string {
	return value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').trim();
}

export function extractReplyToEmail(contact: string): string | undefined {
	const candidate = contact.trim();
	if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(candidate)) {
		return candidate;
	}
	return undefined;
}

export function formatMinskTimestamp(now: Date = new Date()): {
	isoDate: string;
	display: string;
} {
	const parts = new Intl.DateTimeFormat('en-CA', {
		timeZone: 'Europe/Minsk',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	}).formatToParts(now);

	const get = (type: Intl.DateTimeFormatPartTypes) =>
		parts.find((part) => part.type === type)?.value ?? '';

	const isoDate = `${get('year')}-${get('month')}-${get('day')}`;
	const display = `${isoDate} ${get('hour')}:${get('minute')} (Минск)`;
	return {isoDate, display};
}

export function formatTelegramHtml(submission: ContactSubmission, now: Date = new Date()): string {
	const {display} = formatMinskTimestamp(now);
	const isBot = submission.source === 'telegram_bot';
	const heading = isBot
		? '<b>Заявка из Telegram-бота «Цифровая Беларусь»</b>'
		: '<b>Заявка с сайта «Цифровая Беларусь»</b>';
	const lines: string[] = [
		heading,
		'',
		`<b>Имя:</b> ${escapeHtml(submission.name)}`,
		`<b>Контакт:</b> ${escapeHtml(submission.contact)}`,
	];

	const tgUserHtml = formatTelegramUserHtml(submission.telegramUser);
	if (tgUserHtml) {
		lines.push(`<b>Telegram:</b> ${tgUserHtml}`);
	}

	if (submission.service) {
		lines.push(`<b>Что нужно:</b> ${escapeHtml(submission.service)}`);
	}
	if (submission.budget) {
		lines.push(`<b>Бюджет:</b> ${escapeHtml(submission.budget)}`);
	}
	if (submission.message) {
		const trimmedMsg =
			submission.message.length > 2600
				? `${submission.message.slice(0, 2600)}…`
				: submission.message;
		lines.push('', '<b>О задаче:</b>', escapeHtml(trimmedMsg));
	}

	const footerOrigin = isBot
		? submission.sourceLabel || 'Telegram-бот (@sun_priest_bot)'
		: submission.page;

	lines.push(
		'',
		`<i>${escapeHtml(submission.locale.toUpperCase())} · ${escapeHtml(footerOrigin)} · ${escapeHtml(display)}</i>`,
	);

	const joined = lines.join('\n');
	return joined.length > TELEGRAM_TEXT_LIMIT
		? `${joined.slice(0, TELEGRAM_TEXT_LIMIT)}…`
		: joined;
}

export function formatEmailMessage(
	submission: ContactSubmission,
	now: Date = new Date(),
): {
	subject: string;
	text: string;
	html: string;
	replyTo?: string;
} {
	const {display} = formatMinskTimestamp(now);
	const isBot = submission.source === 'telegram_bot';
	const title = isBot
		? 'Заявка из Telegram-бота «Цифровая Беларусь»'
		: 'Заявка с сайта «Цифровая Беларусь»';
	const subject = sanitizeHeaderValue(`${title} — ${submission.name}`);
	const replyTo = extractReplyToEmail(submission.contact);

	const rows: Array<{label: string; value: string}> = [
		{label: 'Имя', value: submission.name},
		{label: 'Контакт', value: submission.contact},
	];
	const tgUserPlain = formatTelegramUserPlain(submission.telegramUser);
	if (tgUserPlain) rows.push({label: 'Telegram', value: tgUserPlain});
	if (submission.service) rows.push({label: 'Что нужно', value: submission.service});
	if (submission.budget) rows.push({label: 'Бюджет', value: submission.budget});
	if (isBot) {
		rows.push({
			label: 'Источник',
			value: `${submission.sourceLabel || 'Telegram-бот (@sun_priest_bot)'} (${submission.locale.toUpperCase()})`,
		});
	} else {
		rows.push({
			label: 'Страница',
			value: `${submission.page} (${submission.locale.toUpperCase()})`,
		});
	}
	rows.push({label: 'Время', value: display});

	const textHeading = isBot
		? 'Заявка из Telegram-бота «Цифровая Беларусь» (@sun_priest_bot)'
		: 'Заявка с сайта «Цифровая Беларусь» (digital-belarus.by)';
	const textLines = [
		textHeading,
		'----------------------------------------',
		...rows.map((row) => `${row.label}: ${row.value}`),
	];
	if (submission.message) {
		textLines.push('', 'О задаче:', submission.message);
	}
	const text = textLines.join('\n');

	const tableRowsHtml = rows
		.map(
			(row) =>
				`<tr><td style="padding:8px 14px 8px 0;color:#635848;font-family:monospace;font-size:13px;text-transform:uppercase;vertical-align:top;white-space:nowrap;">${escapeHtml(row.label)}</td><td style="padding:8px 0;color:#12100d;font-size:15px;line-height:1.45;">${escapeHtml(row.value)}</td></tr>`,
		)
		.join('');

	const messageHtml = submission.message
		? `<div style="margin-top:18px;padding-top:16px;border-top:1px solid rgba(18,16,13,0.18);"><div style="color:#635848;font-family:monospace;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">О задаче</div><div style="color:#12100d;font-size:15px;line-height:1.55;white-space:pre-wrap;">${escapeHtml(submission.message)}</div></div>`
		: '';

	const eyebrow = isBot ? 'DIGITAL BELARUS · TELEGRAM BOT' : 'DIGITAL BELARUS · BRIEF';
	const html = `<!doctype html><html lang="ru"><body style="margin:0;padding:24px;background:#ebe2d1;color:#12100d;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;"><div style="max-width:600px;margin:0 auto;background:#f5efe2;border:1px solid rgba(18,16,13,0.3);border-top:3px solid #f0c419;padding:24px;"><div style="font-family:monospace;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#635848;margin-bottom:6px;">${eyebrow}</div><h1 style="margin:0 0 18px;font-size:20px;font-weight:600;color:#12100d;">${escapeHtml(title)}</h1><table style="width:100%;border-collapse:collapse;">${tableRowsHtml}</table>${messageHtml}</div></body></html>`;

	return {subject, text, html, replyTo};
}

function splitTextChunks(text: string, maxChunkLength: number): string[] {
	if (text.length <= maxChunkLength) return [text];
	const chunks: string[] = [];
	for (let offset = 0; offset < text.length; offset += maxChunkLength) {
		chunks.push(text.slice(offset, offset + maxChunkLength));
	}
	return chunks;
}

export function buildNotionPagePayload(
	submission: ContactSubmission,
	databaseId: string,
	now: Date = new Date(),
): Record<string, unknown> {
	const {isoDate, display} = formatMinskTimestamp(now);
	const isBot = submission.source === 'telegram_bot';

	const bulletLines: string[] = [`Имя: ${submission.name}`, `Контакт: ${submission.contact}`];
	const tgUserPlain = formatTelegramUserPlain(submission.telegramUser);
	if (tgUserPlain) bulletLines.push(`Telegram: ${tgUserPlain}`);
	if (submission.service) bulletLines.push(`Что нужно: ${submission.service}`);
	if (submission.budget) bulletLines.push(`Бюджет: ${submission.budget}`);
	if (isBot) {
		bulletLines.push(
			`Источник: ${submission.sourceLabel || 'Telegram-бот (@sun_priest_bot)'} (${submission.locale.toUpperCase()})`,
		);
	} else {
		bulletLines.push(`Страница: ${submission.page} (${submission.locale.toUpperCase()})`);
	}
	bulletLines.push(`Время заявки: ${display}`);

	const headingText = isBot
		? 'Заявка через Telegram-бота @sun_priest_bot'
		: 'Заявка с сайта digital-belarus.by';

	const children: Array<Record<string, unknown>> = [
		{
			object: 'block',
			type: 'heading_3',
			heading_3: {
				rich_text: [{type: 'text', text: {content: headingText}}],
			},
		},
		...bulletLines.map((line) => ({
			object: 'block',
			type: 'bulleted_list_item',
			bulleted_list_item: {
				rich_text: [{type: 'text', text: {content: line}}],
			},
		})),
	];

	if (submission.message) {
		children.push({
			object: 'block',
			type: 'heading_3',
			heading_3: {
				rich_text: [{type: 'text', text: {content: 'О задаче'}}],
			},
		});
		for (const chunk of splitTextChunks(submission.message, NOTION_BLOCK_TEXT_LIMIT)) {
			children.push({
				object: 'block',
				type: 'paragraph',
				paragraph: {
					rich_text: [{type: 'text', text: {content: chunk}}],
				},
			});
		}
	}

	return {
		parent: {database_id: databaseId},
		properties: {
			Имя: {
				title: [{type: 'text', text: {content: submission.name}}],
			},
			'Номер телефона': {
				rich_text: [{type: 'text', text: {content: submission.contact}}],
			},
			Дата: {
				date: {start: isoDate},
			},
			Источник: {
				multi_select: [{name: isBot ? 'Telegram-бот' : 'Сайт'}],
			},
			Статус: {
				multi_select: [{name: 'Не начат'}],
			},
		},
		children,
	};
}

export async function sendTelegramNotification(
	submission: ContactSubmission,
	config: Pick<ContactEnvConfig, 'telegramBotToken' | 'telegramChatId'>,
	fetchImpl: typeof fetch = fetch,
	now: Date = new Date(),
): Promise<void> {
	if (!config.telegramBotToken) {
		throw new Error('TELEGRAM_BOT_TOKEN is not configured.');
	}

	const response = await fetchImpl(
		`https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`,
		{
			method: 'POST',
			headers: {'Content-Type': 'application/json'},
			body: JSON.stringify({
				chat_id: config.telegramChatId,
				text: formatTelegramHtml(submission, now),
				parse_mode: 'HTML',
				disable_web_page_preview: true,
			}),
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		},
	);

	const data = (await response.json().catch(() => null)) as {
		ok?: boolean;
		description?: string;
	} | null;

	if (!response.ok || !data?.ok) {
		throw new Error(
			`Telegram API error (${response.status}): ${data?.description ?? 'unknown error'}`,
		);
	}
}

export async function sendResendEmail(
	submission: ContactSubmission,
	config: Pick<ContactEnvConfig, 'resendApiKey' | 'contactEmailFrom' | 'contactEmailTo'>,
	fetchImpl: typeof fetch = fetch,
	now: Date = new Date(),
): Promise<void> {
	if (!config.resendApiKey) {
		throw new Error('RESEND_API_KEY is not configured.');
	}

	const {subject, text, html, replyTo} = formatEmailMessage(submission, now);

	const response = await fetchImpl('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${config.resendApiKey}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			from: config.contactEmailFrom,
			to: [config.contactEmailTo],
			subject,
			text,
			html,
			...(replyTo ? {reply_to: replyTo} : {}),
		}),
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
	});

	if (!response.ok) {
		const errorBody = await response.text().catch(() => '');
		throw new Error(`Resend API error (${response.status}): ${errorBody.slice(0, 200)}`);
	}
}

function foldBase64(value: string): string {
	const base64 = Buffer.from(value, 'utf8').toString('base64');
	return base64.replace(/.{1,76}/g, '$&\r\n').trimEnd();
}

function encodeMimeHeaderUtf8(value: string): string {
	return `=?UTF-8?B?${Buffer.from(sanitizeHeaderValue(value), 'utf8').toString('base64')}?=`;
}

export function buildMimeEmail(
	submission: ContactSubmission,
	fromEmail: string,
	toEmail: string,
	now: Date = new Date(),
): string {
	const {subject, text, html, replyTo} = formatEmailMessage(submission, now);
	const cleanFrom = sanitizeHeaderValue(fromEmail);
	const cleanTo = sanitizeHeaderValue(toEmail);
	const boundary = `db_${randomUUID().replace(/-/g, '')}`;

	const headers: string[] = [
		`From: ${encodeMimeHeaderUtf8('Цифровая Беларусь')} <${cleanFrom}>`,
		`To: <${cleanTo}>`,
		...(replyTo ? [`Reply-To: <${sanitizeHeaderValue(replyTo)}>`] : []),
		`Subject: ${encodeMimeHeaderUtf8(subject)}`,
		`Date: ${now.toUTCString()}`,
		`Message-ID: <${randomUUID()}@digital-belarus.by>`,
		'MIME-Version: 1.0',
		`Content-Type: multipart/alternative; boundary="${boundary}"`,
	];

	const body = [
		...headers,
		'',
		`--${boundary}`,
		'Content-Type: text/plain; charset="UTF-8"',
		'Content-Transfer-Encoding: base64',
		'',
		foldBase64(text),
		`--${boundary}`,
		'Content-Type: text/html; charset="UTF-8"',
		'Content-Transfer-Encoding: base64',
		'',
		foldBase64(html),
		`--${boundary}--`,
		'',
	].join('\r\n');

	// Dot-stuff lines beginning with '.' per RFC 5321 section 4.5.2.
	return body.replace(/^\./gm, '..');
}

export async function sendGmailSmtpEmail(
	submission: ContactSubmission,
	config: Pick<ContactEnvConfig, 'gmailUser' | 'gmailAppPassword' | 'contactEmailTo'>,
	now: Date = new Date(),
): Promise<void> {
	const appPassword = config.gmailAppPassword?.replace(/\s+/g, '');
	if (!appPassword) {
		throw new Error('GMAIL_APP_PASSWORD is not configured.');
	}

	const fromEmail = sanitizeHeaderValue(config.gmailUser);
	const toEmail = sanitizeHeaderValue(config.contactEmailTo);
	const mimePayload = buildMimeEmail(submission, fromEmail, toEmail, now);
	const authPlain = Buffer.from(`\u0000${fromEmail}\u0000${appPassword}`, 'utf8').toString(
		'base64',
	);

	await new Promise<void>((resolve, reject) => {
		const socket = tls.connect({
			host: 'smtp.gmail.com',
			port: 465,
			servername: 'smtp.gmail.com',
		});

		let settled = false;
		let buffer = '';
		let step = 0;

		const finish = (err?: Error) => {
			if (settled) return;
			settled = true;
			socket.destroy();
			if (err) reject(err);
			else resolve();
		};

		socket.setTimeout(SMTP_TIMEOUT_MS, () => {
			finish(new Error('Gmail SMTP connection timed out.'));
		});

		socket.on('error', (err) => {
			finish(err instanceof Error ? err : new Error(String(err)));
		});

		socket.on('close', () => {
			if (!settled) {
				finish(new Error('Gmail SMTP connection closed unexpectedly.'));
			}
		});

		const advance = (code: number, responseLine: string) => {
			if (step === 0) {
				if (code !== 220) return finish(new Error(`SMTP greeting failed: ${code}`));
				step = 1;
				socket.write('EHLO digital-belarus.by\r\n');
			} else if (step === 1) {
				if (code !== 250) return finish(new Error(`SMTP EHLO failed: ${code}`));
				step = 2;
				socket.write(`AUTH PLAIN ${authPlain}\r\n`);
			} else if (step === 2) {
				if (code !== 235) {
					return finish(new Error(`SMTP AUTH failed (${code}): ${responseLine}`));
				}
				step = 3;
				socket.write(`MAIL FROM:<${fromEmail}>\r\n`);
			} else if (step === 3) {
				if (code !== 250) return finish(new Error(`SMTP MAIL FROM failed: ${code}`));
				step = 4;
				socket.write(`RCPT TO:<${toEmail}>\r\n`);
			} else if (step === 4) {
				if (code !== 250) return finish(new Error(`SMTP RCPT TO failed: ${code}`));
				step = 5;
				socket.write('DATA\r\n');
			} else if (step === 5) {
				if (code !== 354) return finish(new Error(`SMTP DATA failed: ${code}`));
				step = 6;
				socket.write(`${mimePayload}\r\n.\r\n`);
			} else if (step === 6) {
				if (code !== 250) return finish(new Error(`SMTP message rejected: ${code}`));
				step = 7;
				socket.write('QUIT\r\n');
				finish();
			}
		};

		socket.on('data', (chunk: Buffer) => {
			buffer += chunk.toString('utf8');
			let newlineIndex = buffer.indexOf('\r\n');
			while (newlineIndex !== -1) {
				const line = buffer.slice(0, newlineIndex);
				buffer = buffer.slice(newlineIndex + 2);
				// Final line of an SMTP reply has a space after the 3-digit status code (e.g. "250 OK").
				if (/^\d{3}(?: |$)/.test(line)) {
					const code = Number.parseInt(line.slice(0, 3), 10);
					advance(code, line);
				}
				newlineIndex = buffer.indexOf('\r\n');
			}
		});
	});
}

export async function sendEmailNotification(
	submission: ContactSubmission,
	config: Pick<
		ContactEnvConfig,
		'resendApiKey' | 'contactEmailFrom' | 'contactEmailTo' | 'gmailUser' | 'gmailAppPassword'
	>,
	deps: {
		fetchImpl?: typeof fetch;
		smtpSender?: (
			sub: ContactSubmission,
			cfg: Pick<ContactEnvConfig, 'gmailUser' | 'gmailAppPassword' | 'contactEmailTo'>,
			at: Date,
		) => Promise<void>;
	} = {},
	now: Date = new Date(),
): Promise<void> {
	const fetchImpl = deps.fetchImpl ?? fetch;
	const smtpSender = deps.smtpSender ?? sendGmailSmtpEmail;

	if (config.resendApiKey) {
		try {
			await sendResendEmail(submission, config, fetchImpl, now);
			return;
		} catch (resendError) {
			if (!config.gmailAppPassword) throw resendError;
			await smtpSender(submission, config, now);
			return;
		}
	}

	if (config.gmailAppPassword) {
		await smtpSender(submission, config, now);
		return;
	}

	throw new Error('No email transport configured (RESEND_API_KEY or GMAIL_APP_PASSWORD).');
}

export async function addNotionClientRow(
	submission: ContactSubmission,
	config: Pick<ContactEnvConfig, 'notionApiKey' | 'notionClientsDatabaseId'>,
	fetchImpl: typeof fetch = fetch,
	now: Date = new Date(),
): Promise<void> {
	if (!config.notionApiKey) {
		throw new Error('NOTION_API_KEY is not configured.');
	}

	const response = await fetchImpl('https://api.notion.com/v1/pages', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${config.notionApiKey}`,
			'Content-Type': 'application/json',
			'Notion-Version': '2022-06-28',
		},
		body: JSON.stringify(
			buildNotionPagePayload(submission, config.notionClientsDatabaseId, now),
		),
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
	});

	if (!response.ok) {
		const errorBody = await response.text().catch(() => '');
		throw new Error(`Notion API error (${response.status}): ${errorBody.slice(0, 200)}`);
	}
}

export async function deliverContactSubmission(
	submission: ContactSubmission,
	config: ContactEnvConfig,
	deps: {
		fetchImpl?: typeof fetch;
		smtpSender?: (
			sub: ContactSubmission,
			cfg: Pick<ContactEnvConfig, 'gmailUser' | 'gmailAppPassword' | 'contactEmailTo'>,
			at: Date,
		) => Promise<void>;
		now?: Date;
		onError?: (channel: keyof DeliveryChannels, error: unknown) => void;
	} = {},
): Promise<ContactDeliveryResult> {
	const fetchImpl = deps.fetchImpl ?? fetch;
	const now = deps.now ?? new Date();
	const onError =
		deps.onError ??
		((channel, error) => {
			console.error(
				`[contact] ${channel} delivery failed:`,
				error instanceof Error ? error.message : 'unknown error',
			);
		});

	const hasTelegram = Boolean(config.telegramBotToken);
	const hasEmail = Boolean(config.resendApiKey || config.gmailAppPassword);
	const hasNotion = Boolean(config.notionApiKey);

	if (!hasTelegram && !hasEmail && !hasNotion) {
		return {
			ok: false,
			status: 503,
			error: 'not_configured',
			channels: {
				telegram: 'skipped',
				email: 'skipped',
				notion: 'skipped',
			},
		};
	}

	const runChannel = async (
		channel: keyof DeliveryChannels,
		enabled: boolean,
		task: () => Promise<void>,
	): Promise<ChannelStatus> => {
		if (!enabled) return 'skipped';
		try {
			await task();
			return 'sent';
		} catch (error) {
			onError(channel, error);
			return 'failed';
		}
	};

	const [telegram, email, notion] = await Promise.all([
		runChannel('telegram', hasTelegram, () =>
			sendTelegramNotification(submission, config, fetchImpl, now),
		),
		runChannel('email', hasEmail, () =>
			sendEmailNotification(
				submission,
				config,
				{fetchImpl, smtpSender: deps.smtpSender},
				now,
			),
		),
		runChannel('notion', hasNotion, () =>
			addNotionClientRow(submission, config, fetchImpl, now),
		),
	]);

	const channels: DeliveryChannels = {telegram, email, notion};
	const anyDirectAlertSent = telegram === 'sent' || email === 'sent';
	const onlyNotionConfiguredAndSent = !hasTelegram && !hasEmail && notion === 'sent';

	if (anyDirectAlertSent || onlyNotionConfiguredAndSent) {
		return {
			ok: true,
			status: 200,
			channels,
		};
	}

	return {
		ok: false,
		status: 502,
		error: 'delivery_failed',
		channels,
	};
}

const rateLimitStore = new Map<string, number[]>();

export function checkContactRateLimit(
	key: string,
	nowMs: number = Date.now(),
): {allowed: boolean; retryAfterSeconds: number} {
	const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
	const existing = (rateLimitStore.get(key) ?? []).filter((timestamp) => timestamp > cutoff);

	if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
		rateLimitStore.set(key, existing);
		const oldest = existing[0] ?? nowMs;
		const retryAfterSeconds = Math.max(
			1,
			Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000),
		);
		return {allowed: false, retryAfterSeconds};
	}

	existing.push(nowMs);
	rateLimitStore.set(key, existing);

	if (rateLimitStore.size > RATE_LIMIT_MAX_KEYS) {
		for (const [storedKey, timestamps] of rateLimitStore) {
			const active = timestamps.filter((timestamp) => timestamp > cutoff);
			if (active.length === 0) {
				rateLimitStore.delete(storedKey);
			} else {
				rateLimitStore.set(storedKey, active);
			}
			if (rateLimitStore.size <= RATE_LIMIT_MAX_KEYS) break;
		}
	}

	return {allowed: true, retryAfterSeconds: 0};
}

export function resetContactRateLimitStore(): void {
	rateLimitStore.clear();
}

export function isAllowedOrigin(originHeader: string | null, requestOrigin: string): boolean {
	if (!originHeader) return true;
	try {
		const origin = new URL(originHeader);
		const expected = new URL(requestOrigin);
		if (origin.host === expected.host) return true;
		if (
			origin.hostname === 'digital-belarus.by' ||
			origin.hostname === 'www.digital-belarus.by' ||
			origin.hostname.endsWith('.vercel.app')
		) {
			return true;
		}
		if (process.env.NEXT_PUBLIC_SITE_URL) {
			const configured = new URL(process.env.NEXT_PUBLIC_SITE_URL);
			if (origin.host === configured.host) return true;
		}
		return false;
	} catch {
		return false;
	}
}
