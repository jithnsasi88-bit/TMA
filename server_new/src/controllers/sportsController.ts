import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';
import { Role } from '@prisma/client';

const createSportsEventSchema = z.object({
    title: z.string().min(3),
    type: z.string(),
    isTeamEvent: z.boolean(),
    maxParticipants: z.number().optional(),
    deadline: z.string().datetime().optional(),
});

const registerSportsSchema = z.object({
    teamName: z.string().optional(),
});

export const createSportsEvent = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const data = createSportsEventSchema.parse(req.body);

        const event = await prisma.sportsEvent.create({
            data: {
                ...data,
                deadline: data.deadline ? new Date(data.deadline) : null,
            },
        });

        res.status(201).json({ message: 'Sports event created successfully', event });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to create sports event', error: (error as Error).message });
    }
};

export const getSportsEvents = async (req: Request, res: Response) => {
    try {
        const events = await prisma.sportsEvent.findMany({
            orderBy: { deadline: 'asc' },
        });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch sports events' });
    }
};

export const registerForSports = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        const { eventId } = req.params;

        if (!userId || !eventId) {
            return res.status(400).json({ message: 'Invalid request' });
        }

        const { teamName } = registerSportsSchema.parse(req.body);

        const event = await prisma.sportsEvent.findUnique({ where: { id: parseInt(eventId as string) } });
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.isTeamEvent && !teamName) {
            return res.status(400).json({ message: 'Team name is required for this event' });
        }

        const existing = await prisma.sportsRegistration.findUnique({
            where: {
                sportsEventId_userId: {
                    sportsEventId: parseInt(eventId as string),
                    userId: userId,
                },
            },
        });

        if (existing) {
            return res.status(400).json({ message: 'Already registered' });
        }

        const registration = await prisma.sportsRegistration.create({
            data: {
                sportsEventId: parseInt(eventId as string),
                userId: userId,
                teamName,
            },
        });

        res.json({ message: 'Registered successfully', registration });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed', error: (error as Error).message });
    }
};

export const getSportsRegistrations = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { eventId } = req.params;

        const registrations = await prisma.sportsRegistration.findMany({
            where: { sportsEventId: parseInt(eventId as string) },
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
        });

        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch registrations' });
    }
};
