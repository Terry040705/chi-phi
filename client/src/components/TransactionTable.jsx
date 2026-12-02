import { Pencil, Trash2 } from 'lucide-react';
import { CategoryIcon } from './CategoryIcon.jsx';
import { formatDateVN, formatVND } from '../utils/formatters.js';

export function TransactionTable({
  transactions = [],
  onEdit,
  onDelete,
  compact = false,
}) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 px-4">
        <p className="text-slate-500 text-sm">Không có giao dịch nào phù hợp.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <th className="py-3 px-4">Mô tả</th>
            <th className="py-3 px-4">Danh mục</th>
            <th className="py-3 px-4">Ngày</th>
            <th className="py-3 px-4 text-right">Số tiền</th>
            {!compact && <th className="py-3 px-4 text-right">Thao tác</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {transactions.map((tx) => {
            const isIncome = tx.type === 'income';
            return (
              <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3.5 px-4">
                  <p className="font-medium text-slate-900">{tx.description}</p>
                  {tx.note && (
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{tx.note}</p>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${tx.categoryColor || '#64748B'}18`,
                      color: tx.categoryColor || '#475569',
                    }}
                  >
                    <CategoryIcon name={tx.categoryIcon} className="w-3.5 h-3.5" />
                    {tx.categoryName}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                  {formatDateVN(tx.transactionDate)}
                </td>
                <td
                  className={`py-3.5 px-4 text-right font-semibold whitespace-nowrap ${
                    isIncome ? 'text-emerald-600' : 'text-orange-600'
                  }`}
                >
                  {isIncome ? '+' : '-'}
                  {formatVND(tx.amount)}
                </td>
                {!compact && (
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit?.(tx)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="Chỉnh sửa"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete?.(tx)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
