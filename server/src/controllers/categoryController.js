import { categoryService } from '../services/categoryService.js';

export const categoryController = {
  list(req, res) {
    const data = categoryService.listCategories(req.query);
    res.json({ success: true, data });
  },

  create(req, res) {
    const data = categoryService.createCategory(req.body);
    res.status(201).json({
      success: true,
      message: 'Tạo danh mục thành công',
      data,
    });
  },

  update(req, res) {
    const data = categoryService.updateCategory(req.params.id, req.body);
    res.json({
      success: true,
      message: 'Cập nhật danh mục thành công',
      data,
    });
  },

  remove(req, res) {
    const data = categoryService.deleteCategory(req.params.id);
    res.json({
      success: true,
      message: 'Xóa danh mục thành công',
      data,
    });
  },
};
