import { useCallback, useEffect, useState } from 'react';
import { Loader2, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { reportService } from '../services/reportService.js';
import { SummaryCard } from '../components/SummaryCard.jsx';
import { ExpensePieChart, MonthlyComparisonChart } from '../components/ExpenseChart.jsx';
import { CategoryIcon } from '../components/CategoryIcon.jsx';
import { TransactionTable } from '../components/TransactionTable.jsx';
import { formatMonthLabel, formatVND } from '../utils/formatters.js';

export function Reports({ selectedMonth, onMonthChange, refreshKey }) {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadReport = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await reportService.getMonthlyReport(selectedMonth);
      setReport(data);
    } catch (err) {
      setError(err.message || 'Không thể tải báo cáo tháng.');
    } finally {
      setLoading(false);
    }
  }, [selectedMonth]);

  useEffect(() => {
    loadReport();
  }, [loadReport, refreshKey]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Báo cáo tài chính</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Phân tích chi tiết thu nhập & chi tiêu {formatMonthLabel(selectedMonth)}
          </p>
        </div>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => onMonthChange(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 self-start sm:self-auto"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-500 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Đang tổng hợp báo cáo...</span>
        </div>
      ) : error ? (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      ) : (
        report && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SummaryCard
                title="Tổng thu nhập"
                amount={report.totalIncome}
                variant="income"
                icon={TrendingUp}
              />
              <SummaryCard
                title="Tổng chi tiêu"
                amount={report.totalExpenses}
                variant="expense"
                icon={TrendingDown}
              />
              <SummaryCard
                title="Chênh lệch ròng"
                amount={report.netBalance}
                variant="balance"
                icon={Wallet}
                subtitle={`${report.transactionCount} giao dịch trong tháng`}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  Cơ cấu chi tiêu theo danh mục
                </h3>
                <ExpensePieChart data={report.categoryBreakdown} />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  So sánh thu chi qua các tháng
                </h3>
                <MonthlyComparisonChart data={report.monthlyTrend} />
              </div>
            </div>

            {/* Category Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
              <h3 className="text-base font-semibold text-slate-900 mb-4">
                Chi tiết chi tiêu theo danh mục
              </h3>
              {report.categoryBreakdown.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  Không có khoản chi tiêu nào trong tháng này.
                </p>
              ) : (
                <div className="space-y-3">
                  {report.categoryBreakdown.map((item) => (
                    <div key={item.categoryId} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-2 font-medium text-slate-800">
                          <CategoryIcon
                            name={item.categoryIcon}
                            className="w-4 h-4"
                            style={{ color: item.categoryColor }}
                          />
                          {item.categoryName}
                          <span className="text-xs text-slate-400">
                            ({item.transactionCount} giao dịch)
                          </span>
                        </span>
                        <span className="font-semibold text-slate-900">
                          {formatVND(item.totalAmount)}{' '}
                          <span className="text-xs font-normal text-slate-500">
                            ({item.percentage}%)
                          </span>
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: item.categoryColor || '#64748B',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Month Transactions */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100">
                <h3 className="text-base font-semibold text-slate-900">
                  Danh sách giao dịch {formatMonthLabel(selectedMonth)}
                </h3>
              </div>
              <TransactionTable transactions={report.transactions} compact />
            </div>
          </>
        )
      )}
    </div>
  );
}
