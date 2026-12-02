import { useEffect, useMemo, useState } from 'react';
import { Sparkles, X, Loader2, AlertCircle } from 'lucide-react';
import { aiService } from '../services/aiService.js';
import { getTodayDate } from '../utils/formatters.js';

export function TransactionForm({
  open,
  initialData = null,
  categories = [],
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(initialData?.id);

  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [transactionDate, setTransactionDate] = useState(getTodayDate());
  const [note, setNote] = useState('');

  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [aiError, setAiError] = useState('');

  const filteredCategories = useMemo(
    () => categories.filter((c) => c.type === type),
    [categories, type]
  );

  useEffect(() => {
    if (!open) return;
    if (initialData) {
      setType(initialData.type);
      setDescription(initialData.description || '');
      setAmount(String(initialData.amount || ''));
      setCategoryId(String(initialData.categoryId || ''));
      setTransactionDate(initialData.transactionDate || getTodayDate());
      setNote(initialData.note || '');
    } else {
      setType('expense');
      setDescription('');
      setAmount('');
      const firstExpense = categories.find((c) => c.type === 'expense');
      setCategoryId(firstExpense ? String(firstExpense.id) : '');
      setTransactionDate(getTodayDate());
      setNote('');
    }
    setFormError('');
    setAiSuggestion(null);
    setAiError('');
  }, [open, initialData, categories]);

  // Keep categoryId valid when user switches type
  const handleTypeChange = (nextType) => {
    setType(nextType);
    setAiSuggestion(null);
    setAiError('');
    const validForType = categories.filter((c) => c.type === nextType);
    if (!validForType.some((c) => String(c.id) === String(categoryId))) {
      setCategoryId(validForType[0] ? String(validForType[0].id) : '');
    }
  };

  const handleAiSuggest = async () => {
    if (!description.trim()) {
      setAiError('Vui lòng nhập mô tả giao dịch trước khi yêu cầu AI gợi ý.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    setAiSuggestion(null);
    try {
      const result = await aiService.suggestCategory({
        description: description.trim(),
        type,
      });
      setAiSuggestion(result);
      // Pre-select suggested category, user can freely override in the dropdown
      setCategoryId(String(result.suggestedCategoryId));
    } catch (err) {
      setAiError(
        err.message || 'AI tạm thời không khả dụng. Bạn vẫn có thể chọn danh mục thủ công.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!description.trim()) {
      setFormError('Mô tả giao dịch không được để trống.');
      return;
    }
    const parsedAmount = Number(amount);
    if (!Number.isInteger(parsedAmount) || parsedAmount <= 0) {
      setFormError('Số tiền phải là số nguyên dương lớn hơn 0 (VND).');
      return;
    }
    if (!categoryId) {
      setFormError('Vui lòng chọn danh mục.');
      return;
    }
    if (!transactionDate) {
      setFormError('Vui lòng chọn ngày giao dịch.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        type,
        description: description.trim(),
        amount: parsedAmount,
        categoryId: Number(categoryId),
        transactionDate,
        note: note.trim(),
      });
      onClose();
    } catch (err) {
      setFormError(err.message || 'Không thể lưu giao dịch.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">
            {isEditing ? 'Chỉnh sửa giao dịch' : 'Thêm giao dịch mới'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {formError && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Segmented Control */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Loại giao dịch
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => handleTypeChange('expense')}
                className={`py-2 rounded-lg text-sm font-semibold transition-colors ${
                  type === 'expense'
                    ? 'bg-white text-orange-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Chi tiêu
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('income')}
                className={`py-2 rounded-lg text-sm font-semibold transition-colors ${
                  type === 'income'
                    ? 'bg-white text-emerald-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Thu nhập
              </button>
            </div>
          </div>

          {/* Description + AI Suggest */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium text-slate-700">
                Mô tả <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={handleAiSuggest}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 disabled:opacity-50 transition-colors"
              >
                {aiLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                {aiLoading ? 'Đang gợi ý...' : 'Gợi ý AI'}
              </button>
            </div>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ví dụ: Ăn trưa tại KFC, Đổ xăng..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />

            {aiSuggestion && (
              <div className="mt-2 p-3 rounded-xl bg-violet-50 border border-violet-200 text-xs text-violet-900">
                <p className="font-semibold">
                  AI gợi ý: {aiSuggestion.suggestedCategoryName}
                  {aiSuggestion.needsReview ? ' (Cần kiểm tra lại)' : ''}
                </p>
                <p className="text-violet-700 mt-0.5">{aiSuggestion.reason}</p>
                <p className="text-violet-600 mt-1 italic">
                  Bạn có thể giữ nguyên hoặc chọn lại danh mục khác bên dưới.
                </p>
              </div>
            )}

            {aiError && (
              <p className="mt-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                {aiError}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Số tiền (VND) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="85000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Ngày giao dịch <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={transactionDate}
                onChange={(e) => setTransactionDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Danh mục <span className="text-red-500">*</span>
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            >
              {filteredCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Ghi chú (tùy chọn)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Thêm ghi chú nếu cần..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
            >
              {submitting ? 'Đang lưu...' : isEditing ? 'Cập nhật' : 'Lưu giao dịch'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
