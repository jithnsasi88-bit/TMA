import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const [
            totalMembers,
            upcomingEvents,
            pendingPhotos,
            creativeSubmissions,
            sponsors,
            usersByMonth
        ] = await Promise.all([
            prisma.user.count(),
            prisma.event.count({
                where: { date: { gte: new Date() } }
            }),
            prisma.galleryItem.count({
                where: { status: 'PENDING' }
            }),
            prisma.creativePost.count({
                where: { status: 'PENDING' }
            }),
            prisma.sponsor.count(),
            prisma.$queryRaw`SELECT DATE_TRUNC('month', "createdAt") as month, COUNT(*)::int as count FROM "User" GROUP BY month ORDER BY month DESC LIMIT 6`
        ]);

        res.json({
            totalMembers,
            upcomingEvents,
            pendingPhotos,
            creativeSubmissions,
            sponsors,
            usersByMonth
        });
    } catch (error) {
        console.error("Stats fetch error:", error);
        res.status(500).json({ message: 'Failed to fetch dashboard stats' });
    }
};
