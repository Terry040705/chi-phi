import { apiRequest } from './apiClient.js';

export const transactionService = {
  async list(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, String(value));
      }
    });
    const qs = params.toString();
    const res = await apiRequest(`/api/transactions${qs ? `?${qs}` : ''}`);
    return res.data;
  },

  async create(payload) {
    const res = await apiRequest('/api/transactions', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async update(id, payload) {
    const res = await apiRequest(`/api/transactions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async remove(id) {
    const res = await apiRequest(`/api/transactions/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
