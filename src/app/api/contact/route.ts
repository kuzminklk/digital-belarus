import {NextResponse, type NextRequest} from 'next/server';
import {
	checkContactRateLimit,
	deliverContactSubmission,
	isAllowedOrigin,
	parseContactSubmission,
	readContactEnvConfig,
} from '@/lib/contact';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 16_384;
const RESPONSE_HEADERS = {'Cache-Control': 'no-store'};

function extractClientIp(request: NextRequest): string {
	const forwarded = request.headers.get('x-forwarded-for');
	if (forwarded) {
		const first = forwarded.split(',')[0]?.trim();
		if (first) return first;
	}
	return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export async function POST(request: NextRequest) {
	if (
		process.env.NODE_ENV === 'production' &&
		!isAllowedOrigin(request.headers.get('origin'), request.nextUrl.origin)
	) {
		return NextResponse.json(
			{ok: false, error: 'forbidden_origin'},
			{status: 403, headers: RESPONSE_HEADERS},
		);
	}

	const contentType = request.headers.get('content-type') ?? '';
	if (!contentType.toLowerCase().includes('application/json')) {
		return NextResponse.json(
			{ok: false, error: 'unsupported_media_type'},
			{status: 415, headers: RESPONSE_HEADERS},
		);
	}

	const rate = checkContactRateLimit(extractClientIp(request));
	if (!rate.allowed) {
		return NextResponse.json(
			{ok: false, error: 'rate_limited'},
			{
				status: 429,
				headers: {
					...RESPONSE_HEADERS,
					'Retry-After': String(rate.retryAfterSeconds),
				},
			},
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

	const parsed = parseContactSubmission(body);
	if (parsed.kind === 'invalid') {
		return NextResponse.json(
			{ok: false, error: 'invalid_payload', field: parsed.field},
			{status: 400, headers: RESPONSE_HEADERS},
		);
	}

	if (parsed.kind === 'spam') {
		return NextResponse.json({ok: true}, {status: 200, headers: RESPONSE_HEADERS});
	}

	const result = await deliverContactSubmission(parsed.submission, readContactEnvConfig());
	return NextResponse.json(result, {status: result.status, headers: RESPONSE_HEADERS});
}
