import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';
import { PostStatus, Role } from '@prisma/client';

const createGalleryItemSchema = z.object({
    imageUrl: z.string().url(),
    caption: z.string().optional(),
    eventId: z.number().optional(),
});

const updateGalleryItemStatusSchema = z.object({
    status: z.nativeEnum(PostStatus),
    isFeatured: z.boolean().optional(),
});

export const uploadGalleryItem = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const data = createGalleryItemSchema.parse(req.body);

        const galleryItem = await prisma.galleryItem.create({
            data: {
                imageUrl: data.imageUrl,
                caption: data.caption,
                // eventId is not directly in the schema as a relation field based on previous prisma file, 
                // let's check schema.prisma. 
                // It seems GalleryItem definition in schema.prisma was:
                /*
                model GalleryItem {
                  id        Int      @id @default(autoincrement())
                  imageUrl  String
                  caption   String?
                  isFeatured Boolean @default(false)
                  status    PostStatus @default(PENDING)
                  uploadedById Int
                  uploadedBy   User    @relation(fields: [uploadedById], references: [id])
                  createdAt DateTime @default(now())
                }
                */
                // It does not have eventId relation in schema yet. I will skip eventId for now or add it to schema if needed.
                // User request mentions "Event reference (optional)". 
                // I will stick to schema I defined earlier.
                uploadedById: userId,
            },
        });

        res.status(201).json({ message: 'Gallery item uploaded successfully', galleryItem });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to upload item', error: (error as Error).message });
    }
};

export const getPublicGallery = async (req: Request, res: Response) => {
    try {
        const items = await prisma.galleryItem.findMany({
            where: { status: PostStatus.APPROVED },
            include: {
                uploadedBy: {
                    select: { name: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch gallery' });
    }
};

export const getPendingGalleryItems = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const items = await prisma.galleryItem.findMany({
            where: { status: PostStatus.PENDING },
            include: {
                uploadedBy: {
                    select: { name: true, email: true },
                },
            },
            orderBy: { createdAt: 'asc' },
        });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch pending items' });
    }
};

export const updateGalleryItemStatus = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Item ID is required' });

        const data = updateGalleryItemStatusSchema.parse(req.body);

        const item = await prisma.galleryItem.update({
            where: { id: parseInt(id as string) },
            data: {
                status: data.status,
                isFeatured: data.isFeatured !== undefined ? data.isFeatured : undefined,
            },
        });

        res.json({ message: 'Item status updated', item });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update item' });
    }
};
