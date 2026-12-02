import { categoryRepository } from '../repositories/categoryRepository.js';
import { AppError } from '../middleware/errorHandler.js';
import { validateType } from '../utils/validators.js';
import { createChatCompletion } from './aiClient.js';

function buildPrompt(description, type, categories) {
  const categoryList = categories.map((c) => `- id: ${c.id}, name: "${c.name}"`).join('\n');

  return `You are a transaction categorization assistant.

Your task is to suggest the most suitable category for a personal financial transaction.

Transaction:
Description: ${description}
Type: ${type}

Available categories:
${categoryList}

Rules:
1. Select only one category from the provided list.
2. Do not invent category IDs.
3. The category type must match the transaction type.
4. If the description is unclear, return needsReview: true.
5. Do not create or save transactions.
6. Return valid JSON only (no markdown code fences).

Expected output:
{
  "suggestedCategoryId": 1,
  "suggestedCategoryName": "Ăn uống",
  "reason": "Short explanation in Vietnamese.",
  "needsReview": false
}`;
}

export const aiService = {
  async suggestCategory({ description, type }) {
    if (!description || typeof description !== 'string' || !description.trim()) {
      throw new AppError('Vui lòng nhập mô tả giao dịch để AI gợi ý danh mục.', 400);
    }
    const validType = validateType(type || 'expense');
    const categories = categoryRepository.findAll({ type: validType });

    if (categories.length === 0) {
      throw new AppError('Không có danh mục nào khả dụng cho loại giao dịch này.', 400);
    }

    const prompt = buildPrompt(description.trim(), validType, categories);

    let aiRawText = '';
    try {
      aiRawText = await createChatCompletion({
        temperature: 0.1,
        jsonMode: true,
        timeoutMs: 15000,
        messages: [
          {
            role: 'system',
            content: 'You output strict JSON only for transaction categorization.',
          },
          { role: 'user', content: prompt },
        ],
      });
    } catch (err) {
      // Keep the form-specific hint that the user can still pick a category manually
      if (err instanceof AppError && err.statusCode === 503) {
        throw new AppError(`${err.message} Bạn vẫn có thể chọn danh mục thủ công.`, 503);
      }
      throw err;
    }

    let parsed;
    try {
      const cleaned = aiRawText.replace(/```json\s*|```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      throw new AppError(
        'Phản hồi từ AI không hợp lệ. Vui lòng chọn danh mục thủ công.',
        502
      );
    }

    const matchedCategory = categories.find(
      (c) => c.id === Number(parsed?.suggestedCategoryId)
    );
    if (!matchedCategory) {
      throw new AppError(
        'AI gợi ý danh mục không nằm trong danh sách hợp lệ. Vui lòng chọn thủ công.',
        502
      );
    }

    return {
      suggestedCategoryId: matchedCategory.id,
      suggestedCategoryName: matchedCategory.name,
      reason:
        typeof parsed.reason === 'string' && parsed.reason.trim()
          ? parsed.reason.trim()
          : 'Gợi ý dựa trên mô tả giao dịch.',
      needsReview: Boolean(parsed.needsReview),
    };
  },
};
