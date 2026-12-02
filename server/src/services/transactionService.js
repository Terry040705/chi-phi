import { transactionRepository } from '../repositories/transactionRepository.js';
import { categoryRepository } from '../repositories/categoryRepository.js';
import { AppError } from '../middleware/errorHandler.js';
import {
  validateDate,
  validateMonth,
  validatePositiveInteger,
  validateType,
} from '../utils/validators.js';

export const transactionService = {
  listTransactions(filters = {}) {
    const cleanFilters = {};

    if (filters.type) {
      cleanFilters.type = validateType(filters.type);
    }
    if (filters.categoryId) {
      const catId = Number(filters.categoryId);
      if (!Number.isInteger(catId) || catId <= 0) {
        throw new AppError('categoryId không hợp lệ.', 400);
      }
      cleanFilters.categoryId = catId;
    }
    if (filters.month) {
      cleanFilters.month = validateMonth(filters.month);
    }
    if (filters.startDate) {
      cleanFilters.startDate = validateDate(filters.startDate, 'Ngày bắt đầu');
    }
    if (filters.endDate) {
      cleanFilters.endDate = validateDate(filters.endDate, 'Ngày kết thúc');
    }
    if (filters.search) {
      cleanFilters.search = String(filters.search);
    }
    if (filters.limit) {
      const limit = Number(filters.limit);
      if (Number.isInteger(limit) && limit > 0) {
        cleanFilters.limit = limit;
      }
    }

    return transactionRepository.findAll(cleanFilters);
  },

  getTransactionById(id) {
    const tx = transactionRepository.findById(Number(id));
    if (!tx) {
      throw new AppError('Không tìm thấy giao dịch.', 404);
    }
    return tx;
  },

  _validatePayload({ type, description, amount, categoryId, transactionDate, note }) {
    const validType = validateType(type);

    if (!description || typeof description !== 'string' || !description.trim()) {
      throw new AppError('Mô tả giao dịch không được để trống.', 400);
    }

    const validAmount = validatePositiveInteger(amount, 'Số tiền');

    const catId = Number(categoryId);
    if (!Number.isInteger(catId) || catId <= 0) {
      throw new AppError('Danh mục không hợp lệ.', 400);
    }
    const category = categoryRepository.findById(catId);
    if (!category) {
      throw new AppError('Danh mục không tồn tại trong hệ thống.', 400);
    }
    if (category.type !== validType) {
      throw new AppError(
        `Danh mục "${category.name}" thuộc loại "${category.type}", không khớp với giao dịch "${validType}".`,
        400
      );
    }

    const validDate = validateDate(transactionDate, 'Ngày giao dịch');

    return {
      type: validType,
      description: description.trim(),
      amount: validAmount,
      categoryId: catId,
      transactionDate: validDate,
      note: note ? String(note).trim() : '',
    };
  },

  createTransaction(payload) {
    const data = this._validatePayload(payload);
    return transactionRepository.create(data);
  },

  updateTransaction(id, payload) {
    const existing = this.getTransactionById(id);
    const merged = {
      type: payload.type ?? existing.type,
      description: payload.description ?? existing.description,
      amount: payload.amount ?? existing.amount,
      categoryId: payload.categoryId ?? existing.categoryId,
      transactionDate: payload.transactionDate ?? existing.transactionDate,
      note: payload.note !== undefined ? payload.note : existing.note,
    };
    const data = this._validatePayload(merged);
    return transactionRepository.update(existing.id, data);
  },

  deleteTransaction(id) {
    const existing = this.getTransactionById(id);
    transactionRepository.delete(existing.id);
    return { deletedId: existing.id };
  },
};
