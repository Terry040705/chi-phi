import { apiRequest } from './apiClient.js';

export const reportService = {
  async getDashboardSummary(month) {
    const qs = month ? `?month=${encodeURIComponent(month)}` : '';
    const res = await apiRequest(`/api/dashboard/summary${qs}`);
    return res.data;
  },

  async getMonthlyReport(month) {
    const qs = month ? `?month=${encodeURIComponent(month)}` : '';
    const res = await apiRequest(`/api/reports/monthly${qs}`);
    return res.data;
  },

  async getExpensesByCategory(month) {
    const qs = month ? `?month=${encodeURIComponent(month)}` : '';
    const res = await apiRequest(`/api/reports/expenses-by-category${qs}`);
    return res.data;
  },
};
