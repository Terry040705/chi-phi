import { apiRequest } from './apiClient.js';

export const aiService = {
  async suggestCategory({ description, type }) {
    const res = await apiRequest('/api/ai/suggest-category', {
      method: 'POST',
      body: JSON.stringify({ description, type }),
    });
    return res.data;
  },

  async chat({ messages, month }) {
    const res = await apiRequest('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ messages, month }),
    });
    return res.data;
  },
};
