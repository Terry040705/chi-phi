import { reportService } from '../services/reportService.js';

export const reportController = {
  getDashboardSummary(req, res) {
    const data = reportService.getDashboardSummary(req.query.month);
    res.json({ success: true, data });
  },

  getMonthlyReport(req, res) {
    const data = reportService.getMonthlyReport(req.query.month);
    res.json({ success: true, data });
  },

  getExpensesByCategory(req, res) {
    const data = reportService.getExpensesByCategory(req.query.month);
    res.json({ success: true, data });
  },
};
