import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import enquiryRoutes from './routes/enquiryRoutes';
import { errorHandler } from './middlewares/errorHandler';
import { enquiryRateLimiter } from './middlewares/rateLimiter';

const app = express();

// Apply security and logging middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy' });
});

// Bind API routes with rate limiter applied
app.use('/api', enquiryRateLimiter, enquiryRoutes);

// Centralized error handling middleware (must be registered last)
app.use(errorHandler);

export default app;
