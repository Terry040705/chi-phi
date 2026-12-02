import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export function Toast({ toast, onClose }) {
  if (!toast) return null;
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-24 right-5 z-50 max-w-sm w-full sm:w-auto">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border ${
          isError
            ? 'bg-red-50 border-red-200 text-red-800'
            : 'bg-emerald-50 border-emerald-200 text-emerald-800'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
        ) : (
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
        )}
        <p className="text-sm font-medium flex-1">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-black/5"
          aria-label="Đóng thông báo"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
