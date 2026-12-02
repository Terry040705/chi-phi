import { apiRequest } from './apiClient.js';

export const categoryService = {
  async list(type) {
    const qs = type ? `?type=${encodeURIComponent(type)}` : '';
    const res = await apiRequest(`/api/categories${qs}`);
    return res.data;
  },

  async create(payload) {
    const res = await apiRequest('/api/categories', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async update(id, payload) {
    const res = await apiRequest(`/api/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async remove(id) {
    const res = await apiRequest(`/api/categories/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
