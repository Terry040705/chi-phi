import { getDb } from '../database/connection.js';

const BASE_SELECT = `
  SELECT
    b.id,
    b.month,
    b.amount,
    b.category_id AS categoryId,
    c.name AS categoryName,
    c.icon AS categoryIcon,
    c.color AS categoryColor,
    b.created_at AS createdAt,
    b.updated_at AS updatedAt
  FROM budgets b
  LEFT JOIN categories c ON b.category_id = c.id
`;

export const budgetRepository = {
  findAll({ month } = {}) {
    const db = getDb();
    if (month) {
      return db
        .prepare(`${BASE_SELECT} WHERE b.month = ? ORDER BY b.category_id IS NOT NULL, b.id ASC`)
        .all(month);
    }
    return db
      .prepare(`${BASE_SELECT} ORDER BY b.month DESC, b.category_id IS NOT NULL, b.id ASC`)
      .all();
  },

  findById(id) {
    const db = getDb();
    return db.prepare(`${BASE_SELECT} WHERE b.id = ?`).get(id);
  },

  findOverallByMonth(month) {
    const db = getDb();
    return db
      .prepare(`${BASE_SELECT} WHERE b.month = ? AND b.category_id IS NULL`)
      .get(month);
  },

  findByMonthAndCategory(month, categoryId) {
    const db = getDb();
    if (categoryId === null || categoryId === undefined) {
      return this.findOverallByMonth(month);
    }
    return db
      .prepare(`${BASE_SELECT} WHERE b.month = ? AND b.category_id = ?`)
      .get(month, categoryId);
  },

  create({ month, amount, categoryId = null }) {
    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO budgets (month, amount, category_id)
         VALUES (?, ?, ?)`
      )
      .run(month, amount, categoryId);
    return this.findById(result.lastInsertRowid);
  },

  update(id, { amount }) {
    const db = getDb();
    db.prepare(
      `UPDATE budgets
       SET amount = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).run(amount, id);
    return this.findById(id);
  },

  delete(id) {
    const db = getDb();
    return db.prepare('DELETE FROM budgets WHERE id = ?').run(id);
  },
};
