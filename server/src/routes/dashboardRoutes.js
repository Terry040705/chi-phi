import { Router } from 'express';
import { reportController } from '../controllers/reportController.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

router.get('/dashboard/summary', asyncHandler(reportController.getDashboardSummary));
router.get('/reports/monthly', asyncHandler(reportController.getMonthlyReport));
router.get(
  '/reports/expenses-by-category',
  asyncHandler(reportController.getExpensesByCategory)
);

export default router;
