import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';

const settingsSchema = z.object({
    siteName: z.string().optional(),
    logoUrl: z.string().optional().or(z.literal('')),
    primaryColor: z.string().optional(),
    secondaryColor: z.string().optional(),
    contactEmail: z.string().email().optional().or(z.literal('')),
    contactPhone: z.string().optional(),
    address: z.string().optional(),
    socialLinks: z.any().optional(), // Json
});

export const getSettings = async (req: Request, res: Response) => {
    try {
        // Assume there's only one settings row, or fetch the latest
        const settings = await prisma.siteSettings.findFirst({
            orderBy: { id: 'desc' }
        });

        // Return default if none exists
        if (!settings) {
            return res.json({
                siteName: "Timaru Malayalee Association",
                primaryColor: "#006A4E", // Kerala Green
                secondaryColor: "#FFD700" // Gold
            });
        }

        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch settings' });
    }
};

export const updateSettings = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const data = settingsSchema.parse(req.body);

        // Check if settings exist
        const existing = await prisma.siteSettings.findFirst({
            orderBy: { id: 'desc' }
        });

        let settings;
        if (existing) {
            settings = await prisma.siteSettings.update({
                where: { id: existing.id },
                data
            });
        } else {
            settings = await prisma.siteSettings.create({
                data: {
                    ...data,
                    siteName: data.siteName || "Timaru Malayalee Association"
                }
            });
        }

        res.json(settings);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to update settings' });
    }
};
