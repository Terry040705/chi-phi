import { transactionService } from '../services/transactionService.js';

export const transactionController = {
  list(req, res) {
    const data = transactionService.listTransactions(req.query);
    res.json({ success: true, data });
  },

  getById(req, res) {
    const data = transactionService.getTransactionById(req.params.id);
    res.json({ success: true, data });
  },

  create(req, res) {
    const data = transactionService.createTransaction(req.body);
    res.status(201).json({
      success: true,
      message: 'Tạo giao dịch thành công',
      data,
    });
  },

  update(req, res) {
    const data = transactionService.updateTransaction(req.params.id, req.body);
    res.json({
      success: true,
      message: 'Cập nhật giao dịch thành công',
      data,
    });
  },

  remove(req, res) {
    const data = transactionService.deleteTransaction(req.params.id);
    res.json({
      success: true,
      message: 'Xóa giao dịch thành công',
      data,
    });
  },
};
