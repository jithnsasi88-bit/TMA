import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';

const updateProfileSchema = z.object({
    bio: z.string().optional(),
    interests: z.string().optional(),
    malayalamName: z.string().optional(),
    profilePicture: z.string().optional(),
    phoneNumber: z.string().optional(),
    whatsappNumber: z.string().optional(),
    jobTitle: z.string().optional(),
    hobbies: z.string().optional(),
    dob: z.string().transform((str) => new Date(str)).optional(),
    maritalStatus: z.string().optional(),
    partnerName: z.string().optional(),
    partnerDob: z.string().transform((str) => new Date(str)).optional(),
    partnerJob: z.string().optional(),
    partnerPhone: z.string().optional(),
    children: z.any().optional(), // Using z.any() for Json since structure can vary, ideally stricter
    paymentReceiptUrl: z.string().optional(),
    specialNote: z.string().optional(),
});

export const getProfile = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;

        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isEmailVerified: true,
                profile: true,
                membership: true,
            },
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong', error: (error as Error).message });
    }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const data = updateProfileSchema.parse(req.body);

        const profile = await prisma.profile.upsert({
            where: { userId },
            update: data,
            create: {
                userId,
                ...data,
            },
        });

        res.json({ message: 'Profile updated successfully', profile });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Something went wrong', error: (error as Error).message });
    }
};

export const getAllUsers = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                membership: {
                    select: { status: true }
                },
                profile: {
                    select: {
                        phoneNumber: true,
                        malayalamName: true
                    }
                }
            },
            orderBy: { name: 'asc' }
        });

        const formattedUsers = users.map(user => ({
            ...user,
            membershipStatus: user.membership?.status,
            profile: user.profile
        }));

        res.json(formattedUsers);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch users' });
    }
};

const updateRoleSchema = z.object({
    role: z.enum(['USER', 'ADMIN']),
});

export const updateUserRole = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== 'ADMIN') {
            return res.status(403).json({ message: 'Access denied' });
        }

        const { id } = req.params;
        const { role } = updateRoleSchema.parse(req.body);

        const user = await prisma.user.update({
            where: { id: parseInt(id as string) },
            data: { role },
            select: { id: true, name: true, role: true }
        });

        res.json({ message: 'User role updated', user });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update user role' });
    }
};

export const getPublicMembers = async (req: Request, res: Response) => {
    try {
        const members = await prisma.user.findMany({
            where: {
                membership: {
                    status: 'ACTIVE'
                }
            },
            select: {
                id: true,
                name: true,
                profile: {
                    select: {
                        malayalamName: true,
                        profilePicture: true,
                        bio: true
                    }
                },
                membership: {
                    select: {
                        startDate: true
                    }
                }
            },
            orderBy: { name: 'asc' }
        });

        res.json(members);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch members' });
    }
};
