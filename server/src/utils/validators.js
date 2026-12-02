import { AppError } from '../middleware/errorHandler.js';

export const VALID_TYPES = ['income', 'expense'];

export function validateType(type) {
  if (!VALID_TYPES.includes(type)) {
    throw new AppError("Loại giao dịch phải là 'income' hoặc 'expense'.", 400);
  }
  return type;
}

/**
 * Parse a strict integer: accepts a JS number or a string of digits only.
 * Rejects values that Number() would silently coerce, such as "", " ",
 * true, false, null, [] or "1e3", and anything beyond the safe integer range.
 */
function parseStrictInteger(value) {
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) ? value : NaN;
  }
  if (typeof value === 'string' && /^-?\d+$/.test(value.trim())) {
    const num = Number(value.trim());
    return Number.isSafeInteger(num) ? num : NaN;
  }
  return NaN;
}

export function validatePositiveInteger(value, fieldName = 'Số tiền') {
  const num = parseStrictInteger(value);
  if (!Number.isInteger(num) || num <= 0) {
    throw new AppError(`${fieldName} phải là số nguyên lớn hơn 0 (VND).`, 400);
  }
  return num;
}

export function validateNonNegativeInteger(value, fieldName = 'Số tiền') {
  const num = parseStrictInteger(value);
  if (!Number.isInteger(num) || num < 0) {
    throw new AppError(`${fieldName} phải là số nguyên không âm (VND).`, 400);
  }
  return num;
}

export function validateDate(dateStr, fieldName = 'Ngày giao dịch') {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new AppError(`${fieldName} phải có định dạng YYYY-MM-DD.`, 400);
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() + 1 !== month ||
    d.getUTCDate() !== day
  ) {
    throw new AppError(`${fieldName} không phải ngày hợp lệ.`, 400);
  }
  return dateStr;
}

export function validateMonth(monthStr) {
  if (typeof monthStr !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(monthStr)) {
    throw new AppError('Tháng phải có định dạng YYYY-MM (ví dụ: 2026-12).', 400);
  }
  return monthStr;
}

export function getCurrentYearMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}
