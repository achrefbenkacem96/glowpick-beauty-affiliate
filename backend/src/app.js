import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { ensureSeeded } from './seed.js';
import { errorHandler, notFound } from './middleware/error-handler.js';
import { sitemap } from './controllers/sitemap.controller.js';
import authRoutes from './routes/auth.routes.js';
import blogRoutes from './routes/blog.routes.js';
import categoryRoutes from './routes/category.routes.js';
import contactRoutes from './routes/contact.routes.js';
import productRoutes from './routes/product.routes.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.clientUrl.split(',').map((o) => o.trim()) }));
app.use(express.json({ limit: '1mb' }));
if (env.nodeEnv !== 'test') app.use(morgan(env.nodeEnv === 'development' ? 'dev' : 'combined'));

app.get('/api/health', (_req, res) =>
  res.json({ success: true, status: 'ok', service: 'glowpick-api', database: mongoose.connection.readyState === 1 ? 'connected' : 'not-connected-yet' }),
);

// Serverless entrypoints have no long-running server to connect at boot:
// connect (cached) and auto-seed an empty database on the first API request.
app.use(async (_req, res, next) => {
  try {
    await connectDB();
    await ensureSeeded();
    next();
  } catch (err) {
    console.error('Database unavailable:', err.message);
    res.status(503).json({ success: false, message: 'Database unavailable. Check MONGO_URI configuration.' });
  }
});

app.get('/sitemap.xml', sitemap);
app.use('/api/products', productRoutes);
app.use('/api/posts', blogRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
