import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { AuthRequest } from '../middleware/authMiddleware';
import { z } from 'zod';
import { Role } from '@prisma/client';

const createEventSchema = z.object({
    title: z.string().min(5),
    description: z.string().min(10),
    date: z.string().datetime(),
    venue: z.string().min(3),
    bannerImage: z.string().optional(),
});

export const createEvent = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }

        const data = createEventSchema.parse(req.body);

        const event = await prisma.event.create({
            data: {
                ...data,
                date: new Date(data.date),
            },
        });

        res.status(201).json({ message: 'Event created successfully', event });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Failed to create event', error: (error as Error).message });
    }
};

export const getUpcomingEvents = async (req: Request, res: Response) => {
    try {
        const events = await prisma.event.findMany({
            where: {
                date: {
                    gte: new Date(),
                },
            },
            orderBy: {
                date: 'asc',
            },
        });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch events' });
    }
};

export const registerForEvent = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        const { eventId } = req.params;

        if (!userId || !eventId) {
            return res.status(400).json({ message: 'Invalid request' });
        }

        const existingRegistration = await prisma.eventRegistration.findUnique({
            where: {
                eventId_userId: {
                    eventId: parseInt(eventId as string),
                    userId: userId,
                },
            },
        });

        if (existingRegistration) {
            return res.status(400).json({ message: 'Already registered for this event' });
        }

        const registration = await prisma.eventRegistration.create({
            data: {
                eventId: parseInt(eventId as string),
                userId: userId,
            },
        });

        res.json({ message: 'Registered successfully', registration });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed', error: (error as Error).message });
    }
};

export const getEventRegistrations = async (req: AuthRequest, res: Response) => {
    try {
        if (req.user?.role !== Role.ADMIN) {
            return res.status(403).json({ message: 'Access denied' });
        }
        const { eventId } = req.params;

        const registrations = await prisma.eventRegistration.findMany({
            where: { eventId: parseInt(eventId as string) },
            include: {
                user: {
                    select: { id: true, name: true, email: true },
                },
            },
        });

        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch registrations' });
    }
};
