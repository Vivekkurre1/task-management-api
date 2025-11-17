import type { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt.js';

declare module 'express-serve-static-core' {
    interface Request {
        userId: string;
    }
}

/**
 * @function protect
 * @description 
 */
export const protect = (req: Request, res: Response, next: NextFunction) => {
    // 1. Authorization Header from token
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Unauthorized: No token provided' });
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2) {
        return res.status(401).json({ error: 'Unauthorized: Invalid token format' });
    }

    const token = parts[1]!;

    const payload = verifyAccessToken(token);

    if (!payload) {
        // 401: Unauthorized/Invalid/Expired Token
        return res.status(401).json({ error: 'Unauthorized: Invalid or expired access token' });
    }

    req.userId = payload.userId;

    next();
};