import { transactionRepository } from '../repositories/transactionRepository.js';
import { budgetRepository } from '../repositories/budgetRepository.js';
import { getCurrentYearMonth, validateMonth } from '../utils/validators.js';

export const reportService = {
  getDashboardSummary(monthInput) {
    const month = monthInput ? validateMonth(monthInput) : getCurrentYearMonth();
    const { totalIncome, totalExpenses } = transactionRepository.getMonthlyTotals(month);
    const balance = totalIncome - totalExpenses;

    const overallBudget = budgetRepository.findOverallByMonth(month);
    const budgetAmount = overallBudget ? overallBudget.amount : 0;
    const budgetRemaining = overallBudget ? budgetAmount - totalExpenses : null;
    const budgetUsagePercentage =
      !overallBudget || budgetAmount === 0
        ? 0
        : Math.round((totalExpenses / budgetAmount) * 1000) / 10;

    const expensesByCategory = transactionRepository.getExpensesByCategory(month);
    const recentTransactions = transactionRepository.findAll({ month, limit: 6 });
    const monthlyTrend = transactionRepository.getMonthlyTrend(6);

    return {
      month,
      totalIncome,
      totalExpenses,
      balance,
      budget: overallBudget
        ? {
            id: overallBudget.id,
            amount: budgetAmount,
            spent: totalExpenses,
            remaining: budgetRemaining,
            usagePercentage: budgetUsagePercentage,
            isOverBudget: totalExpenses > budgetAmount && budgetAmount > 0,
          }
        : null,
      expensesByCategory,
      recentTransactions,
      monthlyTrend,
    };
  },

  getMonthlyReport(monthInput) {
    const month = monthInput ? validateMonth(monthInput) : getCurrentYearMonth();
    const { totalIncome, totalExpenses } = transactionRepository.getMonthlyTotals(month);
    const netBalance = totalIncome - totalExpenses;
    const expensesByCategory = transactionRepository.getExpensesByCategory(month);
    const transactions = transactionRepository.findAll({ month });
    const monthlyTrend = transactionRepository.getMonthlyTrend(6);
    const overallBudget = budgetRepository.findOverallByMonth(month);

    const categoryBreakdown = expensesByCategory.map((item) => ({
      ...item,
      percentage:
        totalExpenses === 0
          ? 0
          : Math.round((item.totalAmount / totalExpenses) * 1000) / 10,
    }));

    return {
      month,
      totalIncome,
      totalExpenses,
      netBalance,
      transactionCount: transactions.length,
      budget: overallBudget
        ? {
            amount: overallBudget.amount,
            remaining: overallBudget.amount - totalExpenses,
            usagePercentage:
              overallBudget.amount === 0
                ? 0
                : Math.round((totalExpenses / overallBudget.amount) * 1000) / 10,
          }
        : null,
      categoryBreakdown,
      monthlyTrend,
      transactions,
    };
  },

  getExpensesByCategory(monthInput) {
    const month = monthInput ? validateMonth(monthInput) : getCurrentYearMonth();
    const { totalExpenses } = transactionRepository.getMonthlyTotals(month);
    const rows = transactionRepository.getExpensesByCategory(month);

    return {
      month,
      totalExpenses,
      categories: rows.map((item) => ({
        ...item,
        percentage:
          totalExpenses === 0
            ? 0
            : Math.round((item.totalAmount / totalExpenses) * 1000) / 10,
      })),
    };
  },
};
