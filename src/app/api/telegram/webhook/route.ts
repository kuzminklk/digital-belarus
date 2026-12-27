import {after, NextResponse, type NextRequest} from 'next/server';
import {
	handleTelegramUpdate,
	readTelegramBotEnvConfig,
	verifyTelegramWebhookSecret,
	type TelegramUpdate,
} from '@/lib/telegram-bot';

export const runtime = 'nodejs';
export const maxDuration = 60;

const MAX_BODY_BYTES = 65_536;
const RESPONSE_HEADERS = {'Cache-Control': 'no-store'};

export async function POST(request: NextRequest) {
	const config = readTelegramBotEnvConfig();

	if (!config.contact.telegramBotToken || !config.telegramWebhookSecret) {
		return NextResponse.json(
			{ok: false, error: 'not_configured'},
			{status: 503, headers: RESPONSE_HEADERS},
		);
	}

	const secretHeader = request.headers.get('x-telegram-bot-api-secret-token');
	if (!verifyTelegramWebhookSecret(secretHeader, config.telegramWebhookSecret)) {
		return NextResponse.json(
			{ok: false, error: 'unauthorized'},
			{status: 401, headers: RESPONSE_HEADERS},
		);
	}

	const contentType = request.headers.get('content-type') ?? '';
	if (!contentType.toLowerCase().includes('application/json')) {
		return NextResponse.json(
			{ok: false, error: 'unsupported_media_type'},
			{status: 415, headers: RESPONSE_HEADERS},
		);
	}

	let rawText: string;
	try {
		rawText = await request.text();
	} catch {
		return NextResponse.json(
			{ok: false, error: 'invalid_payload'},
			{status: 400, headers: RESPONSE_HEADERS},
		);
	}

	if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
		return NextResponse.json(
			{ok: false, error: 'payload_too_large'},
			{status: 413, headers: RESPONSE_HEADERS},
		);
	}

	let body: unknown;
	try {
		body = JSON.parse(rawText);
	} catch {
		return NextResponse.json(
			{ok: false, error: 'invalid_json'},
			{status: 400, headers: RESPONSE_HEADERS},
		);
	}

	if (!body || typeof body !== 'object' || Array.isArray(body)) {
		return NextResponse.json(
			{ok: false, error: 'invalid_update'},
			{status: 400, headers: RESPONSE_HEADERS},
		);
	}

	const update = body as TelegramUpdate;
	if (typeof update.update_id !== 'number') {
		return NextResponse.json(
			{ok: false, error: 'invalid_update'},
			{status: 400, headers: RESPONSE_HEADERS},
		);
	}

	after(async () => {
		try {
			await handleTelegramUpdate(update, config);
		} catch (error) {
			console.error(
				'[telegram-webhook] unhandled error:',
				error instanceof Error ? error.message : 'unknown error',
			);
		}
	});

	return NextResponse.json({ok: true}, {status: 200, headers: RESPONSE_HEADERS});
}
