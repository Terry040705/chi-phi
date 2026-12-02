import { getDb, normalizeForSearch } from '../database/connection.js';

export const categoryRepository = {
  findAll({ type } = {}) {
    const db = getDb();
    if (type) {
      return db
        .prepare('SELECT * FROM categories WHERE type = ? ORDER BY id ASC')
        .all(type);
    }
    return db.prepare('SELECT * FROM categories ORDER BY type DESC, id ASC').all();
  },

  findById(id) {
    const db = getDb();
    return db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
  },

  findByNameAndType(name, type) {
    const db = getDb();
    return db
      .prepare('SELECT * FROM categories WHERE unicode_lower(name) = ? AND type = ?')
      .get(normalizeForSearch(name.trim()), type);
  },

  create({ name, type, icon, color }) {
    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO categories (name, type, icon, color)
         VALUES (?, ?, ?, ?)`
      )
      .run(name, type, icon, color);
    return this.findById(result.lastInsertRowid);
  },

  update(id, { name, type, icon, color }) {
    const db = getDb();
    db.prepare(
      `UPDATE categories
       SET name = ?, type = ?, icon = ?, color = ?
       WHERE id = ?`
    ).run(name, type, icon, color, id);
    return this.findById(id);
  },

  countTransactions(id) {
    const db = getDb();
    return db
      .prepare('SELECT COUNT(*) AS count FROM transactions WHERE category_id = ?')
      .get(id).count;
  },

  delete(id) {
    const db = getDb();
    return db.prepare('DELETE FROM categories WHERE id = ?').run(id);
  },
};
