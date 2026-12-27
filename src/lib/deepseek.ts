export const DEFAULT_DEEPSEEK_BASE_URL = 'https://api.deepseek.com';
export const DEFAULT_DEEPSEEK_MODEL = 'deepseek-chat';
const DEFAULT_DEEPSEEK_TIMEOUT_MS = 25_000;

export type DeepSeekToolCall = {
	id: string;
	type: 'function';
	function: {
		name: string;
		arguments: string;
	};
};

export type DeepSeekMessage =
	| {role: 'system'; content: string}
	| {role: 'user'; content: string}
	| {role: 'assistant'; content: string | null; tool_calls?: DeepSeekToolCall[]}
	| {role: 'tool'; tool_call_id: string; name?: string; content: string};

export type DeepSeekToolDefinition = {
	type: 'function';
	function: {
		name: string;
		description: string;
		parameters: Record<string, unknown>;
	};
};

export type DeepSeekClientConfig = {
	apiKey: string;
	model?: string;
	baseUrl?: string;
	timeoutMs?: number;
};

type DeepSeekChoiceMessage = {
	role?: string;
	content?: string | null;
	tool_calls?: DeepSeekToolCall[];
};

type DeepSeekApiResponse = {
	choices?: Array<{
		message?: DeepSeekChoiceMessage;
		finish_reason?: string;
	}>;
	error?: {
		message?: string;
		type?: string;
	};
};

export type DeepSeekToolExecutor = (
	name: string,
	args: Record<string, unknown>,
) => Promise<Record<string, unknown>>;

export type RunDeepSeekOptions = {
	config: DeepSeekClientConfig;
	messages: DeepSeekMessage[];
	tools?: DeepSeekToolDefinition[];
	executeTool?: DeepSeekToolExecutor;
	maxToolRounds?: number;
	maxTokens?: number;
	temperature?: number;
	fetchImpl?: typeof fetch;
};

export type RunDeepSeekResult = {
	content: string;
	toolCallsUsed: string[];
};

function parseToolArgs(raw: string): Record<string, unknown> {
	if (!raw || !raw.trim()) return {};
	try {
		const parsed: unknown = JSON.parse(raw);
		if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
			return parsed as Record<string, unknown>;
		}
		return {};
	} catch {
		return {};
	}
}

async function callDeepSeekOnce(
	config: DeepSeekClientConfig,
	messages: DeepSeekMessage[],
	tools: DeepSeekToolDefinition[] | undefined,
	options: {maxTokens: number; temperature: number; fetchImpl: typeof fetch},
): Promise<DeepSeekChoiceMessage> {
	const baseUrl = (config.baseUrl ?? DEFAULT_DEEPSEEK_BASE_URL).replace(/\/+$/, '');
	const model = config.model ?? DEFAULT_DEEPSEEK_MODEL;
	const timeoutMs = config.timeoutMs ?? DEFAULT_DEEPSEEK_TIMEOUT_MS;

	const body: Record<string, unknown> = {
		model,
		messages,
		max_tokens: options.maxTokens,
		temperature: options.temperature,
	};
	if (tools && tools.length > 0) {
		body.tools = tools;
		body.tool_choice = 'auto';
	}

	const response = await options.fetchImpl(`${baseUrl}/chat/completions`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${config.apiKey}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(body),
		signal: AbortSignal.timeout(timeoutMs),
	});

	const data = (await response.json().catch(() => null)) as DeepSeekApiResponse | null;

	if (!response.ok) {
		const detail = data?.error?.message ?? `HTTP ${response.status}`;
		throw new Error(`DeepSeek API error (${response.status}): ${detail.slice(0, 200)}`);
	}

	const message = data?.choices?.[0]?.message;
	if (!message) {
		throw new Error('DeepSeek API returned an empty choices array.');
	}

	return message;
}

export async function runDeepSeekConversation(
	options: RunDeepSeekOptions,
): Promise<RunDeepSeekResult> {
	const fetchImpl = options.fetchImpl ?? fetch;
	const maxToolRounds = options.maxToolRounds ?? 3;
	const maxTokens = options.maxTokens ?? 900;
	const temperature = options.temperature ?? 0.35;

	const thread: DeepSeekMessage[] = [...options.messages];
	const toolCallsUsed: string[] = [];

	for (let round = 0; round <= maxToolRounds; round += 1) {
		const allowTools =
			round < maxToolRounds && Boolean(options.tools?.length && options.executeTool);
		const assistantMessage = await callDeepSeekOnce(
			options.config,
			thread,
			allowTools ? options.tools : undefined,
			{maxTokens, temperature, fetchImpl},
		);

		const toolCalls = assistantMessage.tool_calls;
		if (!allowTools || !toolCalls || toolCalls.length === 0 || !options.executeTool) {
			return {
				content: (assistantMessage.content ?? '').trim(),
				toolCallsUsed,
			};
		}

		thread.push({
			role: 'assistant',
			content: assistantMessage.content ?? null,
			tool_calls: toolCalls,
		});

		for (const call of toolCalls) {
			const toolName = call.function.name;
			toolCallsUsed.push(toolName);
			const args = parseToolArgs(call.function.arguments);
			let result: Record<string, unknown>;
			try {
				result = await options.executeTool(toolName, args);
			} catch {
				result = {ok: false, error: 'Tool execution failed.'};
			}

			thread.push({
				role: 'tool',
				tool_call_id: call.id,
				name: toolName,
				content: JSON.stringify(result),
			});
		}
	}

	return {content: '', toolCallsUsed};
}
