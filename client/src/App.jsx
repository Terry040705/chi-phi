import { useCallback, useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar.jsx';
import { TransactionForm } from './components/TransactionForm.jsx';
import { Toast } from './components/Toast.jsx';
import { ChatWidget } from './components/ChatWidget.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Transactions } from './pages/Transactions.jsx';
import { Budgets } from './pages/Budgets.jsx';
import { Reports } from './pages/Reports.jsx';
import { Categories } from './pages/Categories.jsx';
import { categoryService } from './services/categoryService.js';
import { transactionService } from './services/transactionService.js';
import { getCurrentYearMonth } from './utils/formatters.js';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedMonth, setSelectedMonth] = useState(getCurrentYearMonth());
  const [categories, setCategories] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const [txModalOpen, setTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const data = await categoryService.list();
      setCategories(data);
    } catch (err) {
      notify(err.message || 'Không thể tải danh mục.', 'error');
    }
  }, [notify]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories, refreshKey]);

  const triggerRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const handleOpenAddTx = () => {
    setEditingTx(null);
    setTxModalOpen(true);
  };

  const handleOpenEditTx = (tx) => {
    setEditingTx(tx);
    setTxModalOpen(true);
  };

  const handleSaveTransaction = async (payload) => {
    if (editingTx?.id) {
      await transactionService.update(editingTx.id, payload);
      notify('Cập nhật giao dịch thành công.');
    } else {
      await transactionService.create(payload);
      notify('Thêm giao dịch mới thành công.');
    }
    triggerRefresh();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="lg:pl-64">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activePage === 'dashboard' && (
            <Dashboard
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
              onOpenAddTransaction={handleOpenAddTx}
              onNavigate={setActivePage}
              refreshKey={refreshKey}
            />
          )}

          {activePage === 'transactions' && (
            <Transactions
              categories={categories}
              onOpenAdd={handleOpenAddTx}
              onOpenEdit={handleOpenEditTx}
              onNotify={notify}
              onDataChanged={triggerRefresh}
              refreshKey={refreshKey}
            />
          )}

          {activePage === 'budgets' && (
            <Budgets
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
              categories={categories}
              onNotify={notify}
              onDataChanged={triggerRefresh}
              refreshKey={refreshKey}
            />
          )}

          {activePage === 'reports' && (
            <Reports
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
              refreshKey={refreshKey}
            />
          )}

          {activePage === 'categories' && (
            <Categories
              categories={categories}
              onNotify={notify}
              onDataChanged={triggerRefresh}
            />
          )}
        </div>
      </main>

      <TransactionForm
        open={txModalOpen}
        initialData={editingTx}
        categories={categories}
        onClose={() => setTxModalOpen(false)}
        onSubmit={handleSaveTransaction}
      />

      <ChatWidget selectedMonth={selectedMonth} />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
