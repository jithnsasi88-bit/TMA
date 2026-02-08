import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';

const sponsorSchema = z.object({
    name: z.string().min(2),
    logoUrl: z.string().url(),
    tier: z.string(),
    websiteUrl: z.string().url().optional().or(z.literal('')),
});

export const getSponsors = async (req: Request, res: Response) => {
    try {
        const sponsors = await prisma.sponsor.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(sponsors);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch sponsors' });
    }
};

export const createSponsor = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const data = sponsorSchema.parse(req.body);
        const sponsor = await prisma.sponsor.create({ data });
        res.status(201).json(sponsor);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to create sponsor' });
    }
};

export const updateSponsor = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        const data = sponsorSchema.parse(req.body);
        const sponsor = await prisma.sponsor.update({
            where: { id: parseInt(id as string) },
            data
        });
        res.json(sponsor);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update sponsor' });
    }
};

export const deleteSponsor = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        await prisma.sponsor.delete({ where: { id: parseInt(id as string) } });
        res.json({ message: 'Sponsor deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete sponsor' });
    }
};
