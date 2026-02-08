import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';

const newsSchema = z.object({
    title: z.string().min(2),
    content: z.string().min(10),
    imageUrl: z.string().url().optional().or(z.literal('')),
    date: z.string().transform((str) => new Date(str)).optional(),
});

export const getNews = async (req: Request, res: Response) => {
    try {
        const news = await prisma.newsItem.findMany({
            orderBy: { date: 'desc' }
        });
        res.json(news);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch news' });
    }
};

export const createNews = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const data = newsSchema.parse(req.body);
        // Ensure date is set if not provided by transform default logic or optional handling
        const newsItem = await prisma.newsItem.create({
            data: {
                ...data,
                date: data.date || new Date()
            }
        });
        res.status(201).json(newsItem);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to create news item' });
    }
};

export const updateNews = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        const data = newsSchema.parse(req.body);
        const newsItem = await prisma.newsItem.update({
            where: { id: parseInt(id as string) },
            data: {
                ...data,
                date: data.date || undefined // Keep existing if not provided/undefined
            }
        });
        res.json(newsItem);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update news item' });
    }
};

export const deleteNews = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        await prisma.newsItem.delete({ where: { id: parseInt(id as string) } });
        res.json({ message: 'News item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete news item' });
    }
};
