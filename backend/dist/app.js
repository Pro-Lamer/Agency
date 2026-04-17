import express from 'express';
import cors from 'cors';
import leadsRoutes from './routes/leads.routes.js';
import { env } from './lib/env.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import { notFoundMiddleware } from './middleware/notFound.middleware.js';
export function createApp() {
    const app = express();
    app.use(cors({
        origin: env.FRONTEND_ORIGIN,
    }));
    app.use(express.json());
    app.get('/health', (_req, res) => {
        res.json({ ok: true });
    });
    app.use('/api/leads', leadsRoutes);
    app.use(notFoundMiddleware);
    app.use(errorMiddleware);
    return app;
}
