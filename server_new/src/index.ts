import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';

dotenv.config();

import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import postRoutes from './routes/postRoutes';
import eventRoutes from './routes/eventRoutes';
import galleryRoutes from './routes/galleryRoutes';
import sportsRoutes from './routes/sportsRoutes';
import membershipRoutes from './routes/membershipRoutes';
import sponsorRoutes from './routes/sponsorRoutes';
import newsRoutes from './routes/newsRoutes';
import committeeRoutes from './routes/committeeRoutes';
import settingsRoutes from './routes/settingsRoutes';
import adminRoutes from './routes/adminRoutes';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/sports', sportsRoutes);
app.use('/api/membership', membershipRoutes);
app.use('/api/sponsors', sponsorRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/committee', committeeRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'TMA Community Website API' });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
