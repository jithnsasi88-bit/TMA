import express from 'express';
import { uploadGalleryItem, getPublicGallery, getPendingGalleryItems, updateGalleryItemStatus } from '../controllers/galleryController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', authenticateToken, uploadGalleryItem);
router.get('/', getPublicGallery);
router.get('/pending', authenticateToken, getPendingGalleryItems); // Admin check inside controller
router.patch('/:id/status', authenticateToken, updateGalleryItemStatus); // Admin check inside controller

export default router;
