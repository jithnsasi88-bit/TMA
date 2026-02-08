import express from 'express';
import { getNews, createNews, updateNews, deleteNews } from '../controllers/newsController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getNews);
router.post('/', authenticateToken, createNews);
router.put('/:id', authenticateToken, updateNews);
router.delete('/:id', authenticateToken, deleteNews);

export default router;
