import {beforeEach, describe, expect, it, vi} from 'vitest';
import {
	BOT_TOOLS,
	buildBotSystemPrompt,
	classifyIncomingMessage,
	formatTelegramReplyHtml,
	getChatSessionTurns,
	handleTelegramUpdate,
	isPostedAsChannelOrGroup,
	NO_REPLY_TOKEN,
	parseBotIdFromToken,
	resetTelegramBotStores,
	splitTelegramChunks,
	TELEGRAM_CHANNEL_BOT_ID,
	TELEGRAM_GROUP_ANON_BOT_ID,
	verifyTelegramWebhookSecret,
	type TelegramBotEnvConfig,
	type TelegramMessage,
	type TelegramUpdate,
} from '../src/lib/telegram-bot';
import {
	buildStudioKnowledgeBase,
	DEFAULT_STUDIO_CHANNEL_ID,
	DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
	detectBotLocale,
	renderWelcomeMessage,
	runStudioEstimate,
} from '../src/lib/studio-knowledge';
import type {ContactSubmission} from '../src/lib/contact';

const testConfig: TelegramBotEnvConfig = {
	contact: {
		telegramBotToken: '9222550027:test-secret-token',
		telegramChatId: '760037529',
		notionApiKey: 'ntn-test',
		notionClientsDatabaseId: '425eb8b9-2991-8018-9b78-e871539747ec',
		resendApiKey: 're-test',
		contactEmailFrom: 'Цифровая Беларусь <onboarding@resend.dev>',
		contactEmailTo: 'kuzminkdk@gmail.com',
		gmailUser: 'kuzminkdk@gmail.com',
		gmailAppPassword: undefined,
	},
	telegramWebhookSecret: 'webhook-secret-123456',
	telegramBotUsername: 'sun_priest_bot',
	telegramBotId: 9222550027,
	studioChannelId: DEFAULT_STUDIO_CHANNEL_ID,
	studioDiscussionChatId: DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
	deepseekApiKey: 'ds-test-key',
	deepseekModel: 'deepseek-chat',
	deepseekBaseUrl: 'https://api.deepseek.com',
};

function makeMessage(overrides: Partial<TelegramMessage> = {}): TelegramMessage {
	return {
		message_id: 101,
		from: {
			id: 10001,
			is_bot: false,
			first_name: 'Иван',
			username: 'ivan_by',
			language_code: 'ru',
		},
		chat: {
			id: 10001,
			type: 'private',
		},
		text: 'Привет',
		...overrides,
	};
}

describe('webhook security and helpers', () => {
	it('verifies Telegram webhook secret using constant-time comparison', () => {
		expect(verifyTelegramWebhookSecret('webhook-secret-123456', 'webhook-secret-123456')).toBe(
			true,
		);
		expect(verifyTelegramWebhookSecret('wrong-secret', 'webhook-secret-123456')).toBe(false);
		expect(verifyTelegramWebhookSecret(null, 'webhook-secret-123456')).toBe(false);
		expect(verifyTelegramWebhookSecret('webhook-secret-123456', undefined)).toBe(false);
	});

	it('extracts numeric bot ID from Telegram bot token', () => {
		expect(parseBotIdFromToken('9222550027:ABC_xyz')).toBe(9222550027);
		expect(parseBotIdFromToken('invalid')).toBeUndefined();
		expect(parseBotIdFromToken(undefined)).toBeUndefined();
	});

	it('detects Russian, Belarusian and English locales cleanly', () => {
		expect(detectBotLocale('Сколько стоит сайт для кафе?', 'ru')).toBe('ru');
		expect(detectBotLocale('Колькі каштуе сайт для кавярні ў Ваўкавыску?', 'ru')).toBe('be');
		expect(detectBotLocale('How much does a Telegram bot cost?', 'ru')).toBe('en');
		expect(detectBotLocale('/start', 'be')).toBe('be');
		expect(detectBotLocale('/start', 'en')).toBe('en');
	});
});

describe('studio knowledge base and estimate tool', () => {
	it('builds public knowledge base with demo honesty and no invented URLs', () => {
		const kb = buildStudioKnowledgeBase();
		expect(kb).toContain('Тавкор Плюс');
		expect(kb).toContain('DEMO PROJECT');
		expect(kb).toContain('NO live public demo URL');
		expect(kb).toContain('kuzminkdk@gmail.com');
		expect(kb).toContain('@kuzminklk');
		expect(kb).toContain('−25%');
	});

	it('runs exact calculator math matching the website', () => {
		const regionalSite = runStudioEstimate({
			typeId: 'websites',
			scaleId: 'regional',
			optionIds: ['seo'],
			supportId: 'included',
			locale: 'ru',
		});

		expect(regionalSite.ok).toBe(true);
		if (!regionalSite.ok) return;
		// 1200 * 0.75 = 900; 300 * 0.75 = 225 -> rounded to nearest 50 = 250; total = 1150
		expect(regionalSite.priceByn).toBe(1150);
		expect(regionalSite.estimatedDays).toBe(12);
		expect(regionalSite.calculatorUrl).toBe('https://digital-belarus.by/ru/calculator');

		const invalid = runStudioEstimate({typeId: 'nonexistent'});
		expect(invalid.ok).toBe(false);
	});

	it('exposes ONLY read-only estimate and write-only inquiry tools (zero DB read tools)', () => {
		const toolNames = BOT_TOOLS.map((t) => t.function.name);
		expect(toolNames).toEqual(['calculate_estimate', 'submit_project_inquiry']);
	});
});

describe('message classification (DM and group chats)', () => {
	it('ignores bots, channel posts, automatic channel forwards, and foreign bot commands', () => {
		expect(
			classifyIncomingMessage(
				makeMessage({from: {id: 2, is_bot: true, first_name: 'OtherBot'}}),
				'sun_priest_bot',
				9222550027,
			),
		).toEqual({action: 'ignore', reason: 'from_bot'});

		expect(
			classifyIncomingMessage(
				makeMessage({chat: {id: -1001, type: 'channel'}}),
				'sun_priest_bot',
				9222550027,
			),
		).toEqual({action: 'ignore', reason: 'channel_post'});

		expect(
			classifyIncomingMessage(
				makeMessage({
					chat: {id: -1002, type: 'supergroup', title: 'Comments'},
					is_automatic_forward: true,
					text: 'Новый пост в канале',
				}),
				'sun_priest_bot',
				9222550027,
			),
		).toEqual({action: 'ignore', reason: 'automatic_channel_forward'});

		expect(
			classifyIncomingMessage(
				makeMessage({
					chat: {id: -1002, type: 'supergroup'},
					text: '/start@other_bot',
				}),
				'sun_priest_bot',
				9222550027,
			),
		).toEqual({action: 'ignore', reason: 'command_for_other_bot'});
	});

	it('classifies direct mentions, bot replies, channel comments and ambient project queries in groups', () => {
		const groupMention = classifyIncomingMessage(
			makeMessage({
				chat: {id: -1002, type: 'supergroup', title: 'Обсуждение'},
				text: '@sun_priest_bot расскажи про Тавкор Плюс',
			}),
			'sun_priest_bot',
			9222550027,
		);
		expect(groupMention).toMatchObject({
			action: 'ai',
			mode: 'group_direct',
			text: 'расскажи про Тавкор Плюс',
		});

		const replyToBot = classifyIncomingMessage(
			makeMessage({
				chat: {id: -1002, type: 'supergroup'},
				text: 'А сколько это займёт по времени?',
				reply_to_message: {
					message_id: 50,
					from: {id: 9222550027, is_bot: true, username: 'sun_priest_bot'},
					chat: {id: -1002, type: 'supergroup'},
					text: 'Сайт под ключ стоит от 1 200 BYN.',
				},
			}),
			'sun_priest_bot',
			9222550027,
		);
		expect(replyToBot).toMatchObject({
			action: 'ai',
			mode: 'group_direct',
		});

		const channelComment = classifyIncomingMessage(
			makeMessage({
				chat: {id: -1002, type: 'supergroup'},
				text: 'Хочу такой же каталог для нашего производства',
				reply_to_message: {
					message_id: 10,
					is_automatic_forward: true,
					sender_chat: {id: -1005997446138, type: 'channel', title: 'Цифровая Беларусь'},
					chat: {id: -1002, type: 'supergroup'},
					caption: 'Разработка · «Тавкор Плюс» — 111 статических страниц',
				},
			}),
			'sun_priest_bot',
			9222550027,
		);
		expect(channelComment).toMatchObject({
			action: 'ai',
			mode: 'group_ambient',
		});
		if (channelComment.action === 'ai') {
			expect(channelComment.replyContext).toContain('Тавкор Плюс');
		}

		const ambientProjectQ = classifyIncomingMessage(
			makeMessage({
				chat: {id: -1002, type: 'supergroup'},
				text: 'Подскажите, сколько стоит Telegram-бот для записи?',
			}),
			'sun_priest_bot',
			9222550027,
		);
		expect(ambientProjectQ).toMatchObject({action: 'ai', mode: 'group_ambient'});

		const casualChat = classifyIncomingMessage(
			makeMessage({
				chat: {id: -1002, type: 'supergroup'},
				text: 'Всем привет, отличная погода сегодня',
			}),
			'sun_priest_bot',
			9222550027,
		);
		expect(casualChat).toEqual({action: 'ignore', reason: 'group_off_topic'});

		const directedAtOther = classifyIncomingMessage(
			makeMessage({
				chat: {id: -1002, type: 'supergroup'},
				text: '@vasya привет, посмотри сайт вечером?',
			}),
			'sun_priest_bot',
			9222550027,
		);
		expect(directedAtOther).toEqual({action: 'ignore', reason: 'directed_at_other_user'});
	});
	it('handles Channel_Bot, GroupAnonymousBot, studio discussion chat, and studio channel forwards', () => {
		const postedAsChannel = makeMessage({
			from: {
				id: TELEGRAM_CHANNEL_BOT_ID,
				is_bot: true,
				username: 'Channel_Bot',
				first_name: 'Channel',
			},
			sender_chat: {
				id: DEFAULT_STUDIO_CHANNEL_ID,
				type: 'channel',
				title: 'Цифровая Беларусь',
				username: 'digital_belarus_sun',
			},
			chat: {
				id: DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
				type: 'supergroup',
				title: 'Чат Цифровой Беларуси',
			},
			text: 'Привет! Как дела под куполом?',
		});
		expect(isPostedAsChannelOrGroup(postedAsChannel)).toBe(true);
		expect(
			classifyIncomingMessage(postedAsChannel, 'sun_priest_bot', 9222550027),
		).toMatchObject({
			action: 'ai',
			mode: 'group_ambient',
			isStudioChat: true,
		});

		const postedAsAnonAdmin = makeMessage({
			from: {
				id: TELEGRAM_GROUP_ANON_BOT_ID,
				is_bot: true,
				username: 'GroupAnonymousBot',
				first_name: 'Group',
			},
			sender_chat: {
				id: DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
				type: 'supergroup',
				title: 'Чат Цифровой Беларуси',
			},
			chat: {
				id: DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
				type: 'supergroup',
				title: 'Чат Цифровой Беларуси',
			},
			text: 'Жрец, расскажи про цены',
		});
		expect(isPostedAsChannelOrGroup(postedAsAnonAdmin)).toBe(true);
		expect(
			classifyIncomingMessage(postedAsAnonAdmin, 'sun_priest_bot', 9222550027),
		).toMatchObject({
			action: 'ai',
			mode: 'group_ambient',
			isStudioChat: true,
		});

		const studioChannelForward = makeMessage({
			from: {id: 777000, is_bot: false, first_name: 'Telegram'},
			sender_chat: {
				id: DEFAULT_STUDIO_CHANNEL_ID,
				type: 'channel',
				title: 'Цифровая Беларусь',
				username: 'digital_belarus_sun',
			},
			chat: {
				id: DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
				type: 'supergroup',
				title: 'Чат Цифровой Беларуси',
			},
			is_automatic_forward: true,
			text: 'Сделал комментарии!',
		});
		expect(
			classifyIncomingMessage(studioChannelForward, 'sun_priest_bot', 9222550027),
		).toMatchObject({
			action: 'ai',
			mode: 'channel_forward',
			isStudioChat: true,
		});

		const studioChatGreeting = makeMessage({
			chat: {
				id: DEFAULT_STUDIO_DISCUSSION_CHAT_ID,
				type: 'supergroup',
				title: 'Чат Цифровой Беларуси',
			},
			text: 'Всем привет в чате!',
		});
		expect(
			classifyIncomingMessage(studioChatGreeting, 'sun_priest_bot', 9222550027),
		).toMatchObject({
			action: 'ai',
			mode: 'group_ambient',
			isStudioChat: true,
		});

		const prompt = buildBotSystemPrompt({mode: 'dm', locale: 'ru'});
		expect(prompt).toContain('SUN PRIEST MYTHOS');
		expect(prompt).toContain('Solar Observatory');
		expect(renderWelcomeMessage('ru', false, false)).toContain('Солнечной Обсерватории');
	});
});

describe('Telegram HTML formatting and chunking', () => {
	it('preserves safe HTML tags, escapes unsafe markup, and converts basic Markdown', () => {
		const html = formatTelegramReplyHtml(
			'<b>Цена</b>: **от 900 BYN** (<script>alert(1)</script>) — [калькулятор](https://digital-belarus.by/ru/calculator) и <a href="javascript:evil()">bad</a>',
		);
		expect(html).toContain('<b>Цена</b>');
		expect(html).toContain('<b>от 900 BYN</b>');
		expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
		expect(html).toContain(
			'<a href="https://digital-belarus.by/ru/calculator">калькулятор</a>',
		);
		expect(html).not.toContain('href="javascript:');
	});

	it('recovers cleanly from unbalanced HTML tags and chunks long text', () => {
		const broken = formatTelegramReplyHtml('<b>Незакрытый тег & текст');
		expect(broken).toBe('Незакрытый тег &amp; текст');

		const long = `${'Абзац первый. '.repeat(200)}\n\n${'Абзац второй. '.repeat(200)}`;
		const chunks = splitTelegramChunks(long, 3900);
		expect(chunks.length).toBeGreaterThan(1);
		for (const chunk of chunks) {
			expect(chunk.length).toBeLessThanOrEqual(3900);
		}
	});
});

describe('handleTelegramUpdate end-to-end flows', () => {
	beforeEach(() => {
		resetTelegramBotStores();
	});

	it('handles /start with inline keyboard, deduplicates update_id, and handles /brief in group', async () => {
		const tgCalls: Array<{method: string; body: Record<string, unknown>}> = [];
		const mockFetch: typeof fetch = vi.fn(async (input, init) => {
			const url = String(input);
			const method = url.split('/').pop() ?? '';
			tgCalls.push({method, body: JSON.parse(String(init?.body ?? '{}'))});
			return new Response(JSON.stringify({ok: true, result: {message_id: 1}}), {status: 200});
		});

		const startUpdate: TelegramUpdate = {
			update_id: 1001,
			message: makeMessage({text: '/start'}),
		};

		const first = await handleTelegramUpdate(startUpdate, testConfig, {fetchImpl: mockFetch});
		expect(first).toEqual({handled: true, action: 'command:start', replied: true});
		expect(tgCalls).toHaveLength(1);
		expect(tgCalls[0]?.body.reply_markup).toBeDefined();

		// Duplicate update_id is ignored
		const duplicate = await handleTelegramUpdate(startUpdate, testConfig, {
			fetchImpl: mockFetch,
		});
		expect(duplicate).toEqual({handled: false, action: 'duplicate_update', replied: false});
		expect(tgCalls).toHaveLength(1);

		// /brief in group provides DM deep-link button
		const groupBrief = await handleTelegramUpdate(
			{
				update_id: 1002,
				message: makeMessage({
					chat: {id: -10055, type: 'supergroup', title: 'Чат'},
					text: '/brief@sun_priest_bot',
				}),
			},
			testConfig,
			{fetchImpl: mockFetch},
		);
		expect(groupBrief).toEqual({handled: true, action: 'command:brief', replied: true});
		const lastMarkup = JSON.stringify(tgCalls[1]?.body.reply_markup);
		expect(lastMarkup).toContain('t.me/sun_priest_bot?start=brief');
	});

	it('executes DeepSeek tool calls for write-only lead submission and enforces lead rate limits', async () => {
		const deliveredSubmissions: ContactSubmission[] = [];
		const deepseekToolPayloads: Array<Record<string, unknown>> = [];
		const telegramMessagesSent: string[] = [];

		let dsCall = 0;
		const mockFetch: typeof fetch = vi.fn(async (input, init) => {
			const url = String(input);
			const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;

			if (url.includes('api.deepseek.com')) {
				dsCall += 1;
				if (dsCall % 2 === 1) {
					return new Response(
						JSON.stringify({
							choices: [
								{
									message: {
										role: 'assistant',
										content: null,
										tool_calls: [
											{
												id: `call_${dsCall}`,
												type: 'function',
												function: {
													name: 'submit_project_inquiry',
													arguments: JSON.stringify({
														name: 'Алексей',
														contact: '@alex_minsk',
														service: 'Telegram-боты и Mini Apps',
														budget: '1 000 BYN',
														task: 'Нужен бот для записи клиентов в барбершоп.',
														locale: 'ru',
														userConfirmed: true,
													}),
												},
											},
										],
									},
								},
							],
						}),
						{status: 200},
					);
				}

				const msgs = body.messages as Array<{role: string; content: string}>;
				const toolMsg = msgs.find((m) => m.role === 'tool');
				if (toolMsg) {
					deepseekToolPayloads.push(JSON.parse(toolMsg.content));
				}

				return new Response(
					JSON.stringify({
						choices: [
							{
								message: {
									role: 'assistant',
									content:
										'Заявка передана Даниилу. Обычно он отвечает в течение часа.',
								},
							},
						],
					}),
					{status: 200},
				);
			}

			if (url.includes('/sendMessage')) {
				telegramMessagesSent.push(String(body.text ?? ''));
			}
			return new Response(JSON.stringify({ok: true, result: {message_id: dsCall}}), {
				status: 200,
			});
		});

		const deliverLead = vi.fn(async (submission: ContactSubmission) => {
			deliveredSubmissions.push(submission);
			return {
				ok: true as const,
				status: 200 as const,
				channels: {
					telegram: 'sent' as const,
					email: 'sent' as const,
					notion: 'sent' as const,
				},
			};
		});

		const baseDate = new Date('2026-12-27T12:00:00.000Z');

		// Submission 1 & 2 succeed
		for (let i = 1; i <= 2; i += 1) {
			const res = await handleTelegramUpdate(
				{
					update_id: 2000 + i,
					message: makeMessage({text: `Отправьте заявку #${i}`}),
				},
				testConfig,
				{fetchImpl: mockFetch, deliverLead, now: baseDate},
			);
			expect(res).toEqual({
				handled: true,
				action: 'ai:dm',
				replied: true,
				leadSubmitted: true,
			});
		}

		expect(deliveredSubmissions).toHaveLength(2);
		expect(deliveredSubmissions[0]?.source).toBe('telegram_bot');
		expect(deliveredSubmissions[0]?.telegramUser?.username).toBe('ivan_by');

		// Tool return payload NEVER contains Notion database IDs or internal records
		expect(deepseekToolPayloads[0]).toEqual({
			submitted: true,
			message:
				'Project inquiry successfully forwarded one-way to Daniil (Telegram, e-mail, and Notion CRM).',
		});

		// Submission 3 within the same hour is rate-limited
		const third = await handleTelegramUpdate(
			{
				update_id: 2003,
				message: makeMessage({text: 'Отправьте заявку #3'}),
			},
			testConfig,
			{fetchImpl: mockFetch, deliverLead, now: baseDate},
		);
		expect(third.leadSubmitted).toBe(false);
		expect(deliveredSubmissions).toHaveLength(2);
		expect(deepseekToolPayloads[2]).toMatchObject({
			submitted: false,
			reason: 'rate_limited',
		});
		expect(telegramMessagesSent.length).toBe(3);
	});

	it('stays silent on ambient group messages when DeepSeek returns NO_REPLY', async () => {
		const tgApiCalls: string[] = [];
		const mockFetch: typeof fetch = vi.fn(async (input) => {
			const url = String(input);
			if (url.includes('api.deepseek.com')) {
				return new Response(
					JSON.stringify({
						choices: [{message: {role: 'assistant', content: NO_REPLY_TOKEN}}],
					}),
					{status: 200},
				);
			}
			tgApiCalls.push(url);
			return new Response(JSON.stringify({ok: true}), {status: 200});
		});

		const outcome = await handleTelegramUpdate(
			{
				update_id: 3001,
				message: makeMessage({
					chat: {id: -100777, type: 'supergroup', title: 'Комментарии'},
					text: 'Кто знает, во сколько сегодня закрывается метро?',
				}),
			},
			testConfig,
			{fetchImpl: mockFetch},
		);

		expect(outcome).toEqual({
			handled: true,
			action: 'ambient:no_reply',
			replied: false,
			leadSubmitted: false,
		});
		// Neither typing indicator nor sendMessage was sent!
		expect(tgApiCalls).toHaveLength(0);
	});

	it('isolates per-chat memory and falls back to plain text if Telegram rejects HTML entities', async () => {
		let sendAttempts = 0;
		const sentPayloads: Array<Record<string, unknown>> = [];

		const mockFetch: typeof fetch = vi.fn(async (input, init) => {
			const url = String(input);
			const body = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;

			if (url.includes('api.deepseek.com')) {
				return new Response(
					JSON.stringify({
						choices: [
							{message: {role: 'assistant', content: '<b>Ответ</b> по проекту.'}},
						],
					}),
					{status: 200},
				);
			}

			if (url.includes('/sendMessage')) {
				sendAttempts += 1;
				sentPayloads.push(body);
				if (sendAttempts === 1) {
					return new Response(
						JSON.stringify({
							ok: false,
							description: "Bad Request: can't parse entities",
						}),
						{status: 400},
					);
				}
			}

			return new Response(JSON.stringify({ok: true, result: {message_id: 9}}), {status: 200});
		});

		const now = new Date('2026-12-27T12:15:00.000Z');
		const outcome = await handleTelegramUpdate(
			{
				update_id: 4001,
				message: makeMessage({
					chat: {id: 11111, type: 'private'},
					from: {id: 11111, is_bot: false, first_name: 'Анна'},
					text: 'Расскажите про цены',
				}),
			},
			testConfig,
			{fetchImpl: mockFetch, now},
		);

		expect(outcome.replied).toBe(true);
		expect(sendAttempts).toBe(2);
		expect(sentPayloads[0]?.parse_mode).toBe('HTML');
		expect(sentPayloads[1]?.parse_mode).toBeUndefined();
		expect(sentPayloads[1]?.text).toBe('Ответ по проекту.');

		// Chat 11111 has its own session; chat 22222 has zero access to it
		expect(getChatSessionTurns(11111, now.getTime())).toHaveLength(2);
		expect(getChatSessionTurns(22222, now.getTime())).toHaveLength(0);
	});
});
