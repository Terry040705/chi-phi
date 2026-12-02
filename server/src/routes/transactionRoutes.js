import { Router } from 'express';
import { transactionController } from '../controllers/transactionController.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

router.get('/', asyncHandler(transactionController.list));
router.get('/:id', asyncHandler(transactionController.getById));
router.post('/', asyncHandler(transactionController.create));
router.put('/:id', asyncHandler(transactionController.update));
router.delete('/:id', asyncHandler(transactionController.remove));

export default router;
