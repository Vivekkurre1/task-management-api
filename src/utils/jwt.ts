import jwt from 'jsonwebtoken';

const {sign, verify} = jwt;
// Get secrets from .env
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'your_default_access_secret';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'your_default_refresh_secret';

// Access Token (15 minutes)
const ACCESS_TOKEN_EXPIRY = '15m'; 
// Refresh Token (7 days)
const REFRESH_TOKEN_EXPIRY = '7d';  

interface TokenPayload {
    userId: string;
    email: string;
}

/**
 * @function generateAccessToken
 * @description 
 * @param {TokenPayload} payload 
 * @returns {string}
 */
export const generateAccessToken = (payload: TokenPayload): string => {
    return sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRY });
};

/**
 * @function generateRefreshToken
 * @description
 * @param {TokenPayload} payload
 * @returns {string}
 */
export const generateRefreshToken = (payload: TokenPayload): string => {
    return sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRY });
};

/**
 * @function verifyAccessToken
 * @description
 * @param {string} token
 * @returns {TokenPayload | null}
 */
export const verifyAccessToken = (token: string): TokenPayload | null => {
    try {
        const payload = verify(token, ACCESS_TOKEN_SECRET) as TokenPayload;
        return payload;
    } catch (error) {
        // Token expired, invalid signature, etc.
        return null;
    }
};

/**
 * @function verifyRefreshToken
 * @description
 * @param {string} token
 * @returns {TokenPayload | null}
 */
export const verifyRefreshToken = (token: string): TokenPayload | null => {
    try {
        const payload = verify(token, REFRESH_TOKEN_SECRET) as TokenPayload;
        return payload;
    } catch (error) {
        return null;
    }
};