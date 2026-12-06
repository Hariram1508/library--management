import { Router } from 'express';
import { stats } from '../controllers/dashboardController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.get('/stats', protect, adminOnly, stats);
export default router;
