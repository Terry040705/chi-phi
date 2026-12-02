import { budgetRepository } from '../repositories/budgetRepository.js';
import { categoryRepository } from '../repositories/categoryRepository.js';
import { transactionRepository } from '../repositories/transactionRepository.js';
import { AppError } from '../middleware/errorHandler.js';
import { validateMonth, validateNonNegativeInteger } from '../utils/validators.js';

function computeBudgetUsage(budget, actualExpenses) {
  const remaining = budget.amount - actualExpenses;
  const usagePercentage =
    budget.amount === 0
      ? 0
      : Math.round((actualExpenses / budget.amount) * 1000) / 10;

  return {
    ...budget,
    actualExpenses,
    remaining,
    usagePercentage,
    isOverBudget: actualExpenses > budget.amount && budget.amount > 0,
    isNearLimit: usagePercentage >= 80 && usagePercentage <= 100,
  };
}

export const budgetService = {
  listBudgets({ month } = {}) {
    if (month) {
      validateMonth(month);
    }
    const budgets = budgetRepository.findAll({ month });

    // Enrich each budget with actual spending for that month (and category if specified)
    const totalsCache = new Map();
    const catExpensesCache = new Map();

    return budgets.map((b) => {
      if (b.categoryId === null) {
        if (!totalsCache.has(b.month)) {
          totalsCache.set(b.month, transactionRepository.getMonthlyTotals(b.month));
        }
        const { totalExpenses } = totalsCache.get(b.month);
        return computeBudgetUsage(b, totalExpenses);
      }

      if (!catExpensesCache.has(b.month)) {
        const rows = transactionRepository.getExpensesByCategory(b.month);
        const map = new Map(rows.map((r) => [r.categoryId, r.totalAmount]));
        catExpensesCache.set(b.month, map);
      }
      const spent = catExpensesCache.get(b.month).get(b.categoryId) || 0;
      return computeBudgetUsage(b, spent);
    });
  },

  getBudgetById(id) {
    const budget = budgetRepository.findById(Number(id));
    if (!budget) {
      throw new AppError('Không tìm thấy ngân sách.', 404);
    }
    return budget;
  },

  createBudget({ month, amount, categoryId = null }) {
    const validMonth = validateMonth(month);
    const validAmount = validateNonNegativeInteger(amount, 'Hạn mức ngân sách');

    let validCategoryId = null;
    if (categoryId !== null && categoryId !== undefined && categoryId !== '') {
      const catId = Number(categoryId);
      if (!Number.isInteger(catId) || catId <= 0) {
        throw new AppError('Danh mục không hợp lệ.', 400);
      }
      const category = categoryRepository.findById(catId);
      if (!category) {
        throw new AppError('Danh mục không tồn tại.', 400);
      }
      if (category.type !== 'expense') {
        throw new AppError('Ngân sách chỉ áp dụng cho danh mục chi tiêu.', 400);
      }
      validCategoryId = catId;
    }

    const existing = budgetRepository.findByMonthAndCategory(validMonth, validCategoryId);
    if (existing) {
      throw new AppError(
        'Ngân sách cho tháng (và danh mục) này đã tồn tại. Vui lòng cập nhật ngân sách hiện có.',
        409
      );
    }

    const created = budgetRepository.create({
      month: validMonth,
      amount: validAmount,
      categoryId: validCategoryId,
    });
    return this.listBudgets({ month: validMonth }).find((b) => b.id === created.id);
  },

  updateBudget(id, { amount }) {
    const existing = this.getBudgetById(id);
    const validAmount = validateNonNegativeInteger(amount, 'Hạn mức ngân sách');
    budgetRepository.update(existing.id, { amount: validAmount });
    return this.listBudgets({ month: existing.month }).find((b) => b.id === existing.id);
  },

  deleteBudget(id) {
    const existing = this.getBudgetById(id);
    budgetRepository.delete(existing.id);
    return { deletedId: existing.id };
  },
};
