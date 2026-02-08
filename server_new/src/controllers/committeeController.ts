import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';

const committeeSchema = z.object({
    name: z.string().min(2),
    role: z.string().min(2),
    imageUrl: z.string().url().optional().or(z.literal('')),
    year: z.string(),
    order: z.number().int().optional(),
});

export const getCommittee = async (req: Request, res: Response) => {
    try {
        const { year } = req.query;
        const where = year ? { year: String(year) } : {};

        const members = await prisma.committeeMember.findMany({
            where,
            orderBy: { order: 'asc' }
        });
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch committee members' });
    }
};

export const createCommitteeMember = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const data = committeeSchema.parse(req.body);
        const member = await prisma.committeeMember.create({ data });
        res.status(201).json(member);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to create committee member' });
    }
};

export const updateCommitteeMember = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        const data = committeeSchema.parse(req.body);
        const member = await prisma.committeeMember.update({
            where: { id: parseInt(id as string) },
            data
        });
        res.json(member);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update committee member' });
    }
};

export const deleteCommitteeMember = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { id } = req.params;
        await prisma.committeeMember.delete({ where: { id: parseInt(id as string) } });
        res.json({ message: 'Committee member deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete committee member' });
    }
};
