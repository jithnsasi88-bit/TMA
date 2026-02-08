import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';
import { PostStatus, Role } from '@prisma/client';

const createPostSchema = z.object({
    title: z.string().min(5),
    content: z.string().min(20),
    language: z.string().optional(),
    category: z.string().optional(),
    images: z.array(z.string()).optional(),
});

const updatePostStatusSchema = z.object({
    status: z.nativeEnum(PostStatus),
});

export const createPost = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const data = createPostSchema.parse(req.body);

        const post = await prisma.creativePost.create({
            data: {
                title: data.title,
                content: data.content,
                language: data.language || "English",
                category: data.category,
                images: data.images || [],
                authorId: userId,
                status: PostStatus.PENDING,
            },
        });

        res.status(201).json({ message: 'Post created successfully', post });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Something went wrong', error: (error as Error).message });
    }
};

export const getPublicPosts = async (req: Request, res: Response) => {
    try {
        const posts = await prisma.creativePost.findMany({
            where: { status: 'APPROVED' },
            include: {
                author: {
                    select: { name: true, profile: { select: { malayalamName: true, profilePicture: true } } }
                }
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch posts' });
    }
};

export const getMyPosts = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const posts = await prisma.creativePost.findMany({
            where: { authorId: userId },
            orderBy: { createdAt: 'desc' },
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch posts' });
    }
};


export const getPendingPosts = async (req: AuthRequest, res: Response) => {
    try {
        // Admin check is done in middleware, but safe to double check or just rely on middleware
        // Using authorizeRole middleware in route is cleaner.

        const posts = await prisma.creativePost.findMany({
            where: { status: 'PENDING' },
            include: {
                author: {
                    select: { name: true, email: true }
                }
            },
            orderBy: { createdAt: 'asc' },
        });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch pending posts' });
    }
};

export const updatePostStatus = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Post ID is required' });

        const { status } = updatePostStatusSchema.parse(req.body);

        const post = await prisma.creativePost.update({
            where: { id: parseInt(id as string) },
            data: { status },
        });

        res.json({ message: 'Post status updated', post });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update status' });
    }
};
