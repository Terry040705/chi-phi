import 'dotenv/config';
import { getDb, closeDb } from './connection.js';
import { runMigrations } from './migrations/001_init.js';

export const DEFAULT_CATEGORIES = [
  // Expense categories
  { name: 'Ăn uống', type: 'expense', icon: 'utensils', color: '#F97316' },
  { name: 'Di chuyển', type: 'expense', icon: 'car', color: '#3B82F6' },
  { name: 'Mua sắm', type: 'expense', icon: 'shopping-bag', color: '#EC4899' },
  { name: 'Giải trí', type: 'expense', icon: 'gamepad-2', color: '#8B5CF6' },
  { name: 'Giáo dục', type: 'expense', icon: 'book-open', color: '#06B6D4' },
  { name: 'Sức khỏe', type: 'expense', icon: 'heart-pulse', color: '#EF4444' },
  { name: 'Nhà ở', type: 'expense', icon: 'home', color: '#10B981' },
  { name: 'Hóa đơn & Tiện ích', type: 'expense', icon: 'zap', color: '#EAB308' },
  { name: 'Chi phí khác', type: 'expense', icon: 'more-horizontal', color: '#64748B' },
  // Income categories
  { name: 'Lương', type: 'income', icon: 'briefcase', color: '#22C55E' },
  { name: 'Kinh doanh', type: 'income', icon: 'store', color: '#14B8A6' },
  { name: 'Freelance', type: 'income', icon: 'laptop', color: '#0EA5E9' },
  { name: 'Đầu tư', type: 'income', icon: 'trending-up', color: '#6366F1' },
  { name: 'Quà tặng', type: 'income', icon: 'gift', color: '#F43F5E' },
  { name: 'Thu nhập khác', type: 'income', icon: 'plus-circle', color: '#84CC16' },
];

function formatYearMonth(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function buildDateInMonth(yearMonth, day, maxDay = 28) {
  const clampedDay = String(Math.max(1, Math.min(day, 28, maxDay))).padStart(2, '0');
  return `${yearMonth}-${clampedDay}`;
}

const SEEDED_KEY = 'seeded_at';

function isAlreadySeeded(db) {
  return Boolean(db.prepare('SELECT 1 FROM app_meta WHERE key = ?').get(SEEDED_KEY));
}

function markSeeded(db) {
  db.prepare(
    `INSERT INTO app_meta (key, value) VALUES (?, datetime('now'))
     ON CONFLICT(key) DO NOTHING`
  ).run(SEEDED_KEY);
}

/**
 * Seed default categories, sample transactions, and sample budgets exactly once
 * per database. Afterwards, data the user deletes (all transactions, default
 * categories) stays deleted across restarts. Pass { force: true } to re-seed.
 */
export function seedDatabase(db, { force = false } = {}) {
  runMigrations(db);

  if (!force && isAlreadySeeded(db)) {
    return { seeded: false, reason: 'Database already seeded' };
  }

  // Databases created before the app_meta flag existed: if they already hold
  // categories, they were seeded before — just record that and stop.
  const existingCatCount = db.prepare('SELECT COUNT(*) AS count FROM categories').get().count;
  if (!force && existingCatCount > 0) {
    markSeeded(db);
    return { seeded: false, reason: 'Existing database marked as seeded' };
  }

  const insertCategory = db.prepare(`
    INSERT OR IGNORE INTO categories (name, type, icon, color)
    VALUES (@name, @type, @icon, @color)
  `);

  const seedCategoriesTx = db.transaction(() => {
    for (const cat of DEFAULT_CATEGORIES) {
      insertCategory.run(cat);
    }
  });
  seedCategoriesTx();

  const categories = db.prepare('SELECT id, name, type FROM categories').all();
  const findCatId = (name, type) => {
    const found = categories.find((c) => c.name === name && c.type === type);
    return found ? found.id : categories.find((c) => c.type === type)?.id;
  };

  const now = new Date();
  const curMonth = formatYearMonth(now);
  const prevMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonth = formatYearMonth(prevMonthDate);
  const twoMonthsAgoDate = new Date(now.getFullYear(), now.getMonth() - 2, 1);
  const twoMonthsAgo = formatYearMonth(twoMonthsAgoDate);
  // Sample transactions of the current month must never be dated after today
  const todayDay = now.getDate();
  const curDate = (day) => buildDateInMonth(curMonth, day, todayDay);

  const sampleTransactions = [
    // Current month
    { type: 'income', description: 'Lương tháng hiện tại', amount: 22000000, category_id: findCatId('Lương', 'income'), transaction_date: curDate(1), note: 'Chuyển khoản lương công ty' },
    { type: 'income', description: 'Dự án thiết kế web freelance', amount: 4500000, category_id: findCatId('Freelance', 'income'), transaction_date: curDate(5), note: 'Khách hàng A' },
    { type: 'expense', description: 'Tiền thuê nhà tháng này', amount: 5500000, category_id: findCatId('Nhà ở', 'expense'), transaction_date: curDate(2), note: 'Bao gồm phí quản lý' },
    { type: 'expense', description: 'Tiền điện nước & Internet', amount: 950000, category_id: findCatId('Hóa đơn & Tiện ích', 'expense'), transaction_date: curDate(3), note: '' },
    { type: 'expense', description: 'Ăn trưa tại KFC', amount: 125000, category_id: findCatId('Ăn uống', 'expense'), transaction_date: curDate(4), note: 'Combo trưa' },
    { type: 'expense', description: 'Đổ xăng xe máy', amount: 85000, category_id: findCatId('Di chuyển', 'expense'), transaction_date: curDate(6), note: '' },
    { type: 'expense', description: 'Đi siêu thị WinMart', amount: 640000, category_id: findCatId('Ăn uống', 'expense'), transaction_date: curDate(7), note: 'Thực phẩm cả tuần' },
    { type: 'expense', description: 'Mua sách lập trình & khóa học', amount: 480000, category_id: findCatId('Giáo dục', 'expense'), transaction_date: curDate(9), note: '' },
    { type: 'expense', description: 'Xem phim CGV cuối tuần', amount: 260000, category_id: findCatId('Giải trí', 'expense'), transaction_date: curDate(10), note: '2 vé + bắp nước' },
    { type: 'expense', description: 'Mua áo sơ mi công sở', amount: 550000, category_id: findCatId('Mua sắm', 'expense'), transaction_date: curDate(12), note: '' },
    { type: 'expense', description: 'Khám sức khỏe định kỳ', amount: 750000, category_id: findCatId('Sức khỏe', 'expense'), transaction_date: curDate(14), note: '' },

    // Previous month
    { type: 'income', description: 'Lương tháng trước', amount: 22000000, category_id: findCatId('Lương', 'income'), transaction_date: buildDateInMonth(prevMonth, 1), note: '' },
    { type: 'income', description: 'Cổ tức đầu tư', amount: 1800000, category_id: findCatId('Đầu tư', 'income'), transaction_date: buildDateInMonth(prevMonth, 15), note: '' },
    { type: 'expense', description: 'Tiền thuê nhà', amount: 5500000, category_id: findCatId('Nhà ở', 'expense'), transaction_date: buildDateInMonth(prevMonth, 2), note: '' },
    { type: 'expense', description: 'Hóa đơn điện nước', amount: 890000, category_id: findCatId('Hóa đơn & Tiện ích', 'expense'), transaction_date: buildDateInMonth(prevMonth, 4), note: '' },
    { type: 'expense', description: 'Ăn uống & cà phê', amount: 2350000, category_id: findCatId('Ăn uống', 'expense'), transaction_date: buildDateInMonth(prevMonth, 11), note: 'Tổng hợp ăn ngoài' },
    { type: 'expense', description: 'Grab & gửi xe', amount: 620000, category_id: findCatId('Di chuyển', 'expense'), transaction_date: buildDateInMonth(prevMonth, 18), note: '' },
    { type: 'expense', description: 'Mua đồ gia dụng', amount: 1450000, category_id: findCatId('Mua sắm', 'expense'), transaction_date: buildDateInMonth(prevMonth, 22), note: '' },

    // Two months ago
    { type: 'income', description: 'Lương cơ bản', amount: 21000000, category_id: findCatId('Lương', 'income'), transaction_date: buildDateInMonth(twoMonthsAgo, 1), note: '' },
    { type: 'expense', description: 'Tiền thuê nhà', amount: 5500000, category_id: findCatId('Nhà ở', 'expense'), transaction_date: buildDateInMonth(twoMonthsAgo, 2), note: '' },
    { type: 'expense', description: 'Ăn uống hàng ngày', amount: 2800000, category_id: findCatId('Ăn uống', 'expense'), transaction_date: buildDateInMonth(twoMonthsAgo, 14), note: '' },
    { type: 'expense', description: 'Du lịch ngắn ngày', amount: 3200000, category_id: findCatId('Giải trí', 'expense'), transaction_date: buildDateInMonth(twoMonthsAgo, 20), note: '' },
  ];

  const insertTx = db.prepare(`
    INSERT INTO transactions (type, description, amount, category_id, transaction_date, note)
    VALUES (@type, @description, @amount, @category_id, @transaction_date, @note)
  `);

  const insertBudget = db.prepare(`
    INSERT OR IGNORE INTO budgets (month, amount, category_id)
    VALUES (@month, @amount, NULL)
  `);

  const seedAll = db.transaction(() => {
    for (const tx of sampleTransactions) {
      insertTx.run(tx);
    }
    insertBudget.run({ month: curMonth, amount: 12000000 });
    insertBudget.run({ month: prevMonth, amount: 12000000 });
    insertBudget.run({ month: twoMonthsAgo, amount: 11500000 });
    markSeeded(db);
  });

  seedAll();
  return { seeded: true, transactions: sampleTransactions.length };
}

// Allow running directly via `npm run seed`
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  const db = getDb();
  const result = seedDatabase(db);
  console.log('Database seed result:', result);
  closeDb();
}
