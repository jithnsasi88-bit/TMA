import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';
import { MembershipStatus, Role } from '@prisma/client';

const updateMembershipSchema = z.object({
    userId: z.number(),
    status: z.nativeEnum(MembershipStatus),
    endDate: z.string().datetime().optional(),
});

export const getMyMembership = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const membership = await prisma.membership.findUnique({
            where: { userId },
        });

        if (!membership) {
            return res.status(404).json({ message: 'Membership record not found' });
        }

        res.json(membership);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch membership' });
    }
};

export const renewMembership = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        // In a real app, this would integrate with a payment gateway.
        // For now, we'll set it to PENDING or simulate a renewal request.
        // Let's assume simpler flow: User requests renewal -> Admin approves (or auto-approve for demo if needed).
        // For this simplified version: Set status to ACTIVE and extend date by 1 year from now.

        const today = new Date();
        const nextYear = new Date(today);
        nextYear.setFullYear(today.getFullYear() + 1);

        const membership = await prisma.membership.upsert({
            where: { userId },
            update: {
                status: MembershipStatus.ACTIVE,
                startDate: today,
                endDate: nextYear,
            },
            create: {
                userId,
                status: MembershipStatus.ACTIVE,
                startDate: today,
                endDate: nextYear,
            },
        });

        res.json({ message: 'Membership renewed successfully', membership });
    } catch (error) {
        res.status(500).json({ message: 'Failed to renew membership' });
    }
};

export const updateMembershipStatus = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const data = updateMembershipSchema.parse(req.body);

        const membership = await prisma.membership.update({
            where: { userId: data.userId },
            data: {
                status: data.status,
                endDate: data.endDate ? new Date(data.endDate) : undefined,
            },
        });

        res.json({ message: 'Membership updated', membership });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to update membership' });
    }
};
