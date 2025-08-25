
import { Request, Response, NextFunction } from 'express';

const apiKey = process.env.LICENSE_API_KEY;

if (!apiKey) {
    console.error('LICENSE_API_KEY is not set. API key authentication will fail.');
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const providedApiKey = req.headers['x-api-key'];

    if (!providedApiKey || providedApiKey !== apiKey) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    next();
};
