import { Router } from 'express';
import { aiController } from '../controllers/aiController.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

router.post('/suggest-category', asyncHandler(aiController.suggestCategory));
router.post('/chat', asyncHandler(aiController.chat));

export default router;
