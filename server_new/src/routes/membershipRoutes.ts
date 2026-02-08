import express from 'express';
import { getMyMembership, renewMembership, updateMembershipStatus } from '../controllers/membershipController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/my-membership', authenticateToken, getMyMembership);
router.post('/renew', authenticateToken, renewMembership);
router.patch('/status', authenticateToken, updateMembershipStatus); // Admin check inside controller

export default router;
