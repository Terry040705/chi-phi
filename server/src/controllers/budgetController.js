import { budgetService } from '../services/budgetService.js';

export const budgetController = {
  list(req, res) {
    const data = budgetService.listBudgets(req.query);
    res.json({ success: true, data });
  },

  create(req, res) {
    const data = budgetService.createBudget(req.body);
    res.status(201).json({
      success: true,
      message: 'Tạo ngân sách thành công',
      data,
    });
  },

  update(req, res) {
    const data = budgetService.updateBudget(req.params.id, req.body);
    res.json({
      success: true,
      message: 'Cập nhật ngân sách thành công',
      data,
    });
  },

  remove(req, res) {
    const data = budgetService.deleteBudget(req.params.id);
    res.json({
      success: true,
      message: 'Xóa ngân sách thành công',
      data,
    });
  },
};
