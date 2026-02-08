import express from 'express';
import { createPost, getPublicPosts, getMyPosts, updatePostStatus, getPendingPosts } from '../controllers/postController';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware';
import { Role } from '@prisma/client';

const router = express.Router();

router.post('/', authenticateToken, createPost);
router.get('/', getPublicPosts);
router.get('/my-posts', authenticateToken, getMyPosts);
router.get('/pending', authenticateToken, authorizeRole([Role.ADMIN]), getPendingPosts);
router.patch('/:id/status', authenticateToken, authorizeRole([Role.ADMIN]), updatePostStatus);

export default router;
