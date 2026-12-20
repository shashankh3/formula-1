const DEFAULT_FIREWORKS_MODEL = 'accounts/fireworks/models/deepseek-v4p1-flash-1214';
const FIREWORKS_ENDPOINT = 'https://api.fireworks.ai/inference/v1/chat/completions';

export interface FireworksMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface FireworksCallResult {
  content: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
}

export class AiNotConfiguredError extends Error {
  constructor(message = 'Fireworks API key is not configured on the server yet.') {
    super(message);
    this.name = 'AiNotConfiguredError';
  }
}

export function getFireworksModel(): string {
  const raw = process.env.FIREWORKS_MODEL?.trim();
  return raw && raw.length > 0 ? raw : DEFAULT_FIREWORKS_MODEL;
}

export function isFireworksConfigured(): boolean {
  const key = process.env.FIREWORKS_API_KEY?.trim();
  return Boolean(key && key.length >= 8);
}

/**
 * Strip DeepSeek reasoning <think>...</think> blocks if emitted so users see clean coaching only.
 */
export function stripThinkingTags(text: string): string {
  return text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

/**
 * Parse JSON reliably even if the model wraps it in markdown fences or emits thinking text.
 */
export function extractJsonObject<T>(rawText: string): T {
  const cleaned = stripThinkingTags(rawText)
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as T;
    }
    throw new Error('Model returned invalid JSON output');
  }
}

export async function callFireworksChat(params: {
  messages: FireworksMessage[];
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
  reasoningEffort?: 'none' | 'low' | 'medium' | 'high';
  timeoutMs?: number;
}): Promise<FireworksCallResult> {
  const apiKey = process.env.FIREWORKS_API_KEY?.trim();
  if (!apiKey || apiKey.length < 8) {
    throw new AiNotConfiguredError();
  }

  const model = getFireworksModel();
  const baseMaxTokens = params.maxTokens ?? 2400;
  const attempts: { reasoningEffort?: 'none' | 'low' | 'medium' | 'high'; maxTokens: number }[] = [
    { reasoningEffort: params.reasoningEffort ?? 'low', maxTokens: baseMaxTokens },
    { reasoningEffort: 'none', maxTokens: Math.max(baseMaxTokens, 2500) },
  ];

  let lastReason = 'empty content';
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), params.timeoutMs ?? 45000);

    try {
      const body: Record<string, unknown> = {
        model,
        messages: params.messages,
        temperature: params.temperature ?? 0.3,
        max_tokens: attempt.maxTokens,
      };
      if (attempt.reasoningEffort) {
        body.reasoning_effort = attempt.reasoningEffort;
      }
      if (params.jsonMode) {
        body.response_format = { type: 'json_object' };
      }

      const res = await fetch(FIREWORKS_ENDPOINT, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      const text = await res.text();
      if (!res.ok) {
        let detail = text.slice(0, 280);
        try {
          const errJson = JSON.parse(text) as { error?: { message?: string } | string };
          if (typeof errJson.error === 'string') detail = errJson.error;
          else if (errJson.error?.message) detail = errJson.error.message;
        } catch {
          // leave raw slice
        }
        throw new Error(`Fireworks API error (${res.status}): ${detail}`);
      }

      const json = JSON.parse(text) as {
        choices?: {
          finish_reason?: string;
          message?: { content?: string | null; reasoning_content?: string | null };
        }[];
        usage?: {
          prompt_tokens?: number;
          completion_tokens?: number;
          completion_tokens_details?: { reasoning_tokens?: number };
        };
        model?: string;
      };

      const choice = json.choices?.[0];
      const rawContent = choice?.message?.content ?? '';
      const cleaned = stripThinkingTags(rawContent);
      if (cleaned) {
        return {
          content: cleaned,
          model: json.model || model,
          promptTokens: Number(json.usage?.prompt_tokens ?? 0),
          completionTokens: Number(json.usage?.completion_tokens ?? 0),
        };
      }

      const rTok = Number(json.usage?.completion_tokens_details?.reasoning_tokens ?? 0);
      lastReason = `finish_reason=${choice?.finish_reason ?? 'unknown'}, reasoning_tokens=${rTok}`;
      console.warn(
        `[fireworks] Empty content on attempt ${i + 1} (effort=${attempt.reasoningEffort}, max=${attempt.maxTokens}, ${lastReason})`
      );
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw new Error('Fireworks AI timed out — please retry in a moment.');
      }
      throw err;
    } finally {
      clearTimeout(timeout);
    }
  }

  throw new Error(`Fireworks API returned an empty response (${lastReason})`);
}
