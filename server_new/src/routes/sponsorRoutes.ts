import express from 'express';
import { getSponsors, createSponsor, updateSponsor, deleteSponsor } from '../controllers/sponsorController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getSponsors);
router.post('/', authenticateToken, createSponsor);
router.put('/:id', authenticateToken, updateSponsor);
router.delete('/:id', authenticateToken, deleteSponsor);

export default router;
