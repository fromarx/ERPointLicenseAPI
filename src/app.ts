
import express, { Request, Response, NextFunction } from 'express';
import apiRoutes from './routes/api.routes';

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Mount API routes
app.use('/api', apiRoutes);

// Simple 404 handler
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: 'Not Found' });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

export default app;
