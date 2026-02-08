import express from 'express';
import { createEvent, getUpcomingEvents, registerForEvent, getEventRegistrations } from '../controllers/eventController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', authenticateToken, createEvent); // Admin only check inside controller
router.get('/', getUpcomingEvents);
router.post('/:eventId/register', authenticateToken, registerForEvent);
router.get('/:eventId/registrations', authenticateToken, getEventRegistrations); // Admin check inside controller

export default router;
