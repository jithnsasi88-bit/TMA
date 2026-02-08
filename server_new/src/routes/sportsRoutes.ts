import express from 'express';
import { createSportsEvent, getSportsEvents, registerForSports, getSportsRegistrations } from '../controllers/sportsController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', authenticateToken, createSportsEvent); // Admin only, inside controller
router.get('/', getSportsEvents);
router.post('/:eventId/register', authenticateToken, registerForSports);
router.get('/:eventId/registrations', authenticateToken, getSportsRegistrations); // Admin only, inside controller

export default router;
