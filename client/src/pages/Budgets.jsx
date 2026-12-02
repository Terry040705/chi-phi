import { useCallback, useEffect, useState } from 'react';
import { Loader2, PiggyBank, Plus, Trash2 } from 'lucide-react';
import { budgetService } from '../services/budgetService.js';
import { BudgetProgress } from '../components/BudgetProgress.jsx';
import { CategoryIcon } from '../components/CategoryIcon.jsx';
import { formatMonthLabel, formatVND } from '../utils/formatters.js';

export function Budgets({
  selectedMonth,
  onMonthChange,
  categories = [],
  onNotify,
  onDataChanged,
  refreshKey,
}) {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [overallAmount, setOverallAmount] = useState('');
  const [savingOverall, setSavingOverall] = useState(false);

  const [catId, setCatId] = useState('');
  const [catAmount, setCatAmount] = useState('');
  const [savingCat, setSavingCat] = useState(false);

  const expenseCategories = categories.filter((c) => c.type === 'expense');

  const loadBudgets = useCallback(async () => {
    setLoading(true);
    try {
      const data = await budgetService.list(selectedMonth);
      setBudgets(data);
      const overall = data.find((b) => b.categoryId === null);
      setOverallAmount(overall ? String(overall.amount) : '');
    } catch (err) {
      onNotify(err.message || 'Không thể tải ngân sách.', 'error');
    } finally {
      setLoading(false);
    }
  }, [selectedMonth, onNotify]);

  useEffect(() => {
    loadBudgets();
  }, [loadBudgets, refreshKey]);

  const overallBudget = budgets.find((b) => b.categoryId === null) || null;
  const categoryBudgets = budgets.filter((b) => b.categoryId !== null);

  const handleSaveOverall = async (e) => {
    e.preventDefault();
    const parsed = Number(overallAmount);
    if (!Number.isInteger(parsed) || parsed < 0) {
      onNotify('Hạn mức ngân sách phải là số nguyên không âm.', 'error');
      return;
    }

    setSavingOverall(true);
    try {
      if (overallBudget) {
        await budgetService.update(overallBudget.id, { amount: parsed });
        onNotify('Đã cập nhật ngân sách tháng.');
      } else {
        await budgetService.create({ month: selectedMonth, amount: parsed });
        onNotify('Đã tạo ngân sách tháng.');
      }
      onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Không thể lưu ngân sách.', 'error');
    } finally {
      setSavingOverall(false);
    }
  };

  const handleCreateCategoryBudget = async (e) => {
    e.preventDefault();
    if (!catId) {
      onNotify('Vui lòng chọn danh mục chi tiêu.', 'error');
      return;
    }
    const parsed = Number(catAmount);
    if (!Number.isInteger(parsed) || parsed < 0) {
      onNotify('Hạn mức phải là số nguyên không âm.', 'error');
      return;
    }

    setSavingCat(true);
    try {
      await budgetService.create({
        month: selectedMonth,
        amount: parsed,
        categoryId: Number(catId),
      });
      setCatId('');
      setCatAmount('');
      onNotify('Đã thêm ngân sách danh mục.');
      onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Không thể thêm ngân sách danh mục.', 'error');
    } finally {
      setSavingCat(false);
    }
  };

  const handleDeleteBudget = async (id) => {
    try {
      await budgetService.remove(id);
      onNotify('Đã xóa ngân sách.');
      onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Không thể xóa ngân sách.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Quản lý ngân sách</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Thiết lập hạn mức chi tiêu cho {formatMonthLabel(selectedMonth)}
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
        <div className="flex items-center justify-center py-16 text-slate-500 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Đang tải ngân sách...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Overall Monthly Budget */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                <PiggyBank className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Ngân sách tổng tháng
                </h3>
                <p className="text-xs text-slate-500">
                  Áp dụng cho toàn bộ chi tiêu trong {formatMonthLabel(selectedMonth)}
                </p>
              </div>
            </div>

            <BudgetProgress budget={overallBudget} />

            <form onSubmit={handleSaveOverall} className="pt-4 border-t border-slate-100 space-y-3">
              <label className="block text-sm font-medium text-slate-700">
                {overallBudget ? 'Cập nhật hạn mức (VND)' : 'Đặt hạn mức tháng (VND)'}
              </label>
              <div className="flex gap-2.5">
                <input
                  type="number"
                  min="0"
                  step="1000"
                  value={overallAmount}
                  onChange={(e) => setOverallAmount(e.target.value)}
                  placeholder="Ví dụ: 12000000"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={savingOverall}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-50"
                >
                  {savingOverall ? 'Đang lưu...' : overallBudget ? 'Cập nhật' : 'Lưu'}
                </button>
              </div>
            </form>
          </div>

          {/* Category-specific Budgets */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Ngân sách theo danh mục (tùy chọn)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Theo dõi chi tiết hạn mức cho từng nhóm chi tiêu
              </p>
            </div>

            <form onSubmit={handleCreateCategoryBudget} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <select
                value={catId}
                onChange={(e) => setCatId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">Chọn danh mục...</option>
                {expenseCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="0"
                step="1000"
                value={catAmount}
                onChange={(e) => setCatAmount(e.target.value)}
                placeholder="Hạn mức (VND)"
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                disabled={savingCat}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                Thêm
              </button>
            </form>

            {categoryBudgets.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                Chưa có ngân sách riêng theo danh mục nào.
              </p>
            ) : (
              <div className="space-y-4">
                {categoryBudgets.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <CategoryIcon
                          name={b.categoryIcon}
                          className="w-4 h-4"
                          style={{ color: b.categoryColor }}
                        />
                        {b.categoryName}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteBudget(b.id)}
                        className="p-1 text-slate-400 hover:text-red-600"
                        title="Xóa ngân sách"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <BudgetProgress budget={b} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
