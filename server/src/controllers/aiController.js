import { aiService } from '../services/aiService.js';
import { chatService } from '../services/chatService.js';

export const aiController = {
  async suggestCategory(req, res) {
    const data = await aiService.suggestCategory(req.body);
    res.json({ success: true, data });
  },

  async chat(req, res) {
    const data = await chatService.chat(req.body || {});
    res.json({ success: true, data });
  },
};
