import { PrismaClient, Role, PostStatus, MembershipStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding ...');

    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. Create Admin User
    const admin = await prisma.user.upsert({
        where: { email: 'admin@tma.com' },
        update: {
            isEmailVerified: true,
        },
        create: {
            email: 'admin@tma.com',
            name: 'TMA Admin',
            password: hashedPassword,
            role: Role.ADMIN,
            isEmailVerified: true,
            profile: {
                create: {
                    bio: 'Administrator of TMA',
                    interests: 'Community Management',
                },
            },
            membership: {
                create: {
                    status: MembershipStatus.ACTIVE,
                    startDate: new Date(),
                    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
                },
            },
        },
    });
    console.log(`Created admin: ${admin.email}`);

    // 2. Create Member User
    const member = await prisma.user.upsert({
        where: { email: 'member@example.com' },
        update: {
            isEmailVerified: true,
        },
        create: {
            email: 'member@example.com',
            name: 'John Doe',
            password: hashedPassword,
            role: Role.USER,
            isEmailVerified: true,
            profile: {
                create: {
                    bio: 'Proud Malayalee living in Timaru.',
                    interests: 'Cricket, Reading',
                },
            },
            membership: {
                create: {
                    status: MembershipStatus.ACTIVE,
                    startDate: new Date(),
                    endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
                },
            },
        },
    });
    console.log(`Created member: ${member.email}`);

    // 3. Create Events
    const onamEvent = await prisma.event.create({
        data: {
            title: 'TMA Onam Celebration 2026',
            description: 'Join us for the grand Onam Sadhya and cultural programs.',
            date: new Date('2026-08-28T10:00:00Z'),
            venue: 'Timaru Community Hall',
            bannerImage: 'https://placehold.co/600x400/orange/white?text=Onam',
        },
    });
    console.log(`Created event: ${onamEvent.title}`);

    // 4. Create Sports Event
    const badminton = await prisma.sportsEvent.create({
        data: {
            title: 'Annual Badminton Tournament',
            type: 'Badminton',
            isTeamEvent: true,
            maxParticipants: 16,
            deadline: new Date('2026-05-01T00:00:00Z'),
        },
    });
    console.log(`Created sports event: ${badminton.title}`);

    // 5. Create Creative Post
    await prisma.creativePost.create({
        data: {
            title: 'Memories of Kerala Rain',
            content: 'The monsoon seasons in Kerala are something special...',
            language: 'English',
            category: 'Story',
            status: PostStatus.APPROVED,
            authorId: member.id,
        },
    });
    console.log('Created creative post');

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
