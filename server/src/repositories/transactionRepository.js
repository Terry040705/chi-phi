import { getDb, normalizeForSearch } from '../database/connection.js';

const BASE_SELECT = `
  SELECT
    t.id,
    t.type,
    t.description,
    t.amount,
    t.category_id AS categoryId,
    c.name AS categoryName,
    c.icon AS categoryIcon,
    c.color AS categoryColor,
    t.transaction_date AS transactionDate,
    t.note,
    t.created_at AS createdAt,
    t.updated_at AS updatedAt
  FROM transactions t
  JOIN categories c ON t.category_id = c.id
`;

export const transactionRepository = {
  findAll({ type, categoryId, startDate, endDate, month, search, limit } = {}) {
    const db = getDb();
    const conditions = [];
    const params = [];

    if (type) {
      conditions.push('t.type = ?');
      params.push(type);
    }
    if (categoryId) {
      conditions.push('t.category_id = ?');
      params.push(Number(categoryId));
    }
    if (month) {
      conditions.push("strftime('%Y-%m', t.transaction_date) = ?");
      params.push(month);
    }
    if (startDate) {
      conditions.push('t.transaction_date >= ?');
      params.push(startDate);
    }
    if (endDate) {
      conditions.push('t.transaction_date <= ?');
      params.push(endDate);
    }
    if (search && search.trim()) {
      conditions.push(
        "(unicode_lower(t.description) LIKE ? ESCAPE '\\' OR unicode_lower(t.note) LIKE ? ESCAPE '\\')"
      );
      // Escape LIKE wildcards so "%" or "_" typed by the user match literally
      const escaped = normalizeForSearch(search.trim()).replace(/[\\%_]/g, '\\$&');
      const term = `%${escaped}%`;
      params.push(term, term);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const limitClause = limit ? 'LIMIT ?' : '';
    if (limit) {
      params.push(Number(limit));
    }

    return db
      .prepare(
        `${BASE_SELECT}
         ${whereClause}
         ORDER BY t.transaction_date DESC, t.id DESC
         ${limitClause}`
      )
      .all(...params);
  },

  findById(id) {
    const db = getDb();
    return db.prepare(`${BASE_SELECT} WHERE t.id = ?`).get(id);
  },

  create({ type, description, amount, categoryId, transactionDate, note = '' }) {
    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO transactions (type, description, amount, category_id, transaction_date, note)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(type, description, amount, categoryId, transactionDate, note);
    return this.findById(result.lastInsertRowid);
  },

  update(id, { type, description, amount, categoryId, transactionDate, note = '' }) {
    const db = getDb();
    db.prepare(
      `UPDATE transactions
       SET type = ?, description = ?, amount = ?, category_id = ?, transaction_date = ?, note = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).run(type, description, amount, categoryId, transactionDate, note, id);
    return this.findById(id);
  },

  delete(id) {
    const db = getDb();
    return db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
  },

  getMonthlyTotals(month) {
    const db = getDb();
    const rows = db
      .prepare(
        `SELECT type, COALESCE(SUM(amount), 0) AS total
         FROM transactions
         WHERE strftime('%Y-%m', transaction_date) = ?
         GROUP BY type`
      )
      .all(month);

    let totalIncome = 0;
    let totalExpenses = 0;
    for (const row of rows) {
      if (row.type === 'income') totalIncome = row.total;
      if (row.type === 'expense') totalExpenses = row.total;
    }
    return { totalIncome, totalExpenses };
  },

  getExpensesByCategory(month) {
    const db = getDb();
    return db
      .prepare(
        `SELECT
           c.id AS categoryId,
           c.name AS categoryName,
           c.icon AS categoryIcon,
           c.color AS categoryColor,
           COALESCE(SUM(t.amount), 0) AS totalAmount,
           COUNT(t.id) AS transactionCount
         FROM transactions t
         JOIN categories c ON t.category_id = c.id
         WHERE t.type = 'expense'
           AND strftime('%Y-%m', t.transaction_date) = ?
         GROUP BY c.id
         ORDER BY totalAmount DESC`
      )
      .all(month);
  },

  getMonthlyTrend(monthsCount = 6) {
    const db = getDb();
    return db
      .prepare(
        `SELECT
           strftime('%Y-%m', transaction_date) AS month,
           COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) AS totalIncome,
           COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS totalExpenses
         FROM transactions
         GROUP BY strftime('%Y-%m', transaction_date)
         ORDER BY month DESC
         LIMIT ?`
      )
      .all(monthsCount)
      .reverse();
  },
};
