import { AppError } from '../middleware/errorHandler.js';

/**
 * Read AI provider settings from the environment.
 * Works with any OpenAI-compatible chat completions endpoint (OpenAI, Gemini, ...).
 */
export function getAiConfig() {
  return {
    apiKey: process.env.AI_API_KEY?.trim() || '',
    apiUrl: process.env.AI_API_URL?.trim() || 'https://api.openai.com/v1/chat/completions',
    model: process.env.AI_MODEL?.trim() || 'gpt-4o-mini',
  };
}

export function assertAiConfigured() {
  const config = getAiConfig();
  if (!config.apiKey) {
    throw new AppError(
      'Dịch vụ AI chưa được cấu hình (thiếu AI_API_KEY). Các tính năng khác vẫn hoạt động bình thường.',
      503
    );
  }
  return config;
}

/**
 * Send a chat completion request and return the assistant's text content.
 * Network/provider failures become a 503 AppError with a user-friendly message.
 */
export async function createChatCompletion({
  messages,
  temperature = 0.2,
  jsonMode = false,
  timeoutMs = 20000,
}) {
  const { apiKey, apiUrl, model } = assertAiConfigured();

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature,
        ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
        messages,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      throw new Error(`AI provider returned HTTP ${response.status}: ${errBody.slice(0, 500)}`);
    }

    const payload = await response.json();
    return payload?.choices?.[0]?.message?.content || '';
  } catch (err) {
    console.error('AI provider error:', err.message);
    throw new AppError('Không thể kết nối tới dịch vụ AI lúc này. Vui lòng thử lại sau.', 503);
  }
}
