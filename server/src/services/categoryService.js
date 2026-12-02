import { categoryRepository } from '../repositories/categoryRepository.js';
import { AppError } from '../middleware/errorHandler.js';
import { validateType } from '../utils/validators.js';

export const categoryService = {
  listCategories({ type } = {}) {
    if (type) {
      validateType(type);
    }
    return categoryRepository.findAll({ type });
  },

  getCategoryById(id) {
    const category = categoryRepository.findById(Number(id));
    if (!category) {
      throw new AppError('Không tìm thấy danh mục.', 404);
    }
    return category;
  },

  createCategory({ name, type, icon = 'tag', color = '#64748B' }) {
    if (!name || typeof name !== 'string' || !name.trim()) {
      throw new AppError('Tên danh mục không được để trống.', 400);
    }
    validateType(type);

    const existing = categoryRepository.findByNameAndType(name, type);
    if (existing) {
      throw new AppError('Danh mục này đã tồn tại.', 409);
    }

    return categoryRepository.create({
      name: name.trim(),
      type,
      icon: icon?.trim() || 'tag',
      color: color?.trim() || '#64748B',
    });
  },

  updateCategory(id, { name, type, icon, color }) {
    const existing = this.getCategoryById(id);

    const nextName = name !== undefined ? String(name).trim() : existing.name;
    if (!nextName) {
      throw new AppError('Tên danh mục không được để trống.', 400);
    }

    const nextType = type !== undefined ? validateType(type) : existing.type;
    if (nextType !== existing.type && categoryRepository.countTransactions(existing.id) > 0) {
      throw new AppError(
        'Không thể đổi loại danh mục khi đang có giao dịch liên kết.',
        400
      );
    }

    const duplicate = categoryRepository.findByNameAndType(nextName, nextType);
    if (duplicate && duplicate.id !== existing.id) {
      throw new AppError('Tên danh mục đã tồn tại.', 409);
    }

    return categoryRepository.update(existing.id, {
      name: nextName,
      type: nextType,
      icon: icon !== undefined ? String(icon).trim() || existing.icon : existing.icon,
      color: color !== undefined ? String(color).trim() || existing.color : existing.color,
    });
  },

  deleteCategory(id) {
    const existing = this.getCategoryById(id);
    const txCount = categoryRepository.countTransactions(existing.id);
    if (txCount > 0) {
      throw new AppError(
        `Không thể xóa danh mục đang có ${txCount} giao dịch. Hãy chuyển các giao dịch sang danh mục khác trước.`,
        409
      );
    }
    categoryRepository.delete(existing.id);
    return { deletedId: existing.id };
  },
};
