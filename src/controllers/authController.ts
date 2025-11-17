import type { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { hashPassword, comparePasswords } from '../utils/security.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';

const prisma = new PrismaClient();

// Helper function to send tokens in response
const sendAuthResponse = (res: Response, user: any) => {
    const payload = { userId: user.id, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Refresh Token
    prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: refreshToken },
    }).catch(console.error);

    // 200 OK: Success
    return res.status(200).json({
        message: 'Authentication successful',
        accessToken: accessToken,
        refreshToken: refreshToken,
        user: { id: user.id, email: user.email },
    });
};


/**
 * @route POST /auth/register
 * @description
 */
export const register = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password || password.length < 6) {
        return res.status(400).json({ error: 'Email and a password of at least 6 characters are required.' });
    }

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'User with this email already exists.' });
        }

        // Password hash
        const hashedPassword = await hashPassword(password);

        const user = await prisma.user.create({
            data: { email, password: hashedPassword },
        });

        // 4. Tokens send
        sendAuthResponse(res, user);

    } catch (error) {
        console.error('Registration Error:', error);
        // 500 Internal Server Error
        res.status(500).json({ error: 'Server error during registration.' });
    }
};


/**
 * @route POST /auth/login
 * @description
 */
export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
    }

    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            // 401 Unauthorized 
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        //  Password match
        const isMatch = await comparePasswords(password, user.password);
        if (!isMatch) {
            // 401 Unauthorized
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        // 3. Tokens send
        sendAuthResponse(res, user);

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Server error during login.' });
    }
};

/**
 * @route POST /auth/refresh
 * @description
 */
export const refreshToken = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(400).json({ error: 'Refresh token is required.' });
    }

    // 2. Refresh Token verify
    const payload = verifyRefreshToken(refreshToken);

    if (!payload) {
        // 403 Forbidden
        return res.status(403).json({ error: 'Forbidden: Invalid or expired refresh token.' });
    }

    try {
        // Refresh Token
        const user = await prisma.user.findUnique({
            where: {
                id: payload.userId,
                refreshToken: refreshToken
            }
        });

        if (!user) {
            // 403 Forbidden
            return res.status(403).json({ error: 'Forbidden: Invalid refresh token for this user.' });
        }

        //  New Access Token
        const newAccessToken = generateAccessToken({ userId: user.id, email: user.email });

        // 200 OK : Success
        res.status(200).json({
            accessToken: newAccessToken,
        });

    } catch (error) {
        console.error('Token Refresh Error:', error);
        res.status(500).json({ error: 'Server error during token refresh.' });
    }
};


/**
 * @route POST /auth/logout
 * @description
 */
export const logout = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(400).json({ error: 'Refresh token is required for logout.' });
    }

    const payload = verifyRefreshToken(refreshToken);

    if (payload) {
        try {
            await prisma.user.updateMany({
                where: { refreshToken: refreshToken, id: payload.userId },
                data: { refreshToken: null },
            });

        } catch (error) {
            console.error('Logout Database Error:', error);
        }
    }

    // 200 OK
    res.status(200).json({ message: 'Logout successful' });
};