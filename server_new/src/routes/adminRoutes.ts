import express from 'express';
import { getDashboardStats } from '../controllers/adminController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/stats', authenticateToken, getDashboardStats);

export default router;
