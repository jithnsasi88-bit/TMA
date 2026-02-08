import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';
import { z } from 'zod';
import crypto from 'crypto';
import { sendVerificationEmail } from '../services/emailService';

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = registerSchema.parse(req.body);

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationToken = crypto.randomBytes(32).toString('hex');

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                isEmailVerified: false,
                verificationToken,
                profile: {
                    create: {} // Create empty profile
                },
                membership: {
                    create: {} // Create default pending membership
                }
            },
        });

        await sendVerificationEmail(email, verificationToken);

        res.status(201).json({ message: 'User registered successfully. Please check your email to verify your account.', userId: user.id });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Something went wrong.', error: (error as Error).message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = loginSchema.parse(req.body);

        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                membership: true,
                profile: true
            }
        });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        if (!user.isEmailVerified) {
            return res.status(401).json({ message: 'Please verify your email address to login.' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET as string,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                membership: user.membership,
                profile: user.profile
            }
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Something went wrong.', error: (error as Error).message });
    }
}


const verifyEmailSchema = z.object({
    token: z.string(),
});

export const verifyEmail = async (req: Request, res: Response) => {
    try {
        const { token } = verifyEmailSchema.parse(req.body);

        const user = await prisma.user.findFirst({
            where: { verificationToken: token },
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired verification token.' });
        }

        await prisma.user.update({
            where: { id: user.id },
            data: {
                isEmailVerified: true,
                verificationToken: null, // Clear token after usage
            },
        });

        res.json({ message: 'Email verified successfully. You can now login.' });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ errors: error.errors });
        }
        res.status(500).json({ message: 'Email verification failed.', error: (error as Error).message });
    }
};
