import { formatVND } from '../utils/formatters.js';

const VARIANT_STYLES = {
  income: {
    badge: 'bg-emerald-50 text-emerald-600',
    value: 'text-emerald-600',
  },
  expense: {
    badge: 'bg-orange-50 text-orange-600',
    value: 'text-orange-600',
  },
  balance: {
    badge: 'bg-blue-50 text-blue-600',
    value: 'text-slate-900',
  },
  budget: {
    badge: 'bg-violet-50 text-violet-600',
    value: 'text-slate-900',
  },
};

export function SummaryCard({ title, amount, subtitle, icon: Icon, variant = 'balance' }) {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.balance;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className={`text-2xl font-bold mt-1.5 truncate ${styles.value}`}>
            {amount !== null && amount !== undefined ? formatVND(amount) : 'Chưa đặt'}
          </p>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl shrink-0 ${styles.badge}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </div>
  );
}
