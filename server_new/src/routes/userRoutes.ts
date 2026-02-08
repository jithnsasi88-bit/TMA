import express from 'express';
import { getProfile, updateProfile, getAllUsers, updateUserRole, getPublicMembers } from '../controllers/userController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/public', getPublicMembers);
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfile);
router.get('/', authenticateToken, getAllUsers); // Admin check inside controller
router.put('/:id/role', authenticateToken, updateUserRole); // Admin check inside controller

export default router;
