import { apiRequest } from './apiClient.js';

export const budgetService = {
  async list(month) {
    const qs = month ? `?month=${encodeURIComponent(month)}` : '';
    const res = await apiRequest(`/api/budgets${qs}`);
    return res.data;
  },

  async create(payload) {
    const res = await apiRequest('/api/budgets', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async update(id, payload) {
    const res = await apiRequest(`/api/budgets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async remove(id) {
    const res = await apiRequest(`/api/budgets/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
