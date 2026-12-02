import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { formatVND } from '../utils/formatters.js';

export function BudgetProgress({ budget }) {
  if (!budget) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
        <p className="text-sm text-slate-600">Chưa có ngân sách cho tháng này.</p>
      </div>
    );
  }

  const pct = Math.min(budget.usagePercentage ?? 0, 100);
  const isOver = budget.isOverBudget || (budget.remaining ?? 0) < 0;
  const isNear = !isOver && (budget.usagePercentage ?? 0) >= 80;

  const barColor = isOver
    ? 'bg-red-500'
    : isNear
      ? 'bg-amber-500'
      : 'bg-emerald-500';

  const statusText = isOver
    ? 'Vượt ngân sách'
    : isNear
      ? 'Sắp chạm hạn mức'
      : 'Trong tầm kiểm soát';

  const statusBadge = isOver
    ? 'bg-red-50 text-red-700'
    : isNear
      ? 'bg-amber-50 text-amber-700'
      : 'bg-emerald-50 text-emerald-700';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusBadge}`}
        >
          {isOver || isNear ? (
            <AlertTriangle className="w-3.5 h-3.5" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5" />
          )}
          {statusText} ({budget.usagePercentage}%)
        </span>
        <span className="text-sm font-semibold text-slate-700">
          {formatVND(budget.actualExpenses ?? budget.spent ?? 0)} / {formatVND(budget.amount)}
        </span>
      </div>

      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Đã chi: {formatVND(budget.actualExpenses ?? budget.spent ?? 0)}</span>
        <span className={isOver ? 'text-red-600 font-medium' : 'text-slate-600 font-medium'}>
          {isOver
            ? `Vượt: ${formatVND(Math.abs(budget.remaining))}`
            : `Còn lại: ${formatVND(budget.remaining)}`}
        </span>
      </div>
    </div>
  );
}
