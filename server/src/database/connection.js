import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '../..');

let dbInstance = null;

/**
 * Lowercase text with full Unicode support and NFC normalization, so that
 * Vietnamese text typed with composed or decomposed diacritics compares equal.
 */
export function normalizeForSearch(value) {
  return String(value).normalize('NFC').toLocaleLowerCase('vi');
}

/**
 * Resolve the SQLite database file path from environment or default.
 * Supports ':memory:' for isolated unit/integration tests.
 */
export function resolveDatabasePath(customPath) {
  const target = customPath || process.env.DATABASE_PATH || './data/expenses.db';
  if (target === ':memory:') {
    return ':memory:';
  }
  return path.isAbsolute(target) ? target : path.resolve(serverRoot, target);
}

/**
 * Create and configure a SQLite connection with foreign keys and WAL mode enabled.
 */
export function createConnection(customPath) {
  const dbPath = resolveDatabasePath(customPath);
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma('foreign_keys = ON');
  // SQLite's built-in lower() only folds ASCII, so "Ă"/"Đ" never match "ă"/"đ".
  // Register a Unicode-aware version (with NFC normalization) for searches.
  db.function('unicode_lower', { deterministic: true }, (value) =>
    value === null || value === undefined ? value : normalizeForSearch(value)
  );
  if (dbPath !== ':memory:') {
    db.pragma('journal_mode = WAL');
  }
  return db;
}

/**
 * Get the singleton database connection for the running application.
 */
export function getDb() {
  if (!dbInstance) {
    dbInstance = createConnection();
  }
  return dbInstance;
}

/**
 * Override or close the singleton database connection (useful for tests and shutdown).
 */
export function setDb(db) {
  dbInstance = db;
}

export function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
