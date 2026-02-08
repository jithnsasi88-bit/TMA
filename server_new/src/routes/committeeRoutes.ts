import express from 'express';
import { getCommittee, createCommitteeMember, updateCommitteeMember, deleteCommitteeMember } from '../controllers/committeeController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getCommittee);
router.post('/', authenticateToken, createCommitteeMember);
router.put('/:id', authenticateToken, updateCommitteeMember);
router.delete('/:id', authenticateToken, deleteCommitteeMember);

export default router;
