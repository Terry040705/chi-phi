import { useCallback, useEffect, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Plus,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { reportService } from '../services/reportService.js';
import { SummaryCard } from '../components/SummaryCard.jsx';
import { BudgetProgress } from '../components/BudgetProgress.jsx';
import { ExpensePieChart, MonthlyComparisonChart } from '../components/ExpenseChart.jsx';
import { TransactionTable } from '../components/TransactionTable.jsx';
import { formatMonthLabel } from '../utils/formatters.js';

export function Dashboard({
  selectedMonth,
  onMonthChange,
  onOpenAddTransaction,
  onNavigate,
  refreshKey,
}) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadSummary = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await reportService.getDashboardSummary(selectedMonth);
      setSummary(data);
    } catch (err) {
      setError(err.message || 'Không thể tải dữ liệu tổng quan.');
    } finally {
      setLoading(false);
    }
  }, [selectedMonth]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary, refreshKey]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Tổng quan tài chính</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Theo dõi thu chi và ngân sách {formatMonthLabel(selectedMonth)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
          />
          <button
            type="button"
            onClick={onOpenAddTransaction}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Thêm giao dịch
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-500 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Đang tải dữ liệu...</span>
        </div>
      ) : error ? (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      ) : (
        summary && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <SummaryCard
                title="Tổng thu nhập"
                amount={summary.totalIncome}
                variant="income"
                icon={TrendingUp}
              />
              <SummaryCard
                title="Tổng chi tiêu"
                amount={summary.totalExpenses}
                variant="expense"
                icon={TrendingDown}
              />
              <SummaryCard
                title="Số dư hiện tại"
                amount={summary.balance}
                variant="balance"
                icon={Wallet}
                subtitle="Thu nhập - Chi tiêu"
              />
              <SummaryCard
                title="Ngân sách còn lại"
                amount={summary.budget ? summary.budget.remaining : null}
                variant="budget"
                icon={PiggyBank}
                subtitle={
                  summary.budget
                    ? `Đã dùng ${summary.budget.usagePercentage}% hạn mức`
                    : 'Chưa thiết lập ngân sách'
                }
              />
            </div>

            {/* Budget Overview */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-slate-900">
                  Ngân sách {formatMonthLabel(selectedMonth)}
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('budgets')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Quản lý ngân sách
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <BudgetProgress budget={summary.budget} />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  Phân bổ chi tiêu theo danh mục
                </h3>
                <ExpensePieChart data={summary.expensesByCategory} />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  Thu nhập & Chi tiêu theo tháng
                </h3>
                <MonthlyComparisonChart data={summary.monthlyTrend} />
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <h3 className="text-base font-semibold text-slate-900">
                  Giao dịch gần đây
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate('transactions')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Xem tất cả
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <TransactionTable transactions={summary.recentTransactions} compact />
            </div>
          </>
        )
      )}
    </div>
  );
}
