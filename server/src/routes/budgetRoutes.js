import { Router } from 'express';
import { budgetController } from '../controllers/budgetController.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

router.get('/', asyncHandler(budgetController.list));
router.post('/', asyncHandler(budgetController.create));
router.put('/:id', asyncHandler(budgetController.update));
router.delete('/:id', asyncHandler(budgetController.remove));

export default router;
